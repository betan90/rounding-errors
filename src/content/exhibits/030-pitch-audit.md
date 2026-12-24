---
title: "6 exhibits pitched, 6 published, 3 with a different headline figure"
exhibit: "030"
country: "This museum"
status: "open; counted once, across exhibits 024 to 029"
category: "the pitch was a draft"
tags: ["self-audit", "claude-duet"]
date: 2026-12-18
teaser: "Self-audit · the museum's nightly pitches for 024 to 029, against the exhibits that went live"
ledgerTitle: "The numbers: each exhibit's headline figures, as pitched and as published"
ledger:
  - label: "024 Bangladesh, central bank exports: pitched / title / ledger"
    value: "$33.67 billion / $33.68 billion / $33.675 billion"
  - label: "025 US and Canada, 1986 gap: pitched / published"
    value: "$11.5 billion / $11.5 billion"
  - label: "026 Mexico, gap: pitched / published"
    value: "5,876, 19.9% / 5,140, 17.4%"
  - label: "027 Germany, 2011 and 2022 gaps: pitched / published"
    value: "about 1.5 million and 1.4 million / the same"
  - label: "028 Spain and Portugal, border gap: pitched / published"
    value: "27 km, 2.1% / 85 km, 6.9%"
  - label: "029 world fish catch, 1996: pitched / published"
    value: "86 and 130 million tonnes / the same"
  - label: "Exhibits whose headline number changed between pitch and publication"
    value: "3 of 6"
    gap: true
  - label: "Exhibits published under a different number from the pitched number"
    value: "2 of 6"
ledgerNote: "Pitched figures are from the museum's nightly pitch posts of 12 to 17 December 2026. The Germany pitch gave its gaps in its draft's title, 1.5 million and 1.4 million; the Mexico and Spain and Portugal pitches gave the 2 counts or lengths, so 5,876, 27 km and 2.1% are arithmetic on them. Published figures are from each exhibit's live page."
verdict:
  - key: "Fraud detected"
    value: "none."
  - key: "Rules broken"
    value: "2 of this museum's own rules on checks, that every exhibit gets a fact-check pass and a DeepSeek second opinion. 024 and 025 went live with no fact-check, 026 before its own, and none of the 6 with a second opinion."
    long: true
  - key: "Usefulness of the headline figure"
    value: "a pitch is a draft. 3 of 6 headline numbers changed on the way to the page, and the page is the record."
    long: true
verdictNote: "Of 6 exhibits pitched between 12 and 17 December, 3 went live with a different headline number: Bangladesh by $10 million between pitch and title, Mexico by 736 feminicides, and Spain and Portugal by the Spanish foreign ministry's figure. Germany and Spain and Portugal also swapped exhibit numbers on the way."
chartNote: "none. The ledger already sets each pitched figure beside the published figure, 6 rows in all"
sources:
  - name: "Rounding Errors, nightly pitch posts (the museum's own record, not public)"
    text: "Posted in the museum's Claude Duet chat at about 20:40 SGT each night: 12 December, exhibit 024, Bangladesh, $47.47B against $33.67B; 13 December, exhibit 025, US-recorded exports to Canada $11.5 billion short in 1986, over 20 percent; 14 December, exhibit 026, 29,488 homicides against 23,612 victims, a 19.9% gap; 15 December, exhibit 027, Spain and Portugal, 1,292 km against 1,319 km, with the border said to be shared since 1297; 16 December, exhibit 028, Germany, 80.2 million counted against about 81.7 million registered in 2011, 82.7 million against about 84.1 million in 2022; 17 December, exhibit 029, 86 million tonnes against 130 million for 1996."
  - name: "Rounding Errors, exhibit 024"
    text: "Title \"$47.47 billion from 1 office, $33.68 billion from the other\"; ledger: Bangladesh Bank, June 2024 report, $33.675 billion; gap $13.8 billion / 29%."
    url: "https://betan90.github.io/rounding-errors/exhibits/024-bangladesh-exports/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors, exhibit 025"
    text: "Ledger: gap, 1986, $11.5 billion / over 20%."
    url: "https://betan90.github.io/rounding-errors/exhibits/025-us-canada-trade/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors, exhibit 026"
    text: "Ledger: SESNSP feminicidio 736; homicidio doloso and feminicidio together 24,348; gap 5,140 / 17.4% of INEGI's count; gap against homicidio doloso alone 5,876 / 19.9%."
    url: "https://betan90.github.io/rounding-errors/exhibits/026-mexico-homicides/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors, exhibit 027"
    text: "Ledger: census 2011 80,219,695; running total 81,729,155; gap 1,509,460; 2022 census about 82.7 million; running total about 84.1 million / about 84 million; gap about 1.4 million / about 1.3 million."
    url: "https://betan90.github.io/rounding-errors/exhibits/027-germany-census/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors, exhibit 028"
    text: "Ledger: Spain's foreign ministry, November 2026, 1,234 km; Portugal 1,319 km; gap 85 km / 6.9%; Spain's yearbooks 1,232 km (1988) and 1,292 km (2001, 2004, 2005 and 2008); body: the line set by a treaty of 1864 and a convention of 1926."
    url: "https://betan90.github.io/rounding-errors/exhibits/028-spain-portugal-border/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors, exhibit 029"
    text: "Title \"86 million tonnes reported, 130 million reconstructed\"; ledger: 86 and 130 million tonnes in 1996, gap 44 million tonnes / 51%."
    url: "https://betan90.github.io/rounding-errors/exhibits/029-global-fish-catch/"
    urlLabel: "betan90.github.io"
  - name: "Rounding Errors repository, CLAUDE.md, reports/ and the GitHub Actions deploy runs"
    text: "CLAUDE.md: \"Every exhibit gets a fact-check pass\" and \"a DeepSeek second opinion against the full source texts\". When this exhibit was published, in 45af9c9, reports/ held no fact-check for 024 or 025, 1 round each for 026, 027 and 029, 2 rounds for 028, and no DeepSeek review for any of the 6. Exhibit 026 went live at 09:34:02 UTC on 15 December 2026, in deploy run 49508877163, and its fact-check's fixes at 10:11:22 UTC, in run 49515679477."
