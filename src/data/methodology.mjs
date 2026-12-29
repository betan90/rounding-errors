// The written half of /methodology. The other half (which agents exist, their
// models and tools, the hooks, scripts, workflows and dependencies) is read
// from the repo at build time by scripts/lib/inventory.mjs, so it can't drift.
//
// scripts/check-methodology.mjs keeps the 2 halves in step, and runs before
// every build:
//   - every discovered tool needs an entry in `entries`, keyed by its id
//   - every entry must name a tool that still exists
//   - every `receipt` must still be true: the file exists and contains the text
//   - pipeline steps may only name ids that exist
//   - house voice applies: no em dashes
//
// Plain .mjs, not .ts, so the check script can import it without a compiler.

export const REPO = 'https://github.com/betan90/rounding-errors';

// One per discovered tool. `role` says what it does, `why` says why it is set
// up that way. Keep both to a sentence or 2.
export const entries = {
  'agent:exhibit-researcher': {
    role: 'Finds the primary sources for a new exhibit and checks each figure against them. Cannot edit the repo.',
    why: 'Research runs before any prose exists, so a figure arrives with its source attached instead of being found later to support a sentence.',
  },
  'agent:exhibit-drafter': {
    role: 'Turns the verified research into 1 draft file at the repo root. Cannot run commands, build, or publish.',
    why: 'Copies the schema from a live exhibit, not from prose docs, because the docs once described a template the code no longer used.',
  },
  'agent:fact-checker': {
    role: 'Starts with no memory of the drafting and checks every figure, date and quote against every listed source. It also searches for what happened after each source was written, where the exhibit says something still stands. Its only write is a JSON report.',
    why: 'It found a research claim attributed to the wrong report in exhibit 006. The fix is on the corrections page. The search came in on 29 December 2026: exhibit 011 had said a conviction stood that was annulled 54 days before the exhibit went live, and both the fact-checker and DeepSeek had passed it.',
  },
  'agent:site-builder': {
    role: 'Copies an approved draft into the site, builds its chart component, and runs the build. Cannot commit.',
    why: 'Exhibit prose is never altered here. A schema mismatch gets flagged back, not quietly fixed.',
  },
  'agent:committer': {
    role: 'Checks the source links in the content files it commits, commits, pushes, then starts the deploy and waits for it to go green.',
    why: 'Runs only when a human says "commit and push". The job is git, not judgment, so it runs on the smallest model.',
  },

  'agent:auditor': {
    role: 'Checks that the repo still agrees with itself: the house rules against the code, each exhibit against what its own source list says and the corrections log, the About copy against the agents, the deploy against HEAD. Writes a dated report to reports/audits/ and fixes nothing.',
    why: 'The fact-checker checks 1 exhibit before it ships. Drift happens after: a fix that updates the body but not the source line, a doc that describes code since rewritten.',
  },
  'agent:lesson-drafter': {
    role: 'Turns a brief of documentation quotes and repo facts into 1 lesson file. Checks each repo fact in the brief against the file before using it, and reports the ones that do not hold. Cannot build or commit.',
    why: 'The first 7 lessons were drafted by general-purpose agents handed the rules in a prompt. An agent file keeps the rules in 1 place and sets its own effort level, so a lesson is not drafted at whatever the session happens to be set to.',
  },
  'agent:lesson-checker': {
    role: 'Checks every claim in a drafted lesson against the live documentation page and the repo file it names, and writes a JSON report to reports/lessons/. Told not to trust the brief.',
    why: 'A lesson is about a tool that changes weekly, so its sources are web pages that move. The first check of 7 lessons found 6 wrong claims: 4 about this repo, 2 about what the documentation says, and none in a quoted string.',
  },
  'skill:new-lesson': {
    role: 'The lesson pipeline as 1 typed command: build the feature if the repo lacks it, research the documentation, write the brief from a template kept beside the skill, launch the lesson-drafter, then the lesson-checker, fix what it finds, and build.',
    why: 'The first 7 lessons were made from a procedure that existed only in 1 session. Only a human can start it: it launches agents and ends in a build.',
  },
  'skill:benchmark': {
    role: 'Reruns the drafting benchmark: exhibit 017\'s brief, drafted again at chosen models and efforts, set beside every earlier run, after a cost estimate the human approves.',
    why: 'An alias moves to a new model with no commit. A brief held fixed turns "the new model is better" into numbers next to the old model\'s, and the old model can run the same day by its full id. It was a slash command in .claude/commands/ until 14 November 2026; the file moved to a skill folder unchanged, with a line added so that only a human can start it, because every cell spends money.',
  },
  'hook:PreToolUse:guard-push.mjs': {
    role: 'Runs guard-push.mjs before every Bash or PowerShell call.',
    why: 'The other hooks report after the fact. This is the 1 that can stop a call before it runs. It denies a push to main and, since 15 November 2026, a deploy dispatch, from anyone but the committer.',
  },
  'hook:Stop:stop-check.mjs': {
    role: 'Runs stop-check.mjs each time Claude is about to end its turn.',
    why: 'A failing check found while the session is still open costs 1 more pass. Found at the next build, it costs a new session that has to work out what changed.',
  },
  'hook:SessionStart:audit-due.mjs': {
    role: 'Runs audit-due.mjs at the start of every session.',
    why: 'A hook can\'t launch an agent. It can put the instruction in front of the session that can.',
  },
  'hook:SubagentStop:log-models.mjs': {
    role: 'Runs log-models.mjs each time an agent finishes.',
    why: 'The record is made when the run ends, not rebuilt later from transcripts that may be gone.',
  },
  'hook:SessionStart:log-models.mjs': {
    role: 'Runs log-models.mjs --backfill in the background at the start of every session.',
    why: 'A run that ends on an API error never fires SubagentStop. The 5 lesson-drafter runs of 14 November 2026 all ended on a rate limit, and the log had none of them until a backfill by hand the next day. The backfill also marks a run that was stopped, from the line its transcript ends on; Claude Code\'s Interrupt hook, tested here on 8 December 2026, fires for the session and names no agent.',
  },
  'hook:SubagentStop:archive-drafts.mjs': {
    role: 'Runs archive-drafts.mjs each time the drafter finishes.',
    why: 'Saved when the run ends, a brief no longer depends on a temp file or on a transcript that is deleted after 30 days.',
  },
  'hook:SubagentStop:stamp-checked-at.mjs': {
    role: 'Runs stamp-checked-at.mjs each time the fact-checker finishes.',
    why: 'Stamped as the run ends, the report is still the file the run wrote, before anyone moves it to reports/.',
  },
  'hook:PostToolUse:check-house-rules.mjs': {
    role: 'Runs check-house-rules.mjs after every file Claude writes or edits, and hands any broken rule back to Claude before it moves on.',
    why: 'A rule caught when the file is written costs 1 edit. The same rule caught at publish time costs a review round.',
  },
  'hook:PostToolUse:check-methodology.mjs': {
    role: 'Runs check-methodology.mjs when Claude writes or edits an agent, skill, hook, script, workflow or package.json, and tells Claude if this page no longer matches.',
    why: 'A warning, not a block: a new tool is written before its entry is. The build blocks if the entry never arrives.',
  },

  'script:check-house-rules.mjs': {
    role: 'Checks the rules a script can judge: no em dashes, a 500-word body, numerals, 3 verdict rows, 1 gap row, the disclosure, a chart or a stated reason for none. In the deploy, from exhibit 031 on: a last fact-check report, with nothing left open unless the report says why. It can\'t tell whether the text changed after that report. For a lesson: every file it says a feature lives in exists, every source is a link, and the sections match the template.',
    why: 'Runs twice: in the hook at write time, and before every build, which catches files that arrived some other way.',
  },
  'script:guard-push.mjs': {
    role: 'Denies a git push that would reach main unless the committer agent is the one pushing, and denies any force push. Pushes of other branches pass. It covers Claude Code on the laptop, not Claude Duet.',
    why: 'The rule that publishing goes through the committer was a sentence in CLAUDE.md, and on 14 November 2026 the main session pushed commit d356503 itself to fix a failed deploy. It reads the text of the command, so it is a guard rail and not a lock: the deploy workflow starting only by hand is what gates the site.',
  },
  'script:stop-check.mjs': {
    role: 'When Claude is about to stop and a content or tooling file is uncommitted, runs the house-rule check and the methodology check. If either fails, it holds the turn open once, with the failing lines as the reason.',
    why: 'Both checks already run before every build, so this catches nothing the build would miss. It moves the catch to the moment the session that made the change can still fix it.',
  },
  'script:audit-due.mjs': {
    role: 'Fetches GitHub\'s main and says how far behind the laptop\'s copy is. Counts the new sessions and the exhibits published since the last audit report. At 4 sessions, if anything was committed since, or at 10 exhibits, it tells Claude to launch the auditor in the background.',
    why: 'Counted in sessions and exhibits, not days, because the site is built in bursts. Claude Duet commits to GitHub and starts no session on the laptop: on 22 December 2026 the laptop\'s copy was 17 commits and 7 exhibits behind, and those 7 had brought an audit no closer. So since 28 December the script looks at GitHub first.',
  },
  'script:log-models.mjs': {
    role: 'Copies the model the API actually served for each agent run, the effort each turn ran at, the task it was given, the Claude Code version, how long the run took and its tool calls by type, from Claude Code\'s transcripts into reports/model-log.jsonl. A run that ended on an API error, or was stopped before it finished, is marked so.',
    why: 'An agent file names a model family, and the family moves to its newest model with no commit: the committer went from Haiku 4.5 to Haiku 5.5 between 5 and 10 October 2026. No agent file set an effort before commit 4f5b28d, so effort followed the session; on 29 October a running committer switched from medium to max when the next message arrived. 3 agent files have set effort: medium since that commit; the rest still follow the session. Run time and tool calls came in on 30 October, after a research run took 39 minutes against a usual 2 to 5. The transcripts that record all of it are deleted after 30 days.',
  },
  'script:archive-drafts.mjs': {
    role: 'Saves what each exhibit-drafter run was given and what it wrote into reports/NNN-slug/drafting/: the prompt, the brief exactly as the drafter read it, and every version of the draft, from Claude Code\'s transcripts.',
    why: 'The brief is the drafter\'s entire input, and it was the 1 input the repo never kept. The 017 brief counted "probably false" 3 times in the ONS article; it appears 4 times, and the fact-checker caught it downstream. Backfilled for exhibits 012 to 017; earlier briefs had already been deleted.',
  },
  'script:stamp-checked-at.mjs': {
    role: 'Replaces the checkedAt the fact-checker typed in its report with the time Claude Code recorded the report being written, and keeps the typed value beside it as checkedAtTyped. Stamps only a report still exactly as the run wrote it, in place or, with --into, as an archived copy: exhibit 020\'s 4 reports were stamped that way on 9 December 2026, from transcripts due to be deleted at the end of the month.',
    why: 'The fact-checker has no tool that reports the time, so its checkedAt was a guess. Exhibit 020 found 8 of the 24 reports for exhibits 012 to 019 stamped later than the commit that contains them, and 020\'s own first 2 rounds typed a date with no time. Each exhibit\'s "How this exhibit was made" dates its fact-check rounds from this field.',
  },
  'script:compare-drafts.mjs': {
    role: 'Drafts 1 exhibit from its original brief at chosen model and effort settings, each as a headless Claude Code session in a plain copy of the repo from before the exhibit shipped, then measures each draft: what ran, what it was handed besides its prompt, tokens, time, house rules, numbers and links not in the brief, its choices, and how far its prose is from the others. Lines up every comparison of an exhibit by model and effort.',
    why: 'Model and effort are the 2 settings this pipeline changes without noticing. A repeated cell measures the noise, so a difference smaller than 2 runs of 1 setting counts as none. Headless and outside this folder, because agents launched from a session here were handed its CLAUDE.md and memory index, whatever checkout they read.',
  },
  'script:check-links.mjs': {
    role: 'Fetches every source link in the exhibits, notes and lessons. A dead link stops the push. A redirect or a bot wall is a warning to check in a browser. It reads each site\'s robots.txt first, and skips a page the site asks tools to leave alone.',
    why: 'Kept out of the build on purpose, so a publisher\'s slow server can\'t stop a deploy. Until 28 December 2026 it told the sites it was a Chrome browser. It now says it is a link checker, and more of them refuse it.',
  },
  'script:check-methodology.mjs': {
    role: 'Fails the build if this page is missing a tool the repo uses, describes one it no longer uses, or makes a claim its receipt no longer supports.',
    why: 'A hand-written list of tools goes stale the first time someone adds a tool and forgets the list.',
  },
  'mcp:pdf-text': {
    role: 'A local MCP server that Claude Code starts from .mcp.json, with 1 tool, pdf_text: it downloads a PDF, if the site\'s robots.txt allows it, and returns its text. The exhibit-researcher may call it.',
    why: 'The researcher reads the web with WebFetch, which returns a PDF as binary, and Read opens files on disk, not addresses, so every PDF primary went on a list for the main session to convert. For exhibit 021 that was the Nepal Survey Department\'s paper. In an interactive session, where this repo\'s agents run, Claude Code runs a project server only after a human approves it once (a claude -p run loads it without asking); until then the researcher still lists its PDFs.',
  },
  'script:pdf-text-mcp.mjs': {
    role: 'The pdf-text MCP server: fetches a PDF, runs pdftotext on it, and returns the text with a [page N] line before each page, cut at 100,000 characters.',
    why: 'It runs the same pdftotext as fetch-sources.mjs, so an agent reads a PDF as the second opinion does. Its requests name the tool as their user agent: Nepal\'s journal site refused Node\'s default with a 403. It finds pdftotext through scripts/lib/pdftotext.mjs, which also looks in Git for Windows\' folders: its first call in an interactive session failed because pdftotext is on PATH only in Git Bash.',
  },
  'script:fetch-sources.mjs': {
    role: 'Fetches the full text of every source an exhibit links to, except where the site\'s robots.txt asks tools to stay out, and records what it got in a manifest: fetched, failed, or placed by hand from a browser copy.',
    why: 'With the text of a source, the second opinion reads the source and not the fact-checker\'s excerpt. The texts stay off the repo because they are other publishers\' work; the manifest, with each text\'s size and hash, is tracked. Like the link checker, it said it was a Chrome browser until 28 December 2026 and now says what it is.',
  },
  'script:second-opinion.mjs': {
    role: 'Sends each claim, with the full text of its cited sources, to DeepSeek, a model from a different company. A source too long to send whole (the script sends at most 300,000 characters a claim) goes as the parts that best match the claim\'s own quoted phrases, figures and rarer words, and the review records which parts went. DeepSeek must quote the sentence it relied on, and the script checks the quote is really in the source. A claim whose source could not be fetched falls back to the fact-checker\'s passage.',
    why: '2 models from the same company can share a blind spot. DeepSeek got only the passage the fact-checker chose until 23 October 2026, and even so it marked down 2 wrong lines the fact-checker had passed, in exhibits 008 and 017. They were corrected in December 2026.',
  },
  'script:second-opinion.sh': {
    role: 'Loads the DeepSeek key from .env and runs second-opinion.mjs.',
    why: 'The key stays out of the repo and out of the agents\' reach.',
  },
  'script:carry-fact-check.mjs': {
    role: 'Completes a fact-check that was limited to the lines that changed. It copies the rows that still stand from the round before, marks each with the round that checked it, and lists the ones with a figure or a phrase the page no longer has.',
    why: 'After a late fix the fact-checker used to check the whole exhibit again, or retype every row that still stood. Copying them by script uses no tokens and can\'t misspell a row.',
  },
  'script:compare-reviews.mjs': {
    role: 'Lines up the fact-checker\'s verdict and DeepSeek\'s verdict for each claim. Agreements print in 1 line, disagreements in full.',
    why: 'The claims where the 2 reviewers disagree need a second look.',
  },
  'script:compare-reviews.sh': {
    role: 'Shell wrapper that runs compare-reviews.mjs on the 2 default report files.',
    why: 'Same pipeline, 1 command per step.',
  },

  'workflow:deploy.yml': {
    role: 'Builds the site and publishes it to GitHub Pages.',
    why: 'Runs only when started by hand. A push to main publishes nothing on its own, so a human is the last step before anything goes live.',
  },

  'dependency:astro': {
    role: 'Static site generator. Every page, this one included, is built ahead of time.',
    why: 'No server, no database, no runtime to break. Each chart is hand-written SVG with no chart library.',
  },
  'dependency:@astrojs/check': {
    role: 'Type checks the Astro components when run by hand with npm run check. Nothing runs it automatically: not the build, the deploy or a hook.',
    why: 'Catches a component reading a field the content schema doesn\'t have. Because nothing ran it, it reported 5 errors in src/pages/stack.astro from 14 November 2026 until @types/node was added on 7 December.',
  },
  'dependency:@types/node': {
    role: 'Types for Node\'s own modules (node:fs, node:path, node:child_process, process), which the pages that read the repo at build time import.',
    why: 'Without it the type check could not see those modules and reported 5 errors in src/pages/stack.astro.',
  },
  'dependency:typescript': {
    role: 'Types for the content schema, the corrections log, and the components.',
    why: 'The exhibit schema in src/content/config.ts is the template every exhibit must match.',
  },
  'dependency:@modelcontextprotocol/sdk': {
    role: 'The official MCP SDK. pdf-text-mcp.mjs uses its server and its stdio transport.',
    why: 'The SDK speaks the protocol, so the server file holds only the tool.',
  },
  'dependency:js-yaml': {
    role: 'Reads exhibit frontmatter, agent files and workflows for the check scripts and for this page.',
    why: 'Listed explicitly, because the scripts used it while it was only installed as a side effect of Astro.',
  },
};

