// Recomputes every index number in exhibit 037. Run: node reports/037-singapore-haze-index/compute.mjs
import { readFileSync } from 'node:fs';

// 1. The same reading on 8 official scales.
// Input: NEA (data.gov.sg), central Singapore, 03:00 on 18 October 2026: fine particles (PM2.5), 24-hour average, micrograms per cubic metre.
const PM25_24H = 135;
const line = (c, [cLo, cHi, iLo, iHi]) => ((iHi - iLo) / (cHi - cLo)) * (c - cLo) + iLo;
const nearest = (x) => Math.round(x), up = (x) => Math.ceil(x - 1e-9);
// Each row: the 1 band the reading falls in, as the source prints it, and how the source rounds.
const scales = [
  { scale: 'China', source: 'HJ 633-2026, table 3', band: [115, 150, 150, 200], round: up, words: 'moderate pollution (中度污染), level 4 of 6' },
  { scale: 'Singapore', source: 'NEA, Computation of the PSI', band: [55, 150, 100, 200], round: nearest, words: 'unhealthy', published: 184 },
  { scale: 'Indonesia', source: 'Ministerial Regulation 14 of 2020, annex I', band: [55.4, 150.4, 100, 200], round: nearest, words: 'unhealthy (tidak sehat)' },
  { scale: 'Malaysia', source: 'Department of Environment, API Calculation', band: [55.5, 150.4, 151, 200], round: nearest, words: 'unhealthy (tidak sihat)' },
  { scale: 'United States', source: '40 CFR part 58, appendix G, table 2', band: [125.5, 225.4, 201, 300], round: nearest, words: 'very unhealthy' },
  { scale: 'Taiwan', source: 'Ministry of Environment, AQI', band: [125.5, 225.4, 201, 300], round: nearest, words: 'very unhealthy' },
  { scale: 'India', source: 'CPCB, About National Air Quality Index', band: [121, 250, 301, 400], round: nearest, words: 'very poor, level 5 of 6' },
];
const rows = scales.map((s) => ({ ...s, exact: line(PM25_24H, s.band), index: s.round(line(PM25_24H, s.band)) }));
for (const r of rows) console.log(r.scale.padEnd(14), String(r.index).padStart(4), r.exact.toFixed(2).padStart(8), ' ', r.words, r.published ? `(published: ${r.published}, ${r.published === r.index ? 'matches' : 'DIFFERS'})` : '');
const n = rows.map((r) => r.index);
console.log('lowest', Math.min(...n), 'highest', Math.max(...n), 'gap', Math.max(...n) - Math.min(...n));
// The United Kingdom's index runs from 1 to 10; 71 or more is 10.
console.log('United Kingdom', PM25_24H >= 71 ? '10 of 10, very high' : 'below 10');
// Before 6 May 2024 the US band was 55.5 to 150.4 for 151 to 200.
console.log('US before 6 May 2024:', nearest(line(PM25_24H, [55.5, 150.4, 151, 200])), '; now:', rows.find((r) => r.scale === 'United States').index);
// The official documents' own worked examples, as a check of the method.
console.log('checks: Singapore 40 is', nearest(line(40, [12, 55, 50, 100])), '(NEA says 83); Indonesia 31.4 is', nearest(line(31.4, [15.5, 55.4, 50, 100])), '(the regulation says 70); India 45 is', nearest(line(45, [31, 60, 51, 100])), '(CPCB says 75)');

