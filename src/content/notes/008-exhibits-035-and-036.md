---
title: "Exhibits 035 and 036, step by step"
date: 2026-12-29
teaser: "Method · 1 was made in Claude Code on my laptop, 1 in Claude Duet in the cloud: what was done for each, in order, what the checks changed before each went live, and all 154 steps on record in the record's own words"
steps:
  - "reports/035-world-population/steps.json"
  - "reports/036-kenya-census/steps.json"
disclosure: "Drafted with AI (Claude, in Claude Code) on 24 December 2026, by the session that made exhibit 035. The paragraph on birth rates was added on 28 December 2026. The steps of 035 come from reports/035-world-population/steps.json, whose times were taken by script from that session's transcripts. The times of its commit and its push are git's and GitHub's. The steps of 036 come from reports/036-kenya-census/steps.json, which Claude Duet wrote at my request from its own transcripts, after the page was live. What Claude Code did on 036, including the last row of 036's table, and the message from Claude Duet come from Claude Code's transcripts on my laptop. Neither set of transcripts is public, and Claude Code cannot read Claude Duet's. It checked that record against the 2 fact-check reports, git's history and GitHub's log of pushes and deploys. The rest of it is Claude Duet's word. The fact-checker agent ran on this note on 28 December 2026, before publication. Its findings were applied, all but 1: it reported that Kenya Law had changed its robots.txt, and a plain download was the same as on 24 December, byte for byte. Its reports are in reports/notes/008/. The DeepSeek second opinion did not run on this note. The lists at the foot are printed from the 2 files when the site is built. Editorial voice and errors are mine."
---

## The 2 setups

