---
title: "407 claims reread, 1 error reported, 21 claims corrected"
exhibit: "040"
draft: "C2"
country: "This museum"
status: "open; counted once, across the 34 exhibits both models had read by 28 December 2026"
category: "the objections were on file"
tags: ["self-audit"]
date: 2026-12-29
teaser: "Self-audit · what the museum's method page said its second AI checker had found, against that checker's own files"
ledgerTitle: "The numbers: DeepSeek's objections to this museum's claims"
ledger:
  - label: "Claims DeepSeek reread, 23 October 2026"
    value: "407"
  - label: "Errors reported on the method page that day"
    value: "1, fixed that day"
  - label: "Objections in that day's review files"
    value: "98"
  - label: "Of the 98, claims corrected in December 2026"
    value: "21"
    gap: true
  - label: "Of the 21, claims the fact-checker had passed"
    value: "6"
  - label: "Objections on file across 34 exhibits and 1,340 claims"
    value: "463"
  - label: "Of the 463, claims found faulty and changed"
    value: "62"
ledgerNote: "331 of the 407 were reread with source texts, 42 of those cut short, and 76 from the fact-checker's passage again. The reported 1 counted errors the fact-checker had missed. It was fixed and reread that day, so it is not among the 98. The fact-checker had passed 6 of the 21 and doubted the other 15, so on that test the count is 6 more claims, not 21. All of it is the same 407 claims, in exhibits 001 to 009 and 011 to 017. The 463 are the objections in each exhibit's latest review."
verdict:
  - key: "Fraud detected"
    value: "none."
  - key: "Rules broken"
    value: "1 of this museum's own. Every claim must trace to a source. Of the 21 claims, 11 could not, in whole or in part, and 10 said something their source does not. No written rule said, until December 2026, that an objection must be answered."
    long: true
  - key: "Usefulness of the headline figure"
    value: "1 was the count on the page. On the page's own test, the files held 6 more claims that were later corrected."
    long: true
verdictNote: "The 1 and the 21 come from the same day's reading of the same 407 claims, and both were in the same repository. The 1 was on a page, and counted only what the fact-checker had missed. The 21 were in the review files, each with a verdict and a reason. Of the 463 claims objected to, 62, about 1 in 7, were faulty, and the line or its source was changed. The other 401 led to no change. The fact-checker had passed 17 of the 62. Until 28 December 2026 the files said which claims DeepSeek had doubted. For at least 150 of them, nothing on file said, claim by claim, what had become of the doubt."
sources:
  - name: "Rounding Errors repository, reports/*/second-opinion.fulltext.json"
    text: "The 16 DeepSeek reviews of 23 October 2026, timed 13:21:06 to 14:01:16 UTC: 407 claims, 98 marked NOT SUPPORTED or PARTIALLY SUPPORTED. Each row says what was sent: source texts for 331, cut short for 42 of them, and the fact-checker's passage for 76. For exhibit 017's line, the review of 13:23:40 UTC and the words \"contradicts the sources\" (reports/017-illegal-gdp, claim 13). The earlier reviews, from excerpts, are in second-opinion.json in the same folders: 148 objections on the same 407 claims, the one to 017's line at 13:01:56 UTC, and the one to exhibit 004's count on 1 August 2026. Of the 148, 125 were reread with source texts, and 74 of those came back supported. An earlier review of 017's draft, at 12:43:40 UTC, had objected to its line too. The reviews of 10 December that withdrew 4 of the 98, on exhibits 013 and 015, are in second-opinion.excerpts.json."
    url: "https://github.com/betan90/rounding-errors/tree/main/reports"
    urlLabel: "github.com"
  - name: "Rounding Errors repository, reports/*/second-opinion-dissents.json and reports/040-second-opinions/"
    text: "What became of each of the 463 objections: 300 to the museum's own sums, labels, verdicts and wording, 56 resting on a passage or document DeepSeek had not been sent, 45 in the source and missed or misread, and 62 to faulty claims, where the text was changed. data.json holds the counts in this exhibit, with the 11 and 10 under Rules broken and the 6 claims both models had passed, and data.mjs is the script that makes them. sample.json and sample-check.json hold the second sort of 60: 50 in the same group, and of the other 10, 3 moved and 7 kept. 3 of the 50 were moved later as well. Pages the second agent read give away at least 4 of the 60 answers, all among the 50."
    url: "https://github.com/betan90/rounding-errors/tree/main/reports"
    urlLabel: "github.com"
  - name: "Rounding Errors, methodology page, as it stood from 23 October to December 2026"
    text: "Commit a968f33, 14:03:37 UTC on 23 October 2026: \"Given only the fact-checker's passage, it could only check that choice, and through exhibit 017 it never caught an error the fact-checker missed. Rerun on 407 claims, it found 1: exhibit 002 dated a charge on the strength of an undated page.\" In another row of the same history, since commit 9df4e57 that morning: \"Most of its dissents turn out to be about the excerpt, not the facts.\""
    url: "https://github.com/betan90/rounding-errors/commit/a968f33"
    urlLabel: "github.com"
  - name: "Rounding Errors, note 001"
    text: "3 August 2026: 27 disagreements between the 2 models on exhibits 001 to 007, and the sentence \"1 disagreement wasn't noise.\""
    url: "https://betan90.github.io/rounding-errors/notes/001-second-opinion/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors, exhibits 003, 004, 011 and 017 as they stood until December 2026, and the corrections page"
    text: "The lines quoted or described here, and what replaced them: 017's \"ONS does not attribute the difference.\", against the ONS explanation of 30 June 2016; 004's 2,498 polio cases in 1948, against 2,516 in the State Board of Health's report; 003's gap of 4.8 trillion yuan as 1 Jiangsu, against the statistics bureau's 7.0 trillion for Jiangsu; 011's status line of 4 October 2026, against the Greek Supreme Court's decision of 11 August 2026."
    url: "https://betan90.github.io/rounding-errors/corrections/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors repository, GitHub Actions deploy run 39958033226"
    text: "Exhibit 017 live at 13:03:49 UTC on 23 October 2026."
    url: "https://github.com/betan90/rounding-errors/actions/runs/39958033226"
    urlLabel: "github.com"
  - name: "Rounding Errors repository, GitHub Actions deploy run 39966458975"
    text: "The method page's sentence live at 14:05:32 UTC on 23 October 2026."
    url: "https://github.com/betan90/rounding-errors/actions/runs/39966458975"
    urlLabel: "github.com"
  - name: "Rounding Errors repository, reports/001-ireland to reports/037-singapore-haze-index, fact-check-output.json and the round files"
    text: "The fact-checker's verdicts on the same claims: 6 of the 21 marked SUPPORTED and 15 not, exhibit 017's line marked SUPPORTED in all 4 rounds, and 852 of the 1,340 claims supported by both models."
    url: "https://github.com/betan90/rounding-errors/tree/main/reports"
    urlLabel: "github.com"
  - name: "Rounding Errors repository, scripts/second-opinion.mjs"
    text: "DeepSeek's instructions: \"Do not use outside knowledge. Judge only the text given.\""
    url: "https://github.com/betan90/rounding-errors/blob/main/scripts/second-opinion.mjs"
    urlLabel: "github.com"
