#!/usr/bin/env node
// PreToolUse hook: stops a push to main unless the committer agent is the one pushing.
//
// CLAUDE.md's rule is that publishing goes through the committer agent, after
// a human says "commit and push". It was a request until 14 November 2026,
// when the main session pushed commit 8eaf5c5 itself to fix a failed deploy.
// This makes it a check: the hook runs before every Bash or PowerShell call,
// and a `git push` that would reach main is denied unless the call comes from
// the committer.
//
// What it denies:
//   - any force push, from anyone (--force, -f, --force-with-lease)
//   - a push that reaches main, from the main session or any other agent
//   - a deploy dispatch (`gh workflow run deploy...`, or `gh api` on the
//     workflow's dispatches endpoint) from anyone but the committer. Added
//     15 November 2026: on 14 November the main session also dispatched the
//     deploy itself, and dispatching is what publishes the site.
// What it lets through:
//   - a push by the committer agent (`agent_type` in the hook input)
//   - a push of any other branch, e.g. the claude/ branches a cloud scheduled
//     task pushes its report to
//
// It answers with hookSpecificOutput.permissionDecision "deny" and a reason,
// which Claude Code shows to Claude. No output means no opinion: the normal
// permission flow applies. A hook is not a security boundary. It checks the
// command's text, so a push hidden inside a script file gets past it; the
// deploy workflow being workflow_dispatch-only is what actually gates the site.
//
// By hand:  echo '{"tool_input":{"command":"git push"}}' | node scripts/guard-push.mjs

import { execFileSync } from 'node:child_process';

const ALLOWED_AGENT = 'committer';
const PROTECTED = 'main';

async function readStdin() {
  let s = '';
  for await (const chunk of process.stdin) s += chunk;
  return s;
}

function currentBranch(cwd) {
  try {
    return execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

// The `git ... push ...` parts of a command line, 1 per chained command.
export function pushSegments(command) {
  return String(command ?? '')
    .split(/&&|\|\||;|\||\r?\n/)
    .map((s) => s.trim())
    .filter((s) => /(^|\s)git(\s+-[cC]\s+\S+)*\s+push(\s|$)/.test(s));
}

// The parts of a command line that dispatch the deploy workflow.
export function deploySegments(command) {
  return String(command ?? '')
    .split(/&&|\|\||;|\||\r?\n/)
    .map((s) => s.trim())
    .filter((s) => /(^|\s)gh\s+workflow\s+run\s+\S*deploy/.test(s) || /(^|\s)gh\s+api\b.*workflows\/\S*deploy\S*\/dispatches/.test(s));
}

export function judgeDeploy({ agentType }) {
  if (agentType === ALLOWED_AGENT) return null;
  return `the deploy is dispatched by the committer agent, after a human says "commit and push" (CLAUDE.md, Build conventions). This call came from ${agentType ? `the ${agentType} agent` : 'the main session'}. Launch the committer; do not deploy another way`;
}

export function judge(segment, { agentType, branch }) {
  const args = segment.replace(/^.*?\bpush\b/, '').trim().split(/\s+/).filter(Boolean);
  const flags = args.filter((a) => a.startsWith('-'));
  const positional = args.filter((a) => !a.startsWith('-'));
  if (flags.some((f) => f === '-f' || f.startsWith('--force') || /^-[a-zA-Z]*f[a-zA-Z]*$/.test(f))) {
    return 'a force push rewrites published history, and nothing in this repo needs one';
  }
  if (agentType === ALLOWED_AGENT) return null;
  // positional[0] is the remote; the rest are refspecs (src:dst, or a name).
  const refspecs = positional.slice(1);
  const targets = refspecs.length ? refspecs.map((r) => r.split(':').pop().replace(/^refs\/heads\//, '')) : ['HEAD'];
  const reachesMain = flags.includes('--all') || flags.includes('--mirror') || targets.some((t) => t === PROTECTED || ((t === 'HEAD' || t === '') && branch === PROTECTED));
  if (!reachesMain) return null;
  return `a push to ${PROTECTED} goes through the committer agent, after a human says "commit and push" (CLAUDE.md, Build conventions). This call came from ${agentType ? `the ${agentType} agent` : 'the main session'}. Launch the committer; do not push another way`;
}

const input = JSON.parse((await readStdin()) || '{}');
const command = input.tool_input?.command;
const segments = pushSegments(command);
const deploys = deploySegments(command);
if (segments.length || deploys.length) {
  const agentType = input.agent_type ?? '';
  const branch = segments.length ? currentBranch(input.cwd || process.cwd()) : '';
  const reasons = [
    ...segments.map((s) => judge(s, { agentType, branch })),
    ...deploys.map(() => judgeDeploy({ agentType })),
  ].filter(Boolean);
  if (reasons.length) {
    // No process.exit(): on Windows it can cut off stdout before the pipe drains.
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'PreToolUse',
          permissionDecision: 'deny',
          permissionDecisionReason: `Blocked by scripts/guard-push.mjs: ${reasons[0]}.`,
        },
      }),
    );
  }
}
