// The figures for exhibit 040 (C2 until it was published), counted from the files this site keeps: every
// claim DeepSeek reviewed on an exhibit, what the fact-checker had said of the
// same claim, and what became of the ones DeepSeek did not support.
// node data.mjs           prints the counts
// node data.mjs --write   writes data.json beside this file
// node data.mjs --changed lists every claim whose text changed
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const REPORTS = path.resolve(HERE, '..');
const read = (f) => JSON.parse(readFileSync(f, 'utf8')); const rows = (j) => j.reviews ?? j.claims ?? j.results;
// The fact-check whose claims were sent: the last 1 before the review. It is
// the final file except on these 4, checked again after the review.
const SENT = { '017': 'fact-check-output.round4.json', '035': 'fact-check-output.round7.json', '036': 'fact-check-output.round2.json', '037': 'fact-check-output.round2.json' };
const claims = []; const exhibits = [];
for (const folder of readdirSync(REPORTS).filter((d) => /^\d{3}-/.test(d)).sort()) {
  const dir = path.join(REPORTS, folder); const f = path.join(dir, 'second-opinion-dissents.json'); if (!existsSync(f)) continue;
  const d = read(f); const r = rows(read(path.join(dir, d.review))); const fcFile = SENT[d.exhibit] ?? 'fact-check-output.json'; const fc = read(path.join(dir, fcFile)).claims;
  const by = new Map(fc.map((k) => [k.id, k])); if (fc.length !== r.length || r.some((k) => !by.has(k.id))) throw new Error(`${d.exhibit}: ${fcFile} has ${fc.length} claims, the review ${r.length}`);
  const kind = new Map(); for (const [k, v] of Object.entries(d.kinds)) for (const id of Array.isArray(v.claims) ? v.claims : Object.keys(v.claims).map(Number)) { if (kind.has(id)) throw new Error(`${d.exhibit} ${id} twice`); kind.set(id, k); }
  const settled = d.what.match(/on (\d+ December 2026)/)?.[1];
  for (const k of r) { const x = by.get(k.id); const v = d.kinds.changed;
    claims.push({ exhibit: d.exhibit, id: k.id, factChecker: x.verdict, deepSeek: k.verdict, became: kind.get(k.id) ?? null, firstDisputed: v?.firstDisputed?.[k.id] ?? null, changedOn: v?.changedOn?.[k.id] ?? null, note: (kind.get(k.id) && !Array.isArray(d.kinds[kind.get(k.id)].claims)) ? d.kinds[kind.get(k.id)].claims[k.id] : null, claim: x.claim, settled }); }
  exhibits.push({ exhibit: d.exhibit, review: d.review, reviewedAt: d.reviewedAt, sent: fcFile, claims: r.length, settled });
}
const n = (f) => claims.filter(f).length; const S = 'SUPPORTED'; const tally = (list, key) => list.reduce((t, c) => ((t[key(c)] = (t[key(c)] ?? 0) + 1), t), {});
const out = {
  what: 'Every claim DeepSeek reviewed in its latest review of each exhibit, beside the fact-checker\'s verdict on the same claim. Counted by data.mjs from reports/NNN-slug/.',
  exhibits: exhibits.length, claims: claims.length,
  factChecker: tally(claims, (c) => c.factChecker), deepSeek: tally(claims, (c) => c.deepSeek),
  bothSupported: n((c) => c.factChecker === S && c.deepSeek === S), onlyFactChecker: n((c) => c.factChecker === S && c.deepSeek !== S), onlyDeepSeek: n((c) => c.factChecker !== S && c.deepSeek === S), neither: n((c) => c.factChecker !== S && c.deepSeek !== S),
  disputed: n((c) => c.deepSeek !== S), became: tally(claims.filter((c) => c.deepSeek !== S), (c) => c.became), becameWhenSupported: tally(claims.filter((c) => c.deepSeek === S && c.became), (c) => c.became),
  onlyFactCheckerBecame: tally(claims.filter((c) => c.factChecker === S && c.deepSeek !== S), (c) => c.became), neitherBecame: tally(claims.filter((c) => c.factChecker !== S && c.deepSeek !== S), (c) => c.became),
  bySettled: tally(claims.filter((c) => c.deepSeek !== S), (c) => c.settled),
};
// The first 27 disagreements (exhibits 001 to 007, 1 August), as note 001 counted
// them, and the rerun with full texts of 23 October (exhibits 001 to 017, less
// 010): what became of the lines.
// 1 line corrected on 28 December had DeepSeek's support both times, so it is not
// in the dissents: 002#5, the US$6.8 billion. The fact-checker had doubted it.
const LATE = '2026-12-29'; const LATE_THOUGH_SUPPORTED = ['002#5']; const at = (n, id) => claims.find((c) => c.exhibit === n && c.id === id);
const early = { claims: 0, agree: 0, disagree: 0, emptyPassage: 0, changedBefore: [], correctedLate: [], correctedLateDeepSeekNot: [], correctedLateEmpty: [] };
// Not every reread had source texts: a claim whose source could not be fetched
// went with the fact-checker's passage again, and some texts were cut short.
const rerun = { exhibits: 0, claims: 0, withTexts: 0, cutShort: 0, passageAgain: 0, objections: 0, objectionsWithTexts: 0, objectionsFromPassage: 0, fromExcerpts: 0, wentAway: 0, stayed: 0, rereadWithTexts: 0, wentAwayWithTexts: 0, stayedWithTexts: 0, withdrawnSince: [], stayedAndCorrectedLate: 0, rows: {}, correctedLate: [], correctedLatePassedByFactChecker: [] };
for (const folder of readdirSync(REPORTS).filter((d) => /^\d{3}-/.test(d)).sort()) {
  const n = folder.slice(0, 3); const dir = path.join(REPORTS, folder); const p = path.join(dir, 'second-opinion.json'); const q = path.join(dir, 'second-opinion.fulltext.json');
  if (n <= '007') { const fc = new Map(read(path.join(dir, 'fact-check-output.json')).claims.map((k) => [k.id, k])); for (const k of rows(read(p))) { early.claims++; const x = fc.get(k.id); if (x.verdict === k.verdict) { early.agree++; continue; } early.disagree++; const empty = !String(x.passage ?? '').trim(); if (empty) early.emptyPassage++; const c = at(n, k.id); if (c.changedOn && c.changedOn < LATE) early.changedBefore.push(`${n}#${k.id}`); if (c.changedOn === LATE || LATE_THOUGH_SUPPORTED.includes(`${n}#${k.id}`)) { early.correctedLate.push(`${n}#${k.id}`); if (k.verdict !== S) early.correctedLateDeepSeekNot.push(`${n}#${k.id}`); if (empty) early.correctedLateEmpty.push(`${n}#${k.id}`); } } }
  if (existsSync(q)) { const full = new Map(rows(read(q)).map((k) => [k.id, k.verdict])); const texts = new Set(rows(read(q)).filter((k) => k.mode === 'full-text').map((k) => k.id));
    for (const k of rows(read(q))) { if (k.mode === 'full-text') { rerun.withTexts++; if (k.truncated) rerun.cutShort++; if (k.verdict !== S) rerun.objectionsWithTexts++; } else { rerun.passageAgain++; if (k.verdict !== S) rerun.objectionsFromPassage++; } if (k.verdict !== S && at(n, k.id).deepSeek === S) rerun.withdrawnSince.push(`${n}#${k.id}`); }
    for (const k of rows(read(p))) { if (k.verdict === S) continue; rerun.fromExcerpts++; if (texts.has(k.id)) { rerun.rereadWithTexts++; if (full.get(k.id) === S) rerun.wentAwayWithTexts++; else rerun.stayedWithTexts++; } if (full.get(k.id) === S) rerun.wentAway++; else { rerun.stayed++; if (at(n, k.id).changedOn === LATE) rerun.stayedAndCorrectedLate++; } }
    // [corrected on 28 December, changed before the rerun, no change needed]
    rerun.rows[n] = rows(read(q)).filter((k) => k.verdict !== S).reduce((r, k) => { const c = at(n, k.id); r[c.changedOn === LATE ? 0 : c.became === 'changed' || (c.changedOn && c.changedOn < LATE) ? 1 : 2]++; return r; }, [0, 0, 0]);
    rerun.exhibits++; for (const k of rows(read(q))) { rerun.claims++; if (k.verdict === S) continue; rerun.objections++; const c = at(n, k.id); if (c.changedOn === LATE) { rerun.correctedLate.push(`${n}#${k.id}`); if (c.factChecker === S) rerun.correctedLatePassedByFactChecker.push(`${n}#${k.id}`); } } }
}
// Why each of the 21 was corrected, sorted by Claude from the answers filed in
// second-opinion-dissents.json: no source could be found for it (in whole or in
// part), or it did not say what its source says.
rerun.correctedLateWhy = {
  noSource: ['001#7', '002#7', '002#10', '003#4', '003#11', '003#14', '004#2', '006#12', '007#1', '008#13', '011#26'],
  notWhatTheSourceSays: ['002#11', '003#6', '004#1', '004#4', '006#13', '008#5', '008#14', '009#9', '017#13', '017#17'],
};
if (Object.values(rerun.correctedLateWhy).flat().sort().join() !== [...rerun.correctedLate].sort().join()) throw new Error('correctedLateWhy does not cover the 21');
// Claims both models had supported, corrected on 28 December all the same. At
// least these 6: nobody has gone through all of the claims both supported.
const bothPassedAndCorrected = {
  '003#3': 'The gap of 4.8 trillion yuan as 1 Jiangsu. The source says it too. Jiangsu was 7.0 trillion.',
  '003#8': 'An expulsion given as the punishment for false data. The party\'s notice does not mention the data.',
  '003#12': 'The bureau taking the provinces\' figures in-house. It works them out with the provincial bureaus.',
  '009#12': 'The pandemic as the bureau\'s reason for its base year. Its own document gives another.',
  '011#23': 'A conspiracy with Eurostat and the IMF as part of the charge. In the source it is a public accusation, not the charge.',
  '011#25': 'A conviction made irreversible in 2018. It was annulled on 11 August 2026, before the exhibit went live.',
};
for (const key of Object.keys(bothPassedAndCorrected)) { const [n, id] = key.split('#'); const c = at(n, Number(id)); if (c.factChecker !== S || c.deepSeek !== S) throw new Error(key + ' was not supported by both'); }
Object.assign(out, { first27: early, octoberRerun: rerun, bothPassedAndCorrected, late: claims.filter((c) => c.changedOn === LATE).map((c) => ({ claim: `${c.exhibit}#${c.id}`, firstDisputed: c.firstDisputed, days: Math.round((Date.parse(LATE) - Date.parse(c.firstDisputed.slice(0, 10))) / 864e5), factChecker: c.factChecker })),
  // From the review files, git and the GitHub Actions run list, all UTC.
  line017: { claims: [13, 17], factCheckerRoundsThatPassedIt: 4, deepSeekPassage: '2026-10-23T13:01:56Z', commit: ['9882655', '2026-10-23T13:02:54Z'], live: ['run 39958033226', '2026-10-23T13:03:49Z'], deepSeekFullText: '2026-10-23T13:23:40Z', methodPageSaysNeverCaught: ['a968f33', '2026-10-23T14:03:37Z'], methodPageLive: ['run 39966458975', '2026-10-23T14:05:32Z'] },
  line008: { claims: [14], deepSeekPassage: '2026-08-11T23:41:45Z', commit: ['bc3cf4e', '2026-08-12T01:53:36Z'], live: ['run 31555141661', '2026-08-12T01:54:54Z'] } });
if (process.argv.includes('--changed')) for (const c of claims.filter((c) => c.became === 'changed')) console.log(`${c.exhibit}#${c.id} fc=${c.factChecker} ds=${c.deepSeek} disputed ${c.firstDisputed?.slice(0, 10) ?? '-'} changed ${c.changedOn ?? '-'} settled ${c.settled} | ${c.note}`);
else console.dir(out, { depth: 5, maxArrayLength: null });
if (process.argv.includes('--write')) writeFileSync(path.join(HERE, 'data.json'), JSON.stringify({ ...out, perExhibit: exhibits.map((e) => ({ ...e, disputed: n((c) => c.exhibit === e.exhibit && c.deepSeek !== S), became: tally(claims.filter((c) => c.exhibit === e.exhibit && c.became), (c) => c.became) })) }, null, 2) + '\n');
