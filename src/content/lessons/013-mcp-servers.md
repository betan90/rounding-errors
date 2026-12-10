---
title: "MCP servers"
lesson: "013"
feature: "MCP servers"
status: "in use"
verdict: "learning only"
simpler: "The main session converted PDF primaries with pdftotext before the server existed; no agent run has used the tool yet, and its first interactive call failed. 1 line in the researcher's rules already handled PDFs."
date: 2026-12-09
teaser: "A program that hands Claude Code a new tool. This repo's first reads a PDF, was built the day this lesson was written, and has not yet been called by an agent."
checkedOn:
  claudeCode: "2.1.337"
  date: 2026-12-09
livesIn:
  - path: ".mcp.json"
    what: "The project's MCP configuration: 1 server, pdf-text, started with node."
  - path: "scripts/pdf-text-mcp.mjs"
    what: "The server, 88 lines, with 1 tool, pdf_text, which downloads a PDF and returns its text."
  - path: "scripts/lib/pdftotext.mjs"
    what: "Finds pdftotext for the server and for fetch-sources.mjs: on PATH, then in Git for Windows' folders."
  - path: ".claude/settings.local.json"
    what: "Where Claude Code saved the human's approval of the server, as enabledMcpjsonServers."
    tracked: false
  - path: ".claude/agents/exhibit-researcher.md"
    what: "The agent allowed to call the tool: its tools line names mcp__pdf-text__pdf_text, and its fetching rules say when to use it."
  - path: "reports/lessons/2026-12-08-013-mcp-test.json"
    what: "The server's headless run through Claude Code, with its tool calls and result."
updates:
  - date: 2026-12-09
    text: "The first agent run to call pdf_text was the exhibit-researcher's for exhibit 022, with 3 calls (reports/model-log.jsonl). It read the George Washington University report on Hurricane Maria's death toll that way, and Harvard's repository refused the authors' copy of the other study (the brief, in reports/022-hurricane-maria/drafting/)."
changed:
  - version: "2.1.326"
    text: "Fixed `/mcp` not showing why a local (stdio) MCP server failed to start"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.326"
    text: "Improved the error for a settings or `.mcp.json` file with broken JSON: it now gives the line and column"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.327"
    text: "Fixed `claude mcp add` and `claude mcp remove` with project scope deleting other top-level keys from `.mcp.json`, such as `$schema` or another tool's `servers`"
    url: "https://code.claude.com/docs/en/changelog"
  - version: "2.1.332"
    text: "Fixed the terminal freezing, and ignoring Ctrl+C, while a local MCP server floods its standard output"
    url: "https://code.claude.com/docs/en/changelog"
sources:
  - text: "Connect Claude Code to tools via MCP: what MCP is, stdio servers, project scope and .mcp.json, the approval prompt, CLAUDE_PROJECT_DIR, mcp__<server>__<tool> names, claude mcp list"
    url: "https://code.claude.com/docs/en/mcp"
  - text: "Subagents: subagents inherit MCP tools, and the tools and disallowedTools fields take MCP entries"
    url: "https://code.claude.com/docs/en/sub-agents"
  - text: "CLI reference: --mcp-config and --strict-mcp-config"
    url: "https://code.claude.com/docs/en/cli-reference"
  - text: "Changelog, read from 2.1.326 to 2.1.339"
    url: "https://code.claude.com/docs/en/changelog"
disclosure: "Drafted with AI (Claude, in Claude Code), from documentation fetched on 8 December 2026, checked again by the lesson-checker on 9 December, and this repository's files. Every claim about Claude Code was checked against the linked documentation and every claim about the repo against the named files. The changelog was read from 2.1.326 to 2.1.339 only. Editorial voice and errors are mine."
---

## What it is

An MCP server is a separate program that gives Claude Code tools it does not have built in. The documentation: "MCP servers give Claude Code access to your tools, databases, and APIs", through the Model Context Protocol, "an open source standard for AI-tool integrations".

One kind runs on your own computer: "Stdio servers run as local processes on your machine. They're ideal for tools that need direct system access or custom scripts."