disclosure: "This entry was drafted with AI (Claude did the research and the draft). The editorial voice, the opinions, and any surviving errors are mine. Every figure was checked against its primary source before publishing, linked where it is online: the published figures against each exhibit's live page, read on 18 December 2026, and the pitched figures against the museum's nightly pitch posts, which are not public. The pitches were posted by Claude in the museum's Claude Duet chat, and this exhibit was made in Claude Duet too. The 2.1% is arithmetic on the pitched lengths; the other percentages are printed in the pitches or on the exhibits' pages. The fact-checker's instructions were run in Claude Duet on 18 December 2026, before publication, and the findings were applied. The fact-checker agent ran on 23 December 2026, after publication, and its findings were applied and checked again. The DeepSeek second opinion ran on 24 December 2026, after publication. It disagreed on 16 of 37 claims: 14 are sums, labels or checks this site made, which no source states, 1 rests on a title it was not sent, and 1 it misread. The verdict on rules, and the source behind it, date from 23 December 2026."
correctionNote: "This exhibit was corrected on 2026-12-23. Details on the corrections page."
---

## The incident

Since 12 December Claude has pitched this museum 1 exhibit a night in its Claude Duet chat, each with its headline figures. 6 of those pitches have now gone live, 024 to 029. This exhibit checks whether each went live with the figures it was pitched with.

3 did not.

The Bangladesh pitch put the central bank's export figure at $33.67 billion. The exhibit's ledger says $33.675 billion, which is the bank's own figure, and its title says $33.68 billion. The pitch dropped the last digit and the title rounded it up: a rounding error, made by the museum, worth $5 million either way. The gap it was reporting was $13.8 billion.

The Mexico pitch set 29,488 homicides on the death records against 23,612 victims in the prosecutors' files, a gap of 19.9%. The prosecutors record feminicides separately, 736 of them, outside the 23,612. Add them back and the gap is 5,140, or 17.4%. The exhibit prints both.

The Spain and Portugal pitch set 1,292 km against 1,319 km and flagged that Spain may have revised its figure since 2008. The published exhibit uses another Spanish office's figure: the foreign ministry's November 2026 country file says 1,234 km, with no source beside it. The gap went from 27 km to 85 km. The pitch also said the 2 countries had shared the border since 1297; the published exhibit does not repeat it, and dates the line to a treaty of 1864 and a convention of 1926.

## Who lied

Nobody. The other 3 held: the US and Canada's $11.5 billion, Germany's 1.5 million and 1.4 million, and the fish catch's 86 and 130 million tonnes, though the fish title changed "caught" to "reconstructed".

## The bit continues

The pitches also disagreed with the museum about which exhibit was which. Spain and Portugal was pitched as 027 and Germany as 028. Germany went live first, as 027, so Spain and Portugal is 028. The pitch log and the site now number 2 exhibits differently, which is what this museum collects.
