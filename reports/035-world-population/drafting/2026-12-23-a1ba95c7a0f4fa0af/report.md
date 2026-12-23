The draft of exhibit 035 is written: C:\Users\betan\OneDrive\Desktop\rounding-errors\exhibit-035-world-population.md

Body: about 450 words including headings, counted by hand. I have no shell, so I ran no script. Neither write came back with a hook message, but I did not see the house-rules check pass; run `node scripts/check-house-rules.mjs` on the file.

**Choices**
1. Category is "the count depended on who was counting", the only tag is measurement-definitions, and the country is "The world". The status opens "unreconciled:", as in 028 and 029.
2. There is a chart, so there is no `chartNote`, and the body does not mention it. The gap row is the 315 days. The ledger also carries the world and India differences for 1 July 2026. China, Indonesia and "everyone else" are not in the prose, so the chart will be the first place readers see those differences.
3. The browser passage is in The incident: digits drawn, 3 commas, no world total in the script's copy, read in Chrome, 8,229,985,991 at 01:07 UTC. It then says the reading was checked against the address that feeds the clock. The next paragraph has the 1,627,079 shortfall in the past tense, "at that moment".
4. India's 45% and its 2011 census are in separate sections, so neither reads as the cause of the gap. The only explanation given is the bureau's own.
5. Left out: "17 months earlier" (it is nearly 18), the snow-bound areas' census date (the text says "most of the country"), and the exact seconds in the body (they are in Sources).

**Check these in the brief**
- **Clock rate:** the brief says the 1 July figure plus "that rate" reproduces the reading to the last digit. That holds only with the full rate in `popclock-data-0107utc.json`, 2.1879166. With the printed 2.1879 it comes out about 250 people short. The draft says only that the reading was checked. The clock-data source line gives the rounded rate, so a fact-checker redoing the sum from it will miss by that much.
- **UN 2025 figure:** the 1 July 2025 total also comes from the 2024 edition's median projection, so it is probably a projection too. The brief labels only 2026 that way, so the draft calls it "the UN's figure". If you confirm it, add 2025 to the disclosure's last sentence.
- **Bureau's 1 July 2026 world total:** the clock page labels its country figures "projected to July 1, 2026", but the brief does not say that of the world total. The disclosure calls all the 2026 totals projections, as you asked; the ledger marks only the UN's.

The rest of the brief's arithmetic recomputes correctly: 315 and 137 days, every country difference, the 45%, the remainder and the 1,627,079.

**Before it ships**
- The disclosure uses the template line "Every figure was checked against the linked primary source before publishing". The clock is live, so its page can no longer confirm the reading; the disclosure says so and points to the record.
- Source 9 names `reports/035-world-population/browser/`, which is untracked, so it needs to go in the same commit.
