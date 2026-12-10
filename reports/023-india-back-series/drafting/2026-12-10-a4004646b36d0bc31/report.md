I've drafted exhibit 023 at C:\Users\betan\OneDrive\Desktop\rounding-errors\exhibit-023-india-back-series.md. The body is about 487 words. The house-rules hook blocked the first write at 510 words and passed the trimmed version with no further report. I didn't touch src/content/, build or commit.

Two lines from your instructions would have been wrong as written, so I left them out:
1. **"The 2 series agree on nothing but the direction of 2008-09."** The published figures don't support this. Both series show the same direction of change in 2006-07, 2008-09, 2009-10, 2010-11 and 2011-12. They split only in 2007-08: the committee has growth rising (9.70 to 10.23) and the CSO has it falling (8.1 to 7.7). The Fix section says that instead: "The 2 series disagree on direction once."
2. **The brief's gap of 1.0 percentage points for 2009-10.** 8.84 minus 7.9 is 0.94, which rounds to 0.9, not 1.0. I left the per-year gaps out and kept only "by as much as 2.5 percentage points in 2007-08" (10.23 minus 7.7). The other gaps in section 4 of the brief check out.

**Summary of choices:**
1. Category: "the past depended on the method", new, as the brief recommends. It describes how the gap arises, not who was at fault. "Nobody lied" would fit but says nothing about how the gap arose, and 017's category covers a single estimate. It needs adding to the category list in .claude/rules/exhibits.md when this ships.
2. Tags: ["gdp", "national-accounts", "measurement-definitions", "asia"], all already in the tag list. Country is "India". Verdict rows are Fraud detected, Rules broken, Usefulness of the headline figure. The one gap row is 2010-11, 10.78% / 8.5%.
3. Chart: there is no chartNote. The chart from the brief's CHART section is for the site-builder to make and wire into ExhibitLayout.astro. Until then the hook will only warn about the missing chart, but prebuild will block on it.
4. Excluded: everything in CUT; Bhanumurthy's name; the PIB year-end release; and the gap list, for the error above. I also dropped the committee's line that the CSO's estimates "are not being presented in this report" (p. 143, V.1.6) to get under 500 words, and took it out of the sources. The base year gets half a line, and nothing from 009 is repeated.
5. Attribution: "Nobody is shown to have." The narrator doesn't pick a series and gives no political reading. The documents carry it: the cover's "should not be quoted anywhere"; the Commission's own decision to post the report; the ministry's "not official estimates" and "experimental results"; the committee's "very close and consistent with each other"; and the Advisory Committee recommending the CSO's approach. The closing line says the draft is on the same website as the official series.

**Brief items I couldn't use:** the 1.0 gap for 2009-10, because it's wrong; the full list of gaps; V.1.6; the 20 December PIB release; the GVA growth rates; and the report's line on p. 145 that the growth-rate differences "are minimal" (I used the p. 146 quote instead).

**What the sources and disclosure say:**
- Sources cite the committee report and the CSO press note by PDF page, plus the PIB clarification by paragraph, each with its URL.
- The disclosure says the press note's Table 1 text came out jumbled, so its rates were recomputed from the GDP levels in the same table.
- It says the 78.0%, the 59.4%, the percentage-point gap and the 7-of-7 count are arithmetic on the published figures. I re-checked both: (1.096 × 1.097 × 1.1023 × 1.0415 × 1.0884 × 1.1078 × 1.0696) gives 1.780, and 87,36,331 / 54,80,380 gives 1.594.
- It says who presented the 28 November release, and published readings of why the series was revised, aren't used because no primary source was found.

Mundle's name rests on the forwarding letter (pp. 2-3), which only the researcher read; your session re-read only the cover and pp. 143 to 146. Both the body and the sources name him. Check p. 2 before publishing, or cut the name.
