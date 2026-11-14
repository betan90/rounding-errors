# CLAUDE.md: Rounding Errors house rules

This site teaches Claude Code through 1 repo that uses it. Since 14 November 2026 the lead content is the `lessons` collection: 1 Claude Code feature per lesson, with the files here that use it and what happened when they ran. The site began as a museum of statistical discrepancies (cases where institutions published numbers that disagree, and what happened next). The museum stays, as the worked example the tooling was built for, and its rules below are unchanged. Read this file before drafting, editing, building, or reviewing a lesson, an exhibit or a note.

Which rules apply to what: Voice and the numerals rule apply to everything. The attribution rule, the exhibit template, the category vocabulary and the tags apply to exhibits. The lesson template applies to lessons. The evidence rules apply to everything, with a lesson's primary sources being Anthropic's documentation and changelog and this repo's own tracked files.

## Voice

- Register: tight deadpan. Short controlled sentences. Aside beats are allowed ("Also: planes."). No em dashes, ever. No dramatic echo fragments ("Not over a decade. In one year."). No run-on spirals.
- Terminally serious delivery. Never wink. The funniest available line is usually the most literal one ("indistinguishable from nothing" is the accurate statistical description). If a line is trying to be funny, it fails.
- Every clause names something, quantifies something, or lands a joke. Hedged winks and unquantified asides get cut: say Apple, not "a certain fruit-themed company". A parenthetical must carry a figure to live.
- When compressing, kill whole beats rather than miniaturizing them.
- Numbers are numerals, never spelled out: 84 not eighty-four, 43 not forty-three, 3 not three. This covers every cardinal count in frontmatter and body, including one that opens a sentence. The exceptions are words that are not counts: the pronoun "this one", the adverb "twice", ordinals ("the tenth case"), and distributive "one per exhibit". Applied retroactively to exhibits 001 to 009 and note 001. Never renumber a verbatim source title or a quoted phrase: 003 cites "two Chinese provinces admit to faking data" and 006 cites "A Six-Year Multilevel Analysis of Project D.A.R.E." because that is what those sources are called. A restyle like this is typography, not a correction, and does not go in src/data/corrections.ts, which is for claims that were wrong.

## Attribution rule (non-negotiable)

- The narrator never says a country or person lied. Accusations appear only as documented institutional acts: the IMF's censure, a party disciplinary ruling, a court filing, Krugman's coinage, a statistics office correcting itself.
- Named individuals appear only with an institutional paper trail, and claims about them are reported ("leaked cables reported him telling..."), never asserted.
- Category lines describe the structure of the gap, never a moral verdict. They stay flat: the header plants, the body delivers the twist.

## Exhibit template

This is the schema `src/content/config.ts` actually enforces. It supersedes any other description of exhibit structure; if a draft doesn't match this, fix the draft, not the schema.

Frontmatter fields (all required unless marked optional):
- `title`, `country`, `status`, `category`, `teaser`: strings.
- `exhibit`: string, zero-padded to match the file name (`"006"`, not `6`).
- `tags`: array of strings, from the vocabulary below.
- `date`: YAML date. Must be the exhibit's actual publish day (the day it's built into the site), not a draft or research date. The homepage and tag/country pages sort newest-first by this field (ties broken by exhibit number, descending), so a stale draft date pushes a newer exhibit below an older one.
- `ledgerTitle`: string, e.g. `"The numbers: West and O'Neal 2004"`.
- `ledger`: array of `{ label, value, gap? }` rows — this is "The numbers" table. Set `gap: true` on the one row that is the discrepancy.
- `ledgerNote` (optional): one line under the table.
- `verdict`: array of `{ key, value, long? }` — the scoreboard. Always exactly three rows: `Fraud detected`, `Rules broken`, and a `Usefulness of ...` row. The usual third key is `Usefulness of the headline figure`; live variants are `...of headline figure` (001, 002, 003), `...of the claimed figure` (005), and `...of headline metric` (006). Match the exhibit's phrasing; prefer `Usefulness of the headline figure` for new exhibits. Set `long: true` on any row whose value runs past a few words.
- `verdictNote`: string, the closing paragraph that follows the scoreboard.
- `chartNote` (optional): use only when there is deliberately no chart (see exhibit 003); any exhibit with a `chartNote` renders a `ChartPending` note in place of a chart component, automatically. The note must state the reason there is no chart, never a TODO ("pending" is a marker the audit greps for).
- `correctionNote` (optional): one line describing a published correction; renders a "Corrected." notice linking to `/corrections/` (see exhibit 006).
- `sources`: array of `{ name?, text, url?, urlLabel? }`. Only set `url`/`urlLabel` for a source you have an actual link for; never fabricate one to fill the field.
- `disclosure`: string. Must state the file was drafted with AI (Claude), that editorial voice and errors are the author's, and that every figure was checked against the linked primary source.

