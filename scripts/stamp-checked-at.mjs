#!/usr/bin/env node
// Replaces the checkedAt the fact-checker typed with the time its report was written, read from Claude Code's transcript.
//
// The fact-checker's tools (Read, Grep, Glob, WebFetch, WebSearch, Write)
// include none that reports the time, so the checkedAt it writes is a guess:
// exhibit 020 found 8 of the 24 reports for exhibits 012 to 019 stamped hours
// after the commit that contains them. Claude Code timestamps every line of a
// run's transcript, so the moment the Write of fact-check-output.json came
// back is a real clock. This script puts that moment in checkedAt and keeps
// what the agent typed beside it as checkedAtTyped. Nothing else in the file
// changes, byte for byte.
//
// It stamps only a report whose contents are still exactly what that Write
// put there, and never one that already has a checkedAtTyped.
//
// Two ways to run it:
//   as a Claude Code SubagentStop hook on the fact-checker (--hook): stamps the
//     report from the run that just ended, and never blocks it.
//   node scripts/stamp-checked-at.mjs --transcript <agent-run .jsonl> [--dry-run]:
//     the same for 1 run by hand; --dry-run prints the change and writes nothing.
//     --into <file> stamps an archived copy of the report instead, as was done
//     for exhibit 020's 4 reports on 9 December 2026, before their transcripts
//     were deleted.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPORT = 'fact-check-output.json';
const STAMP = /("checkedAt"\s*:\s*)"([^"]*)"(,?)(\r?\n)([ \t]*)/;

const jsonl = (f) =>
  readFileSync(f, 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .flatMap((l) => {
      try {
        return [JSON.parse(l)];
      } catch {
        return [];
      }
    });

// The run's last Write of the report: where it went, what it said, and when
// the harness recorded it as done.
export function lastReportWrite(transcript) {
  const lines = jsonl(transcript);
  const writes = new Map();
  for (const x of lines) {
    if (x.type !== 'assistant') continue;
    for (const c of x.message?.content ?? []) {
      if (c.type === 'tool_use' && c.name === 'Write' && path.basename(c.input?.file_path ?? '') === REPORT) {
        writes.set(c.id, { file: c.input.file_path, content: c.input.content ?? '', at: x.timestamp });
      }
    }
  }
  let last = null;
  for (const x of lines) {
    if (x.type !== 'user' || !Array.isArray(x.message?.content)) continue;
    for (const c of x.message.content) {
      const w = c.type === 'tool_result' && !c.is_error && writes.get(c.tool_use_id);
      if (w) last = { ...w, at: x.timestamp ?? w.at };
    }
  }
  return last;
}

const norm = (s) => s.replace(/\r\n/g, '\n');

export function stamp(transcript, { dryRun = false, into = null } = {}) {
  const found = lastReportWrite(transcript);
  if (!found) return 'no successful Write of fact-check-output.json in this run; nothing stamped';
  // An archived copy (reports/NNN-slug/fact-check-output.roundN.json) takes
  // the stamp in place of the file the run wrote, under the same rule: its
  // contents must still be exactly what the run wrote.
  const w = into ? { ...found, file: path.resolve(into) } : found;
  if (!existsSync(w.file)) return `${w.file} is gone (moved or archived already); nothing stamped`;
  const text = readFileSync(w.file, 'utf8');
  if (norm(text) !== norm(w.content)) return `${w.file} has changed since the run wrote it; nothing stamped`;
  if (/"checkedAtTyped"\s*:/.test(text)) return `${w.file} is already stamped`;
  const m = text.match(STAMP);
  if (!m) return `${w.file} has no checkedAt line to stamp`;
  const [, key, typed, comma, eol, indent] = m;
  const out = text.replace(STAMP, `${key}"${w.at}",${eol}${indent}"checkedAtTyped": "${typed}"${comma}${eol}${indent}`);
  JSON.parse(out); // refuse to write anything that is no longer JSON
  if (!dryRun) writeFileSync(w.file, out);
  return `${dryRun ? 'would stamp' : 'stamped'} ${w.file}: checkedAt ${w.at} (the agent typed ${typed || 'nothing'})`;
}

async function readStdin() {
  let s = '';
  for await (const chunk of process.stdin) s += chunk;
  return s;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.includes('--hook')) {
    // Never fail the fact-checker over its timestamp.
    try {
      const input = JSON.parse((await readStdin()) || '{}');
      if (input.agent_type === 'fact-checker') {
        const tp = input.transcript_path ?? '';
        const sessionDir = path.join(path.dirname(tp), path.basename(tp, '.jsonl'));
        const file = input.agent_transcript_path ?? path.join(sessionDir, 'subagents', `agent-${input.agent_id}.jsonl`);
        if (existsSync(file)) console.error(`stamp-checked-at: ${stamp(file)}`);
      }
    } catch (err) {
      console.error(`stamp-checked-at: ${err.message}`);
    }
  } else if (args.includes('--transcript')) {
    const file = args[args.indexOf('--transcript') + 1];
    const into = args.includes('--into') ? args[args.indexOf('--into') + 1] : null;
    console.log(stamp(file, { dryRun: args.includes('--dry-run'), into }));
  } else {
    console.log('usage: node scripts/stamp-checked-at.mjs --hook (stdin: SubagentStop hook input) | --transcript <agent-run .jsonl> [--into <archived copy>] [--dry-run]');
  }
}
