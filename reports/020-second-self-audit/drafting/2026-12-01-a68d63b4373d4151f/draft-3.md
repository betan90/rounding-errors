---
title: "9 exhibits, 340 claim checks, 4 of them wrong"
exhibit: "020"
country: "This museum"
status: "open; counted once, across exhibits 011 to 019"
category: "the timestamps were estimates"
tags: ["self-audit"]
date: 2026-12-01
teaser: "Self-audit · the museum's fact-check reports on exhibits 011 to 019, against its own git history"
ledgerTitle: "The numbers: 340 first-pass claim checks across exhibits 011 to 019"
ledger:
  - label: "Claims checked, first pass"
    value: "340"
  - label: "Marked fully supported, first pass"
    value: "276"
  - label: "Not fully supported, first pass: partially / not supported"
    value: "64: 50 / 14"
  - label: "Wrong on the facts, all in drafts"
    value: "4"
  - label: "Marked fully supported, final pass"
    value: "357 of 375"
  - label: "Fact-check reports for 011 to 019 stamped later than the commit that contains them"
    value: "8"
    gap: true
ledgerNote: "Claim counts change between passes because each round re-extracts claims from the revised text, so 340 and 375 are not the same claims, and 011 had 1 pass only. Of the 9 not supported in the final passes, none is an error in published text: 3 are 011's findings, kept and marked fixed; 2 were cut from 014; 1 in 017 is a note that an ONS URL no longer resolves; 3 in 018 are a 403 on Santos FC's site and 2 figures the exhibit labels as the club's own."
verdict:
  - key: "Fraud detected"
    value: "none."
  - key: "Rules broken"
    value: "1 of this museum's own. Exhibit 011 went live before the fact-check pass every exhibit requires."
    long: true
  - key: "Usefulness of the headline figure"
    value: "a count of drafts, apart from 011's 29: 276 of 340 cleared on the first pass, and all 4 errors were fixed before their exhibits went live."
    long: true
verdictNote: "Exhibit 010 counted 127 checks, mostly of published text. This exhibit counted 340, all but 011's of drafts. The method is the same and the stage is not, so the 2 counts sit side by side and say nothing about each other. The final passes record no error in the published text. The dates are another matter: 8 reports say they were written after the commits that contain them. Git timed the commits. The fact-checker timed its own checks, as instructed, in ISO 8601, with 6 tools, none of which reports the time. The museum's record of when it checked disagrees with its own git history, which is the museum's usual subject."
sources:
  - name: "Rounding Errors repository, reports/011-greece through reports/019-japan-wage-survey"
    text: "The fact-check-output.json files and their round1 to round3 versions, counted by parsing the JSON directly. First pass (round1 where it exists, otherwise the final file; 011 has 1 pass only, of 29 claims): 340 claims, 276 SUPPORTED, 50 PARTIALLY SUPPORTED, 14 NOT SUPPORTED. Final pass: 375 claims, 357 SUPPORTED, 9 PARTIALLY SUPPORTED, 9 NOT SUPPORTED. The 4 claims wrong on the facts, from the round1 files: 017 claim 34 (\"Probably false\" counted 3 times; the checker's note says it appears 4 times, the fourth broken across a line), 018 claims 15 and 16 (RSSSF said to publish 2 career counts for Pelé; its cited page gives 4 exact totals, so the teaser's 5 totals from 3 counters is at least 7), 019 claim 34 (\"all along\", contradicted for 2004 to 2016 by the committee the exhibit lists). The checkedAt timestamps quoted in the body, including 012's 3 files at 2026-10-05T12:00:00Z and 017's 4 at 18:00, 20:00, 22:00 and 23:00 UTC."
  - name: "Rounding Errors repository, reports/001-ireland through reports/010-self-audit"
    text: "The other 10 archived fact-check reports, whose checkedAt values complete the 35 of which 30 are stamped exactly on the hour or at midnight."
  - name: "Rounding Errors repository, git history and the GitHub Actions deploy runs"
    text: "For exhibits 012 to 019, every fact-check file was first committed in the commit that first added the exhibit: 4c45864, 897bca8, 33e5a3e, 735297f, 642dcbe, 0fa5482, a4756da, d933f5e. Deploys are manual and follow the commit. Commit times against the late stamps: 4c45864 at 07:40Z, 642dcbe at 12:25Z, 0fa5482 at 13:02Z, giving gaps of 3.6 to 10.0 hours. Exhibit 011 was added in b1787ca and went live with deploy run 37193592917; its fact-check and 3 fixes came in 59a0e0a, live with run 37194198744."
  - name: "Rounding Errors repository, src/data/corrections.ts"
    text: "15 entries: 5 on exhibit 010, 2 each on 001 and 004, 1 each on 003, 006, 007 and 011, 1 on note 003, 1 on /methodology/, and 0 on exhibits 012 to 019. The 2026-10-04 entry on 011: \"The exhibit was published without the fact-check pass CLAUDE.md requires for every exhibit.\" Exhibit 010's 5 are dated 2026-10-05, 2026-10-10, 2026-11-05, 2026-11-14 and 2026-11-15; the 2026-11-05 entry corrects a title that said 3 of the figures were wrong when the count was 2."
  - name: "Rounding Errors repository, .claude/agents/fact-checker.md"
    text: "Line 31 asks for \"checkedAt\": \"<ISO 8601 timestamp>\". Line 4 lists the agent's tools: Read, Grep, Glob, WebFetch, WebSearch, Write. That none of the 6 reports the time is a reading of that list."
  - name: "Rounding Errors repository, src/content/exhibits/010-self-audit.md"
    text: "The first self-audit: 127 claim checks across exhibits 001 to 009, 84 fully supported, 43 not, 2 wrong on the facts; for exhibits 001 to 006 the archived checks came after publishing."
