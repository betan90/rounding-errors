# Rounding Errors

**Live:** [betan90.github.io/rounding-errors](https://betan90.github.io/rounding-errors/)

A museum of statistical discrepancies: cases where institutions published numbers that disagree, and what happened next. Built by 1 person with Claude Code. Each exhibit page ends with "How this exhibit was made": the agents, hooks and scripts that worked on it and what each one did there, read at build time from the repo's own records.

From 14 November 2026 the site led with lessons on the tooling. Since 30 November the exhibits lead again, and the lessons stay as the course: 1 Claude Code feature each, with the files here that use it and what happened when they ran.

## What is on the site

- **The museum** (`src/content/exhibits/`): 19 exhibits about institutions that published numbers that disagree, each ending with the tools that made it (`src/components/MadeWith.astro`, from `src/lib/exhibitRecord.mjs`).
- **Lessons** (`src/content/lessons/`): CLAUDE.md and memory, subagents, hooks, slash commands and skills, settings and permissions, headless mode, models and effort. Each is checked against a stated Claude Code version.
- **The stack** (`/stack`): every Claude Code file this project uses, by feature, marked in git, in the repo but not in git, or on 1 machine only.
- **Methodology** (`/methodology`): every agent, hook, script, workflow and dependency, with model history and a changelog, built from the repo at build time.
- **Notes** (`src/content/notes/`): experiments and their results, such as the drafting benchmark across models and effort levels.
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

- Lessons for features the repo does not use yet: MCP servers, plugins.
- Exhibit 020: the meta-analysis. Every tenth exhibit turns the method on the collection; exhibit 010 was the first. Decided on 14 November to become a lesson on the review pipeline instead, and on 30 November, with the exhibits leading again, put back to an exhibit.
