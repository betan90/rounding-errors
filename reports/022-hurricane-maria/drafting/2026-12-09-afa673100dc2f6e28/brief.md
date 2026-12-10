# Exhibit 022 research brief: the Hurricane Maria death toll

Researcher pass at medium effort (1.6 minutes). It read the GWU report itself with the pdf_text tool, the first agent run to use it. NEJM refused it (403) and Harvard's repository refused the authors' PDF (405). On 9 December 2026 the main session read the paper's abstract from PubMed (E-utilities), re-read GWU report PDF pages 5 to 7 and 22 to 27 with pdf_text, and fetched the 3 news reports directly (plain curl). NPR refused (403) and is not used. Publish date if built today: 2026-12-09.

## The shape

After Hurricane Maria hit Puerto Rico on 20 September 2017, 3 institutions published 3 death tolls. The government's official count was 64. A Harvard-led household survey estimated 4,645 excess deaths to the end of 2017. A George Washington University study, commissioned by the governor, estimated 2,975 excess deaths to February 2018, and on 28 August 2018 the governor made 2,975 the official toll. The 64 was not an estimate of the same thing done badly. It counted deaths certified as caused directly by the storm: structural collapse, flying debris, floods, drownings. The other 2 counted every death above what the island would have had without the storm, from any cause. The 2 estimates agree with each other: GWU's 2,975, and its 2,098 for the same months Harvard covered, both sit inside Harvard's interval of 793 to 8,498. Neither interval contains 64.

Recommended category: new, "the cause had to be on the certificate". It names the gap's shape: the official count was a count of death certificates that named the storm. Alternative: reuse "the count depended on who was counting" (015, 018), an administrative count against independent estimates; it fits the parties but not the mechanism.
Tags: ["epidemiology", "measurement-definitions", "latin-america"]. Country: "Puerto Rico". Slug: 022-hurricane-maria.
Exemplars: 021 (chart, recent, a definitional gap), 015 (an administrative count against a survey).

## VERIFIED

### 1. The Harvard-led survey: 4,645 excess deaths
Kishore N, Marqués D, Mahmud A, et al. "Mortality in Puerto Rico after Hurricane Maria." N Engl J Med 2018;379(2):162-170. doi:10.1056/NEJMsa1803972. Published online 29 May 2018. Read from the abstract in PubMed (PMID 29809109); the full paper was not read.
URL: https://pubmed.ncbi.nlm.nih.gov/29809109/
- "The official death count is 64."
- Method: "Using a representative, stratified sample, we surveyed 3299 randomly chosen households across Puerto Rico to produce an independent estimate of all-cause mortality after the hurricane." "We calculated excess deaths by comparing our estimated post-hurricane mortality rate with official rates for the same period in 2016."
- "we estimated a mortality rate of 14.3 deaths (95% confidence interval [CI], 9.8 to 18.9) per 1000 persons from September 20 through December 31, 2017. This rate yielded a total of 4645 excess deaths during this period (95% CI, 793 to 8498), equivalent to a 62% increase in the mortality rate as compared with the same period in 2016."
- "However, this number is likely to be an underestimate because of survivor bias."
- "one third of the deaths were attributed to delayed or interrupted health care."
- Conclusion: "the number of excess deaths related to Hurricane Maria in Puerto Rico is more than 70 times the official estimate." (4,645 / 64 = 72.6.)
- Arithmetic, the brief's: the interval is 7,705 deaths wide, wider than the estimate.

