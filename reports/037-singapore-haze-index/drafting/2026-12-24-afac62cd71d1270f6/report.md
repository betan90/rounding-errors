The C1 draft is written: C:\Users\betan\OneDrive\Desktop\rounding-errors\exhibit-C1-singapore-haze-index.md

The body is about 487 words, headings excluded as the house-rules script does. I counted by hand because I have no shell, so run `node scripts/check-house-rules.mjs` on the file for the exact figure. I have not seen that script's output. I did not open the sources or run compute.mjs. I redid the China, Malaysia, US, South Korea and India conversions, the 133 and the 84% by hand from the brief's bands, and they agree.

**Choices**
1. **Category, tags, chart:** category, tags, title, country and date are as you specified. There is no chartNote, and the body does not mention the chart. madeNote, madeModel, madeCost and any mention of the fact-checker or DeepSeek are left out.
2. **Gap row:** it reads "India's table less China's, same reading", 133 points. The brief's "highest less lowest" would be false with the UK's 10 in the same table.
3. **"Each government publishes its own":** I used this instead of "wrote its own", because Taiwan's band is the same as the US one.
4. **Published or arithmetic:** the body says the 184 and 176 were published and "the ones below" are arithmetic. It does not say every other index number is arithmetic, because NEA also published the 28 to 34 and the hourly index values behind the 2,009. The disclosure lists the arithmetic figures and calls the 2,009 a count of NEA's readings.
5. **The hour:** the body says it "was not picked for its numbers". Your disclosure line says Claude picked the hour, so a flat "was not chosen" would have contradicted it.

**In the brief but not in the body**
- **14 October (288 micrograms, 338):** left out of the whole file. The 2,009 and 1,692 already make the point, and 338 risks being read as AQICN's figure.
- **Other omissions from the whole file:**
  - the 293 and 24 hours
  - the other regions' index at 3 am
  - the ozone and carbon monoxide sub-indices
  - the 1-hour range across regions on 24 December
  - NEA's FAQ line that other websites "are not comparable"
  - compute.mjs reproducing 3 official worked examples
- **In the frontmatter only:** South Korea's 336, and that the ministry's guidance "complements" the existing guidance based on the PSI forecast.

**Please check**
- **AQICN's method:** the 1-hour and "Instant AQI" quotes come from FAQ pages whose addresses are dated 2013 and 2015. The 104 converting to 176 is what supports them for October 2026.
- **"Not what AQICN's page showed":** this closes the paragraph on the 1,692. It is meant as a label. If it reads as though AQICN's figures for those hours are known, cut it back to "That is this museum's arithmetic too."
- **"In smoke haze":** the brief gives this no source of its own. The closest is the ministry's 20 October release, whose address says "during-haze".
- **Final check before publishing:** the disclosure already says every figure was checked against its primary source. That rests on your research and the fact-check still to come.
- **When C1 is renamed at publication:** the reports/C1-singapore-haze-index/ path appears in the last source and in the disclosure.
- **New category:** "the air was the same" is not yet in the vocabulary list in .claude/rules/exhibits.md.
