---
title: "Illegal drugs and prostitution in UK GDP, from an arbitrary assumption"
exhibit: "017"
country: "United Kingdom"
status: "the series is still published; last release 31 October 2025"
category: "the assumptions were the data"
tags: ["gdp", "national-accounts", "measurement-definitions", "europe"]
date: 2026-10-23
teaser: "National accounts · £5.6bn and £4,370m for the same year, 2010, both from ONS"
ledgerTitle: "The numbers: prostitution and drugs in UK GDP, 2004 to 2024"
ledger:
  - label: "Clients per week, the 3 values ONS calculates (2014 article)"
    value: "20, 25 and 30"
  - label: "Price, 2004, from Punternet (2014 article)"
    value: "£55"
  - label: "Prostitutes in the UK, scaled from 2004 London counts (2014 article)"
    value: "c. 58,000"
  - label: "Holiday weeks per year applied to prostitution (Blue Book 2016)"
    value: "12"
  - label: "Prostitution, 2010, freedom of information reply (current prices)"
    value: "£5.6bn"
  - label: "Prostitution, 2010, MNC8 series (current prices)"
    value: "£4,370m"
    gap: true
  - label: "Drugs and prostitution, contribution to GDP (Patterson blog, 2014)"
    value: "up to £10 billion a year"
ledgerNote: "Both 2010 values are ONS's. This site's arithmetic: 4,370 / 5,600 = 0.78, close to 40 / 52 working weeks (0.77). ONS does not say the holiday explains the whole gap."
verdict:
  - key: "Fraud detected"
    value: "none documented. The article uses \"probably false\" 3 times and \"arbitrary\" 2 times, about its own inputs."
    long: true
  - key: "Rules broken"
    value: "none documented. ONS says \"There are no changes in this area between ESA95 and ESA10.\""
    long: true
  - key: "Usefulness of the headline figure"
    value: "low as a measure of activity, by the article's own labels. It gives 2 values for 2010: £5.6bn and £4,370m."
    long: true
verdictNote: "Nobody hid the inputs. ONS printed its assumptions, flagged the weak ones, and then refined the estimate in 2016. The 2 values for 2010 are both ONS's. The arithmetic that links them to the holiday is this site's, and ONS does not state it."
sources:
  - name: "Office for National Statistics (mirror)"
    text: "\"Changes to National Accounts: Inclusion of Illegal Drugs and Prostitution in the UK National Accounts\", Joshua Abramsky and Steve Drew, 29 May 2014. The ONS original URL no longer resolves; this is a mirror on the UN Statistical Institute for Asia and the Pacific training site, which carries the ONS header, authors and date. Supports: the EU budget rationale; ESA95 section 1.13 and the footnote that there are no changes between ESA95 and ESA10; the \"partly based\" wording; the 2004 London counts and the national scaling; the 20, 25 and 30 clients per week; the £55 price and its Punternet footnote; the drug and cannabis assumptions, with \"probably false\" and \"arbitrary\" as printed; the \"weak\" and \"controversial\" labels."
    url: "https://unsiap.or.jp/sites/default/files/pdf/e-learning_el_material_4_eco_4_1_eco_stat_1508_gdp_kor_reference_materialillegal_activities_in_the_uk_national_accounts.pdf"
    urlLabel: "unsiap.or.jp, mirror of the ONS 2014 article (PDF)"
  - name: "Peter Patterson, ONS Deputy Chief Economic Adviser"
    text: "\"Sex, Drugs and GDP\", Civil Service Quarterly blog, 15 Oct 2014. Supports: spending on these illegal activities \"contributes up to £10 billion a year to the level of GDP\"; treatment \"legally mandated through the European System of Accounts 2010\"; \"Comparability between nations dictates that all countries include it in their GDP figures.\""
    url: "https://quarterly.blog.gov.uk/2014/10/15/sex-drugs-and-gdp/"
    urlLabel: "quarterly.blog.gov.uk, 15 Oct 2014"
  - name: "Office for National Statistics"
    text: "Freedom of information response, \"Illegal Production (N2)\". Supports: prostitution accounted for in COICOP 12.2 in HHFCE; the 2010 value of £5.6bn (current prices)."
    url: "https://www.ons.gov.uk/aboutus/transparencyandgovernance/freedomofinformationfoi/illegalproductionn2"
    urlLabel: "ons.gov.uk, FOI response N2"
  - name: "Office for National Statistics"
    text: "\"Revisions to gross domestic product in Blue Book 2016\". Supports: the holiday factor applied to prostitution in household final consumption expenditure; \"Statistics Netherlands have estimated the total holidays to be 12 weeks per year\"."
    url: "https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts/articles/nationalaccountsarticles/revisionstogrossdomesticproductinbluebook2016"
    urlLabel: "ons.gov.uk, Blue Book 2016 revisions"
  - name: "Office for National Statistics"
    text: "Time series MNC8, \"12.2 Prostitution CP NSA £m\" (household final consumption expenditure on prostitution, current prices, £m), dataset BB, last release 31 October 2025. Supports: the 1985 to 2024 values as published, including 4,370 for 2010, 5,993 for 2019 and 4,130 for 2020. The chart plots these published values, which rest on the 2014 method."
    url: "https://www.ons.gov.uk/economy/nationalaccounts/satelliteaccounts/timeseries/mnc8/bb"
    urlLabel: "ons.gov.uk, MNC8 series page"