disclosure: "This entry was drafted with AI (Claude did the counting, by script, and the first draft). Claude also sorted the objections. The editorial voice, the opinions, and any surviving errors are mine. Every figure was checked against the primary source, which in this exhibit means this site's own files, its git history and its deploy runs rather than an outside institution, linked where it is online. An objection is a claim DeepSeek marked NOT SUPPORTED or PARTIALLY SUPPORTED. \"Corrected\" means the text was changed in December 2026 because the claim was faulty, and the change is on the corrections page. 3 more of the 98 were to lines rewritten that month for newer data. The 62 changed claims are not 62 wrong facts: some had no source, some pointed at the wrong one, and some were wording. 2 more, on exhibit 037, had been reworded for the fact-checker before DeepSeek's review ran, and are not in the 62. The DeepSeek second opinion did not run on this exhibit: the account is out of credit, and author is too cheap to top it up."
---

## The incident

2 AI models have checked 34 of this museum's exhibits against their sources: a fact-checker that runs on Claude, and DeepSeek, from another company. A claim DeepSeek does not fully support is an objection. An objection is not an error.

On 23 October 2026 DeepSeek reread 407 claims, 331 of them with source texts. The method page published the result within the hour: "Rerun on 407 claims, it found 1". It was counting errors the fact-checker had missed.

That day's files hold 98 objections. In December DeepSeek withdrew 4 and Claude went back over the rest. 21 of the 98 were to claims since corrected. The fact-checker had doubted 15 of the 21 and passed 6. On the method page's own test, that is 6 more claims.

2 of the 6 are 1 line, printed twice in exhibit 017. The Office for National Statistics (ONS) had published 2 figures for the UK's prostitution market in 2010. The exhibit said: "ONS does not attribute the difference." The fact-checker passed it 4 times. DeepSeek objected at 13:01:56 UTC. The exhibit went live at 13:03:49. At 13:23:40, with the full sources, DeepSeek wrote that the claim "contradicts the sources". At 14:05:32 the method page went live saying that, from excerpts, DeepSeek "never caught an error the fact-checker missed".

ONS had explained the difference in 2016.

## Who lied

Nobody. The objections were on file, and so was the explanation for them. In August, note 001 counted 27 disagreements between the 2 models and concluded: "1 disagreement wasn't noise." 12 of the other 26 were on lines corrected in December.

The method page said: "Most of its dissents turn out to be about the excerpt, not the facts." From excerpts, DeepSeek had objected to 148 of the 407 claims. Of the 125 reread with source texts, 74 went away. The sentence is true, by 74 to 51.

Exhibit 004 gave North Carolina 2,498 polio cases in 1948. On 1 August DeepSeek wrote: "The passage states 2,516 cases in 1948, not 2,498 as claimed." The state's report says 2,516. The exhibit said 2,498 for about 5 more months.

## The fix

All 463 objections, across 34 exhibits, now have a written answer. 300 were to the museum's own sums, labels and wording, which no source states. 56 rested on text DeepSeek had not been sent. 45 were in the source, and DeepSeek missed or misread it. 62 were changed.

## The bit continues

Claude wrote the answers. Claude also drafted the exhibits. A second Claude agent sorted 60 of the 463 without opening the first sort. 50 matched.

At least 6 claims that both models had passed were corrected too. Exhibit 003 called a gap of 4.8 trillion yuan "about 1 entire Jiangsu province". So did its source. Jiangsu was 7.0 trillion. DeepSeek's instructions say: "Judge only the text given."

Exhibit 011's status line had a Greek statistician's conviction still standing. It had been annulled 54 days before the exhibit went live. The source stopped in 2019, and neither model was asked what happened next.
