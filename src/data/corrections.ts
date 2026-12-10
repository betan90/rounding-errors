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
