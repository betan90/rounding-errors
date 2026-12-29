// What became of every claim DeepSeek did not support on exhibits 001 to 023,
// decided on 28 December 2026 by going back to the source texts. Writes
// reports/NNN-slug/second-opinion-dissents.json for each (the files for 024 to
// 037 were written on 24 December), and stops if a claim is missing or is
// counted twice: node settle.mjs [--write]
// On 29 December, after a fact-check, 001's claims 3, 9 and 10 were moved to the
// changed ones, and 011's 26 got a second date.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const T = '2026-12-29';
// changed: { id: [date of the fix, reason] }
const D = {
  '001': { moved: '3, 9 and 10 were moved to the changed ones',
    changed: { 3: ['2026-08-03', "The comparison with Greece had no source. It got Eurostat's figure for Greece, and \"roughly\" became \"close to\". The 241.7 is this site's subtraction, and is right."], 9: ['2026-08-03', "No source listed had the IMF's view. Its 2017 report on Ireland was added. It calls GNI* \"a more stable and prudent measure\", and turns scripts away."], 10: ['2026-08-03', 'The 30% had no source. The same report has it: GNI* was about 30 percent below GDP in 2015.'], 7: [T, "Apple's share had no source that could be found. It is now an economist's estimate, with a link."], 8: ['2026-08-03', "Eurostat had not signed off. It called the revision \"plausible\", and the line now says so."], 19: ['2026-08-03', "The Euronews address was a 404. It was replaced."] },
    missed: { 15: 'Euronews calls the -2.0% a preliminary estimate for the first quarter of 2026, which is what a flash estimate is.', 20: "The bank's text says GDP contracted by 3.8% in the last quarter of 2025." } },
  '002': { own: [3], changed: { 7: [T, "The provinces' own price figures had no source. They have 1 now, with the 2 averages."], 10: [T, "The new leadership had no source and was cut. The IMF's mission has 1 now, and it was 1 mission, not several."], 11: [T, "The finding on the data was the Executive Board's, not the managing director's."] } },
  '003': { changed: { 4: [T, "The cable had no source in the list. It is now quoted and linked."], 6: [T, "It is a local economist's account of a national audit, and the lower figure is under 1.1 billion."], 10: ['2026-08-03', "The district's admission came about a year later, not within weeks."], 11: [T, "The article listed could not be found. The source is now the bureau's own page."], 14: [T, 'No source listed shows a gap close to zero. The line now gives what the 2021 yearbook says of the sum.'] },
    notSent: { 5: "The passage has the post, as head of the provincial government. The month is in the address of the Caixin report, now linked." } },
  '004': { own: [3, 10], changed: { 1: [T, "2,498 is not the count in the state's own report, which says 2,516."], 2: [T, "229 could not be traced to the state. The page now uses the federal 214."], 4: [T, "Sandler's book gives no percentage for sugar. The 90% is in later accounts."] },
    notSent: { 5: "The newspaper's archive page turns scripts away. The fact-checker read the quotation in a search engine's copy." } },
  '005': { notSent: { 2: "The Campbell review says the film indicated success rates \"that varied between 80% and 90%\".", 5: "The same review refers to \"Finckenauer's own concerns about randomization integrity\"." } },
  '006': { changed: { 12: [T, "The police department's part in the launch had no source in the list. It has 1 now."], 13: [T, "Police still teach the program, the revision began by 2002, and \"evidence-based\" said too much. The line was rewritten."] },
    notSent: { 7: "The title and the section heading are on the report's page, not in the passage.", 9: "The 6 evaluations and the grades are elsewhere in the GAO report, now linked.", 14: "The authors, the 6 years and the 1998 date are in the paper's own citation, not in the passage." } },
  '007': { own: [12], changed: { 1: [T, "No source listed had a tracker's goal. The row now names Fitbit, with its help page as the source."] }, notSent: { 9: "The Lancet turns scripts away. The fact-checker read the 6,000 to 8,000 in a search engine's copy of the paper." } },
  '008': { own: [15], changed: { 5: [T, 'The source says there is no official baseline year. The page now says so.'], 13: [T, 'No source counts 5. The page now says several.'], 14: [T, "The researchers did not clear anyone. The article opens with them \"pointing to cherry-picked data\". Their words are now given."] } },
  '009': { own: [1, 16, 17], changed: { 14: ['2026-08-16', 'The line had no source and was cut before the page went live. It came back with 1, which is behind a paywall, and says so.'], 15: ['2026-08-12', 'The day was wrong. The source line now gives the month.'], 9: [T, 'The 34.4% is a rise in naira, printed beside dollar figures that rose 29%. The bureau\'s own total in naira is now a source.'] },
    notSent: { 10: "Africa Check turns scripts away. The fact-checker read the professor's words in a search engine's copy.", 11: 'The same page has the order of the 4 economies. It is the order on the figures for 2024, and since 29 December the line says so.' } },
  '010': { own: [2, 4, 13, 14, 19, 27, 28, 30],
    changed: { 1: ['2026-11-05', 'The title said 3 of the figures were wrong. The reports show 2.'], 3: ['2026-11-15', 'The label said "by the exhibit\'s own cited sources". 1 source was Wikipedia. The label now says "marked".'], 5: ['2026-11-05', '3 became 2: 1 claim was unsourced, not wrong.'], 6: ['2026-11-05', 'The same 3.'], 7: ['2026-11-05', 'The same claim, on exhibit 007.'], 8: ['2026-11-05', 'More than 1 of the claims had no address to try. The phrase was cut.'], 9: ['2026-11-05', '2 of the 8 were only plausible, not shown true.'], 12: ['2026-11-05', 'The same 3.'], 16: ['2026-11-05', 'Exhibits 001 to 006 were checked after they were published, not before.'], 18: ['2026-11-05', 'A program of 1994 was on record, so 2015 was not the only one.'], 20: [T, 'Search had confirmed 13 of the 16, not all.'], 21: ['2026-11-05', 'The pages turned scripts away, not readers.'], 22: ['2026-11-05', 'More than 2 exhibits had been corrected.'], 26: ['2026-11-05', 'For 6 of the 9, the text checked was already published.'], 32: ['2026-11-05', 'The audit did not rerun with every exhibit. The status now says it was counted once.'] },
    missed: { 17: "The line says that exhibit 003 had the dates wrong. DeepSeek read it as saying the dates were right." },
    notSent: { 25: "The commit's date was sent, as a count of seconds since 1970. The dates of the reports were not." } },
  '011': { moved: '26 got a second date: half of it was still on the page', own: [28, 29], changed: { 20: ['2026-10-04', 'No source listed says which year was assessed for the euro. The line was cut.'], 21: ['2026-10-04', "The Commission's other causes, the recession and the election year, were added."], 22: ['2026-10-04', 'No source listed has the 20 years. The words were cut.'], 26: [T, 'No source says that no court found the number wrong. That half went on 4 October 2026. No source says that Eurostat never withdrew the figure either, and in 2012 it published 15.6% for the same year. That half stayed until December.'] },
    missed: { 14: "The report is titled as a revision of the figures, and gives new ones." } },
  '012': { own: [3, 18, 21], missed: { 17: "Table 3 has 1.9% in each of the 3 rows with 1 error, against 2.2%.", 19: 'DeepSeek called the line wrong, then gave the same figures.' } },
  '013': { own: [2], notSent: { 3: "The author and the year are in the paper's own citation, not in the passage.", 5: "The passage is from the society's magazine, The Physiologist, and does not name itself.", 28: "The words are in Valtin's paper, which was not among the texts sent." } },
  '014': { own: [23, 36], changed: { 33: ['2026-10-10', 'No page gives the files\' date. It was cut before the exhibit went live.'], 37: ['2026-10-10', 'No source says what most people remember. The line was cut before the exhibit went live.'] },
    notSent: { 34: "The 2 figures are in the health agency's archive of files, not on its page.", 35: 'So are the 25 daily figures.' } },
  '015': { own: [24], changed: { 34: ['2026-10-10', 'The 3 institutions were this site\'s own count. The number was cut before the exhibit went live.'] },
    notSent: { 4: "The 2 counts are in the statistics office's bulletin.", 6: "The 800,000 is in the report's text. The passage sent was the footnote to it.", 16: 'The 19% is in another passage of the same report, quoted for claim 4.', 17: "The regulator's removal of the label is in the regulator's own report.", 29: "The month is on the report's cover.", 39: 'The report is the inspectorate\'s own.', 52: 'The 4 figures are in a spreadsheet DeepSeek was sent as unreadable text.' } },
  '016': { own: [1, 3, 16, 19, 31], missed: { 24: 'The quotation is word for word. It leaves out "(fig 1)".' } },
  // the first review of the draft had the 2 lines as claims 11 and 15
  '017': { fc: 'fact-check-output.round4.json', first: '2026-10-23T12:43:40.921Z', own: [4, 22, 23, 37, 45, 49, 50, 55],
    changed: { 13: [T, "The page said the statistics office does not explain its 2 figures for 2010. It does. DeepSeek pointed at the change, a year of 40 weeks and not 52."], 17: [T, 'The same line, in the note under the table.'] },
    missed: { 36: 'The article has "probably false" 4 times, counted by script.', 51: '5,600 less 4,370 is 1,230, as the line says.' } },
  '018': { own: [3, 50, 51, 54, 55], missed: { 4: 'The line is about 2 pages. The page DeepSeek cites is a third.', 10: 'The line says that the 1,363 matches are the ones called official, and so does the source.', 22: "The page has both pairs, as given. It lists matches first, then goals.", 52: 'The line is about Pelé on both lists, 8th and 1st, and both ranks are on the page.' },
    notSent: { 2: "The date is on the page, and was not in the text sent.", 35: "The club's site turns scripts away. The page says it was read through a newspaper.", 44: "The figure is the club's own, and the page says so.", 46: "So is this account, and the page says so." } },
  '019': { own: [37, 38], missed: { 13: 'DeepSeek found every part of the line in the source, then marked it down.', 23: 'The notice has 14 rows. 3 of them cover 3, 3 and 5 people, which makes 22.', 39: 'The table has 0.5% in every month of 2015. DeepSeek read the range as starting at 0.6.' } },
  '020': { own: [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 29, 30, 33, 35, 36, 38, 39, 40, 41, 42, 45], ownMeaning: "A count over this site's own records, or its wording. No single passage states it. The counts were done again by script, from the files as they stood when the exhibit went live, and came out the same." },
  '021': { own: [3, 7, 13, 19, 20, 28, 32, 38, 47], changed: { 30: [T, "No source listed called Nepal's height official. A BBC report of 8 April 2010 does, and is now listed."], 59: [T, "The same point, in the chart's description."] } },
  '022': { own: [8, 12, 37, 40, 50], changed: { 39: ['2026-12-10', 'The words "even for what it counted" were this site\'s inference. They were cut before the exhibit went live.'], 48: ['2026-12-10', 'The report was called undated, and only its first pages had been read for a date. The line now says "on any page read".'] },
    missed: { 46: 'The page numbers are those of the PDF, with the printed ones in brackets, and the line says so.' } },
  '023': { own: [2, 4, 5, 12, 13, 14, 15, 18, 24, 35, 44, 45, 46, 47, 48, 49, 50, 54], notSent: { 11: "The committee's table of 7 years was not among the parts sent.", 17: 'The same table has the 10.78% for 2010-11.' } },
};
const MEAN = { own: 'A sum, a label, a verdict or a check this site made. No source states it. The sums were done again and came out the same.', missed: 'The source has it, and DeepSeek missed or misread it.', notSent: 'It rests on a passage DeepSeek was not sent.', changed: 'The claim was faulty, and the text was changed. The fault was not always the one DeepSeek gave.' };
const write = process.argv.includes('--write'); const tot = {}; let all = 0, N = 0, S = 0;
for (const n of Object.keys(D)) {
  const folder = readdirSync(path.join(ROOT, 'reports')).find((x) => x.startsWith(n + '-')); const dir = path.join(ROOT, 'reports', folder);
  const files = ['second-opinion.json', 'second-opinion.fulltext.json', 'second-opinion.excerpts.json'].filter((f) => existsSync(path.join(dir, f)));
  const read = (f) => JSON.parse(readFileSync(path.join(dir, f), 'utf8')); const rows = (j) => j.reviews ?? j.claims ?? j.results;
  const last = files.at(-1); const j = read(last); const r = rows(j); const short = r.filter((c) => c.verdict !== 'SUPPORTED').map((c) => c.id);
  const d = D[n]; const placed = [...(d.own ?? []), ...['changed', 'missed', 'notSent'].flatMap((k) => Object.keys(d[k] ?? {}).map(Number))];
  const miss = short.filter((i) => !placed.includes(i)), extra = placed.filter((i) => !short.includes(i)), twice = placed.filter((i, k) => placed.indexOf(i) !== k);
  if (miss.length || extra.length || twice.length) { console.error(`${n}: missing ${miss} | not disputed ${extra} | twice ${twice}`); process.exitCode = 1; continue; }
  const kinds = {};
  if (d.own?.length) kinds.own = { meaning: d.ownMeaning ?? MEAN.own, count: d.own.length, claims: d.own };
  for (const k of ['missed', 'notSent']) if (d[k]) kinds[k] = { meaning: MEAN[k], count: Object.keys(d[k]).length, claims: d[k] };
  if (d.changed) { const reviews = files.map((f) => { const x = read(f); return [x.reviewedAt, rows(x)]; });
    kinds.changed = { meaning: MEAN.changed, count: Object.keys(d.changed).length, claims: Object.fromEntries(Object.entries(d.changed).map(([i, [, why]]) => [i, why])),
      firstDisputed: Object.fromEntries(Object.keys(d.changed).map((i) => [i, d.first ?? reviews.find(([, rr]) => rr.find((c) => c.id === Number(i) && c.verdict !== 'SUPPORTED'))?.[0]])), changedOn: Object.fromEntries(Object.entries(d.changed).map(([i, [day]]) => [i, day])) }; }
  for (const k in kinds) tot[k] = (tot[k] ?? 0) + kinds[k].count; all += short.length; N += r.length; S += r.length - short.length;
  const fc = d.fc ?? 'fact-check-output.json';
  const out = { exhibit: n, review: last, reviewedAt: j.reviewedAt, what: `What became of each claim DeepSeek did not support. Claude, the main session in Claude Code, read each one on 28 December 2026, redid the sums, and went back to the source text wherever a source could settle it. The claim numbers are those of ${fc}.${d.moved ? ` On 29 December 2026, after a fact-check, ${d.moved}.` : ''}`, claims: r.length, supported: r.length - short.length, notFullySupported: short.length, kinds };
  if (write) writeFileSync(path.join(dir, 'second-opinion-dissents.json'), JSON.stringify(out, null, 2) + '\n');
  console.log(n, last, `${short.length} of ${r.length}`, Object.entries(kinds).map(([k, v]) => `${k} ${v.count}`).join(', '));
}
console.log(`\n${Object.keys(D).length} exhibits, ${N} claims, ${S} supported, ${all} not:`, JSON.stringify(tot), write ? 'written' : 'nothing written');
