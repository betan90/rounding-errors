# Exhibit C2 research brief: the second reader's objections

The meta-analysis, tag `self-audit`, the fourth after 010, 020 and 030. Its subject is this site: what became of the objections DeepSeek raised to the museum's own claims. Everything here was counted by script from the repository's files (reports/C2-second-opinions/data.mjs, which writes data.json) or read from git and the GitHub Actions run list, on 28 December 2026. Publish date if it ships today: 2026-12-28.

## The shape

On 23 October 2026 the museum had its second reader, DeepSeek, read 407 claims again, this time with the full text of the sources. That same hour its method page published the result: "Rerun on 407 claims, it found 1". The review files from that day hold 98 objections. On 28 December Claude went back over every objection on file. 20 of the 98 were to claims that had to be corrected.

So the 2 numbers are 1 and 20, for the same reading of the same 407 claims, and both were in the same repository the whole time. The twist is that nobody hid anything. The objections were on file. So was the explanation for not reading them, and the explanation was mostly true.

Recommended title: "407 claims reread, 1 error reported, 20 corrected". The drafter may improve it. Keep it literal.
Recommended category, new and flat: "the objections were on file".
Tags: ["self-audit"]. Country: "This museum". Slug: C2-second-opinions.
Status: "open; counted once, across the 34 exhibits both readers had read by 28 December 2026".
Teaser, in 010's and 020's form: "Self-audit · ..." and then what is set against what.
Exemplars: src/content/exhibits/020-second-self-audit.md (same shape and same kind of sources: mirror its frontmatter) and 010-self-audit.md.

## Words to keep straight

- The 2 readers are AI models. The fact-checker is an agent of Claude Code and runs on Claude, made by Anthropic. The second reader is DeepSeek, from another company.
- An "objection" here is a claim DeepSeek marked NOT SUPPORTED or PARTIALLY SUPPORTED. The files use 3 verdicts: SUPPORTED, PARTIALLY SUPPORTED, NOT SUPPORTED.
- An objection is not an error. Most objections are to lines no source could state, such as the museum's own sums.
- "Corrected" here means the text was changed on 28 December 2026 and the change is on the corrections page.
- Dates in the exhibit: write "in December 2026" for the corrections, never the day, and "about 5 months" for 149 days, because the day they go live is not fixed yet. Every other date and time is fixed and should be exact.
- The museum, or this site, did these things. Claude did the going back. Never write that a person failed to read something: the files don't say who read what.

## VERIFIED

### 1. The rerun of 23 October 2026 (all times UTC)
- 16 exhibits, 001 to 009 and 011 to 017. 407 claims. 98 objections. Files: reports/NNN-slug/second-opinion.fulltext.json. The reviews are timed 13:21:06 to 14:01:16.
- The method page, https://betan90.github.io/rounding-errors/methodology/, gained this in its history row "A second opinion that reads the source", word for word: "Given only the fact-checker's passage, it could only check that choice, and through exhibit 017 it never caught an error the fact-checker missed. Rerun on 407 claims, it found 1: exhibit 002 dated a charge on the strength of an undated page." Commit a968f33, 14:03:37. Live at 14:05:32 (deploy run 39966458975). The words stood until 28 December, when the row was corrected.
- So the published 1 counted errors the fact-checker had missed. 20 of the 98 objections were to claims corrected on 28 December. The fact-checker had passed 6 of those 20 as supported and had doubted the other 14. On the method page's own test the count is therefore 6 more, not 20 more. Say this plainly, in the ledger note or the body, so nobody can say the 1 and the 20 are different things.
- The 20, by exhibit: 1 on 001, 3 on 002, 4 on 003, 3 on 004, 2 on 006, 1 on 007, 3 on 008, 1 on 009, 2 on 017. The 6 the fact-checker had passed: 1 on 002, 3 on 008, 2 on 017.