// 2. NEA against AQICN, central Singapore, 144 hours, 12 October 04:00 to 18 October 03:00 (central-144-hours.csv).
// NEA's columns are from data.gov.sg. AQICN's are from the data in its page for central Singapore, in the
// Internet Archive's copy of 18 October 2026, 03:42 (the exhibit links it): the "h" list of "pm25", copied below.
// It holds the time of the latest figure, the hours between figures, the latest figure, then 1 step back per hour,
// as a letter (a is 0, b is 1 up; A is 1 down, B is 2 down) or, past the letters, a plain number.
const hours = readFileSync(new URL('./central-144-hours.csv', import.meta.url), 'utf8').trim().split('\n').slice(1).map((l) => { const [time, h1, h24, nea, aqicn] = l.split(','); return { time, h1: +h1, h24: +h24, nea: +nea, aqicn: +aqicn }; });
const PAGE = ["2026/10/18 03:00:00",1,[[0,176],"Dbaigdc",40,"bccFBbF",-29,"LEbAcBDadBAghgg",26,"qYiiALiIDMEealAgaevdnkeaMCX",-32,"Bfjvp",-56,"ZAebcCBedbdk",66,26,"CIcAL",-62,"AODAAAbAaaABCdfADaACDldefAECbbdccBgaABMgdcqAdbBhNMOAAdagh"]];
const [latest, every, [[, first], ...rest]] = PAGE;
const steps = rest.flatMap((p) => (typeof p === 'number' ? [p] : [...p].map((c) => (c >= 'a' ? c.charCodeAt(0) - 97 : 64 - c.charCodeAt(0)))));
const decoded = steps.reduce((list, d) => [...list, list.at(-1) + d], [first]).map((v, i) => {
  const t = new Date(Date.parse(latest.replaceAll('/', '-').replace(' ', 'T') + 'Z') - i * every * 36e5);
  return [t.toISOString().slice(0, 16), v];
}).reverse();
console.log("AQICN's list decodes to", decoded.length, 'figures;', decoded.filter(([t, v], i) => hours[i].time === t && hours[i].aqicn === v).length, 'match the csv');
const more = hours.filter((r) => r.aqicn > r.nea).length, less = hours.filter((r) => r.aqicn < r.nea).length;
console.log(`${hours.length} hours: AQICN higher in ${more}, NEA higher in ${less}, equal in ${hours.length - more - less}`);
// AQICN's figure is NEA's last hour on the US scale of 2012 to 2024, in the breakpoints of AQICN's own calculator, rounded up.
const AQICN = [[0, 12, 0, 50], [12, 35.5, 50, 100], [35.5, 55.5, 100, 150], [55.5, 150.5, 150, 200], [150.5, 250.5, 200, 300]];
console.log("NEA's last hour converted that way gives AQICN's figure in", hours.filter((r) => up(line(r.h1, AQICN.find((b) => r.h1 <= b[1]))) === r.aqicn).length, 'of', hours.length);
// The same readings on the EPA's own table, as printed: the 1 in force until 5 May 2024 and the 1 since.
const EPA_OLD = [[0, 12, 0, 50], [12.1, 35.4, 51, 100], [35.5, 55.4, 101, 150], [55.5, 150.4, 151, 200], [150.5, 250.4, 201, 300]];
const EPA_NEW = [[0, 9, 0, 50], [9.1, 35.4, 51, 100], [35.5, 55.4, 101, 150], [55.5, 125.4, 151, 200], [125.5, 225.4, 201, 300], [225.5, 325.4, 301, 500]];
for (const [name, table] of [['until 5 May 2024', EPA_OLD], ['since 6 May 2024', EPA_NEW]]) {
  const off = hours.map((r) => Math.abs(nearest(line(r.h1, table.find((b) => r.h1 <= b[1]))) - r.aqicn));
  console.log(`EPA table ${name}: within 1 point of AQICN's figure in ${off.filter((x) => x <= 1).length} of ${hours.length}; farthest ${Math.max(...off)}, nearest ${Math.min(...off)}`);
}
// NEA's index is its 24-hour average on NEA's table. The average is published rounded, so it can come out 1 point away.
const NEA = [[0, 12, 0, 50], [12, 55, 50, 100], [55, 150, 100, 200], [150, 250, 200, 300]];
console.log("NEA's 24 hours on NEA's table gives NEA's index, within 1 point, in", hours.filter((r) => Math.abs(nearest(line(r.h24, NEA.find((b) => r.h24 <= b[1]))) - r.nea) <= 1).length, 'of', hours.length);
const show = (t) => { const r = hours.find((x) => x.time === t); console.log(`${t}: last hour ${r.h1}, last 24 hours ${r.h24}, NEA ${r.nea}, AQICN ${r.aqicn}`); };
show('2026-10-14T15:00'); show('2026-10-18T03:00');
const wide = hours.reduce((a, b) => (b.aqicn - b.nea > a.aqicn - a.nea ? b : a)); console.log('widest:', wide.time, wide.aqicn - wide.nea, 'points');
