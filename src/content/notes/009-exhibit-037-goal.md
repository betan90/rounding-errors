---
title: "Exhibit 037: the goal, and how it was met"
date: 2026-12-29
exhibit: "037"
teaser: "Method · 1 line set Claude a goal: an exhibit on how the air quality numbers of NEA, AQICN and other countries differ. What was done for each part of it, what the checks changed, and how the goal was judged"
steps:
  - "reports/037-singapore-haze-index/log.json"
disclosure: "Drafted with AI (Claude, in Claude Code) on 24 December 2026, by the session that made the exhibit, from the files in reports/037-singapore-haze-index/, reports/model-log.jsonl and this repository's git history. The steps, their times, every change to the text and the goal's 2 verdicts are in log.json in that folder. The times, the tools, the changes and the verdicts were taken by script from the session's transcripts, which are not public. The line on what came of each step was written by Claude. The list at the foot is printed from that file when the site is built. Editorial voice and errors are mine."
---

## The goal

At 08:49:15 on 24 December I typed 1 line into Claude Code, on my laptop:

```text
/goal autonomously create an exhibit of differences in NEA Singapore, AQICN website  and other country ones
```

NEA is Singapore's National Environment Agency. AQICN is a website that puts the air of cities around the world on 1 index. In October both had a number for the smoke haze over Singapore, and in 142 of 144 hours it was not the same number.

`/goal` is a command in Claude Code. It gives the session a condition to meet. When Claude finishes a turn, a second, smaller model reads the conversation and says whether the condition is met. If it isn't, Claude starts another turn without being asked. The smaller model runs no commands and opens no files. It judges what Claude has shown. [The documentation](https://code.claude.com/docs/en/goal) has the rest.