disclosure: "This entry was drafted with AI (Claude did the research sweeps and first draft). The editorial voice, the opinions, and any surviving errors are mine. Every figure was checked against the linked primary source before publishing. The 2014 ONS article is cited via a mirror at the UN Statistical Institute for Asia and the Pacific, because the ONS original URL no longer resolves. Patterson's statements are reported from his blog post. Abramsky and Drew are named only as the article's authors. The 0.78 and 0.77 figures and the 40 / 52 comparison are this site's arithmetic, not ONS's."
---

## The incident

The UK's national accounts count illegal drugs and prostitution as production. In its 2014 article on the change, ONS gives the EU budget as the reason: gross national income "is used in the calculation of a Member State's contribution to the EU budget". The rule is older. The European System of National Accounts 1995 states that "illegal transactions to which all units involved consent are included within the production boundary". ONS notes that "There are no changes in this area between ESA95 and ESA10."

The inputs are assumptions. The article says "This applies especially to the estimates of prostitution activity." Eaves, a charity, called advertised numbers and estimated about 7,000 off-street prostitutes in London. The Metropolitan Police counted "115 prostitutes on the street at any one time in London". Adding these and scaling up by UK population "gives c. 58,000 prostitutes in the whole country."

There is no time series, so the article varies the 2004 estimate by the male population. It calls that "a weak assumption". It also assumes: "There is no employment in prostitution; all prostitutes and pimps are self-employed. This is a controversial assumption." Clients per week follow "a Netherlands assumption with some research support", at 20, 25 and 30. The price is £55 in 2004, from Punternet, and its footnote links to Wikipedia.

The article assumes "the purity-adjusted amount of drugs consumed by the average user remains constant over time. This assumption is probably false, but we have no data to challenge it." Half of UK cannabis is assumed to be imported: "This is an arbitrary assumption." The article calls its government-spending assumption "reasonable because government units are very unlikely to spend money on illegal drugs."

## Who lied

Nobody. ONS printed its assumptions, labelled the weak ones, and said the estimates are "partly based" on them. The numbers came later, in a blog post by Peter Patterson, ONS Deputy Chief Economic Adviser. His post says that spending on these illegal activities "contributes up to £10 billion a year to the level of GDP", and that "Comparability between nations dictates that all countries include it in their GDP figures."

## The bit continues

The Blue Book 2016 revisions say "allowance was made to reduce the estimates made for prostitution in household final consumption expenditure by a factor to reflect the holiday taken by prostitutes." The holiday figure is Dutch: "Statistics Netherlands have estimated the total holidays to be 12 weeks per year".

ONS's freedom of information reply gives prostitution in 2010 as £5.6bn (current prices). The current series, MNC8, gives £4,370m for 2010. This site's arithmetic: 4,370 divided by 5,600 is 0.78, close to 40 working weeks out of 52, which is 0.77. ONS does not say the holiday explains the gap.

The series is still published. It begins in 1985 at 1,078, and ONS's first estimate came in 2014. The chart plots modelled values, not observations. It fell to 4,130 in 2020, from 5,993 in 2019. No source read for this exhibit explains the fall.