// How an exhibit gets made in Claude Code, in order. `uses` names ids from
// `entries`. Claude Duet takes another route (claudeDuet below).
export const pipeline = [
  { step: 'Pick', text: 'A human picks the topic. Claude can propose one; the decision is the human\'s. For exhibit 035 the human left the choice to Claude.', uses: [] },
  { step: 'Research', text: 'The researcher finds primary sources and checks each figure. It reads a PDF through the pdf-text MCP server once a human has approved the server; until then it lists PDFs for conversion with pdftotext.', uses: ['agent:exhibit-researcher', 'mcp:pdf-text'] },
  { step: 'Draft', text: 'The drafter writes 1 file. A hook checks the voice and template rules as it lands, and another saves the brief and every version of the draft to reports/.', uses: ['agent:exhibit-drafter', 'hook:PostToolUse:check-house-rules.mjs', 'hook:SubagentStop:archive-drafts.mjs'] },
  { step: 'Check', text: 'The fact-checker checks every claim against every source and writes a JSON report. A hook dates the report from Claude Code\'s own clock as the run ends. The rule is that the last run comes after the last fix. From exhibit 031 on, the deploy refuses an exhibit without a last report, but can\'t tell whether a fix came after it.', uses: ['agent:fact-checker', 'hook:SubagentStop:stamp-checked-at.mjs'] },
  { step: 'Second opinion', text: 'The sources that can be fetched are fetched in full, and DeepSeek checks each claim against them, quoting what it relied on. A claim whose source can\'t be fetched goes with the fact-checker\'s passage. The 2 verdict sets are compared. No review has run since 24 December 2026: the account is out of credit, and author is too cheap to top it up.', uses: ['script:fetch-sources.mjs', 'script:second-opinion.sh', 'script:compare-reviews.sh'] },
  { step: 'Decide', text: 'Claude looks again at each disagreement, going back to the source where one can settle it, and a human approves what changes. Reports are archived in reports/ with each exhibit.', uses: [] },
  { step: 'Build', text: 'The site-builder wires the exhibit and its chart. The build runs every check first and fails on a blocking one.', uses: ['agent:site-builder', 'script:check-house-rules.mjs', 'script:check-methodology.mjs'] },
  { step: 'Publish', text: 'A human says "commit and push". The committer commits, checks links, pushes, and starts the deploy.', uses: ['agent:committer', 'script:check-links.mjs', 'workflow:deploy.yml'] },
  { step: 'Audit', text: 'Every 4 sessions, or every 10 exhibits if that comes first, the whole repo is checked against itself. Findings go to a dated report; a human decides what gets fixed, and wrong published claims go to the corrections page.', uses: ['hook:SessionStart:audit-due.mjs', 'agent:auditor'] },
];

