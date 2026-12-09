I've drafted exhibit 021 and written it to C:\Users\betan\OneDrive\Desktop\rounding-errors\exhibit-021-everest.md. I counted the body by hand at about 460 words (the 3 prose sections, including headings), under the 500 limit. I did not run check-house-rules.mjs myself. Neither write showed any hook output, so I can't confirm the check passed. I didn't touch src/content/, build or commit.

Summary of choices:
1. **Category:** "the gap was snow", as the brief suggested. It describes the gap's shape flatly: 3.50 m of the 3.57 m gap is the ice and snow China measured and left out. "Nobody lied" goes in the Who lied section instead ("Nobody."), so it isn't repeated as the category.
2. **Tags and country:** tags are ["measurement-definitions", "asia"], both already in the vocabulary. Country is "Nepal and China". The date is 2026-12-08 and the verdict uses the key "Usefulness of the headline figure".
3. **Chart:** there is no chartNote, because the site-builder wires the 4-heights chart. Until that happens the house-rules hook will warn about the chart rule, which is expected. The ledger has 7 rows. The one with gap: true is "3.57 m: 3.50 m / 7 cm". The verdictNote carries the chart's point: the 3 snow heights sit within 0.93 m of each other, and the rock height is 3.50 m below China's own snow height.
4. **Sources and quotes:** I used only the 5 sources in the brief, each saying what it supports. Every quotation is verbatim, and the explanation of why China left out the ice is paraphrased without quotation marks. I didn't use the China.org.cn sentence with that site's own brackets in it; the State Council's approval is paraphrased instead.
5. **Frontmatter:** it copies the shape of the 019 file (same keys and nesting, exhibit as "021", verdict rows marked long: true where they run long). I found no mismatch between that file and .claude/rules/exhibits.md.

**Brief items I didn't use:**
- **Normal height 8,846.67 m:** left out, as the brief advised.
- **29,028 ft converted to 8,847.73 m:** not printed. The ledgerNote and the disclosure say the conversion comes out slightly under 8,848 m and that the exhibit uses 8,848 m, the figure that was in use.
- **The "8848 m (290028 ft)" misprint in the Nepal paper:** left out; it didn't fit within the word limit.
- **The Survey Department's stated objective ("updated orthometric height... after devastating earthquake of 2015"):** I used only the question the paper says the earthquakes raised. The exhibit never says the height changed.
- **The 2005 date:** "in 2005" only; "October 2005" appears nowhere.
- **CUT list:** nothing from it is used.

**For the fact-checker:**
- **The 66 years:** "for 66 years" is 1954 to 2020, as the brief has it, and the ledger labels it as the years before Nepal's own first measurement, announced in 2020.
- **"Nepal and China each surveyed the summit":** this combines the Nepal paper ("determined... jointly", and Nepal measured for the first time) with the foreign ministry's "survey teams", plural.
- **Ending line:** the body ends "the official height is now the snow". That is the brief's point that the 2020 figure is a snow height, not a new fact.
- **Disclosure:** it has the 3 required statements, plus 1 line that China.org.cn is state media cited only for the administration's own words. I left out a closing joke in the style of 001 because it would have been a wink.
