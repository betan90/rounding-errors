# Exhibit C1 research brief: 1 reading of Singapore's haze, 9 official scales

There was no researcher run. The human chose the subject: how the air quality figures from Singapore's National Environment Agency (NEA), the AQICN website and other countries differ. The main session did the research on 24 December 2026. It picked the hour, the countries and the figures. Some pages were read in the human's own Chrome with the Claude in Chrome extension (reports/C1-singapore-haze-index/browser/readings.json); the rest were fetched by script. Every index number below is recomputed by reports/C1-singapore-haze-index/compute.mjs, which also reproduces the worked examples printed in 3 of the official documents. Publish date if built today: 2026-12-24.

C1 is a draft name. Never write a number for this exhibit.

## The shape

In October 2026 smoke haze covered Singapore. At 3 am on Sunday 18 October NEA had central Singapore at 184 on its index. AQICN had 176 for the same place and hour, from NEA's own monitors. Then hold the air still and change only the country: the same 24-hour reading, 135 micrograms of fine particles per cubic metre, comes out between 179 and 312 on 8 governments' published tables, and at 10 on the United Kingdom's, which stops at 10. Nobody measured anything differently. An index is a conversion table, and each government wrote its own.

Recommended category: "the air was the same" (new; the shape is 1 measurement and several official conversion tables, which no existing category describes). Tags: ["environment", "measurement-definitions", "asia"]. Country: "Singapore". Slug: C1-singapore-haze-index. Title: "184 on Singapore's scale, 312 on India's".
Exemplars: 028 (1 thing, many official figures), 035 (2 official figures, and the same label under the title).

## VERIFIED

### 1. NEA's published data for the hour (data.gov.sg, Singapore's open data site)
URL, index and 24-hour averages: https://api-open.data.gov.sg/v2/real-time/api/psi?date=2026-10-18
URL, 1-hour fine particles: https://api-open.data.gov.sg/v2/real-time/api/pm25?date=2026-10-18
Central region, 03:00 on 18 October 2026 (Singapore time):
- 24-hour Pollutant Standards Index (PSI): 184.
- Fine particles (PM2.5), average of the last 24 hours: 135 micrograms per cubic metre. Its sub-index is 184, the highest of the pollutants, so it sets the PSI.
- Fine particles, last hour: 104 micrograms per cubic metre.
- Coarse dust (PM10), 24 hours: 163 micrograms per cubic metre, sub-index 107. Ozone sub-index 7. Carbon monoxide sub-index 16.
- The other regions' PSI at that hour: east 180, north 129, south 171, west 222.
Licence notice the data needs, to go in the sources: "Contains information from the Pollutant Standards Index and PM2.5 datasets accessed on 24 December 2026 from data.gov.sg, which is made available under the terms of the Singapore Open Data Licence version 1.0", with the link https://data.gov.sg/open-data-licence.

### 2. AQICN's page for the same place and hour
URL (Internet Archive copy, saved at 03:42 Singapore time on 18 October 2026): https://web.archive.org/web/20261017194248/https://aqicn.org/city/singapore/central/
- "Central, Singapore": 176, "Unhealthy", "Updated on Sunday 3:00". "Air Quality Data provided by: NEA - Singapore National Environment Agency".
- Its figures for coarse dust, ozone and carbon monoxide are 107, 7 and 16: NEA's own sub-indices, digit for digit. Fine particles is the one it converts itself: 176, where NEA has 184.
- The hour was not chosen by Claude. It is the only copy of AQICN's Singapore pages the Internet Archive saved between 25 September and 24 December 2026. URL of the archive's list: https://web.archive.org/cdx/search/cdx?url=aqicn.org/city/singapore*&from=20260925&to=20261224&output=txt

### 3. How AQICN gets its number
- https://aqicn.org/scale/ : its scale is "the Air Quality Index scale as defined by the US-EPA 2016 standard".
- https://aqicn.org/faq/2013-06-25/singapore-psi-and-pm25-aqi-why-is-there-a-difference-between-the-two-readings/ : it "is using a 1-hour PM 2.5 reading".
- https://aqicn.org/faq/2015-03-15/air-quality-nowcast-a-beginners-guide/ : its formula is based on the "Instant AQI", "(i.e. no averaging at all)".
- 104 micrograms on that US scale is 176, which is what the page showed.

