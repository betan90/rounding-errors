#!/usr/bin/env node
// Mechanical checks for the house rules a script can judge (CLAUDE.md for
// voice, .claude/rules/ for the exhibit and lesson templates):
//   1. no em dashes, anywhere in the file (BLOCKING)
//   2. exhibit body 500 words max across its prose sections (BLOCKING)
//   3. counts written as numerals, not words (WARNING: the rule has exceptions
//      a regex can't judge, like verbatim source titles, so a human decides)
// And the exhibit-template rules config.ts's zod schema can't express
// (zod checks types; these check house conventions):
//   4. verdict is exactly 3 rows: Fraud detected, Rules broken, Usefulness of ...
//   5. exactly 1 ledger row has gap: true
//   6. exhibit is 3 digits and matches the file name; a piece not published
//      yet goes by its draft name instead (C1, D1), which a local build accepts
//      with a WARNING and the deploy's build on GitHub refuses
//   7. disclosure names Claude, the errors, and the figure check
//   8. chartNote states a reason: no "pending"/TODO, no trailing period
//      (ChartPending.astro appends one)
//   9. a chart wired in ExhibitLayout.astro or a chartNote, exactly one
//      (BLOCKING in --all/prebuild; a WARNING in hook mode, because the
//      site-builder writes the exhibit before it wires the chart)
//  10. tags come from the vocabulary in .claude/rules/exhibits.md (WARNING: new tags are allowed,
//      near-duplicates are not, and only a human can tell which this is)
//  18. from exhibit 031 on, the fact-check made after the last fix is archived
//      as reports/NNN-slug/fact-check-output.json, and every claim it leaves
//      short of SUPPORTED says why it stands in an `accepted` line (BLOCKING in
//      the deploy's build on GitHub, whichever route made the exhibit; a
//      WARNING in a local build, because the site-builder test-builds an
//      exhibit before its last check; not run by the hook)
//  19. no 2 exhibits share a number or a draft name (BLOCKING, --all only)
//  20. from exhibit 037 on, `draft` keeps the name it was drafted under, and
//      its letter fits the claude-duet tag the "Built by" label is read from
//      (WARNING: a piece may start in 1 place and be built in the other)
// And the lesson-template rules (src/content/lessons/), all BLOCKING:
//  11. lesson is 3 digits and matches the file name
//  12. every livesIn path exists in the repo, or is marked tracked: false: a
//      path starting with ~, or a repo file git ignores (which then must
//      not be tracked; it need not exist, because a CI checkout has none)
//  13. every source has an https link, and there is at least 1
//  14. the disclosure's 3 statements, as for an exhibit
//  15. body sections come from the template, in order, 700 words max
//  17. an `updates` entry that names a lesson names one that exists
//  16. a verdict from the 3 allowed, and a `simpler` line that backs it
//
// Three ways to run it:
//   node scripts/check-house-rules.mjs src/content/exhibits/*.md   (manual audit)
//   node scripts/check-house-rules.mjs --all   (every exhibit, note and lesson; runs as
//     npm's prebuild, so a file that reached src/content without Write or Edit,
//     e.g. by cp, still can't build)
//   as a Claude Code PostToolUse hook: reads the hook JSON on stdin, checks the
//   one file just written, and reports back to Claude if a rule broke.
//
// Exit codes: 0 clean or warnings only, 1 blocking failure (CLI mode).

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import yaml from 'js-yaml';

