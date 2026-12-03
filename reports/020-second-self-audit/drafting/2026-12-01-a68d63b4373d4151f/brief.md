# Exhibit 020 research brief: the second self-audit, exhibits 011 to 019

Researcher pass at medium effort (about 100 seconds, Grep counts over the repo's own files). The main session then recounted every figure by parsing the JSON with node, dated every commit and deploy from git and the GitHub Actions run list, and read the checker's notes behind each "wrong" claim, on 1 December 2026. Every number below matched on both counts unless marked. Publish date if built today: 2026-12-01.

## The shape

Every tenth exhibit turns the museum's method on its own collection. Exhibit 010 counted 127 claim checks across exhibits 001 to 009: 84 fully supported, 43 not, 2 wrong on the facts. Exhibit 020 runs the same count on exhibits 011 to 019, which brings 340 checks, 276 fully supported, 64 not, and 4 wrong on the facts.

The count is the same method applied to a different stage. 010 counted checks that ran mostly after publishing, on published text. For 012 to 019 the fact-check reports went into the same commit as the exhibit, so the first pass checked drafts and every round finished before the exhibit went live. The 4 wrong claims were caught in drafts and fixed before anyone could read them. The corrections log has 0 entries on exhibits 012 to 019, 1 on 011, and 5 on exhibit 010, the self-audit itself.

Then the reports' own dates. Each report carries a `checkedAt` timestamp written by the fact-checker agent. 30 of the 35 archived reports are stamped on the hour or at midnight, and 8 of the 26 for exhibits 011 to 019 are stamped hours after the commit that contains them, which is impossible. The agent's instructions ask for an ISO 8601 timestamp, and none of its tools can read a clock. The museum's records of when it checked disagree with its own git history. That is the museum's usual subject, found in its own records.

Recommended title, parallel to 010 ("9 exhibits, 127 figures, 2 of them wrong"): "9 exhibits, 340 claim checks, 4 of them wrong". The drafter may improve it, keeping 010's shape.
Recommended category: new, "the timestamps were estimates". It is flat and describes the gap's shape: 2 records of the same events that disagree. Alternative: reuse "the correction needed a correction" (011) if the drafter leads with 010's 5 corrections. Do not reuse "the citations were somewhere else" (010); the citations held this time.
Tags: ["self-audit"]. Country: "This museum" (as 010). Slug: 020-second-self-audit.
Status suggestion: "open; counted once, across exhibits 011 to 019".
Exemplars: 010 (the same shape: read it first and mirror its frontmatter) and 019 (recent, with a chart).

## VERIFIED

### Fact-check reports, reports/011-greece/ to reports/019-japan-wage-survey/ (tracked)
Each file is JSON: {"exhibit", "checkedAt", "claims": [{"id", "claim", "source", "passage", "verdict", "notes"}]}. Only 3 verdict values occur in all 35 files for 011 to 019: SUPPORTED, PARTIALLY SUPPORTED, NOT SUPPORTED.

First pass = fact-check-output.round1.json where it exists, otherwise fact-check-output.json (011 has no round files: its only pass is its final file).

| Exhibit | First pass: claims, S / P / N | Final pass: claims, S / P / N | Report files |
|---|---|---|---|
| 011 | 29: 25 / 1 / 3 | 29: 25 / 1 / 3 (same pass) | 1 |
| 012 | 32: 24 / 8 / 0 | 33: 28 / 5 / 0 | round1, round2 (34 claims), final |
| 013 | 29: 25 / 3 / 1 | 29: 29 / 0 / 0 | round1, round2, final |
| 014 | 31: 27 / 2 / 2 | 38: 35 / 1 / 2 | round1, round2, final |
| 015 | 47: 40 / 7 / 0 | 53: 51 / 2 / 0 | round1, round2, final |
| 016 | 40: 28 / 12 / 0 | 43: 43 / 0 / 0 | round1, final |
| 017 | 43: 35 / 6 / 2 | 55: 54 / 0 / 1 | round1, round2, round3, final |
| 018 | 48: 38 / 5 / 5 | 55: 52 / 0 / 3 | round1, round2, final |
| 019 | 41: 34 / 6 / 1 | 40: 40 / 0 / 0 | round1, round2, final |
| Total | 340: 276 / 50 / 14 | 375: 357 / 9 / 9 | |

- First pass: 276 of 340 fully supported (81.2%); 64 not fully supported (50 partial + 14 not supported).
- Final pass: 357 of 375 fully supported (95.2%).
- The claim count changes between passes of the same exhibit (014: 31 then 38; 017: 43 then 55), because each round re-extracts claims from the revised text. Compare rates, never raw counts across passes. Claim ids are renumbered between rounds, so a claim cannot be followed from round 1 to final by its id.
- The 9 NOT SUPPORTED in the final passes were not errors in published text:
  - 3 are 011's first-pass findings, kept in the file and marked "[FINDING, FIXED]".
  - 2 in 014 were cut before publishing. Neither "12 Dec 2024" nor "most people remember" appears in the published 014.
  - 1 in 017 is a sourcing note the checker could not test ("the ONS original URL no longer resolves"), marked "advisory, not a claim about the subject".
  - 3 in 018 are a 403 on Santos FC's site and 2 club figures the published exhibit labels as the club's own ("By the club's count").

### Wrong on the facts: 4, all in first-pass drafts
There is no field for "wrong". The 4 are claims where the checker's note says the exhibit's own cited source contradicts the text. This is the main session's reading of the notes, as 010's 2 were. Say so in the ledgerNote or disclosure. Verbatim from the round1 files:
- 017 claim 34. Claim: "\"Probably false\" appears 3 times in the article". Note: "The phrase appears 4 times; the fourth, on cannabis being the only UK-produced drug, breaks across a line ('probably / false') in the text extraction, which a single-line search would miss."
- 018 claim 15. Claim: "RSSSF publishes 2 career counts: 1,324 goals in 1,413 matches, all matches, and 778 in 851 official ones." Note: "Both numbers given are right but the count is not: the same page gives Pelé 2 further all-time totals in its top-level lists (770 official, 3rd; 1,274 all matches, 1st), both marked preliminary, plus 538 league goals."
- 018 claim 16. Teaser: "1 career, 5 published goal totals from 3 counters, 2 of them from Guinness". Note: "RSSSF's cited page gives Pelé 4 exact career totals (778, 1,324, 770, 1,274), so these 3 counters publish at least 7, not 5."
- 019 claim 34. Claim: "That was the method the survey plan had described all along." Note: "The committee, a listed source, says plans before January 2017 did not state a full count, so 'all along' is contradicted for 2004 to 2016."
- 3 borderline cases are excluded from the 4 because their verdict was PARTIALLY SUPPORTED and the contradiction is partial. All 3 are in the round1 files, checked by id:
  - 012 claim 3: a 2.8% figure attributed to the AER paper; it is in the NBER working paper.
  - 016 claim 33: a Sutton question described as unanswered, when Sutton later says his paper answers it.
  - 017 claim 20: "now" describing MNC8 by its 2014 method.
  If the drafter mentions them, call them "3 more borderline", never part of the 4.
- Note the 017 error is a miscount. The museum's text undercounted a phrase in its own source, the kind of error it exhibits in other institutions.

### When each exhibit was checked: git and the deploy log (not checkedAt)
- For exhibits 012 to 019, every fact-check file (all rounds and the final) was first committed in the same commit that first added the exhibit: 012 4c45864, 013 897bca8, 014 33e5a3e, 015 735297f, 016 642dcbe, 017 0fa5482, 018 a4756da, 019 d933f5e. Deploys are manual (workflow_dispatch) and come after the commit, so every pass for 012 to 019 finished before the exhibit went live.
- Exhibit 011 is the exception. It was added in b1787ca and went live with deploy run 37193592917 (commit 84eae87), finished 2026-10-04T09:54:00Z. Its fact-check and the 3 fixes came in 59a0e0a ("Fact-check exhibit 011, fix 3 findings, log the correction"), live with run 37194198744, finished 10:05:26Z. The corrections log entry for 011 (2026-10-04) says: "The exhibit was published without the fact-check pass CLAUDE.md requires for every exhibit." The drafter may say 011 went live before its fact-check. Do NOT give a duration (see PENDING).

### Corrections log, src/data/corrections.ts (tracked)
- 15 entries in all. By target: exhibit 010: 5; exhibit 001: 2; exhibit 004: 2; exhibits 003, 006, 007, 011: 1 each; note 003: 1; page /methodology/: 1.
- Exhibits 012 to 019: 0 entries.
- Exhibit 010's 5 are dated 2026-10-05, 2026-10-10, 2026-11-05, 2026-11-14 and 2026-11-15. 010's own correctionNote lists the same 5 dates. What they corrected, in brief: "1 exhibit has been corrected" when 2 had (10-05); a source entry still saying "the single published correction" (10-10); the title's "3 of them wrong", true count 2, plus "checked before publishing" for 001 to 006 (11-05); a closing note left at "8 led nowhere" after the verdict said "at least 8" (11-14); a ledger row counting a Wikipedia-cited claim as supported by the exhibit's own sources (11-15).
- So the most-corrected exhibit in the museum is the one that audited the others: 5 of 15 entries.

### The timestamps
- Across all 35 archived fact-check reports for exhibits 001 to 019 (every committed version), 30 carry a `checkedAt` exactly on the hour or at midnight (for example "2026-10-05T12:00:00Z", "2026-08-01T00:00:00Z"). The other 5: 014's 3 files carry millisecond precision ("2026-10-10T02:24:58.575Z"), 011 has "10:05:00Z", and 018's final has "19:30:00Z". Each file has exactly 1 committed version.
- For exhibits 011 to 019 (26 files), 8 are stamped later than the commit that contains them, by 3.6 to 10.0 hours:
  - 012: 3 files, "2026-10-05T12:00:00Z" against commit 4c45864 at 07:40Z.
  - 016: the final, "16:00:00Z" against 642dcbe at 12:25Z.
  - 017: 4 files, round1 "18:00", round2 "20:00", round3 "22:00", final "23:00" UTC, against 0fa5482 at 13:02Z.
  - A file cannot be checked after it was committed, so these 8 timestamps are not when the check ran.
  - 011's stamp (10:05:00Z) is 24 seconds after its commit (10:04:36Z). That is within minute rounding, so it is not counted.
- Why: .claude/agents/fact-checker.md line 31 asks for `"checkedAt": "<ISO 8601 timestamp>"`, and line 4 gives the agent `tools: Read, Grep, Glob, WebFetch, WebSearch, Write`. It has no shell, so it cannot run a clock command. The drafter may say none of its 6 tools reports the time; that is the main session's reading of the tool list, so state it literally. Do not explain 014's millisecond stamps; nothing on file explains them.
- The on-the-hour stamps that fall before their commits (013, 015, 016's round1, 018, 019) are not shown to be wrong, only unverifiable. Do not say they are wrong.

## CHARTABLE DATA

Yes. The cleanest chart mirrors 010's SelfAuditChart (src/components/SelfAuditChart.astro: horizontal stacked bars, 1 per exhibit, S / P / N), so the 2 audits read side by side. Data, first pass, [exhibit, S, P, N]:
011 25 1 3 · 012 24 8 0 · 013 25 3 1 · 014 27 2 2 · 015 40 7 0 · 016 28 12 0 · 017 35 6 2 · 018 38 5 5 · 019 34 6 1. Totals 276 / 50 / 14 of 340.
Optional second bar per exhibit for the final pass: 011 25 1 3 · 012 28 5 0 · 013 29 0 0 · 014 35 1 2 · 015 51 2 0 · 016 43 0 0 · 017 54 0 1 · 018 52 0 3 · 019 40 0 0. Totals 357 / 9 / 9 of 375.
Caveat for the caption: claim counts differ between passes, and 011 has 1 pass only. Do not date the bars by checkedAt. If the caption dates anything, use the exhibit's publish date from git. 010's caption dated its bars by checkedAt; this exhibit is why that is no longer safe.

## PENDING HUMAN DECISION (do not use in the draft)

- Exhibit 011's disclosure says "the fact-check pass ran hours after publishing". Its correctionNote says "corrected on 2026-10-04, hours after publishing". The 2026-11-14 corrections entry on 001 says 011's pass "ran hours later". Git and the deploy log put it 11 minutes after 011 went live (09:54:00Z to 10:05:26Z), and 26 minutes after its first commit. If the human rules it wrong, it is a correction to 011 and to the log, and may then become a beat here. Until then the draft says only that 011 went live before its fact-check.
- Exhibit 010 dates its checks by checkedAt: its source note says "checkedAt timestamps are 2026-08-01 for exhibits 001 to 007, 2026-08-12 for 008 and 009", and its chart caption says the bars were "checked on 2026-08-01" and "2026-08-12". Those stamps are "T00:00:00Z" (and 009 "T18:00:00Z"). 010's conclusion that 001 to 006 were checked after publishing has other support (006 was published in 2b198a5 and fixed after a fact-check in 83af94f, both on 2026-07-25), but the dates themselves rest on the same field. Do not claim 010 was wrong. The fact-checker should look at it.

## CUT (do not use)

- Any error-rate comparison between 010 and 020 ("errors fell from 1.6% to 1.2%"). 010 counted mostly published text after the fact; 020's first pass counted drafts. The method matches, the object does not. Place the 2 counts side by side and state the difference in stage. Do not compute a trend.
- Any claim about the DeepSeek second opinions. Not counted for this exhibit.
- Model names, run times, agent costs. Not counted for this exhibit.
- Any explanation of why 014's stamps are exact.
- Any statement that 011 to 019 contain no errors. The claim is narrower: the fact-checker's final passes record none in the published text, and the corrections log has no entries on 012 to 019 as of 2026-12-01.