### 4. The 9 official scales. Input for all: 135 micrograms per cubic metre, the 24-hour average. Fine particles only.
| Scale | 135 becomes | The official word for that level | Band used | Source |
|---|---|---|---|---|
| China | 179 | moderate pollution (中度污染) | 115 to 150 is 150 to 200, always rounded up | HJ 633-2026, Ministry of Ecology and Environment, in force since 1 March 2026. https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/t20260225_1144441.shtml |
| Singapore | 184 (this one was published) | unhealthy | 55 to 150 is 100 to 200 | NEA, Computation of the Pollutant Standards Index. https://assets.app.optical.gov.sg/nea/production/published/collections/content_faq/ec543dc8-13a5-475b-abda-5b806f5eabf2/9baa27f0-3b48-4ef0-a76f-8478b8a53d38.pdf |
| Indonesia | 184 | unhealthy (tidak sehat) | 55.4 to 150.4 is 100 to 200 | Ministerial Regulation 14 of 2020, annex I, read in Chrome. https://peraturan.bpk.go.id/Details/163466/permen-lhk-no-14-tahun-2020 |
| Malaysia | 192 | unhealthy (tidak sihat) | 55.5 to 150.4 is 151 to 200 | Department of Environment, Air Pollutant Index Calculation. https://eqms.doe.gov.my/Documents/APIMS/API_Calculation.pdf |
| United States | 210 | very unhealthy | 125.5 to 225.4 is 201 to 300 | 40 CFR part 58, appendix G, table 2. https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-58/appendix-Appendix%20G%20to%20Part%2058 |
| Taiwan | 210 | very unhealthy | the same as the United States | Ministry of Environment. https://airtw.moenv.gov.tw/ENG/Information/Standard/AirQualityIndicator.aspx |
| South Korea | 286 | very unhealthy | 76 to 500 is 251 to 500 | AirKorea, Comprehensive Air-quality Index. https://www.airkorea.or.kr/eng/khaiInfo?pMENU_NO=166 |
| India | 312 | very poor | 121 to 250 is 301 to 400 | Central Pollution Control Board, About National Air Quality Index, listed at https://oldwebsite.cpcb.gov.in/National-Air-Quality-Index/ |
| United Kingdom | 10 | very high | 71 or more is 10; the index runs from 1 to 10 | Defra, Daily Air Quality Index. https://uk-air.defra.gov.uk/air-pollution/daqi?view=more-info&pollutant=pm25 |
- Only the 184 for Singapore was published by a government. The others are this museum's arithmetic: NEA's reading, put through each government's own table. Say so wherever they appear together. Never write that another country "measured", "reported" or "gave" a number for Singapore's air.
- Call them "9 official scales" or "9 governments' tables", not "9 countries".
- South Korea's rule adds 50 when a 2nd pollutant is also in the unhealthy bands or worse. Coarse dust at 163 was, so South Korea's full index for that air would be 336. The 286 is fine particles alone.
- An index of 200 is reached at 150 micrograms in Singapore, 125.4 in the United States and 90 in India.

### 5. The scales move
- US Environmental Protection Agency fact sheet on the 2024 change: https://www.epa.gov/system/files/documents/2024-02/pm-naaqs-air-quality-index-fact-sheet.pdf . The updates "will become effective May 6, 2024". Before: 55.5 to 150.4 was "Unhealthy", 151 to 200. After: 55.5 to 125.4 is.
- So 135 micrograms was 192 before that date and has been 210 since. AQICN still names the older scale.
- China's current table took effect on 1 March 2026 and replaced the one of 2012. (135 gives 179 on both: do not say China's number changed.)

### 6. Which number is usually higher
From NEA's data for every hour of October 2026 in 5 regions (3,720 readings; reports/C1-singapore-haze-index/october-2026.csv):
- The PSI was over 100 in 2,009 of them. In 1,692 of those, 84%, the last hour converted on the scale AQICN uses is higher than the PSI. In 293 it is lower. In 24 it is the same.
- So 3 am on 18 October, when NEA's number was the higher of the 2, was not a typical hour. The exhibit must say this: without it a reader would take away the wrong direction.
- The widest hours were on 14 October as the smoke arrived. At 15:00 in the west the last hour held 288 micrograms while the PSI, which averages 24 hours, was 160. On the scale AQICN uses, 288 is 338.
  URLs: https://api-open.data.gov.sg/v2/real-time/api/pm25?date=2026-10-14 and https://api-open.data.gov.sg/v2/real-time/api/psi?date=2026-10-14
