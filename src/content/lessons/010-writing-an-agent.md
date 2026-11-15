---
title: "Writing an agent: rules in a file, not a prompt"
lesson: "010"
feature: "Subagents"
status: "in use"
verdict: "works, but simpler would do"
simpler: "A general-purpose agent handed the same rules in a prompt drafted and checked the first 7 lessons, and its check found 6 wrong claims. The agent files keep those rules in 1 place; they have not yet done anything the prompts did not."
date: 2026-11-15
teaser: "An agent file is a header and a set of instructions that a fresh Claude starts from. This repo wrote 2 for its lessons, from rules that had been living in prompts"
checkedOn: { claudeCode: "2.1.325", date: 2026-11-15 }
livesIn:
  - path: ".claude/agents/lesson-drafter.md"
    what: "Drafts 1 lesson from a brief; may run only the house-rules check"
  - path: ".claude/agents/lesson-checker.md"
    what: "Checks a drafted lesson against the documentation and the repo; has no Edit tool"
  - path: "reports/lessons/2026-11-14-brief.md"
    what: "The brief for lessons 001 to 007, with the drafter rules at its top"
  - path: "reports/lessons/2026-11-14-fact-check.json"
    what: "The general-purpose check of lessons 001 to 007: 122 claims"
  - path: "reports/lessons/2026-11-14-brief-008-012.md"
    what: "The brief for lessons 008 to 012, and the record of the no-restart observation"
sources:
  - text: "Claude Code docs: Subagents (required fields, fresh context)"
    url: "https://code.claude.com/docs/en/sub-agents"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026, fetched again for the check on 15 November, and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. The feature was added to the repo that day to write the lesson. Editorial voice and errors are mine."
---

## What it is

An agent file is a markdown file that defines a subagent: a separate Claude the main conversation hands 1 job to. The file has a header of settings between `---` lines, then the instructions the agent works from.

Only 2 header fields are required: `name` and `description`. Lesson 002 covers the rest. The instructions matter more than the header, because of 1 line in the documentation: "Each subagent starts with a fresh, isolated context window. It doesn't see your conversation history." Whatever the agent must know or refuse to do has to be written in its file or in the message that launches it.

## What it does here

On 14 November 2026, to write this lesson, the repo added 2 agent files, bringing it to 8: `.claude/agents/lesson-drafter.md` and `.claude/agents/lesson-checker.md`. Both are on `opus`. The drafter also sets `effort: medium` (lesson 008).

| Agent | Tools |
|---|---|
| lesson-drafter | Read, Write, Edit, Glob, Grep, Bash |
| lesson-checker | Read, Grep, Glob, WebFetch, Bash, Write |

Each design choice is a line in a file.

The description is written for the session that launches the agent. It says what the job is, gives a phrase to ask for it, and says what the agent will not do. The drafter's: "Trigger for "draft lesson 009 from the brief". Writes one markdown file in src/content/lessons/; never builds or publishes."

The drafter distrusts its input. Its file says: "Check every repo claim in the brief against the file before you write it. The brief is the input most likely to be wrong. Report each brief fact that the files do not support."

The checker distrusts the drafter's input too: "Do not accept the brief in reports/lessons/ as proof". A page it cannot load is "UNCHECKED, never SUPPORTED". It opens with "You did not write the lesson and have no reason to defend it", and its tool list has no Edit. Its only write is a JSON report.

The drafter has Bash for 1 command: `node scripts/check-house-rules.mjs <your file>`, which its file calls "the only command you run". That limit is a sentence. The `tools` line grants Bash whole.

This is the shape lesson 002's exhibit agents already had. `src/data/methodology.mjs`, era "The agent kit": "A fact-checker that didn't write the draft has no reason to defend it."

Both agents became available to the running session once the files were written, with no restart. That was observed on Claude Code 2.1.318, and `reports/lessons/2026-11-14-brief-008-012.md` is the record. Their first job is drafting and checking lessons 008 to 012, this one included. A lesson cannot report its own check, so there are no results to show yet.

## What went wrong

The rules in these files were not invented for them. Lessons 001 to 007 were drafted and checked by general-purpose agents, Claude Code's built-in kind with no file of its own, handed the rules in a prompt: the drafter rules sit at the top of `reports/lessons/2026-11-14-brief.md`, and `reports/model-log.jsonl` logs those runs as `"agent":"general-purpose"`. The check, `reports/lessons/2026-11-14-fact-check.json`, covered 122 claims. 6 in the lessons were NOT SUPPORTED: 4 about this repo, 2 about what the documentation says. A 7th was a wrong price in `scripts/compare-drafts.mjs`.

The repo ran 4 to 2 against the documentation. The drafter's file says the brief, which is where the repo facts arrive from, is the input most likely to be wrong.

## Try it

Copy a header into `.claude/agents/<name>.md` in your own repo. This one is `.claude/agents/lesson-checker.md`:

```markdown
---
name: lesson-checker
description: Use this agent to fact-check a drafted Rounding Errors lesson against the live Claude Code documentation and this repo's files before publishing. Trigger for "check lesson 009". Read-only on the lesson; its only write is a JSON report in reports/lessons/.
tools: Read, Grep, Glob, WebFetch, Bash, Write
model: opus
---
```

Change the name and description to 1 job of yours, and cut the tools to what it needs. Below the closing `---`, write the instructions in this order: what the agent is, what it must read first, what it must not trust, and what it hands back. It starts with none of your conversation, so anything you would have said out loud goes in the file.
