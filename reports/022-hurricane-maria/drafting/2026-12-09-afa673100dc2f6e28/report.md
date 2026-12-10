I've drafted exhibit 022 at C:\Users\betan\OneDrive\Desktop\rounding-errors\exhibit-022-hurricane-maria.md. The body is about 480 words by my hand count, under the 500 cap. The house-rules hook ran on the write and reported nothing blocking, but I did not run check-house-rules.mjs by hand, so that is worth doing before it goes further. I did not touch src/content/, build or commit.

Summary of choices:
1. **Category:** "the cause had to be on the certificate", the new one you asked for. I kept it over the alternative, "the count depended on who was counting" (015, 018). That fits who the parties are but not how the gap happened: the 64 was a count of deaths certified as caused directly by the storm, and GWU's p. 25 says so. The new category name needs adding to the vocabulary list in .claude/rules/exhibits.md.
2. **Tags:** ["epidemiology", "measurement-definitions", "latin-america"], all already in the vocabulary. Country: "Puerto Rico". Date: 2026-12-09.
3. **Chart:** no chartNote. The site-builder builds the 4-value dot-and-interval chart from the brief: 64, then 2,098 (1,872 to 2,315), 2,975 (2,658 to 3,290) and 4,645 (793 to 8,498). The body and verdictNote both say the estimates overlap and that neither interval contains 64.
4. **Shape:** the frontmatter copies 021 key for key: 8 ledger rows, 1 with `gap: true` ("Official toll before / after 28 August 2018", 64 / 2,975), and 3 verdict rows with the usual keys. The template and the 021 file agree, so there was no mismatch to flag. Sources are the brief's 5 with its URLs, and the GWU report is cited by PDF page with the printed page in brackets. The disclosure says the NEJM paper was read from its PubMed abstract, not in full, and that every Harvard figure comes from that abstract.
5. **Excluded:** nothing from the CUT section (1,427, the other estimates, any date for when updates to the 64 stopped, NPR, any monthly series). Verified items I left out for length:
   - the 14.3 per 1,000 rate and its interval
   - GWU's 1,271 for September to October
   - GWU's 2 population figures (I kept only the "about 8%" fall, in the ledgerNote)
   - the observed and predicted counts for September to December
   - both Rosselló quotes (the KFF quote is still in that source's `text`, and the body says only that he accepted the numbers)
   - the 70-times arithmetic, 72.6 (I used the abstract's own "more than 70 times")

   Frontline, quoted in the sources, carries no claim the AP and KFF don't. I left out the brief's "Months ago" phrasing about when the updates stopped; the body says "by August 2018 ... months earlier", attributed to the AP.

Things to check:
- **"Harvard-led":** the label comes from the brief, not the PubMed abstract, which names only the authors and the journal. If the fact-checker wants it traced to a source, it needs one, or it should come out.
- **Status line:** "settled: the governor raised the official toll from 64 to 2,975 on 28 August 2018". It rests on 2018 sources only, so it says nothing about the toll today.
- **"The interval is wider than the estimate":** this uses the brief's arithmetic (8,498 minus 793 = 7,705, against 4,645), which also appears in the ledgerNote. The fact-checker should treat it as computed, not quoted.
- **Wording:** two passages are close paraphrases of GWU, with "scarce" the only quoted word: the attribution conventions on p. 25 and physician unawareness on p. 26. "Nobody is shown to have" and "The 64 counted something real" are the only lines on attribution, and the verdicts rest on GWU's findings.
