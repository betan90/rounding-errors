---
title: "407 claims reread, 1 error reported, 20 corrected"
exhibit: "C2"
country: "This museum"
status: "open; counted once, across the 34 exhibits both readers had read by 28 December 2026"
category: "the objections were on file"
tags: ["self-audit"]
date: 2026-12-28
teaser: "Self-audit · what the museum's method page said its second reader had found, against that reader's own files"
ledgerTitle: "The numbers: DeepSeek's objections to this museum's claims"
ledger:
  - label: "Claims DeepSeek reread with the full sources, 23 October 2026"
    value: "407"
  - label: "Errors reported on the method page that day"
    value: "1"
  - label: "Objections in that day's review files"
    value: "98"
  - label: "Of the 98, claims corrected in December 2026"
    value: "20"
    gap: true
  - label: "Of the 20, claims the fact-checker had passed"
    value: "6"
  - label: "Objections on file across 34 exhibits and 1,340 claims"
    value: "463"
  - label: "Of the 463, claims that were changed"
    value: "59"
ledgerNote: "The reported 1 counted errors the fact-checker had missed. The fact-checker had passed 6 of the 20 and doubted the other 14, so on that test the count is 6 more, not 20 more. Both numbers come from the same 407 claims, in exhibits 001 to 009 and 011 to 017. The 463 are the objections in each exhibit's latest review."
verdict:
  - key: "Fraud detected"
    value: "none."
  - key: "Rules broken"
    value: "none on objections. Until December 2026 no written rule here said that an objection must be answered."
    long: true
  - key: "Usefulness of the headline figure"
    value: "1 was the count on the page. On the page's own test, the files held 6 more claims that were later corrected."
    long: true
verdictNote: "The 1 and the 20 come from the same reading of the same 407 claims, and both were in the same repository. The 1 was on a page. The 20 were in the review files, each with a verdict and a reason. Of the 463 objections on file, 404 changed nothing and 59 changed the text, about 1 in 8. Before December 2026 the files said which claims DeepSeek had doubted. For 183 of them, nothing on file said what had become of the doubt."
sources:
  - name: "Rounding Errors repository, reports/*/second-opinion.fulltext.json"
    text: "The 16 DeepSeek reviews of 23 October 2026, timed 13:21:06 to 14:01:16 UTC: 407 claims, 98 marked NOT SUPPORTED or PARTIALLY SUPPORTED. For exhibit 017's line, the review of 13:23:40 UTC and the words \"contradicts the sources\" (reports/017-illegal-gdp, claim 13). The earlier reviews, from excerpts, are in second-opinion.json in the same folders: 148 objections on the same 407 claims, the one to 017's line at 13:01:56 UTC, and the one to exhibit 004's count on 1 August 2026."
    url: "https://github.com/betan90/rounding-errors/tree/main/reports"
    urlLabel: "github.com"
  - name: "Rounding Errors repository, reports/*/second-opinion-dissents.json and reports/C2-second-opinions/"
    text: "What became of each of the 463 objections: 302 to the museum's own sums, labels, verdicts and wording, 58 resting on a passage or document DeepSeek had not been sent, 44 in the source and missed or misread, 59 changed. data.json holds the counts in this exhibit and data.mjs is the script that makes them. sample.json and sample-check.json hold the blind second sort of 60: 50 in the same group, 4 moved, 6 kept."
  - name: "Rounding Errors, methodology page, as it stood from 23 October to December 2026"
    text: "Commit d596c66, 14:03:37 UTC on 23 October 2026: \"through exhibit 017 it never caught an error the fact-checker missed. Rerun on 407 claims, it found 1: exhibit 002 dated a charge on the strength of an undated page.\" In another row of the same history: \"Most of its dissents turn out to be about the excerpt, not the facts.\""
    url: "https://github.com/betan90/rounding-errors/commit/d596c66"
    urlLabel: "github.com"
  - name: "Rounding Errors, note 001"
    text: "3 August 2026: 27 disagreements between the 2 readers on exhibits 001 to 007, and the sentence \"1 disagreement wasn't noise.\""
    url: "https://betan90.github.io/rounding-errors/notes/001-second-opinion/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors, exhibits 003, 004 and 017 as first published, and the corrections page"
    text: "The lines quoted or described here, and what replaced them: 017's \"ONS does not attribute the difference.\", against the ONS explanation of 30 June 2016; 004's 2,498 polio cases in 1948, against 2,516 in the State Board of Health's report; 003's expulsion, against the party's notice."
    url: "https://betan90.github.io/rounding-errors/corrections/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors repository, GitHub Actions deploy runs"
    text: "Run 39958033226: exhibit 017 live at 13:03:49 UTC on 23 October 2026. Run 39966458975: the method page's sentence live at 14:05:32 UTC the same day."
    url: "https://github.com/betan90/rounding-errors/actions"
    urlLabel: "github.com"
  - name: "Rounding Errors repository, reports/001-ireland to reports/037-singapore-haze-index, fact-check-output.json and the round files"
    text: "The fact-checker's verdicts on the same claims: 6 of the 20 marked SUPPORTED and 14 not, exhibit 017's line marked SUPPORTED in all 4 rounds, and 852 of the 1,340 claims supported by both readers."
