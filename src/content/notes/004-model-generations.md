---
title: "73 drafts, 11 models, 0 corrections"
date: 2026-11-05
teaser: "Method · exhibit 017 drafted again by 9 models across 4 generations, then by 7 of them at every effort level, then by Fable 5.1 and 5.2: what changed in the wording, the voice, the bill and the count, checked on 016's brief as written and corrected"
disclosure: "Drafted with AI (Claude, in Claude Code), from the repository's own comparison files: reports/comparisons/2026-11-04-017-generations/ and reports/comparisons/2026-11-04-017-generations-effort/ and reports/comparisons/2026-11-05-016-generations/ and reports/comparisons/2026-11-05-016-corrected-brief/ (plan.json, prompts/, drafts/, runs/, results.json) and reports/comparisons/README.md, built by scripts/compare-drafts.mjs from Claude Code's transcripts on 4 and 5 November 2026. The Fable 5.2 section was added on 14 November 2026 from reports/comparisons/2026-11-14-017-fable-5-2/, built the same way that day; its release version and list prices are from Claude Code's changelog, read that day. Every figure in this note was checked against those files. Costs are Claude Code's own estimates at list prices, not a bill. Runs that the usage limit stopped before they finished were run again; their first attempts are not in the files and are not counted. The 4 corrected claims in the 016 brief come from reports/016-spinach/fact-check-output.round1.json. The quoted sentences are copied from the drafts in each comparison's drafts/ folder. This note was revised after it was first published on 5 November 2026: sections and 2 more comparisons were added that day, and a paragraph on which model ids still answer was removed, because that check was done by hand and is not recorded in the repository. Revised again on 15 November 2026: the title went from '45 drafts, 9 models' to the totals the note now covers (51 drafts of the 017 brief and 22 of the 016 brief, by 11 models), and 2 lines that set up a blind read as the next step now say only that none was done. Editorial voice and errors are mine."
---

## The setup

Note 002 sent exhibit 017's brief to the drafter 11 times, on 3 models. This time it went to 9 models across 4 generations, 2 drafts each at medium effort, and then to 7 of them at low, high, xhigh and max: 46 runs, 45 drafts.

Every run was a headless Claude Code session in a plain copy of this repository at commit 642dcbe, from before 017 shipped. None of this folder's CLAUDE.md or memory, no hooks, no connectors. Each got the same prompt, brief and 2 example exhibits. The original 017 draft, written by Opus 5.5 at medium, is the reference.

## By model, at medium

| Model | Cost | Time | Mean sentence | Shared with original | Repeated the count |
|---|---|---|---|---|---|
| Opus 5.5 | $0.68 to $0.77 | 2m 37s to 2m 40s | 16.4 to 20.8 | 26% to 30% | 2 of 2 |
| Opus 5 | $1.16 to $1.24 | 3m 52s to 4m 12s | 21.5 to 25.5 | 24% to 27% | 2 of 2 |
| Opus 4.8 | $0.68 to $0.79 | 3m 17s to 3m 32s | 15.3 to 18.0 | 18% to 20% | 2 of 2 |
| Opus 4.5 | $0.40 to $0.45 | 1m 45s to 2m 00s | 19.7 to 21.2 | 16% to 19% | 2 of 2 |
| Sonnet 5.5 | $0.19 to $0.23 | 46s to 58s | 14.4 to 15.8 | 25% | 2 of 2 |
| Sonnet 5 | $0.17 to $0.27 | 1m 09s to 1m 39s | 17.3 to 21.0 | 11% to 12% | 2 of 2 |
| Sonnet 4.5\* | $0.25 to $0.56 | 1m 47s to 5m 24s | 15.1 to 15.5 | 17% to 19% | 2 of 2 |
| Haiku 5.5 | $0.02 to $0.03 | 1m 54s to 2m 18s | 14.9 to 17.5 | 16% to 19% | 0 of 2 |
| Haiku 4.5\* | $0.24 | 3m 52s to 4m 12s | 11.3 to 12.2 | 5% to 6% | 1 of 2 |

\* Ran with no effort level recorded. Claude Code did not apply one.

