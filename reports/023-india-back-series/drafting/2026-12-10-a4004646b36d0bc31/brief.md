# Exhibit 023 research brief: India's 2 back series of GDP

Researcher pass at medium effort (1.9 minutes). It read both MoSPI PDFs itself with the pdf_text tool. PIB refused it (403). On 10 December 2026 the main session downloaded both PDFs (plain curl) and re-read the committee report's cover and pp. 143 to 146 and the CSO press note's pp. 1 to 3 with pdftotext. It fetched the PIB clarification of 19 August 2018 with plain curl, which returned it whole. It also checked a PIB year-end release (20 December 2018), which confirms the 28 November release date but names no presenter. Publish date if built today: 2026-12-10.

## The shape

In January 2015 India moved its national accounts to a new base year, 2011-12, with new data sources. The new series began in 2011-12, so the years before it had to be rebuilt to match: a back series. 2 bodies of the same government each published one for the same years.

The first came from the Committee on Real Sector Statistics, set up by the National Statistical Commission and chaired by Sudipto Mundle. Its draft report is dated 15 July 2018, and the Commission decided to put it on the ministry's website. Its back series has real GDP growth of 10.23% in 2007-08 and 10.78% in 2010-11. On 19 August 2018 the ministry said the report's estimates "are not official estimates".

The second is the Central Statistics Office's official back series, released on 28 November 2018. For the same 2 years it gives 7.7% and 8.5%.

Both are real GDP at market prices, at constant 2011-12 prices. Both are on the same ministry's website today. The committee's figure is higher in all 7 years from 2005-06 to 2011-12. Its own report says its series stays "very close" to the old 2004-05 series, which the CSO's does not.

The gap is not a rebasing; exhibit 009 (Nigeria) did that. It is 2 methods of carrying 1 rebasing backwards, which give 2 histories of the same 7 years.

Recommended category: new, "the past depended on the method". It describes the shape: same years, same base, same ministry, 2 linking methods, 2 pasts. Alternatives: reuse "nobody lied" (001, 009), which fits but says nothing about the mechanism; or "the assumptions were the data" (017), which is close but 017 is about a single estimate.
Tags: ["gdp", "national-accounts", "measurement-definitions", "asia"]. Country: "India". Slug: 023-india-back-series.
Exemplars: 009 (a rebasing; do not repeat what a base year is beyond 1 line), 021 (a recent chart exhibit; 2 official figures for 1 thing).

## VERIFIED

### 1. The committee's back series, draft of 15 July 2018
"Report of the Committee on Real Sector Statistics, Constituted by National Statistical Commission, Govt. of India", 15 July 2018. Draft, on the MoSPI website. Page numbers are PDF pages.
URL: https://www.mospi.gov.in/sites/default/files/committee_reports/DraftReport_of_Committee_on_RealSectorStatistics.pdf
- p. 1, the cover, verbatim: "The Committees constituted by the National Statistical Commission has submitted Draft Reports for wider Public Consultation. These Reports are not final and the figures/estimates are also not final and should not be quoted anywhere. The Reports have not been approved by National Statistical Commission or MoSPI." (Quote "has" as printed.)
- pp. 2-3 and p. 7 (researcher's reading): the forwarding letter of 15 July 2018 is signed "Sudipto Mundle, Chairman", addressed to the NSC Chairman R.B. Barman; Mundle was appointed Chairman on 17 April 2017.
- p. 143, V.1.6: the CSO had its own estimates for 2004-05 to 2011-12, but "they are tentative estimates and need to be deliberated on by the Advisory Committee of National Accounts Statistics. Hence these estimates are not being presented in this report."
- p. 143, V.2.1 and V.2.2, method: a "production shift approach (quantum correction factor)". The gap in each sector's 2011-12 output between the old series (2004-05 base) and the new one is "redistributed asymptotically backwards with an annual declining rate up to year 1993-94". Then "compute the price deflator with 2011-12 by simple splicing and then divide the nominal series by this deflator to get real GDP at 2011-12 prices". The report calls the method "superior compared to the standard splicing method".
- p. 145, Table 5.2, "Comparison of growth rates (constant prices) between old series and new back series (in %)". Columns: Market Price old series, Market Price new back series, Factor Cost old series, Factor Cost new back series. GDP at market prices, old / new back series:
  - 2005-06: 9.28 / 9.60
  - 2006-07: 9.26 / 9.70
  - 2007-08: 9.80 / 10.23
  - 2008-09: 3.89 / 4.15
  - 2009-10: 8.48 / 8.84
  - 2010-11: 10.26 / 10.78
  - 2011-12: 6.64 / 6.96
  (Table 5.1 on pp. 144-145, GDPMP constant, gives the same new-series figures.)
- p. 145, V.2.6: "the difference between the growth rates in the old series (2004-05 base) and the new back series (2011-12 base) are minimal."
- p. 146, V.2.7: "the two series are very close and consistent with each other."
- The researcher's correction: this is a full committee of the NSC, not a sub-committee. Its Chapter V, which holds the back series, came from a sub-committee chaired by N.R. Bhanumurthy (researcher's reading; not re-checked by the main session; do not use the name).

