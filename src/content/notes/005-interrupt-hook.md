---
title: "The new hook for a stopped turn does not say which agent stopped"
date: 2026-12-09
teaser: "Method · Claude Code 2.1.335 added an Interrupt hook. Tested here, it fired once for the session and named no agent. The record of a stopped agent was already in its transcript"
disclosure: "Drafted with AI (Claude, in Claude Code), from the test scripts and everything the hook received, saved in reports/interrupt-test/, from reports/model-log.jsonl and scripts/log-models.mjs, and from Claude Code's changelog and hooks reference, both linked below and read on 8 December 2026. Home folders in the saved files are shortened to ~. Every figure in this note was checked against those files. Editorial voice and errors are mine."
---

## The gap

Exhibit 020's fact-check took 4 rounds, and round 3 was launched 3 times. The first 2 runs stalled and were stopped; the third finished. The model log listed all 3 the same way, because nothing in it could say a run had been stopped, and the panel at the foot of the 020 page did the same.

## What changed in Claude Code

Version 2.1.335 added, in the [changelog](https://code.claude.com/docs/en/changelog)'s words, "an `Interrupt` hook event that fires when a turn is interrupted and says whether a person, another session or the system stopped it". On 8 December the [hooks reference](https://code.claude.com/docs/en/hooks) did not list it among its events. So it was tested.

## The test

The session doing the work ran Claude Code 2.1.333, which predates the event. The tests ran instead as headless sessions on 2.1.337, the version installed, each started by a script with 1 hook added: on Interrupt, save what arrives. The scripts, the hook and what it saved are in reports/interrupt-test/.

- Run 1 asked for a 60-second wait in the shell. The model ran the command in the background and ended its turn before the stop arrived. Nothing was interrupted and the hook did not fire.
- Run 2 asked for a 3,000-word essay and was stopped by its script 6 seconds after it started. The hook fired once.
- Run 3 asked a subagent for the essay and was stopped by its script 12 seconds after the subagent was launched. The hook fired once.

Both calls carried the same 3 event fields, `"source": "user"`, `"reason": "stop"` and `"via": "client"`, beside the session id, the transcript path, the working folder, a prompt id, the permission mode and the effort. Nothing names an agent. In run 3 a subagent was working when the session stopped, and the 1 call the hook received was the session's.

## Where the record already was

A stopped run's transcript ends on a line Claude Code writes in the user's name. The subagent in run 3 ends on "[Request interrupted by user]", and its session on "[Request interrupted by user for tool use]".

The line is written whoever did the stopping. On 8 December, in this repo, the main session stopped a background agent with its TaskStop tool. No person touched it. Its transcript ends "[Request interrupted by user]". So do both stalled 020 runs, on lines dated 2 and 3 December. The 6 endings are in reports/interrupt-test/transcript-endings.jsonl.

So scripts/log-models.mjs now reads that line. A run whose transcript ends on it gets `"ended": "interrupted"` in the model log, beside the API errors it already marked, and the exhibit page says "stopped before it finished". Re-read against every transcript still on disk, the log changed in 2 existing rows: the 2 stalled round 3 runs of exhibit 020. It also gained the test agent above, marked the same way. A second test agent, whose wait command was refused before it ran, finished normally and is logged as an ordinary run, under the task it was given: "Interrupt hook test 2: stopped subagent".

## What the hook is for

It reports on the session. A script that needs to know a turn was stopped, and by what route, gets that. It does not report on the agents inside the session, and a log of agent runs is what this repo keeps. Nothing here uses it.