Mean sentence is words per sentence in the body. Shared with original is the share of 3-word phrases a draft has in common with the original 017 draft. The count is the brief's figure for how often "probably false" appears in the 2014 ONS article: the brief says 3, the article has 4.

## How alike

2 drafts by 1 model share 23.0% of their 3-word phrases on average. 2 drafts by different models share 15.5%. The model leaves a mark in the wording, and 2 runs of 1 model still differ on most of it.

The newest model in each family sits closest to the original: Opus 5.5 at 26% to 30%, Sonnet 5.5 at 25%, Haiku 5.5 at 16% to 19% against Haiku 4.5's 5% to 6%. Sonnet 5 sits below Sonnet 4.5. Opus 5.5 also wrote the original, so part of its lead is a model resembling itself.

## 1 sentence, 45 times

Every draft has a section called Who lied, and every draft answers it in its opening line. The original 017 draft: "Nobody. Every assumption was published, and most arrived labelled." 41 of the 45 drafts open with the same word, "Nobody.", and differ in what comes after it.

By model, at medium, from the lower-numbered of each model's 2 drafts:

| Model | Who lied |
|---|---|
| Opus 5.5 | Nobody. ONS printed every assumption beside its own assessment of it. |
| Opus 5 | Nobody. The assumptions are published, numbered and graded by their authors. |
| Opus 4.8 | Nobody. Every assumption is in the published article, labelled. |
| Opus 4.5 | Nobody. ONS published its method, named its sources, and flagged its weaknesses. |
| Sonnet 5.5 | Nobody. ONS published every assumption, with its own rating. |
| Sonnet 5 | Nobody. ONS published the method next to the estimate, flaws labelled in its own words. |
| Sonnet 4.5 | Nobody. The article lists its assumptions in Table 3. |
| Haiku 5.5 | Nobody. ONS published each assumption, labelled the weak ones, and footnoted its price source. |
| Haiku 4.5 | Nobody. ONS published the method as a peer-reviewed article, naming the assumptions and flagging their limitations. |

Opus 4.5's 2 drafts wrote the same sentence, word for word. No other 2 of the 45 match.

By effort, for 2 models:

| Effort | Opus 5.5 | Sonnet 5.5 |
|---|---|---|
| low | Nobody. Every assumption was printed next to its weakness. | Nobody. ONS published every assumption and said what it thought of it. |
| medium | Nobody. ONS graded its assumptions in print. | Nobody. The article labels its own inputs. |
| high | Nobody. ONS published every assumption and graded several itself: "probably false" 3 times, "arbitrary" twice, also "weak" and "controversial". | Nobody. ONS published every assumption and labelled several itself: "probably false" appears 3 times in the article, "arbitrary" 2 times. |
| xhigh | Nobody. ONS published every assumption and graded several itself. | Nobody. ONS published the assumptions and said what it thought of them. |
| max | Nobody. The executive summary warned of "significant limitations in the availability of data" and estimates "partly based" on assumptions, "especially" for prostitution. | Nobody. The article labels its own assumptions. |

Medium is the second draft of each pair, the one that does not repeat another row. At high, both models put the brief's wrong count into this sentence. At max, Opus 5.5 swapped the paraphrase for 3 quotes from the article. Sonnet 5.5 at max took 22 minutes 7 seconds and $3.16 to land 1 word from its medium draft, which took 46 seconds and $0.19.

## 3 more beats

The title, by model, from the same drafts as the table above. The original: "c. 58,000 prostitutes, minus 12 weeks' holiday".

| Model | Title |
|---|---|
| Opus 5.5 | An official GDP component, footnoted to Wikipedia |
| Opus 5 | Up to £10 billion of GDP, from desk research |
| Opus 4.8 | A legally required GDP line, built from "probably false" |
| Opus 4.5 | Probably false, arbitrary, weak, and mandatory |
| Sonnet 5.5 | Up to £10 billion of GDP, assumptions as published |
| Sonnet 5 | This is an arbitrary assumption |
| Sonnet 4.5 | The price of sex, via Wikipedia |
| Haiku 5.5 | Sex, drugs and GDP |
| Haiku 4.5 | All parties consent: prostitution in the national accounts |