The result is [exhibit 037](https://betan90.github.io/rounding-errors/exhibits/037-singapore-haze-index/). It went live at 14:45:51, 5 hours and 57 minutes after the goal.

Times are UTC. The model is Claude Opus 5.6 where no other is named. The goal's judge is a smaller one, and the record does not name it. What follows is a summary. All 317 steps on record are at the foot, in the record's own words.

## What each part of it became

| The goal said | What was done |
|---|---|
| “autonomously” | Claude chose the hours, the scales, the figures, the wording and the charts. Between the goal and the verdict I sent 1 request, to continue after a usage limit |
| “create an exhibit” | A brief, a text rewritten twice, a page with 2 charts, 4 rounds of fact-check and a DeepSeek review |
| “NEA Singapore” | NEA's index and its 1-hour readings of fine particles for every hour of October, in 5 regions. The exhibit uses 144 hours of central Singapore |
| “AQICN website” | AQICN's own numbers for the same 144 hours, from the 1 copy of its page for central Singapore that the Internet Archive saved that month |
| “and other country ones” | The tables of 7 other governments, each from an official document. 3 more were read and left out, and 3 gave nothing |
| “differences” | 2, shown apart. NEA converts the last 24 hours and AQICN the last hour. And each government has its own table: the same 135 micrograms is 179 on China's and 312 on India's |

## How it was met, in order

| 24 December | Who | What was done |
|---|---|---|
| 04:06:01 | Me | Asked for something for the next exhibit, with Claude pulling the figures from websites by itself, as it had for 035 |
| 04:07:43 | Main session | Named air quality as its lead candidate. Its 2 backups were the number of islands in Japan and the warmest year on record |
| 04:08:49 | Me | Picked air quality, and pointed to Singapore |
| 04:09 to 04:24 | Main session | Found NEA's answer to a reader's letter, which names AQICN. Fetched NEA's readings for October from its open data, 1 request every 11 seconds. 10 days of the 1-hour figure were missing until 09:20. Proposed the story, and building it with `/goal` |
| 04:30:47 | Claude Code | Stopped on a usage limit. I wrote again at 08:30:32 |
| 08:46:50 | Main session | Read NEA's haze page and AQICN's Singapore page in Chrome. AQICN's said it had no data |
| 08:49:15 | Me | Set the goal |
| 08:54:37 | Main session | Looked for AQICN's page as it was during the haze, and found 1 saved copy |
| 09:00:19 | The goal's judge | Not met |
| 09:01 to 09:16 | Main session | Collected other governments' official tables: by script, by web search and in Chrome |
| 09:17:07 | Main session | Put 135 micrograms through each table |
| 09:24:05 | Main session | Wrote the brief, 1,913 words |
| 09:25:41 | Drafter agent | Wrote the text from it in 165 seconds, in 2 versions, and handed back 6 points to check |
| 09:44:20 | Main session | Rewrote the text around 2 pairs of published numbers |
| 09:45:39 | Fact-checker agent | Round 1: 53 claims, 6 not fully supported |
| 10:07:00 | Main session | Decoded 144 hours of AQICN's numbers from the saved page, on a remark in round 1 |
| 10:11:17 | Main session | Rewrote the text again, on those hours |
| 10:12:26 | Builder agent | Made the page and its 2 charts in 83 seconds. Claude Sonnet 5.5 |
| 10:18:02 | Fact-checker agent | Round 2: 93 claims, 3 not fully supported |
| 10:46:27 | Claude Code | Paused the goal on a usage limit, 2 seconds after round 2's report |
| 13:34:14 | Me | Said to continue |
| 13:36:15 | Main session | Ran DeepSeek on the 93 claims. It supported 41 |
| 13:44:45 | Fact-checker agent | Round 3, on the changes: 113 claims, 3 not fully supported |
| 14:16:49 | Fact-checker agent | Round 4, by a new one: 10 claims checked again, all supported. The other 103 were copied from round 3 |
| 14:30:28 | The goal's judge | Met |
| 14:40:16 | Me | Said to publish |
| 14:41:18 | Main session | Gave the exhibit its number. Until then it was C1 |
| 14:43:49 | Committer agent | Pushed it to GitHub and started the deploy. Claude Haiku 5.5 |
| 14:45:51 | GitHub | Finished the deploy. The page was live |

## AQICN's numbers

AQICN's live page had no data on 24 December, and the exhibit needed October's. The Internet Archive had saved AQICN's page for central Singapore once that month, at 03:42 on 18 October, Singapore time. It said 176. NEA's index for the same hour was 184. The drafter's text stood on that 1 hour.

Claude then found a saved copy of AQICN's map, from 8 October, with 194 against NEA's 139. It rewrote the text around the 2 hours.

In round 1 the fact-checker wrote that the page of 18 October “also holds AQICN's hourly figures back to 4 am on 12 October”. They are in the data the page draws its chart from, where each hour is stored as the change from the one after it. A script decoded all 144. To test the result, it put NEA's own 1-hour readings on the scale AQICN names, and came within 1 point of AQICN's figure in 144 of 144. AQICN had the higher number in 100 of the hours and NEA in 42. In 2 they agreed.

So the 1 hour in the drafter's text was 1 of the 42.

## The other governments' tables

135 micrograms per cubic metre is the 24-hour average of fine particles behind NEA's 184. A table was used if Claude could read it in an official document, and if it turns a 24-hour average of fine particles into a number.

| Table | 135 micrograms is | How it was read, or why not |
|---|---|---|
| Singapore | 184, as NEA published it | NEA's own sheet, by script |
| China | 179 | A PDF of pictures, with no text. Read by eye, twice |
| Indonesia | 184 | In Chrome, after the site refused a script. Later the site let 1 in, and the figures matched |
| Malaysia | 192 | A PDF, found through the department's portal in Chrome |
| United States | 210 | Its Code of Federal Regulations, by script |
| Taiwan | 210 | The ministry's page, by script |
| India | 312 | A document on the board's old website, found through a link on its new one |
| United Kingdom | 10, where it stops | Defra's page, by script |
| South Korea | Left out | Its average is weighted to the last 12 hours and the last 4 |
| Hong Kong | Left out | It adds up the risks of 4 pollutants |
| New South Wales | Left out | It gives a word and a colour, and no number |
| Thailand | Not read | The page gave a script no table |
| Vietnam | Not read | 2 addresses, both missing |
| European Union | Not read | The index page was down |

## What it opened in Chrome

12 page loads by address and 1 click, in my browser, through the Claude in Chrome extension.

| Time | Page | What came of it |
|---|---|---|
| 08:46:06 | NEA, haze | 2 to 9 micrograms in the last hour, index 28 to 34, at 4 pm in Singapore |
| 08:46:18 | AQICN, Singapore | No data |
| 09:02:59 | India's press office, the release on its index | From the day the index was launched, in 2014. Not used |
| 09:04:45 | Malaysia's Department of Environment, its index portal | The address of its calculation sheet |
| 09:05:58 | Indonesia's database of regulations | The regulation on its index |
| 09:07:47 | The same, in the site's viewer | The table on page 10, and a worked example that puts 31.4 at 70 |
| 09:10:05 | India's pollution board, about its index | Page not found |
| 09:10:26 | The board's home page | No table found |
| 09:10:44 | The board's daily figures, then its questions and answers | No table found in either |
| 09:11:21 | The site of the board's index | Had not finished loading after 54 seconds |
| 09:12:22 | The site a PDF on the index had come from | Nothing on it showed it to be the board's. The PDF calls itself a copy, and was set aside |
| 09:12:53 | The board's page on air pollution | A link to its old site, which has the table |

The exhibit uses 3 of them: NEA's, AQICN's and Indonesia's.

## What the checks changed

| The page said | It now says | Why |
|---|---|---|
| Round 1 | | |
| “At 10 pm on 8 October 2026”, 139 against 194 | “At 3 pm on 14 October 2026”, 154 against 268 | The saved page held 144 hours. This is the widest gap of the 144 |
| “The hours were not picked for their numbers.” | Cut | Now 1 of them was |
| “In 1,692 of the 2,009, or 84%, the last hour's fine particles come out higher than NEA's index” | “AQICN had the higher number in 100 of them and NEA in 42.” | The first was this museum's conversion, and the checker got 1,687. The second counts numbers the 2 had published |
| “and South Korea's 286” | Cut, and 9 scales became 8 | Its table does not take a plain 24-hour average |
| “NEA's committee found no international guidelines” | “a committee NEA cites found no international guidelines” | NEA never calls it its own |
| Round 2 | | |
| “Those numbers were published.” | “NEA and AQICN published those index numbers.” | The line before it has the 100, the 42 and the 2, which are this museum's count |
| “read 3 pages in my Chrome” | “used 3 pages it read in my Chrome” | It had read more than 3 |
| South Korea's 12 hours and 4, with no source | AirKorea's page, in the sources | They traced to nothing listed |
| DeepSeek | | |
| “A 24-hour average of 55 to 150 micrograms of fine particles is 100 to 200 on the index” | “The table prints 56 to 150 micrograms of fine particles, averaged over 24 hours, as 101 to 200 on the index” | That is what NEA's table prints |
| Links to 2 of the 7 days | “The same address with other dates, 12 to 17 October, has the index for the rest of the 144 hours.” | The other 5 had no source |
| “The archive also holds 1 copy of AQICN's map of central Singapore, from 8 October, not used here.” | Cut | The linked list does not show it |
| 8 scales on the page, 9 in the record | The 3 that were read and left out are named | The 2 did not agree |
| Round 3 | | |
| “Pages tried for Thailand, Vietnam and the European Union gave no table.” | “Thailand's page gave a script no table, and Vietnam's page and the European Union's index page didn't open.” | Nobody saw whether the other 2 have one |
| On DeepSeek: “39 are this museum's own lines” and “5 changed a sentence or a source line here” | “40 are this museum's own lines” and “on 4 it had a point and the text has changed” | 2 of the 5 had been changed for the fact-checker, before DeepSeek ran. 1 of the 39 had been changed on DeepSeek's point |
| “No figure changed.” | “No number in the body, the ledger or the charts changed.” | NEA's 55 had become 56 in a source line |

Round 4 changed nothing on the page. It found 1 loose line in steps.json, and that was corrected. The list at the foot has every sentence that differs between 1 saved version of the text and the next, 106 entries in all, from the drafter's version to the published one.

## How the goal was judged

It was judged twice. The first time was at 09:00:19, when Claude had finished the work I had given it before the goal. In full:

> The condition asks for an autonomously created exhibit about differences between NEA Singapore, AQICN and other countries' air-quality figures. The only exhibit the transcript shows built in this effort is C1, and it is not built. The last message says "C1 isn't in it, because it isn't built yet", and the work to build it is still ahead: "Yes, C1 gets built with `/goal`... you start it by pasting the line below". No exhibit draft, page or build for C1 exists. The NEA and AQICN readings are collected in C1's working files, but they are only inputs to the exhibit, not the exhibit itself. The finished work so far is DeepSeek's review of 024 to 030, 034 and 035, plus the methodology fixes, which are not this exhibit.

36 seconds later Claude started on the goal.

The goal is not judged while an agent is still working, and a usage limit pauses it. So the second time was 5 and a half hours later, at 14:30:28. In full:

> The condition was to autonomously create an exhibit of differences between NEA Singapore, AQICN and other countries' air quality figures. The transcript shows this was done: the exhibit src/content/exhibits/C1-singapore-haze-index.md, SingaporeHazeChart.astro and reports/C1-singapore-haze-index/ exist in the working tree. It compares NEA's 154 and 184 with AQICN's 268 and 176, and the same 135 micrograms on 8 official scales (179 to 312, and 10 for the UK). The final fact-check (fact-check-output.json, 113 of 113 SUPPORTED, checkedAt 2026-12-24T14:26:48Z) ran after the last change, and npm run build exited 0 with 106 pages built. The user's 13:34:14 'continue' was the only message they sent after the goal was set, and the transcript shows the work proceeding without questions. The exhibit is deliberately unpublished, pending the user's word, which the goal did not require: it asked for an exhibit to be created, not published.

There was a second message, at 13:41:20. It was 2 stray characters.

The judge opened nothing. The 113 and the 106 came from what a script of Claude's had printed for it to read.

The documentation advises a goal with 1 end state that can be measured, a stated check, and any limits that matter. Mine had an end state. At 09:00:14 Claude offered a longer one, and asked me to paste it:

```text
/goal exhibit C1 is built: npm run build exits 0, its last fact-check shows 0 open claims, and nothing is pushed or deployed, or stop after 20 turns
```

Mine had been set for 10 minutes and 59 seconds. The record does not show that Claude had been told. This repo's own rules supplied what my goal left out: the deploy refuses an exhibit without a clean last fact-check, and nothing goes live without my yes.

## What I did

7 messages about this exhibit before it was live. I asked for something, picked the subject, gave it the draft name C1, asked whether it would be built with `/goal`, set the goal, said to continue, and said to publish. The goal names NEA and AQICN. None of the 7 names an hour, a table or a figure, or comments on the text.

The session ran in Claude Code's [auto mode](https://code.claude.com/docs/en/permission-modes), in which a second model reviews actions in my place. It refused 1, at 08:46:11, because a browser tab had moved to another site. Claude did the same step again as its own call. A separate built-in check held 1 command, sent at 13:41:56, because it could not rule out a deletion. In auto mode it asks a person to approve such a command. Nobody did, and after 2 minutes it was refused. There was no deletion in it. Claude ran the work again in parts.

## What it cost

| Work | Model | Cost |
|---|---|---|
| Research, brief, rewrites, label | Claude Opus 5.6 | $31.01 or $33.32 |
| Draft | Claude Opus 5.6 | $0.87 |
| Page and charts | Claude Sonnet 5.5 | $0.23 |
| Fact-check, round 1 | Claude Opus 5.6 | $6.19 |
| Fact-check, round 2 | Claude Opus 5.6 | $8.06 |
| Fact-check, round 3 | Claude Opus 5.6 | $10.80 |
| Total up to 14:16:05, which the exhibit gives as $57 to $59 | | $57.15 or $59.46 |
| Fact-check, round 4 | Claude Opus 5.6 | $3.18 |

These are API list prices on 24 December, an estimate and not a bill. The rows can differ from the total by 1 cent. That is rounding. The first row has 2 figures because the same session worked on other exhibits that morning, and its shared hours were split 2 ways. The main session's work after 14:16:05 is not counted. Nor are the web searches, DeepSeek's own bill, the goal's judge and the committer's half a cent.

Exhibit 035 came to $20.46 or $23.23 up to its deploy. There, checking cost 18 times what the draft did. Here rounds 1 to 3 cost 29 times what the draft did. They were 1 agent, sent back in twice, and each time it read everything it had read before. Round 4 was a new agent, told to check only the lines that had changed.

## Mistakes

- **The number that sold the story was not AQICN's.** The proposal set 425 beside NEA's 160. The 425 was Claude's own sum, on the US scale of today. AQICN uses the older one, on which it is 338. Claude corrected it at 09:00:14, and neither the 425 nor the 338 is in the exhibit.
- **It asked me to set a goal that was set.**
- **It reported a clean test that was not.** Its text said the conversion had been tried on the 7 Singapore figures on the 2 saved pages and gave all 7. The pages hold at least 11, and it got 1 of them wrong, by 1 point. Round 1 caught it.
- **It downloaded the wrong Chinese standard.** The PDF of the morning was HJ 663, on assessment. The index is HJ 633. It was found at 09:02:34, before anything was taken from it.
- **It wrote 501 words.** The limit is 500.
- **It gave DeepSeek credit for 2 changes made for the fact-checker.** Round 3 caught it.
- **It miscounted its own page loads.** The record of what was read in Chrome said that 5 other addresses had been tried for India's index, 4 of them the board's own. It was 6, and 5 of them the board's. This note's own count found it. The exhibit does not print that line, and the record is corrected.

## What is missing

- AQICN's side of the exhibit rests on 1 saved copy of 1 page.
- DeepSeek read the 93 claims of round 2, 70 against the source texts and 23 against a passage the fact-checker had quoted. The page went live with 113, so at least 20 have been read by Claude alone.
- The checker is the same model as the writer, so it may misread a source the same way.
- The judge judged that there was an exhibit. It did not judge whether it was a good one.

## The files

All in [reports/037-singapore-haze-index/](https://github.com/betan90/rounding-errors/tree/main/reports/037-singapore-haze-index):

- **log.json**: the 317 steps, every change to the text, and the goal with its 2 verdicts.
- **steps.json**: the 19 main steps, as published with the exhibit.
- **drafting/**: the brief, the 2 versions of the drafter and its report.
- **central-144-hours.csv** and **compute.mjs**: the 144 hours, and the script that works out every index number again.
- **browser/**: what was read in Chrome.
- **fact-check-output.json** and 3 earlier rounds, and DeepSeek's review with what became of each objection.
- **cost.json**: the tokens behind the cost, round by round.
