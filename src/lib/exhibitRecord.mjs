// What the repo records about how 1 exhibit was made, read at build time.
// Rendered by src/components/MadeWith.astro at the foot of every exhibit page.
//
// Nothing here is written by hand. Every fact comes from a tracked file:
//   reports/model-log.jsonl          each agent run, its model, effort and task
//                                    (scripts/log-models.mjs, a SubagentStop hook)
//   reports/NNN-slug/                the fact-check reports, the DeepSeek
//                                    reviews, the sources manifest, the
//                                    drafting archive, the figures Claude
//                                    read off a page in Chrome (browser/)
//   reports/comparisons/*/           benchmark runs drafted from the brief
//   reports/audits/*.md              audit findings that name the exhibit
//   .claude/settings.json, git       when each hook arrived, against the
//                                    commit that published the exhibit
// A tool that left no record is not shown as having run.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = process.cwd();
const abs = (rel) => path.join(ROOT, rel);
const readJson = (rel) => JSON.parse(readFileSync(abs(rel), 'utf8'));
const list = (rel) => (existsSync(abs(rel)) ? readdirSync(abs(rel)) : []);
const git = (args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }).trim();

// The log tags a run with the exhibit number in its task. This run's task
// named the exhibit by its subject instead, the same day 013 was drafted.
const RETAG = { a960a03fda1e7a171: '013' };

// Exhibits 001 and 002 went live as HTML pages on 2026-07-11, before the site
// moved to Astro in 639a858, so git first adds their markdown files a day late.
const FIRST_FILE = { '001': 'index.html', '002': 'exhibit-002-argentina.html' };

// First fact-checked on the day they went live, but after it, so the dates
// alone don't show it. 011: live 09:54 UTC on 2026-10-04, checked in 59a0e0a
// at 10:04. 026: live 09:34 UTC on 2026-12-15, the check applied in bf3624c at
// 09:49. A later day is caught from the dates in MadeWith.astro.
const CHECKED_LATE = ['011', '026'];

