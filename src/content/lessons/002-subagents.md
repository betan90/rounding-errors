---
title: "Subagents: 6 workers, 6 tool lists"
lesson: "002"
feature: "Subagents"
status: "in use"
verdict: "works, but simpler would do"
simpler: "6 agents is a lot for 19 exhibits. The split that has paid is the fact-checker, which did not write the draft and has caught published errors; the researcher, drafter and builder could be 1 session with a checklist, and the committer could be 3 git commands."
date: 2026-11-14
teaser: "A subagent is a second Claude with its own instructions, tools and model. This repo has 6. 1 research run took 39 minutes, because effort followed the session"
checkedOn: { claudeCode: "2.1.325", date: 2026-11-14 }
livesIn:
  - path: ".claude/agents"
    what: "The 6 agent files: auditor, committer, exhibit-drafter, exhibit-researcher, fact-checker, site-builder"
  - path: "src/data/methodology.mjs"
    what: "Why the work is split this way, and what the agents actually did (the eras)"
  - path: "reports/model-log.jsonl"
    what: "1 line per agent run: the model served, the effort per turn, minutes and tool calls"
  - path: "src/content/notes/003-research-time.md"
    what: "Note 003: the 39-minute research run"
updates:
  - date: 2026-11-14
    text: "3 agent files now set effort: medium, so the researcher and the drafter no longer follow the session."
    lesson: "008"
  - date: 2026-11-14
    text: "The repo has 8 agents: a lesson-drafter and a lesson-checker were added."
    lesson: "010"
  - date: 2026-12-09
    text: "The exhibit-researcher's tools line also names mcp__pdf-text__pdf_text, a tool from the repo's first MCP server, which reads a PDF."
    lesson: "013"
changed:
  - version: "2.1.316"
    text: "Added `CLAUDE_CODE_SUBAGENT_EFFORT` to set the effort level subagents run at when nothing else names one"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.296"
    text: "Added `autoCompactWindow` to subagent frontmatter and `--agents` definitions"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.325"
    text: "Improved subagents cut off at the output token limit: they are now asked for the whole answer again, more briefly…"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: Subagents (frontmatter fields, model and effort values, fresh context, CLAUDE.md and memory, background start, worktree isolation, where definitions come from)"
    url: "https://code.claude.com/docs/en/sub-agents"
  - text: "Claude Code docs: the .claude directory (where agent files live)"
    url: "https://code.claude.com/docs/en/claude-directory"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026 and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. Editorial voice and errors are mine."
---

## What it is

A subagent is a separate Claude that the main conversation hands a job to. You define one in a markdown file: a short header of settings (the frontmatter), then the instructions it works from.

The documentation lists 19 frontmatter fields. Only `name` and `description` are required. `tools` limits what it can touch. `model` takes "`sonnet`, `opus`, `haiku`, `fable`, a full model ID such as `claude-opus-5-5`, or `inherit`"; left out, "a subagent you define runs on the same model as the conversation that starts it." `effort` takes "`low`, `medium`, `high`, `xhigh`, `max`."

"Each subagent starts with a fresh, isolated context window. It doesn't see your conversation history." Whatever it needs has to be in its file or in the message that launches it. It does load "every level of the CLAUDE.md hierarchy the main conversation loads", but "the main conversation's auto memory isn't loaded." Project definitions go in `.claude/agents/`, personal ones in `~/.claude/agents/`.

## What it does here

`.claude/agents/` holds 6 files. Each gets only the tools its job needs:

| Agent | Model | Tools |
|---|---|---|
| auditor | opus | Read, Grep, Glob, Bash |
| committer | haiku | Bash |
| exhibit-drafter | opus | Read, Write, Glob, Grep |
| exhibit-researcher | sonnet | WebSearch, WebFetch, Read, Grep, Glob |
| fact-checker | opus | Read, Grep, Glob, WebFetch, WebSearch, Write |
| site-builder | sonnet | Read, Write, Edit, Bash, Glob, Grep |

The researcher's header, from `.claude/agents/exhibit-researcher.md`:

```markdown
---
name: exhibit-researcher
description: Use this agent when gathering and verifying sources for a new Rounding Errors exhibit. Trigger for tasks like "research the cobra effect exhibit" or "verify the figures for exhibit 007". Read-only on the repo; searches the web.
tools: WebSearch, WebFetch, Read, Grep, Glob
model: sonnet
---
```

It can search and read. It cannot write a file. The committer gets Bash and nothing else. The reason is in `src/data/methodology.mjs`, era "The agent kit": "A fact-checker that didn't write the draft has no reason to defend it."

The models are aliases on purpose, so upgrades arrive without a commit. That cuts both ways: `methodology.mjs` records that "the committer went from Haiku 4.5 to Haiku 5.5 between 5 and 10 October 2026, and git recorded nothing". So a hook copies what actually ran into `reports/model-log.jsonl`, 1 line per run. Lesson 003 covers the hook.

1 observation disagrees with the quote about memory. On 29 October, on Claude Code 2.1.309, 11 drafter agents were each handed this folder's CLAUDE.md and the index of its Claude Code memory, and a memory line reached a draft (`reports/comparisons/README.md`, "The 29 October grid"). The documentation on 2.1.325 says auto memory isn't loaded. Both are reported here. Neither is resolved.

## What went wrong

None of the 6 files sets `effort`, so every agent ran at whatever the session was set to. On 30 October the session was at max. The researcher, asked 9 questions for exhibit 018, ran 39 minutes and 166 tool calls: 59 searches, 106 fetches, 1 file read (`reports/model-log.jsonl`, line 67; note 003). The 6 research runs at medium between the fetching rules of 5 October and that day took 1.8 to 5.0 minutes (note 003).

The fix was not a frontmatter line. CLAUDE.md now says research prompts ask for 4 or 5 facts, and the researcher and drafter are launched at medium effort unless the human asks for more. A research run past about 10 minutes gets told to report what it has.

## Try it

Copy a small header into `.claude/agents/<name>.md` in your own repo. This one is `.claude/agents/committer.md`:

```markdown
---
name: committer
description: Use this agent to stage, commit, and push completed work to main. Trigger for "commit and push" once a build is verified. Git only.
tools: Bash
model: haiku
---
```

Change the name, the description and the tool list to fit 1 job, and write the instructions below the closing `---`. Every description in this repo starts "Use this agent" and names a trigger phrase, as this one does with "commit and push". Then ask for that job in a session, by the agent's name or its phrase. If you want it to stop inheriting your effort, add an `effort` line with 1 of the 5 documented values.
