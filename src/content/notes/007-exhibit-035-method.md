---
title: "Exhibit 035 was built in 21 minutes and went live 14 hours later"
date: 2026-12-24
exhibit: "035"
teaser: "Method · the steps behind the world population exhibit, from 1 request to the live page: what Claude opened, what it read, what the checks caught and what it cost"
disclosure: "Drafted with AI (Claude, in Claude Code), by the session that made the exhibit, from the files in reports/035-world-population/, reports/model-log.jsonl and this repository's git history. The steps and their times are in reports/035-world-population/steps.json, taken by script from the session's transcripts, which are not public. Every figure in this note was checked against those records. The fact-checker agent ran on it on 24 December 2026, before publication. Its findings were applied, most of them in its own wording, and checked again. Its reports are in reports/notes/007/. The DeepSeek second opinion did not run on it. Editorial voice and errors are mine. Updated on 24 December 2026, the day it was published: DeepSeek has since reviewed the exhibit, and the section on that, rounds 8 to 10 of the fact-check and the lines that mention either are new. The fact-checker agent read the new lines before they went live."
---

## The request

At 01:00 on 23 December I asked Claude Code, on my laptop, for the next exhibit. It became exhibit 035. I set 2 conditions: it had to use something fetched through a web browser, and the page had to say so. I named no subject, no source and no figure. The same message approved a new check in the deploy, and a final fact-check and a DeepSeek review of 7 older exhibits. 1 session did all of it, the DeepSeek reviews on 24 December.

Times are UTC. The model is Claude Opus 5.6 where no other is named.

## How the story was picked

Claude picked it, for reasons that are not on record. The transcript has short notes on why for some later steps, and nothing on why this story. The first trace is at 01:04:21, 3 minutes and 59 seconds after my message, when it opened the US Census Bureau's world population clock in Chrome. 2 seconds later it searched this site for the same subject. 5 exhibits matched, all of them on sums of money, such as $13.8 billion.

The brief it wrote 12 minutes later says "The browser is part of the story." The clock's total is drawn on its page, not written in it.

The repo has an agent for research. Its tools do not include a browser, so the main session did the research itself.

At 15:06 Claude told me it had picked the topic, and offered another. I kept this one.

## What it opened in Chrome

10 page loads for this exhibit, in my browser, through the Claude in Chrome extension:

| Time | Page | What came of it |
|---|---|---|
| 01:04:21 | US Census Bureau, world population clock | The bureau's figures for the 5 most populous countries |
| 01:05:21 | UN, World Population Prospects, front page | The 2024 edition is the latest |
| 01:05:35 | UN data portal, the world by year | 9 totals, 2020 to 2028 |
| 01:06:29 | UN data portal, 5 countries and the world | 6 totals for 2026 |
| 01:07:09 | The clock again | 8,229,985,991, at 01:07:17 |
| 01:07:36 | The bureau's database of countries | Page not found |
| 01:08:13 | The same, at a shorter address | Page not found |
| 01:08:58 | The same, through the bureau's own page for it | Page not found |
| 01:09:29 | India's press release of 4 June 2025 | Last census in 2011, the next dated 1 March 2027 for most of the country |
| 01:11:39 | UN data portal, the world by year, again | The same 9 totals |

At 01:12:30 it closed both tabs.

The exhibit's label says figures were read off 4 pages. They are the clock, the 2 UN tables and India's release. A script gets less from the same pages. The clock's page downloads without the world total, the UN's table by year downloads without figures, and India's page refuses scripts. The UN's totals are also in a data file on its site, which a script can download.

The rest was read by script. That includes the UN's announcement of July 2022, its Day of 8 Billion page, 2 files from its 2024 edition, the bureau's article of November 2023, the notes behind its clock, the address that feeds it, and the release notes for the database that would not open.

## The number on the screen

The clock shows 10 digits. The page's own text gives them as 3 commas. Claude took 2 pictures and read 8,229,985,991 off them.

![The clock of the US Census Bureau at 01:07 UTC on 23 December 2026. The world population reads 8,229,985,99 and a last digit turning from 0 to 1.](../../../reports/035-world-population/browser/clock-0107utc.png)

2 seconds later it asked the address that feeds the clock. That gave a total for 1 July 2026, 8,196,895,859, and a rate, 2.1879166349568746 people a second. From the start of 1 July to 01:07:17 on 23 December is 15,124,037 seconds. The sum comes to 8,229,985,991.1. In the picture above, the last digit is turning from 0 to 1.