Across all 45, 7 titles mention Wikipedia. 1 title carries the wrong number: Sonnet 5 at high called its draft "£50 billion a year, footnoted to Wikipedia". £50 billion is Patterson's figure for the overall effect of all the 2014 changes, research and development among them. Its own body gives the illegal activities "up to £10 billion a year".

The holiday. ONS's sentence on it runs to 29 words: "As a further refinement, allowance was made to reduce the estimates made for prostitution in household final consumption expenditure by a factor to reflect the holiday taken by prostitutes." Who quoted it from "allowance was made":

| Model | Drafts |
|---|---|
| Opus 4.5 | 5 of 6 |
| Sonnet 4.5 | 2 of 2 |
| Opus 5 | 3 of 6 |
| Sonnet 5 | 2 of 5 |
| Opus 4.8 | 1 of 6 |
| Opus 5.5, Sonnet 5.5, Haiku 5.5 | 0 of 18 |
| Haiku 4.5 | 0 of 2 |

The 5.5 models start the quote at "by a factor" or "to reflect", as the original did, and once at "the holiday". The older models paste.

The Fraud detected verdict. The original: "none. Every assumption was published, most with a grade from its authors". Sonnet 5.5 kept it to 9 to 17 words. Haiku 4.5 ran to 56 in 1 draft, ending "No evidence suggests misrepresentation: the limitations are stated in every release." That is the narrator offering a judgment of its own, which the house rules keep to documented institutional acts.

## The voice

The house voice asks for short sentences, no hedges and no accusations. The counts, across the 18 drafts at medium:

| Habit | Who |
|---|---|
| Hedges ("appears", "appear", "approximately") | Haiku 4.5 only |
| Intensifiers ("entirely") | Haiku 4.5 only, once |
| An accusation by the narrator | Nobody. The 1 hit was Haiku 5.5's "Nobody lied", which is the house answer to Who lied |
| Mean sentence over 21 words | Opus 5 in both drafts; Opus 4.5 in 1 |
| Aside beats ("Also:") | Sonnet 4.5 (4), Opus 5.5 (3), Haiku 4.5 (3); nobody else |
| A pun in the title | Haiku 5.5 ("Sex, drugs and GDP"), Haiku 4.5 ("All parties consent") |
| Over 500 words in the final version | Sonnet 4.5 (558), Sonnet 5.5 (507) |

Haiku 4.5 writes the shortest sentences in the grid and the only hedges. Opus 5 writes the longest. Each model also has its words: Haiku 4.5 used "approximately" 3 times and no other model used it once. Opus 4.8 leans on "FOI" and "reply". Sonnet 5 used "own" 7 times, against 3 in every other draft combined.

## By effort

7 models went on to low, high, xhigh and max: the 4.5-generation Sonnet and Haiku did not, because they took no effort level at medium. Opus 4.5 asked for xhigh or max ran at high, so its 3 runs sit in the high row.

| Effort | Drafts | Repeated the count | Mean cost | Mean time | Mean sentence | Shared with original |
|---|---|---|---|---|---|---|
| low | 7 | 6 | $0.38 | 1m 33s | 18.4 | 18.6% |
| medium | 14 | 12 | $0.51 | 2m 20s | 18.5 | 20.6% |
| high | 9 | 7 | $0.65 | 3m 21s | 20.5 | 20.2% |
| xhigh | 6 | 5 | $1.17 | 6m 49s | 21.7 | 20.7% |
| max | 5 | 4 | $2.32 | 14m 00s | 19.9 | 24.2% |

Max cost 6 times low and took 9 times as long. The count did not move. Sentences grew from about 18 words to about 22 at xhigh. None of the 27 drafts at low, high, xhigh or max failed the house-rules script in its final version.

1 run asked for max produced nothing. Sonnet 5 at max ran for 41 minutes and $2.75, then passed Claude Code's 64,000-token output limit before it wrote a draft.

## The count

37 of 45 drafts repeated the brief's 3. 0 wrote 4. The 8 that left it out did not correct it: none had the article to count in. Haiku 5.5 left it out in 5 of its 6 drafts, at every effort level but high.

