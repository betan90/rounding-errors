---
title: "23 exhibits in 5 months, then 7 in 6 days"
date: 2026-12-22
teaser: "Method · since 11 December a Claude Duet chat pitches, checks and builds the exhibits, and publishes each on my yes. What it does each night, what broke, and what still waits for me"
disclosure: "Built with Claude Duet, because free credits. Claude Duet also pushed it live, after I said yes in the chat. Drafted with AI (Claude, in Claude Duet), from this repository's git history, exhibits 024 to 030 as published, the fact-check reports in reports/026-mexico-homicides/ to reports/030-pitch-audit/, and CLAUDE.md. The nightly routine's stored instructions, its pitch posts and the chat's task notes are in the Claude Duet chat and are not public. Every date and figure in this note was checked against those records on 21 December 2026. The fact-checker agent's instructions were run on this note on 21 December 2026, before publication, and its findings were applied. The DeepSeek second opinion did not run on this note. Editorial voice and errors are mine. Corrected on 23 December 2026: it said the ministry's length for the Spain and Portugal border was newer than the yearbooks', which nothing shows. Updated on 24 December 2026: DeepSeek has since reviewed the 7 exhibits. Corrected on 29 December 2026: it gave the Bangladesh rounding as $5 million, which is half of the change from pitch to title."
---

## The setup

Exhibits 001 to 023 took me from 11 July to 10 December. On 11 December I asked Claude Duet, a Claude app, to propose a new exhibit every day. It set a routine for 20:38 Singapore time. Each night it reads this site, searches for a gap with an institutional paper trail, writes the full draft as a document, and posts a pitch of about 60 words in the chat. If 7 pitches in a row get no reply, it pauses itself. Most mornings, a brief in the same chat suggests which draft to take.

When I answer a pitch, a separate Claude session takes the draft. It checks each figure at its source, says in the disclosure where that is not the primary, rewrites what fails, commits to a cloud copy of this repo, and publishes when I say so. Sometimes I say so before reading the page: 028 to 030 went live on a 3-word reply, after the fact-check had run on each. The repo's agents do not run there as they do on my laptop, so the model log has no entries for these exhibits. Each carries the claude-duet tag instead. Exhibits 024 to 030 went live between 13 and 18 December.

## What the checking changed

3 of the 6 pitched headline figures changed before publication. Exhibit 030 lists them. 1 was the museum's own rounding, $5 million too low in the pitch and $5 million too high in the title. The largest was the Spain and Portugal border gap, pitched at 27 km and published at 85 km, because the published exhibit uses the Spanish foreign ministry's length, not the one in the statistics office's yearbooks.

From 026 onward the session also ran the fact-checker agent's instructions as a subagent of its own. Every exhibit it checked had wording fixed. On 026 it ran after the page was live, and its fixes went up the same day.

## What broke

- **Mexico:** gob.mx refused the session's browser, so I downloaded the SESNSP's PDF of prosecutors' figures and sent it in the chat.
- **DeepSeek:** the second opinion needs a key in a .env file on my laptop, which the repo does not track. It ran on none of the 7 before they went live. On 24 December it ran on all 7.
- **The clock:** the hook that stamps each fact-check report with the time it really ran fires only when an agent named fact-checker stops in Claude Code on my laptop. In Claude Duet the check runs under another name, so its reports keep the time the session typed. 030's says 14:30 UTC. It was committed at 14:05 UTC.
- **Numbering:** Germany was pitched as 028 and published as 027, so Spain and Portugal took 028.

## What I still do

I approve every publish. I also approved installing the site's packages before a build and, again on 18 December, push access to this repo. 3 drafts, 031 to 033, were waiting on me as this was written, on 21 December.

This week I asked whether it could publish without me. It does not. Claude Duet waits for my yes before anything goes public, and this repo's CLAUDE.md has said "Publishing is always gated by a human" since 17 July. This note went up the same way: drafted, checked, shown to me, published on a yes.
