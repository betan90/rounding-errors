---
title: "The second opinion that mostly agreed with an empty string"
date: 2026-08-03
teaser: "Fact-checking · what a second AI reviewer actually caught, once you check its work"
disclosure: "Drafted with Claude (Claude Code), from the repository's own fact-checker and second-opinion JSON reports (reports/*, generated 2026-08-01) and commit bbaac23. Every count and date in this note was checked directly against those files, not recalled from memory. Editorial framing is mine. Added 23 December 2026: when this was written, every exhibit had been through both checks. The first 7 made in Claude Duet, 024 to 030, went live without the DeepSeek one. 024 and 025 went live with neither, and 026 before its fact-check. Corrected 29 December 2026: the section at the foot was added, because 12 more of the 27 disagreements turned out to be on lines that needed correcting."
---

## The setup

Every exhibit gets checked twice. A fact-checker subagent verifies each claim against its cited source and writes a structured verdict. A second script sends the same claim, source, and retrieved passage to DeepSeek's API for an independent read, SUPPORTED, NOT SUPPORTED, or PARTIALLY SUPPORTED, with no memory of who wrote the exhibit or why. A third script diffs the 2 verdicts. Across the first 7 exhibits, that produced 67 agreements and 27 disagreements.

## What the disagreements actually were

27 sounds like a lot. Most of them were one thing. The fact-checker sometimes verifies a claim through search-engine corroboration or arithmetic it can check itself, without pulling a clean quotable passage, and leaves that field empty. DeepSeek has no search tool of its own. Handed an empty passage and asked whether it supports the claim, it says no, every time. That accounted for roughly 12 of the 27.

Another chunk came from attribution DeepSeek simply couldn't see: a study credited to Rosenbaum and Hanson, a toolkit credited to the UK College of Policing. The names live in the source field, not the passage, so DeepSeek marked the claim unsupported for lacking a name it was never shown.

## The one it got wrong

1 disagreement wasn't noise. Exhibit 003 claims a Tianjin district admitted, within weeks of Liaoning's January 2017 fraud confession, that its GDP was a third smaller than reported. The fact-checker traced the actual admission to January 2018, a year later, and marked the timing NOT SUPPORTED. DeepSeek read the same passage, saw the 33.5% figure matched, and marked it SUPPORTED anyway, noting in its own reasoning that the passage "does not specify the timeframe" and supporting the claim regardless. The timeline error, fixed in the same pass as 3 other findings, is the one place a second reviewer had a real chance to catch something and didn't.

## What that's worth

3 of the 4 issues fixed in that pass were things DeepSeek had already agreed were unsupported, so its main contribution was confirmation, not new information. On the one substantive judgment call it made, it was wrong, and looser than the reviewer it was supposed to be checking.

That's not nothing. A second opinion that mostly plays back the first reviewer's own answer, tool limitations included, is still a useful check on the parts that are correct. Whether it earns its keep on the parts it consistently misses is a separate question. For now it stays in the pipeline. It's cheap, and being wrong in a documented, reviewable way is exactly the kind of error this site exists to write down.

## Added on 29 December 2026

This note was wrong about the noise. Claude has now gone back over every claim DeepSeek did not support. 12 more of the 27 disagreements were on lines that needed correcting, in exhibits 002, 003, 004, 006 and 007. DeepSeek had marked 9 of the 12 not supported. The fact-checker had marked all 12 supported in part. The note asked why the 2 readers differed. It did not ask whether the lines were right.

It was wrong about the judgment calls too. On exhibit 004's polio count, DeepSeek wrote: "The passage states 2,516 cases in 1948, not 2,498 as claimed." The state's own report has 2,516. The page had 2,498 for 150 days after that.