// Published content, plus the drafter's repo-root drafts (exhibit-NNN-slug.md),
// so a draft gets checked when it is written, not first at build time.
const CONTENT = /[\\/]src[\\/]content[\\/](exhibits|notes|lessons)[\\/][^\\/]+\.md$/;
const MAX_BODY_WORDS = 500;
const MAX_LESSON_WORDS = 700;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const LAYOUT = path.join(ROOT, 'src', 'layouts', 'ExhibitLayout.astro');
// What an exhibit is called: 3 digits once it is published, a draft name until
// then ("Draft names and numbers" in .claude/rules/exhibits.md).
const DRAFT_NAME = /^[CD][1-9]\d*$/;
const NAMED = /^(\d{3}|[CD][1-9]\d*)-.+\.md$/;
const ROOT_DRAFT = /^exhibit-(\d{3}|[CD][1-9]\d*)-.+\.md$/;
const isDraft = (file) =>
  path.resolve(path.dirname(file)).toLowerCase() === ROOT.toLowerCase() &&
  ROOT_DRAFT.test(path.basename(file));

// Live vocabulary from the Tags section of .claude/rules/exhibits.md. Update both together.
const TAGS = new Set([
  'correlation-someone-believed', 'outlived-the-evidence', 'measurement-definitions',
  'healthcare', 'crime', 'education', 'epidemiology', 'gdp', 'national-accounts',
  'inflation', 'imf', 'provincial-data', 'environment',
  'europe', 'asia', 'latin-america', 'africa', 'north-america',
  'self-audit', 'claude-duet',
]);

// Rule 18, agreed on 23 December 2026: 024 and 025 had gone live from Claude
// Duet with no fact-check and 026 before its own, and nothing in the repo could
// tell. Every deploy runs this script on GitHub, so it holds for both routes.
const FINAL_CHECK_FROM = 31;
const IN_DEPLOY = process.env.GITHUB_ACTIONS === 'true';

// Rules 6, 19 and 20, agreed on 24 December 2026: a piece planned on the laptop
// and 1 made in Claude Duet had both taken 036, and 3 drafts held 031 to 033.
const DRAFT_NAME_FROM = 37;

function finalCheckProblem(exhibit, file) {
  const rel = `reports/${path.basename(file, '.md')}/fact-check-output.json`;
  const report = path.join(ROOT, rel);
  if (!existsSync(report)) {
    const dir = path.dirname(report);
    const rounds = existsSync(dir) ? readdirSync(dir).filter((f) => /^fact-check-output\.round\d+\.json$/.test(f)).length : 0;
    return `exhibit ${exhibit} has no final fact-check: ${rel} is missing${rounds ? ` (earlier rounds there: ${rounds})` : ''}. Run the fact-checker on the text as it now stands and archive its report under that name`;
  }
  let j;
  try { j = JSON.parse(readFileSync(report, 'utf8')); } catch (e) { return `${rel} is not valid JSON: ${e.message.split('\n')[0]}`; }
  if (j.exhibit !== exhibit) return `${rel} is a report on ${JSON.stringify(j.exhibit)}, not on exhibit ${exhibit}`;
  if (!Array.isArray(j.claims) || !j.claims.length) return `${rel} checks no claims`;
  const open = j.claims.filter((c) => c.verdict !== 'SUPPORTED' && !(typeof c.accepted === 'string' && c.accepted.trim()));
  if (!open.length) return null;
  return `${rel} leaves ${open.length === 1 ? 'claim' : 'claims'} ${open.map((c) => c.id).join(', ')} short of SUPPORTED. Fix the text and check it again, or say why each one stands in an "accepted" line beside its verdict`;
}

function wiredCharts() {
  if (!existsSync(LAYOUT)) return new Set();
  return new Set([...readFileSync(LAYOUT, 'utf8').matchAll(/data\.exhibit === '(\w+)'/g)].map((m) => m[1]));
}

