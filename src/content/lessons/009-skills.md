---
title: "Skills: a slash command in its own folder"
lesson: "009"
feature: "Slash commands and skills"
status: "in use"
verdict: "works, but simpler would do"
simpler: "Moving /benchmark from a command to a skill changed nothing about what it does when typed; the 1 line that stops Claude starting it unasked also works in a command file. /new-lesson has never been run: lessons 008 to 012 were made by following the same steps without it."
date: 2026-11-15
teaser: "A skill is a slash command kept in its own folder, with room for the files it uses. This repo has 2, both made skills on 14 November 2026, and 1 has never been run"
checkedOn: { claudeCode: "2.1.325", date: 2026-11-15 }
livesIn:
  - path: ".claude/skills/benchmark/SKILL.md"
    what: "/benchmark: reruns the drafting benchmark. Moved here from .claude/commands/benchmark.md on 14 November 2026"
  - path: ".claude/skills/new-lesson/SKILL.md"
    what: "/new-lesson: the lesson pipeline as 9 numbered steps, with 3 lines of dynamic context. Added 14 November 2026"
  - path: ".claude/skills/new-lesson/brief-template.md"
    what: "The supporting file /new-lesson writes each brief from"
  - path: "src/data/methodology.mjs"
    what: "The entries skill:benchmark and skill:new-lesson, which say why only a human can start either"
  - path: "scripts/check-methodology.mjs"
    what: "The hook that reported the move until the entries were updated"
changed:
  - version: "2.1.325"
    text: "Changed scheduled tasks and `/loop` to ask before running a skill that declares `allowed-tools` or hooks; add `Skill(name)` to `permissions.allow` to run it unattended"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.321"
    text: "Fixed project skills, commands and agents staying missing after their folder was removed and came back mid-session, such as with `git stash`, including after entering a worktree"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.299"
    text: "Improved `/reload-skills` to say it re-sends the full skill list to Claude, which is how to get skills back after compaction"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: Skills (SKILL.md, commands and skills, supporting files, frontmatter, $ARGUMENTS, dynamic context, live reload)"
    url: "https://code.claude.com/docs/en/skills"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026, fetched again for the check on 15 November, and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. The feature was added to the repo that day to write the lesson. Editorial voice and errors are mine."
---

## What it is

A skill is a markdown file of instructions that Claude Code runs when you type `/` and the skill's name, or that Claude loads by itself when it looks relevant. It sits in its own folder as `SKILL.md`, and the folder can hold other files the instructions point to.

The documentation: "Every skill needs a `SKILL.md` file with two parts: YAML frontmatter between `---` markers that tells Claude when to use the skill, and markdown content with the instructions Claude follows when the skill runs." A slash command (lesson 004) is the older form of the same thing: "Custom commands have been merged into skills. Your existing `.claude/commands/` files keep working." If both exist under 1 name, the skill wins.

The frontmatter fields this repo uses:

- `disable-model-invocation`: "Set to `true` to prevent Claude from automatically loading this skill. Use for workflows you want to trigger manually with `/name`."
- `argument-hint`: "Hint shown during autocomplete to indicate expected arguments." Whatever is typed after the name lands where the file puts it: "Arguments are available via the `$ARGUMENTS` placeholder."

A skill can also run shell commands before Claude reads it: "The `` !`<command>` `` syntax runs shell commands before the skill content is sent to Claude. The command output replaces the placeholder, so Claude receives actual data, not the command itself." Supporting files are named from `SKILL.md` "so Claude knows what each file contains and when to load it". The documentation's limit: "Keep `SKILL.md` under 500 lines."

Edits apply mid-session. "Claude Code watches skill directories for file changes" and "picks up the change within the current session, without a restart." The exception is a top-level skills folder that did not exist when the session started, which needs `/reload-skills`.

## What it does here

2 skills, no command. Both became skills on 14 November 2026, in order to write this lesson.

`.claude/skills/benchmark/SKILL.md` is the old `.claude/commands/benchmark.md`, which lesson 004 describes. The move added 2 frontmatter lines, `name: benchmark` and `disable-model-invocation: true`. Steps 2, 3 and 8 read word for word as lesson 004 quoted them from the old file.

`.claude/skills/new-lesson/SKILL.md` is new that day: the lesson pipeline as 9 numbered steps, from research to build. Its head:

```markdown
---
name: new-lesson
description: Make a new Rounding Errors lesson about 1 Claude Code feature, from documentation research to a checked draft
argument-hint: "[the Claude Code feature, e.g. output styles]"
disable-model-invocation: true
---

Make a lesson about this Claude Code feature: $ARGUMENTS

State when this skill was invoked:
- Newest lesson file: !`ls src/content/lessons | tail -1`
- Installed Claude Code: !`claude --version`
- Uncommitted files: !`git status --short | wc -l`
```

Typed as `/new-lesson output styles`, the first line ends in "output styles", and the 3 `!` lines arrive as their output: the newest lesson file, which sets the next number; the installed version, which the skill says is the lesson's `checkedOn.claudeCode`; and how many files are uncommitted. The skill links its supporting file as `[brief-template.md](brief-template.md)`, and step 3 writes the brief from it.

Both set `disable-model-invocation: true`, so Claude never starts either unasked. /benchmark's step 3: "Every cell spends money." /new-lesson, in `src/data/methodology.mjs`: "Only a human can start it: it launches agents and ends in a build."

/new-lesson has never been run. Lessons 008 to 012 were made by the main session following the same steps without it (`reports/lessons/2026-11-14-brief-008-012.md`, the brief for all 5). The lesson-drafter agent wrote the drafts, 008 a day after the rest (`reports/model-log.jsonl`).

The move was noticed without anyone saying so. `scripts/check-methodology.mjs` runs as a hook when a tooling file is written, and it reported `'command:benchmark' is described in src/data/methodology.mjs but no longer exists in the repo` until the entries `skill:benchmark` and `skill:new-lesson` were added to `src/data/methodology.mjs`. That brief is the record of the report.

## Try it

Trimmed from the documentation's fix-issue example. Save it as `.claude/skills/fix-issue/SKILL.md`:

```yaml
---
name: fix-issue
description: Fix a GitHub issue
disable-model-invocation: true
---

Fix GitHub issue $ARGUMENTS following our coding standards.
```

Type `/fix-issue` and an issue number; the number replaces `$ARGUMENTS`. If `.claude/skills/` was created after the session started, run `/reload-skills` first. To hand Claude a fact before it reads the file, add a line in this repo's form, such as `` !`git status --short | wc -l` ``.
