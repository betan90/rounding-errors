import { defineCollection, z } from 'astro:content';

const exhibits = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    exhibit: z.string(),
    // The name it was drafted under, C1 (Claude Code) or D1 (Claude Duet), kept
    // once it takes its number: the model log's runs are filed under it.
    draft: z.string().regex(/^[CD][1-9]\d*$/).optional(),
    country: z.string(),
    status: z.string(),
    category: z.string(),
    tags: z.array(z.string()),
    date: z.date(),
    teaser: z.string(),
    ledgerTitle: z.string(),
    ledger: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        gap: z.boolean().optional(),
      })
    ),
    ledgerNote: z.string().optional(),
    verdict: z.array(
      z.object({
        key: z.string(),
        value: z.string(),
        long: z.boolean().optional(),
      })
    ),
    verdictNote: z.string(),
    chartNote: z.string().optional(),
    sources: z.array(
      z.object({
        name: z.string().optional(),
        text: z.string(),
        url: z.string().optional(),
        urlLabel: z.string().optional(),
      })
    ),
    disclosure: z.string(),
    madeNote: z.string().optional(),
    madeModel: z.string().optional(),
    madeCost: z.string().optional(),
    correctionNote: z.string().optional(),
  }),
});

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    teaser: z.string(),
    // The exhibit this note is the full account of. Links the 2 pages to each other.
    exhibit: z.string().regex(/^(\d{3}|[CD][1-9]\d*)$/).optional(),
    // Step records (JSON files in reports/) whose steps StepList.astro prints in full
    // at the foot of the note, so no step is retyped.
    steps: z.array(z.string()).optional(),
    disclosure: z.string().optional(),
  }),
});

// A lesson teaches 1 Claude Code feature through this repo's own use of it.
// `livesIn` is the point: scripts/check-house-rules.mjs checks every path
// (a repo path must exist; a path outside the repo starts with ~ and is
// marked tracked: false).
const lessons = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lesson: z.string(),
    feature: z.string(),
    status: z.enum(['in use', 'not used yet']),
    // How much the feature is worth here, said plainly. This setup was built
    // to learn each feature, so most of it is more than the job needs.
    verdict: z.enum(['earns its keep', 'works, but simpler would do', 'learning only']),
    // 1 or 2 sentences: what it saves here, or what the simpler way would be.
    simpler: z.string(),
    date: z.date(),
    teaser: z.string(),
    checkedOn: z.object({ claudeCode: z.string(), date: z.date() }),
    livesIn: z.array(
      z.object({
        path: z.string(),
        what: z.string(),
        tracked: z.boolean().optional(),
      })
    ),
    // What a later lesson changed in this repo after this one was written.
    // The body stays as it was checked; this says what no longer holds.
    updates: z.array(z.object({ date: z.date(), text: z.string(), lesson: z.string().optional() })).optional(),
    changed: z
      .array(z.object({ version: z.string(), text: z.string(), url: z.string().optional() }))
      .optional(),
    sources: z.array(z.object({ text: z.string(), url: z.string() })),
    disclosure: z.string(),
  }),
});

export const collections = { exhibits, notes, lessons };