### 2. Exhibit 017, by the clock, 23 October 2026 (UTC)
- The line, in the body: "ONS does not attribute the difference." (The Office for National Statistics had published 2 figures for the UK's prostitution market in 2010, £5.6 billion and £4,370 million.) The same line was also in the note under the table, so it is 2 of the claims.
- The fact-checker marked it supported in all 4 of its rounds.
- 13:01:56: DeepSeek, with only the fact-checker's passage, marked it NOT SUPPORTED.
- 13:02:54: the exhibit was committed (9882655). 13:03:49: it was live (deploy run 39958033226).
- 13:23:40: DeepSeek, now with the full sources, marked it NOT SUPPORTED again and wrote that the claim "contradicts the sources".
- 14:03:37: the method page said DeepSeek had never caught an error the fact-checker missed.
- From the first objection to that sentence is 61 minutes 41 seconds. "About an hour" is right.
- ONS had explained the difference on 30 June 2016: it cut the assumed working year from 52 weeks to 40. The line was corrected on 28 December, 66 days later.

### 3. Exhibit 004: the right number was in the objection
- The ledger gave North Carolina 2,498 polio cases in 1948.
- On 1 August 2026, at 07:09 UTC, DeepSeek wrote: "The passage states 2,516 cases in 1948, not 2,498 as claimed." On 23 October it wrote it again in almost the same words. The fact-checker had the same passage and marked the figure supported in part: "close but not an exact digit match".
- The State Board of Health's own report has 2,516. The ledger was changed to 2,516 on 28 December, 149 days after the first objection.

### 4. Exhibit 008: 2 hours early
- The line, under "Who lied": "Nobody, and the researchers who raised it went out of their way to say so." The fact-checker marked it supported.
- DeepSeek marked it NOT SUPPORTED at 23:41:45 UTC on 11 August. The exhibit went live at 01:54:54 UTC on 12 August, 2 hours 13 minutes later.
- The article the exhibit cites opens with the researchers "pointing to cherry-picked data and a skewed baseline". Corrected on 28 December.

### 5. The explanation on file
- Note 001, 3 August 2026, https://betan90.github.io/rounding-errors/notes/001-second-opinion/. It counted 27 disagreements between the 2 readers on exhibits 001 to 007 and concluded, word for word: "1 disagreement wasn't noise." On that 1, DeepSeek had passed a line that was wrong.
- 12 of the other 26 are lines corrected on 28 December. DeepSeek had marked 9 of the 12 NOT SUPPORTED. The fact-checker had marked all 12 PARTIALLY SUPPORTED.
- The method page, in another history row, since 23 October: "Most of its dissents turn out to be about the excerpt, not the facts." It can be tested, because the same 407 claims were read twice. From excerpts DeepSeek objected to 148. With the full sources 75 of the 148 went away. So the sentence is true, by 75 to 73. 15 of the 73 that stayed are among the 20.

### 6. The full count, 34 exhibits, by each exhibit's latest review
- 34 exhibits (001 to 030 and 034 to 037), 1,340 claims. The fact-checker supported 1,251. DeepSeek supported 877.
- DeepSeek objected to 463, about 1 claim in 3 (34.6%).
- What became of the 463: 302 were the museum's own sums, labels, verdicts and wording, which no source states; 58 rested on a passage or a document DeepSeek had not been sent; 44 were in the source, and DeepSeek missed or misread it; 59 were changed.
- 59 of 463 is about 1 in 8 (12.7%).
- Of the 59, the fact-checker had doubted 42 too. It had passed the other 17. So 17 claims in 1,340 are what the second reader added on its own.
- When the 59 were changed: 28 before 24 December, all by 10 December; 8 on 24 December, on exhibits 024, 025, 028, 035 and 037; 23 on 28 December, after 19 to 149 days.

### 7. The fix
- Every one of the 463 now has an entry saying what became of it, in reports/NNN-slug/second-opinion-dissents.json. 252 were written on 24 December, the day DeepSeek read those exhibits, and 211 on 28 December, for exhibits 001 to 023.
- Before 28 December nothing on file said, claim by claim, what had become of 183 of those 211. The other 28 had led to a change.
- Until 28 December no written rule said that an objection must be answered. Since then CLAUDE.md, the file of rules Claude reads at the start of every session here, says it: "Every claim DeepSeek does not support then gets a written answer", and "Settle each one at the source, never by comparing the 2 reviewers with each other."

### 8. Who sorted them
- Claude did, in Claude Code. Claude also wrote the exhibits and is the model behind the fact-checker.
- A second Claude agent sorted 60 of the 463 again, drawn by script, without being shown the first sort. 50 came out in the same group. Of the 10 that did not, 4 were moved after going back to the files and 6 stayed where they were. The same agent found that 1 claim both sorts had filed as needing no change did need it: exhibit 009 printed a rise in naira beside figures in dollars. (Files: reports/C2-second-opinions/sample.json and sample-check.json.)
- Exhibit 020, the last one made from the museum's own counts: DeepSeek objected to 34 of its 45 claims, and all 34 were the museum's own counts and wording. This exhibit is made the same way.

### 9. What passing both readers is worth
- Of the 1,340 claims, both readers supported 852.
- On 28 December Claude also read exhibits 001 to 044 again, and went back to the sources of any line that looked out of date, misread or without one. At least 4 of the 852 were wrong, on exhibits 003 and 009. The plainest is on 003: it gave the expulsion of a provincial party secretary as the punishment for false data. The party's notice gives vote-buying, eating and drinking at public expense, and money taken for favours, and does not mention the data. Both readers had marked the line SUPPORTED.
- Both readers compare the page with the source. Neither is asked whether the source is still right. Exhibit 011's status line said that a Greek statistician's conviction "has stood". Greece's Supreme Court had annulled it 54 days before the exhibit went live. The exhibit's source on the courts stops in November 2019, both readers passed the conviction on the strength of it, and the status line was on neither reader's list of claims. (Don't name the statistician; exhibit 011 does.)
- So an objection is not an error, and the lack of one is not a proof.

