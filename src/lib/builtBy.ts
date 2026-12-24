import type { CollectionEntry } from 'astro:content';
import { claudeDuet } from '../data/methodology.mjs';

// Who built an exhibit, shown beside its number on its page and in every list:
// "036 · Built by Claude Duet". Read from the claude-duet tag, so nothing is
// written per exhibit. 001 is the 1 exception, by this site's own record: it
// was written and built in claude.ai chat, before there was a repo (the first
// row of "How it got here" on /methodology).
export function builtBy(data: CollectionEntry<'exhibits'>['data']): { how: string; who: string } {
  if (data.exhibit === '001') return { how: 'Built in', who: 'claude.ai chat' };
  return { how: 'Built by', who: data.tags.includes(claudeDuet.tag) ? 'Claude Duet' : 'Claude Code' };
}
