#!/usr/bin/env node
// Stop hook: when Claude is about to end its turn, runs the build's 2 checks if content or tooling changed.
//
// The house-rule check and the methodology check already run in prebuild, so
// a broken rule can't be published. This runs them earlier: at the moment
// Claude says it is done, while the session that made the change is still
// open to fix it. If either check fails, it answers `decision: "block"` with
// the failing lines as the reason, and Claude carries on instead of stopping.
//
// It can only hold the turn open once. Claude Code sets `stop_hook_active`
// when a turn is already continuing because of a Stop hook; this exits at
// once when it sees that, so a check that can't be fixed in 1 more pass
// (a decision that is the human's, say) does not loop.
//
// It does nothing when no content or tooling file is uncommitted, which is
// most turns.
//
// By hand:  echo '{}' | node scripts/stop-check.mjs

import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Uncommitted changes under these paths are what the 2 checks read.
const WATCHED = /^(src\/content\/|src\/data\/|scripts\/|\.claude\/(agents|skills|commands)\/|\.claude\/settings\.json$|\.mcp\.json$|package\.json$|CLAUDE\.md$)/;

async function readStdin() {
  let s = '';
  for await (const chunk of process.stdin) s += chunk;
  return s;
}

function dirty() {
  try {
    return execFileSync('git', ['status', '--porcelain', '--untracked-files=all'], { cwd: ROOT, encoding: 'utf8' })
      .split(/\r?\n/)
      .map((l) => l.slice(3).replace(/^"|"$/g, '').split(' -> ').pop())
      .filter((f) => f && WATCHED.test(f));
  } catch {
    return [];
  }
}

function run(script, args) {
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'scripts', script), ...args], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return '';
  } catch (e) {
    return `${e.stdout ?? ''}${e.stderr ?? ''}`.trim() || `${script} failed`;
  }
}

const input = JSON.parse((await readStdin()) || '{}');
if (!input.stop_hook_active && dirty().length) {
  const failures = [];
  const rules = run('check-house-rules.mjs', ['--all']);
  if (rules) failures.push(rules.split(/\r?\n/).filter((l) => /House-rule violations|BLOCKING/.test(l)).join('\n') || rules);
  const method = run('check-methodology.mjs', []);
  if (method) failures.push(method);
  if (failures.length) {
    // No process.exit(): on Windows it can cut off stdout before the pipe drains.
    process.stdout.write(
      JSON.stringify({
        decision: 'block',
        reason: `scripts/stop-check.mjs: the build would fail on what is in the working tree. Fix these, or say why they are left for the human, before ending the turn.\n${failures.join('\n').slice(0, 6000)}`,
      }),
    );
  }
}
