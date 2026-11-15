---
title: "Headless mode"
lesson: "006"
feature: "Headless mode"
status: "in use"
verdict: "learning only"
simpler: "Headless mode exists here only to run the drafting benchmark, and the benchmark exists to learn what model and effort settings change. A site this size could pick a model and never measure it."
date: 2026-11-14
teaser: "Claude Code as a command a script can call. This repo calls it once per benchmark draft, and learned to read the error flag rather than the word success."
checkedOn:
  claudeCode: "2.1.325"
  date: 2026-11-14
livesIn:
  - path: "scripts/compare-drafts.mjs"
    what: "The benchmark script. Its run step spawns 1 headless Claude Code session per draft."
  - path: ".claude/skills/benchmark/SKILL.md"
    what: "/benchmark (a command at .claude/commands/benchmark.md when this lesson was checked, a skill since), which walks a session through the script and waits for a human yes before anything spends money."
  - path: "reports/comparisons/README.md"
    what: "How the benchmark runs and how to read it, including the usage-limit result."
  - path: "reports/comparisons/2026-11-04-017-generations/runs/r02.json"
    what: "A saved headless result that says success and is an error."
  - path: "reports/comparisons/2026-11-04-017-generations-effort/runs/r27.json"
    what: "The run that passed the 64,000-token output limit after 41 minutes, with the same result shape."
changed:
  - version: "2.1.323"
    text: "Fixed `claude -p` silently using another model in text output when settings block the requested one; it now warns on stderr"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.323"
    text: "Added a progress heartbeat every 30 seconds while hooks run long in `claude -p` and SDK sessions…"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Run Claude Code programmatically (headless mode): what -p does and what it loads"
    url: "https://code.claude.com/docs/en/headless"
  - text: "CLI reference: --output-format, --agents, --agent, --model, --effort, --max-budget-usd, --session-id, --strict-mcp-config, --restricted"
    url: "https://code.claude.com/docs/en/cli-reference"
  - text: "Cost tracking: total_cost_usd and the per-model breakdown are client-side estimates"
    url: "https://code.claude.com/docs/en/agent-sdk/cost-tracking"
  - text: "Changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026 and this repository's files. Every claim about Claude Code was checked against the linked documentation and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. Editorial voice and errors are mine."
---

## What it is

Headless mode runs Claude Code with no interactive terminal. You type `claude -p "<prompt>"`, it does the task, prints the result and exits, which makes it a command a script can call like any other program.

The flags decide what comes back and what the run may cost. `--output-format` takes `text`, `json` or `stream-json`. With `json`, the result includes `total_cost_usd` and a per-model cost breakdown; the documentation calls both "client-side estimates". `--model` picks a model and `--effort` an effort level, and the effort "doesn't persist". `--max-budget-usd` stops the run once estimated spend reaches the amount, and the page adds: "Spend can pass the cap."

A headless run is not a blank one. Without `--bare`, `claude -p` "discovers and loads them as an interactive session would": hooks, skills, subagents, plugins, MCP servers, auto memory and CLAUDE.md. `--strict-mcp-config` skips the MCP servers in files such as `.mcp.json`. `--restricted` loads only managed settings and `--settings`. Since v2.1.302, a `-p` run starts in Manual mode when nothing sets a permission mode.

## What it does here

1 script uses it. `scripts/compare-drafts.mjs` is the drafting benchmark: it redrafts an exhibit (017, and since 5 November 2026 also 016) from its archived brief at a list of model and effort settings, 1 headless session per setting. Its `run` step builds this argument list:

```js
const args = [
  '-p', '--agents', path.join(comparisonDir(plan.name), 'inputs', 'agents.json'), '--agent', 'exhibit-drafter',
  '--model', c.model, '--effort', c.effort, '--session-id', c.session,
  '--restricted', '--strict-mcp-config', '--permission-mode', 'acceptEdits',
  '--max-budget-usd', String(cap), '--output-format', 'json',
];
const child = spawn('claude', args, { cwd: plan.copy, stdio: ['pipe', 'pipe', 'pipe'] });
```

`--agents` takes a JSON file of agent definitions, which the documentation allows with `--print`, and `--agent` makes the drafter the session's agent. `--session-id` is a fresh UUID per run, saved in the comparison's `plan.json`. The prompt goes in on stdin. `cwd` is a plain copy of the repo at the comparison's base commit (642dcbe for 017), with no `.git`, in the system temp folder.

The copy sits outside this folder for a recorded reason. On 29 October 2026 the first benchmark ran as agents launched from a session here, and every one was handed this folder's live CLAUDE.md and memory index, whatever checkout it was told to read (`reports/comparisons/README.md`). Outside the folder, with `--restricted` and `--strict-mcp-config`, a run sees only the copy.

The script runs 4 sessions at a time, caps each at $20, and saves each JSON result in `reports/comparisons/<name>/runs/`. `/benchmark` (`.claude/commands/benchmark.md`) wraps it and stops at step 3 for a human yes, because every cell spends money. The README also records that headless sessions write the 1-hour prompt cache, billed at 2 times the input price, against the 5-minute cache the agents wrote, so costs compare only within 1 way of running.

## What went wrong

On 4 November 2026, 14 runs hit the usage limit, left a transcript and no draft (the comment in `run`). Their results did not look like failures. This is from `reports/comparisons/2026-11-04-017-generations/runs/r02.json`, trimmed:

```json
  "is_error": true,
  "num_turns": 9,
  "subtype": "success",
  "result": "You've hit your 5-hour limit · resets 11:30am (Asia/Singapore)",
  "type": "result",
```

A script that trusted `subtype` would have logged 14 successes. The script checks `is_error` before `subtype`, and counts a cell as done only when its draft file exists, so a second `run` picks up the cells with no draft. The same shape came back on 5 November, when Sonnet 5 at max passed the 64,000-token output limit after 41 minutes (`runs/r27.json` in `2026-11-04-017-generations-effort`). `is_error` is this repo's observation, from those saved files.

## Try it

In any folder with a README.md, ask for JSON and a spending cap:

```sh
claude -p "Summarize README.md in 3 lines" --output-format json --max-budget-usd 1
```

Read `is_error` before `subtype`, and `total_cost_usd` as an estimate. The run starts in Manual mode, so a task that writes files needs a permission mode; this repo passes `--permission-mode acceptEdits`.
