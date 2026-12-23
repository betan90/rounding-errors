# Exhibit 035 research brief: the world passed 8 billion twice

There was no researcher run. The main session did the research on 23 December 2026, because the human asked for this exhibit to be made with something fetched through the browser. Claude opened the clock, the UN's data portal and India's press release in the human's own Chrome, with the Claude in Chrome extension, and read them off the screen. The readings, their times and the screenshots are in reports/035-world-population/browser/. The other pages were read as plain downloads the same morning. Publish date if built today: 2026-12-23.

## The shape

2 offices keep a running count of everyone alive. The UN's Population Division held a Day of 8 Billion on 15 November 2022. The US Census Bureau says the world got there on 26 September 2023, 315 days later. Both are estimates, and both offices say so. Neither has moved to the other's date. On 1 July 2026, the most recent 1 July both give a total for, they are 103,782,537 people apart, and of the 10 digits in each total they agree on the first.

The browser is part of the story. The bureau's figure is shown on a public clock with 10 digits that change about twice a second. The page a script downloads has no world total in it, and the page's own text gives the total as 3 commas, because the digits are drawn. Claude had to look at it.

Recommended category: "the count depended on who was counting" (015, 018, 024, 026). It is exactly this shape.
Tags: ["measurement-definitions"]. Country: "The world". Slug: 035-world-population.
Exemplars: 029 (another worldwide count, 2 totals), 021 (2 official figures for 1 thing).

## VERIFIED

### 1. United Nations, July 2022: the date
"World population to reach 8 billion on 15 November 2022", UN Department of Economic and Social Affairs, released on World Population Day (11 July) 2022.
URL: https://www.un.org/en/desa/world-population-reach-8-billion-15-november-2022
- Verbatim: "The global population is projected to reach 8 billion on 15 November 2022"
- Source of the projection: World Population Prospects 2022.

### 2. United Nations: the Day of 8 Billion
URL: https://www.un.org/en/dayof8billion
- Verbatim: "On 15 November 2022, the world's population is projected to reach 8 billion people, a milestone in human development."
- Verbatim: "it will take approximately 15 years" and then "until 2037" for it to reach 9 billion.

