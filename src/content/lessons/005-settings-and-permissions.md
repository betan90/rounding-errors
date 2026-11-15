---
title: "Settings and permissions"
lesson: "005"
feature: "Settings and permissions"
status: "in use"
verdict: "earns its keep"
simpler: "There is no simpler way: the hooks have to be configured somewhere, and the permission rules are what stop a prompt on every npm and git command."
date: 2026-11-14
teaser: "3 JSON files decide what Claude Code may do without asking. Here, the 1 in git has no permission rules in it."
checkedOn:
  claudeCode: "2.1.325"
  date: 2026-11-14
livesIn:
  - path: ".claude/settings.json"
    what: "The shared project settings, in git. Holds only hooks: 5 handlers on 3 events."
  - path: ".claude/settings.local.json"
    what: "The local project settings. In the repo folder, not in git. Holds only permissions.allow rules."
    tracked: false
  - path: "~/.claude/settings.json"
    what: "The user settings for every project on this machine: default model and effort, and allow rules for WebFetch and WebSearch."
    tracked: false
  - path: "src/data/methodology.mjs"
    what: "The offRepo list, which records that the local settings file is never committed."
changed:
  - version: "2.1.323"
    text: "Changed \"don't ask again\" so an allow rule that looks like it holds a secret, or would be saved to a `settings.local.json` that git tracks, lasts for the session only"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.319"
    text: "Added `permissions.denyInsteadOfPrompting` setting…"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.314"
    text: "Added `permissions.blockWritesOutsideWorkingDirectories`…"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Claude Code docs: settings (the settings files, precedence, how lists combine)"
    url: "https://code.claude.com/docs/en/settings"
  - text: "Claude Code docs: permissions (rule order, rule syntax, permission modes)"
    url: "https://code.claude.com/docs/en/permissions"
  - text: "Claude Code changelog, read from 2.1.295 to 2.1.325"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 14 November 2026 and this repository's files. Every claim about Claude Code was checked against the linked documentation, and every claim about the repo against the named files. The changelog was read from 2.1.295 to 2.1.325 only. Editorial voice and errors are mine."
---

## What it is

Settings are JSON files that configure Claude Code: hooks, the default model, and permissions. Permissions are the rules that decide which tool calls Claude Code may make without stopping to ask you first.

There are 4 settings files. `~/.claude/settings.json` is yours and applies to every project. `.claude/settings.json` is the shared project file, and the documentation says to "commit it so teammates get it". `.claude/settings.local.json` is the same project's personal file. A managed file is set by an organization.

When 2 files set the same plain setting, 1 wins, in this order: "highest first: managed settings, command line, project local, shared project, user." Lists work differently: "When you set the same list key, such as `permissions.allow`, in more than one file, Claude Code combines the lists instead of picking one."

A permission rule names a tool and, in brackets, what it applies to. The documentation's examples are `Bash(npm run build)`, `Read(./.env)` and `WebFetch(domain:example.com)`. Spacing matters: "`Bash(ls *)` requires a space after `ls`, so `lsof` doesn't match. `Bash(ls*)` has no space, so it matches `lsof` too."

Rules come in 3 kinds, and "Rules are evaluated in order: deny, then ask, then allow. The first match in that order determines the outcome, and rule specificity doesn't change the order." A narrow allow rule does not beat a broad deny rule.

On top of the rules sits a permission mode: `default` (labeled "Manual"), `acceptEdits`, `plan`, `auto`, `dontAsk` and `bypassPermissions`. `dontAsk` "Auto-denies every call that would otherwise prompt".

## What it does here

This repo has all 3 non-managed files, and only 1 of them is in git.

`.claude/settings.json` is in git and holds no permission rules at all. It holds only hooks: 5 handlers, all `type: command`, on 3 events (`PostToolUse`, `SubagentStop`, `SessionStart`). Lesson 003 covers them.

`.claude/settings.local.json` sits in the same folder and is not in git. It holds only `permissions.allow` rules, such as `Bash(npm run *)`, `Bash(git add *)` and `WebFetch(domain:nij.ojp.gov)`, plus many one-off `curl` lines. Those were saved from permission prompts answered with the option the documentation calls "Yes, and don't ask again": the rule lands in this file. `src/data/methodology.mjs` lists the file under `offRepo`: "Per-machine permission settings. Never committed, so never read for this page."

`~/.claude/settings.json` is outside the repo. It sets the default model and effort and allows `WebFetch` and `WebSearch`.

Because lists combine, a session in this folder runs with the allow rules of both untracked files at once. Someone who clones the repo gets the hooks and none of the permissions.

## Try it

Create `.claude/settings.local.json` in a repo you work in. This is this repo's own file, cut down to 1 rule:

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run *)"
    ]
  }
}
```

Start a session and ask Claude Code to run 1 of your npm scripts. It runs without a prompt. Keep the space before the `*`, for the same reason `Bash(ls *)` does not match `lsof`. Check that git does not track the file: since 2.1.323, a "don't ask again" answer that would be saved to a tracked `settings.local.json` lasts for the session only. To share a rule with everyone on the repo, put the same block in `.claude/settings.json` and commit it.