function checkSchema(data, file, { strictChart }) {
  const blocking = [];
  const warnings = [];

  const keys = (data.verdict ?? []).map((v) => v.key);
  if (keys.length !== 3 || keys[0] !== 'Fraud detected' || keys[1] !== 'Rules broken' || !/^Usefulness of /.test(keys[2] ?? '')) {
    blocking.push(`verdict keys are [${keys.join(' | ')}]; need exactly [Fraud detected | Rules broken | Usefulness of ...]`);
  }

  const gaps = (data.ledger ?? []).filter((r) => r.gap === true).length;
  if (gaps !== 1) blocking.push(`ledger has ${gaps} rows with gap: true; need exactly 1`);

  const num = path.basename(file).replace(/^exhibit-/, '').match(NAMED)?.[1];
  const unnumbered = DRAFT_NAME.test(data.exhibit ?? '');
  if (typeof data.exhibit !== 'string' || !(/^\d{3}$/.test(data.exhibit) || unnumbered)) {
    blocking.push(`exhibit is ${JSON.stringify(data.exhibit)}; need a 3-digit string like "006", or a draft name like "C1" until it is published`);
  } else if (num && num !== data.exhibit) {
    blocking.push(`exhibit "${data.exhibit}" does not match the file name's "${num}"`);
  } else if (unnumbered && CONTENT.test(file)) {
    const problem = `exhibit ${data.exhibit} is still under its draft name. It takes the next free number just before the push: the steps are under "Draft names and numbers" in .claude/rules/exhibits.md`;
    IN_DEPLOY ? blocking.push(problem) : warnings.push(`the deploy will refuse this: ${problem}`);
  }

  const draftName = unnumbered ? data.exhibit : data.draft;
  if (typeof draftName === 'string') {
    const duet = (data.tags ?? []).includes('claude-duet');
    if (duet !== draftName.startsWith('D')) warnings.push(`${draftName} ${duet ? 'has' : 'lacks'} the claude-duet tag, so its page says "Built by Claude ${duet ? 'Duet' : 'Code'}". Right only if that is where it was built`);
  } else if (CONTENT.test(file) && Number(data.exhibit) >= DRAFT_NAME_FROM) {
    warnings.push(`exhibit ${data.exhibit} has no draft line (draft: "C1"), so any agent run logged under its draft name is missing from its page`);
  }

  const d = data.disclosure ?? '';
  if (!/Claude/.test(d) || !/errors/i.test(d) || !/checked/i.test(d)) {
    blocking.push('disclosure must state: drafted with AI (Claude), errors are the author\'s, every figure checked against the linked primary source');
  }

  if (data.chartNote != null) {
    if (/\bpending\b|\bTODO\b|\bTBD\b/i.test(data.chartNote)) blocking.push('chartNote reads like a TODO; it must state why there is no chart');
    if (/\.\s*$/.test(data.chartNote)) blocking.push('chartNote ends with a period; ChartPending.astro adds one');
  }

  // Only published exhibits can be wired; a root draft isn't built yet.
  if (CONTENT.test(file) && (/^\d{3}$/.test(data.exhibit ?? '') || unnumbered)) {
    const wired = wiredCharts().has(data.exhibit);
    const noted = data.chartNote != null;
    const problem = wired && noted
      ? 'has both a wired chart and a chartNote; pick one'
      : !wired && !noted
        ? `has no chart wired in ExhibitLayout.astro and no chartNote`
        : null;
    if (problem) (strictChart ? blocking : warnings).push(`exhibit ${data.exhibit} ${problem}`);
  }

  for (const t of data.tags ?? []) {
    if (!TAGS.has(t)) warnings.push(`tag "${t}" is not in the tag vocabulary in .claude/rules/exhibits.md; add it there if it is genuinely new, or use the existing tag it duplicates`);
  }

  return { blocking, warnings };
}

