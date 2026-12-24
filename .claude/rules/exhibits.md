---
paths:
  - "src/content/exhibits/**"
  - "exhibit-*.md"
  - "src/components/*Chart.astro"
  - "src/layouts/ExhibitLayout.astro"
  - "src/data/corrections.ts"
---

# Exhibit rules

These load when Claude reads or writes an exhibit, a root draft, a chart component, the exhibit layout or the corrections log. Until 14 November 2026 they were sections of CLAUDE.md, loaded into every session; the voice, evidence, pipeline and build rules are still there. Agents that work on exhibits are also told to read this file by name.

## Attribution rule (non-negotiable)

- The narrator never says a country or person lied. Accusations appear only as documented institutional acts: the IMF's censure, a party disciplinary ruling, a court filing, Krugman's coinage, a statistics office correcting itself.
- Named individuals appear only with an institutional paper trail, and claims about them are reported ("leaked cables reported him telling..."), never asserted.
- Category lines describe the structure of the gap, never a moral verdict. They stay flat: the header plants, the body delivers the twist.

## Exhibit template

This is the schema `src/content/config.ts` actually enforces. It supersedes any other description of exhibit structure; if a draft doesn't match this, fix the draft, not the schema.

Frontmatter fields (all required unless marked optional):
- `title`, `country`, `status`, `category`, `teaser`: strings.
- `exhibit`: string, zero-padded to match the file name (`"006"`, not `6`).
- `tags`: array of strings, from the vocabulary below. An exhibit made in Claude Duet also carries `claude-duet` (see Tags).
- `date`: YAML date. Must be the exhibit's actual publish day (the day it's built into the site), not a draft or research date. The homepage and tag/country pages sort newest-first by this field (ties broken by exhibit number, descending), so a stale draft date pushes a newer exhibit below an older one.
- `ledgerTitle`: string, e.g. `"The numbers: West and O'Neal 2004"`.
- `ledger`: array of `{ label, value, gap? }` rows: this is "The numbers" table. Set `gap: true` on the one row that is the discrepancy.
- `ledgerNote` (optional): one line under the table.
- `verdict`: array of `{ key, value, long? }` : the scoreboard. Always exactly 3 rows: `Fraud detected`, `Rules broken`, and a `Usefulness of ...` row. The usual third key is `Usefulness of the headline figure`; live variants are `...of headline figure` (001, 002, 003), `...of the claimed figure` (005), and `...of headline metric` (006). Match the exhibit's phrasing; prefer `Usefulness of the headline figure` for new exhibits. Set `long: true` on any row whose value runs past a few words.
- `verdictNote`: string, the closing paragraph that follows the scoreboard.
- `chartNote` (optional): use only when there is deliberately no chart (see exhibit 003); any exhibit with a `chartNote` renders a `ChartPending` note in place of a chart component, automatically. The note must state the reason there is no chart, never a TODO ("pending" is a marker the audit greps for).
- `madeNote` (optional): what Claude did and what the human did, for an exhibit Claude Code made with minimal human input. It renders under the title, after "Made by Claude Code, with minimal human input." (see exhibit 035). Set it only when the human asks for it.
- `madeModel` and `madeCost` (optional, with `madeNote`): the models that did the work, and what its tokens would have cost at API list prices, as 2 more lines in the same box. The token counts, the prices with the date they were read, and how a shared session was split go in `reports/NNN-slug/cost.json`; the price list is a source, and the disclosure says the figure is an estimate and not a bill.
- `correctionNote` (optional): one line describing a published correction; renders a "Corrected." notice linking to `/corrections/` (see exhibit 006).
- `sources`: array of `{ name?, text, url?, urlLabel? }`. Only set `url`/`urlLabel` for a source you have an actual link for; never fabricate one to fill the field.
- `disclosure`: string. Must state the file was drafted with AI (Claude), that editorial voice and errors are the author's, and that every figure was checked against the primary source, linked where it is online. A source with no link (a print record, a repo file) is named in `sources` and the disclosure says the figure was checked against it.

Body (markdown, rendered between the ledger and the verdict), sections in order: `## The incident` · `## Who lied` (recurring; the answer varies per exhibit) · `## The fix` (when one exists) · `## The bit continues` (when the story is live; it may follow The fix, as in 001, 002, 007 and 013). A heading may carry a suffix after a colon or comma ("## The fix, eventually"). Nothing else goes in the body: no numbers table, no verdict, no chart spec, no sources, no disclosure. Those all live in frontmatter above and render through `Ledger.astro` / `Verdict.astro` / `Receipts.astro`. Body length: 500 words maximum across these sections, a 2-minute read ending at the verdict.

