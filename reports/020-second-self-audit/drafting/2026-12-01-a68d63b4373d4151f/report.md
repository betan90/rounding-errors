I've drafted exhibit 020 and written it to C:\Users\betan\OneDrive\Desktop\rounding-errors\exhibit-020-second-self-audit.md. One count in the brief is wrong and needs your decision. I did not run the house-rules script or a word counter, and no hook output came back to me when I wrote the file, so run `node scripts/check-house-rules.mjs exhibit-020-second-self-audit.md` to confirm.

- **Title:** "9 exhibits, 340 claim checks, 4 of them wrong" (your suggestion, in 010's shape).
- **Word count:** about 400 by my hand count, under the 500 cap. The body ends at the last section, and the Verdict comes after it from frontmatter.
- **Frontmatter:** I copied the keys and types from 010-self-audit.md. Sources have no url, and there is no chartNote. I left out correctionNote because 020 has no corrections.

**Decision needed: 25 reports, not 26.** The brief says "8 of the 26 fact-check reports for 011 to 019". Globbing the reports folder finds 25 files for 011 to 019 (1+3+3+3+3+2+4+3+3), which matches the brief's own table. 26 is the count for 010 to 019, and 35 is the count for 001 to 019, so 30 of 35 is right. The brief's line "all 35 files for 011 to 019" has the same slip. I gave no denominator for the 8: the gap ledger row's value is just "8", and the body says "8, in exhibits 012, 016 and 017". If you want one, it should be "8 of 25".

My judgment calls:
1. **Category:** "the timestamps were estimates", as a new entry. It's flat and describes 2 records of the same events that disagree. It is not yet in the category list in .claude/rules/exhibits.md.
2. **Tags and ledger:** tags ["self-audit"]. That vocabulary line says self-audit belongs to 010 only, so it needs updating to name 020. The ledger has 6 rows: 340; 276; "64: 50 / 14"; 4 wrong, all in drafts; 357 of 375 final; and 8 late stamps with `gap: true`. The ledgerNote says 340 and 375 are not the same claims and explains why the final pass's 9 NOT SUPPORTED are not errors in published text.
3. **Chart:** no chartNote, because the site-builder is building the stacked-bar component separately. The chart rule will warn until it's wired.
4. **Where 011 fits:**
   - 011's single pass ran after it went live, so 340 is not all drafts. The Usefulness row says "a count of drafts, apart from 011's 29", and the verdictNote says "all but 011's of drafts".
   - The body puts the 2 counts side by side and states the stage difference. It computes no rate and no trend.
   - On 011, the body says only that it went live before its fact-check pass and that the corrections page logged it the same day. There is no duration.
5. **Other wording calls:**
   - "Who lied" says nobody. It quotes the fact-checker's checkedAt instruction and lists its 6 tools, then says "None of them reports the time." The fact-checker.md source entry says that line is a reading of the tool list.
   - The on-the-hour stamps that fall before their commits are called unverifiable, not wrong. I limited that line to 013, 015, 016, 018 and 019, because nothing in the brief covers stamps against commits for 001 to 009.
   - The verdictNote says "The final passes record no error in the published text", the narrower form the brief allows. It does not say 011 to 019 contain no errors.
   - The closing beat is the title correction on 010: it said 3 wrong when the count was 2.

**Left out:**
- Everything in CUT: the error-rate comparison, DeepSeek, model names and run times, and any explanation of 014's millisecond stamps.
- Everything in PENDING: any duration for 011, and whether 010's dates are reliable. The brief's line that 010's chart caption is "no longer safe" is not used.
- The 3 borderline claims appear only in the disclosure, called "3 more borderline", and are not among the 4.
- The disclosure says wrong on the facts is a reading of the checker's notes, not a field in the reports. It does not contain "before publishing".
