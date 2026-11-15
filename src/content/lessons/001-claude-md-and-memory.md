---
title: "CLAUDE.md and memory"
lesson: "001"
feature: "CLAUDE.md and memory"
status: "in use"
verdict: "earns its keep"
simpler: "Every agent and every session reads CLAUDE.md, and the voice rules in it were learned through several rejected drafts. The simpler way is to repeat the rules in every prompt, which is how exhibit 001 was made."
date: 2026-11-14
teaser: "The file Claude Code reads before it reads anything else, and the notes it keeps where git can't see them."
checkedOn:
  claudeCode: "2.1.325"
  date: 2026-11-14
livesIn:
  - path: "CLAUDE.md"
    what: "The house rules: voice, numerals, the exhibit and lesson templates, the review pipeline, audits and build conventions."
  - path: ".claude/agents/"
    what: "The 6 agent definitions, each of which names CLAUDE.md."
  - path: "~/.claude/projects/<this-project>/memory/"
    what: "Claude Code's auto memory for this project: 1 file per fact plus the MEMORY.md index. On 1 machine, outside the repo."
    tracked: false
  - path: "src/data/methodology.mjs"
    what: "The offRepo list, which says what the public record of the memory's contents is."
  - path: "reports/comparisons/README.md"
    what: "Records the 29 October grid, where a memory line reached a benchmark draft."
updates:
  - date: 2026-11-14
    text: "CLAUDE.md was split the same day: the exhibit and lesson templates moved to 2 path-scoped files in .claude/rules/, and CLAUDE.md went from 129 lines to 62."
    lesson: "012"
changed:
  - version: "2.1.311"
    text: "Fixed Claude seeing stale MEMORY.md and CLAUDE.md content right after automatic compaction"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: memory (CLAUDE.md locations, loading, imports, rules, auto memory, size target, AGENTS.md)"
    url: "https://code.claude.com/docs/en/memory"
  - text: "Claude Code docs: the .claude directory (memory locations, transcript cleanup and what it spares)"
    url: "https://code.claude.com/docs/en/claude-directory"
  - text: "Claude Code docs: subagents (what a subagent loads of CLAUDE.md and auto memory)"
    url: "https://code.claude.com/docs/en/sub-agents"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026 and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. Editorial voice and errors are mine."
---

## What it is

`CLAUDE.md` is a plain markdown file of instructions that Claude Code loads into every session in a project. Memory is the other half: notes Claude Code writes for itself as it works, kept per project on your machine and loaded at the start of the next conversation.

The documentation lists 4 places a `CLAUDE.md` can live. The project file is "`./CLAUDE.md` or `./.claude/CLAUDE.md`" and goes in git. A personal one for the same project is "`./CLAUDE.local.md` … add to `.gitignore`". `~/.claude/CLAUDE.md` applies to every project of yours. A managed policy file is set by an organization.

None of them wins. "Claude Code loads `CLAUDE.md` and `CLAUDE.local.md` from your current working directory and every directory above it", and "All discovered files are concatenated into context rather than overriding each other". Files in subfolders load on demand. A file can pull in another with "`@path/to/import` syntax", to a "maximum depth of four hops". Rules can also be split into `.claude/rules/`, where "All `.md` files are discovered recursively", each optionally scoped with `paths:` frontmatter. The size target is "under 200 lines per CLAUDE.md file".

Auto memory is not in the repo. "Each project gets its own memory directory at `~/.claude/projects/<project>/memory/`." "The first 200 lines of `MEMORY.md`, or the first 25KB, whichever comes first, are loaded at the start of every conversation." The setting `autoMemoryEnabled` turns it off. Claude Code deletes old session transcripts after `cleanupPeriodDays` (default 30 days), but "the sweep doesn't delete the memory files in a project's auto memory directory."

## What it does here

`CLAUDE.md` at the repo root is the house rules file: 129 lines on 14 November 2026. It holds the voice, the numerals rule, the attribution rule, the exhibit and lesson templates, the review pipeline, the audit trigger and the build conventions. All 6 agent files in `.claude/agents/` name it.

Memory for this project lives at `~/.claude/projects/<this-project>/memory/`: 1 file per fact plus the `MEMORY.md` index that points to them. It is on 1 machine and not in git, so the site can't cite it. `src/data/methodology.mjs` lists it under `offRepo` and says where the public copy is: "The public record of the same things is the git history, the corrections page, and reports/."

A rule every session must follow goes in `CLAUDE.md`, where git records each change. A note goes in memory, where nothing does.

## What went wrong

On 29 October 2026 the main session launched 11 drafter agents to redraft exhibit 017 from a frozen brief, each pointed at an old checkout of the repo. `reports/comparisons/README.md` records that Claude Code "handed every one of them this folder's live CLAUDE.md and the index of its Claude Code memory, whatever checkout it was told to read". The memory index had a line saying the 016 and 017 briefs had caused 2 caught errors, with the advice to "count on line-joined PDF text". Haiku at max effort cut a count from the brief and gave the reason that it was "counted on line-joined PDF text". The memory had reached a draft.

That was observed on Claude Code 2.1.309 (`context.claudeCode` in `reports/comparisons/017-model-effort/results.json`). The documentation on 2.1.325 says a subagent loads "every level of the CLAUDE.md hierarchy the main conversation loads", and that "the main conversation's auto memory isn't loaded". The repo's observation and the documentation disagree on memory. This lesson reports both.

The fix was to stop launching benchmark drafts as agents from this folder. They now run headless from a copy in the system temp folder, where "no CLAUDE.md or Claude Code memory of this project is loaded" (`reports/comparisons/README.md`).

## Try it

Make a file called `CLAUDE.md` in the root of any repo and put 1 rule in it. This one is copied from this repo's:

```markdown
- Register: tight deadpan. Short controlled sentences. Aside beats are allowed ("Also: planes."). No em dashes, ever. No dramatic echo fragments ("Not over a decade. In one year."). No run-on spirals.
```

Start a new Claude Code session in that folder and ask for a paragraph. The rule is in context before you type. Commit the file and everyone who clones the repo gets the same rule. For a rule only you want, put it in `CLAUDE.local.md` and add that name to `.gitignore`.
