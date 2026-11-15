---
title: "Models and effort"
lesson: "007"
feature: "Models and effort"
status: "in use"
verdict: "works, but simpler would do"
simpler: "The log has recorded 2 surprises: an alias that moved to a new model with no commit, and a request for 1 model that another model served. A site this size could pin each agent to a full model id, upgrade by hand, and keep no log."
date: 2026-11-14
teaser: "2 settings decide which Claude answers and how hard it works. This repo names neither exactly, so it writes down what actually ran."
checkedOn:
  claudeCode: "2.1.325"
  date: 2026-11-14
livesIn:
  - path: ".claude/agents"
    what: "6 agent files. Each names a model by alias; none sets an effort."
  - path: "scripts/log-models.mjs"
    what: "SubagentStop hook that copies the model served and the effort of every turn out of each agent run's transcript."
  - path: "reports/model-log.jsonl"
    what: "The log it writes: 1 line per agent run."
  - path: "src/content/notes/002-model-and-effort.md"
    what: "The first benchmark: 11 drafts of 1 exhibit at 11 model and effort settings, 29 October 2026."
  - path: "src/content/notes/004-model-generations.md"
    what: "The benchmark across model generations, and every later run of it."
  - path: "~/.claude/settings.json"
    what: "User settings outside the repo. Here it sets the default model and effort."
    tracked: false
updates:
  - date: 2026-11-14
    text: "3 agent files now set effort: medium. The rest still name no effort."
    lesson: "008"
changed:
  - version: "2.1.321"
    text: "Added Claude Fable 5.2 (`claude-fable-5-2`), now the default Fable model: 1M context, $8/$40 per Mtok (the changelog has a dash where this has a colon)"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.321"
    text: "Changed saved Fable 5.1 model picks to move to `fable`"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.316"
    text: "Added `CLAUDE_CODE_SUBAGENT_EFFORT` to set the effort level subagents run at when nothing else names one"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Model configuration: aliases, pinning a full model name, effort levels and defaults, /model and /effort"
    url: "https://code.claude.com/docs/en/model-config"
  - text: "Pricing: list prices per million tokens"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
  - text: "Changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026 and this repository's files. Every claim about Claude Code was checked against the linked documentation and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. Editorial voice and errors are mine."
---

## What it is

Claude Code runs on 1 of several Claude models, and the model setting picks which. The effort setting is a second dial on the same model, with 5 levels: `low`, `medium`, `high`, `xhigh` and `max`.

A model can be named by alias. On the Anthropic API, `opus` is Opus 5.5, `sonnet` is Sonnet 5.5 and `haiku` is Haiku 5.5; `fable` is Fable 5.2 everywhere except Claude apps gateway sessions, where it is Fable 5. The documentation is plain about what an alias is: "Aliases point to the recommended version for your provider and update over time. To pin to a specific version, use the full model name."

Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 default to `medium`. `/model` saves your choice as the default. `/effort` saves a level per model, under the `modelSettings` key, except `max`, which applies to the current session only.

The models differ in price. Per million tokens, input and output: Fable 5.2 $8 and $40, Opus 5.5 $4 and $20, Sonnet 5.5 $2 and $10, Haiku 5.5 $0.10 and $0.50 for prompts up to 100,000 tokens.

## What it does here

The 6 agents in `.claude/agents/` name aliases: the auditor, the exhibit-drafter and the fact-checker run on `opus`, the exhibit-researcher and the site-builder on `sonnet`, the committer on `haiku`. The aliases are on purpose, so upgrades arrive without a commit (CLAUDE.md). No agent file sets an effort, so each agent runs at whatever the session runs at, turn by turn.

That costs the repo its own record. An alias moves with no commit: the committer went from Haiku 4.5 to Haiku 5.5 between 5 and 10 October 2026, and git recorded nothing (`src/data/methodology.mjs`). So a SubagentStop hook, `scripts/log-models.mjs`, copies what actually ran out of Claude Code's transcripts into `reports/model-log.jsonl`. This line is the committer on 29 October:

```json
{"date":"2026-10-29","agent":"committer","task":"Push and deploy model log","exhibit":null,"comparison":false,"models":["claude-haiku-5-5"],"effort":["medium","max"],"requested":null,"requestedEffort":null,"claudeCode":"2.1.309","seconds":65,"tools":{"Bash":4},"run":"a745da23c9d395afa"}
```

2 efforts in 1 run: it switched from medium to max when the next message arrived (`src/data/methodology.mjs`).

The settings move the bill more than the prose. Note 002 redrafted exhibit 017 at 11 settings: Opus at high wrote 34,543 output tokens, Opus at max 151,687, and the cost of a draft changed 172 times over while the wording changed far less (`src/data/methodology.mjs`). Note 004 reruns that benchmark for each new model, the Fable 5.2 run of 14 November included, and reports the results.

## What went wrong

On 29 October 2026, 2 benchmark drafts were asked for Fable 5.1. The log line for 1 of them:

```json
{"date":"2026-10-29","agent":"exhibit-drafter","task":"Compare: 017-model-effort r01","exhibit":"017","comparison":true,"models":["claude-opus-5-5"],"effort":["medium"],"requested":"fable","requestedEffort":"medium","claudeCode":"2.1.309","seconds":152,"tools":{"Read":6,"Write":2,"Grep":2},"run":"af23f0957f505d37d"}
```

`requested` says fable. `models` says Opus 5.5. Note 002 records that both runs were told in their system prompt that they were Fable 5.1, that every request they sent named `claude-opus-5-5`, and that "The transcripts do not say why." A comparison that trusted the request would have credited Fable with 2 Opus drafts and priced them at Fable's rates. Every draft in note 002 is placed by the model that answered.

## Try it

Pin 1 agent to a version. In its file under `.claude/agents/`, the alias line reads:

```yaml
model: opus
```

Replace the alias with the full model name, written as `reports/comparisons/README.md` writes it:

```yaml
model: claude-opus-5-5
```

The README records that a full id still reaches the old model after its alias has moved on, until Anthropic retires it. To give subagents an effort when nothing else names one, set the environment variable `CLAUDE_CODE_SUBAGENT_EFFORT` to a level such as `medium`.
