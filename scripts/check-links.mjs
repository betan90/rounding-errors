#!/usr/bin/env node
// Fetches every source URL in the exhibits, notes and lessons and reports which still
// resolve. CLAUDE.md only allows a url on a source you have an actual link
// for; this checks the link is still actual.
//
//   node scripts/check-links.mjs            every exhibit, note and lesson
//   node scripts/check-links.mjs <files>    just these (the committer runs it
//                                           on the content files it commits)
//
// Results:
//   ok        2xx, same page
//   moved     redirected to a different host or path (WARNING: the source may
//             have been rebranded or the page renamed; update the url once
//             you've confirmed the destination is the same document)
//   refused   401/403/406/414/429/503 from a server that answers the site's
//             homepage the same way: a bot wall (Cloudflare, Wordfence) or a
//             rate limit, not a dead page (WARNING: open it in a browser).
//             Also a server that leaves out part of its certificate chain,
//             which browsers fill in and Node does not (epb.gov.bd, 024).
//             santosfc.com.br (018) answers 414 to any address, short or long
//   suspect   refused, but the homepage loads: the wall may be page-specific,
//             or the page may be gone behind it (WARNING: check it first)
//   skipped   the site's robots.txt asks tools to leave the page alone, or could
//             not be read (WARNING: open it in a browser). The page is not asked
//             for at all (scripts/lib/robots.mjs)
//   broken    404/410, any other 4xx/5xx, unknown host, or no answer after a
//             retry (FAILURE, exit 1)
//
// Not part of the build on purpose: a slow or flaky publisher's server should
// not be able to block a deploy. It runs before publishing instead.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import yaml from 'js-yaml';
import { robotsGuard, RobotsError } from './lib/robots.mjs';

// Node gives each address 250ms to connect before trying the next, then
// fails with ETIMEDOUT. ec.europa.eu takes ~400ms to accept a connection.
net.setDefaultAutoSelectFamilyAttemptTimeout(3000);

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const TIMEOUT_MS = 45000; // Eurostat's PDFs take 20s+ to start
const CONCURRENCY = 16; // sites at once; each site still gets 1 request at a time
const REFUSALS = new Set([401, 403, 406, 414, 429, 503]);
// Until 28 December 2026 this said it was Chrome 126. A script that says what
// it is gets refused by more sites, and each of those is a page to open in a
// browser, which is what "refused" asks for.
const HEADERS = {
  'User-Agent': 'link-checker/1.0',
  Accept: 'text/html,application/pdf,*/*',
  'Accept-Language': 'en-US,en;q=0.9',
};

const guard = robotsGuard(HEADERS);

function contentFiles() {
  return ['exhibits', 'notes', 'lessons'].flatMap((dir) => {
    const d = path.join(ROOT, 'src', 'content', dir);
    return existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f)) : [];
  });
}

function linksIn(file) {
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const links = [];
  if (m) {
    const data = yaml.load(m[1]) ?? {};
    for (const s of data.sources ?? []) if (s.url) links.push({ url: s.url, where: `source "${s.name ?? s.text.slice(0, 40)}"` });
    for (const [, url] of m[2].matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) links.push({ url, where: 'body link' });
  }
  return links.map((l) => ({ ...l, file: path.basename(file) }));
}

async function probe(url) {
  // GET, not HEAD: plenty of servers answer HEAD with 403/405 and GET with 200.
  try {
    const { res, finalUrl } = await guard.politeFetch(url, { timeoutMs: TIMEOUT_MS });
    res.body?.cancel().catch(() => {});
    return { status: res.status, finalUrl };
  } catch (e) {
    if (e instanceof RobotsError) return { status: 0, robots: e.message };
    return { status: 0, error: e.name === 'TimeoutError' ? `timeout after ${TIMEOUT_MS / 1000}s` : (e.cause?.code ?? e.message) };
  }
}

async function check(url) {
  let r = await probe(url);
  // One retry, after a pause, for the transient cases: a timeout or a dropped
  // connection (ec.europa.eu does this to a different PDF on each run).
  if (r.status === 0 && !r.robots && !/ENOTFOUND|EAI_AGAIN/.test(r.error)) {
    await new Promise((ok) => setTimeout(ok, 5000));
    r = await probe(url);
  }
  const { status, finalUrl, error, robots } = r;
  if (robots) return ['skipped', robots];
  if (error === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE') return ['refused', 'incomplete certificate chain; a browser may still open it'];
  if (status >= 200 && status < 300) {
    const strip = (u) => u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, '');
    return strip(new URL(url)) === strip(new URL(finalUrl)) ? ['ok', ''] : ['moved', `-> ${finalUrl}`];
  }
  // 429 is "slow down", never "gone"; the homepage test says nothing about it.
  if (status === 429) return ['refused', 'HTTP 429, rate-limited'];
  if (REFUSALS.has(status)) {
    const home = await probe(new URL(url).origin + '/');
    return home.status >= 200 && home.status < 300
      ? ['suspect', `HTTP ${status}, but the homepage answers ${home.status}`]
      : ['refused', `HTTP ${status}; homepage ${home.status || home.error || 'closed to tools'} too, so a site-wide wall`];
  }
  return ['broken', error ?? `HTTP ${status}`];
}

const files = process.argv.length > 2 ? process.argv.slice(2).map((f) => path.resolve(f)) : contentFiles();
const links = files.filter((f) => f.endsWith('.md') && existsSync(f)).flatMap(linksIn);

// One request per distinct URL, however many exhibits cite it. Parallel
// across hosts, one at a time within a host: ec.europa.eu drops concurrent
// connections from the same client.
const byHost = new Map();
for (const url of new Set(links.map((l) => l.url))) {
  const h = new URL(url).hostname;
  byHost.set(h, [...(byHost.get(h) ?? []), url]);
}
const queues = [...byHost.values()];
const results = new Map();
let next = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (next < queues.length) {
    for (const url of queues[next++]) results.set(url, await check(url));
  }
}));

const counts = { ok: 0, moved: 0, refused: 0, suspect: 0, skipped: 0, broken: 0 };
for (const l of links) {
  const [kind, detail] = results.get(l.url);
  counts[kind]++;
  if (kind !== 'ok') console.log(`${kind.toUpperCase().padEnd(7)} ${l.file}  ${l.where}\n        ${l.url}${detail ? `\n        ${detail}` : ''}`);
}
console.log(`\n${links.length} links in ${files.length} files: ${Object.entries(counts).map(([k, n]) => `${n} ${k}`).join(', ')}`);
process.exitCode = counts.broken ? 1 : 0;