A script could have had the figure without a browser. The exhibit says that too.

## The brief

At 01:15 Claude recomputed every sum from the raw totals, and at 01:16 it wrote the brief. The drafter has no access to the web, so its facts come from that. The brief runs to 1,339 words: a summary of the story, 8 sources, each with its address and the words or figures taken from it, then the sums, the chart, 5 lines to use where they fit, and a list headed "CUT, do not use". The list has 4 entries:

- private population clocks
- any date for 8 billion under the UN's 2024 edition, which gives none
- any reason for the gap beyond the bureau's own
- the 8 billionth person, and any baby

## The draft and the page

- **The drafter**, at medium effort, started at 01:16:35 and took 109 seconds, 12 tool calls and 3 versions. The first version had the 8 billionth person in its teaser. The second did not.
- **The builder**, Claude Sonnet 5.5 at medium effort, started at 01:20:11 and took 58 seconds for the page and its chart. It finished at 01:21:09, 21 minutes after my message. The chart holds the 12 raw totals and computes the differences from them. The builder reported that it had not viewed the page in a browser. The main session did, at desktop and phone width. The chart's letters came out near 8 pixels on a phone and were made larger.

The drafter also handed back 3 doubts about the brief. The rate was printed with too few digits to give the clock's reading, and fell 251 people short. The UN's total for 2025 is a projection, and the brief said so only of 2026. The brief did not say whether the bureau's total for 2026 is one. The first 2 were fixed at 01:19. The third was fixed for the bureau's 5 countries and not for its world total, and came back in the fact-check.

## The fact-check

The fact-checker is an agent that takes the page claim by claim, goes back to the sources it can open and gives each claim a verdict. It ran at max effort, the highest setting, and so did the main session. From exhibit 031 on, the deploy refuses an exhibit without its final report, and the final run comes after the last fix. This exhibit has 10 reports, all from 1 checker, 5 from before it went live and 5 from after.

| Round | Report | Claims | Not fully supported |
|---|---|---|---|
| 1 | 03:55 | 52 | 5 |
| 2 | 04:01 | 55 | 1 |
| 3 | 09:23 | 63 | 0 |
| 4 | 15:26 | 72 | 2 |
| 5 | 15:29 | 72 | 0 |
| 6, after publication | 23:47 | 93 | 1 |
| 7, after publication | 23:57 | 95 | 0 |
| 8, after DeepSeek's review | 03:54, 24 December | 108 | 0 |
| 9, after a line on that review was reworded | 04:29, 24 December | 108 | 1 |
| 10, after the same line was reworded again | 08:34, 24 December | 108 | 0 |

No round found a wrong population figure. What they did find:

- **Round 1.** 3 lines were unclear on which totals are estimates and which are projections. 1 line said the downloaded page had no total in it, "so" Claude opened Chrome, which made the browser sound necessary. 1 line set the bureau's remark that the 2 estimates "are not that far apart", written in 2023, against the gap for 2026, and left out the condition the remark opens with.
- **Round 2.** 1 line said a script can get the total from the bureau's address. A script had, at 03:43. The address then refused the checker 3 times. The line was the checker's own suggestion, made in round 1 after 2 of the refusals.
- **Round 4.** 2 mistakes in the label, below.
- **Round 6.** This was for the model and cost lines. The cost file said the checker had made 16 searches and read 42 pages in its first 5 rounds. The script had counted each one twice. It had made 8 searches and 21 page requests, and 9 of those were refused. The dollars were not affected.
- **Round 9.** The exhibit's line on DeepSeek's review counted the bureau's date for 8 billion among the lines no outside source states. The bureau's article gives it.

## The second opinion

Every exhibit is also meant to go to DeepSeek, an AI model from another company. On 23 December the account it runs on was out of credit. Claude told me so at 15:06, and I published without it. On 24 December I topped up the account, and DeepSeek went through the exhibit's claims at 02:11, in 23 seconds.

It had the 95 claims of round 7. For 63 of them it also had the texts of the exhibit's 10 outside sources. 3 of those texts are Claude's own notes of a page: the UN's tables, the clock and India's release. The other 32 claims rest on this museum's own records, so it had the passage the checker had quoted. It supported 55, supported 6 in part and did not support 34. Claude read those 40:

