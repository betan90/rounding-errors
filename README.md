# Rounding Errors

**Live:** [betan90.github.io/rounding-errors](https://betan90.github.io/rounding-errors/)

Claude Code, taught by the repo that uses it. Each lesson takes 1 Claude Code feature, says what the documentation says it does, names the files here that use it, and reports what happened when they ran.

The repo began as a museum of statistical discrepancies, built by 1 person with Claude Code. The tooling outgrew the museum, so since 14 November 2026 the site teaches the tooling. The museum stays as the worked example: every agent, hook and script here was built to research, draft, check or publish an exhibit.

## What is on the site

- **Lessons** (`src/content/lessons/`): CLAUDE.md and memory, subagents, hooks, slash commands and skills, settings and permissions, headless mode, models and effort. Each is checked against a stated Claude Code version.
- **The stack** (`/stack`): every Claude Code file this project uses, by feature, marked in git, in the repo but not in git, or on 1 machine only.
- **Methodology** (`/methodology`): every agent, hook, script, workflow and dependency, with model history and a changelog, built from the repo at build time.
- **Notes** (`src/content/notes/`): experiments and their results, such as the drafting benchmark across models and effort levels.
- **The museum** (`src/content/exhibits/`): 19 exhibits about institutions that published numbers that disagree.
- **Corrections** (`/corrections`): every published claim that was wrong, and who caught it.

## Method

A claim about Claude Code is checked against Anthropic's documentation or changelog and linked. A claim about this repo names a tracked file. A figure in an exhibit is checked against a primary source. The house rules are in `CLAUDE.md`.

Built openly with AI: the research, data extraction and first drafts are done with Claude. The editorial voice, the opinions, and any surviving mistakes are mine.

## Build

Astro static site, deployed to GitHub Pages via GitHub Actions (see `.github/workflows/deploy.yml`). Deploys are manual: pushing to `main` publishes nothing until a human runs the Deploy workflow. Lessons, notes and exhibits are markdown content entries with structured frontmatter. Charts are hand-built inline SVG, no charting library.

```
npm install
npm run dev       # local dev server
npm run build     # runs the house-rule and methodology checks, then builds to dist/
npm run preview   # preview the production build
```

## Open

- Lessons for features the repo does not use yet: MCP servers, plugins, project skills.
- Exhibit 020, the meta-analysis: every tenth exhibit turns the method on the collection.
- Parked for 021: Everest (Nepal's 8,848 m snow height, China's 8,844.43 m rock height, the joint 8,848.86 m of 2020).
- A blind read of the benchmark drafts.