// What each step of "How this exhibit was made" means, in plain words, for a
// reader who has never heard of a subagent. MadeWith.astro shows `plain` under
// each step's heading, before the record of what that step did on the
// exhibit. `pipeline` names the step on /methodology that holds the longer
// version; `uses` names the tools, and check-methodology.mjs fails the build
// if either names something that no longer exists.
export const madeWith = {
  research: {
    title: 'Research',
    plain: 'An AI agent (Claude, made by Anthropic) looks for the primary sources: the statistics office, the court record, the original study. It checks each figure against them before any sentence is written. It can read the web. It cannot edit the site.',
    pipeline: 'Research',
    uses: ['agent:exhibit-researcher'],
  },
  browser: {
    title: 'Read in a browser',
    plain: 'Some pages draw their figures on the screen, build them as the page loads, or refuse a script. For those, Claude opens the page in the human\'s own Chrome, through a browser extension, and reads it the way a person would. Here it only reads: it signs in to nothing and fills in no forms.',
    pipeline: 'Research',
    uses: [],
  },
  draft: {
    title: 'Draft',
    plain: 'A second Claude agent turns that research into a draft of the text above, following the house rules on voice and length. It cannot run commands or publish. A script checks the rules as the file is written, and another saves the brief it was given and every version of the draft.',
    pipeline: 'Draft',
    uses: ['agent:exhibit-drafter', 'hook:SubagentStop:archive-drafts.mjs'],
  },
  factCheck: {
    title: 'Fact-check',
    plain: 'A separate Claude agent that did not write the draft checks every figure, date and quote against the sources listed under Receipts, and records a verdict for each claim: supported, partly supported, or not supported. Problems it finds go back for a fix, and the record below shows each round. A late round may check only the lines that changed; the record says how many verdicts it carried over.',
    pipeline: 'Check',
    uses: ['agent:fact-checker', 'script:carry-fact-check.mjs'],
  },
  secondOpinion: {
    title: 'Second opinion',
    plain: 'DeepSeek is an AI model from a different company, there because 2 models from the same company can share a blind spot. A script downloads the full text of each source it can reach, then asks DeepSeek to check the same claims and quote the sentence it relied on. The script confirms the quote is really in the source. Where a source is out of reach, DeepSeek gets only the passage the fact-checker quoted. Where DeepSeek and the fact-checker disagree, Claude looks again, going back to the source where one can settle it. A person approves what changes.',
    pipeline: 'Second opinion',
    uses: ['script:fetch-sources.mjs', 'script:second-opinion.mjs', 'script:compare-reviews.mjs'],
  },
  build: {
    title: 'Build',
    plain: 'A Claude agent places the approved text on the site and builds the chart, if there is one. Before the site can be built, a script checks the house rules a machine can judge: no em dashes, 500 words at most, the 3-row verdict.',
    pipeline: 'Build',
    uses: ['agent:site-builder', 'script:check-house-rules.mjs'],
  },
  publish: {
    title: 'Publish',
    plain: 'Nothing goes live until a person types "commit and push". A small Claude agent then saves the change to the repo, checks the source links in what it is publishing, and starts the deploy.',
    pipeline: 'Publish',
    uses: ['agent:committer', 'script:check-links.mjs', 'workflow:deploy.yml'],
  },
  after: {
    title: 'After publishing',
    plain: 'Mistakes found later are fixed in the open on the corrections page. Every 4 sessions, or every 10 exhibits, an auditor agent checks that the whole site still agrees with itself and that every source link still opens, and reports what no longer holds; a person decides what gets fixed.',
    pipeline: 'Audit',
    uses: ['agent:auditor'],
  },
};

