import { defineCollection, z } from 'astro:content';

const exhibits = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    exhibit: z.string(),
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
    correctionNote: z.string().optional(),
  }),
});

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    teaser: z.string(),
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
    changed: z
      .array(z.object({ version: z.string(), text: z.string(), url: z.string().optional() }))
      .optional(),
    sources: z.array(z.object({ text: z.string(), url: z.string() })),
    disclosure: z.string(),
  }),
});

export const collections = { exhibits, notes, lessons };
