---
title: "Agent settings: effort in the file, not the request"
lesson: "008"
feature: "Subagents"
status: "in use"
verdict: "works, but simpler would do"
simpler: "The 1 sentence in CLAUDE.md that told the main session to launch these agents at medium did the same job from 30 October: all 3 researcher and drafter runs after it were launched at medium. The setting in the file removes the remembering, and the log cannot yet show it doing anything: the lesson-checker, which sets no effort, ran at medium on 15 November."
date: 2026-11-15
teaser: "An agent file's header can fix how hard the agent works, what it remembers and how long it runs. This repo set 1 of those, on 3 agents, 15 days after a research run went 39 minutes at max."
checkedOn: { claudeCode: "2.1.325", date: 2026-11-15 }
livesIn:
  - path: ".claude/agents/exhibit-researcher.md"
    what: "Sets effort: medium, added 14 November 2026"
  - path: ".claude/agents/exhibit-drafter.md"
    what: "Sets effort: medium, added 14 November 2026"
  - path: ".claude/agents/lesson-drafter.md"
    what: "Written 14 November 2026 with effort: medium"
  - path: ".claude/agents/fact-checker.md"
    what: "No Edit tool and no memory"
  - path: ".claude/agents/lesson-checker.md"
    what: "No Edit tool and no memory"
  - path: "CLAUDE.md"
    what: "Says which 3 agent files carry the effort, and when to pass one at launch"
  - path: "reports/model-log.jsonl"
    what: "1 line per agent run, with the effort each turn ran at and any effort named at launch"
  - path: "src/content/notes/003-research-time.md"
    what: "Note 003: the 39-minute research run"
updates:
  - date: 2026-12-09
    text: "The exhibit-researcher's tools line also names mcp__pdf-text__pdf_text, a tool from the repo's first MCP server, which reads a PDF."
    lesson: "013"
changed:
  - version: "2.1.317"
    text: "Changed subagents and teammates on a different model from the main conversation to use that model's saved effort level or its default, instead of the session's effort level"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.316"
    text: "Added `CLAUDE_CODE_SUBAGENT_EFFORT` to set the effort level subagents run at when nothing else names one, instead of inheriting the session's"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.295"
    text: "Changed subagents to preload at most 32 skills from the `skills` field, each once; a subagent with the Skill tool can still invoke the rest"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: Subagents (the effort, memory, maxTurns and isolation fields; effort at launch; which effort wins)"
    url: "https://code.claude.com/docs/en/sub-agents"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026, fetched again for the check on 15 November, and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. The feature was added to the repo that day to write the lesson. Editorial voice and errors are mine."
---

## What it is

A subagent is a separate Claude that the main conversation hands 1 job to, defined in a markdown file: a header of settings, then its instructions. This lesson covers 4 of those settings: `effort`, `memory`, `maxTurns` and `isolation`.

`effort` is the "Effort level when this subagent is active", 1 of `low`, `medium`, `high`, `xhigh` or `max`. The documentation names 4 places that set it. Highest first: the `CLAUDE_CODE_EFFORT_LEVEL` environment variable; an `effort` passed when the agent is launched, which "overrides the `effort` field and stays in effect when the subagent is resumed"; the `effort` field in the file; the session's level. The session's level reaches a subagent only on the main conversation's model. On another model, the documentation says: "To choose its level, set the `effort` field."

`memory` takes `user`, `project` or `local` and "Enables cross-session learning". With `project`, the agent keeps files in `.claude/agent-memory/<name-of-agent>/`, and its system prompt includes "the first 200 lines or 25KB of `MEMORY.md`" from there. It comes with tools: "Read, Write, and Edit tools are automatically enabled so the subagent can manage its memory files."

`maxTurns` is the "Maximum number of agentic turns before the subagent stops." `isolation: worktree` runs the agent in "a temporary git worktree, giving it an isolated copy of the repository".

## What it does here

On 14 November 2026, to write this lesson, 3 of the 8 agent files got `effort: medium`. `.claude/agents/exhibit-researcher.md` and `.claude/agents/exhibit-drafter.md` had the line added; `.claude/agents/lesson-drafter.md` was written with it. The researcher and the drafter no longer follow the session. The other 5 (auditor, committer, fact-checker, lesson-checker, site-builder) set no effort, so they still do.

Before that day the setting was a sentence. Commit de2237d, 30 October, added to CLAUDE.md: "Launch the exhibit-researcher and the exhibit-drafter at medium effort (the Agent tool's `effort`) unless the human asks for more". The log says it was remembered. The 3 researcher and drafter runs after it, 018's draft and 019's research and draft, each carry `"requestedEffort":"medium"` (`reports/model-log.jsonl`). CLAUDE.md now says the 3 files carry the setting, and an effort at launch is only for when the human asks for more. The log has 6 lesson-drafter runs since, all at medium with no effort named at launch. It does not show the file doing that: on 15 November the lesson-checker, which sets none, ran at medium too.

`memory` is set on no agent. The 2 checkers are built not to edit what they check. `.claude/agents/fact-checker.md` calls itself "Read-only on the exhibit itself"; `.claude/agents/lesson-checker.md` says "you never edit a lesson". Neither tool list has Edit. `memory` would hand both of them one. `maxTurns` and `isolation` are set on no agent either.

1 log line touches the other-model rule. On Claude Code 2.1.318, a test agent launched on Haiku ran at `"effort":["medium"]`, with no effort named at launch (`reports/model-log.jsonl`, task "Test path-scoped rule loading"). The session was on another model, which only `reports/lessons/2026-11-14-brief-008-012.md` records. That is 1 run, not a rule.

## What went wrong

The line exists because of lesson 002's failure. On 30 October no agent file set an effort and the session was at max. The research for exhibit 018 ran 2,345 seconds and 166 tool calls, every turn at `"effort":["max"]` (`reports/model-log.jsonl`, task "Research exhibit 018: Pelé's goals"). Note 003 adds the caveat: the prompt also asked 9 questions, and "The log can't say which of the 2 mattered more." The fix was a CLAUDE.md paragraph: 4 or 5 facts per research prompt, the researcher and drafter at medium, and a check on any run past 10 minutes. The file setting arrived 15 days later.

## Try it

Add 1 line to an agent's header. This is `.claude/agents/exhibit-researcher.md`:

```markdown
---
name: exhibit-researcher
description: Use this agent when gathering and verifying sources for a new Rounding Errors exhibit. Trigger for tasks like "research the cobra effect exhibit" or "verify the figures for exhibit 007". Read-only on the repo; searches the web.
tools: WebSearch, WebFetch, Read, Grep, Glob
model: sonnet
effort: medium
---
```

Use 1 of the 5 documented values. To run it harder once, ask the session to launch it at another level; that beats the file for that run. If the file's level seems ignored, check for a `CLAUDE_CODE_EFFORT_LEVEL` environment variable, which beats both.