let cache;
function shared() {
  if (cache) return cache;
  // History is linear (no merges), so position in rev-list is ancestry.
  const order = git(['rev-list', '--reverse', 'HEAD']).split(/\r?\n/);
  const position = new Map(order.map((h, i) => [h, i]));
  // Runs are logged under a piece's draft name (C1) until it is published. The
  // `draft` line in its frontmatter says which number that name became.
  const numberOf = new Map(
    list('src/content/exhibits').flatMap((f) => {
      const name = readFileSync(abs(`src/content/exhibits/${f}`), 'utf8').match(/^draft:\s*["']?([CD]\d+)/m)?.[1];
      return name ? [[name, f.slice(0, 3)]] : [];
    }),
  );
  const runs = existsSync(abs('reports/model-log.jsonl'))
    ? readFileSync(abs('reports/model-log.jsonl'), 'utf8')
        .split(/\r?\n/)
        .filter(Boolean)
        .map((l) => JSON.parse(l))
        .filter((r) => !r.comparison)
        .map((r) => ({ ...r, exhibit: RETAG[r.run] ?? numberOf.get(r.exhibit) ?? r.exhibit }))
    : [];
  // The commit that first put each hook script into .claude/settings.json.
  const hookSince = (script) => {
    const settings = readFileSync(abs('.claude/settings.json'), 'utf8');
    if (!settings.includes(`scripts/${script}`)) return null;
    const first = git(['log', '--reverse', '--format=%H%x09%ad', '--date=short', '-S', script, '--', '.claude/settings.json']).split(/\r?\n/)[0];
    const [hash, date] = first.split('\t');
    return { hash, date };
  };
  const comparisons = list('reports/comparisons')
    .filter((d) => existsSync(abs(`reports/comparisons/${d}/plan.json`)))
    .map((d) => {
      const plan = readJson(`reports/comparisons/${d}/plan.json`);
      const results = existsSync(abs(`reports/comparisons/${d}/results.json`)) ? readJson(`reports/comparisons/${d}/results.json`) : { runs: [] };
      return { name: d, exhibit: plan.exhibit, drafts: (results.runs ?? []).filter((r) => r.status === 'done').length };
    });
  const audits = list('reports/audits')
    .filter((f) => /^\d{4}-\d{2}-\d{2}.*\.md$/.test(f))
    .sort()
    .map((f) => {
      const text = readFileSync(abs(`reports/audits/${f}`), 'utf8');
      // A finding is a numbered paragraph: "12. **Heading.** Text". Only the
      // heading is kept: a body that mentions an exhibit in passing ("as of
      // exhibit 015") is not a finding about it.
      const findings = [...text.matchAll(/^(\d+)\. \*\*(.+?)\*\*/gm)].map((m) => ({ n: m[1], heading: m[2] }));
      return { file: `reports/audits/${f}`, date: f.slice(0, 10), byAgent: /^Run by the auditor agent/m.test(text), byHand: /^Run by hand/m.test(text), findings };
    });
  cache = {
    position,
    runs,
    comparisons,
    audits,
    hooks: {
      houseRules: hookSince('check-house-rules.mjs'),
      archive: hookSince('archive-drafts.mjs'),
      log: hookSince('log-models.mjs'),
    },
  };
  return cache;
}

// Every agent run the log ties to a published exhibit, for /methodology's
// summary. A run on a piece still under its draft name waits for its number.
export function taggedRuns() {
  return shared().runs.filter((r) => /^\d{3}$/.test(r.exhibit ?? ''));
}

const tally = (claims) =>
  claims.reduce((acc, c) => {
    acc[c.verdict] = (acc[c.verdict] ?? 0) + 1;
    return acc;
  }, {});

// "fact-check-output.round2.json" -> 2; the file without a round is the final.
const roundOf = (f) => Number(f.match(/round(\d+)/)?.[1] ?? Infinity);
const reviewRank = (f) => (/\.excerpts\.json$/.test(f) ? 2e6 : /\.fulltext\.json$/.test(f) ? 1e6 : Number(f.match(/round(\d+)/)?.[1] ?? 1e5));

export function exhibitRecord({ exhibit, slug, file }) {
  const s = shared();
  const dir = `reports/${slug}`;
  const published = (() => {
    const as = FIRST_FILE[exhibit];
    const out = git(['log', '--diff-filter=A', '--format=%H%x09%ad', '--date=short', '--', as ?? `src/content/exhibits/${file}`]);
    if (!out) return null;
    const [hash, date] = out.split(/\r?\n/).at(-1).split('\t');
    return { hash, date, as, at: s.position.get(hash) ?? Infinity };
  })();
  // True when the hook's first commit is an ancestor of the publishing commit.
  const before = (hook) => Boolean(hook && (!published || (s.position.get(hook.hash) ?? Infinity) < published.at));

  const runs = s.runs.filter((r) => r.exhibit === exhibit);

  const factChecks = list(dir)
    .filter((f) => /^fact-check-output(\.round\d+)?\.json$/.test(f))
    .sort((a, b) => roundOf(a) - roundOf(b))
    .map((f) => {
      const j = readJson(`${dir}/${f}`);
      // A NOT SUPPORTED with an empty passage: the checker found nothing to
      // quote in the exhibit's own sources (fact-checker.md: no fetch, no
      // passage). The claim may still be true; the claim's notes say which.
      const unquoted = j.claims.filter((c) => c.verdict === 'NOT SUPPORTED' && !(c.passage ?? '').trim()).length;
      // Short of SUPPORTED and let stand, with the reason (the final
      // fact-check rule in CLAUDE.md).
      const accepted = j.claims.filter((c) => c.verdict !== 'SUPPORTED' && c.accepted).map((c) => c.accepted);
      // Rows whose line had not changed, copied from an earlier round by
      // scripts/carry-fact-check.mjs.
      const carried = j.claims.filter((c) => c.carriedFrom).length;
      return { file: `${dir}/${f}`, round: roundOf(f), date: j.checkedAt?.slice(0, 10), claims: j.claims.length, tally: tally(j.claims), unquoted, accepted, carried, stamped: Boolean(j.checkedAtTyped) };
    });

  const reviews = list(dir)
    .filter((f) => /^second-opinion(\.[\w-]+)?\.json$/.test(f))
    .map((f) => {
      const j = readJson(`${dir}/${f}`);
      // Reviews from before the full-text change (59f09ad) carry no mode:
      // each claim was read against the fact-checker's chosen passage.
      const fullText = j.claims.filter((c) => c.mode === 'full-text').length;
      // A source over second-opinion.mjs's limit was cut from the end until
      // 2026-12-10 (`truncated`), and is sent as excerpts since (`excerpts`).
      const cut = j.claims.filter((c) => c.truncated === true).length;
      const excerpted = j.claims.filter((c) => c.excerpts && Object.keys(c.excerpts).length).length;
      return {
        cut,
        excerpted,
        file: `${dir}/${f}`,
        date: j.reviewedAt?.slice(0, 10),
        model: j.model,
        servedBy: j.servedBy ?? [],
        claims: j.claims.length,
        fullText,
        passage: j.claims.length - fullText,
        tally: tally(j.claims),
      };
    })
    // Same-day files run in the order they were made: rounds, the final
    // review, then the full-text rerun.
    .sort((a, b) => a.date.localeCompare(b.date) || reviewRank(a.file) - reviewRank(b.file));

  const sources = existsSync(abs(`${dir}/sources/manifest.json`))
    ? (() => {
        const m = readJson(`${dir}/sources/manifest.json`);
        const by = tally(m.sources.map((x) => ({ verdict: x.status })));
        return { file: `${dir}/sources/manifest.json`, date: m.fetchedAt?.slice(0, 10), total: m.sources.length, by };
      })()
    : null;

  const drafting = list(`${dir}/drafting`).map((run) => {
    const files = list(`${dir}/drafting/${run}`);
    return { run, brief: files.includes('brief.md'), drafts: files.filter((f) => /^draft-\d+\.md$/.test(f)).length };
  });

  const research = list(`${dir}/research`);

  // Pages Claude opened in the human's Chrome (Claude in Chrome) and what it
  // read there, with screenshots beside the file.
  const browser = existsSync(abs(`${dir}/browser/readings.json`))
    ? { dir: `${dir}/browser`, ...readJson(`${dir}/browser/readings.json`) }
    : null;

  const comparisons = s.comparisons.filter((c) => c.exhibit === exhibit);

  // A finding is about this exhibit when its heading opens with it:
  // "Exhibit 013's date was ..." or "004's headline case count ...".
  const about = new RegExp(`^(?:Exhibit )?${exhibit}\\b`);
  const audits = s.audits
    .map((a) => ({ ...a, findings: a.findings.filter((f) => about.test(f.heading)).map((f) => f.n) }))
    .filter((a) => a.findings.length);

  return {
    published,
    runs,
    factChecks,
    checkedLate: CHECKED_LATE.includes(exhibit),
    reviews,
    sources,
    drafting: drafting.length ? { dir: `${dir}/drafting`, runs: drafting, recovered: !before(s.hooks.archive) } : null,
    research: research.length ? { dir: `${dir}/research`, runs: research.length } : null,
    browser,
    comparisons,
    audits,
    houseRules: s.hooks.houseRules ? { ...s.hooks.houseRules, inPlace: before(s.hooks.houseRules) } : null,
    logSince: s.runs[0]?.date ?? null,
  };
}

// "claude-opus-5-5" -> "Opus 5.5"; "claude-haiku-4-5-20251001" -> "Haiku 4.5".
export function modelName(id) {
  const m = id.match(/^claude-([a-z]+)-(\d+)-(\d+)/);
  return m ? `${m[1][0].toUpperCase()}${m[1].slice(1)} ${m[2]}.${m[3]}` : id;
}