### 2. The ministry's clarification, 19 August 2018
Press Information Bureau, Ministry of Statistics & Programme Implementation, "Back Series of National Accounts Statistics - A Clarification", posted 19 August 2018, 2:03 PM, Release ID 1543342.
URL: https://pib.gov.in/PressReleasePage.aspx?PRID=1543342
- Para 1: "recently certain sections of the media have reported on the revision in base years ... and the Back Series of these estimates. The Government would like to present a proper perspective on these issues".
- Para 4: the then Chairman of the NSC constituted 5 committees, including the Committee on Real Sector Statistics. They "finalised their reports and presented them to the National Statistical Commission in July, 2018". "The NSC, in its meeting held on 16-17 July, 2018 decided to place these reports on the website of MoSPI for wider consultation."
- Para 5: the committee considered 3 possible approaches and "used the production shift approach and came out with some experimental results to see how the approach compares with the earlier series. Thus the estimates in the Report are not official estimates and are meant only to facilitate taking a decision on the appropriate approach."
- Para 3: the CSO's standard practice for the years from the last base (2004-05) to the current base (2011-12): "the components are re-estimated by following the same procedure as for the new series of NAS". The back series "will be finalized and released after due consultation with Advisory Committee on National Accounts."
- Para 6: "The Advisory Committee on National Accounts Statistics will be deliberating on the Back Series estimates before finalising the same for continuity, consistency and reliability."

### 3. The official back series, 28 November 2018
Central Statistics Office, Ministry of Statistics & Programme Implementation, "Press Note on National Accounts Statistics: Back-Series 2004-05 to 2011-12, Base 2011-12", dated 28 November 2018, embargoed till 4.30 pm that day. Page numbers are PDF pages.
URL: https://www.mospi.gov.in/sites/default/files/press_release/Press-Note-28Nov2018.pdf
- p. 2, para 3: the new series "revising the base year from 2004-05 to 2011-12" was released "in January, 2015". For 2004-05 to 2011-12 the components "were re-estimated using a hybrid approach based on the availability and completeness of the requisite data sets".
- pp. 2-3, para 4: "The methodology for preparing the back-series estimates for the years 2004-05 to 2010-11 is largely the same as the methodology followed in the new base (2011-12). In certain cases, owing to the limitations of the availability of data, either splicing method or ratios observed in the estimates in base year 2011-12 have been applied." The Advisory Committee on National Accounts Statistics (ACNAS) "recommended the approach/methodology". Splicing was used for Construction "entirely" and partly in 9 other sectors.
- p. 3, Table 1, GDP growth at constant (2011-12) prices, %:
  - 2005-06: 7.9
  - 2006-07: 8.1
  - 2007-08: 7.7
  - 2008-09: 3.1
  - 2009-10: 7.9
  - 2010-11: 8.5
  - 2011-12: 5.2
  The table's text layout is jumbled in extraction. The main session recomputed every rate from the GDP levels in the same table (Rs crore: 54,80,380 in 2004-05; 76,51,078 in 2009-10; 83,01,235 in 2010-11; 87,36,331 in 2011-12) and each matches to 1 decimal. GVA at basic prices growth also exists (8.3, 8.1, 7.4, 4.3, 6.9, 8.0, 5.2); do not mix GVA with GDP.
- The PIB year-end release of 20 December 2018 (PRID 1556749): "The Ministry has released back series estimates for the 2011-12 base on 28.11.2018." Not needed as a source unless the date needs a second.

### 4. Arithmetic (the main session's, on the published figures; say so if used)
- Gap, committee minus CSO, percentage points: 1.7, 1.6, 2.5 (2007-08, the largest), 1.1, 1.0, 2.3 (2010-11), 1.7. The committee's figure is higher in all 7 years.
- Compounded over 2005-06 to 2011-12: the committee's rates give 78.0% growth, the CSO's levels 59.4%.
- The CSO publishes 1 decimal, the committee 2.

## CHART

Clean data exists: 2 series of real GDP growth at market prices, constant 2011-12 prices, for the same 7 years, each from a cited table. Paired dots or 2 lines on 1 axis, 2005-06 to 2011-12, labelled by who published each and its status:
- Committee on Real Sector Statistics, draft, 15 July 2018 ("not official estimates", per the ministry): 9.60, 9.70, 10.23, 4.15, 8.84, 10.78, 6.96. Report p. 145, Table 5.2.
- Central Statistics Office, official, 28 November 2018: 7.9, 8.1, 7.7, 3.1, 7.9, 8.5, 5.2. Press Note p. 3, Table 1.
- Optional third series, thin and grey: the old series (2004-05 base), as the committee's Table 5.2 gives it: 9.28, 9.26, 9.80, 3.89, 8.48, 10.26, 6.64. Label it as the committee's copy. It shows the committee's line hugging the old series. Leave it out if it crowds the chart.
Do not interpolate, and draw no years outside 2005-06 to 2011-12. Use market-price GDP only.

## CUT (do not use)

- Who presented the 28 November release. News reports (Business Standard, Scroll, BloombergQuint) say NITI Aayog's Vice Chairman Rajiv Kumar released it with the Chief Statistician. Neither the CSO press note nor PIB's year-end release names a presenter, and no primary was found. Cut, with the political reading of the revision and Chidambaram's "hatchet job".
- Which government was in office in 2004-05 to 2011-12, and any claim that the revision was political. No primary. Do not raise it, and do not have the narrator rebut it.
- The NSC resignations of January 2019: they concerned jobs data, not the back series. Cut.
- The 1994-95 to 2003-04 years of the committee's series: the CSO's release covers 2004-05 onward only. No comparison.
- PIB release 1573808 (10 June 2019): about statistical reforms, not the back series. Not used.
- Outlook India's report of the 19 August statement: superseded by the PIB text itself.
- N.R. Bhanumurthy's name: researcher's reading only.

## Attribution

Nobody is shown to have lied. The committee's own cover said its figures were not final, not approved by the NSC or MoSPI, and "should not be quoted anywhere". The ministry said they were experimental and "not official estimates". The CSO's series was recommended by the ministry's advisory committee. Both are published methods: one shifts each sector's 2011-12 gap backwards with declining weights; the other re-estimates the components with the new method, splicing where data were missing. Say what each source says and characterise no one. The narrator does not pick a winner.
