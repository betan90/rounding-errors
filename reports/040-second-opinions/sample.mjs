// Draws 60 of the 463 claims DeepSeek did not support, by a seeded shuffle, so
// a second agent can sort them again without choosing which ones it sees.
// node sample.mjs writes sample.json beside this file.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const REPORTS = path.resolve(HERE, '..');
const read = (f) => JSON.parse(readFileSync(f, 'utf8')); const rows = (j) => j.reviews ?? j.claims ?? j.results;
const SENT = { '017': 'fact-check-output.round4.json', '035': 'fact-check-output.round7.json', '036': 'fact-check-output.round2.json', '037': 'fact-check-output.round2.json' };
const all = [];
for (const folder of readdirSync(REPORTS).filter((d) => /^\d{3}-/.test(d)).sort()) {
  const dir = path.join(REPORTS, folder); if (!existsSync(path.join(dir, 'second-opinion-dissents.json'))) continue;
  const d = read(path.join(dir, 'second-opinion-dissents.json')); const fc = new Map(read(path.join(dir, SENT[d.exhibit] ?? 'fact-check-output.json')).claims.map((k) => [k.id, k]));
  const kind = new Map(); for (const [k, v] of Object.entries(d.kinds)) for (const id of Array.isArray(v.claims) ? v.claims : Object.keys(v.claims).map(Number)) kind.set(id, [k, Array.isArray(v.claims) ? (v.notes?.[id] ?? null) : v.claims[id]]);
  for (const r of rows(read(path.join(dir, d.review)))) { if (r.verdict === 'SUPPORTED') continue; const c = fc.get(r.id); const [group, reason] = kind.get(r.id);
    all.push({ key: `${d.exhibit}#${r.id}`, folder: `reports/${folder}`, claim: c.claim, sourceGiven: c.source, passage: c.passage, factChecker: c.verdict, factCheckerNote: c.notes ?? c.note ?? null, deepSeek: r.verdict, deepSeekReasoning: r.reasoning, deepSeekQuote: r.quote ?? null, mode: r.mode ?? null, sourcesUsed: r.sourcesUsed ?? null, notFetched: r.notFetched ?? null, filedAs: group, reason }); }
}
let s = 40; const rnd = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const a = all.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
const pick = a.slice(0, 60).sort((x, y) => x.key.localeCompare(y.key, 'en', { numeric: true }));
writeFileSync(path.join(HERE, 'sample.json'), JSON.stringify({ from: all.length, drawn: pick.length, seed: 40, claims: pick }, null, 2).replace(/<[^<>@\s]+@[^<>\s]+>/g, '<address removed>') + '\n');
const t = {}; for (const p of pick) t[p.filedAs] = (t[p.filedAs] ?? 0) + 1; console.log(all.length, pick.length, t, new Set(pick.map((p) => p.key.slice(0, 3))).size, 'exhibits'); console.log(pick.map((p) => p.key + ':' + p.filedAs).join(' '));
