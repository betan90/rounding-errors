---
title: "Slash commands and skills: 1 command, 0 skills"
lesson: "004"
feature: "Slash commands and skills"
status: "in use"
verdict: "works, but simpler would do"
simpler: "The repo has 1 command, for a job that has been done 6 times. The steps it holds are also written out in reports/comparisons/README.md; reading that file does the same job."
date: 2026-11-14
teaser: "A slash command is a saved prompt you run by typing its name. This repo has 1, /benchmark, and it stops at step 3 to ask before spending money. A 2nd was planned and dropped"
checkedOn: { claudeCode: "2.1.325", date: 2026-11-14 }
livesIn:
  - path: ".claude/skills/benchmark/SKILL.md"
    what: "/benchmark, 8 steps to rerun the drafting benchmark. When this lesson was checked it was the 1 slash command, at .claude/commands/benchmark.md"
  - path: "scripts/compare-drafts.mjs"
    what: "The script /benchmark runs at each step"
  - path: "reports/comparisons/README.md"
    what: "What the benchmark holds fixed, which /benchmark reads first"
  - path: "src/data/methodology.mjs"
    what: "Era \"The agent kit\": why a /new-exhibit command was dropped"
updates:
  - date: 2026-11-14
    text: "/benchmark is now a skill: the file moved unchanged from .claude/commands/benchmark.md to .claude/skills/benchmark/SKILL.md, with 2 frontmatter lines added. There is a second skill, and no command."
    lesson: "009"
changed:
  - version: "2.1.325"
    text: "Changed scheduled tasks and `/loop` to ask before running a skill that declares `allowed-tools` or hooks; add `Skill(name)` to `permissions.allow` to run it unattended"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: Skills (commands merged into skills, locations, frontmatter, $ARGUMENTS, when Claude loads a skill, context: fork)"
    url: "https://code.claude.com/docs/en/skills"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026 and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. Editorial voice and errors are mine."
---

## What it is

A slash command is a markdown file of instructions that runs when you type `/` and its name in a Claude Code session. A skill is the same thing in a different folder. Either way, Claude can also run it unasked when it looks relevant.

The documentation puts it in 1 line: "Custom commands have been merged into skills. A file at `.claude/commands/deploy.md` and a skill at `.claude/skills/deploy/SKILL.md` both create `/deploy` and work the same way. Your existing `.claude/commands/` files keep working." Project skills go in `.claude/skills/<skill-name>/SKILL.md`, personal ones in `~/.claude/skills/<skill-name>/SKILL.md`.

The file opens with frontmatter. Fields include `name`, `description`, `argument-hint`, `disable-model-invocation`, `allowed-tools`, `model`, `effort` and `context`. Anything typed after the command arrives as `$ARGUMENTS`: "All arguments passed when invoking the skill."

The `description` does 2 jobs. "Claude uses skills when relevant, or you can invoke one directly with `/skill-name`," and the description "helps Claude decide when to load the skill automatically." Only the descriptions sit in context; "full skill content only loads when invoked." To keep Claude from running one unasked, set `disable-model-invocation: true`: "Claude can't invoke the skill on its own." With `context: fork`, a skill will "run in a forked subagent context."

## What it does here

1 command, no skills. There is no `.claude/skills/` folder. `.claude/commands/benchmark.md` creates `/benchmark`, which reruns the drafting benchmark (`reports/comparisons/README.md`) when a new model arrives. Its frontmatter and the 3 steps that matter most:

```markdown
---
description: Rerun the drafting benchmark when a new model arrives, and compare it with every earlier run
argument-hint: "[cells, e.g. opus:medium,claude-opus-5-5:medium]"
---

2. Choose the cells. If the human gave cells ($ARGUMENTS), use them. Otherwise repeat the newest comparison's cells, ...
3. Before running anything, give the human the cells and an estimated cost, from the cost per draft by model and effort in the newest results.json, and wait for a yes. Every cell spends money.
...
8. Commit and publish nothing until the human says so.
```

The file has 8 numbered steps. Steps 1, 4, 5, 6 and 7 each run `node scripts/compare-drafts.mjs` with a different subcommand: `history`, `setup`, `run`, `collect`, `history` again. The script does the work. The command holds the order, the 2 stops for a human, and what to report.

Typed as `/benchmark opus:medium`, step 2 gets `opus:medium` as `$ARGUMENTS`. Typed with nothing after it, step 2 falls back to the newest comparison's cells.

## What went wrong

The repo has no recorded failure with a command. It has 1 command that was never built. `src/data/methodology.mjs`, era "The agent kit": "A planned /new-exhibit slash command was dropped, because each step wants its own tools and a fresh context."

The steps went to subagents instead (lesson 002). The same era: "the work split into 5 agents, each with only the tools its job needs. The researcher can't write files. The committer only gets git." A 6th, the auditor, came in commit 6246d93.

## Try it

Make `.claude/commands/<name>.md` in your repo. Copy this repo's frontmatter shape, write numbered steps underneath, and put `$ARGUMENTS` where the typed text should land:

```markdown
---
description: Rerun the drafting benchmark when a new model arrives, and compare it with every earlier run
argument-hint: "[cells, e.g. opus:medium,claude-opus-5-5:medium]"
---
```

Type `/` and the name in a session. `.claude/skills/<name>/SKILL.md` would create the same command. The `description` is what Claude reads when deciding to load it unasked; to rule that out, add `disable-model-invocation: true`. If a step costs money, write the stop into the file, as step 3 does.
