// The hand-written half of /stack: the places Claude Code keeps things for
// this project that scripts/lib/inventory.mjs does not discover as tools.
// Agents, hooks, commands, skills, MCP servers and plugins are discovered and
// need no row here.
//
// src/pages/stack.astro checks every row at build time:
//   - a `repo` path must exist, and git says whether it is tracked
//   - a `machine` path (starts with ~) is outside the repo and is shown as such
// `feature` must match a lesson's `feature` for the row to link to it.

export const places = [
  {
    feature: 'CLAUDE.md and memory',
    path: 'CLAUDE.md',
    what: 'The house rules. Claude Code loads it into every session started in this folder, and into every agent a session launches.',
  },
  {
    feature: 'CLAUDE.md and memory',
    path: '~/.claude/projects/<this-project>/memory/',
    what: 'Claude Code memory: 1 file per fact, plus MEMORY.md, the index loaded into each session. Written by Claude, on 1 machine.',
  },
  {
    feature: 'CLAUDE.md and memory',
    path: '.claude/rules/exhibits.md',
    what: 'The attribution rule, how a draft gets its number, the exhibit template, the category vocabulary and the tags. Loads only when Claude opens an exhibit, a draft, a chart component or the corrections log.',
  },
  {
    feature: 'CLAUDE.md and memory',
    path: '.claude/rules/lessons.md',
    what: 'The lesson template and the lesson evidence rules. Loads only when Claude opens a lesson, a lesson brief or the new-lesson skill.',
  },
  {
    feature: 'Slash commands and skills',
    path: '.claude/skills/new-lesson/brief-template.md',
    what: 'A supporting file: the shape of a lesson brief, which the new-lesson skill points to and Claude reads when it gets to that step.',
  },
  {
    feature: 'Settings and permissions',
    path: '.claude/settings.json',
    what: 'Project settings, shared through git. Here it holds the hooks and nothing else.',
  },
  {
    feature: 'Settings and permissions',
    path: '.claude/settings.local.json',
    what: 'Per-machine permission rules, added each time a permission prompt was answered "Yes, and don\'t ask again".',
  },
  {
    feature: 'Settings and permissions',
    path: '~/.claude/settings.json',
    what: 'User settings for every project on the machine: the default model and effort level, and 2 blanket permissions.',
  },
  {
    feature: 'Hooks',
    path: '.claude/audit-state.json',
    what: 'The session counter the SessionStart hook keeps between sessions.',
  },
  {
    feature: 'Hooks',
    path: 'reports/model-log.jsonl',
    what: 'What the log-models.mjs hook writes: 1 line per agent run in Claude Code, with the model that answered.',
  },
  {
    feature: 'Hooks',
    path: 'reports/017-illegal-gdp/drafting',
    what: 'What the archive-drafts.mjs hook writes: each exhibit-drafter run\'s prompt, brief and drafts. 1 folder per exhibit made in Claude Code from 012 on.',
  },
  {
    feature: 'Subagents',
    path: '~/.claude/projects/<this-project>/',
    what: 'Transcripts of every session and agent run, as JSONL. Claude Code deletes them after 30 days by default; the 2 hooks above copy out what the site cites, and stamp-checked-at.mjs reads the time of each fact-check report from them.',
  },
  {
    feature: 'Headless mode',
    path: 'scripts/compare-drafts.mjs',
    what: 'Starts Claude Code with no terminal (claude -p), 1 session per benchmark draft, in a copy of the repo kept in the system temp folder.',
  },
  {
    feature: 'Headless mode',
    path: 'reports/comparisons',
    what: 'What those sessions leave behind: the plan, the prompts, the drafts, each run\'s JSON result, and results.json.',
  },
  {
    feature: 'Models and effort',
    path: '.claude/agents',
    what: 'Each agent file names a model by alias on its model line. 3 of them, the exhibit-researcher, the exhibit-drafter and the lesson-drafter, set effort: medium; the rest name no effort level and follow the session.',
  },
];