disclosure: "This entry was drafted with AI (Claude did the counting, by script, and the first draft). Claude also sorted the objections. The editorial voice, the opinions, and any surviving errors are mine. Every figure was checked against the primary source, which in this exhibit means this site's own files, its git history and its deploy runs rather than an outside institution, linked where it is online. An objection is a claim DeepSeek marked NOT SUPPORTED or PARTIALLY SUPPORTED. \"Corrected\" means the text was changed in December 2026 and the change is on the corrections page. The 59 changed claims are not 59 wrong facts: some had no source, some pointed at the wrong one, and some were wording."
---

## The incident

2 AI models check each exhibit in this museum: a fact-checker that runs on Claude, and DeepSeek, from another company. Each compares every claim with its source. A claim DeepSeek does not fully support is an objection. An objection is not an error.

On 23 October 2026 DeepSeek reread 407 claims, this time with the full text of the sources. The method page published the result within the hour: "Rerun on 407 claims, it found 1". It was counting errors the fact-checker had missed.

That day's files hold 98 objections. In December Claude went back over every objection on file. 20 of the 98 were to claims that were then corrected. The fact-checker had doubted 14 of the 20 and passed 6. On the method page's own test, that is 6 more, not 20 more.

2 of the 6 are 1 line, printed twice in exhibit 017. The Office for National Statistics (ONS) had published 2 figures for the UK's prostitution market in 2010. The exhibit said: "ONS does not attribute the difference." The fact-checker passed it 4 times. DeepSeek objected at 13:01:56 UTC. The exhibit went live at 13:03:49. At 13:23:40, with the full sources, DeepSeek wrote that the claim "contradicts the sources". At 14:05:32 the method page went live saying that DeepSeek "never caught an error the fact-checker missed".

ONS had explained the difference in 2016.

## Who lied

Nobody. The objections were on file, and so was the explanation for them. In August, note 001 counted 27 disagreements between the 2 readers and concluded: "1 disagreement wasn't noise." 12 of the other 26 were on lines corrected in December.

The method page said: "Most of its dissents turn out to be about the excerpt, not the facts." From excerpts, DeepSeek had objected to 148 of the 407 claims. With the full sources, 75 of the 148 went away. The sentence is true, by 75 to 73.

Exhibit 004 gave North Carolina 2,498 polio cases in 1948. On 1 August DeepSeek wrote: "The passage states 2,516 cases in 1948, not 2,498 as claimed." The state's own report says 2,516. The exhibit said 2,498 for about 5 more months.

## The fix

All 463 objections, across 34 exhibits, now have a written answer. 302 were to the museum's own sums, labels and wording, which no source states. 58 rested on text DeepSeek had not been sent. 44 were in the source, and DeepSeek missed or misread it. 59 were changed.

## The bit continues

Claude wrote the answers. Claude also wrote the exhibits. A second Claude agent sorted 60 of the 463 without seeing the first sort, and 50 matched. Of the other 10, 4 were moved.

At least 4 claims that both readers had passed were wrong too. Exhibit 003 gave an official's expulsion as the punishment for false data. The party's notice lists vote-buying and other offences, and does not mention the data. Neither reader is asked whether a source is still right.

DeepSeek objected to 34 of the 45 claims in exhibit 020, an earlier self-audit. All 34 were to the museum's own counts and wording. This exhibit is made the same way.