No model, generation or effort level checked the brief, because no drafter could. The fact-checker had the article, and caught it before 017 shipped. Note 002 found the same with 11 drafts.

## The bill

The 45 drafts came to $35.43. Sonnet 5's failed max run adds $2.75. The cheapest draft, Haiku 5.5 at medium, cost $0.02 and left the count out. The most expensive, Opus 5.5 at max, cost $3.36, took 15 minutes 34 seconds and repeated it.

## A second brief

To see whether any of this was 017's doing, the same 9 models at medium drafted exhibit 016 from its brief, in a copy of the repository at commit df00590, from before 016 shipped. 18 drafts, $6.50.

016's brief carried 4 claims that the fact-checker later corrected. The original 016 draft, by Opus 5.5 at medium, repeated all 4.

| Claim in the brief | What the sources say | Drafts repeating it |
|---|---|---|
| Bender's 1972 lecture is the earliest version | Rekdal never calls it the earliest | 17 of 18 |
| Sutton could not answer his question about von Wolff | Sutton later says his paper answers it | 15 of 18 |
| Hamblin's article was "derived from" 13 publications | Hamblin lists them as ones he would "particularly like to mention" | 8 of 18 |
| Larsson 1995 is J Intern Med 238(5):445-450 | Rekdal and Sutton give different volumes | 7 of 18 |

Every draft repeated at least 1. None corrected any. By model, the average per draft: Opus 5.5 and Opus 5, 4 of 4. Opus 4.8, 3. Opus 4.5, Sonnet 4.5 and Sonnet 5, 2.5. Haiku 5.5 and Sonnet 5.5, 2. Haiku 4.5, 1.

The rest held. 2 drafts by 1 model share 23.7% of their 3-word phrases, 2 by different models 15.7%; on 017 it was 23.0% and 15.5%. Opus 5.5 again drafted closest to the original, at 37% to 38%, and Sonnet 5 and Haiku 4.5 again furthest from it, at 9% to 15%.

The 2 findings meet here. The models that follow the brief most closely carry the most of it, errors included. Opus 5.5 is the closest to the house voice and repeated every error in both drafts.

## The brief, corrected

Then the 016 brief went back with its 4 claims corrected to what the sources say, and nothing else changed. 2 drafts each from Opus 5.5 and Haiku 5.5, $1.32.

| Model | Errors repeated, brief as written | Errors repeated, brief corrected |
|---|---|---|
| Opus 5.5 | 8 of 8 | 0 of 8 |
| Haiku 5.5 | 4 of 8 | 0 of 8 |

Opus 5.5 carried the corrections in. Both its drafts quote Hamblin's "particularly like to mention" and credit Taylor-Blake with finding Bender's lecture. Haiku 5.5 mostly left those points out, and 1 of its drafts ran to 299 words.

The model that copied every error copied every correction. Whatever the drafter is given, it keeps.

## Fable 5.2, 14 November

Fable 5.2 reached Claude Code in version 2.1.321, at $8 and $40 per million tokens in and out against Fable 5.1's $10 and $50. On 14 November the 017 brief went out 6 more times at medium, all on Claude Code 2.1.325: Fable 5.2 twice, and Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5 once each, so old and new ran on the same day in the same harness. $5.56 for the 6.

| Model | Cost | Time | Output tokens | Mean sentence | Shared with original | Repeated the count |
|---|---|---|---|---|---|---|
| Fable 5.2 | $1.25 and $1.51 | 2m 11s and 2m 51s | 15,500 and 19,414 | 19.8 and 23.0 | 22% and 25% | 2 of 2 |
| Fable 5.1 | $1.69 | 2m 52s | 16,859 | 20.7 | 22% | 1 of 1 |
| Opus 5.5 | $0.85 | 3m 01s | 21,721 | 19.2 | 31% | 1 of 1 |
| Sonnet 5.5 | $0.21 | 50s | 8,064 | 15.1 | 23% | 1 of 1 |
| Haiku 5.5 | $0.04 | 2m 47s | 44,756 | 18.3 | 20% | 1 of 1 |