// Claude Code features this project does not use. Stated, so that absence
// from the page is not read as an oversight. A discovered tool of the same
// kind makes the row untrue, and stack.astro fails the build.
export const unused = [
  { kind: 'plugin', feature: 'Plugins', where: 'enabledPlugins in .claude/settings.json', why: 'Nothing here is packaged for another repo to install.' },
];

// The table at the top of /stack: 1 row per Claude Code feature this project
// uses. `feature` matches a lesson's `feature`; `where` is the short answer,
// and the sections below the table list every file. Counts are not written
// here: stack.astro counts agents, hooks and commands from the inventory.
export const features = [
  {
    feature: 'CLAUDE.md and memory',
    what: 'Instructions Claude Code loads into every session, and notes Claude keeps between sessions.',
    how: 'CLAUDE.md holds the rules every session needs: voice, evidence, the pipeline, the build. The exhibit and lesson templates sit in 2 rule files that load only when a matching file is opened. Memory holds lessons from past mistakes and open items, on 1 machine.',
    where: 'CLAUDE.md · .claude/rules/ · ~/.claude/projects/<this-project>/memory/',
  },
  {
    feature: 'Subagents',
    what: 'A second Claude with its own instructions, tools and model, started by the main session for 1 job.',
    how: '{agents}: research, drafting, fact-checking, building, committing and auditing each get their own agent with only the tools the job needs, and lessons have their own drafter and checker. The checker did not write the draft; the committer only gets git.',
    where: '.claude/agents/',
  },
  {
    feature: 'Hooks',
    what: 'Commands Claude Code runs by itself at fixed moments, whether or not Claude remembers to.',
    how: '{hooks}: stop a push to main that does not come from the committer, check the house rules after every file Claude writes, warn when a tool has no write-up, log which model ran each agent, backfill that log at every session start, archive each drafter brief, date each fact-check report from Claude Code\'s own clock, count sessions until an audit is due, and hold a turn open when the build would fail.',
    where: '.claude/settings.json → scripts/',
  },
  {
    feature: 'Slash commands and skills',
    what: 'A saved procedure you start by typing /name.',
    how: '{skills}: /benchmark reruns the drafting benchmark when a model changes and stops for a yes before it spends money; /new-lesson walks a session through making a lesson. Only a human can start either.',
    where: '.claude/skills/',
  },
  {
    feature: 'Settings and permissions',
    what: 'JSON files that configure Claude Code and say which tool calls run without asking.',
    how: 'The tracked project file holds the hooks. The permission rules sit in 2 untracked files, so a clone gets the hooks and none of the permissions.',
    where: '.claude/settings.json · .claude/settings.local.json · ~/.claude/settings.json',
  },
  {
    feature: 'Headless mode',
    what: 'Claude Code run from a script with no terminal: claude -p.',
    how: 'The benchmark starts 1 headless session per draft, in a copy of the repo outside this folder, so no draft sees this project\'s CLAUDE.md or memory.',
    where: 'scripts/compare-drafts.mjs → reports/comparisons/',
  },
  {
    feature: 'MCP servers',
    what: 'A separate program that gives Claude Code more tools. Claude Code starts it and talks to it over the Model Context Protocol.',
    how: '1 local server, pdf-text, gives the exhibit-researcher a tool that reads a PDF, which its web fetch tool can\'t. In an interactive session Claude Code runs a project\'s server only after a human approves it once.',
    where: '.mcp.json → scripts/pdf-text-mcp.mjs',
  },
  {
    feature: 'Models and effort',
    what: 'Which Claude model answers, and how much thinking it is allowed.',
    how: 'Agent files name a model by alias, so upgrades arrive with no commit. A hook logs the model that actually answered, and the benchmark compares each new model with the old one on the same brief.',
    where: '.claude/agents/ (model line) · reports/model-log.jsonl',
  },
];