[Exhibit 035](https://betan90.github.io/rounding-errors/exhibits/035-world-population/) is on the 2 dates the world reached 8 billion people. [Exhibit 036](https://betan90.github.io/rounding-errors/exhibits/036-kenya-census/) is on a Kenyan county with 2 populations for the same year.

035 was made on 23 December in Claude Code, on my laptop. The main session did the research and handed the writing, the page, the checking and the push to 4 agents. 036 was made in Claude Duet, a Claude app that works in the cloud. 1 session pitched it on 23 December, by the routine in [note 006](https://betan90.github.io/rounding-errors/notes/006-claude-duet-pipeline/). Another made it on 24 December, and handed only the checking to 2 agents, 1 per round.

Times are UTC. What follows is a summary. Every step on record is at the foot, in the record's own words: 59 for 035 and 95 for 036.

| | 035 | 036 |
|---|---|---|
| Made in | Claude Code | Claude Duet |
| Model | Opus 5.6, Sonnet 5.5 for the page, Haiku 5.5 for the commit | Opus 5.6 for the build and the checks, by its own account |
| Story picked by | Claude | Claude, as the third subject it looked at that night |
| Outside sources | 9, and the price list behind its cost | 7 |
| Writing | A brief of 1,339 words, 3 versions by an agent, then changes by the main session | No brief and no separate writer. 4 versions in all, the first by the nightly pitch |
| Chart | 1 | None. The page says why |
| Fact-check before it went live | 5 rounds | 2 rounds |
| Claims in the last of those rounds | 72 | 45 |
| Not fully supported | 8 over the 5 rounds | 5, then 2 |
| Page looked at before it went live | At desktop and phone width | No. Its first build was the deploy's |
| DeepSeek, after it went live | 55 of 95 claims supported | 17 of 45 claims supported |
| Start to live | 14 h 33 min from my request | 16 h 18 min from the pitch, 2 h 6 min from the task I added |
| Of which waiting | 12 h 22 min on usage limits, and 8 min on my yes | 14 h 12 min from the pitch to the task, then 1 h 42 min on my yes |
| My messages before it was live | 7 | 1 |
| Cost at list prices | $20.46 or $23.23 | $14.99 to $20.41, without the pitch or what the checks wrote |

In those hours 035's session also worked on 7 other exhibits and a new check in the deploy. The 2 h 11 min it was not stopped cover all of that.

## 035, in order

| 23 December | Who | What was done |
|---|---|---|
| 01:00:22 | Me | Asked for the next exhibit. It had to use something fetched through a web browser, and the page had to say so. I named no subject, source or figure |
| 01:04:21 | Main session | Opened the US Census Bureau's population clock in Chrome. It is the first trace of the story |
| 01:04 to 01:11 | Main session | Made 10 page loads in Chrome and read figures off 4 pages: the clock, 2 tables of the UN's and India's press release on its next census. Downloaded the other sources by script |
| 01:07:17 | Main session | Read 8,229,985,991 off the clock, then checked it against the address that feeds the clock |
| 01:15:07 | Main session | Worked out every figure and difference again |
| 01:16:15 | Main session | Wrote the brief: the story, 8 sources with what each says, the sums, and 4 things not to use |
| 01:16:35 | Drafter agent | Wrote the text from the brief in 109 seconds, in 3 versions, and handed back 3 doubts |
| 01:19:54 | Main session | Made 7 changes to the draft |
| 01:20:11 | Builder agent | Made the page and its chart in 58 seconds |
| 01:22:27 | Main session | Looked at the page at desktop and phone width, and made the chart's letters larger |
| 03:45:28 | Fact-checker agent | Round 1: 52 claims, 5 not fully supported |
| 03:57:24 | Fact-checker agent | Round 2: 55 claims, 1 not fully supported |
| 09:20:12 | Fact-checker agent | Round 3: 63 claims, all supported |
| 15:06:39 | Main session | Reported, said DeepSeek had not run, and asked whether to publish |
| 15:14:33 | Me | Said to publish, and to label the page as made with minimal human input |
| 15:17:52 | Fact-checker agent | Round 4, with the label: 72 claims, 2 not fully supported |
| 15:27:12 | Fact-checker agent | Round 5, after the label was reworded: 72 claims, all supported |
| 15:30:56 | Committer agent | Committed the exhibit |
| 15:32:23 | Committer agent | Pushed it to GitHub and started the deploy |
| 15:33:33 | GitHub | Finished the deploy. The page was live |

The model and cost lines, 5 more rounds of the fact-check and DeepSeek's review came after the page was live. [Note 007](https://betan90.github.io/rounding-errors/notes/007-exhibit-035-method/) has all of it.

## 036, in order

| 23 and 24 December | Who | What was done |
|---|---|---|
| 12:38:29 | Nightly pitch | Opened this site's list of exhibits, then looked for a subject |
| 12:39:25 | Nightly pitch | Subject 1, trade between the United States and China. Left after 2 tries at China customs' own table got nothing |
| 12:40:20 | Nightly pitch | Subject 2, a revision of US payrolls. 1 search, no page opened, and no reason on record for leaving it |
| 12:40:36 | Nightly pitch | Subject 3, the results of Kenya's 2009 census that were cancelled in 8 districts. It is the first trace of the story |
| 12:41:06 | Nightly pitch | Asked a page reader for passages of the court's 2025 judgment, 4 times by 12:43:16 |
| 12:44:08 | Nightly pitch | Wrote version 1 as a private document, then posted the pitch in my chat |
| 20:11:08 | Morning brief | Suggested a task to get the draft ready. Its number had gone to another exhibit, and its ending rested on a court deadline that had passed |
| 02:55:52 | Me | Added the task, on 24 December |
| 02:56:17 | Main chat | Started a session for the exhibit, with 5 jobs |
| 02:56:30 | Exhibit session | In 7 minutes, found what had followed the deadline and opened the sources: the 2 judgments in a cloud browser, the electoral commission's press release, and 4 publications of the statistics bureau |
| 03:04:04 | Exhibit session | Wrote a new text, version 2, and did the sums again in the same command. 19 seconds later 4 lines changed, for version 3 |
| 03:04:31 | Fact-checker agent | Round 1, 379 seconds and 72 tool calls: 39 claims, 5 not fully supported |
| 03:11:04 | Exhibit session | Changed 12 passages, for version 4 |
| 03:11:13 | Fact-checker agent | Round 2, 283 seconds and 59 tool calls: 45 claims, 2 not supported |
| 03:16:07 | Exhibit session | Committed the exhibit in the cloud |
| 03:16:40 | Exhibit session | Showed me the text and asked whether to publish |
| 04:58:59 | Me | Said yes. In the same message I asked that anything Claude Duet makes and pushes says so |
| 05:01:25 | Exhibit session | Committed that line for every page made there, pushed both commits and started the deploy |
| 05:02:20 | GitHub | Finished the deploy. The page was live |
| 10:21 to 10:25 | Claude Code, on my laptop | Saved the text of 5 of the 7 sources and ran DeepSeek on the 45 claims. Read 1 quote off the page in Chrome, because the saved text did not have it |

## What the checks changed

In 035, the first 5 are from round 1, the sixth from round 2, the last 2 from round 4.

| 035 said | It now says | Why |
|---|---|---|
| “US Census Bureau: 8,196,895,859” | “US Census Bureau (estimate)” | The row above called the UN's figure a projection, and this one had no label |
| No world total in the downloaded page, “so Claude opened the page in Chrome” | “Claude opened the page in Chrome” | “So” made the browser sound necessary. A script had the same figure |
| The bureau added that the 2 estimates “are not that far apart” | The whole sentence, with “Given the lack of precise population data worldwide” | It was written in 2023, with a condition, and stood next to the gap for 2026 |
| “The bureau has 8,196,895,859.” | “which its data marks as an estimate” | Same reason as the first |
| Chart: the bureau's figures “projected”, the UN's with no label | The UN's are projections, the bureau's world total an estimate | The labels were the wrong way round |
| “A script can get the figure from the address the clock uses” | The address “also gave the total to a script that day” | It had refused the checker 3 times since |
| “opened 4 pages in my Chrome” | “read figures off 4 pages in my Chrome” | It had opened more than 4 |
| “I asked for an exhibit made in the browser” | “with something fetched through the browser” | That is what I had asked for |

In 036, these are the 5 claims round 1 held back.

| 036 said | It now says | Why |
|---|---|---|
| “the 2019 count is before the Court of Appeal” | “the 2019 results for 15 sub-counties are” | The case is about 15 sub-counties, not the country |
| The bureau “put that one down to birth rates” | The bureau “said that one could be birth rates” | The report says “could be attributed” |
| The adjustment “removed 247,092 people who had already been counted” | It “took 247,092 off the count” | That takes the count as right. The bureau's director general testified that the region's count was inflated |
| “Starting from 375,968, Garissa grew 3.6% a year up to 2009” | “With 375,968 as the 2009 figure, Garissa grew 3.6% a year from 1999” | The 3.6% ends at 375,968. It starts at 262,694 |
| “This museum looked for the mini-census on 24 December 2026 and did not find one.” | The same | A search that finds nothing has no source to quote. Both rounds' checkers searched too and found none |

8 more passages changed with the first 4, on the checker's advice or because they followed. All 12 are at the foot, under 03:11:04, old and new. Round 2 changed nothing. The 2 claims it did not support are this museum's own searches, which have no source to quote. The page labels both as its own.

Neither check found a wrong population figure. DeepSeek's review of 035 changed 1 line after the page was live. The closing note had said that both institutions round to 8 billion. It is the 2 totals that do. Nothing it found in 036 changed the text. Of the 28 claims it did not fully support there, 8 are this museum's own sums, counts, verdicts and searches, 2 it misread, and 18 rest on pages it was not sent.

1 checker did all of 035's rounds, sent back in each time. It opened none of the 4 pages Claude read figures off. 036's 2 rounds were 2 separate agents. Each opened all 7 sources.

1 line was added later. The bureau's July 2022 report says Garissa's growth “could be attributed to an increase in birth rates in the last ten years”. A table on the page before puts its crude birth rate at 51.7 in 2009 and 31.5 in 2019. Claude Code saw the table on 24 December, when it read the quote off the page. Claude Duet's record and the 2 fact-checks do not mention it. Claude Code added it to the exhibit on 28 December, after I said yes.

## What changed before the checks

036 is not an edit of version 1, the draft behind the pitch. The exhibit session wrote a new text. 3 things in version 1 did not hold:

- It dated the Court of Appeal's ruling to 2012. The ruling is of 13 May 2016.
- It ended on the 2025 order for a new census, as the last word. That order is under appeal.
- It called the 2009 count the county's official population by court order. The order covers 4 of its 7 sub-counties, and is under appeal too.

The pitch had told me that every figure was checked in the judgment. When it sent its record, Claude Duet took that back, and a second thing with it:

> Two things I told you were too strong. The pitch said every figure was checked in the judgment, but it had only asked a page-reading tool for passages, 4 times. I also said the mini-census never happened, when all I know is that I looked and didn't find one. The exhibit has that right.

## The 2 judgments

Both are on Kenya Law. Its robots.txt is the file in which a site tells automated tools what to leave alone. On 24 December it told every one of them to leave the judgments alone. It also said that its content may not be used as input for AI models, except by 2 search bots. On 28 December it still said both.

On 23 December Claude Duet's page reader turned back from 2 other sites because the same kind of file did not allow it, and from a third because it could not read the file. It fetched the 2025 judgment here 4 times. The record does not say what Kenya Law's file said that day, or whether anything read it. On 24 December the page reader got an empty page, and the exhibit session opened both judgments in its cloud browser. It left 38,178 of the 269,554 characters of the 2025 judgment and 33,956 of the 114,244 of the 2016 one unopened. Both fact-checks opened the 2 judgments there too, and a third one. The first also used the site's search page twice, and the file told every tool to leave that page alone too. The second reports reading the parts left unopened. In all, the record has Claude Duet asking Kenya Law for a page 16 times. 9 of those were at new.kenyalaw.org, whose robots.txt on 24 December was the same file.

On my laptop Claude's scripts asked for them 5 times and got empty pages. Claude took that as a block on scripts and stopped. It read the file after. DeepSeek had only the passages the fact-check had quoted, and 16 of the 28 claims it did not fully support rest on those 2 judgments.

## What I did

For 035, 7 messages before the page was live: 1 asked for it, 4 said to continue, 1 said to publish and label it, and 1 asked for the model and the cost. None names a source or a figure.

For 036, 1 typed message, the yes. I did not type an answer to the pitch. I added the task.

## What 036 cost

Its record has counts of tokens and no cost. At the list prices used for 035, the exhibit session and the 2 checks come to between $14.99 and $20.41. Stored input has 2 prices, for 5 minutes and for 1 hour, and the record does not say which applied. What the checks wrote is not on record, so it is not counted. Nor is what the main chat and the morning brief spent on it. The exhibit session's last 3 minutes also went on the line for the other pages made there. The pitch would add $3.35 to $3.62 at the same prices, for a run that looked at 2 other subjects first. The record does not name the model it ran on.

## What is not on record

For 035, why Claude picked that story. Its transcript has the first page it opened and no reason.

For 036, why the pitch left US payrolls for Kenya. The record lists 6 more things it does not hold, and 4 checks that did not run before the deploy. Both lists are at the foot.

## The files

- [reports/035-world-population/](https://github.com/betan90/rounding-errors/tree/main/reports/035-world-population): the 59 steps, the brief, the 3 versions, what was read in the browser, 10 fact-check reports, DeepSeek's review and the cost.
- [reports/036-kenya-census/](https://github.com/betan90/rounding-errors/tree/main/reports/036-kenya-census): the 95 steps, 3 fact-check reports, the last on what changed after publication, DeepSeek's review with what became of each claim it did not fully support, the lines of Kenya Law's robots.txt that count here, and the working behind the cost.
