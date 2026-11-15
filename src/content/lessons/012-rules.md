---
title: "Rules: CLAUDE.md, split by the files it is about"
lesson: "012"
feature: "CLAUDE.md and memory"
status: "in use"
verdict: "works, but simpler would do"
simpler: "CLAUDE.md was 129 lines, under the documentation's 200-line target, so nothing needed splitting. The split saves about 65 lines of context in a session that never opens an exhibit or a lesson, and cost edits to 4 agent files, 2 scripts and the methodology data file."
date: 2026-11-15
teaser: "A rule file is a piece of CLAUDE.md that loads only when Claude opens a file it is about. This repo split its rules into 2 of them the day this lesson was written."
checkedOn: { claudeCode: "2.1.325", date: 2026-11-15 }
livesIn:
  - path: "CLAUDE.md"
    what: "What applies to everything: voice, numerals, evidence, the pipeline, the build conventions. Its second paragraph says which rules live where."
  - path: ".claude/rules/exhibits.md"
    what: "The attribution rule, the exhibit template, the category vocabulary and the tags, with 5 paths: patterns."
  - path: ".claude/rules/lessons.md"
    what: "The lesson template and the lesson evidence rules, with 3 paths: patterns."
  - path: ".claude/agents/"
    what: "6 of the agent files name the rules file they need."
  - path: "scripts/check-house-rules.mjs"
    what: "Its comments and messages point at .claude/rules/ for the templates and the tags."
  - path: "src/data/methodology.mjs"
    what: "The receipt for Claude Code (Anthropic), which now reads .claude/rules/exhibits.md."
  - path: "scripts/lib/inventory.mjs"
    what: "TOOLING_PATHS, which now includes .claude/rules so /methodology's changelog tracks it."
  - path: "reports/model-log.jsonl"
    what: "The line for the test agent, task \"Test path-scoped rule loading\"."
sources:
  - text: "Claude Code docs: memory (.claude/rules, paths frontmatter, when a path-scoped rule loads, imports, size target)"
    url: "https://code.claude.com/docs/en/memory"
  - text: "Claude Code docs: subagents (what a subagent loads at startup)"
    url: "https://code.claude.com/docs/en/sub-agents"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026, fetched again for the check on 15 November, and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The feature was added to the repo that day to write this lesson. Editorial voice and errors are mine."
---

## What it is

A rule is a markdown file of instructions in a project's `.claude/rules/` folder, which Claude Code loads the way it loads `CLAUDE.md`. Give the file a `paths:` list and it loads only when Claude works on a file that matches, so a rule about 1 kind of file stays out of sessions that never touch one.

"All `.md` files are discovered recursively". "Rules without `paths` frontmatter are loaded at launch with the same priority as `.claude/CLAUDE.md`." With `paths`, "A path-scoped rule loads when Claude uses the Read, Write, or Edit tool on a matching file", or views one with a Bash command "such as `cat` or `head` on a single file." Patterns are relative to "the directory that contains the rule's `.claude` folder". "`paths` is the only field Claude Code reads from a rule", and "If the YAML between the markers doesn't parse, Claude Code ignores the frontmatter and loads the rule as if it had no `paths`." That failure is silent: the rule loads everywhere. "Personal rules in `~/.claude/rules/` apply to every project on your machine".

A subagent starts with "every level of the CLAUDE.md hierarchy the main conversation loads, including `~/.claude/CLAUDE.md`, project rules, `CLAUDE.local.md`". The other way to split a `CLAUDE.md` is an import, "`@path/to/import` syntax", but imports "don't reduce its context cost". Path-scoped rules can. The size target for `CLAUDE.md` is "under 200 lines per CLAUDE.md file."

## What it does here

The split was made on 14 November 2026, in order to write this lesson. 5 sections of `CLAUDE.md` moved out: the attribution rule, the exhibit template, the category vocabulary and the tags to `.claude/rules/exhibits.md`, text unchanged, and the lesson template to `.claude/rules/lessons.md`, with rules added the same day. `CLAUDE.md` was 129 lines that morning (lesson 001) and is 62 after. The lesson file's frontmatter:

```markdown
---
paths:
  - "src/content/lessons/**"
  - "reports/lessons/**"
  - ".claude/skills/new-lesson/**"
---
```

Every place that named `CLAUDE.md` as the home of a moved rule had to change with it. 4 agent files now name the rules file they need, as do the 2 written that day. `scripts/check-house-rules.mjs` points its comments and messages at `.claude/rules/`. In `src/data/methodology.mjs`, the receipt for "Claude Code (Anthropic)" requires the text `drafted with AI (Claude)` in `.claude/rules/exhibits.md`, where that line now lives. `TOOLING_PATHS` in `scripts/lib/inventory.mjs` gained `.claude/rules`, so the /methodology changelog tracks the folder.

The agents name the file because a path-scoped rule arrives only after a matching file is opened, and a drafter starting a new file may not have opened one. `CLAUDE.md`: "An agent file names the rules file it needs, so the agent does not depend on having opened a matching file first."

The same day, on 2.1.318, a Haiku agent was asked what was in its context before and after reading the first 5 lines of `src/content/exhibits/019-japan-wage-survey.md` (`reports/model-log.jsonl`: 8 seconds, 1 Read; its answers are in `reports/lessons/2026-11-14-brief-008-012.md`). Before: no exhibit rules, no lesson rules. After: the exhibit rules had arrived "as a system reminder in the user turn after the Read result, not inside the Read output", naming `.claude/rules/exhibits.md`. The lesson rules had not. The split is too new to have saved anything else.

## What went wrong

The same test turned up 2 things nobody expected. Both are observations on 2.1.318, recorded in the brief for these lessons (`reports/lessons/2026-11-14-brief-008-012.md`), and not explained here.

First, the agent's copy of `CLAUDE.md` was the one from the start of the session. Its opening sentence was "This is a museum of statistical discrepancies", text rewritten earlier that day. An agent launched late in a long session was handed rules hours old. An agent that needs the current rules has to read the file, which 7 of the 8 agent files here tell it to do.

Second, the agent reported a memory index in its context ("- [Docs-vs-schema drift lesson](rounding-errors-docs-vs-schema-drift.md)"). The documentation says of subagents that "the main conversation's auto memory isn't loaded". Lesson 001 quotes that line and records the same disagreement on 2.1.309.

## Try it

Make `.claude/rules/api.md` in any repo with the documentation's example:

```markdown
---
paths:
  - "src/api/**/*.ts"
---

# API Development Rules

- All API endpoints must include input validation
```

Start a session, ask what rules it has, then ask it to read a file under `src/api/` and ask again. If the rule shows up before the read, check the YAML: a block that doesn't parse loads everywhere.
