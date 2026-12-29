#!/usr/bin/env node
// SessionStart hook, with 2 things to say to the session that is starting:
//
// 1. This copy is behind GitHub. Claude Duet commits to GitHub's main and
//    deploys from there, so the laptop's copy goes stale without a sound: on
//    22 December 2026 it was 17 commits and 7 exhibits behind, on 28 December 7
//    commits and 6 exhibits. The hook fetches origin/main and counts. It never
//    merges: the session does that, because it can see what is uncommitted.
// 2. An audit is due: 4 sessions since the last one with something committed
//    in between, or 10 exhibits published since, whichever comes first. The
//    exhibits count since 28 December 2026, because the ones Claude Duet makes
//    start no session here. A hook can't launch an agent itself; it can only
//    put the instruction in front of the session that can.
//
// "Last audit" is the newest reports/audits/YYYY-MM-DD.md, which records the
// commit it audited. The session count lives in .claude/audit-state.json
// (gitignored: it's a per-machine counter, not part of the record).
//
// Counts new sessions (startup, /clear), not resumes or compactions. No
// network, or a GitHub that takes over 10 seconds: it counts from the last
// fetch and says nothing about it.
//
//   node scripts/audit-due.mjs --status   fetch and print the counts without changing them

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SESSIONS_BETWEEN_AUDITS = 4;
const EXHIBITS_BETWEEN_AUDITS = 10;
const FETCH_TIMEOUT_MS = 10000;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AUDITS = path.join(ROOT, 'reports', 'audits');
const STATE = path.join(ROOT, '.claude', 'audit-state.json');

// By date, then by the same-day suffix: a plain sort puts 2026-11-04-2.md
// before 2026-11-04.md, because "-" sorts before ".".
function byAuditOrder(a, b) {
  const key = (f) => {
    const [, date, n] = f.match(/^(\d{4}-\d{2}-\d{2})(?:-(\d+))?\.md$/);
    return [date, Number(n ?? 1)];
  };
  const [da, na] = key(a);
  const [db, nb] = key(b);
  return da.localeCompare(db) || na - nb;
}

function lastAudit() {
  if (!existsSync(AUDITS)) return null;
  const file = readdirSync(AUDITS).filter((f) => /^\d{4}-\d{2}-\d{2}(-\d+)?\.md$/.test(f)).sort(byAuditOrder).at(-1);
  if (!file) return null;
  const commit = readFileSync(path.join(AUDITS, file), 'utf8').match(/^Audited commit:\s*([0-9a-f]{7,40})/m)?.[1] ?? null;
  return { file, commit };
}

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

function fetchMain() {
  try {
    execFileSync('git', ['fetch', '--quiet', '--no-tags', 'origin', 'main'], {
      cwd: ROOT, stdio: 'ignore', timeout: FETCH_TIMEOUT_MS,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never' },
    });
    return true;
  } catch {
    return false;
  }
}

// Commits GitHub's main has and this copy lacks, and the exhibits among them.
function behindGitHub() {
  try {
    const commits = Number(git('rev-list', '--count', 'HEAD..origin/main'));
    return { commits, exhibits: commits ? exhibitsAdded('HEAD...origin/main') : [] };
  } catch {
    return { commits: 0, exhibits: [] }; // no origin/main here
  }
}

const exhibitsAdded = (range) =>
  git('diff', '--name-only', '--diff-filter=A', range, '--', 'src/content/exhibits')
    .split('\n')
    .map((f) => path.basename(f).match(/^(\d{3})-/)?.[1])
    .filter(Boolean)
    .sort();

// Since the audited commit: every commit here or on GitHub's main, and every
// exhibit published. null for a commit git doesn't know (rewritten history),
// which counts as due.
function sinceAudit(commit) {
  const tips = ['HEAD', 'origin/main'].filter((r) => { try { git('rev-parse', '--verify', '--quiet', r); return true; } catch { return false; } });
  try {
    return {
      commits: Number(git('rev-list', '--count', ...tips, ...(commit ? [`^${commit}`] : []))),
      exhibits: commit ? [...new Set(tips.flatMap((r) => exhibitsAdded(`${commit}...${r}`)))].sort() : [],
    };
  } catch {
    return { commits: null, exhibits: [] };
  }
}

async function readStdin() {
  let s = '';
  for await (const chunk of process.stdin) s += chunk;
  return s;
}

const audit = lastAudit();
let state = {};
try { state = JSON.parse(readFileSync(STATE, 'utf8')); } catch {}
// A new audit file resets the count.
if (state.lastAudit !== (audit?.file ?? null)) state = { lastAudit: audit?.file ?? null, sessions: 0 };

const status = process.argv.includes('--status');
let source = 'startup';
if (!status) {
  const input = JSON.parse((await readStdin()) || '{}');
  source = input.source ?? 'startup';
  if (['startup', 'clear'].includes(source)) state.sessions += 1;
  writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
}

// A compaction is the middle of a job: nothing to fetch for.
const fetched = source === 'compact' ? false : fetchMain();
const behind = behindGitHub();
const since = sinceAudit(audit?.commit);
const due = (state.sessions >= SESSIONS_BETWEEN_AUDITS && since.commits !== 0) || since.exhibits.length >= EXHIBITS_BETWEEN_AUDITS;
const n = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

if (status) {
  console.log(`GitHub's main: ${fetched ? 'fetched' : 'could not be fetched, counted from the last fetch'}; this copy is ${n(behind.commits, 'commit')} behind${behind.exhibits.length ? ` (exhibits ${behind.exhibits.join(', ')})` : ''}`);
  console.log(`last audit: ${audit?.file ?? 'none'} (commit ${audit?.commit ?? 'n/a'})`);
  console.log(`since: ${state.sessions} of ${n(SESSIONS_BETWEEN_AUDITS, 'session')}, ${since.exhibits.length} of ${n(EXHIBITS_BETWEEN_AUDITS, 'exhibit')}, ${since.commits ?? 'unknown'} commits; due: ${due}`);
} else {
  const msgs = [];
  if (behind.commits) {
    msgs.push(`This copy of the repo is ${n(behind.commits, 'commit')} behind GitHub's main${behind.exhibits.length ? `, which has ${behind.exhibits.length === 1 ? 'exhibit' : 'exhibits'} ${behind.exhibits.join(', ')} that this copy lacks` : ''}. ` +
      'Before you read or change anything here, run git status, then git merge --ff-only origin/main, and tell the user in 1 line. ' +
      'If git refuses because of uncommitted or unpushed work, change nothing, say what is in the way, and ask.');
  }
  if (due) {
    msgs.push(`An audit is due: ${n(state.sessions, 'session')}, ${n(since.exhibits.length, 'new exhibit')} and ${since.commits ?? 'an unknown number of'} commits since the last audit (${audit?.file ?? 'none yet'}). ` +
      `Per CLAUDE.md, ${behind.commits ? 'once this copy is up to date, ' : ''}launch the auditor agent now, in the background, then tell the user in 1 line that it is running and carry on with their request. ` +
      'When it finishes, relay its summary and point to the report in reports/audits/. Do not fix its findings without the user\'s go-ahead.');
  }
  if (msgs.length) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: msgs.join('\n\n') } }));
}
