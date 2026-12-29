// Reads a site's robots.txt before a script asks for one of its pages, and
// follows redirects 1 at a time so that each new address is asked about too.
//
// Used by check-links.mjs, fetch-sources.mjs and pdf-text-mcp.mjs. Until
// 29 December 2026 none of them read it,
// and the link checker had asked Kenya Law for 2 judgments its robots.txt tells
// every tool to leave alone (exhibit 036).
//
// The rules are RFC 9309's: the group that names this tool, or else the group
// for "*"; the longest matching path wins, and Allow wins a tie; * and $ are
// wildcards; no robots.txt (any 4xx) means everything is allowed, and a server
// that fails to answer for it (5xx, no connection) means nothing is.
// Crawl-delay is not in the RFC. It is kept anyway: gavi.org asks for 20 seconds.

const TIMEOUT_MS = 30000;
const MAX_HOPS = 10;

export function parseRobots(text) {
  const groups = [];
  let group = null;
  let naming = false; // still in a run of User-agent lines
  for (const raw of text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/)) {
    const m = raw.replace(/#.*$/, '').match(/^\s*([A-Za-z-]+)\s*:\s*(.*?)\s*$/);
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === 'user-agent') {
      if (!naming) groups.push((group = { agents: [], rules: [], delay: 0 }));
      group.agents.push(m[2].toLowerCase());
      naming = true;
    } else if (key === 'allow' || key === 'disallow' || key === 'crawl-delay') {
      naming = false;
      if (!group) continue;
      if (key === 'crawl-delay') group.delay = Math.max(group.delay, Number(m[2]) || 0);
      else if (m[2]) group.rules.push({ allow: key === 'allow', path: m[2] });
    }
  }
  return groups;
}

// The rules for 1 tool: every group that names it, joined, or every "*" group.
export function rulesFor(groups, agent) {
  const name = agent.split('/')[0].toLowerCase();
  let own = groups.filter((g) => g.agents.includes(name));
  if (!own.length) own = groups.filter((g) => g.agents.includes('*'));
  return { rules: own.flatMap((g) => g.rules), delay: Math.max(0, ...own.map((g) => g.delay)) };
}

// %-escapes and raw letters compare as equal.
const normal = (p) => {
  try { return encodeURI(decodeURI(p)); } catch { return p; }
};

const pattern = (p) => {
  const end = p.endsWith('$');
  const body = normal(end ? p.slice(0, -1) : p).split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*');
  return new RegExp(`^${body}${end ? '$' : ''}`);
};

export function isAllowed(rules, url) {
  const u = new URL(url);
  const target = normal(u.pathname + u.search);
  let best = null;
  for (const r of rules) {
    if (!pattern(r.path).test(target)) continue;
    if (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow)) best = r;
  }
  return !best || best.allow;
}

export class RobotsError extends Error {}

const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

// 1 guard per script run. `headers` must carry the User-Agent the script sends:
// the name before its "/" is the one looked up in robots.txt.
export function robotsGuard(headers) {
  const agent = headers['User-Agent'];
  const sites = new Map(); // origin -> promise of { rules, delay } or { down }
  const lastAsked = new Map(); // origin -> time its last page was asked for

  async function load(origin) {
    let error;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt) await sleep(3000);
      try {
        const res = await fetch(`${origin}/robots.txt`, { headers, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (res.status >= 500) { error = `HTTP ${res.status}`; res.body?.cancel().catch(() => {}); continue; }
        if (!res.ok) { res.body?.cancel().catch(() => {}); return { rules: [], delay: 0 }; }
        return rulesFor(parseRobots(await res.text()), agent);
      } catch (e) {
        error = e.cause?.code ?? e.message;
        if (/ENOTFOUND/.test(error)) return { rules: [], delay: 0 }; // no such host: the page's own request will say so
      }
    }
    return { down: error };
  }

  // Resolves when the page may be asked for; throws RobotsError when it may not.
  async function ask(url) {
    const { origin } = new URL(url);
    if (!sites.has(origin)) sites.set(origin, load(origin));
    const site = await sites.get(origin);
    if (site.down) throw new RobotsError(`robots.txt could not be read (${site.down}), so the page was not asked for`);
    if (!isAllowed(site.rules, url)) throw new RobotsError('robots.txt asks tools to leave this page alone');
    const due = (lastAsked.get(origin) ?? -Infinity) + site.delay * 1000;
    const now = Date.now();
    lastAsked.set(origin, Math.max(now, due));
    if (due > now) await sleep(due - now);
  }

  // fetch(), with every address on the way asked about first.
  async function politeFetch(url, { timeoutMs = 60000 } = {}) {
    let at = url;
    for (let hop = 0; hop <= MAX_HOPS; hop++) {
      try {
        await ask(at);
      } catch (e) {
        throw hop ? new RobotsError(`it redirects to ${at}, and there ${e.message}`) : e;
      }
      const res = await fetch(at, { headers, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) });
      const next = res.status >= 300 && res.status < 400 && res.headers.get('location');
      if (!next) return { res, finalUrl: at };
      res.body?.cancel().catch(() => {});
      at = new URL(next, at).href;
      if (!/^https?:/.test(at)) throw new Error(`redirect to ${at}`);
    }
    throw new Error(`more than ${MAX_HOPS} redirects`);
  }

  return { ask, politeFetch };
}