Chart wiring is not a frontmatter field. Each exhibit's chart component (e.g. `src/components/DareChart.astro`) is built separately and switched in by exhibit number inside `src/layouts/ExhibitLayout.astro` (`{data.exhibit === '006' && <DareChart />}`). Adding a new exhibit with a chart means both writing the component and adding that line.

## Category vocabulary (do not blur)

Structural categories describe the gap's shape: "nobody lied" (001, reused by 009), "the IMF's only censure" (002), "the parts exceeded the whole" (003), "the summer did it" (004), "the evidence was a highlight reel" (005), "indistinguishable from nothing" (006), "parroting" (007, drawn from the taxonomy below), "the baseline did the work" (008, reused by 036), "the citations were somewhere else" (010), "the correction needed a correction" (011), "the errors compounded" (012), "citation needed" (013, drawn from the taxonomy below, reused by 016), "the file was too big" (014), "the count depended on who was counting" (015, reused by 018 and 026), "the assumptions were the data" (017), "the census was a sample" (019), "the timestamps were estimates" (020), "the gap was snow" (021), "the cause had to be on the certificate" (022), "the past depended on the method" (023), "the paperwork stayed home" (025), "the register never heard they left" (027), "the border depended on the ruler" (028), "the counting stopped at the dock" (029), "the pitch was a draft" (030), "the missing were added back in" (034). Reuse is allowed when the shape genuinely repeats, and a taxonomy item may serve as a category when the evidence failure is the shape.

Evidence-failure taxonomy. Diagnostic: go looking for the source and see what you find.
1. trust me, bro: no source was ever offered; pure confident assertion.
2. parroting: a source exists, nobody checked, and it is embarrassing.
3. citation needed: everyone assumes a source exists; none has ever been produced.
4. the evidence was a highlight reel: a source exists, looks authoritative, collapses on inspection.

## Tags (reuse ruthlessly, no near-duplicates)

Cross-cutting threads: correlation-someone-believed, outlived-the-evidence, measurement-definitions.
Domain tags: healthcare, crime, education, epidemiology, gdp, national-accounts, inflation, imf, provincial-data, environment.
Region tags: europe, asia, latin-america, africa, north-america.
Meta tags: self-audit (010, 020 and 030, the exhibits whose subject is this site); claude-duet (024 and 025, and every exhibit after them made in Claude Duet).
Country is its own frontmatter field and is never a tag. This list is the live vocabulary as of exhibit 025 (mirrored in the `TAGS` set in `scripts/check-house-rules.mjs`); before inventing a tag, check what the existing exhibits actually use (`grep "^tags:" src/content/exhibits/*.md`), because a near-duplicate of a live tag (eu next to europe) is worse than no tag.

### The claude-duet tag

`claude-duet` marks an exhibit that Claude researched, drafted and built in a Claude Duet session, a Claude app, rather than in Claude Code on the human's laptop. It is the only place that fact is recorded: the tag opens the exhibit's disclosure with "Built with Claude Duet, because free credits. Claude Duet also pushed it live, after I said yes in the chat." (`Receipts.astro`), marks its "How this exhibit was made" record as made and pushed live by Claude Duet (`MadeWith.astro`), both worded once in `claudeDuet` in `src/data/methodology.mjs`, and lists the exhibit at /tag/claude-duet/. A Claude Duet session that creates an exhibit adds the tag in the same commit, without being asked. The second sentence is there because the human asked on 24 December 2026 for every publication made there to say plainly who pushed it; it is true of an exhibit only if a Claude Duet session pushed it on the human's yes, so an exhibit made there and pushed by any other route must not carry it. A note made and pushed there has no tag, so its own `disclosure` opens with the same 2 sentences, as note 006's does. A session in Claude Code on the laptop never adds the tag, and the tag is never removed from an exhibit once published. Before 14 December 2026 the 2 exhibits made there, 024 and 025, were identified from git: they are the only exhibits whose first commit was authored by `Claude <noreply@anthropic.com>`, the identity those Claude Duet sessions committed as; every earlier exhibit was committed by the human.