"Project-scoped servers enable team collaboration by storing configurations in a `.mcp.json` file at your project's root directory." The page says to check that file into version control. In an interactive session a project server does not run on arrival: "Claude Code prompts for approval in interactive sessions before using project-scoped servers from `.mcp.json` files." A `claude -p` run is different: there, Claude Code "can't show that prompt: it loads project-scoped servers without asking." Claude Code sets `CLAUDE_PROJECT_DIR` in the server's environment to the project root, and using it in a project `.mcp.json` "requires a default such as `${CLAUDE_PROJECT_DIR:-.}`."

Each tool gets a full name of the form `mcp__<server>__<tool>`; `/mcp` shows it. Subagents "inherit the built-in tools and MCP tools available in the main conversation", narrowed by 2 filters, and "The `tools` and `disallowedTools` fields also take entries for a whole MCP server." `claude mcp list` shows each server's health, "such as `✔ Connected`, `! Needs authentication`, or `✘ Failed to connect`." A headless run can load servers from a file with `--mcp-config`, and `--strict-mcp-config` skips the ones in `.mcp.json` and loads only those passed.

## What it does here

The repo's first MCP server was built on 8 December 2026, in order to write this lesson.

The problem it addresses is in the exhibit-researcher's rules (`.claude/agents/exhibit-researcher.md`): "Read cannot render PDFs on this machine (pdftoppm is not installed) and WebFetch returns them as binary". For exhibit 021, the Nepal Survey Department paper is a PDF, and the main session read it with pdftotext by hand. The research brief records it (`reports/021-everest/drafting/2026-12-08-ae48755bd6dbd1692/brief.md`).

`scripts/pdf-text-mcp.mjs` is the server, 88 lines, built on the official SDK, `@modelcontextprotocol/sdk` 1.32.2 (a devDependency in `package.json`). It runs the same pdftotext as `scripts/fetch-sources.mjs` and returns the text with a `[page N]` line before each page, cut at 100,000 characters. Its 1 tool, trimmed:

```js
  server.registerTool(
    'pdf_text',
    {
      title: 'Read a PDF',
      description:
        'Downloads a PDF from a URL and returns its text, extracted with pdftotext, with a [page N] line before each page. Use it for a source that is only published as a PDF. Long documents are cut at 100,000 characters; ask for later pages with first_page and last_page.',
      inputSchema: {
        url: z.string().url().describe('The PDF\'s address, http or https.'),
```

The researcher's `tools` line now ends `mcp__pdf-text__pdf_text`. Its rules say to read a PDF primary with the tool, or, if the tool is not available, to list the PDF for the main session as before.

It first worked through Claude Code in a headless session, not an agent (`reports/lessons/2026-12-08-013-mcp-test.json`): Claude Code 2.1.337, `claude-haiku-5-5`, loaded with `--strict-mcp-config --mcp-config`. The session first called ToolSearch with `select:mcp__pdf-text__pdf_text`, which the record notes as "MCP tools load on demand", then called the tool on the Nepal paper, got 23,788 characters of text back, and quoted the page 2 sentence it was asked for. `reports/model-log.jsonl` shows 0 agent runs calling it. A human approved it in an interactive session on 9 December (`enabledMcpjsonServers` in `.claude/settings.local.json`).

## What went wrong

Nepal's journal site answered the server's download with a 403: it refuses Node's default user agent. The request now sends `'User-Agent': 'pdf-text-mcp/1.0'` (commit 3ef8dbf).

The first call in an interactive session, on 9 December, failed with "spawnSync pdftotext ENOENT". On this machine pdftotext comes with Git for Windows, on PATH only in Git Bash, where the headless test ran. `scripts/lib/pdftotext.mjs` now also looks in Git for Windows' folders (commit 3ef8dbf). A new session's identical call returned page 2 (`reports/lessons/2026-12-08-013-mcp-test.json`).

## Try it

Write a stdio server with 1 tool (the `registerTool` call above is the shape), then list it in `.mcp.json` at your project root. This repo's file:

```json
{
  "mcpServers": {
    "pdf-text": {
      "command": "node",
      "args": ["${CLAUDE_PROJECT_DIR:-.}/scripts/pdf-text-mcp.mjs"]
    }
  }
}
```

Start Claude Code in that folder and approve the server when asked. Run `claude mcp list` to see whether it connected, and `/mcp` to see its tool's full name.