## CHART (built separately; do not describe it in the body)

98 squares, 1 per objection of 23 October, a row per exhibit, 16 rows. 3 shades: corrected in December 2026 (20), changed before the rerun (12), the rest (66). [exhibit, corrected late, changed before, rest]: 001 1 2 5 · 002 3 0 1 · 003 4 1 1 · 004 3 0 3 · 005 0 0 2 · 006 2 0 3 · 007 1 0 2 · 008 3 0 1 · 009 1 2 5 · 011 0 4 2 · 012 0 0 5 · 013 0 0 6 · 014 0 2 4 · 015 0 1 10 · 016 0 0 6 · 017 2 0 10.

## CUT (do not use)

- Any claim that DeepSeek is better or worse than the fact-checker. The counts don't show it: the fact-checker had doubted 14 of the 20 and 42 of the 59.
- "The museum ignored it", "nobody read them", or any claim about a person. The files show what was recorded, not what was read.
- Any rate of error for the site. 59 changed lines are not 59 wrong facts: some had no source, some pointed at the wrong one, some were wording.
- What DeepSeek costs, its account, or why 6 newer exhibits (038, 039, 041 to 044) are not in the count, beyond saying that it had not reviewed them by 28 December.
- Model version names.
- LEARNING.md and commit messages.

## SOURCES to list (repository: https://github.com/betan90/rounding-errors, public)

1. "Rounding Errors repository, reports/*/second-opinion.fulltext.json": the 16 reviews of 23 October 2026, 407 claims, 98 objections; the 2 on exhibit 017's line, and the words "contradicts the sources" (reports/017-illegal-gdp, claim 13). URL https://github.com/betan90/rounding-errors/tree/main/reports
2. "Rounding Errors repository, reports/*/second-opinion-dissents.json and reports/C2-second-opinions/data.json": what became of each of the 463, and every count here, with the script that makes them. No separate URL, or the same.
3. "Rounding Errors, methodology page" as it stood from 23 October to 28 December: commit a968f33, with the 2 quoted sentences. URL https://github.com/betan90/rounding-errors/commit/a968f33
4. "Rounding Errors, note 001": URL https://betan90.github.io/rounding-errors/notes/001-second-opinion/
5. "Rounding Errors, exhibits 003, 004, 008, 011 and 017": the lines, as first published, and the corrections page, https://betan90.github.io/rounding-errors/corrections/
6. "GitHub Actions deploy runs": 39958033226 (017 live 13:03:49 UTC), 39966458975 (the method page live 14:05:32 UTC), 31555141661 (008 live 01:54:54 UTC on 12 August). URL https://github.com/betan90/rounding-errors/actions
7. "Rounding Errors repository, reports/001-ireland to reports/037-singapore-haze-index, fact-check-output.json and the round files": the fact-checker's verdicts on the same claims.