### 3. UN Population Division, World Population Prospects 2024, Data Portal (read in Chrome)
Totals as of 1 July (the UN's own label for the series is "Total Population, as of 1 July"). Median projection. The 2024 edition is the 28th and is still the current one on the UN's site on 23 December 2026.
URL, world by year: https://population.un.org/dataportal/data/indicators/49/locations/900/start/2020/end/2028/table/pivotbylocation
URL, 5 countries and the world, 2026: https://population.un.org/dataportal/data/indicators/49/locations/900,356,156,840,360,586/start/2026/end/2026/table/pivotbylocation
- World: 2021 7,954,448,392; 2022 8,021,407,192; 2025 8,231,613,070; 2026 8,300,678,396.
- So by the UN's own next edition the world was already past 8 billion on 1 July 2022, 137 days before the Day of 8 Billion. (Arithmetic on dates. Do not give a date for the crossing: the UN gives none in this edition.)
- 1 July 2026: India 1,476,625,577; China 1,412,914,089; United States of America 349,035,494; Indonesia 287,886,783; Pakistan 259,299,792.
- Figures for 2026 are projections made in 2024.

### 4. US Census Bureau, 9 November 2023: the other date
"World Population Estimated at 8 Billion", America Counts.
URL: https://www.census.gov/library/stories/2023/11/world-population-estimated-eight-billion.html
- Verbatim: "the U.S. Census Bureau estimates the world population hit 8 billion on September 26." The next line: "Emphasis on the word estimates."
- Verbatim: "it's unlikely this population milestone was reached on that exact date"
- It cites the UN's 15 November 2022 on the same page, asks "Why the discrepancy?", and answers: "Many of the world's most populous countries (such as India and Nigeria), haven't conducted a census in over 10 years", and many countries lack systems that accurately record births and deaths.
- Verbatim: "the U.N. and Census Bureau estimates are not that far apart"

### 5. US Census Bureau, Notes on the World Population Clock
URL: https://www.census.gov/data/data-tools/population-clock/world-notes.html
- Verbatim: the estimates shown in the clock "are not meant to imply that these data are precisely known."
- The clock is "a linear interpolation between successive midyear population data", from the bureau's International Database.
- By the database's 2026 release (November 2026), the world "reached 7 billion in 2011 and 8 billion in 2023", and is projected to reach 9 billion in 2038. So the bureau has revised the data since and still says 2023.

### 6. US Census Bureau, the clock itself (read in Chrome)
URL: https://www.census.gov/popclock/world
- The counter at 01:07:17 UTC on 23 December 2026: 8,229,985,991. (A second screenshot, 3 minutes earlier, reads 8,229,985,63 and a digit in motion.)
- At that moment it was 1,627,079 short of the UN's figure for 1 July 2025 (8,231,613,070). So the American clock had not yet reached where the UN had the world 17 months earlier. Say it in the past tense with the time: it catches up in about 9 days.
- Its list of the most populous countries, "projected to July 1, 2026": India 1,429,700,205; China 1,405,918,803; United States 342,294,771; Indonesia 287,996,059; Pakistan 261,714,024.
- The page's own text, read in the same browser, gives the world total as ",,,". The copy a script downloads contains no world total.

### 7. US Census Bureau, the address the counter gets its figure from
URL: https://www.census.gov/popclock/data/population.php/world
- World, 1 July 2026: 8,196,895,859. Rate: 2.1879 people a second.
- That figure plus that rate reproduces the counter's reading to the last digit. The clock counts nobody. It adds.
- So a script CAN get the figure by asking this address. Do not write that only a browser can. What is true: the page a script downloads does not contain it, and Claude read it off the screen.

### 8. India's Ministry of Home Affairs, 4 June 2025 (read in Chrome; the page refuses scripts)
URL: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2133845
- "The last Census of India was conducted in 2011". The reference date of the next is 1 March 2027 (1 October 2026 in some snow-bound areas; leave that out or say "most of the country").

## ARITHMETIC (label as such in the disclosure)
- 15 November 2022 to 26 September 2023: 315 days.
- 1 July 2026, UN less Census Bureau: world 103,782,537. India 46,925,372, which is 45% of it. China 6,995,286. United States 6,740,723. Everyone else 45,644,664. The other way round: Pakistan, the bureau has 2,414,232 more; Indonesia, 109,276 more.
- The 2 totals for that date, 8,300,678,396 and 8,196,895,859, share their first digit and not their second.

## CHART (built separately by the site-builder)
Horizontal bars, 1 July 2026, UN less Census Bureau, in millions: India +46.9, China +7.0, United States +6.7, Indonesia -0.1, Pakistan -2.4, everyone else +45.6. Total +103.8. Title along the lines of "Where the 103.8 million are".

## The lines that carry it (use the ones that fit, all literal)
- The world passed 8 billion on 15 November 2022. It did so again on 26 September 2023.
- By the UN's next edition the day was already 137 days late.
- The UN counts 6,740,723 more people in the United States than the United States does. (Exactly: than the US Census Bureau does, for the same date.)
- The clock shows 10 digits. For 1 July 2026 the 2 offices agree on the first.
- 9 billion is due in 2037, the UN said in 2022, or in 2038, the bureau says now.

## CUT, do not use
- Worldometer and any other private clock.
- Any date for the crossing under the UN's 2024 edition, or any figure for a date neither office publishes.
- Reasons for the gap beyond the bureau's own ("Why the discrepancy?"). In particular, do not say India's missing census causes the 46.9 million; say how large India's share is, that India last counted in 2011, and that the bureau names India.
- Who was the 8 billionth person, and any baby.
