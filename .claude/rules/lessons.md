---
paths:
  - "src/content/lessons/**"
  - "reports/lessons/**"
  - ".claude/skills/new-lesson/**"
---

# Lesson rules

These load when Claude reads or writes a lesson, a lesson brief or check report, or the new-lesson skill. Until 14 November 2026 they were a section of CLAUDE.md. The voice and numerals rules in CLAUDE.md apply to lessons too. The lesson-drafter and lesson-checker agents are also told to read this file by name.

## Lesson template

A lesson lives in `src/content/lessons/NNN-slug.md` and renders at `/lessons/NNN-slug/` through `LessonLayout.astro`. Schema in `src/content/config.ts`; the rules zod can't express are in `scripts/check-house-rules.mjs`, all blocking.

Frontmatter (all required unless marked optional):
- `title`, `teaser`: strings. `lesson`: 3-digit string matching the file name. `feature`: the Claude Code feature, spelled exactly as `/stack` groups it (`Hooks`, `Subagents`, `Slash commands and skills`, `CLAUDE.md and memory`, `Settings and permissions`, `Headless mode`, `Models and effort`, `Scheduled tasks`), because `/stack` links a feature to its lesson by this string.
- `verdict`: `earns its keep`, `works, but simpler would do`, or `learning only`. The site says plainly that this setup is more than the job needs: it was built to learn each feature. The verdict is the honest call on this 1 feature, and a new lesson never gets `earns its keep` by default. `simpler`: 1 or 2 sentences that back the verdict with something recorded: what the feature has saved here (a caught error, a commit), or what the simpler way would be (a script, a line in CLAUDE.md, doing it by hand). The lesson page prints both under the title.
- `status`: `in use` or `not used yet`. A lesson about a feature this repo does not use says so here and in the body.
- `date`: publish day, as for an exhibit. Lessons list in course order (001 first), not by date.
- `checkedOn`: `{ claudeCode, date }`. The Claude Code version (`claude --version`) and day the lesson's claims were checked. Claude Code changes weekly: a lesson states what was true on that version and never says "currently" or "the latest".
- `livesIn`: array of `{ path, what, tracked? }`. Every file or folder the lesson is about. A repo path must exist (the check fails the build when a file is moved or deleted, so a lesson can't describe a setup that is gone). A path outside the repo starts with `~` and sets `tracked: false`. A repo file git ignores also sets `tracked: false`; the check then requires only that git does not track it, because a CI checkout has no such file (the first deploy of the lessons failed on exactly this).
- `updates` (optional): array of `{ date, text, lesson? }`. What a later lesson changed in this repo after this lesson was checked. The body is a record of what was true on `checkedOn` and is not rewritten; the entry says in 1 sentence what no longer holds and names the lesson that changed it. `livesIn` is the exception: it always names files that exist today, so a moved file gets its new path there.
- `changed` (optional): array of `{ version, text, url? }`. Changelog entries on this feature, with the version that shipped each. The `text` is the changelog's own line, quoted or closely paraphrased; never a guess at what changed.
- `sources`: array of `{ text, url }`. Every one has a link. Only pages actually fetched when the lesson was checked.
- `disclosure`: as for an exhibit: drafted with AI (Claude), editorial voice and errors the author's, every claim checked against the linked documentation and the named files.

Body, sections in order: `## What it is` (what the documentation says, in plain words, for someone who has not used it) · `## What it does here` (this repo's files, by path, and what each does) · `## What went wrong` (optional: a failure this repo actually had with the feature, with the commit, note or correction that records it) · `## Try it` (the smallest version a reader can build in their own repo, as a short config or command). Nothing else. 700 words maximum.

Lesson evidence rules:
- A claim about Claude Code is checked against Anthropic's documentation or changelog, fetched on the `checkedOn` day, and the page is in `sources`. A claim that can't be found there is cut, or reported as this repo's own observation with the file that records it ("on 30 October every agent in the grid was handed this folder's CLAUDE.md: `reports/comparisons/README.md`").
- A lesson may be about a feature added to this repo in order to write the lesson. It says so in "What it does here", gives the date, and does not claim results the feature has not had time to produce. A claim about this repo names a tracked file or a commit. Counts ("6 agents", "5 hooks") are counted from the files on the day, not carried from an older page.
- Code blocks are copied from the repo's files or from the documentation, never written from memory.
- A lesson teaches. Explain the feature to a reader who has never opened Claude Code, then show the real thing. The deadpan voice holds; the jokes are optional and the clarity is not.