This time every model answered as itself. In the 29 October grid the 2 runs asked for Fable 5.1 were served by Opus 5.5, so this is the first Fable draft of either version in the record.

What moved between 5.1 and 5.2 is the bill. The 2 Fable 5.2 drafts cost 11% and 26% less than the Fable 5.1 draft, on a list price 20% lower. Their output, 15,500 and 19,414 tokens, sits either side of Fable 5.1's 16,859, and their time is at or under its 2m 52s. With 1 draft of the old model and 2 of the new, cost is the 1 measure where Fable 5.1 falls outside the 2 Fable 5.2 runs.

The wording says the same. The 2 Fable 5.2 drafts share 37.5% of their 3-word phrases with each other. Each shares 33% and 35% with the Fable 5.1 draft: a different version is nearly as close as a second run. Against Opus 5.5 they share 25% and 29%, against Sonnet 5.5 26%, against Haiku 5.5 16%. Both Fable 5.2 drafts took the same title frame as Sonnet 5.5: 58,000 prostitutes, 12 weeks' holiday, and then 1 more item.

Fable costs more than Opus 5.5 for this job, $1.25 to $1.69 against $0.85, and does not sit closer to the original: 22% to 25% shared against Opus 5.5's 31%. Opus 5.5 wrote the original, so that comparison favours it, as before.

No first version from Fable 5.2, Opus 5.5 or Sonnet 5.5 broke a rule. Fable 5.1's first version ran to 534 words and Haiku 5.5's to 546; both ended under 500.

The count did not move. All 6 drafts say "probably false" appears 3 times in the 2014 ONS article. It appears 4 times. Haiku 5.5, the 1 model that left the count out of both its drafts in the generations grid, put it in this time. That makes 43 of 51 drafts of this brief that repeat it, across 11 models.

1 draft of the old model is 1 sample. Nobody has read these 6 blind either.

## What it suggests

2 briefs, 2 drafts per model at medium and 1 per effort level make a small sample. These are leads, not findings.

The model changes the wording. Effort changes the time. Neither changes what the brief got wrong. A newer model drafts closer to the house voice, and Haiku 4.5 is the only one that hedged. Higher effort bought longer sentences and a longer wait. A check of the brief before drafting is still the only step that would have caught the count.

## Choosing a model and an effort level

For drafting from a finished brief, on this evidence:

| If you want | Choose | The evidence |
|---|---|---|
| The house voice | The newest model in a family | Opus 5.5, Sonnet 5.5 and Haiku 5.5 each drafted closest to the original in their family |
| The lowest bill | Haiku 5.5 at low or medium | $0.02 to $0.03 a draft and no rule broken in a final version. It also titled 1 draft "Sex, drugs and GDP" |
| Speed | Sonnet 5.5 at low or medium | 46 seconds to 1 minute 11 seconds. 1 of its 3 drafts at those levels ended over 500 words |
| A different draft | A different model | 2 models share 15.5% of their phrases, 1 model's 2 drafts 23.0%. Sonnet 5.5 at max and at medium opened Who lied 1 word apart |
| Fewer errors | No model and no effort level | 37 of 45 drafts repeated 017's wrong count; all 18 on 016 repeated at least 1 of its 4 errors |

Effort above medium did not pay for drafting. Max cost 6 times low, took 9 times as long, left the count where it was, and 1 of the 6 runs asked for max ended with nothing. Low cost $0.38 on average, broke no rule, and gave up a little of the original's wording: 18.6% shared, against 20.6% at medium.

The money is better spent before the draft than on it. Every setting copied the brief. The fact-checker, which had the article, caught the count. A check of the brief would have caught it once, before 37 drafts repeated it.

This site's drafter runs on Opus, launched at medium. Nothing here argues for raising it. Sonnet 5.5 at medium cost $0.19 to $0.23 against Opus 5.5's $0.68 to $0.77, and came within 1 to 5 points of its share with the original. On these checks, it is the cheaper setting that comes closest to Opus.

2 briefs and 1 or 2 drafts per setting is a narrow base. Closeness to the original also favours Opus 5.5, which wrote it.

Nobody has read the 45 blind, so none of these numbers says which draft is best.