Body (markdown, rendered between the ledger and the verdict), sections in order: `## The incident` · `## Who lied` (recurring; the answer varies per exhibit) · `## The fix` (when one exists) · `## The bit continues` (when the story is live, use instead of The fix). Nothing else goes in the body — no numbers table, no verdict, no chart spec, no sources, no disclosure. Those all live in frontmatter above and render through `Ledger.astro` / `Verdict.astro` / `Receipts.astro`. Body length: 500 words maximum across these sections.

Chart wiring is not a frontmatter field. Each exhibit's chart component (e.g. `src/components/DareChart.astro`) is built separately and switched in by exhibit number inside `src/layouts/ExhibitLayout.astro` (`{data.exhibit === '006' && <DareChart />}`). Adding a new exhibit with a chart means both writing the component and adding that line.

- Body length: 500 words maximum, a two-minute read ending at the verdict.
- Disclosure always includes: drafted with AI (Claude), editorial voice and errors mine, every figure checked against the linked primary source.

## Lesson template

A lesson lives in `src/content/lessons/NNN-slug.md` and renders at `/lessons/NNN-slug/` through `LessonLayout.astro`. Schema in `src/content/config.ts`; the rules zod can't express are in `scripts/check-house-rules.mjs`, all blocking.

Frontmatter (all required unless marked optional):
- `title`, `teaser`: strings. `lesson`: 3-digit string matching the file name. `feature`: the Claude Code feature, spelled exactly as `/stack` groups it (`Hooks`, `Subagents`, `Slash commands and skills`, `CLAUDE.md and memory`, `Settings and permissions`, `Headless mode`, `Models and effort`), because `/stack` links a feature to its lesson by this string.
- `status`: `in use` or `not used yet`. A lesson about a feature this repo does not use says so here and in the body.
- `date`: publish day, as for an exhibit. Lessons list in course order (001 first), not by date.
- `checkedOn`: `{ claudeCode, date }`. The Claude Code version (`claude --version`) and day the lesson's claims were checked. Claude Code changes weekly: a lesson states what was true on that version and never says "currently" or "the latest".
- `livesIn`: array of `{ path, what, tracked? }`. Every file or folder the lesson is about. A repo path must exist (the check fails the build when a file is moved or deleted, so a lesson can't describe a setup that is gone). A path outside the repo starts with `~` and sets `tracked: false`. A repo file git ignores also sets `tracked: false`; the check then requires only that git does not track it, because a CI checkout has no such file (the first deploy of the lessons failed on exactly this).
- `changed` (optional): array of `{ version, text, url? }`. Changelog entries on this feature, with the version that shipped each. The `text` is the changelog's own line, quoted or closely paraphrased; never a guess at what changed.
- `sources`: array of `{ text, url }`. Every one has a link. Only pages actually fetched when the lesson was checked.
- `disclosure`: as for an exhibit: drafted with AI (Claude), editorial voice and errors the author's, every claim checked against the linked documentation and the named files.

Body, sections in order: `## What it is` (what the documentation says, in plain words, for someone who has not used it) · `## What it does here` (this repo's files, by path, and what each does) · `## What went wrong` (optional: a failure this repo actually had with the feature, with the commit, note or correction that records it) · `## Try it` (the smallest version a reader can build in their own repo, as a short config or command). Nothing else. 700 words maximum.

Lesson evidence rules:
- A claim about Claude Code is checked against Anthropic's documentation or changelog, fetched on the `checkedOn` day, and the page is in `sources`. A claim that can't be found there is cut, or reported as this repo's own observation with the file that records it ("on 30 October every agent in the grid was handed this folder's CLAUDE.md: `reports/comparisons/README.md`").
- A claim about this repo names a tracked file or a commit. Counts ("6 agents", "5 hooks") are counted from the files on the day, not carried from an older page.
- Code blocks are copied from the repo's files or from the documentation, never written from memory.
- A lesson teaches. Explain the feature to a reader who has never opened Claude Code, then show the real thing. The deadpan voice holds; the jokes are optional and the clarity is not.

## Evidence and chart honesty

- Every figure is verified against a primary source before publishing. Sources are listed with what each one supports.
- Self-reported or unverifiable figures are labeled as such in the body or disclosure. Sometimes the provenance problem is the exhibit.
- Never fabricate or interpolate a data series. If clean chartable data does not exist, the chart section says so and the exhibit runs without one. The missing chart can be the point.
- Wikipedia is never cited as a source. It may be used to find primary sources, which are then verified and cited directly. If a claim cannot be traced to a primary source, the claim is cut.

## Category vocabulary (do not blur)

Structural categories describe the gap's shape: "nobody lied" (001, reused by 009), "the IMF's only censure" (002), "the parts exceeded the whole" (003), "the summer did it" (004), "the evidence was a highlight reel" (005), "indistinguishable from nothing" (006), "parroting" (007, drawn from the taxonomy below), "the baseline did the work" (008), "the citations were somewhere else" (010), "the correction needed a correction" (011), "the errors compounded" (012), "citation needed" (013, drawn from the taxonomy below, reused by 016), "the file was too big" (014), "the count depended on who was counting" (015, reused by 018), "the assumptions were the data" (017), "the census was a sample" (019). Reuse is allowed when the shape genuinely repeats, and a taxonomy item may serve as a category when the evidence failure is the shape.

Evidence-failure taxonomy. Diagnostic: go looking for the source and see what you find.
1. trust me, bro: no source was ever offered; pure confident assertion.
2. parroting: a source exists, nobody checked, and it is embarrassing.
3. citation needed: everyone assumes a source exists; none has ever been produced.
4. the evidence was a highlight reel: a source exists, looks authoritative, collapses on inspection.

## Tags (reuse ruthlessly, no near-duplicates)

Cross-cutting threads: correlation-someone-believed, outlived-the-evidence, measurement-definitions.
Domain tags: healthcare, crime, education, epidemiology, gdp, national-accounts, inflation, imf, provincial-data, environment.
Region tags: europe, asia, latin-america, africa.
Meta tags: self-audit (010, the only exhibit whose subject is this site).
Country is its own frontmatter field and is never a tag. This list is the live vocabulary as of exhibit 019 (mirrored in the `TAGS` set in `scripts/check-house-rules.mjs`); before inventing a tag, check what the existing exhibits actually use (`grep "^tags:" src/content/exhibits/*.md`), because a near-duplicate of a live tag (eu next to europe) is worse than no tag.

## Notes and the review pipeline

- There is a second content collection, `notes` (`src/content/notes/`, schema in `config.ts`: `title`, `date`, `teaser`, optional `disclosure`). Notes are behind-the-scenes entries, rendered at `/notes/` and in the homepage feed with the exhibits, newest first by `date` (on the same day an exhibit comes first, and same-day notes run higher number first). A note's `date` is its publish day, like an exhibit's. Notes have no word limit: the 500-word cap is an exhibit rule. Same evidence rules as exhibits: if a note cites the repo's own files, those files must be tracked in the repo. A wrong claim in a published note is corrected like an exhibit's: an entry in `src/data/corrections.ts` with `note: 'NNN'` in place of `exhibit:`, and the note's disclosure dated to the commit that fixed it.
- Every exhibit gets a fact-check pass (fact-checker agent, writes `fact-check-output.json` at the repo root) and a DeepSeek second opinion against the full source texts: `node scripts/fetch-sources.mjs NNN` first (texts land in `reports/NNN-slug/sources/`, gitignored; only `manifest.json` is tracked; a bot-walled source can be saved there by hand from a browser copy and is recorded as "manual"), then `bash scripts/second-opinion.sh`, which loads `DEEPSEEK_API_KEY` from `.env` and runs `second-opinion.mjs` on that JSON (the `.mjs` alone does not read `.env`); DeepSeek must quote what it relied on and the script checks the quote is in the source; claims whose source could not be fetched fall back to the fact-checker's passage. `scripts/compare-reviews.mjs` diffs the two verdict sets.
- Agent runs have a size. A research prompt asks for the 4 or 5 facts the exhibit stands on, not every fact that might help. Launch the exhibit-researcher and the exhibit-drafter at medium effort (the Agent tool's `effort`) unless the human asks for more; the other agents follow the session. A research run past about 10 minutes gets checked in the model log and told to report what it has. Pages that turn the researcher away are fetched by the main session, with curl or a browser copy, when it checks the primaries before writing the brief. The evidence is in notes 002 and 003.
- Every drafter run's prompt, the brief exactly as it read it, and each version of the draft are saved to `reports/NNN-slug/drafting/<date>-<run>/` by a `SubagentStop` hook (`scripts/archive-drafts.mjs`; `--backfill` recovers runs still in the transcripts, which were 012 to 017 when it was written). Model-and-effort comparisons (`scripts/compare-drafts.mjs`) redraft an exhibit from that archived brief as headless Claude Code sessions (`claude -p`) in a plain copy of the repo from before it shipped, kept in the system temp folder, and keep their plan, prompts, drafts and `results.json` in `reports/comparisons/<name>/`. The copy sits outside this folder because an agent launched from a session here is handed this folder's CLAUDE.md and Claude Code memory index, whatever checkout it reads; the first comparison's agents were. The 017 grid is the benchmark: when the model log shows an alias serving a new model, run `/benchmark` (procedure and caveats in `reports/comparisons/README.md`). The root JSON working copies are gitignored; the archived per-exhibit copies under `reports/NNN-slug/` are tracked, because published notes cite them.

## Methodology page

`/methodology` publishes the method: every agent, hook, skill, slash command, MCP server, plugin, script, workflow and dependency, plus each agent's model history and a changelog of tooling commits. It is built from the repo, not written by hand, so it can't describe a setup that no longer exists.

- What exists is discovered at build time by `scripts/lib/inventory.mjs` (agent frontmatter, `.claude/settings.json` hooks and plugins, `.claude/skills/`, `.claude/commands/`, `.mcp.json`, `scripts/`, `.github/workflows/`, `package.json`). Models, tools, triggers and versions come from the files themselves; never restate them in prose.
- What each tool is for lives in `src/data/methodology.mjs`: one `entries` row per discovered id (`role` and `why`), the `pipeline` steps, `external` services, and `offRepo` items.
- **Adding, renaming or removing any tool means updating `src/data/methodology.mjs` in the same commit.** `scripts/check-methodology.mjs` enforces it: a tool without an entry, an entry without a tool, a pipeline step naming a missing id, or an em dash fails `prebuild`. The same script runs as a PostToolUse hook when a tooling file is written, as a warning, because the tool is written before its entry.
- How the method got here lives in the `eras` array in the same file, rendered as "How it got here": oldest first, no dates, each row naming what changed, why, and the commits that made it. **A tooling change that alters how exhibits get made adds an `eras` row or extends the latest one, in the commit straight after it, pushed together.** (An era cites the commits that made the change, and a commit can't contain its own hash.) `check-methodology.mjs` fails the build if a cited commit doesn't exist, the commits across all eras aren't in git order, an era with no commits lacks a `selfReported` line saying why, or an era's `note` slug has no note.
- A fact the inventory can't discover (an outside service, a default model inside a script) goes in `external` with a `receipt`: a repo file and a string it must contain. When the file stops saying so, the build fails and the write-up gets revisited.
- Project tooling goes in tracked files. Anything in `.claude/settings.local.json`, `.env` or Claude Code memory is invisible to the page; if it is part of the method, say so in `offRepo`.
- Agent files name models by alias (`opus`, `sonnet`, `haiku`) on purpose, so upgrades arrive without a commit. What actually ran is logged instead: a `SubagentStop` hook runs `scripts/log-models.mjs --hook`, which copies each agent run's served model id, the effort each turn ran at, any model or effort named at launch, the task description, the Claude Code version, how long the run took and its tool calls by type from Claude Code's transcripts into `reports/model-log.jsonl` (tracked), and the page renders it as "Models that actually ran". No agent file sets an effort, so an agent runs at the session's effort, turn by turn. Runs whose task description starts with `Compare:` were the first model-and-effort comparison's agents (`scripts/compare-drafts.mjs`) and are left off the page; headless comparison runs are not agent runs here and never reach the log. Transcripts are deleted after 30 days, so if the hook missed runs, `node scripts/log-models.mjs --backfill` recovers whatever is still on disk.
- `/stack` is the short version for a learner: every Claude Code file this project uses, grouped by feature, each marked in git, in the repo but not in git, or on this machine only. Agents, hooks, commands, skills, MCP servers and plugins come from the same inventory. The other places (CLAUDE.md, the 3 settings files, memory, transcripts, what the hooks write) are rows in `src/data/stack.mjs`, and `src/pages/stack.astro` fails the build if a tracked path is gone or a feature listed as not in use turns up in the repo.
- The changelog needs full git history. `deploy.yml` checks out with `fetch-depth: 0`, and the page refuses to build from a shallow clone.

## Audits

- The `auditor` agent (`.claude/agents/auditor.md`) checks the whole repo for consistency after things ship: docs against code, each exhibit against its own sources and the corrections log, the About and methodology copy against the agents, deploy health. It reports and never fixes. Its report goes to `reports/audits/YYYY-MM-DD.md` (tracked), starting with the `Audited commit:` line the trigger reads.
- **Audits run automatically.** `scripts/audit-due.mjs` runs as a SessionStart hook and counts new sessions (startup and /clear, not resume or compact) since the newest audit report. At 4, if anything has been committed since that audit, it tells the session to launch the auditor. The human has asked for this standing: when that notice appears, launch the auditor in the background without asking, say so in 1 line, and carry on with the request. A human still decides which findings get fixed. Check the count by hand with `node scripts/audit-due.mjs --status`.
- A finding that a published claim was wrong goes in `src/data/corrections.ts` like any other correction, with the audit report as the "caught by".

## Build conventions

- Static Astro site, GitHub Pages via Actions, base path configured in astro.config.mjs.
- Each exhibit's chart is a small Astro component with inline SVG, wired by exhibit number in `src/layouts/ExhibitLayout.astro` (there is no frontmatter chart key; see the exhibit template above). Match the existing components' style.
- Exhibit prose is never altered during build. Schema mismatches get flagged, not silently fixed.
- `scripts/check-house-rules.mjs` enforces the mechanical voice rules: em dashes and an exhibit body over 500 words are blocking; spelled-out numbers are a warning, because verbatim titles and quotes are exempt and only a human can tell. It also enforces the exhibit-template rules zod can't express, all blocking: exactly 3 verdict rows keyed `Fraud detected`, `Rules broken`, `Usefulness of ...`; exactly 1 ledger row with `gap: true`; a 3-digit `exhibit` matching the file name; the disclosure's 3 required statements; a `chartNote` that states a reason (no "pending", no trailing period); and exactly one of a chart wired in `ExhibitLayout.astro` or a `chartNote`. A tag outside the vocabulary is a warning; the script keeps its own copy of the tag list, so a new tag goes in both places. It runs automatically as a PostToolUse hook (`.claude/settings.json`) on every Write or Edit to `src/content/exhibits/`, `src/content/notes/`, `src/content/lessons/` (the lesson-template rules above: number, `livesIn` paths, source links, disclosure, sections, 700 words), or a drafter's root `exhibit-NNN-slug.md`, and again as npm's `prebuild` over every exhibit, note and lesson, which catches files that arrived another way (a `cp`, a human edit) and fails the build, locally and in the deploy workflow, on a blocking violation. In hook mode the chart rule is only a warning, because the site-builder writes the exhibit before it wires the chart; prebuild makes it blocking. By hand: `node scripts/check-house-rules.mjs <files>` or `--all`. `prebuild` then runs `scripts/check-methodology.mjs` (see Methodology page above); by hand, `npm run check:methodology`.
- `scripts/check-links.mjs` (`npm run check:links`) fetches every source `url`. A 404, 410, unknown host or other hard failure is blocking. A redirect ("moved") or a bot wall ("refused", e.g. IMF, Bloomberg, FT, JAMA, the Lancet, SAGE all 403 scripts site-wide) is a warning to check in a browser. It is deliberately not in the build, so a publisher's flaky server can't block a deploy; the committer runs it on the content files it is about to publish.
- Drafts live at the repo root as `exhibit-NNN-slug.md` (gitignored). The site-builder copies the draft into `src/content/exhibits/` and deletes the root copy once the build passes, so only one copy exists to edit.
- Publishing is always gated by a human. Nothing auto-deploys: the deploy workflow (`deploy.yml`) is `workflow_dispatch`-only, never triggered by a `push` event, so no commit reaching `main` by any path deploys on its own. The one exception is the human command itself: when a human tells the committer agent "commit and push," that instruction is the gate, and the agent dispatches the deploy workflow as its last step and confirms it goes green. A `git push` from any other source (a person pushing directly, a different agent, CI) does not deploy.
