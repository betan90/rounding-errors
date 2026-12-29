#!/usr/bin/env node
// Completes a fact-check that was limited to the lines that changed.
//
//   node scripts/carry-fact-check.mjs NNN [--drop 2,4,11] [--write]
//   node scripts/carry-fact-check.mjs notes/NNN ...   the same for a note
//
// A late fix used to mean 1 of 2 things: check the whole exhibit again, or have
// the fact-checker retype the rows that still stood, which costs money and lets
// a slip in. Now the checker writes only its own rows to
// reports/NNN-slug/fact-check-output.json, and this script puts the rows that
// still stand in front of them, copied from the newest
// fact-check-output.roundN.json and each marked `carriedFrom`. The deploy wants
// 1 report that covers the whole exhibit; the page says how many rows in it were
// carried (src/lib/exhibitRecord.mjs, src/components/MadeWith.astro).
//
// --drop names the rows of that round whose line is gone or was checked again.
// Without --write it changes nothing and prints what it would do, with a list to
// read by eye: every carried row that has a figure or a quoted phrase the exhibit
// no longer has. Those are the rows to drop, or to look at.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const given = args.find((a) => /^(notes\/\d{3}|\d{3}|[CD]\d+)$/.test(a));
const isNote = given?.startsWith('notes/');
const id = given?.replace('notes/', '');
// What the report calls itself: "037" for an exhibit, "note 009" for a note.
const label = isNote ? `note ${id}` : id;
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const fail = (msg) => { console.error(msg); process.exit(1); };
if (!id) fail('usage: node scripts/carry-fact-check.mjs NNN|notes/NNN [--drop 2,4,11] [--write]');

const drop = new Set((flag('--drop') ?? '').split(',').filter(Boolean).map(Number));
const folder = isNote ? given : readdirSync(path.join(ROOT, 'reports')).find((d) => d.startsWith(`${id}-`));
if (!folder || !existsSync(path.join(ROOT, 'reports', folder))) fail(`no reports folder for ${given}`);
const dir = path.join(ROOT, 'reports', folder);
const lastFile = path.join(dir, 'fact-check-output.json');
if (!existsSync(lastFile)) fail(`${folder} has no fact-check-output.json to complete`);
const rounds = readdirSync(dir)
  .map((f) => [f, Number(f.match(/^fact-check-output\.round(\d+)\.json$/)?.[1])])
  .filter(([, n]) => n)
  .sort((a, b) => b[1] - a[1]);
if (!rounds.length) fail(`${folder} has no earlier round to carry rows from`);

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const last = read(lastFile);
const [earlierName, round] = rounds[0];
const earlier = read(path.join(dir, earlierName));

for (const [name, r] of [['fact-check-output.json', last], [earlierName, earlier]])
  if (r.exhibit !== label) fail(`${name} is a report on ${JSON.stringify(r.exhibit)}, not on ${label}`);
if (last.claims.some((c) => c.carriedFrom)) fail('fact-check-output.json already has carried rows. Nothing to do.');
const has = new Set(earlier.claims.map((c) => c.id));
const unknown = [...drop].filter((n) => !has.has(n));
if (unknown.length) fail(`${earlierName} has no row ${unknown.join(', ')} to drop`);

// A row carried twice keeps the round that checked it.
const carried = earlier.claims
  .filter((c) => !drop.has(c.id))
  .map((c) => ({ ...c, carriedFrom: c.carriedFrom ?? `round ${round}` }));
const clash = carried.filter((c) => last.claims.some((d) => d.id === c.id)).map((c) => c.id);
if (clash.length) fail(`row ${clash.join(', ')} is in both reports. Drop it from the earlier one, or number the new rows past it.`);

// What the page says today: its file, and an exhibit's chart.
const plain = (s) => s.replace(/\\"/g, '"').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\*\*?|_/g, '').replace(/\s+/g, ' ');
const content = path.join(ROOT, 'src/content', isNote ? 'notes' : 'exhibits');
const file = readdirSync(content).find((f) => (isNote ? f.startsWith(`${id}-`) : f === `${folder}.md`));
if (!file) fail(`${given} is not in src/content/${isNote ? 'notes' : 'exhibits'}/`);
const page = path.join(content, file);
const layout = readFileSync(path.join(ROOT, 'src/layouts/ExhibitLayout.astro'), 'utf8');
const chart = !isNote && layout.match(new RegExp(`data\\.exhibit === '${id}' && <(\\w+)`))?.[1];
const today = plain(
  readFileSync(page, 'utf8') + (chart ? ` ${readFileSync(path.join(ROOT, 'src/components', `${chart}.astro`), 'utf8')}` : ''),
);
const digits = today.replace(/(\d),(?=\d{3})/g, '$1');
const look = [];
for (const c of carried) {
  const claim = plain(c.claim);
  const figures = (claim.match(/\d[\d,]*(\.\d+)?/g) ?? []).map((n) => n.replace(/,/g, '')).filter((n) => !new RegExp(`(?<![\\d.])${n.replace('.', '\\.')}(?![\\d])`).test(digits));
  const phrases = (claim.match(/"([^"]{12,})"/g) ?? []).map((q) => q.slice(1, -1)).filter((q) => !today.includes(q) && !today.includes(q.replace(/[.,]$/, '')));
  if (figures.length || phrases.length) look.push({ id: c.id, claim, figures, phrases });
}

const tally = {};
for (const c of [...carried, ...last.claims]) tally[c.verdict] = (tally[c.verdict] ?? 0) + 1;
console.log(`${folder}: ${carried.length} rows carried from round ${round}${drop.size ? `, ${drop.size} dropped` : ''}, ${last.claims.length} new. ${carried.length + last.claims.length} in all: ${Object.entries(tally).map(([v, n]) => `${n} ${v}`).join(', ')}.`);
if (look.length) {
  console.log(`\nRead these ${look.length} by eye. Each has something the exhibit no longer says in those words:`);
  for (const l of look) console.log(`  ${l.id}  ${l.claim.slice(0, 180)}\n      not found: ${[...l.figures, ...l.phrases.map((p) => `"${p.slice(0, 90)}"`)].join(' | ')}`);
}

if (!args.includes('--write')) {
  console.log('\nNothing written. Add --write to save.');
} else {
  writeFileSync(lastFile, `${JSON.stringify({ ...last, claims: [...carried, ...last.claims] }, null, 2)}\n`);
  console.log(`\nsaved ${path.relative(ROOT, lastFile)}`);
}