- These are NEA's readings and this museum's conversion. Nobody has a copy of what AQICN's page showed in those hours. Never write that AQICN "showed" or "had" 338.

### 7. What NEA says
FAQ page: https://www.nea.gov.sg/resources/faqs/pollution-control
- A committee formed in July 2010 reviewed the indices used in Europe, Asia and the US and "found that there were no international guidelines on the computation of an air quality index".
- Readings on "other websites, such as aqicn.org", "are not comparable with the 24-hr PSI".
- One of the questions the page answers is: "Does NEA deliberately under-report Singapore's air quality figures so as not to alarm the public?" The answer describes the monitors, the pollutants and the 24-hour average, and says NEA publishes the 1-hour fine particle readings alongside the PSI. (It does not contain the word no. Do not remark on that.)
Reply to a reader's letter, dated 25 September 2026: https://www.nea.gov.sg/media/replies-to-readers-letters/pm2-5-for-immediate-activities-psi-forecast-for-next-day
- "Readings by such third-party platforms are not directly comparable with NEA's air quality indicators." It names AQICN. (Do not name the reader.)

### 8. What happened since
- Ministry of Manpower, 20 October 2026: new guidance on adjusting outdoor work by the 1-hour fine particle reading, which "complements the existing guidance based on the PSI forecast". The 1-hour bands are in micrograms, not index points: elevated is 56 to 150, high is 151 to 250, very high is 251 and over. https://www.mom.gov.sg/newsroom/press-releases/2026/1020-guidance-for-employers-on-use-of-1-hour-pm25-readings-to-protect-outdoor-workers-during-haze
- NEA's haze page, read in Chrome on 24 December 2026, figures for 4 pm: 2 to 9 micrograms over the last hour in the 5 regions, all "Normal"; central 3. PSI 28 to 34. https://www.nea.gov.sg/haze
- AQICN's Singapore page, read in Chrome the same afternoon: "no data". https://aqicn.org/city/singapore/

## LEDGER (suggested; 9 or 10 rows at most, exactly 1 with gap: true)
ledgerTitle: "The numbers: central Singapore, 3 am on 18 October 2026"
- Fine particles, average of the last 24 hours: 135 µg/m³
- NEA's index, as published: 184
- AQICN's index, as published, from the last hour's 104 µg/m³: 176
- The 135 on China's table / Indonesia's / Malaysia's: 179 / 184 / 192
- On the United States' and Taiwan's: 210
- On South Korea's: 286
- On India's: 312
- Highest less lowest, same air: 133 points (gap: true)
- On the United Kingdom's, which stops at 10: 10
ledgerNote: what was published (184 and 176), what is arithmetic, fine particles only, and South Korea's 336.

## CHART (built separately by the site-builder)
Horizontal bars on a 0 to 500 axis in 2 groups. "Published at 3 am": NEA 184, AQICN 176. "The same 24-hour reading on the other tables": China 179, Indonesia 184, Malaysia 192, United States 210, Taiwan 210, South Korea 286, India 312, each with its official word.

## The lines that carry it (use the ones that fit, all literal)
- The air was measured once.
- China calls that level moderate pollution. India calls it very poor.
- An index of 200 takes 150 micrograms in Singapore, 125.4 in the United States and 90 in India.
- On 6 May 2024 the US moved its bands, and 135 micrograms went from 192 to 210.
- 135 micrograms is 135 on all 9.
- The United Kingdom's index stops at 10.

## CUT, do not use
- IQAir, and any app other than AQICN.
- 425, or any third-party figure for a peak hour.
- Malaysia's and India's own public statements about apps: only news reports of them were found.
- Hong Kong, Thailand, Vietnam and the EU: their tables could not be read or do not convert fine particles alone.
- Health claims, deaths, the WHO guideline, who set the fires, and which index is better.
- Any suggestion that NEA chose its scale to look better, or that AQICN's number is wrong. Both followed their own published method.
- The names of the minister, the reader who wrote in, and anyone else.