// Lessons (.claude/rules/lessons.md, "Lesson template"). A lesson exists to say where a
// feature lives, so every repo path it names must exist, every path outside
// the repo must say so, and every source must be a link. All blocking.
let trackedFiles = null;
const TRACKED = () => (trackedFiles ??= new Set(execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }).split(/\r?\n/)));
const LESSON_VERDICTS = ['earns its keep', 'works, but simpler would do', 'learning only'];
const LESSON_SECTIONS = ['What it is', 'What it does here', 'What went wrong', 'Try it'];
function checkLesson(data, file, body) {
  const blocking = [];
  const num = path.basename(file).match(/^(\d{3})-/)?.[1];
  if (typeof data.lesson !== 'string' || !/^\d{3}$/.test(data.lesson)) blocking.push(`lesson is ${JSON.stringify(data.lesson)}; need a 3-digit string like "001"`);
  else if (num && num !== data.lesson) blocking.push(`lesson "${data.lesson}" does not match the file name's "${num}"`);

  if (!LESSON_VERDICTS.includes(data.verdict)) blocking.push(`verdict is ${JSON.stringify(data.verdict)}; need 1 of: ${LESSON_VERDICTS.join(' | ')}`);
  if (typeof data.simpler !== 'string' || data.simpler.trim().length < 20) blocking.push('simpler is missing: 1 or 2 sentences on what the feature saves here, or what the simpler way would be');

  for (const u of data.updates ?? []) {
    if (u.lesson != null && !readdirSync(path.join(ROOT, 'src', 'content', 'lessons')).some((f) => f.startsWith(`${u.lesson}-`))) blocking.push(`updates names lesson ${u.lesson}, which does not exist`);
  }

  const lives = data.livesIn ?? [];
  if (!lives.length && data.status === 'in use') blocking.push('status is "in use" but livesIn is empty: name the files');
  for (const l of lives) {
    const p = String(l.path ?? '');
    if (p.startsWith('~')) {
      if (l.tracked !== false) blocking.push(`livesIn ${p}: a path outside the repo needs tracked: false`);
    } else if (l.tracked === false) {
      // A repo file git ignores (settings.local.json, audit-state.json) exists
      // only on the machine that made it. A CI checkout has none, so it can't
      // be required to exist; it must at least not be tracked.
      if (TRACKED().has(p)) blocking.push(`livesIn ${p}: marked tracked: false, but git tracks it`);
    } else if (!existsSync(path.join(ROOT, p))) {
      blocking.push(`livesIn ${p}: no such file or folder in the repo`);
    }
  }

  if (!(data.sources ?? []).length) blocking.push('a lesson needs at least 1 source');
  for (const s of data.sources ?? []) {
    if (!/^https:\/\//.test(s.url ?? '')) blocking.push(`source "${String(s.text).slice(0, 50)}" has no https link`);
  }

  const d = data.disclosure ?? '';
  if (!/Claude/.test(d) || !/errors/i.test(d) || !/checked/i.test(d)) {
    blocking.push('disclosure must state: drafted with AI (Claude), errors are the author\'s, every claim checked against the linked documentation and the named files');
  }

  const heads = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  const stray = heads.filter((h) => !LESSON_SECTIONS.includes(h));
  if (stray.length) blocking.push(`body sections [${stray.join(' | ')}] are not in the lesson template: ${LESSON_SECTIONS.join(' · ')}`);
  for (const need of ['What it is', 'What it does here', 'Try it']) if (!heads.includes(need)) blocking.push(`body is missing "## ${need}"`);
  if (!stray.length && heads.join('|') !== LESSON_SECTIONS.filter((h) => heads.includes(h)).join('|')) blocking.push('body sections are out of order or repeated');

  const words = bodyWordCount(body);
  if (words > MAX_LESSON_WORDS) blocking.push(`body is ${words} words; the lesson limit is ${MAX_LESSON_WORDS}`);
  return blocking;
}

// Cardinal number words. "one" is left out on purpose: "this one", "one per
// exhibit" and "one origin" are all allowed by CLAUDE.md, and a regex can't
// tell them from a count.
const NUMBER_WORDS = [
  'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen', 'twenty', 'thirty', 'forty', 'fifty',
  'sixty', 'seventy', 'eighty', 'ninety', 'hundred', 'thousand',
];
const NUMBER_RE = new RegExp(`\\b(${NUMBER_WORDS.join('|')})\\b`, 'gi');

// Quoted spans are verbatim source text, which CLAUDE.md says is never
// restyled. Strip them before looking for number words.
// Also strip the shapes that aren't counts: fractions ("three quarters")
// and vague magnitudes ("several hundred million").
function stripQuotes(s) {
  return s
    .replace(/\b\w+ (quarters|thirds|halves|fifths)\b/gi, ' ')
    .replace(/\b(several|a few|many) (hundred|thousand)\b/gi, ' ')
    .replace(/"[^"]*"/g, ' ')
    .replace(/“[^”]*”/g, ' ')
    .replace(/'[^']*'(?!\w)/g, ' ');
}

function splitFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { fm: m[1], body: m[2] } : { fm: '', body: text };
}