// An exhibit made in Claude Duet, a Claude app, rather than in Claude Code on
// the human's laptop, carries the claude-duet tag (vocabulary in
// .claude/rules/exhibits.md). This repo's agents are not used there, so the
// model log has nothing on such an exhibit. Receipts.astro adds the disclosure line
// and MadeWith.astro the record line to every tagged exhibit; nothing is
// written per exhibit.
export const claudeDuet = {
  tag: 'claude-duet',
  // The human's own words, 15 December 2026.
  lead: 'Built with Claude Duet, because free credits.',
  // Asked for on 24 December 2026: say plainly who pushed it.
  pushed: 'Claude Duet also pushed it live, after I said yes in the chat.',
  summary: 'Made and pushed live by Claude Duet',
  disclosure: 'Claude researched, drafted and built this exhibit in Claude Duet, not in Claude Code on my laptop, so the agent pipeline on the methodology page did not make it.',
  record: 'This exhibit was made in Claude Duet, not with this repo\'s agents, so the model log has no run for its research, its draft or its build. What the record does show is below.',
  // The lines below replace, on a tagged exhibit's page, the ones about the
  // laptop's agents and hooks. Source: note 006 and the commits it names.
  noRuns: 'None in the model log for this exhibit. A hook in Claude Code writes that log, and this exhibit was made elsewhere.',
  factCheck: 'Run in Claude Duet, from this repo\'s fact-checker instructions; the date is the one the session typed.',
  build: 'The Claude Duet session that made this exhibit also placed it on the site. Before the site can be built, a script checks the house rules a machine can judge: no em dashes, 500 words at most, the 3-row verdict.',
  houseRules: 'check-house-rules.mjs runs over this exhibit in the build, before every deploy. It is also a hook on every write in Claude Code, which is not where this exhibit was written.',
  publish: 'Nothing goes live until a person says yes in the Claude Duet chat. The session that built the exhibit then pushes it to this repo and starts the deploy.',
};