- 37 are this museum's own lines, which no outside source states: sums, labels, a verdict, its records and the wording of the title. The sums were done again and came out the same. On the title, DeepSeek wrote that the sources give 2 estimates of when the world reached 8 billion, not a claim that it passed 8 billion twice. The title was kept.
- 2 it got wrong. On the status line it wrote that no source states 26 September 2023. The bureau's article says September 26 and is dated 9 November 2023, and DeepSeek read it that way in 4 other claims. On the United States it gave the UN's total to the bureau. In another claim it matched the same figure to the UN.
- 1 changed the exhibit. The closing note said that for 1 July 2026 both institutions round to 8 billion. Neither does. It is the 2 totals that do, when this museum rounds them. The line was reworded, and round 8 of the fact-check came after it.

The checker had passed that line in all 7 rounds, and noted each time that "both figures" would be more exact. Claude left it as it was. DeepSeek did not pass it. It also wrote that both round to 8.3 billion. The bureau's total rounds to 8.2.

## The label

At 15:14 I told Claude to publish everything, and to say clearly on the page that Claude Code made the exhibit in the browser with minimal human input and picked the story itself. Claude wrote the label. Its first version said Claude had opened 4 pages, when it had read figures off 4 and opened more. It also said I had asked for an exhibit made in the browser, when I had asked for something fetched through one. Both lines were reworded before anything was published.

## Where 14 hours went

The commit was made at 15:30:56 by Claude Haiku 5.5. The deploy ran from 15:32:33 to 15:33:33. That is 14 hours and 33 minutes after my message.

The session stopped 4 times on a usage limit and stayed stopped until I told it to go on, for 12 hours and 22 minutes in total. The other 2 hours and 11 minutes covered all 8 exhibits, the new check, and 8 minutes in which it had asked whether to publish and I had not answered.

## What I did

- 1 message asking for the exhibit.
- 4 messages telling Claude to continue.
- 1 message telling it to publish and to add the label.
- 1 message, 13 seconds before the deploy started, asking for the models and the cost on the page as well. Those lines came later.

That is all 7 up to the page going live. None of them names a source or a figure, or comments on the draft. The session ran in Claude Code's [auto mode](https://code.claude.com/docs/en/permission-modes), in which a second model reviews actions in my place.

At 15:48 I asked for this article. At 23:41 I told Claude to continue once more. On 24 December I approved this article, asked for the DeepSeek review, topped up the account and told Claude to continue twice. At 08:30 I told it to finish the checks, and at 08:33 to publish.

## What it cost

| Work | Model | Cost |
|---|---|---|
| Research, brief, corrections, label | Claude Opus 5.6 | $7.71 or $10.48 |
| Draft | Claude Opus 5.6 | $0.65 |
| Page and chart | Claude Sonnet 5.5 | $0.18 |
| Fact-check, 5 rounds | Claude Opus 5.6 | $11.92 |
| Commit and deploy, 8 exhibits | Claude Haiku 5.5 | $0.01 |
| Total | | $20.46 or $23.23 |

The rows add up to 1 cent more than the total. That is rounding.

These are API list prices on 23 December, an estimate and not a bill. The first row has 2 figures because 1 session worked on 8 exhibits. $7.71 is this exhibit's share split by judgement, request by request. $10.48 is the share split by how often each request names it. Checking cost 18 times what drafting did. Work after publication is not counted, and this article and the DeepSeek review are part of that.

## What is missing

- The DeepSeek review came 10 hours and 38 minutes after the page went live, not before.
- The checker is the same model as the writer, so it may misread a source the same way.
- 1 checker did all 10 rounds. It was sent back in each time, not replaced, and some of the lines it passed are its own wording.
- The checker opened none of the 4 pages Claude read figures off. The clock's page refused it 3 times, and it did not ask for the other 3. For the UN's totals for the 5 countries, and for the year of India's last census, it had only Claude's own notes. On 24 December, for this article, Claude compared the 14 different UN totals it had read with the data file on the UN's site. 7 are the same. In the other 7 the page has 1 person more than the file.
- The transcripts are not public. The steps and times taken from them are.
- The clock has moved on, so the reading cannot be repeated. The sum behind it can.

## The files

They are in [reports/035-world-population/](https://github.com/betan90/rounding-errors/tree/main/reports/035-world-population): what was read in the browser and the pictures of the clock, the comparison with the UN's file, the brief, the prompt and the 3 versions of the draft, every round of the fact-check, DeepSeek's review and what became of each claim it did not support, the token counts and prices, and the steps above with their times.

3 hooks kept part of the record without being asked. 1 saves the brief, the prompt and every version of a draft. 1 stamps each fact-check report with the time it was written. 1 logs each agent's model, effort, seconds and tool calls, in reports/model-log.jsonl.
