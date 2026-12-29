---
title: "9 exhibits, 340 claim checks, 4 called wrong"
exhibit: "020"
country: "This museum"
status: "open; counted once, across exhibits 011 to 019"
category: "the timestamps were estimates"
tags: ["self-audit"]
date: 2026-12-03
teaser: "Self-audit · the museum's fact-check reports on exhibits 011 to 019, against its own git history"
ledgerTitle: "The numbers: 340 first-pass claim checks across exhibits 011 to 019"
ledger:
  - label: "Claims checked, first pass"
    value: "340"
  - label: "Marked fully supported, first pass"
    value: "276"
  - label: "Not fully supported, first pass"
    value: "64"
  - label: "Called wrong on the facts, all in drafts"
    value: "4"
  - label: "Marked fully supported, final pass"
    value: "357 of 375"
  - label: "Fact-checker reports for 012 to 019 stamped later than the commit that contains them"
    value: "8 of 24"
    gap: true
ledgerNote: "Claim counts change between passes because each round re-extracts claims from the revised text, so 340 and 375 are not the same claims, and 011 had 1 pass only. Of the 9 marked not supported in the final passes, 3 are 011's findings, fixed and logged the day it went live; 2 were cut from 014 before it shipped; 1 in 017, that an ONS URL no longer resolves, went unchecked; 3 in 018 are a 403 on Santos FC's site and 2 club claims the exhibit labels as the club's own. 011's report was written by the session that wrote the exhibit, not the fact-checker agent, and is stamped 10:05:00, 24 seconds after its commit at 10:04:36."
verdict:
  - key: "Fraud detected"
    value: "none."
  - key: "Rules broken"
    value: "2 of this museum's own fact-check rules, both in exhibit 011. It went live before the fact-check pass every exhibit requires, and 2 of its claims traced to no listed source."
    long: true
  - key: "Usefulness of the headline figure"
    value: "a count of drafts, apart from 011's 29: 276 of 340 cleared on the first pass, and all 4 claims the fact-checker called wrong on the facts were fixed before their exhibits went live."
    long: true
verdictNote: "Exhibit 010 counted 127 checks, mostly of published text. This exhibit counted 340, all but 011's of drafts. The method is the same and the stage is not, so the 2 counts sit side by side and say nothing about each other. Going back to the sources in December 2026 found at least 4 more that were wrong or out of date among the 276, 2 in 011 and 2 in 017. The dates are another matter: 8 of the fact-checker's reports say they were checked after the commits that contain them. Git timed the commits. The fact-checker timed those 8, as instructed, in ISO 8601, in runs that logged no tool outside Read, Grep, Glob, WebFetch, WebSearch and Write. The museum's record of when it checked disagrees with its own git history, which is the museum's usual subject."
sources:
  - name: "Rounding Errors repository, reports/011-greece through reports/019-japan-wage-survey"
    text: "The fact-check-output.json files and their round1 to round3 versions, 25 files, counted by parsing the JSON directly. First pass (round1 where it exists, otherwise the final file; 011 has 1 pass only, of 29 claims): 340 claims, 276 SUPPORTED, 50 PARTIALLY SUPPORTED, 14 NOT SUPPORTED. Final pass: 375 claims, 357 SUPPORTED, 9 PARTIALLY SUPPORTED, 9 NOT SUPPORTED. The 4 claims called wrong on the facts, all NOT SUPPORTED in the round1 files: 017 claim 34 (\"Probably false\" counted 3 times; the checker's note says it appears 4 times, the fourth broken across a line in the text extraction), 018 claims 15 and 16 (RSSSF said to publish 2 career counts for Pelé; its cited page gives 4 exact totals, so the teaser's 5 totals from 3 counters is at least 7), 019 claim 34 (\"all along\", contradicted for 2004 to 2016 by the committee the exhibit lists). PARTIALLY SUPPORTED claims in the round1 files whose notes also describe a contradiction include 012 claim 3, 015 claim 41, 016 claims 28, 33 and 39, 017 claim 20, 018 claim 25 and 019 claim 4. The checkedAt timestamps quoted in the body, including 012's 3 files at 2026-10-05T12:00:00Z, 017's 4 at 18:00, 20:00, 22:00 and 23:00 UTC, and 014's 3 at millisecond precision (2026-10-10T02:24:58.575Z and 02:30:22.670Z)."
  - name: "Rounding Errors repository, reports/001-ireland through reports/010-self-audit"
    text: "The other 10 archived fact-check reports, whose checkedAt values complete the 35 of which 30 are stamped exactly on the hour or at midnight."
  - name: "Rounding Errors repository, git history and the GitHub Actions deploy runs"
    text: "For exhibits 012 to 019, every fact-check file was first committed in the commit that first added the exhibit: 7ce5ce4, 0f07ade, 2752485, b46c25d, 0f40b09, 9882655, 6252369, c30cc41. Deploys are manual and follow the commit. Commit times against the late stamps: 7ce5ce4 at 07:40Z, 0f40b09 at 12:25Z, 9882655 at 13:02Z, giving gaps of 3.6 to 10.0 hours. Exhibit 011 was added in 75bf703 and went live with deploy run 37193592917; its fact-check and fixes came in 2719b2c at 10:04:36Z, live with run 37194198744. The tools line of .claude/agents/fact-checker.md last changed in 0eeeb33 on 2026-08-01."
  - name: "Rounding Errors repository, reports/model-log.jsonl"
    text: "Fact-checker agent runs logged for every exhibit from 012 to 019, and none for 011. The 2 runs on 014, \"Fact-check exhibit 014 draft\" and \"Fact-check exhibit 014 round 2\", each record 1 Bash call. The log counts calls made, not whether they succeeded."
  - name: "Rounding Errors repository, src/data/corrections.ts"
    text: "15 entries before this exhibit: 5 on exhibit 010, 2 each on 001 and 004, 1 each on 003, 006, 007 and 011, 1 on note 003, 1 on /methodology/, and 0 on exhibits 012 to 019. The 2026-10-04 entry on 011: \"Two claims had no backing in the exhibit's own source list\"; \"The exhibit was published without the fact-check pass CLAUDE.md requires for every exhibit\"; and \"The pass was not independent, since it was run by the session that wrote the exhibit.\" Exhibit 010's 5 are dated 2026-10-05, 2026-10-10, 2026-11-05, 2026-11-14 and 2026-11-15; the 2026-11-05 entry corrects a title that said 3 of the figures were wrong when the count was 2."
  - name: "Rounding Errors repository, .claude/agents/fact-checker.md"
    text: "Line 31 asks for \"checkedAt\": \"<ISO 8601 timestamp>\". Line 4 lists the agent's tools: Read, Grep, Glob, WebFetch, WebSearch, Write. Bash is not on the list."
  - name: "Rounding Errors repository, src/content/exhibits/010-self-audit.md and reports/003-china/fact-check-output.json"
    text: "The first self-audit: 127 claim checks across exhibits 001 to 009, 84 fully supported, 43 not, 2 called wrong on the facts; for exhibits 001 to 006 the archived checks came after publishing. The 2 wrong, exhibit 003 claims 9 and 10, are both marked NOT SUPPORTED."