// Services and programs the repo depends on but can't discover as files.
// Each receipt is a file in the repo that must still contain the text, or
// the build fails.
export const external = [
  {
    name: 'Claude Code (Anthropic)',
    role: 'Runs every agent above. Every exhibit\'s disclosure says it was drafted with Claude.',
    receipt: { file: '.claude/rules/exhibits.md', contains: 'drafted with AI (Claude)' },
  },
  {
    name: 'DeepSeek API',
    role: 'The second-opinion model, deepseek-chat by default. Each report records the model that actually answered: in October 2026 the API served that name as deepseek-flash.',
    receipt: { file: 'scripts/second-opinion.mjs', contains: '"deepseek-chat"' },
  },
  {
    name: 'GitHub Pages and GitHub Actions',
    role: 'Hosting and the deploy workflow.',
    receipt: { file: '.github/workflows/deploy.yml', contains: 'actions/deploy-pages' },
  },
  {
    name: 'pdftotext',
    role: 'Converts PDF sources to text in the main session, because on this machine an agent can open only a PDF that is already on disk and has 10 pages or fewer.',
    receipt: { file: '.claude/agents/exhibit-researcher.md', contains: 'pdftotext' },
  },
  {
    name: 'Google Fonts',
    role: 'IBM Plex Mono and Source Serif 4.',
    receipt: { file: 'src/layouts/BaseLayout.astro', contains: 'fonts.googleapis.com' },
  },
];

// Part of the method, but not in the repo, so not replicable from it.
export const offRepo = [
  { name: 'Claude Code memory', role: 'Notes Claude keeps between sessions on 1 machine: open audit items, lessons from past mistakes. The public record of the same things is the git history, the corrections page, and reports/.' },
  { name: '.env', role: 'Holds the DeepSeek API key. Never committed.' },
  { name: 'Claude Code transcripts', role: 'Every session and agent run, saved by Claude Code under ~/.claude/projects/ and deleted after 30 days by default. 3 hooks and some 1-off scripts copy parts of them into the repo. scripts/log-models.mjs copies each agent run\'s served model id, the effort each turn ran at, any model or effort named at launch, the task description, the Claude Code version, the run\'s duration and its tool calls by type into reports/model-log.jsonl. scripts/archive-drafts.mjs copies each drafter run\'s prompt, the brief as it read it, every version of the draft and its report into reports/NNN-slug/drafting/. scripts/stamp-checked-at.mjs copies the time each fact-check report was written. For exhibits 035 and 037, scripts not kept in the repo took the times, tools and models in steps.json and the token counts in cost.json; the human\'s messages there are paraphrased. Runs before 4 October 2026 were already deleted when logging began.' },
  { name: 'Source texts', role: 'The full source texts the second opinion reads, in reports/*/sources/. Gitignored as other publishers\' work; each folder\'s manifest.json records what was fetched, its size and its sha256.' },
  { name: '.claude/settings.local.json', role: 'Per-machine permission settings. Never committed, so never read for this page.' },
  { name: 'Claude Duet', role: 'A Claude app in which Claude works on a cloud copy of this repo and pushes to it. Exhibits made there are researched, drafted and built there, not by the agents above, so the model log has no run for that work and its transcripts stay in the app. Each carries the claude-duet tag, which says so on its page.' },
  { name: 'Claude in Chrome', role: 'A browser extension through which Claude opens pages in the human\'s own Chrome and reads them off the screen. First used for exhibit 035, whose main source is a clock that draws its digits. Each page, the time and what was read are kept in reports/NNN-slug/browser/.' },
  { name: "Claude Code's /goal command", role: "The human types a condition once. Each time Claude stops, a separate model that reads only the conversation says whether the condition is met, and if it isn't, Claude Code starts another turn. Used for exhibit 037, on Singapore's haze, whose reports folder lists what the human sent and when. It approves nothing: publishing still takes the human's word." },
  { name: 'curl and headless Chrome', role: 'Used by hand when needed: curl for sites that block the other fetchers, Chrome to check layouts. Not part of the scripted pipeline.' },
];