disclosure: "This entry was drafted with AI (Claude did the counting and the first draft). The editorial voice, the opinions, and any surviving errors are mine. Every figure was checked against the primary source, which in this exhibit means the repository's own tracked files and git history rather than an outside institution: the counts come from parsing reports/*/fact-check-output*.json directly, and the commit and deploy times from git and the GitHub Actions run list. Wrong on the facts is not a field in the reports. It is a reading of the checker's notes, counting the claims whose own cited source contradicts the text, as with 010's 2; 3 more borderline claims were marked partially supported and are not among the 4. The checkedAt timestamps are quoted as the reports record them and date nothing here."
---

## The incident

Exhibit 010 audited this museum's fact-check reports on exhibits 001 to 009. It counted 127 claim checks: 84 fully supported, 43 not, 2 wrong on the facts. This is the same count on exhibits 011 to 019.

The first pass holds 340 claim checks. 276 came back fully supported. 64 did not: 50 partially supported, 14 not supported.

4 were wrong on the facts, meaning the exhibit's own cited source contradicted the text. Exhibit 017 said the phrase "Probably false" appears 3 times in its source. It appears 4 times. The fourth breaks across a line. Exhibit 018 said RSSSF publishes 2 career counts for Pelé. RSSSF's page gives 4, so the teaser's 5 totals from 3 counters was at least 7. Exhibit 019 said the survey plan had described a full count "all along". A committee it listed says the plans before January 2017 did not.

The 2 counts are of different things. 010 counted checks that ran mostly after publishing, on published text. For 012 to 019, every fact-check report went into the same commit as the exhibit, and deploys follow commits, so the first pass checked drafts. All 4 wrong claims were caught in drafts and fixed before anyone could read them. The final passes mark 357 of 375 claims fully supported.

## Who lied

Nobody. The disagreement is in the dates.

Each report carries a `checkedAt` timestamp written by the fact-checker agent. Of the 35 reports archived for exhibits 001 to 019, 30 are stamped exactly on the hour or at midnight.

8, in exhibits 012, 016 and 017, are stamped later than the commit that contains them, by 3.6 to 10.0 hours. Exhibit 017's 4 reports read 18:00, 20:00, 22:00 and 23:00 UTC. The commit containing all 4 was made at 13:02. A file cannot be checked after it was committed, so these 8 stamps are not when the checks ran. The remaining on-the-hour stamps for 013, 015, 016, 018 and 019 fall before their commits. They are not shown to be wrong, only unverifiable.

The fact-checker's instructions ask for `"checkedAt": "<ISO 8601 timestamp>"`. Its file lists 6 tools: Read, Grep, Glob, WebFetch, WebSearch and Write. None of them reports the time.

## The bit continues

Exhibit 011 went live before its fact-check pass. The corrections page logged it the same day.

Exhibits 012 to 019 have 0 entries on that page. The page holds 15 entries in all. 5 are on exhibit 010, the self-audit. 1 of the 5 corrected its title, which said 3 of its figures were wrong. The count was 2.
