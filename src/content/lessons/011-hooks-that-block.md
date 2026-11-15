---
title: "Hooks that block"
lesson: "011"
feature: "Hooks"
status: "in use"
verdict: "works, but simpler would do"
simpler: "A branch protection rule on GitHub would guard main for every tool and every person, where this hook reads the text of 1 command. The Stop hook catches nothing the build would not: both of its checks already run in prebuild."
date: 2026-11-15
teaser: "A hook can refuse a tool call before it runs, or refuse to let Claude stop. This repo added 2 that do, on the day the main session pushed to main itself."
checkedOn: { claudeCode: "2.1.325", date: 2026-11-15 }
livesIn:
  - path: ".claude/settings.json"
    what: "7 hooks on 5 events, including the PreToolUse and Stop hooks this lesson is about"
  - path: "scripts/guard-push.mjs"
    what: "PreToolUse: denies a push to main unless the committer agent makes it, and any force push"
  - path: "scripts/stop-check.mjs"
    what: "Stop: runs the build's 2 checks when content or tooling is uncommitted, and holds the turn open if either fails"
  - path: ".claude/agents/committer.md"
    what: "The 1 agent the push guard lets through"
updates:
  - date: 2026-11-15
    text: "scripts/guard-push.mjs now also denies a deploy dispatch (gh workflow run deploy, or gh api on its dispatches endpoint) from anyone but the committer."
changed:
  - version: "2.1.310"
    text: "Windows: Fixed PreToolUse and PermissionRequest hooks letting a tool call through when Git Bash is missing and the hook's command is only quoted strings, such as a quoted path"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.309"
    text: "Fixed hooks that run in PowerShell not blocking when the hook's program exits with code 2, and on Windows `PreToolUse` and `PermissionRequest` hooks with `\"shell\": \"powershell\"` failing open when Git for Windows isn't installed"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.296"
    text: "Improved `--debug` output for hooks: command hooks on tool calls, prompts, SessionStart and Stop now log their command, plugin, outcome and duration when they finish, so a slow hook is identifiable"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: Hooks (PreToolUse input and permissionDecision, exit 2, the example script, agent_type, Stop and stop_hook_active)"
    url: "https://code.claude.com/docs/en/hooks"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026, fetched again for the check on 15 November, and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. The feature was added to the repo that day to write this lesson. Editorial voice and errors are mine."
---

## What it is

A hook is a command Claude Code runs at a fixed moment in a session, whether or not Claude remembers to. Some hooks can say no: a PreToolUse hook runs before a tool call and can stop it, and a Stop hook runs when Claude is about to end its turn and can make it keep working.

A PreToolUse hook gets the call as JSON on stdin, with `tool_name`, `tool_input` and `tool_use_id`. It can refuse in 2 ways. It can exit 2: "Claude sees the stderr message as the denial reason." Or it can print a `permissionDecision`, where "`"deny"` prevents the tool call. `"ask"` prompts the user to confirm." The documentation's example:

```json
{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"Destructive command blocked by hook"}}
```

When a subagent makes the call, the same hooks fire and the input carries `agent_type`, naming the subagent.

A Stop hook keeps Claude working by answering `decision: "block"`, with a `reason`, which is required. That can loop forever, so the input carries `stop_hook_active`, "`true` when Claude Code is already continuing as a result of a stop hook", and the documentation says to check it. After 8 blocks in a row, Claude Code overrides the next one and ends the turn.

## What it does here

Both hooks were added to `.claude/settings.json` on 14 November 2026, in order to write this lesson. The file now holds 7 handlers on 5 events. The new PreToolUse entry:

```json
"PreToolUse": [
  {
    "matcher": "Bash|PowerShell",
    "hooks": [
      {
        "type": "command",
        "command": "node \"$CLAUDE_PROJECT_DIR/scripts/guard-push.mjs\"",
        "timeout": 30,
        "statusMessage": "Checking who is pushing"
      }
```

`scripts/guard-push.mjs` denies a `git push` that would reach main unless `agent_type` is `committer`, and denies a force push from anyone. A push of another branch passes. A missing `agent_type` is read as the main session: the documentation lists the field as "Present when the session uses `--agent` or the hook fires inside a subagent." The script splits a chained command such as `git add -A && git commit -m x && git push` itself (`pushSegments`).

Its header says what it is not: "A hook is not a security boundary. It checks the command's text, so a push hidden inside a script file gets past it; the deploy workflow being workflow_dispatch-only is what actually gates the site."

It was tested the same day on 2.1.318. By hand, 8 cases were piped to the script, and it denied 4 and allowed 4. Live, right after the settings edit and with no restart, the main session ran `git push --dry-run origin main` and Claude Code returned: "PreToolUse:Bash hook error: Blocked by scripts/guard-push.mjs: a push to main goes through the committer agent, after a human says "commit and push" (CLAUDE.md, Build conventions). This call came from the main session. Launch the committer; do not push another way." The record of both tests is `reports/lessons/2026-11-14-brief-008-012.md`.

The Stop hook has no matcher and runs `scripts/stop-check.mjs`. If a content or tooling file is uncommitted, it runs `scripts/check-house-rules.mjs --all` and `scripts/check-methodology.mjs`, the 2 checks in npm's `prebuild`, and answers `decision: 'block'` with the failing lines. It exits at once on `stop_hook_active`. On 15 November it held a real turn: lessons 002 and 007 named a lesson 008 not yet written (the same brief records it). Prebuild fails on the same line. The push guard has only its tests to show.

## What went wrong

CLAUDE.md's rule is that publishing goes through the committer agent, after a human says "commit and push". On 14 November 2026 the first deploy of the lessons failed (`.claude/rules/lessons.md` records the failure). The main session fixed the check, committed 8eaf5c5, pushed it and dispatched the deploy itself. The header of `scripts/guard-push.mjs` records it: the rule "was a request until 14 November 2026, when the main session pushed commit 8eaf5c5 itself to fix a failed deploy." The guard reads `git push` only: `gh workflow run deploy.yml` from the main session still passes.

## Try it

Save the documentation's own example as a script:

```bash
#!/bin/bash
input=$(cat)
command=$(jq -r '.tool_input.command' <<<"$input")

if [[ "$command" == rm* ]]; then
  echo "Blocked: rm commands are not allowed" >&2
  exit 2  # Blocking error: tool call is prevented
fi

exit 0  # No decision: the normal permission flow applies
```

Register it under `PreToolUse` in `.claude/settings.json` the way the block above registers `guard-push.mjs`, with `"matcher": "Bash"` and your script's path as the `command`. Ask Claude to delete a file.
