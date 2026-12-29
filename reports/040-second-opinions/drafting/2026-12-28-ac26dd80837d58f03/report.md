The C2 draft is written to C:\Users\betan\OneDrive\Desktop\rounding-errors\exhibit-C2-second-opinions.md. The body is 498 words: the hook counted 502, then I cut 4. The house-rules hook raised nothing on the final write. I haven't touched `src/content/`, built or committed.

**Choices**
1. **Category and tags:** "the objections were on file", `["self-audit"]`, with your title unchanged. "the objections were on file" isn't in the vocabulary list in `.claude/rules/exhibits.md` yet.
2. **Chart:** there is no `chartNote`, and the body doesn't mention a chart. It needs wiring in `ExhibitLayout.astro`.
3. **Ledger:** 7 rows (407, 1, 98, 20 as the gap, 6, 463, 59). The note says "6 more, not 20 more", and so does the body.
4. **Rules broken:** "none on objections", not a flat "none". Some of the 20 lines had no source or the wrong one, which touches the evidence rule, but the brief gives no count for that. If you have one, it belongs in this row.
5. **Left out for length:**
   - Exhibit 008's line, live 2 hours after DeepSeek's objection.
   - Exhibit 011's conviction.
   - The 17 claims only DeepSeek doubted.
   - The new rule in CLAUDE.md.
   - The claim on 009 that the blind sort caught.
   - What happened to the 10 claims that didn't match. The body says only "50 matched"; the sources entry has the 4 moved and 6 kept.

**Check these in the brief**
1. **The reported 1 is not among the 98 objections.** It is the undated charge on exhibit 002, which is claim 12. DeepSeek marks claim 12 SUPPORTED in both `second-opinion.json` and `second-opinion.fulltext.json`. The 002 full-text review is timed 14:00:35, about 39 minutes after most of the others, so it may be a rerun made after the fix; I didn't confirm that. The draft never says "1 of the 98". The chart shouldn't mark that 1 as a square, and you may want a line in the ledger note.
2. **"The last one made from the museum's own counts" is doubtful for exhibit 020.** Exhibit 030 is a later self-audit, where DeepSeek objected to 16 of 37 claims. I wrote "an earlier self-audit".
3. **"Because neither reader is asked whether the source is still right" doesn't explain exhibit 003.** The brief shows that line was wrong against the party's notice, not that its source had gone out of date. Exhibit 011 fits that reason, but its status line was on neither reader's list. I put the 2 sentences side by side with no "because".
4. **The title can be read as 20 errors.** Not all 20 were factual errors: on 002, for example, 1 line was cut for lack of a source. The disclosure defines "corrected" and says the 59 changed claims are not 59 wrong facts. "20 lines corrected" would not fix it, because 017's line counts as 2 claims.
5. **14:05:32 is when the method page's sentence went live; 14:03:37 is the commit.** The body uses the live time, to match 017's 13:03:49. The commit time is in the sources.

**Figures to check**
- **404:** in `verdictNote`, this is my subtraction, 463 minus 59.
- **Checked by me:** I compared the main counts with `data.json`, and the 017 and 004 quotes with the repo files.
- **Taken from the brief:** the 2 method page quotes as they stood in commit a968f33, and the deploy times. I had no git or Actions access.

**Before publishing:** `reports/C2-second-opinions/` is named in the sources, so that path has to change when the exhibit takes its number.
