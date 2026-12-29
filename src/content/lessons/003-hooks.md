---
title: "Hooks: the rules that run themselves"
lesson: "003"
feature: "Hooks"
status: "in use"
verdict: "earns its keep"
simpler: "The rule check has run on every content file Claude has written since 10 October 2026, so a broken rule costs 1 edit instead of a review round. Before it, the same rules sat in CLAUDE.md as requests and kept getting broken."
date: 2026-11-14
teaser: "A hook is a command Claude Code runs at a fixed moment, whether or not Claude remembers to. This repo has 5, on 3 events. A block does not undo the write"
checkedOn: { claudeCode: "2.1.325", date: 2026-11-14 }
livesIn:
  - path: ".claude/settings.json"
    what: "All 5 hooks: 2 on PostToolUse, 2 on SubagentStop, 1 on SessionStart"
  - path: "scripts/check-house-rules.mjs"
    what: "PostToolUse: checks the voice and template rules on each file Claude writes"
  - path: "scripts/check-methodology.mjs"
    what: "PostToolUse: warns when a tooling file has no /methodology entry"
  - path: "scripts/log-models.mjs"
    what: "SubagentStop: copies which model and effort ran into reports/model-log.jsonl"
  - path: "scripts/archive-drafts.mjs"
    what: "SubagentStop, exhibit-drafter only: archives the drafter's prompt, brief and drafts"
  - path: "scripts/audit-due.mjs"
    what: "SessionStart: counts sessions and says when an audit is due"
  - path: ".claude/audit-state.json"
    what: "The session counter audit-due.mjs keeps; gitignored"
    tracked: false
updates:
  - date: 2026-11-14
    text: "The repo has 7 hooks on 5 events: a PreToolUse hook that can deny a push, and a Stop hook that can hold a turn open, were added."
    lesson: "011"
  - date: 2026-12-03
    text: "The repo has 9 hooks on 5 events: a SessionStart hook that backfills the model log (15 November) and a SubagentStop hook that dates each fact-check report from Claude Code's own clock (3 December) were added."
  - date: 2026-12-23
    text: "Exhibits 024 to 030 and note 006 were written in Claude Duet, a Claude app, and not in Claude Code, which is where the rule-check hook runs; the build checked them."
  - date: 2026-12-28
    text: "The SessionStart hook audit-due.mjs also fetches GitHub's main, says how far behind this copy is, and counts new exhibits as well as sessions. Exhibits made in Claude Duet start no session here, so they had brought an audit no closer."
changed:
  - version: "2.1.311"
    text: "Fixed `SubagentStop` hooks running about twice a minute for each running subagent instead of once when it finishes"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.295"
    text: "Added `onFailure: \"block\"` for command and HTTP hooks"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.319"
    text: "Changed PostToolUse hooks to run, with up to 10 seconds to finish, on tool calls that finish after a new message interrupts the turn"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.335"
    text: "Added an `Interrupt` hook event that fires when a turn is interrupted and says whether a person, another session or the system stopped it"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: Hooks (events, config levels, handler types, timeouts, stdin input, exit codes, JSON output, SessionStart, PostToolUse, SubagentStop)"
    url: "https://code.claude.com/docs/en/hooks"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026 and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. Editorial voice and errors are mine."
---

## What it is

A hook is a command, or 1 of 4 other handler types, that Claude Code itself runs at a fixed moment in a session: when it starts, after a tool call, when a subagent finishes. Claude does not decide to run it, so it runs every time.

The documentation lists 33 events. A hook is configured in 3 levels: an event, a matcher group that narrows which calls it fires on, and the handlers. A matcher of `"*"`, `""` or none at all means "Match all". Handler types are "`"command"`, `"http"`, `"mcp_tool"`, `"prompt"`, or `"agent"`", and "Agent hooks are experimental and may change."

The handler gets JSON on stdin: `session_id`, `transcript_path`, `cwd`, `hook_event_name`, plus fields for its event. It answers with an exit code or JSON. "**Blocking error**: your hook exits 2. On events that can block, Claude Code stops the action." Exit 1 without valid JSON is "a non-blocking error". In JSON, `decision` and `reason` "are used by some events to block or provide feedback", and `additionalContext` inside `hookSpecificOutput` "passes a string from your hook into Claude's context window". For SessionStart, plain stdout is enough: "Claude Code adds a SessionStart hook's plain-text stdout to Claude's context."

## What it does here

`.claude/settings.json` holds only hooks: 5 handlers, all `type: command`, all with `timeout: 30`, on 3 events. The first one, trimmed:

```json
"PostToolUse": [
  {
    "matcher": "Write|Edit",
    "hooks": [
      {
        "type": "command",
        "command": "node \"$CLAUDE_PROJECT_DIR/scripts/check-house-rules.mjs\"",
        "timeout": 30,
        "statusMessage": "Checking house rules"
      },
```

After every Write or Edit, `scripts/check-house-rules.mjs` reads `tool_input.file_path` from stdin and checks that file. A blocking rule (an em dash, a body over the word limit) comes back as `decision: 'block'`; a warning comes back as `additionalContext`:

```js
    const out = r.blocking.length
      ? { decision: 'block', reason: msg }
      : { hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: msg } };
    process.stdout.write(JSON.stringify(out));
```

The matcher's file pattern covers `src/content/lessons/`, so this file is in its scope. The other 4: `scripts/check-methodology.mjs --hook` on the same matcher; `scripts/log-models.mjs --hook` on every SubagentStop, reading `transcript_path` and `agent_id` and appending 1 line per run to `reports/model-log.jsonl`; `scripts/archive-drafts.mjs --hook` on SubagentStop with the matcher `exhibit-drafter`; and `scripts/audit-due.mjs` on SessionStart. That last one counts a session when `source` is `startup` or `clear`, keeps the count in `.claude/audit-state.json`, and at 4 sessions with commits since the last audit tells the session to launch the auditor. Its header comment: "A hook can't launch an agent itself; it can only put the instruction in front of the session that can."

## What went wrong

The hooks exist because something already had. `src/data/methodology.mjs`, era "Rules the harness enforces": "Rules written as requests kept getting broken."

The hook has 2 limits, both written into `scripts/check-house-rules.mjs` in the commit that added it (75c2968). First: "decision "block" on PostToolUse does not undo the write; it hands the reason to Claude as feedback it must deal with before moving on." The file stays on disk as written. The backstop is npm's `prebuild`, which runs the same check over every file and fails the build on a blocking line (CLAUDE.md, "Build conventions"). Second: the hook never calls `process.exit()`, because "on Windows it can cut off stdout before the pipe drains, and Claude would see nothing."

## Try it

The documentation's own example fires on `rm` commands. It goes inside the `"hooks"` object of `.claude/settings.json`, beside the events shown above:

```json
"PreToolUse": [{ "matcher": "Bash", "hooks": [{ "type": "command", "if": "Bash(rm *)", "command": "${CLAUDE_PROJECT_DIR}/.claude/hooks/block-rm.sh" }] }]
```

You write the script it names. It gets the call as JSON on stdin and decides what to do with it. 1 way to stop the call is to exit 2. The documentation's advice: "If your hook is meant to enforce a policy, use `exit 2`."