### 2. The GWU study: 2,975 excess deaths, commissioned by the governor
"Ascertainment of the Estimated Excess Mortality from Hurricane María in Puerto Rico", Project Report, The George Washington University Milken Institute School of Public Health (released 28 August 2018; this copy is the university's 2023 re-host). Page numbers below are PDF pages; the printed page number follows in brackets.
URL: https://publichealth.gwu.edu/sites/g/files/zaxdzs4586/files/2023-06/acertainment-of-the-estimated-excess-mortality-from-hurricane-maria-in-puerto-rico.pdf
- p. 5 [i]: "In order to accurately estimate the excess number of deaths due to Hurricane María, the Governor of Puerto Rico sought an independent assessment of mortality and commissioned The George Washington University Milken Institute School of Public Health (GW SPH) to complete the assessment."
- p. 5 [i], method: models of monthly deaths for July 2010 to August 2017 "to predict the expected mortality if Hurricane María had not occurred (predicted mortality) and compare this figure to the actual deaths that occurred (observed mortality). The difference between those two numbers is the estimate of excess mortality". Observed deaths came from the Puerto Rico Vital Statistics Records division (PRVSR) of the Department of Health.
- p. 7 [iii]: "Total excess mortality post-hurricane using the migration displacement scenario is estimated to be 2,975 (95% CI: 2,658-3,290) for the total study period of September 2017 through February 2018."
- p. 23 [9], Table 1, displacement scenario: September to October 2017: 5,921 observed, 4,650 predicted, 1,271 excess (1,154 to 1,383). September to December 2017: 11,375 observed, 9,277 predicted, 2,098 excess (1,872 to 2,315). September 2017 to February 2018: 16,608 observed, 13,633 predicted, 2,975 excess (2,658 to 3,290).
- p. 22 [8]: "The PRVSR documented 16,608 deaths from September 2017 to February 2018".
- p. 6 [ii]: population estimated at 3,327,917 in mid-September 2017 and 3,048,173 in mid-February 2018, "a population reduction by approximately 8%".
- p. 25 [11], the 64: "The official government estimate of 64 deaths from the hurricane is low primarily because the conventions used for causal attribution only allowed for classification of deaths attributable directly to the storm, e.g., those caused by structural collapse, flying debris, floods and drownings". "Verification of attribution takes time, while excess mortality estimation is a more immediate indicator."
- p. 26 [12]: "physician unawareness of appropriate death certification practices after a natural disaster and the Government of Puerto Rico's lack of communication about death certificate reporting prior to the 2017 hurricane season substantially limited the count of deaths related to María." Some respondents were reluctant "to relate deaths to hurricanes, including concern about the subjectivity of this determination and about liability."
- p. 27 [13]: normal deaths are "about 75 deaths per day"; when PRVSR staff saw daily deaths "considerably higher than normal", "they began checking death certificates and found that those relating the deaths to the hurricane were scarce."

### 3. The governor adopts 2,975, 28 August 2018
a) Dánica Coto, Associated Press, "Hurricane's death toll in Puerto Rico put at nearly 3,000", PBS NewsHour, 28 August 2018.
URL: https://www.pbs.org/newshour/nation/hurricanes-death-toll-in-puerto-rico-put-at-nearly-3000
- "Puerto Rico's governor raised the island's official death toll from Hurricane Maria from 64 to 2,975 on Tuesday after an independent study found that the number of people who succumbed in the desperate, sweltering months after the storm had been severely undercounted."
- "Months ago, the Rossello administration stopped updating its official death toll at 64 and ordered the independent investigation amid suspicions the dead were substantially undercounted. The first phase of the study cost $305,000."
- "There is no national standard for how to count disaster-related deaths. While the National Hurricane Center reports only direct deaths, such as those caused by flying debris or drowning, some local governments may include indirect deaths"
b) Emma Schwartz, "Hurricane Maria's New Death Toll Estimate Is Higher than Katrina's", PBS Frontline, 28 August 2018.
URL: https://www.pbs.org/wgbh/frontline/article/hurricane-marias-new-death-toll-estimate-is-higher-than-katrinas/
- "As a result of the study, Puerto Rican Gov. Ricardo Rosselló revised the official death count for the storm from 64 to the study's count of 2,975."
- Rosselló, at a press conference: "The number of excess deaths is still very big and now, as a society, we need to come together and look forward to the future".
c) Carmen Heredia Rodriguez, "Hurricane Maria's Official Death Toll In Puerto Rico Now Stands At Nearly 3,000", KFF Health News, 29 August 2018.
URL: https://kffhealthnews.org/news/hurricane-marias-official-death-toll-in-puerto-rico-now-stands-at-nearly-3000/
- "Gov. Ricardo Rosselló, who asked for the research following criticism of the American territory's low death count, said his government accepts the new numbers and wants to learn from the crisis."
- Rosselló: "The magnitude of the catastrophe was without precedent in Puerto Rico and there was certainly disagreement with the total number".

## CHART

Clean data exists for a dot-and-interval chart on 1 axis of deaths, each estimate labelled by what it counts and the period it covers. Do not interpolate; these are the only values.
- Official count, deaths certified as caused directly by the storm: 64 (no interval).
- GWU, excess deaths, September to December 2017: 2,098 (1,872 to 2,315).
- GWU, excess deaths, September 2017 to February 2018: 2,975 (2,658 to 3,290). Official from 28 August 2018.
- Harvard survey, excess deaths, 20 September to 31 December 2017: 4,645 (793 to 8,498).
The point the chart makes without a caption trying: the 2 estimates overlap; the 64 sits below both intervals.

## CUT (do not use)

- 1,427: AP and PBS report that the government's 8 August 2018 report to Congress put excess deaths at 1,427. The report itself (recovery.pr.gov, over 12 MB) could not be downloaded in full, so it is not verified. Cut.
- Other estimates the news reports mention (Penn State 1,085, The New York Times 1,052, a JAMA letter, over 1,100): not researched. Cut.
- The date the government stopped updating the 64: not found beyond AP's "Months ago". Do not date it.
- NPR's 28 August report: refused the fetch. Not used.
- Any monthly series: GWU's Figure 1 is a graphic with no values in the text. No series.

## Attribution

Nobody is shown to have lied. GWU, which the government commissioned, attributes the low count to the attribution conventions, physicians' unawareness of disaster certification practice, and the government's lack of communication about it before the season. That is the record; say it in GWU's terms and characterise no one. The 64 was a count of something real: certificates that named the storm.
