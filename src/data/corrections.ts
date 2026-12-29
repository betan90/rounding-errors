// Plain data module, not a content collection. Deliberately outside
// src/content/exhibits/ so it structurally cannot surface via
// getCollection('exhibits') on the homepage feed, country pages, or
// tag pages. Rendered only by src/pages/corrections.astro.

// Each entry names exactly 1 of: an exhibit or a note (its 3-digit number),
// or another page of the site (its path, such as '/methodology/').
export interface Correction {
  exhibit?: string;
  note?: string;
  page?: string;
  dateCorrected: Date;
  whatItSaid: string;
  whatWasWrong: string;
  howItGotHere: string;
  whatItSaysNow: string;
  caughtBy: string;
}

export const corrections: Correction[] = [
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "'the agents can't read PDFs on this machine', in the entry for pdftotext. The entry for the PDF server and the history row 'PDFs through an MCP server' said that Read, Claude Code's tool for opening files, can't render a PDF here. Lesson 013 quoted the same line from the researcher's instructions.",
    whatWasWrong:
      "Read opens a short PDF whole. The auditor opened one of 2 pages on 2026-12-28. It is asking for a page range that fails here, and the tool's own description puts the limit without a range at 10 pages. What it can't do is open an address on the web, which is where the researcher's PDFs are.",
    howItGotHere:
      "The lines rest on the error for a page range, which names a program this machine doesn't have. Whether a short PDF opened when they were written was not recorded.",
    whatItSaysNow:
      'The page says that Read opens files on disk and not addresses, and that here an agent can open a PDF on disk of 10 pages or fewer. Lesson 013 quotes the new instructions.',
    caughtBy: 'The auditor, in the audit of 2026-12-28 (finding 13).',
  },
  {
    exhibit: '003',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid: "The title: '31 provinces, each doing slightly better than the whole'.",
    whatWasWrong:
      "Not each. The national economy grew 6.9% in 2015, and 5 of the 31 provinces reported less: Liaoning 3.0%, Shanxi 3.1%, Heilongjiang 5.7%, Jilin 6.3% and Hebei 6.8%. What exceeded the whole was the sum of the 31.",
    howItGotHere:
      "The title is as old as the exhibit, 2026-07-12. The fact-check of 2026-08-01 has no row for it, so DeepSeek, which gets its claims from that report, never saw it.",
    whatItSaysNow: "'31 provinces, adding up to more than the whole'.",
    caughtBy:
      "The main session, on 2026-12-28, reading the provinces' growth rates in the statistics bureau's 2016 yearbook.",
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "'From exhibit 031 on, the deploy refuses an exhibit from either route until it has had a fact-check made after its last fix.' The pipeline's Check step, the entry for scripts/check-house-rules.mjs and the history row 'A last check the deploy asks for' said the same.",
    whatWasWrong:
      "The deploy can't tell when the check was made. The script tests that a last report exists, names the exhibit, and leaves no claim open without a reason. It never compares the report with the text. Exhibits 038 and 042 went live on 2026-12-27 with 1 line each changed after the last run and marked as checked. Both lines were checked on 2026-12-29 and held up.",
    howItGotHere: 'The lines were written on 2026-12-23, with the script. They describe the rule the human agreed to, and the script enforces part of it.',
    whatItSaysNow:
      "The page says that the deploy refuses an exhibit without a last report that leaves no claim open and unexplained, and that it can't tell whether the report came after the last fix.",
    caughtBy: 'The auditor, in the audit of 2026-12-28 (finding 6).',
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Of Claude Code's transcripts: '2 scripts copy parts of them into the repo', then what log-models.mjs and archive-drafts.mjs copy, then 'Nothing else is copied out.'",
    whatWasWrong:
      "More is. scripts/stamp-checked-at.mjs copies the time each fact-check report was written. The steps and token counts published for exhibits 035 and 037 were taken from the transcripts too, by scripts that are not in the repo.",
    howItGotHere:
      'The line was written on 2026-11-05 and was not updated when the third script arrived on 2026-12-03, or when the 2 exhibits were made on 2026-12-23 and 2026-12-24.',
    whatItSaysNow: 'The entry names all 3 scripts and what each copies, and says what was taken for 035 and 037.',
    caughtBy: 'The auditor, in the audit of 2026-12-28 (finding 12).',
  },
  {
    exhibit: '011',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The status line: 'the 15.4% has stood since 2010; so has the conviction of the man who published it'. The body ended with the conviction of August 2017 and the Supreme Court's decision of June 2018, which made it irreversible. The closing note said the office's president 'came out of that with a conviction for not circulating the figures to a board first', and that 'Every other exhibit here ends with an institution declining to say what went wrong.' It called the 15.4% 'the one nobody has had to revise', and the body ended with 'Eurostat has never withdrawn them'. The body gave 'conspired among themselves, and with international agencies (i.e. Eurostat and the IMF), to artificially inflate the public deficit figures' as the felony charge. The source list had 'the 2016 defamation conviction and 1-year suspended sentence'.",
    whatWasWrong:
      "The conviction did not stand. Greece's Supreme Court annulled it on 11 August 2026, 54 days before the exhibit went live, because the court of 2017 had 'wrongly interpreted and applied' the law. In March 2023 the European Court of Human Rights had ruled that the Supreme Court had not given Andreas Georgiou a fair hearing. The 15.4% did not stand either. Eurostat's releases of April and October 2012 have 15.6% for 2009, and its database has 15.4% again today. The quoted words are the source's account of public accusations by former board members and politicians. The charge was falsifying the deficit. The same source says that the Supreme Court annulled the defamation conviction in December 2017. The line on every other exhibit was wrong too: in exhibit 003 a governor says what went wrong.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-10-04. Its only source on the courts was a chronology that stops in November 2019. The fact-check and DeepSeek compared the conviction with that page, and passed it. Neither was asked whether anything had happened since, and the status line was not on the list of claims they checked. Both passed the line on the charge too (claim 23). DeepSeek did object to 'Eurostat has never withdrawn it' (claim 26), 3 times from 2026-10-04, because no source says so. The other half of that sentence was fixed on the first day.",
    whatItSaysNow:
      "The status line says that the conviction was annulled in August 2026. The body and the closing note have the Supreme Court's decision, and the body has the European Court's. Both have sources of their own, and the chronology is marked as ending in 2019. The status line and the body give the 15.4% as Eurostat's figure today, and the closing note has the 15.6% of 2012. The accusation and the charge are apart, and the defamation conviction comes with its annulment. The line on every other exhibit is gone.",
    caughtBy:
      "The main session, on 2026-12-28, searching for later rulings after finding that exhibit 002 had left one out. The fact-checker, on 2026-12-29, for the 15.6%, the charge and the defamation conviction.",
  },
  {
    exhibit: '017',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Of the 2 figures for 2010, £5.6 billion and £4,370m: 'ONS does not attribute the difference.' The disclosure called the comparison with 40 weeks of 52 'this site's arithmetic, not ONS's'. The MNC8 figures were from the release of 31 October 2025, which the exhibit called the last.",
    whatWasWrong:
      "ONS does attribute it. Its article of 30 June 2016 on Blue Book 2016 says the assumed weeks worked per year were cut from 52 to 40, 'a reduction of 23.0% to current price levels in all periods'. Its old files show the drop: £5,580m for 2010 in the release of 30 October 2015, £4,336m in the next, of 29 July 2016. And on 30 October 2026, 7 days after the exhibit went live, ONS released the series again. That release goes to 2025 and changes 19 of the 40 years the chart plotted.",
    howItGotHere:
      "The brief said ONS 'does not state that this is the whole difference'. The first draft made that 'does not attribute the difference'. The fact-checker marked the line supported in all 4 rounds, because no ONS page it had fetched linked the 2 figures. DeepSeek marked it not supported twice before the exhibit went live, because the passages it was shown did not say so. It disputed it again 20 minutes after, with the full texts, citing Blue Book 2016 (claim 13, reports/017-illegal-gdp/second-opinion.fulltext.json). The line stayed. The MNC8 figures were right on the day. After that the only routine check on a source is that its link still opens.",
    whatItSaysNow:
      "The body and the note under the table give ONS's reason, 52 weeks cut to 40, and the body gives ONS's 23.0% and the 2 old files. The chart and the figures are those of the release of 30 October 2026: 2010 at £4,371m, 2019 at £5,929m, 2020 at £4,064m and 2025 at £6,546m. The comparison the exhibit called its own arithmetic is gone.",
    caughtBy:
      'The main session, which saw the newer release on 2026-12-24 while trying out a check on whether the sources of published exhibits have moved, and the fact-checker, which found the article of 30 June 2016 on 2026-12-28 while checking the update.',
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The auditor checks 'each exhibit against its own sources and the corrections log'. 21 of the 40 exhibit pages, under 'How this exhibit was made', said it too: 'Every 4 sessions an auditor agent rechecks the whole site against its own sources and reports what no longer holds'.",
    whatWasWrong:
      "The auditor is not asked to read the sources again. It checks that each exhibit agrees with what its own source list says, and that every source link still opens. A source that has changed since passes both.",
    howItGotHere:
      "The first line is as old as the page, 2026-10-10. The second came on 2026-12-11. Exhibit 017 shows the difference: ONS released its series again on 2026-10-30, and the next 4 audits did not mention it.",
    whatItSaysNow:
      "The auditor checks 'each exhibit against what its own source list says and the corrections log'. The exhibit pages that have the line now say: 'an auditor agent checks that the whole site still agrees with itself and that every source link still opens'.",
    caughtBy: 'The fact-checker, checking the correction to exhibit 017 on 2026-12-28.',
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Of DeepSeek, in the entry for scripts/second-opinion.mjs and in the history row 'A second opinion that reads the source': 'through exhibit 017 it never caught an error the fact-checker missed.' The history row went on: 'Rerun on 407 claims, it found 1'.",
    whatWasWrong:
      "It had caught 2. On 2026-08-11 it marked not supported a line of exhibit 008, that the researchers who questioned Indonesia's figure had said nobody lied. On 2026-10-23 it did the same with a line of exhibit 017, that ONS does not explain a drop in its own figure. The fact-checker had passed both, and both were wrong. In the rerun it did not fully support 98 of the 407 claims, and 21 of those were corrected in December 2026. The fact-checker had passed 6 of the 21.",
    howItGotHere:
      "The lines were written on 2026-10-23, in commits 59f09ad and d596c66, 80 minutes after DeepSeek's first objection to 017. Nothing on file shows that the 98 had been gone through.",
    whatItSaysNow:
      "The entry: 'DeepSeek got only the passage the fact-checker chose until 23 October 2026, and even so it marked down 2 wrong lines the fact-checker had passed, in exhibits 008 and 017.' The history row: 'Rerun on 407 claims, 331 of them with source texts, it did not fully support 98. 1 find was fixed that day', and '21 more were corrected in December 2026'.",
    caughtBy: 'The main session, on 2026-12-28, counting what had become of every claim DeepSeek had not supported.',
  },
  {
    note: '001',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Of the 27 disagreements between the fact-checker and DeepSeek on exhibits 001 to 007: '1 disagreement wasn't noise.' That 1 was a line of exhibit 003 that DeepSeek had passed. Of DeepSeek: 'On the one substantive judgment call it made, it was wrong'.",
    whatWasWrong:
      "12 more of the 27 are lines corrected in December 2026, in exhibits 002, 003, 004, 006 and 007. DeepSeek had marked 9 of the 12 not supported, and 1 of those was a judgment call it got right. Of exhibit 004 it wrote: 'The passage states 2,516 cases in 1948, not 2,498 as claimed.' The state's own report has 2,516.",
    howItGotHere:
      'The note was written on 2026-08-03 from the 2 sets of verdicts. It asked why the readers differed, not whether the lines were right. The fact-checker had marked all 12 supported in part.',
    whatItSaysNow:
      "The text of 2026-08-03 stands, with a section at its foot, 'Added on 29 December 2026', that says it was wrong about the noise and gives the 12 and the 9.",
    caughtBy: 'The main session, on 2026-12-28, counting what had become of every claim DeepSeek had not supported.',
  },
  {
    note: '006',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid: "Of the 3 pitched headline figures that changed before publication: '1 was the museum's own $5 million rounding.'",
    whatWasWrong:
      "$5 million is half of that change. The pitch gave Bangladesh's exports as $33.67 billion, the bank's figure is $33.675 billion, and the title says $33.68 billion. From pitch to title that is $10 million.",
    howItGotHere:
      'The note took the figure from exhibit 030, whose closing note had the same mistake. 030 was corrected on 2026-12-23. The note was corrected that day for another line, and this one stayed.',
    whatItSaysNow:
      "'1 was the museum's own rounding, $5 million too low in the pitch and $5 million too high in the title.' The disclosure says so too.",
    caughtBy: 'The main session, going back over what the 2026-12-23 fixes had left on 2026-12-28.',
  },
  {
    exhibit: '001',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "On whose assets moved to Ireland, €300 billion of them, 'most of it Apple's IP': 'the Apple attribution is independently documented in Apple's own 2018 restructuring disclosures.'",
    whatWasWrong:
      "That source had no title and no link. Claude looked for it on 2026-12-28 and found no such document. Of the other sources on the page, Euronews says the wave came from multinationals, 'particularly Apple', and gives no share. Ireland's statistics office may not name the company.",
    howItGotHere:
      "The first fact-check, on 2026-08-01, marked the line not supported, because it listed no source. The fix of 2026-08-03 added this one. DeepSeek marked the line not supported on 2026-10-23, with the full texts, and nothing changed.",
    whatItSaysNow:
      "Apple's part is given as 'an estimated $240 billion (€217.4 billion)', by the analysis of an economist at University College Cork, Seamus Coffey. The source is the Irish Times of 13 September 2024.",
    caughtBy:
      "The fact-checker, on 2026-08-01. The main session acted on it on 2026-12-28, going back over every claim DeepSeek had not supported.",
  },
  {
    exhibit: '002',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "'Provincial statistical offices, which Buenos Aires didn't control, quietly published their own, higher inflation numbers.' And of the IMF's managing director, when the censure was lifted: she 'called Argentina's CPI and GDP data, for the first time since 2011, consistent with its obligations as a member'. The change of government 'installed a new INDEC leadership and let the IMF run technical missions'. 'Research estimated the discrepancy saved the government about US$6.8 billion.' The disclosure: 'Every figure was checked against the linked primary source before publishing.'",
    whatWasWrong:
      "The first line had no source. The second had the wrong speaker: the finding on the CPI and GDP data was the Executive Board's, in the same press release, 16/497. The managing director, Christine Lagarde, spoke of extraordinary efforts 'to strengthen the national statistics agency', which the page gave as 'to rebuild the agency'. The new leadership had no source, and the source for the IMF shows 1 mission. The US$6.8 billion is the estimate of 1 research firm in Buenos Aires, as the page's own source said. And the exhibit went live on 2026-07-11, before its archived check of 2026-08-01.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-07-11. The first fact-check, on 2026-08-01, marked the first not supported. It marked the second supported in part, because the IMF's site had refused its reader, and the US$6.8 billion in part, because the page did not say whose estimate it was. DeepSeek marked the first not supported that day and again on 2026-10-23. The fixes of 2026-08-03 went to 4 other exhibits, and there is no record of a decision on these lines.",
    whatItSaysNow:
      "12 provinces had price offices of their own, which averaged 27.5% for the 12 months to January 2011, against INDEC's 10.3%. The source is MercoPress, 22 March 2011. Lagarde is quoted, and the finding is the Board's. The IMF's mission has a source, the new leadership is gone, and the US$6.8 billion has the firm's name. The disclosure dates the check to after publishing.",
    caughtBy:
      "The fact-checker, on 2026-08-01, and DeepSeek. The main session acted on it on 2026-12-28, going back over every claim DeepSeek had not supported. The audit of 2026-12-28 raised the US$6.8 billion, which DeepSeek had supported, and the disclosure (findings 1 and 8).",
  },
  {
    exhibit: '002',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The status: 'resolved (censure lifted 2016)'. Under 'Who lied': 'The IMF's answer is the only one that matters for this exhibit, because it's the only one delivered through a formal process rather than an opinion.' The closing note: 'a single number that a private citizen went to prison-length trial over'. Of a judge's charge in 2013: 'A domestic reckoning arrived before the international one did.' And, as fact: 'Her boss, Commerce Secretary Guillermo Moreno, wanted the numbers reported to his own criteria; she wouldn't, so he found an economist who would.'",
    whatWasWrong:
      "A criminal court had answered as well. On 7 August 2024 it convicted Moreno and Beatriz Paglieri, who had replaced Bevacqua, over the price index of 2006 and 2007. An appeals court upheld it in 2025, and in July 2026 ordered a new ruling on whether the case had run out of time. The people on trial were officials. The IMF's censure, of February 2013, came before the judge's charge, of September 2013. And the account of Bevacqua's replacement is the charges'. The prosecution said that Moreno had no direct authority over the statistics office.",
    howItGotHere:
      "The lines are from the exhibit's first version, 2026-07-11. The Buenos Aires Times report, which has the sentence in its headline, was added as a source on 2026-07-25 for Bevacqua's replacement, and the page did not mention the verdict. The fact-checker and DeepSeek ask whether a source says what the page says. Neither is asked what a source says that the page leaves out.",
    whatItSaysNow:
      "The status says that a criminal case is still open. 'Who lied' has the conviction, the appeal and the order of July 2026, and the verdict has them in short. The replacement of Bevacqua is given as the charges have it. The charge of 2013 has its month, and is no longer said to have come first. The closing note has 2 officials convicted.",
    caughtBy:
      "The main session, on 2026-12-28, reading the exhibit's sources again.",
  },
  {
    exhibit: '003',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Of Li Keqiang: 'the province's GDP figures were essentially \"man-made\"'. Of the statistics bureau, NBS, in 2019: it 'took the job in-house'. Of the gap: 'It worked, by the metric the site can actually check: the provincial-sum-versus-national-total gap that used to run in the trillions has since narrowed close to zero.' Of 1 county's revenue for 2013: a national audit 'corrected it to 1.1 billion'. The 15 fraud cases, with 'more than 10 people' punished in each, were credited to China Daily, 25 April 2017. The disclosure: 'Every figure was checked against the linked primary source before publishing.'",
    whatWasWrong:
      "The third line had no source. The first had none for the cable or the ambassador, and SinoInsider, already in the list, has the remark as being about China's GDP figures. NBS works out each province's figure together with the provincial bureau. The site had not checked the gap: the note where the chart would be said that no clean series had been verified. The county's figure is under 1.1 billion, from a local economist. And the China Daily article could not be found. The 15 cases are right, and are the bureau's own. Its words for the people are 10 or more in each, not more than 10. And the exhibit went live on 2026-07-12, before its archived check of 2026-08-01.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-07-12. The first fact-check, on 2026-08-01, marked 4 of these 5 lines supported in part, for want of a source it could open. DeepSeek marked the same 4 not supported that day and on 2026-10-23. Both marked the fifth, 'took the job in-house', supported, on a news report of 2017 about what the bureau planned. The fixes of 2026-08-03 took the lines marked not supported, and left these.",
    whatItSaysNow:
      "The cable is cited and quoted as it reads. The province's figures are worked out jointly, and the bureau's 2021 yearbook says the provinces add up to slightly less than the whole. The county's figures come from the Central News Agency, relaying the People's Daily. The 15 cases come from the bureau's own page of its head's words on 12 March 2017. The disclosure dates the check to after publishing.",
    caughtBy:
      "The fact-checker, on 2026-08-01, and DeepSeek, for 4 of the 5 lines. The main session acted on them on 2026-12-28, going back over every claim DeepSeek had not supported, and added the fifth, 'took the job in-house', which neither had questioned. The disclosure is finding 8 of the audit of 2026-12-28.",
  },
  {
    exhibit: '003',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The table: national GDP of 67.7 trillion yuan in 2015, 72.5 trillion for the 31 provinces, and a gap of '4.8 trillion yuan, or about 1 entire Jiangsu province'. Of Liaoning's false figures: 'The consequences were real and are documented by China's own Communist Party disciplinary process: the province's former party secretary, who held the post while the fabrication occurred, was removed from every public position and expelled from the party.' The verdict: 'punished by China's own party disciplinary body', and the accounts inconsistent 'for at least a decade'. The closing note: '31 local governments independently deciding, in the same direction, that reality could wait until the promotion came through'.",
    whatWasWrong:
      "Jiangsu's GDP in 2015 was 7.0 trillion yuan, so the gap was not 1 Jiangsu. The 67.7 and the 72.5 are the totals the press had in early 2016. The statistics bureau's 2016 yearbook has 68.6 for the country and 72.3 for the provinces: a gap of 3.7, which is about 1 Henan. The expulsion was not for the data. The party's notice, of 10 August 2016, gives responsibility for vote-buying in the province's elections, eating and drinking at public expense, and money taken for favours, and says nothing about figures. The decade had no source. Neither did what 31 governments had decided.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-07-12. The table came from 1 secondary source, SinoInsider, which makes the Jiangsu comparison itself, and was never set beside the bureau's own tables. The expulsion came from Caixin's report on the false data, which says that 'The case also directly led' to it. That case is the vote-buying one. The fact-checker and DeepSeek passed both lines (claims 3 and 8).",
    whatItSaysNow:
      "The table has the yearbook's 68.6, 72.3 and 3.7 trillion, and Henan. The bureau's first figure, 67.7, is in the note. The body says that the province's party secretary until 2015 had been expelled 5 months before the admission, what the party's notice gives as reasons, and that it does not mention the data. The verdict has the governor's admission, and the 5 years the yearbook covers. The closing note counts the provinces and leaves out what they decided.",
    caughtBy:
      "The main session, on 2026-12-28, reading the exhibit's sources again and then the statistics bureau's yearbook.",
  },
  {
    exhibit: '004',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "'Through the summer of 1949, residents were urged over radio and in print to give up sweets before polio season arrived. Sugar consumption in the state reportedly fell by around 90%. And polio cases fell by roughly the same amount, from 2,498 to 229.' The ledger called the 90% 'Sandler's self-report', and its note said 'The sugar figure has exactly 1 source: Sandler himself.' Both case counts were 'as attributed to the NC State Health Department'. The body also said that a severe epidemic year 'is followed by a mild one almost regardless of what anyone does'.",
    whatWasWrong:
      "Sandler's book, this exhibit's own source, says twice that 'There was no diet campaign during 1949', and gives no percentage for sugar. The 1949 radio warning, the 90%, the 2,498 and the 229 are all in a later account of the story, which is now linked. The State Board of Health's report for 1948 to 1950 has 2,516 cases in 1948. The line on mild years had no source. The source list also dated Sandler's rabbit paper to 1940. It is from 1941.",
    howItGotHere:
      "The exhibit was drafted from later accounts, before the fact-checker existed. The fact-check of 2026-08-01 found that no source gave an exact 90%, then called the figure correctly labelled. DeepSeek marked it not supported the same day, and the line stayed. The correction of 2026-11-14 took a case count from the book's section on 1949 and missed the line on the campaign in the same section.",
    whatItSaysNow:
      "The campaign is in August 1948. The ledger and the chart use the state's 2,516 for 1948 and the federal 214 for 1949 that the book quotes, and the drop is still 91%. The 90% is labelled as a later telling, and the closing section sets it beside what the book says. A federal review of 1953, on where the epidemics of 1949 were, replaces the line on mild years.",
    caughtBy:
      "The fact-checker and DeepSeek, both on 2026-08-01. The main session acted on it on 2026-12-28, going back over every claim DeepSeek had not supported.",
  },
  {
    exhibit: '005',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Of the TV series Beyond Scared Straight: 'It ran for years. The program's television arm has now outlived its evidence base by more than a decade'. The status: 'the evidence closed in 2013; the franchise did not'. The verdict, of the claimed 80 to 90%: 'it built a 38-state policy before anyone was allowed to check it.' The disclosure: 'Every figure was checked against the linked primary source before publishing.'",
    whatWasWrong:
      "The series ended. A report of 5 June 2015 has its ninth season, starting on 25 June, as the last. That is 2 years after the 2013 review, not more than 10. No source says that anyone was kept from checking the figure, and the 38 counts states and foreign countries together. And the exhibit went live on 2026-07-17, before its archived check of 2026-08-01.",
    howItGotHere:
      "The lines are as old as the exhibit. Its only source on the series was a review of the first episode, from January 2011. None of these lines was on the list of claims that the fact-checker and DeepSeek checked.",
    whatItSaysNow:
      "The series ran for 9 seasons, and the last began in 2015, 2 years after the 2013 review and 33 after Finckenauer's book. The verdict says the figure was good enough for some 38 states and foreign countries to copy the program. The disclosure dates the check to after publishing.",
    caughtBy:
      "The main session, on 2026-12-28, looking in every exhibit for lines that had gone out of date. The disclosure is finding 8 of the audit of 2026-12-28.",
  },
  {
    exhibit: '006',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "'From 2007 it went looking for a new curriculum and ultimately replaced its original lecture-a-cop format with an externally developed, evidence-based program. The brand survived by swapping out everything inside the brand.' The disclosure: 'Every figure was checked against the linked primary source before publishing.'",
    whatWasWrong:
      "Police officers still teach the new program. CrimeSolutions, the Justice Department's ratings site, reviewed 3 studies of it and rated the evidence inconclusive in all 3, so 'evidence-based' said too much. And 2007 was not the start: GAO, already among the sources, has the University of Akron revising the lessons for older pupils in 2002. The launch out of the Los Angeles Police Department had no source; the year, 1983, was already in the GAO report. The exhibit went live on 2026-07-25, and its archived check is dated 2026-08-01.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-07-25. The first fact-check, on 2026-08-01, marked the line on the new curriculum supported in part, because its 1 source, a law review note, reached it as garbled text, and the launch in 1983 in part, because it found no listed source for it. DeepSeek marked the line on the new curriculum not supported that day and on 2026-10-23. There is no record of a decision on it.",
    whatItSaysNow:
      "The 2002 revision, the search of 2007, the choice of keepin' it REAL in 2009, who built it, who teaches it, and the 3 ratings. The law review note is linked and was read. CrimeSolutions is a new source, and has 1983 too. The disclosure says the exhibit makes no claim that the new program works, gives the note's view that lost funding seemed to prompt the change more than the research did, and dates the check to after publishing.",
    caughtBy:
      "The fact-checker, on 2026-08-01, and DeepSeek. The main session acted on it on 2026-12-28, going back over every claim DeepSeek had not supported. The disclosure is finding 8 of the audit of 2026-12-28.",
  },
  {
    exhibit: '007',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The status: 'now enforced daily by several hundred million wrists'. The table: 'The daily goal on your tracker', 10,000 steps, with 'The most repeated number in personal fitness' in the note under it. The chart: 'The other is on your watch.' The body: the figure spread 'onto every fitness tracker sold, none of which cite a source', and '10,000 ships as the default goal on the major fitness trackers'. In 1965 it was picked, among other reasons, 'because it fit the device's dial'. The pedometer 'sold extremely well', and 'A 1965 Japanese sales figure' is now enforced.",
    whatWasWrong:
      "None of these had a source. Google's help page gives 10,000 steps as the default goal on a Fitbit, and this site has checked no other tracker. No source listed has the several hundred million, the most repeated, the dial or the sales. And 10,000 was part of a product's name, not a count of its sales.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-08-01. That day the fact-checker marked the table's row supported in part and DeepSeek marked it not supported, as it did again on 2026-10-23. There is no record of a decision on it. The other lines were not on the list of claims they checked.",
    whatItSaysNow:
      "The status, the table, the chart and the closing section name Fitbit, with Google's help page as the source. The reasons for 10,000 are the ones a Harvard epidemiologist gives in Popular Science: it sounds good, it is easy to remember, and its character looks a little like a person walking. The rest is gone.",
    caughtBy:
      "DeepSeek, the table's row, on 2026-08-01. The main session acted on it on 2026-12-28 and found the rest then.",
  },
  {
    exhibit: '008',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Under 'Who lied': 'Nobody, and the researchers who raised it went out of their way to say so.' The closing note: '5 organisations measuring the same trees, each correct'. The chart: '5 ways of measuring the same forests.' The table: 'Range across all available datasets'. Of Global Forest Watch: it 'includes plantations, and excludes young secondary forest'.",
    whatWasWrong:
      "The researchers did not say so. The article the exhibit cites opens with them calling out the government's 90% and 'pointing to cherry-picked data and a skewed baseline'. 1 co-author said 2015 was 'not necessarily incorrect' as a baseline, and also that it gives the largest possible decline. No source counts 5: they say several data sets. And the line on Global Forest Watch joined 2 of its measures. Tree cover loss includes plantations. The primary forest figures leave out plantations and young secondary forest.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-08-12. That day the fact-checker marked the first 4 supported, reaching 5 by counting the researchers, and the line on Global Forest Watch supported in part, as 'a real but minor accuracy slip'. DeepSeek marked the first not supported about 2 hours before the exhibit went live, and the first and the count of 5 on 2026-10-23, with the full texts. There is no record of a decision on any of them.",
    whatItSaysNow:
      "'Nobody' stands as this museum's answer. The page gives what the co-author said on both sides: no official baseline year, the largest possible decline, a choice that was likely strategic, and not necessarily incorrect. The counts say 'several', and the range is across the datasets the researchers compared, in the table and in the chart. Global Forest Watch's 2 measures are apart.",
    caughtBy:
      "DeepSeek, the first line on 2026-08-11 by UTC and the count of 5 on 2026-10-23. The main session acted on both on 2026-12-28, going back over every claim DeepSeek had not supported, and found the table's label then. The line on Global Forest Watch: both reviewers, in part, in their first checks, and the audit of 2026-12-28 (finding 3).",
  },
  {
    exhibit: '009',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "Under $285.6bn and $509.9bn: 'The increase was 89.2%. It happened in a single announcement, on a Friday'. The chart had '+89.2%' between the same 2 dollar figures. The body: 'On 4 April 2014, Nigeria's Statistician General announced' it. Of the second rebasing: 'Nominal GDP for 2024 rose 34.4%, from about $188bn to about $243bn.' And: 'The 2019 base year was chosen, per the NBS, because it was the last stable year before the pandemic.' And: 'Nigeria remains Africa's fourth largest economy, behind South Africa, Egypt and Algeria'. The disclosure: 'Every figure was checked against the linked primary source before publishing.'",
    whatWasWrong:
      "Both percentages are rises in naira: N42.4 trillion to N80.2 trillion for 2013, and N277.5 trillion to N372.8 trillion for 2024. The dollar figures they were printed with rose 79% and 29%. The bureau's statement is dated 6 April 2014, a Sunday. And the bureau's reason for 2019, as its document gives it, is 'the relative stability of the domestic economy'. It does not give the pandemic as one. Fourth is Nigeria's rank on the figures for 2024. The IMF's figures of October 2026 have it third for 2025 and 2026, ahead of Algeria. And the archived check could not open the African Development Bank, Africa Check or Daily Trust.",
    howItGotHere:
      "The lines are as old as the exhibit, 2026-08-12. The African Development Bank's release prints the 89.2% beside the 2 dollar totals and dates the announcement to Friday 4 April, and the exhibit followed it. The chart's code has said since that day that the 89.2% was worked out in naira and does not match the 2 bars. The page did not say it. Both reviewers were shown the 34.4% with its dollar figures, and neither objected to the sum: the fact-checker marked the line supported in part and DeepSeek not supported, both because Africa Check's page turns scripts away. The rank is Africa Check's too, from August 2025, a year before the exhibit.",
    whatItSaysNow:
      "The table's note and the chart say that the 89.2% is in naira, and give the 79% in dollars and the 2 exchange rates. The body says 89%, in naira. The 34.4% is in naira too, with 29% for the dollars. The date is 6 April, a Sunday. The bureau's reason is quoted. The rank has its year, with the IMF's after it. The bureau's statement of 2014, its highlights of 2025 and the IMF's figures are new sources. The disclosure says what was checked when.",
    caughtBy:
      "A second Claude agent, for the 34.4%, on 2026-12-28, sorting a sample of DeepSeek's objections again. The main session found the rest the same day, at the bureau's own documents. The fact-checker, on 2026-12-29, for the rank and the disclosure.",
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The title: '9 exhibits, 127 figures, 2 of them wrong'. The ledger: 'Wrong on the facts', 2. The closing note: 'Its arithmetic held: 2 errors in 127 claims, both of them dates', and 'this museum's own scoreboard records fraud twice: Argentina's IMF censure and Liaoning's party disciplinary ruling.' The body: '2 of the 43 were wrong on the facts', and the 16 claims whose source could not be retrieved 'were confirmed by search corroboration instead of a quoted passage.'",
    whatWasWrong:
      "2 is the number the fact-checker called wrong in August 2026. It is not the number that were wrong. Of the claims it had marked partially supported, at least 7 turned out to be wrong when the sources were read on 2026-12-28. Exhibit 004 credited the state with a 1948 polio count that is not the one in the state's own report, and Sandler with a sugar figure that is not in Sandler's book. Exhibit 003 gave a local economist's account of a county's audited revenue as fact, and gave Li Keqiang's remark on GDP figures as a remark on 1 province's. Exhibit 002 gave a finding of the IMF's Board to its managing director. Exhibit 009 printed 2 rises in naira beside figures in dollars. Of the claims it had marked fully supported, at least 5 were wrong, in exhibits 003, 008 and 009. 1 of them is behind the line on fraud: Liaoning's party secretary was expelled for vote-buying and bribes, not for the data. And of the 16, search confirmed 13. The fact-check of this exhibit on 2026-11-05 had said that at least 2 were not confirmed.",
    howItGotHere:
      "The exhibit counted the verdicts in the archived reports and took 'partially supported' to mean right but badly sourced. The sources were not read again to see.",
    whatItSaysNow:
      "The title says '2 called wrong'. The 2 are the fact-checker's, on the first pass, and the closing note says that going back to the sources found more. 13 of the 16 are described as confirmed by search and 3 as not. All of the first 9 exhibits have entries on this page, not 5. The line on fraud names the court's conviction and the governor's admission.",
    caughtBy: 'The main session, on 2026-12-28, going back over every claim DeepSeek had not supported.',
  },
  {
    exhibit: '020',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The title: '9 exhibits, 340 claim checks, 4 of them wrong'. The ledger: 'Wrong on the facts, all in drafts', 4. The verdict: 'all 4 claims wrong on the facts were fixed before their exhibits went live.'",
    whatWasWrong:
      "4 is the number the fact-checker called wrong on its first pass. It is not the number that were wrong. At least 4 claims marked supported on that pass were wrong or out of date, and went live: in exhibit 011 the conspiracy with Eurostat and the IMF as part of the charge, and a conviction that had been annulled (claims 23 and 25), and in exhibit 017 the line that ONS does not attribute the difference, which was in 2 places (claims 11 and 15 of the first round).",
    howItGotHere:
      "The exhibit counted the verdicts in the archived reports, as exhibit 010 had. The sources were not read again to see. Exhibit 010's title had the same fault, and is corrected on the same day.",
    whatItSaysNow:
      "'4 called wrong', in the title, and the same in the ledger, the verdict and the body. The closing note says that going back to the sources found at least 4 more.",
    caughtBy: 'The fact-checker, on 2026-12-29, checking the corrections on this page.',
  },
  {
    page: '/',
    dateCorrected: new Date('2026-12-29'),
    whatItSaid:
      "The About sidebar, on every page, of DeepSeek: 'Since October it reads the full text of each cited source, not the fact-checker's chosen passage; a source too long to send whole goes as the parts that best match the claim. It has to quote what it relied on, and a script checks that the quote is really in the source.' And on /methodology/: 'The sources are fetched in full, and DeepSeek checks every claim against them'. And on 33 exhibit pages, under 'How this exhibit was made': 'A script downloads the full text of each source, then asks DeepSeek to check the same claims'.",
    whatWasWrong:
      "Not every source could be fetched. For 221 of the 931 claims in the latest reviews of the exhibits made on the laptop, 001 to 023, 035 and 037, DeepSeek had only the fact-checker's passage, and was asked for no quote. That includes every claim of exhibits 004, 010 and 020. And the reviews have stopped: the account is out of credit, and author is too cheap to top it up.",
    howItGotHere:
      "The line on /methodology/ came with the full-text reviews, in commit 59f09ad on 2026-10-23, the sidebar's in c4310ec on 2026-11-05, and the exhibit pages' in 93a4705 on 2026-12-11. All 3 described the usual case. The script's own entry on /methodology/ has said since 2026-10-23 that a claim whose source could not be fetched falls back to the passage.",
    whatItSaysNow:
      "The sidebar: 'From October it read the full text of each cited source that could be fetched', and 'For a claim whose source could not be fetched, it had only the fact-checker's chosen passage.' The step and the history row on /methodology/ say the same, and so do the exhibit pages. The sidebar and the step also say that the reviews stopped on 24 December, and why.",
    caughtBy: 'The fact-checker, on 2026-12-29, checking the new line on DeepSeek.',
  },
  {
    exhibit: '035',
    dateCorrected: new Date('2026-12-24'),
    whatItSaid: "The closing note: 'For 1 July 2026 both institutions round to 8 billion.'",
    whatWasWrong:
      'Neither institution does that. This site rounded their totals, 8,300,678,396 and 8,196,895,859. To 1 decimal they are 8.3 and 8.2 billion.',
    howItGotHere:
      "The line was in the first version, 74faf9e, published on 2026-12-23. The fact-checker marked it supported in all 7 of its rounds, and noted each time that 'both figures' would be more exact.",
    whatItSaysNow: "'For 1 July 2026 both totals round to 8 billion.' No figure changed.",
    caughtBy:
      "The main session, reading DeepSeek's dissents on exhibit 035 on 2026-12-24 (claim 15, reports/035-world-population/second-opinion.json). DeepSeek wrote that neither institution rounds to 8 billion, which is right, and that both round to 8.3, which is not.",
  },
  {
    exhibit: '024',
    dateCorrected: new Date('2026-12-24'),
    whatItSaid:
      "The ledger: 'Bangladesh Bank, exports for all of 2022-23, June 2024 report / July 2024 report', with '$52.332 billion / $43.364 billion'. The body: 'The July report gives $43.364 billion for the same year.'",
    whatWasWrong:
      'The July report prints 2 totals for that year: $43.364 billion in the balance of payments and $46.495 billion in its table of exports by category. The ledger and the body gave the first and did not say which table it came from. The second was only in the source list.',
    howItGotHere: 'Both lines were in the first version, dc4a3ef, published from Claude Duet on 2026-12-13.',
    whatItSaysNow:
      "'Bangladesh Bank, exports in the balance of payments for all of 2022-23, June 2024 report / July 2024 report', and 'In the balance of payments, exports for all of 2022-23 are $52.332 billion in the June report and $43.364 billion in the July report.' No figure changed.",
    caughtBy:
      "The main session, reading DeepSeek's dissents on exhibit 024 on 2026-12-24 (claim 12, reports/024-bangladesh-exports/second-opinion.json).",
  },
  {
    exhibit: '025',
    dateCorrected: new Date('2026-12-24'),
    whatItSaid:
      "'In theory the 2 numbers match, give or take freight and an exchange rate.' And: 'The Census Bureau estimated that in 2012 US exporters saved 574,644 hours of filing, worth $10.3 million.'",
    whatWasWrong:
      "The General Accounting Office's report, a source of this exhibit, says such comparisons can also mislead because of differences of concept and definition. The bureau's post says only 'It is estimated' and cites Labor Department data. It published the estimate and does not say who made it.",
    howItGotHere: 'Both lines were in the first version, da148c4, on 2026-12-13.',
    whatItSaysNow:
      "'In theory the 2 numbers match, give or take freight, an exchange rate and differences of definition.' And: 'By an estimate the Census Bureau published, US exporters saved 574,644 hours of filing in 2012, worth $10.3 million.' No figure changed.",
    caughtBy:
      "DeepSeek's review of 2026-12-24 (claims 22 and 34, reports/025-us-canada-trade/second-opinion.json). The main session acted on the second and passed over the first. The fact-checker, reading the main session's notes that day, sent it back (claim 10, reports/audits/2026-12-24-deepseek.fact-check.round1.json).",
  },
  {
    exhibit: '028',
    dateCorrected: new Date('2026-12-24'),
    whatItSaid:
      "Of Península Ibérica en cifras: 'a pocketbook the 2 national statistics offices publish together in 3 languages, marked \"National data\"'. After that, 'the same pocketbook' and 'the joint pocketbook'.",
    whatWasWrong:
      "Nothing read for the exhibit calls it a pocketbook. The offices call it a publication. 'National data' is the source line under its table, not a mark on the publication.",
    howItGotHere: 'All of it was in the first version, d788904, on 2026-12-18.',
    whatItSaysNow:
      "'It appears, with \"National data\" as its source, in Península Ibérica en cifras, which the 2 national statistics offices publish together in 3 languages.' After that, 'the same publication' and 'the joint publication'. No figure changed.",
    caughtBy:
      "The main session, reading DeepSeek's dissents on exhibit 028 on 2026-12-24 (claim 25, reports/028-spain-portugal-border/second-opinion.json), for the pocketbook, and the fact-checker that day, for the rest of the same dissent (claim 16, reports/audits/2026-12-24-deepseek.fact-check.round1.json).",
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-24'),
    whatItSaid:
      "The 'How this exhibit was made' sections, whose text is kept in the same file as the methodology page's, on the second opinion: 'Where DeepSeek and the fact-checker disagree, a person reads both.' The methodology page, on its Decide step: 'A human reads the disagreements and decides what changes.' On compare-reviews.mjs: 'A human reads only where the 2 reviewers disagree.'",
    whatWasWrong:
      "For exhibit 023 it was Claude, by the entries of 2026-12-10 on the corrections page, and for the 9 exhibits DeepSeek read on 2026-12-24 it was Claude again. A person approves what gets published.",
    howItGotHere:
      'The first line came with the plain-words version of those sections, commit 93a4705 on 2026-12-11, the day after the entries that say otherwise. The other 2 are as old as the methodology page, commit c2751cf on 2026-10-10.',
    whatItSaysNow:
      "'Where DeepSeek and the fact-checker disagree, Claude looks again, going back to the source where one can settle it. A person approves what changes.' The Decide step: 'Claude looks again at each disagreement, going back to the source where one can settle it, and a human approves what changes.' On compare-reviews.mjs: 'The claims where the 2 reviewers disagree need a second look.'",
    caughtBy:
      "The main session, reading DeepSeek's dissents on 9 exhibits on 2026-12-24, for the first line, and the fact-checker that day, for the other 2.",
  },
  {
    page: '/',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "The About sidebar, on every page: 'Exhibits get made in Claude Code, by a small set of agents with 1 job each'; 'Since August, every fact-checker verdict also goes to DeepSeek'; 'The deploy starts only when I say \"commit and push\", and a hook refuses a push to main from anything but the committer agent'; 'each exhibit ends with the agents, hooks and scripts that made it'. The homepage: 'built by 1 person with Claude Code'.",
    whatWasWrong:
      'Since 2026-12-13 exhibits have also come from Claude Duet, where Claude researches, drafts and builds them in the cloud without those agents or hooks: 7 by 2026-12-22, 024 to 030. 024 and 025 went live with no fact-check, 026 before its own, and none of the 7 with a DeepSeek review. They were published on a yes in the Claude Duet chat, with no committer run.',
    howItGotHere:
      "The lines described the only route there was until 2026-12-11, when the first commits from off the laptop reached main. The first exhibit from Claude Duet went live on 2026-12-13. The commits that brought in Claude Duet marked its exhibits and added a row to /methodology's history. None of them touched the sidebar or the homepage.",
    whatItSaysNow:
      "The sidebar puts the agents, the DeepSeek review and the push hook on the laptop, and a new paragraph gives the other route and those counts. 'The deploy starts only on my word. On the laptop that is \"commit and push\", and a hook there refuses a push to main from anything but the committer agent. In Claude Duet it is a yes in the chat.' The homepage: 'built by 1 person with Claude'. Note 001, which says every exhibit gets checked twice, and lesson 003, which says the rule check has run on every content file Claude has written, each carry a dated line.",
    caughtBy: 'The repo-wide consistency audit of 2026-12-22 (finding 1, reports/audits/2026-12-22.md).',
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "The pipeline section named no exception, and the push guard's entry did not say where it runs. The last row of the history stopped at exhibits 024 and 025, 'the only exhibits whose first commit was not authored by the human'. The 'How this exhibit was made' sections, partly written from the same data: on 024 to 030, 'Runs from before the log began were deleted with their transcripts' and, of the house-rules hook, 'its runs on this one are not recorded'; on 011 and 026, nothing to say that the fact-check ran after the exhibit went live.",
    whatWasWrong:
      "Exhibits made in Claude Duet do not go through that pipeline, and the guard, a hook in Claude Code on the laptop, stopped none of the 17 commits that reached main from elsewhere between 2026-12-11 and 2026-12-21. The first commits of 026 to 030 are Claude's too. The log's first run is from 2026-10-04, 2 months before 024, so no run of theirs was deleted, and they were not written in Claude Code, where the hook runs. 011 and 026 were both checked on the day they went live, after they were live, and the section compared dates only.",
    howItGotHere:
      'The history row was true when it was written, in cee895e on 2026-12-14, with 2 such exhibits. The sections come from 1 component for every exhibit. Commit 91aa9cd, the same day, taught it about Claude Duet in its summary and its first line, and not in the rest.',
    whatItSaysNow:
      "A paragraph above the pipeline says it is the route in Claude Code, on the laptop, and what the first 7 exhibits from Claude Duet went live without. The guard's entry: 'It covers Claude Code on the laptop, not Claude Duet.' The history row runs to 030. The sections of 024 to 030 no longer carry the 2 lines, and those of 011 and 026 say the check ran after the exhibit was already live.",
    caughtBy: 'The repo-wide consistency audit of 2026-12-22 (findings 1, 9, 10 and 14, reports/audits/2026-12-22.md).',
  },
  {
    page: '/stack/',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "3 rows. The model log: 'What the SubagentStop hook writes'. The drafting archive: 'What the other SubagentStop hook writes' and '1 folder per exhibit from 012 on'. The transcripts: 'the 2 hooks above copy out what the site cites'.",
    whatWasWrong:
      'There have been 3 SubagentStop hooks since 4c3fc68 on 2026-12-03, when stamp-checked-at.mjs arrived, and it reads the transcripts too. Exhibits 024 to 030, made in Claude Duet, have no drafting folder.',
    howItGotHere:
      'The rows were written in 75d32a6 on 2026-11-14, when there were 2. 4c3fc68 updated the Hooks row at the top of the page and not these.',
    whatItSaysNow:
      "Each row names its hook by script: log-models.mjs, archive-drafts.mjs and stamp-checked-at.mjs. The drafting archive has '1 folder per exhibit made in Claude Code from 012 on'.",
    caughtBy: 'The repo-wide consistency audit of 2026-12-22 (finding 15, reports/audits/2026-12-22.md).',
  },
  {
    exhibit: '024',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "Of the Export Promotion Bureau and the central bank: 'Both start from customs records', and in the closing note 'Both offices started from customs records.' Of the bank: 'The bank's June 2024 report put exports for the same 10 months at $33.675 billion, down 5.43%.' Of the revision: 'The rest of the balance of payments moved with it', the IMF 'says it also lowered trade credit in the financial account', and 'by the IMF's account the difference was between what was shipped and what was paid for.' Of the bureau: 'under the commerce ministry', and in the disclosure 'The bureau's own website no longer serves its releases from 2024'. The sources credited the June and July reports to the bank's Statistics Department and put the July balance of payments in table 18. The disclosure said the DeepSeek second opinion did not run, and did not mention the fact-checker.",
    whatWasWrong:
      "The exhibit's sources say customs data only of the bank's figures. The 5.43% is the fall in another total in the same report, $36.64 billion, in its table of exports by category from the National Board of Revenue. The $33.675 billion fell 6.8%, from $36.139 billion, and the exhibit did not say that the report held both. 2 accounts moved, not the rest of the balance of payments. The IMF puts the bank's revision, not the gap between the offices, down to discrepancies between the bureau's shipment data and the actual export receipts, and says trade credit outflows were what came down with it. No listed source names the bureau's ministry. The bureau's website does serve its 2024 releases: the one for the same 10 months, on a page last updated on 25 November 2024, gives $36.61 billion, down 5.38%, and names the revenue board as its data source. The reports are the Monetary Policy Department's, the July table is number 17, and no fact-check had run on the exhibit.",
    howItGotHere:
      "The June report's summary gives the 5.43% with no total beside it, and the exhibit set it against the balance of payments. The bureau's server sends an incomplete certificate chain, so this site's Node.js scripts refuse it while Chrome opens it (reports/024-bangladesh-exports/epb-certificate.txt); whether that is why the releases were called gone is not recorded. All of it was in the first version, dc4a3ef, published from Claude Duet on 2026-12-13 with neither check.",
    whatItSaysNow:
      "'Bangladesh Bank, the central bank, compiles the balance of payments, and takes its exports from customs data.' 'The bank's June 2024 report put exports for the same 10 months at $33.675 billion in the balance of payments, down 6.8% on a year earlier.' A new paragraph gives the second total, its 5.43%, and the gap measured against it, $10.8 billion. 'The current and financial accounts moved too.' The IMF 'says it came with a downward revision of trade credit outflows', and the closing note opens 'Over 10 months, 2 offices of 1 government were $13.8 billion apart. The IMF put the central bank's revision down to discrepancies between the bureau's shipment data and the actual export receipts.' The ministry is gone. The bureau's own release is in the ledger, the sources and a new last paragraph, which begins 'The bureau has changed its number too.' The opening, 'Bangladesh publishes its exports twice', is now '2 offices publish Bangladesh's exports', since the exhibit gives 4 totals. The department, the table number and the disclosure are fixed. The last section adds that an IMF staff report completed on 2026-01-06, after talks that ended on 2025-11-13, said the handover was under way. The headline gap is still $13.8 billion, 29%, between the bureau's figure as the bank's May report reprinted it and the balance of payments.",
    caughtBy:
      "The repo-wide consistency audit of 2026-12-22 (findings 4, 6 and 25, reports/audits/2026-12-22.md), which read the bank's June and July 2024 reports; the exhibit's first fact-check, on 2026-12-23 (claims 16, 26, 34, 38 and 45, reports/024-bangladesh-exports/fact-check-output.round1.json); and the main session, which opened the bureau's site in Chrome that day.",
  },
  {
    exhibit: '025',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "The title: '$11.5 billion going north, 1 in 5 dollars with no paperwork'. The body: 'Every shipment that crosses a border is counted twice', 'Each US export shipment was meant to come with a document', and 'In a Memorandum of Understanding signed in Montreal on 29 July 1987, the 2 governments fixed the discrepancy by agreeing to stop having it.' The usefulness verdict: 'low before 1990, when US exports to Canada were understated by up to a fifth'. The closing note: 'The record of them leaving the United States mostly did not exist.' The ledger note and the chart note gave the 4 gaps to 'the Census Bureau's 1991 paper', and the chart note put its points '16 years apart'. The sources gave a sentence as the title of the Bureau's 1997 report. The disclosure: 'Neither side's published total for 1986 could be found at a primary source'.",
    whatWasWrong:
      "The $11.5 billion is the gap between 2 counts of the goods going north, not the goods, and the 1 in 5 is a share of all US exports to Canada, not of the gap. Low-value shipments needed no document, 1 export dollar in 5 was recorded only by Canada, and the other 4 had their US record. The GAO says the memorandum was agreed at a meeting in Montreal, not that it was signed there. The 1986 gap was over a fifth, and from 1987 the Bureau's totals carried an estimate for the missing documents. The exhibit left out the undercount's high in its own sources: unrecorded exports to Canada of $16 billion in 1989, about 20% of the recorded ones, by the National Research Council's account as the GAO gives it. The paper is signed by a Bureau official, Bruce C. Walter, and does not say it speaks for the Bureau. Its 4 years run from 1970 to 1986, so only the first and the last are 16 years apart. The 1997 report is called 'Understatement of Export Merchandise Trade Data'. The Bureau's website prints a US total for 1986.",
    howItGotHere:
      "All of it was in the first version, da148c4, on 2026-12-13, except the Montreal line and the missing $16 billion, which came that day in 81c2f17, the commit that added the GAO's report as a source. The exhibit was published from Claude Duet with no fact-check, and had none until 2026-12-23.",
    whatItSaysNow:
      "The title: '$11.5 billion apart, with the papers missing on 1 export dollar in 5'. The body: 'Every shipment that crosses a border is meant to be counted twice', 'US export shipments above a low-value cutoff were meant to come with a document', and 'In a Memorandum of Understanding, at a meeting in Montreal on 29 July 1987, the 2 governments agreed to stop having the discrepancy.' The usefulness verdict: 'low by 1986, when US exports to Canada were understated by about a fifth. From 1987 the totals carried an estimate for the missing documents.' The closing note: 'For most of them the US government never received the export document.' The $16 billion is in the ledger, the sources and the body. The paper is Walter's, the report has its title, and the disclosure says only that the 1991 paper prints neither side's total. The 4 gaps did not change.",
    caughtBy:
      "The repo-wide consistency audit of 2026-12-22 (finding 13, reports/audits/2026-12-22.md), for the usefulness verdict and the Montreal line, and the exhibit's first fact-check, on 2026-12-23 (claims 1, 10, 12, 15, 17, 19, 22, 27, 36 and 39, reports/025-us-canada-trade/fact-check-output.round1.json), for those and the rest.",
  },
  {
    exhibit: '026',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "The usefulness verdict: 'For investigations opened, the SESNSP's 24,348.' The opening: 'Mexico has 2 official murder counts.' The body: INEGI 'counts homicides among the deaths registered each year'; 'neither says which 5,140 people appear in one count and not the other'; and 'INEGI's count, the one INEGI said it would cross-check with the Health Secretariat, rose by 1,499 between August and November.' The closing note, of the word preliminary: the SESNSP's edition of 20 September 2026 'still carried it'. The disclosure: 'The SESNSP reissues the report each month'.",
    whatWasWrong:
      "24,348 is the number of presumed victims in the investigation files, not the number of investigations opened. The ledger, the sources and the body had it right. No source says there are only 2 counts. INEGI presumes its homicides too, and leaving the word out made 1 count look established and the other not. 5,140 is the difference between 2 totals, not a group of people: some of the dead may be only in INEGI's count and others only in the SESNSP's. Nothing says the cross-check added the 1,499. On 20 September INEGI's own figure was preliminary as well. No listed source says how often the SESNSP's report comes out.",
    howItGotHere:
      "The verdict, the 5,140 people and INEGI's homicides were in the first version, 105d72d, on 2026-12-15. The opening, 'still carried it', the cross-check line and the monthly reissue came with that day's fixes, bf3624c and 7ae379b, after its only fact-check. None of that check's 29 claims covered the verdict.",
    whatItSaysNow:
      "'For presumed victims in the prosecutors' investigation files, the SESNSP's 24,348.' 'Mexico has at least 2 official murder counts.' INEGI 'counts presumed homicides'. 'Neither publication mentions the other, and neither says who is in one count and not the other.' 'INEGI's count rose by 1,499 between August and November. Its November release does not say why.' The closing note: 'The SESNSP's edition of 20 September 2026 marks its figures preliminary. INEGI's count was marked preliminary too until 10 November 2026.' The monthly reissue is gone, the disclosure lists the 24,348, the gaps and the 1,499 as arithmetic too, and a ledger label and 3 source entries are exact. No figure changed.",
    caughtBy:
      'The repo-wide consistency audit of 2026-12-22 (finding 5, reports/audits/2026-12-22.md), for the verdict, and the fact-checker on 2026-12-23 (claims 7, 17, 19, 20, 29, 30, 34, 35, 37 and 38, reports/026-mexico-homicides/fact-check-output.round2.json), for the rest.',
  },
  {
    exhibit: '027',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "Of the cause: 'The explanation was the same both times', 'In 2022 Destatis said the gap probably came from foreign residents who left again without deregistering', and in the closing note 'both times they pointed to people who left without telling the registration office'. The title: '1.5 million fewer residents in 2011, 1.4 million fewer in 2022'. The body: 'About 1.5 million people, 1.8% of the country, existed only on paper', growth 'just not by as many as the register thought', and 'Moving in puts you on the register. Moving out takes you off only if you mention it.'",
    whatWasWrong:
      "The offices gave that cause for the foreign-citizen part of the gap only: nearly 1.1 million of the 1.5 million, and nearly 1.0 million of the 1.4 million. Both times they called it probable, in October 2014 as 1 cause among others and in June 2024 with people who may have left. The sources do not explain the rest. The title read as Germany losing residents, when the census had come in below a running total. The 1.8% is a share of that total, not of the country, and the gap is what was left after corrections in both directions. The running total is a calculation and the residents' register is another count. No listed source says a person leaves the register only by reporting it.",
    howItGotHere:
      "All of it was in the first version, 1b914bb, on 2026-12-18. The fact-check made before publication marked the lines on the cause supported (claims 17 and 24, reports/027-germany-census/fact-check-output.round1.json). The 2014 report's own 'probably' comes out of its PDF as scrambled letters.",
    whatItSaysNow:
      "'Both times the offices gave a probable cause for the foreign-citizen part of the gap', dated October 2014 and June 2024, each with its hedge. The closing note: 'both times they named people who left without telling the registration office as a probable cause of the foreign-citizen part of that.' The title: '1.5 million fewer residents than assumed in 2011, 1.4 million fewer in 2022'. The body: 'On balance, about 1.5 million people, 1.8% of the running total, existed only on paper', 'just not by as many as the running total said', and 'Leave without mentioning it and the running total keeps counting you.' The verdict, the chart note, a ledger value and 3 source entries are fixed. No count changed.",
    caughtBy:
      "The fact-checker on 2026-12-23 (claims 10, 12, 15, 16, 18, 22, 24, 25, 27, 28, 29, 32, 34 and 35, reports/027-germany-census/fact-check-output.round2.json). The repo-wide consistency audit of 2026-12-22 had already noted 'the register thought' (reports/audits/2026-12-22.md, under 'Seen, and not counted as findings').",
  },
  {
    exhibit: '028',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "Of Lewis Fry Richardson: 'For Portugal's land frontier his D came to 1.14, which Benoit Mandelbrot later read as a dimension', with a ledger row for 'Richardson's D'. The last section: 'Spain has published 3 lengths for the border'. The verdict: '4 official lengths for 1 border, 87 km apart'. The body: the 1926 convention 'left the lands of Olivenza unmarked, because Portugal does not recognise Spanish sovereignty there'; the ministry's file gives 1,234 km 'and names no source'; Portugal's figure is 85 km 'more than Spain's newest figure'; 'the old yearbooks' gave 2,013 km; and of the 20%, the book 'gives no source'. The chart note: 'the ledger already gives all of them'. The ledger put the 2,013 km in the '2001 to 2008 yearbooks'. The disclosure: 'The percentages are arithmetic on the published figures.'",
    whatWasWrong:
      "Richardson's figure was the slope of a line, -0.14. The 1.14 is what Mandelbrot made of it in 1967. The ministry's own file said 1,215 km in all 10 editions read from April 2015 to February 2025. Spain's yearbook gave 987 km in 1912, 1930 and 1950, and 1,075 km in 1960 and 1965. So there are at least 7 official lengths, 332 km apart. The 1858 yearbook gives another, 798 km, 6 years before the treaty that drew the line. The study gives the reason Olivenza has no markers as its being left out of the agreements, and mentions the sovereignty without calling it the cause. The ministry's section ends with a source line, though none sits beside the length. November 2026 is the date of the file, not of a measurement. The 1988 yearbook's total was 1,945 km, and the 2,013 km was read in 4 yearbooks, not in every one from 2001 to 2008. Of the book, 1 chapter was read, not its references. The 20% is the book's own, not arithmetic.",
    howItGotHere:
      "All of it was in the first version, d788904, on 2026-12-18. The first round of fact-checking that day passed the 1.14 as Richardson's. The second called it 'Richardson's D', and the exhibit took the phrase. The page it was read on gives both men's work.",
    whatItSaysNow:
      "'For Portugal's land frontier his slope came to -0.14. In 1967 Benoit Mandelbrot read such slopes as a dimension, which makes Portugal's 1.14.' 'At least 7 official lengths for 1 border, 332 km apart.' 'Since the treaty, the Spanish editions linked here give 6 lengths', the ledger and the body have the 987, the 1,075 and the 1,215 km, and a new last paragraph gives the 798 km and why it is not counted. Olivenza was left 'out, and so unmarked. Portugal does not recognise Spanish sovereignty there.' 'None of the 12 gives a source beside it', the 85 km is 'more than the ministry gives now', the 2,013 km is the 2008 yearbook's, and the book 'names no textbook'. The yearbooks 'from 2009 to 2020 leave the table out', where the body said that later yearbooks dropped it. The closing note adds that neither agreement covers Olivenza. The ledger is 'by source', no longer 'by who measured it'. A new line says that none of the official lengths is published with the scale it was measured at. The yearbooks for 1858, 1950, 1965, 2001, 2004 and 2005, 2 archived editions of the ministry's file and 2 archived pages from Yale are linked. The disclosure says the 20% is the book's. The gap between the 2 current figures is still 85 km, 6.9%.",
    caughtBy:
      "The repo-wide consistency audit of 2026-12-22 (findings 8 and 11, reports/audits/2026-12-22.md), for the 2,013 km's yearbooks and for the 1.14, whose source would not open; the main session, which read that source in an archived copy the next day; and the fact-checker on 2026-12-23 (claims 11, 13, 20, 23 to 25, 28, 29, 32, 36 and 38, reports/028-spain-portugal-border/fact-check-output.round3.json), for the rest. Its next run (round4.json) found a search engine's copy of the ministry's file with 1,215 km, and the main session read the editions in the Internet Archive. The run after that (round5.json) found the 987 km and the 1,075 km in the statistics office's scans of its old yearbooks, and the slip in the disclosure.",
  },
  {
    exhibit: '029',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "The closing note: 'The FAO, in a statement reported by Nature, agreed with the paper's basic conclusions.' The body: 'It had \"technical reservations\" about the trends, agreed with the paper's basic conclusions, and said better statistics would need additional funding, international collaboration and country commitment.' The status: '2 counts of the same catch'. The ledger's 2 rates: 'average decline a year after 1996', and in the closing note 'falling about 3 times as fast since'. The body gave both rates with no end year. Rules broken: 'none. Discards are excluded from the FAO data by definition.' The body: 'published a different count' and 'Add it all back and the 1996 peak becomes 130 million tonnes'. The disclosure: 'The FAO has revised its series since 2016' and 'The percentages and the 44 million tonnes are arithmetic on the published figures.'",
    whatWasWrong:
      "What the FAO called the basic conclusions were that catch statistics can and should be improved, and that this needs funding, collaboration and commitment. The closing note stopped before that. Coming straight after 130 million tonnes 'falling about 3 times as fast since', it read as the FAO agreeing with the trend it had reservations about. The FAO's figure is landings. The other is reported catch plus estimates of what was not reported, and the paper attaches high uncertainty to many of the reconstructions, so these are not 2 counts of the same catch. The paper's data end in 2010, so its 2 rates, slopes fitted to 1996 to 2010, say nothing of the years since. Some of the catch added back was caught illegally. The 50% and the 53% are the paper's own, not arithmetic. No listed source shows the FAO revising its series.",
    howItGotHere:
      "All of it was in the first version, d788904, on 2026-12-18. The exhibit's own source entry said what the FAO agreed with. So did the passage quoted in the fact-check of the same day, which marked the 2 lines on it supported (claim 21).",
    whatItSaysNow:
      "The closing note: 'The FAO, in a statement reported by Nature, had reservations about the trends and agreed that catch statistics should be improved.' The body: 'It had \"technical reservations\" about the trends. The basic conclusions it agreed with were that catch statistics can and should be improved, and that this needs additional funding, international collaboration and country commitment.' The status: 'reported landings and an estimate of the full catch'. The 2 rates: 'fitted decline a year, 1996 to 2010', 'falling about 3 times as fast from then to 2010'. The body ends both in 2010. Rules broken: 'none in the count: discards are excluded from the FAO data by definition. Some of the catch added back was illegal.' The body: 'published a different figure', and 'Add estimates of all 4 kinds back and the 1996 peak becomes 130 million tonnes, 44 million more than reported. The paper attaches high uncertainty to many of the reconstructions.' The disclosure says which percentages are the paper's, and the line on the FAO's revisions is gone. No figure changed.",
    caughtBy:
      'The repo-wide consistency audit of 2026-12-22 (finding 21, reports/audits/2026-12-22.md), for the FAO, and the fact-checker on 2026-12-23 (claims 2, 7, 8, 14, 18, 28, 29, 34, 35, 42 and 43, reports/029-global-fish-catch/fact-check-output.round2.json), for the rest.',
  },
  {
    exhibit: '030',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "Rules broken: 'none. Each exhibit's page shows its sources, and each figure that changed is explained there.' The closing note: 'Bangladesh by $5 million in its title'. The source entry for 028: '1,292 km (2001 to 2008)'. The opening: 'each with a headline gap', and whether each 'went live with the number it was pitched with'. Of 028: 'by a newer Spanish figure', and 'The published exhibit uses the Spanish foreign ministry's November 2026 country file, which says 1,234 km.'",
    whatWasWrong:
      "CLAUDE.md says every exhibit gets a fact-check pass and a DeepSeek second opinion. 024 and 025 went live with no fact-check, 026 before its own, and none of the 6 with a second opinion. Exhibit 020 had already counted a late fact-check, on 011, as a broken rule. 024's page explains neither the pitched $33.67 billion nor the $33.68 billion in its title, and those 2 are $10 million apart: $5 million is how far each is from the bank's $33.675 billion. 028 read the 1,292 km in 4 yearbooks, not in every one from 2001 to 2008. On gaps, 2 of the 6 changed and not 3: Bangladesh's stayed at $13.8 billion, and what moved was the museum's rounding of the central bank's $33.675 billion. The 1,234 km is another office's length, not a later one from the office behind the pitch's 1,292 km.",
    howItGotHere:
      "The draft's verdict went on 'Every change was made before publication'. The fact-check of 2026-12-18 marked that partly supported (claim 11), because 026 was changed after it went live. The sentence was replaced, the 'none' stayed, and no later round checked it. The $5 million passed the same fact-check (claim 12), which set the title against the ledger and not against the pitch.",
    whatItSaysNow:
      "Rules broken: '2 of this museum's own rules on checks, that every exhibit gets a fact-check pass and a DeepSeek second opinion. 024 and 025 went live with no fact-check, 026 before its own, and none of the 6 with a second opinion.' The closing note: 'Bangladesh by $10 million between pitch and title'. The source entry: '1,292 km (2001, 2004, 2005 and 2008)', with the treaty dates credited to 028's body and not its ledger. The opening: 'each with its headline figures', and whether each 'went live with the figures it was pitched with'. Of 028: 'by the Spanish foreign ministry's figure', and 'The published exhibit uses another Spanish office's figure'. A new source entry names the house rule, the reports and the 2 deploy runs behind the verdict.",
    caughtBy:
      'The repo-wide consistency audit of 2026-12-22 (findings 3, 7 and 11, reports/audits/2026-12-22.md), and the fact-checker on 2026-12-23 (claims 15, 20, 24 and 31, reports/030-pitch-audit/fact-check-output.round2.json), for the opening and the lines on 028.',
  },
  {
    note: '006',
    dateCorrected: new Date('2026-12-23'),
    whatItSaid:
      "Of the Spain and Portugal border gap, pitched at 27 km and published at 85 km: 'because Spain's foreign ministry had a newer length than the national statistics yearbooks'.",
    whatWasWrong:
      "The ministry's 1,234 km has no source and no date of measurement beside it, so nothing shows that it is newer. It is another office's length.",
    howItGotHere:
      "The note was written from exhibits 028 and 030 as published, and they called it 'Spain's newest figure' and 'a newer Spanish figure'.",
    whatItSaysNow:
      "'because the published exhibit uses the Spanish foreign ministry's length, not the one in the statistics office's yearbooks.' The disclosure says so too. No number changed.",
    caughtBy:
      'The fact-checker on 2026-12-23, in the closing message of its last run on exhibit 028.',
  },
  {
    exhibit: '026',
    dateCorrected: new Date('2026-12-15'),
    whatItSaid:
      "As first published. The opening: 'Mexico counts its murders twice.' The status: 'both 2025 counts stand, and the prosecutors' is still marked preliminary'. The chart note: 'Each office publishes 1 total for 2025, so a chart would be 2 bars restating the ledger'. The body: 'counts the victims in investigation files that the 32 state prosecutors' offices opened and reported', 'The year it describes ended 9 months earlier', and INEGI's count as 'the one that went through a second check'. INEGI's November figure was labelled final.",
    whatWasWrong:
      "The opening could be read as each murder being counted twice. The only edition of the SESNSP's report that had been read was that of 20 September 2026, so 'still' was not shown. That report has a figure for each month of 2025. The SESNSP calls the victims presumed, and the 32 are 31 states and Mexico City. From 31 December 2025 to 20 September 2026 is 8 months and 20 days. INEGI said in August that the final figures would come in November, after a cross-check of homicides with the Health Secretariat. Its November release drops the word preliminary, but does not call its homicide figure final and says nothing of a cross-check on homicides.",
    howItGotHere:
      'The exhibit was published from Claude Duet, in 105d72d, before its fact-check, and went live at 09:34:02 UTC. The fixes, in bf3624c and 7ae379b, went live at 10:11:22 UTC, 37 minutes later, with no entry on this page and no notice on the exhibit. This entry was added on 2026-12-23.',
    whatItSaysNow:
      "The opening: 'Mexico has 2 official murder counts.' The status: 'the prosecutors' 2025 figures were marked preliminary in their 20 September 2026 edition'. The chart note: 'The comparison is between 2 annual totals for 1 year, and the ledger already gives both'. The body: 'counts the presumed victims in investigation files opened by the prosecutors' offices of the 31 states and Mexico City', 'The year it describes ended on 31 December 2025', and INEGI's count as 'the one INEGI said it would cross-check with the Health Secretariat'. The November figure is 'no longer marked preliminary'. The counts and the gap did not change. The opening and the cross-check line were changed again on 2026-12-23, as that day's entry says.",
    caughtBy:
      "The fact-checker's instructions, run in Claude Duet on 2026-12-15 (claims 3, 16 and 24 to 27, reports/026-mexico-homicides/fact-check-output.round1.json). The time on that report, 06:30 UTC, was typed by the session, not read from a clock. No claim covers the opening line; bf3624c's message lists it with the rest. The missing entry was caught by the repo-wide consistency audit of 2026-12-22 (finding 2, reports/audits/2026-12-22.md).",
  },
  {
    page: '/',
    dateCorrected: new Date('2026-12-10'),
    whatItSaid:
      "The About sidebar, on every page: 'Since October it reads the full text of each cited source, not the fact-checker's chosen passage'.",
    whatWasWrong:
      "scripts/second-opinion.mjs sent DeepSeek at most 300,000 characters of source text a claim and cut any longer source from the end, so for some claims it read only the start of a source. That happened in 4 exhibits' reviews: 6 of 29 claims for 011, 9 of 29 for 013, 27 of 53 for 015 and 35 of 54 for 023. In 023's the cut fell before the committee report's tables, and 29 of DeepSeek's 32 dissents were on claims it had no way to check.",
    howItGotHere:
      "The limit and the cut came in with the full-text reviews, in commit 59f09ad on 2026-10-23, and the script's own comment said a long source was 'cut to fit'. The About line was written on 2026-11-05, in commit c4310ec, and no review was checked for cut claims until 023's.",
    whatItSaysNow:
      "'Since October it reads the full text of each cited source, not the fact-checker's chosen passage; a source too long to send whole goes as the parts that best match the claim.' Since 2026-12-10 the script sends those parts, and each exhibit's 'How this exhibit was made' panel counts the claims that got only the start of a source in older reviews.",
    caughtBy: "The main session, reading DeepSeek's dissents on exhibit 023 on 2026-12-10.",
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-10'),
    whatItSaid:
      "The entry for scripts/second-opinion.mjs: 'Sends each claim, with the full text of its cited sources, to DeepSeek'. The entry for scripts/fetch-sources.mjs: 'The second opinion reads whole sources, not excerpts.'",
    whatWasWrong:
      "A source over the script's limit of 300,000 characters a claim was cut from the end, so DeepSeek read only its start: for claims in the reviews of exhibits 011, 013, 015 and 023. The entry for the About sidebar, above, gives the counts.",
    howItGotHere:
      "Both entries were written with the full-text reviews, in commit 59f09ad on 2026-10-23, and described the usual case. The cut was in the script's comment only.",
    whatItSaysNow:
      "The second-opinion entry: 'A source too long to send whole (the script sends at most 300,000 characters a claim) goes as the parts that best match the claim's own quoted phrases, figures and rarer words, and the review records which parts went.' The fetch-sources entry: 'The second opinion reads whole sources, not the fact-checker's excerpts.'",
    caughtBy: "The main session, reading DeepSeek's dissents on exhibit 023 on 2026-12-10.",
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-12-10'),
    whatItSaid: "The closing note: 'Its arithmetic held, 2 errors in 127 claims, none of them in an amount.'",
    whatWasWrong:
      "It was true of the 2 errors, both dates, and read as more: that every amount in exhibits 001 to 009 checked out. Exhibit 004's 1948 polio count never matched a second source exactly, and since 2026-11-14 004 has said its case counts are attributed to a department table this site has not seen.",
    howItGotHere:
      "010's fact-check of 2026-11-05 marked the tally partially supported, noting that it did not discuss 004's count. The line was kept while 3 of that check's points waited for a ruling; the other 2 were ruled on in the entry of 2026-11-15.",
    whatItSaysNow:
      "'Its arithmetic held: 2 errors in 127 claims, both of them dates. 004's polio case counts have since been marked unverified.'",
    caughtBy:
      "The fact-check of exhibit 010 on 2026-11-05 (claim 12, reports/010-self-audit/fact-check-output.json, on the tally's earlier wording), carried as not ruled on by the repo-wide consistency audits of 2026-11-14 (finding 14) and 2026-12-03 (finding 18). The human ruled on 2026-12-09: narrow it.",
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-12-07'),
    whatItSaid:
      "3 lines. The bit continues: 'Of exhibits 001 to 009, 4 have entries on the corrections page', naming 006, 003, 001 and 007. Who lied: 'A reader who followed every citation would have found nothing behind 8 claims, 6 of which happened to be correct.' The source entry for the git history: 'First commits: exhibits 001 to 003 on 2026-07-12'.",
    whatWasWrong:
      "Exhibit 004 has had 2 entries on this page since 2026-11-14, so the count is 5. The verdict has said 'at least 8' since 2026-11-05 and the closing note since 2026-11-14, after the fact-check of 2026-11-05 found 2 more true claims with no listed source behind them. Exhibits 001 and 002 were first committed on 2026-07-11, as HTML pages, in 14d97cc and 660046a, and went live that day; 2026-07-12 is when the site moved to Astro and their markdown files were added.",
    howItGotHere:
      "The count of 4 was right when written; the 004 entries came later, in 75d32a6, with no recount here. The sentence with the 8 was written in 23d7a6c, the fix of 2026-11-05 that changed the verdict to 'at least 8', so it was wrong when written, and the fix of 2026-11-14 changed only the closing note. The commit dates match the history of the markdown files, which starts at the migration, so 001 and 002 were 1 day late from the start.",
    whatItSaysNow:
      "'Of exhibits 001 to 009, 5 have entries on the corrections page', adding 'Exhibit 004 sourced a 1941 replication to Wikipedia alone, and labelled 2 case counts official records without having seen the records.' 'A reader who followed every citation would have found nothing behind at least 8 claims. Of the 8 above, 6 happened to be correct.' 'First commits: exhibits 001 and 002 on 2026-07-11, as HTML pages before the site moved to Astro, 003 on 2026-07-12'. The corrections source entry now also names 001's second entry and 004's 2. No conclusion changes: the archived checks for 001 to 006 are dated 2026-08-01 either way.",
    caughtBy: 'The repo-wide consistency audit of 2026-12-03 (findings 2, 3 and 4, reports/audits/2026-12-03.md).',
  },
  {
    page: '/corrections/',
    dateCorrected: new Date('2026-12-07'),
    whatItSaid:
      "The 2026-11-14 entry on exhibit 001: 'Exhibit 001 went live on 2026-07-12'. The 'How this exhibit was made' sections of exhibits 001 and 002: 'First committed in 639a858 on 2026-07-12'.",
    whatWasWrong:
      '001 was first committed in 14d97cc and 002 in 660046a, both on 2026-07-11 as HTML pages, and both went live that day through GitHub Pages runs 29149774934 and 29157149444. 639a858, on 2026-07-12, moved the site to Astro and added their markdown files.',
    howItGotHere:
      'Both dates match the history of the markdown files, which starts at the migration. The sections are built by src/lib/exhibitRecord.mjs, which looked only at that history.',
    whatItSaysNow:
      "The entry: 'Exhibit 001 went live on 2026-07-11'. The sections: 'First committed in 14d97cc on 2026-07-11, as index.html' and 'First committed in 660046a on 2026-07-11, as exhibit-002-argentina.html'. 001's archived check is dated 2026-08-01 either way.",
    caughtBy: 'The repo-wide consistency audit of 2026-12-03 (finding 4).',
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-12-07'),
    whatItSaid: "The entry for scripts/log-models.mjs: 'No agent file sets an effort, so effort follows the session'.",
    whatWasWrong:
      'Since commit c642c9c on 2026-11-15, the exhibit-researcher, the exhibit-drafter and the lesson-drafter have set effort: medium in their agent files. The same page said so elsewhere.',
    howItGotHere: 'The line was written on 2026-10-30, when it was true, and c642c9c did not update it.',
    whatItSaysNow:
      "'No agent file set an effort before commit c642c9c, so effort followed the session ... 3 agent files have set effort: medium since that commit; the rest still follow the session.'",
    caughtBy: 'The repo-wide consistency audit of 2026-12-03 (finding 5).',
  },
  {
    page: '/stack/',
    dateCorrected: new Date('2026-12-07'),
    whatItSaid: "The Models and effort row for .claude/agents: 'Each agent file names a model by alias on its model line. None names an effort level.'",
    whatWasWrong:
      '3 do. The exhibit-researcher, the exhibit-drafter and the lesson-drafter have set effort: medium since commit c642c9c on 2026-11-15.',
    howItGotHere: 'The row was written in 75d32a6 on 2026-11-14, the day before, and c642c9c did not update it.',
    whatItSaysNow:
      "'Each agent file names a model by alias on its model line. 3 of them, the exhibit-researcher, the exhibit-drafter and the lesson-drafter, set effort: medium; the rest name no effort level and follow the session.'",
    caughtBy: 'The repo-wide consistency audit of 2026-12-03 (finding 5).',
  },
  {
    exhibit: '011',
    dateCorrected: new Date('2026-12-03'),
    whatItSaid:
      "3 sentences said how long exhibit 011 was live before its fact-check. Its correction notice: 'This exhibit was corrected on 2026-10-04, hours after publishing'. Its disclosure: 'the fact-check pass ran hours after publishing'. The 2026-11-14 entry on this page under exhibit 001: 'Exhibit 011 was published without its fact-check pass, which ran hours later'.",
    whatWasWrong:
      'It was 11 minutes. Deploy run 37193592917 put 011 live at 09:54:00 UTC on 2026-10-04. The fact-check and its 3 fixes were committed in 59a0e0a at 10:04:36 UTC, and deploy run 37194198744 put them live at 10:05:26 UTC. The error overstated the delay. 011 still went live without its check.',
    howItGotHere:
      "The notice was written in 59a0e0a, the commit that made the fix, so it was wrong when it was published. The disclosure and the 001 entry repeated it in 75d32a6 on 2026-11-14. Neither commit timed the delay; the 2 deploy runs give it to the second.",
    whatItSaysNow:
      "The notice: 'corrected on 2026-10-04, 11 minutes after it went live'. The disclosure: 'the fact-check pass ran 11 minutes after it went live'. The 2026-11-14 entry, under exhibit 001 until 2026-12-10 and now under 011: 'which ran 11 minutes after it went live'. The notice now also lists 2026-11-14, when 011's disclosure was changed.",
    caughtBy:
      "The research for exhibit 020 on 2026-12-01, which timed 011's commits against the GitHub Actions deploy runs, and the repo-wide consistency audit of 2026-12-03 (finding 1).",
  },
  {
    page: '/methodology/',
    dateCorrected: new Date('2026-11-30'),
    whatItSaid:
      "Under 'Models that actually ran', the list of agent runs per exhibit credited 11 exhibits with runs that worked on notes and lessons: 001, 002, 003, 004, 006, 008, 009, 010, 011, 012 and 016. At its last deploy before the fix, 2c7ddb3, it read, among others, 'Exhibit 004: committer on claude-haiku-5-5 at medium ×4' and 'Exhibit 011: lesson-drafter on claude-opus-5-5 at medium · lesson-checker on claude-opus-5-5 at medium'.",
    whatWasWrong:
      'None of those 24 runs researched, drafted, checked, built or published an exhibit. 7 were committer runs that published notes 002, 003 and 004; 17 researched, drafted, checked or committed lessons. Exhibits 001 to 009 and 011 have no logged runs at all.',
    howItGotHere:
      "scripts/log-models.mjs tagged each run with the first 3-digit number in its task description, so 'Check lesson 011' became exhibit 011 and 'Push and deploy note 003' became exhibit 003. The first such row reached the page in commit 8c48ad5, deployed on 30 October 2026; the lesson runs of 14 and 15 November added the rest.",
    whatItSaysNow:
      "The tag comes from 'exhibit NNN' in the task when it is there; otherwise a task that mentions a note or a lesson tags no exhibit. The 24 rows were retagged by that rule, and the list shows runs for exhibits 010 and 012 to 019 only. Exhibit 013's research run, whose task named the exhibit by its subject, is now counted under 013.",
    caughtBy:
      "Building each exhibit's 'How this exhibit was made' section on 2026-11-30, which reads the same tags (commit deefe3d).",
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-11-15'),
    whatItSaid:
      "The ledger row 'Fully supported by the exhibit's own cited sources: 84'. The ledger note accounted for 25 of the 41 claims that were neither supported nor wrong: '16 were cited sources the fact-checker could not retrieve, ... 8 had no support in the exhibit's own source list, and 1 was a published URL that returned 404.'",
    whatWasWrong:
      "1 of the 84, exhibit 004's claim 6, was marked supported with the fact-checker's note that its citation was Wikipedia, which the house rules do not allow as a source. The other 16 of the 41 were not described at all.",
    howItGotHere:
      'The row label described what the verdict was supposed to mean rather than what the fact-checker marked, and the note listed the categories the body discusses and stopped there.',
    whatItSaysNow:
      "The row reads 'Marked fully supported: 84'. The note ends: 'The other 16: 5 had no listed source behind them, 6 were backed only in part or approximately, 2 did not label a figure's provenance, 1 was an editorial line, and 2 were checks on text 009 had already cut.' Counted from the notes in reports/001-ireland to reports/009-nigeria fact-check-output.json on 2026-11-15.",
    caughtBy:
      'The fact-check of exhibit 010 on 2026-11-05, claim 3, and the repo-wide consistency audit of 2026-11-14 (finding 14, reports/audits/2026-11-14.md).',
  },
  {
    exhibit: '004',
    dateCorrected: new Date('2026-11-14'),
    whatItSaid:
      "The ledger labelled both case counts '(NC State Health Department)', and its note said 'The case counts are official state health records.' The source entry read 'North Carolina State Health Department case figures (2,498 in 1948; 229 in 1949), as cited in contemporary and later accounts', with no link. The disclosure said the figures 'are North Carolina State Health Department records, independently documented', and that every figure was checked 'before publishing'.",
    whatWasWrong:
      "No department document was ever cited or seen. The figures reach the exhibit through later accounts that attribute them to the department. The fact-check of 2026-08-01 found a different 1948 count in the encyclopedia at northcarolinahistory.org, 2,516 cases, and Sandler's own book lists 'North Carolina: 214 (-2,402)' for 1949, crediting the National Office of Vital Statistics. 'Independently documented' described a check that had found a disagreement. The check itself ran on 2026-08-01, after the exhibit went live on 2026-07-13.",
    howItGotHere:
      "The exhibit was drafted before the fact-checker existed. Its check marked the 1948 count partially supported and noted that the listed source had no URL to verify. The finding was not acted on, and the fact-check of exhibit 010 on 2026-11-05 raised the same row again.",
    whatItSaysNow:
      "The counts stay, labelled 'as attributed to the NC State Health Department'. The ledger note, the source entry and the disclosure say the department's own table has not been seen, give the 2 other counts, and say the drop is 91% to 92% on any of them. Sandler's book is linked. The disclosure dates the check to after publishing.",
    caughtBy:
      'The fact-checker on 2026-08-01, claim 1 of reports/004-icecream-polio/fact-check-output.json; raised again by the repo-wide consistency audit of 2026-11-14 (finding 13, reports/audits/2026-11-14.md). Sandler\'s figure was read from the linked transcription on 2026-11-14. The department\'s own figure is still not found.',
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-11-14'),
    whatItSaid: "The closing note: '16 citations could not be retrieved by its own fact-checker and 8 led nowhere at all.'",
    whatWasWrong:
      "The correction of 2026-11-05 changed the verdict row to 'at least 8 did not', after the fact-check found 2 more claims with no source behind them, and left the closing note at 8.",
    howItGotHere: 'The fix was made in 1 of the 2 places that state the count.',
    whatItSaysNow: "'16 citations could not be retrieved by its own fact-checker and at least 8 led nowhere at all.'",
    caughtBy:
      "The repo-wide consistency audit of 2026-11-14 (finding 14). The same finding lists 3 points from 010's fact-check that are still not ruled on: the ledger label 'Fully supported by the exhibit's own cited sources: 84', the phrase 'none of them in an amount', and a ledger note that accounts for 25 of the remaining 41.",
  },
  {
    exhibit: '011',
    dateCorrected: new Date('2026-11-14'),
    whatItSaid: "The disclosure: 'Every figure was checked against the linked primary source before publishing.'",
    whatWasWrong:
      'Exhibit 011 was published without its fact-check pass, which ran 11 minutes after it went live; this page has said so since 2026-10-04.',
    howItGotHere:
      'The sentence was the standard disclosure, written as a rule and published as a fact. Exhibit 010 was corrected on 2026-11-05 for the same claim about exhibits 001 to 006; the disclosures themselves were not changed then.',
    whatItSaysNow:
      'The disclosure says the figures were checked against the linked primary source, gives when the check ran, and points here.',
    caughtBy:
      'The repo-wide consistency audit of 2026-11-14 (finding 16). Until 2026-12-10 this fix was logged only in the entry under exhibit 001 of the same date, which covered both disclosures; the audit of 2026-12-03 (finding 6) asked for an entry of its own.',
  },
  {
    exhibit: '001',
    dateCorrected: new Date('2026-11-14'),
    whatItSaid: "The disclosure: 'Every figure was checked against the linked primary source before publishing.'",
    whatWasWrong:
      'Exhibit 001 went live on 2026-07-11 and its archived check is dated 2026-08-01. The About page and the README made the same promise in general terms.',
    howItGotHere:
      'The sentence was the standard disclosure, written as a rule and published as a fact. Exhibit 010 was corrected on 2026-11-05 for the same claim about exhibits 001 to 006; the disclosures themselves were not changed then.',
    whatItSaysNow:
      "The disclosure says the figures were checked against the linked primary sources, gives when the check ran, and points here. The About page states the rule without the word 'before'. This page's opening now says the logging rule has been broken and where.",
    caughtBy:
      'The repo-wide consistency audit of 2026-11-14 (finding 16). Until 2026-12-10 this entry also covered exhibit 011\'s disclosure, which now has an entry of its own.',
  },
  {
    exhibit: '004',
    dateCorrected: new Date('2026-08-03'),
    whatItSaid: "'The University of Michigan had already tried to reproduce Sandler's rabbit results in 1941 and failed.' The source entry was Wikipedia's article on Benjamin P. Sandler.",
    whatWasWrong: 'The claim had no source but a Wikipedia sentence, and no primary source for the 1941 replication was found.',
    howItGotHere: 'It came from a Wikipedia article used as a source, before the rule that Wikipedia is never cited. Commit f0c49f4 cut the sentence and the source entry on 2026-08-03, with no entry on this page.',
    whatItSaysNow: 'The sentence and the Wikipedia entry are gone. The paragraph opens with the Buncombe County Medical Society statement of 8 August 1948.',
    caughtBy: 'The fact-checker on 2026-08-01. The missing entry was caught by the repo-wide consistency audit of 2026-11-14 (finding 16).',
  },
  {
    exhibit: '007',
    dateCorrected: new Date('2026-11-05'),
    whatItSaid:
      "The CBC source entry read: 'walking-behaviour researcher Catrine Tudor-Locke (University of Massachusetts Amherst), on the Manpo-kei origin: 1965, Yamasa Tokei Keiki, a brand name and slogan rather than a tested health threshold.'",
    whatWasWrong:
      "The CBC page does not give 1965 or name Yamasa Tokei Keiki. It says a Japanese company produced the manpo-kei 'at the time of the 1964 Olympics in Tokyo', released with a slogan. The body's facts are right: Popular Science, already in the exhibit's source list, says 'In 1965, Yamasa Tokei Keiki, a Japanese clock and instrument company, released the first consumer pedometer', dubbed the Manpo-kei. The source entry credited them to the wrong source.",
    howItGotHere:
      "The 2026-08-01 fact-check could not fetch the CBC page (403) and marked the claim partially supported on search corroboration from other outlets. Nobody went back to the cited page once it could be read.",
    whatItSaysNow:
      "The CBC entry carries what CBC says: the manpo-kei, released with a slogan at the time of the 1964 Tokyo Olympics, not based in science. The Popular Science entry carries 1965, Yamasa Tokei Keiki and the Manpo-kei, quoted.",
    caughtBy:
      'Checking that the CBC link, which now redirects, still reaches the same article, during the fixes for the repo-wide consistency audit of 2026-11-04 (finding 13). The article was the same; its text did not carry the facts credited to it.',
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-11-05'),
    whatItSaid:
      "The title: '9 exhibits, 127 figures, 3 of them wrong'. The body: 'Every exhibit was checked before publishing'; 'Exhibit 007 credited the American promotion of the 10,000-step figure to a Surgeon General in the 1990s, and the only documented Surgeon General walking initiative dates to 2015'; '8 claims were true, independently verifiable, and cited to nothing'; 'A reader who followed a citation to the end would have failed to reach the source 16 times'; '2 exhibits have been corrected since publishing.' The status: 'the audit reruns with every exhibit'.",
    whatWasWrong:
      "6 claims did not hold. The 007 claim was unsourced, not false: 007 now cites C. Everett Koop's Shape Up America!, founded 1994, so the errors are 2, both dates in 003. Exhibits 001 to 006 went live in July and their archived checks are dated 2026-08-01, after publishing; the second reviewer was added that day. Of the 8 claims with no support in their exhibit's source list, 6 were verified true and 2 only plausible, and 1 of those, Eurostat's sign-off in 001, was narrowed. Most of the 16 unretrieved sources were 403 responses to the fact-checker's fetch tool, which a reader in a browser gets past. The count of corrected exhibits had no scope, and commit f0c49f4 had also changed 001, 004 and 007 after publishing. The self-audit has been counted once, not rerun.",
    howItGotHere:
      "The exhibit took the August reports' verdicts as findings: NOT SUPPORTED became wrong, and could not be fetched became could not be reached. It was not itself fact-checked before publishing, and had no archived check until 2026-11-05.",
    whatItSaysNow:
      "'9 exhibits, 127 figures, 2 of them wrong.' The body dates the 001 to 006 checks to after publishing, gives 6 of the 8 unsupported claims as true, says the unretrieved sources mostly turned away scripts rather than readers, and counts 4 of exhibits 001 to 009 on this page: 003, 006, 001 and 007. The status: 'open; counted once, across exhibits 001 to 009'.",
    caughtBy:
      "The repo-wide consistency audit of 2026-11-04 (finding 1, the count; finding 14, no archived check), then the fact-checker run on 010 on 2026-11-05, whose report is archived at reports/010-self-audit/fact-check-output.json. Each of its findings was checked against git before the fix.",
  },
  {
    exhibit: '001',
    dateCorrected: new Date('2026-08-03'),
    whatItSaid:
      "'Nobody. The CSO followed the rulebook exactly, Eurostat checked the maths and signed off, and the output was a number that no serious person ... believed.'",
    whatWasWrong:
      "No source in the exhibit documented a sign-off. Eurostat's statement of 21 July 2016 called the revision \"plausible\" on preliminary CSO information and committed to examining the methodology in more detail, as part of its standard review.",
    howItGotHere:
      'The 2026-08-01 fact-check marked the claim not supported: a plausible institutional fact with no source in the list. The fix in commit f0c49f4 on 2026-08-03 narrowed the sentence and added the Eurostat statement as a source, with no entry on this page.',
    whatItSaysNow:
      "'Eurostat called the revision \"plausible\" and opened its standard methodology review.'",
    caughtBy:
      'The fact-checker, claim 8 of reports/001-ireland/fact-check-output.json. The missing entry was caught by the fact-check of exhibit 010 on 2026-11-05.',
  },
  {
    note: '003',
    dateCorrected: new Date('2026-11-03'),
    whatItSaid:
      "The table listed the first research run for exhibit 012 at 88.1 minutes, 013's at 3.1 and 014's at 3.4. The disclosure, once corrected, said the correction was made 'on 30 October, the day it was published'.",
    whatWasWrong:
      'scripts/log-models.mjs measured each run to the last line of its transcript. The first 012 run stopped responding after 7.0 minutes and kept logging retried requests until it was interrupted by hand, so it was listed at 88.1. 013 ran 3.0 minutes and 014 ran 3.3. The figures were live from 30 October to 3 November. The correction itself was made on 3 November, not on 30 October.',
    howItGotHere:
      'The note took its durations from the model log, and the log measured the wrong end of the run. The disclosure was dated by the note\'s publish day rather than by the commit that corrected it.',
    whatItSaysNow:
      "The table gives 7.0, 3.0 and 3.3 minutes, and says the first 012 run 'stopped responding after 7.0 minutes, never reported back, and was later interrupted by hand.' The disclosure dates the correction to 3 November.",
    caughtBy:
      'The figures were fixed in commit 4505a7f on 3 November, which changed scripts/log-models.mjs to measure each run to its last response; the commit does not record what prompted it. The wrong date and the missing entry on this page were caught by the repo-wide consistency audit of 2026-11-04, finding 2. Archived at reports/audits/2026-11-04.md.',
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-10-10'),
    whatItSaid:
      "The source entry for src/data/corrections.ts read: 'The single published correction: exhibit 006, dated 2026-07-25...' The body, corrected on 2026-10-05, said: '2 exhibits have been corrected since publishing.'",
    whatWasWrong:
      'The source entry and the body disagreed on the count. The source entry described the log as it stood on 2026-10-04, when it did hold 1 entry, but it was written as a standing claim, and the body it supports counts 2 corrections, 006 and 003.',
    howItGotHere:
      'The 2026-10-05 correction fixed the count in the body and did not check the source entries that described the same record.',
    whatItSaysNow:
      "'When this exhibit was published on 2026-10-04, the log held 1 entry: exhibit 006... Exhibit 003 had also been corrected, in commit f0c49f4 on 2026-08-03, and had no entry until 2026-10-05. The body counts both.'",
    caughtBy:
      'A repo-wide consistency audit on 2026-10-10, which compared each exhibit\'s body against the text of its own source entries. The audit is archived at reports/audits/2026-10-10.md.',
  },
  {
    exhibit: '010',
    dateCorrected: new Date('2026-10-05'),
    whatItSaid:
      "'1 exhibit has been corrected since publishing. Exhibit 006 attributed a finding to a 2003 GAO report that does not contain it.'",
    whatWasWrong:
      "Exhibit 003 had also been corrected after publishing, in commit f0c49f4 on 2026-08-03, for placing 2 provincial admissions 'within weeks' of Liaoning's when its own source dated them about a year later. That fix had no entry on this page, and exhibit 010 counted the entries on this page rather than the fixes in the repository.",
    howItGotHere:
      "A self-audit that trusted the corrections log as its source of truth inherited the log's omission. The exhibit counted what was filed, which is the same gap between filing and counting that its own Who lied section describes.",
    whatItSaysNow:
      "'2 exhibits have been corrected since publishing.' It names both 006 and 003. The 003 correction now has its own entry below.",
    caughtBy:
      'A review of the About page on 2026-10-05, which checked its claims against the deploy log and the commit history and found the 003 fix missing from this page.',
  },
  {
    exhibit: '011',
    dateCorrected: new Date('2026-10-04'),
    whatItSaid:
      "Two claims had no backing in the exhibit's own source list. The body said '1999, the year assessed against the 3% reference value for euro entry, became 3.4% instead of 1.8%', and the verdict scoreboard said 'the 1999 figure that cleared the 3% reference value for euro entry was restated at 3.4%, 5 years after the decision it supported.' The body also introduced Andreas Georgiou as 'a 20-year IMF official'. Separately, the ledger's 3.7% to 15.4% staircase sat beside a Fraud detected row reading 'deliberate misreporting' with no mention of the other causes the cited report gives.",
    whatWasWrong:
      "None of the 5 listed sources mentions euro entry, the convergence assessment, or which year it was assessed on; the November 2004 Eurostat report discusses the deficit reference value only generically. The claim is true as history and was not checked against the list before publishing. The 20-year IMF tenure is likewise absent from the International Statistical Institute chronology that is cited for Georgiou, and reached the draft from secondary news coverage surfaced during search. The omission was worse than either: COM(2010) 1 final attributes the 2009 revision to 'the impact of the economic crisis, budgetary slippages in an electoral year and accounting decisions', so presenting the full 11.7-point move next to a fraud finding invited a reading the cited source does not support.",
    howItGotHere:
      "The exhibit was published without the fact-check pass CLAUDE.md requires for every exhibit. The pass was skipped on the reasoning that the project-scoped fact-checker agent was not loaded in the working directory, which was true and was not a good reason: the agent definition could have been read and its criteria applied directly, which is what eventually happened. Exhibit 010, published the same day, is specifically about this failure mode, and counted 8 instances of a true figure cited to nothing in its own source list.",
    whatItSaysNow:
      "The body states only the restatement and the threshold, both traceable: '1999 became 3.4% instead of 1.8%, which moved it from inside the Treaty protocol's 3% deficit reference value to outside it', with the 3% figure now resting on the November 2004 report's own sentence specifying the protocol's reference values. The verdict row makes the same narrowed claim. Georgiou is introduced without the IMF tenure, and the IMF connection survives only inside the quoted felony charge, where it is sourced. The incident section now carries the Commission's stated causes for the 2009 revision. A closing sentence asserting that 'No court found the number wrong' was also narrowed to the acquittal that is actually on the record.",
    caughtBy:
      'The fact-check pass, run inline after the reader asked why exhibit 011 did not have one. Criterion 1 (FIGURES) caught both untraceable claims, criterion 7 (hostile read) caught the omission. The pass was not independent, since it was run by the session that wrote the exhibit; the DeepSeek second opinion, which sees only claim and passage, independently returned NOT SUPPORTED on all 3 findings, and flagged the closing sentence that was then narrowed. Archived at reports/011-greece/.',
  },
  {
    exhibit: '003',
    dateCorrected: new Date('2026-08-03'),
    whatItSaid:
      "The body said: 'Liaoning was not unique, it was just the one that confessed on camera. Within weeks, Inner Mongolia admitted its 2016 industrial output had been overstated by 40%, and a district of Tianjin admitted its GDP was a third smaller than reported.' The verdict row read 'Fraud detected: confirmed, confessed to, and punished, by China's own party disciplinary body.'",
    whatWasWrong:
      "The exhibit's own SinoInsider source, published January 2018, dates the Inner Mongolia disclosure to 7 January 2018. Liaoning's admission was January 2017. The gap was about a year, not weeks. Both figures, 40% and a third, were correct.",
    howItGotHere:
      "The timeline compression was not caught at drafting. The fix was made in commit f0c49f4 without an entry here, and this entry was added on 2026-10-05, when a review of the About page found the gap. The same commit also narrowed the verdict row to Liaoning, as a precaution against a hostile read rather than because any fact-check finding called it wrong.",
    whatItSaysNow:
      "'Liaoning was not unique, it was just the one that confessed first. About a year later, in January 2018, Inner Mongolia admitted...' The verdict row is scoped: 'in Liaoning, confirmed, confessed to on the provincial record, and punished by China's own party disciplinary body.'",
    caughtBy:
      'The fact-checker subagent, in the full pass of 2026-08-01, which marked both "within weeks" claims NOT SUPPORTED. The DeepSeek second opinion, which sees only claim and passage, independently returned the Inner Mongolia timing claim as NOT SUPPORTED. Archived at reports/003-china/.',
  },
  {
    exhibit: '006',
    dateCorrected: new Date('2026-07-25'),
    whatItSaid:
      "The body said: 'the General Accounting Office reviewed six long-term evaluations and found no statistically significant differences in illicit drug use between kids who got DARE in fifth or sixth grade and kids who didn't, and noted the program was sometimes counterproductive in some populations, with DARE graduates showing higher rates of drug use, the so-called boomerang effect.'",
    whatWasWrong:
      'GAO-03-172R (2003) contains no such finding, confirmed against four independent fetches across two official mirrors (govinfo.gov and gao.gov). The claim traced only to an uncited sentence on Wikipedia, which the exhibit\'s own sources list had already silently routed it through.',
    howItGotHere:
      'The underlying finding was real, just credited to the wrong source. The original draft compressed two separate research threads, a 2003 GAO review and a 1998 academic study, into one GAO-attributed sentence. That prose was carried over byte-for-byte when the exhibit was migrated into the site\'s content schema.',
    whatItSaysNow:
      "The boomerang finding is now attributed to its actual source: Rosenbaum and Hanson's 1998 six-year randomized study (Journal of Research in Crime and Delinquency 35(4)), confirmed via the journal's own abstract and George Mason University's CEBCP research clearinghouse. The GAO sentence now states only what GAO's report actually says.",
    caughtBy:
      'The fact-checker subagent, criterion 6 (hostile read: would a bad-faith reader screenshot this out of context?). Flagged BLOCKING, verdict DO NOT SHIP. Independently re-verified before the fix was applied.',
  },
];

export function correctionsByDateDesc(): Correction[] {
  return [...corrections].sort(
    (a, b) => b.dateCorrected.valueOf() - a.dateCorrected.valueOf()
  );
}