correctionNote: "This exhibit was corrected on 2026-12-29. Details on the corrections page."
disclosure: "This entry was drafted with AI (Claude did the counting and the first draft). The editorial voice, the opinions, and any surviving errors are mine. Every figure was checked against the primary source, which in this exhibit means the repository's own tracked files and git history rather than an outside institution: the counts come from parsing reports/*/fact-check-output*.json directly, and the commit and deploy times from git and the GitHub Actions run list. Wrong on the facts is not a field in the reports. It is a reading of the checker's notes: a claim marked NOT SUPPORTED whose note says the exhibit's own cited source contradicts the text, the same test that gives 010's 2. At least 8 claims marked PARTIALLY SUPPORTED carry such a note and are not counted. The checkedAt timestamps are quoted as the reports record them and date nothing here. The reports are counted as they stood on 3 December 2026; exhibit 017 got 2 more on 28 December, for its correction."
---

## The incident

Exhibit 010 audited this museum's fact-check reports on exhibits 001 to 009. It counted 127 claim checks: 84 fully supported, 43 not, 2 called wrong on the facts. This is the same count on exhibits 011 to 019.

The first pass holds 340 claim checks. 276 came back fully supported. 64 did not: 50 partially supported, 14 not supported.

4 were called wrong on the facts: marked not supported, with a note that the exhibit's own cited source contradicted the text. Exhibit 017 said the phrase "Probably false" appears 3 times in its source. It appears 4 times. The fourth breaks across a line in the extracted text. Exhibit 018 said RSSSF publishes 2 career counts for Pelé. RSSSF's page gives 4, so the teaser's 5 totals from 3 counters was at least 7. Exhibit 019 said the survey plan had described a full count "all along". A committee it listed says the plans before January 2017 did not. At least 8 more claims carry such a note but were marked partially supported, so they are not counted.

The 2 counts are of different things. 010 counted checks that ran mostly after publishing, on published text. For 012 to 019, every fact-check report went into the same commit as the exhibit, and deploys follow commits, so the first pass checked drafts. All 4 were fixed before their exhibits went live.

## Who lied

Nobody. The disagreement is in the dates.

Each report carries a `checkedAt` timestamp. Of the 35 reports archived for exhibits 001 to 019, 30 are stamped exactly on the hour or at midnight.

For 012 to 019, the 24 reports come from runs of the fact-checker agent. 8 are stamped later than the commit that contains them, by 3.6 to 10.0 hours: 3 in 012, 1 in 016 and 4 in 017. Exhibit 017's 4 read 18:00, 20:00, 22:00 and 23:00 UTC. The commit containing all 4 was made at 13:02 UTC. A report cannot record a check made after the commit that contains it, so these 8 stamps are not when the checks ran. The other on-the-hour stamps fall before their commits. They are unverifiable, not shown wrong.

The fact-checker's instructions ask for `"checkedAt": "<ISO 8601 timestamp>"`. Since 1 August its file has listed 6 tools: Read, Grep, Glob, WebFetch, WebSearch and Write. Bash is not among them. The model log records 1 Bash call in each of the fact-checker's 2 runs on exhibit 014, and not whether either call ran. 014's 3 reports are the only ones stamped to the millisecond.

## The bit continues

Exhibit 011 went live before its fact-check pass, with 2 claims its own source list did not back. The corrections page logged both the same day.

Exhibits 012 to 019 had 0 entries there until 29 December 2026, when 017 got 1. Before this exhibit, the page held 15 entries. 5 are on exhibit 010, the self-audit. 1 of the 5 corrected its title, which said 3 of its figures were wrong. The count was 2.