// Every string value in the frontmatter, with the key path it came from.
function frontmatterStrings(fm) {
  const out = [];
  let data;
  try { data = yaml.load(fm) ?? {}; } catch { return out; }
  (function walk(v, path) {
    if (typeof v === 'string') out.push({ path, text: v });
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
  })(data, '');
  return out;
}

function bodyWordCount(body) {
  return body
    .split(/\r?\n/)
    .filter((line) => !/^\s*#/.test(line)) // headings are not prose
    .join(' ')
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

export function checkFile(file, { strictChart = true, finalCheck = true } = {}) {
  file = path.resolve(file);
  const text = readFileSync(file, 'utf8');
  const blocking = [];
  const warnings = [];

  text.split(/\r?\n/).forEach((line, i) => {
    if (line.includes('—')) blocking.push(`line ${i + 1}: em dash: ${line.trim().slice(0, 100)}`);
  });

  const { fm, body } = splitFrontmatter(text);
  const isExhibit = /[\\/]exhibits[\\/]/.test(file) || isDraft(file);

  if (isExhibit) {
    const words = bodyWordCount(body);
    if (words > MAX_BODY_WORDS) blocking.push(`body is ${words} words; the limit is ${MAX_BODY_WORDS}`);

    let data = null;
    try { data = yaml.load(fm); } catch (e) { blocking.push(`frontmatter is not valid YAML: ${e.message.split('\n')[0]}`); }
    if (data && typeof data === 'object') {
      const s = checkSchema(data, file, { strictChart });
      blocking.push(...s.blocking);
      warnings.push(...s.warnings);
      if (finalCheck && CONTENT.test(file) && /^\d{3}$/.test(data.exhibit ?? '') && Number(data.exhibit) >= FINAL_CHECK_FROM) {
        const problem = finalCheckProblem(data.exhibit, file);
        if (problem) IN_DEPLOY ? blocking.push(problem) : warnings.push(`the deploy will refuse this: ${problem}`);
      }
    }
  }

  // A note has no template rules, but its frontmatter must still parse, or the
  // hook passes a file the build then rejects (note 004, 15 November 2026).
  if (/[\\/]notes[\\/]/.test(file)) {
    try { yaml.load(fm); } catch (e) { blocking.push(`frontmatter is not valid YAML: ${e.message.split('\n')[0]}`); }
  }

  if (/[\\/]lessons[\\/]/.test(file)) {
    let data = null;
    try { data = yaml.load(fm); } catch (e) { blocking.push(`frontmatter is not valid YAML: ${e.message.split('\n')[0]}`); }
    if (data && typeof data === 'object') blocking.push(...checkLesson(data, file, body));
  }

  const spots = [
    ...frontmatterStrings(fm).filter(({ path }) => !/url$/i.test(path)).map(({ path, text: t }) => ({ where: `frontmatter ${path}`, text: t })),
    ...body.split(/\r?\n/).map((line, i) => ({ where: `body line ${i + 1}`, text: line })),
  ];
  for (const { where, text: t } of spots) {
    const hits = stripQuotes(t).match(NUMBER_RE);
    if (hits) warnings.push(`${where}: spelled-out number "${[...new Set(hits)].join('", "')}" (fine only if it is inside a verbatim title or quote)`);
  }

  return { file, blocking, warnings };
}

function format({ file, blocking, warnings }) {
  const lines = [];
  if (blocking.length) lines.push(`House-rule violations in ${file} (CLAUDE.md and .claude/rules/):`, ...blocking.map((b) => `  BLOCKING ${b}`));
  if (warnings.length) lines.push(`${blocking.length ? '' : `House-rule warnings in ${file}:\n`}${warnings.map((w) => `  CHECK ${w}`).join('\n')}`);
  return lines.join('\n');
}

async function readStdin() {
  let s = '';
  for await (const chunk of process.stdin) s += chunk;
  return s;
}

// Rule 19. 2 files for 037 each pass every check on 1 file, and git takes both,
// because their names differ after the number.
function sharedNames(files) {
  const users = new Map();
  for (const f of files.filter((f) => /[\\/]exhibits[\\/]/.test(f))) {
    let data = null;
    try { data = yaml.load(splitFrontmatter(readFileSync(f, 'utf8')).fm); } catch { /* checkFile reports it */ }
    for (const n of new Set([data?.exhibit, data?.draft])) if (n) users.set(n, [...(users.get(n) ?? []), path.basename(f)]);
  }
  return [...users].filter(([, fs]) => fs.length > 1).map(([n, fs]) => `${fs.join(' and ')} both use ${n}: the 1 that is not live yet takes the next free number, or its own draft name`);
}

let args = process.argv.slice(2);
let clashes = [];
if (args[0] === '--all') {
  args = ['exhibits', 'notes', 'lessons'].flatMap((dir) => {
    const d = path.join(ROOT, 'src', 'content', dir);
    return existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f)) : [];
  });
  // A root draft whose exhibit is already published is a second copy to edit
  // by mistake (the 2026-11-14 audit found 019's, 11 days stale). A warning:
  // it is gitignored, so it can't ship, and only a human or the main session
  // should decide it holds nothing the live copy lacks.
  const published = new Set(args.map((f) => path.basename(f)));
  clashes = sharedNames(args);
  for (const f of readdirSync(ROOT).filter((f) => ROOT_DRAFT.test(f))) {
    if (published.has(f.replace(/^exhibit-/, ''))) {
      console.log(`House-rule warnings in ${f}:\n  CHECK root draft of a published exhibit: settle any difference with src/content/exhibits/${f.replace(/^exhibit-/, '')}, then delete it`);
    }
  }
}