// How the method got here, oldest first. The array order is the timeline, so
// no dates. `commits` are the receipts, oldest first: check-methodology.mjs
// fails the build if a hash doesn't exist or if any commit isn't an ancestor
// of the next one across all eras. An era with no commits says why in
// `selfReported`. `note` (optional) is the slug of a note in
// src/content/notes/ that tells the longer story.
// A tooling change that alters how exhibits get made adds a row here, or
// extends the latest one, in the commit straight after it, pushed together:
// a row cites the change's commit, and a commit can't contain its own hash.
export const eras = [
  {
    name: 'In a chat window',
    changed: 'Exhibit 001 was researched, written and built in claude.ai chat as 1 HTML file with a hand-coded SVG chart.',
    why: 'The voice rules came out of several rejected drafts here: no em dashes, a 2-minute read, and a narrator who never says anyone lied.',
    commits: [],
    selfReported: 'This happened in claude.ai chat, outside the repo. Its chart used approximate values for 2013 to 2019 until an audit replaced them with the CSO series.',
  },
  {
    name: 'In a repo',
    changed: 'The work moved to Claude Code and git. The site became Astro, and an exhibit became a markdown file with frontmatter. Deploys ran on every push.',
    why: 'Once an exhibit is data, adding one stops being a page-building job.',
    commits: ['be9cacd', '551e450'],
  },
  {
    name: 'The agent kit',
    changed: 'The house rules went into CLAUDE.md, and the work split into 5 agents, each with only the tools its job needs. The researcher can\'t write files. The committer only gets git.',
    why: 'A fact-checker that didn\'t write the draft has no reason to defend it. A planned /new-exhibit slash command was dropped, because each step wants its own tools and a fresh context.',
    commits: ['9adcb80'],
  },
  {
    name: 'The first live error',
    changed: 'Deploys stopped running on push and became manual. The site gained a public corrections log. Every Wikipedia citation was re-cited to a primary source or cut.',
    why: 'Exhibit 006 deployed on push and credited a finding to a 2003 GAO report that doesn\'t contain it. The fix was committed about 4.5 hours after the exhibit.',
    commits: ['06ef0a4', '63421cc', 'da3f41c', 'fd98aef'],
  },
  {
    name: 'A second model',
    changed: 'A DeepSeek reviewer reads each claim and its quoted passage, with no memory of who wrote it. A script diffs its verdicts against the fact-checker\'s.',
    why: 'Agreement between 2 reviewers says little. Disagreement says where to look. Most of its dissents turn out to be about the excerpt, not the facts.',
    commits: ['0eeeb33', '5a3d1b2'],
  },
  {
    name: 'One sentence to publish',
    changed: '"Commit and push" became the only command that deploys: the committer pushes, dispatches the workflow and watches it go green. The review reports in reports/ became tracked.',
    why: 'A sentence is easy to say and impossible to trigger by accident. The reports became tracked because a published note cited files that weren\'t in the repo.',
    commits: ['29a8375', 'e4ddca7'],
  },
  {
    name: 'The museum audits itself',
    changed: 'Exhibit 010 turned the fact-check record on this site: 127 claims, 84 supported, 2 called wrong on the facts. Exhibit 011 shipped without its fact-check pass, which then found 3 problems.',
    why: 'The corrections log was missing the 003 fix, so 010\'s own count was wrong. A self-audit that trusts its own log inherits the log\'s omissions.',
    commits: ['b1bece4', '2719b2c', '1d2f61d'],
  },
  {
    name: 'Rules the harness enforces',
    changed: 'The voice and template rules became scripts: a hook runs them after every file Claude writes, and the build runs them again. The fact-checker moved to Opus. This page started building itself from the repo. Audits run every 4 sessions.',
    why: 'Rules written as requests kept getting broken. The hook catches a problem as it is written; the build catches anything that arrived another way. The fact-checker got the larger model after 006 and 3 rounds on 012.',
    commits: ['75c2968', '91fc979', '8f3182a', '0898107', 'a3db1d7'],
  },
  {
    name: 'A second opinion that reads the source',
    changed: 'DeepSeek now gets the full text of each cited source that can be fetched, not the passage the fact-checker chose, and must quote the sentence it relied on; a script checks the quote is in the source. A claim whose source can\'t be fetched still goes with the passage. The texts are fetched by script and kept off the repo; a tracked manifest records each one.',
    why: 'Given only the fact-checker\'s passage, it could only check that choice. Rerun on 407 claims, 331 of them with source texts, it did not fully support 98. 1 find was fixed that day: exhibit 002 dated a charge on the strength of an undated page. 21 more were corrected in December 2026, most of them when Claude went back over DeepSeek\'s objections. It also missed exact sentences in long documents, so its "not supported" is a reason to look, not a verdict.',
    commits: ['b07125e', 'e2f6a01'],
  },
  {
    name: 'A record of what ran',
    changed: 'The agent files keep model aliases, so upgrades arrive without a commit, and a hook now logs the model the API actually served for every agent run, with its task and the Claude Code version.',
    why: 'An alias moves on its own: the committer went from Haiku 4.5 to Haiku 5.5 between 5 and 10 October 2026, and git recorded nothing. The transcripts that did record it are deleted after 30 days; runs before 4 October were already gone.',
    commits: ['ea17d6a'],
  },
  {
    name: 'What the settings change',
    changed: 'The model log now records the effort level of every turn, a hook saves each drafter brief with every version of its draft, and a script redrafts an exhibit from its saved brief at chosen model and effort settings, in a checkout from before it shipped, then measures each draft.',
    why: 'No agent file set an effort, so every agent ran at whatever the session was set to, and the brief was the 1 input the repo never kept. Redrafting 017 at 11 settings changed the cost of a draft 172 times over and the wording far less; 8 of the 11 drafts repeated the brief\'s 1 wrong count, and the 2 runs asked for Fable 5.1 ran on Opus 5.5.',
    commits: ['6fbfba4'],
    note: '002-model-and-effort',
  },
  {
    name: 'A benchmark that runs outside',
    changed: 'Comparisons now run as headless Claude Code sessions, in a plain copy of the repo at the base commit kept outside this folder, with no settings, hooks, connectors or memory. A cell can name a full model id, so the model being replaced can run beside its successor on the same day. /benchmark reruns the 017 grid when an alias starts serving a new model, and a history view lines every run up by model and effort.',
    why: 'Every agent in the 29 October grid was handed this folder\'s CLAUDE.md and memory index, whatever checkout it read, and 1 memory line about the 017 brief\'s count reached a draft: Haiku at max cited it. Outside this folder, a draft sees only the copy.',
    commits: ['70d16a0'],
    note: '002-model-and-effort',
  },
  {
    name: 'Runs with a size',
    changed: 'The model log records how long every agent run took and its tool calls by type. The researcher and the drafter launch at medium effort unless the human asks for more, research prompts ask for the 4 or 5 facts an exhibit stands on, and a research run past 10 minutes gets checked.',
    why: 'The research for exhibit 018 asked 9 questions at max effort, inherited from the session, and ran 39 minutes and 166 tool calls. The 6 research runs at medium since the fetching rules of 5 October took 1.8 to 5.0 minutes.',
    commits: ['3a1d3be'],
    note: '003-research-time',
  },
  {
    name: 'The tooling becomes the subject',
    changed: 'The site stopped leading with the museum and started teaching Claude Code: a lessons collection, 1 feature per lesson, each naming the files here that use it, and a /stack page listing every Claude Code file in use and where it lives. The hook and the build now check a lesson the way they check an exhibit: every file it names must exist, and every source must be a link. The museum stays as the worked example.',
    why: 'The site was built to learn the tooling, and by exhibit 019 the tooling was the larger half of the work. The first 7 lessons were researched from the documentation, drafted and fact-checked by general-purpose agents on Opus 5.5 with no lesson agents of their own; the fact-check, 122 claims against the live documentation and the repo, found 6 wrong in the lessons and 1 wrong price in a script, and every quoted string was on its page.',
    commits: ['4de1846'],
  },
  {
    name: 'Lessons get their own pipeline',
    changed: 'Lessons got agents of their own, a lesson-drafter and a lesson-checker, and a /new-lesson skill listing the steps. The researcher and the drafters carry medium effort in their agent files instead of a sentence asking the main session to pass it. A PreToolUse hook denies a push to main from anyone but the committer, a Stop hook holds a turn open while the build checks fail, and the exhibit and lesson templates moved out of CLAUDE.md into path-scoped files in .claude/rules/.',
    why: 'Each was added to write the lesson that teaches it. The push guard also answers a lapse: on 14 November the main session pushed d356503 and dispatched the deploy itself. The lesson-checker\'s first runs failed 27 of 212 claims in lessons 008 to 012, most of them traced to the brief the main session wrote. The next day the guard took in the deploy dispatch too, the step that had actually published, and the model log began backfilling at every session start, because the 5 lesson-drafter runs of 14 November ended on a rate limit and never fired the hook that logs a run.',
    commits: ['4f5b28d', 'fc8f8df'],
  },
  {
    name: 'The museum leads again',
    changed: 'The exhibits lead the site again, and each exhibit page ends with how it was made: every agent run the model log ties to it, with model, effort, minutes and tool calls; each fact-check round and its verdict counts; the sources fetched and each DeepSeek review; the hooks in place; and the corrections, audit findings and benchmark redrafts that came after. It is read from the repo\'s records at build time, and each tool links to the lesson that teaches it. The lessons stay, linked from the homepage instead of listed on it. The model log no longer tags a task about a note or a lesson as an exhibit, unless the task names "exhibit NNN", and the corrections log now takes a page as well as an exhibit or a note.',
    why: 'Leading with the lessons took the focus off the exhibits, which are the content. What the human wanted was each exhibit with the tools used on it and where. Building the record found 24 log rows tagged with the wrong exhibit: "Check lesson 011" had counted as exhibit 011, and this page\'s per-exhibit list showed lesson and note runs under exhibits 001 to 016. A run reaches an exhibit\'s page only through that tag, so a task description now names the exhibit by number. The wrong list had been live since 30 October, and the corrections log had no place for a page, so it got one: the list is its first page entry.',
    commits: ['3f093f6', 'e6f3ab4'],
  },
  {
    name: 'A clock for the fact-checker',
    changed: 'A hook dates each fact-check report as the fact-checker finishes, from the moment Claude Code\'s transcript recorded the report being written, and keeps the time the fact-checker typed beside it.',
    why: 'The fact-checker has no tool that reads the time, so its timestamp was a guess. Exhibit 020 found 8 of the 24 fact-checker reports for exhibits 012 to 019 stamped later than the commit that contains them, by 3.6 to 10.0 hours, and all 4 of 020\'s own rounds typed a date with no time.',
    commits: ['bb1c9fe'],
  },
  {
    name: 'PDFs through an MCP server',
    changed: 'The researcher can read a PDF itself, with pdf_text, the 1 tool of a local MCP server listed in .mcp.json, once a human has approved the server in an interactive session; until then it lists PDFs for the main session, as before. The model log also marks an agent run that was stopped before it finished, and each exhibit\'s record says so.',
    why: 'WebFetch returns a PDF as binary and Read opens files on disk, not addresses, so every PDF primary waited for the main session to convert it: for exhibit 021, the Nepal Survey Department\'s paper. The server was built to write lesson 013. Its first call in an interactive session failed, because pdftotext is on PATH only in Git Bash, and the same commit has the server also look in Git for Windows\' folders. Claude Code\'s Interrupt hook, added in 2.1.335, was tested as a way to mark a stopped run: it fires for the session and names no agent, so log-models.mjs reads the line a stopped run\'s transcript ends on instead.',
    commits: ['ec0ff78'],
    note: '005-interrupt-hook',
  },
  {
    name: 'Long sources sent as excerpts',
    changed: 'A source too long for 1 DeepSeek request, 300,000 characters a claim, is no longer cut from the end. second-opinion.mjs sends the parts that best match the claim\'s own quoted phrases, figures and rarer words, never steered by the fact-checker\'s passage, and each review records which parts went. Each exhibit\'s panel counts the claims that got only the start of a source in older reviews.',
    why: 'Exhibit 023\'s committee report is 436,426 characters, and its tables start after character 346,000: DeepSeek saw none of them and dissented on 29 claims it could not check. Reviews for 011, 013 and 015 had been cut too, for 6, 9 and 27 claims. Rerun with excerpts, 023\'s dissents fell from 32 to 20, and 4 dissents on cut claims in 013 and 015 became supported, each with a quote found in the source.',
    commits: ['016cc8f'],
  },
  {
    name: 'Exhibits made in Claude Duet',
    changed: 'Some exhibits come from Claude Duet, a Claude app working on a cloud copy of this repo. Each night a routine there writes a draft and posts a pitch for it. When the human answers, a separate session checks the figures, builds the exhibit and publishes it on the human\'s word. None of the agents above make them, so the model log has no run for their research, their drafts or their builds. The first 7 are 024 to 030. 024 and 025 went live with no fact-check. From 026 on the session runs the fact-checker\'s instructions in a subagent of its own: on 026 after it went live, on 027 to 030 before. None of the 7 went live with a DeepSeek review, which needs a key kept on the laptop. Each carries the claude-duet tag, which says so in its disclosure and its record and lists it at /tag/claude-duet/.',
    why: 'The human asked for every exhibit made in Claude Duet to be marked as made there, the published ones and every new one, so a reader can tell which exhibits went through the pipeline on this page and which did not. The first 2 were found from git: they were then the only exhibits whose first commit was not authored by the human.',
    commits: ['2463d2e', 'e41bb50', '518b1ce', '718513d'],
    note: '006-claude-duet-pipeline',
  },
  {
    name: 'A last check the deploy asks for',
    changed: 'From exhibit 031 on, the deploy refuses an exhibit with no last fact-check report, or with a claim that report left open and nobody explained. The rule is that the last check comes after the last fix. The deploy can\'t tell. It covers Claude Code and Claude Duet alike, because every deploy runs the same script on GitHub. The fact-checker agent also went back over the 7 exhibits from Claude Duet on 23 December 2026. Its first runs left 68 of 279 claims short of supported. The texts were fixed and checked again, and the corrections page lists what had been wrong. Exhibit 035 is the first whose main source was read off the screen in Chrome; its page shows which pages, when, and the screenshots. Claude picked its story too, and a label under its title says so.',
    why: 'The audit of 22 December 2026 found that 2 of the 7 had gone live with no fact-check and 1 before its own, and that nothing in the repo could tell. The human agreed to the rule, and asked for an exhibit made from something read in the browser and labelled as made with minimal human input.',
    commits: ['ff2e559'],
  },
  {
    name: 'A draft name first, the number last',
    changed: 'A piece that isn\'t live goes by a draft name: C1 for one started in Claude Code, D1 for one started in Claude Duet. It takes the next free number after the human says to publish, right before the push. The scripts read both kinds of name, the deploy refuses a draft name, and 2 exhibits with the same number stop the build. Each exhibit shows who built it beside its number, on its page and in every list.',
    why: 'A piece planned in Claude Code and one made in Claude Duet had both taken 036, and 3 drafts that never went live still held 031 to 033. The human agreed to a letter for each.',
    commits: ['a4715b4'],
  },
  {
    name: 'An exhibit made under /goal',
    changed: 'The human can type a condition once with Claude Code\'s /goal command. The main session then works until a separate model, which reads only the conversation, says the condition is met. Exhibit 037 is the first made that way: after setting the goal the human sent 1 request, to continue after a usage limit. The fact-checks, the DeepSeek review and the build ran without being asked for, and its reports folder lists the steps with their times. Publishing still waited for the human\'s word.',
    why: 'The human asked what else Claude Code can do by itself, and for this exhibit to be made with /goal.',
    commits: ['7d67300'],
  },
  {
    name: 'Every objection gets an answer',
    changed: 'Every claim DeepSeek does not support now gets a written answer in a file beside its review, settled at the source: the museum\'s own sum or wording, a text DeepSeek was not sent, something it missed, or a line that was changed. A last fact-check limited to the lines that changed can take over the rows that still stand, by script. The session-start hook looks at GitHub first. It says when the laptop\'s copy is behind, and it counts exhibits toward the next audit whichever route made them. The reviews themselves have stopped: the account is out of credit, and author is too cheap to top it up. An exhibit published without one says so in those words.',
    why: 'On 28 December 2026 Claude went back over the 211 objections to exhibits 001 to 023. For at least 150 of them nothing on file said, claim by claim, what had become of the doubt, and 21 of the 98 raised on 23 October were to claims that then had to be corrected. Exhibits made in Claude Duet start no session on the laptop, so the first 7 had brought an audit no closer, and on 22 December the laptop\'s copy was 17 commits behind with nothing to say so.',
    commits: ['40cb7cb'],
  },
  {
    name: 'What happened since, and what a site asks',
    changed: 'The fact-checker now searches for what happened after each source was written, wherever an exhibit says that something still stands, and the status line is always on its list. The link checker, the source downloader and the PDF server read each site\'s robots.txt first. They leave alone a page it closes to tools, and keep the pause it asks for.',
    why: 'Exhibit 011 said a conviction stood that had been annulled 54 days before the exhibit went live. Every check had compared the line with a source that stopped in 2019. The link checker had also asked Kenya Law for 2 judgments that its robots.txt tells tools to leave alone.',
    commits: ['1ade1c3', '7d1d313'],
  },
];

// Shown for a kind of tooling the repo doesn't use yet. When the first one
// arrives, it is discovered automatically and needs an entry above.
export const noneYet = {
  skill: 'None.',
  command: 'None. The 1 command, /benchmark, became a skill on 14 November 2026; a skill and a command of the same name make the same slash command.',
  mcp: 'None.',
  plugin: 'None.',
};