if (args.length) {
  // CLI mode: audit the files given.
  let failed = clashes.length > 0;
  if (failed) console.log(['House-rule violations in src/content/exhibits/ (CLAUDE.md and .claude/rules/):', ...clashes.map((c) => `  BLOCKING ${c}`)].join('\n'));
  for (const f of args) {
    const r = checkFile(f);
    if (r.blocking.length) failed = true;
    const msg = format(r);
    console.log(msg || `ok  ${f}`);
  }
  process.exitCode = failed ? 1 : 0;
} else {
  // Hook mode: one file, from the PostToolUse payload on stdin. No
  // process.exit() here: on Windows it can cut off stdout before the pipe
  // drains, and Claude would see nothing.
  const input = JSON.parse((await readStdin()) || '{}');
  const file = input.tool_input?.file_path ?? input.tool_response?.filePath ?? '';
  const r = (CONTENT.test(file) || isDraft(file)) && existsSync(file) ? checkFile(file, { strictChart: false, finalCheck: false }) : null;
  const msg = r ? format(r) : '';

  if (msg) {
    // decision "block" on PostToolUse does not undo the write; it hands the
    // reason to Claude as feedback it must deal with before moving on.
    const out = r.blocking.length
      ? { decision: 'block', reason: msg }
      : { hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: msg } };
    process.stdout.write(JSON.stringify(out));
  }
}
