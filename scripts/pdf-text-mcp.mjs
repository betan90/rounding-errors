#!/usr/bin/env node
// An MCP server with 1 tool, pdf_text: downloads a PDF from a URL and returns its text.
//
// The exhibit-researcher reads the web with WebFetch, which hands a PDF back
// as binary, and Read opens files on disk, not addresses (and on this machine
// none longer than 10 pages, because pdftoppm is not installed). So a primary source that exists only as a PDF went on a list
// for the main session to download and convert with pdftotext. This server
// runs the same pdftotext that scripts/fetch-sources.mjs uses, so an agent
// can read the PDF itself. Built 8 December 2026 for lesson 013.
//
// Claude Code starts it from .mcp.json, over stdio. In an interactive session
// it asks a human to approve a project server once before it runs; a
// claude -p run loads it without asking. The tool's name in Claude
// Code is mcp__pdf-text__pdf_text.
//
// It reads the site's robots.txt first, and does not ask for a PDF the site
// tells tools to leave alone (scripts/lib/robots.mjs, since 29 December 2026).
//
// By hand: node scripts/pdf-text-mcp.mjs --test <url>   prints what the tool would return.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { pdftotextPath } from './lib/pdftotext.mjs';
import { robotsGuard, RobotsError } from './lib/robots.mjs';

const MAX_BYTES = 30 * 1024 * 1024;
const MAX_CHARS = 100_000;
const guard = robotsGuard({ Accept: 'application/pdf,*/*;q=0.8', 'User-Agent': 'pdf-text-mcp/1.0' });

// Text with a [page N] line before each page, so a quote can say where it is.
// The request names this tool as its user agent: Nepal's journal site refuses
// Node's default one with a 403 and serves the same PDF to this.
// pdftotext ends every page with a form feed.
async function pdfText(url, firstPage, lastPage) {
  const { res } = await guard.politeFetch(url).catch((err) => {
    if (err instanceof RobotsError) throw new Error(`${url} was not read: ${err.message}. Don't try it another way; list it as not fetched.`);
    throw err;
  });
  if (!res.ok) throw new Error(`${url} answered HTTP ${res.status}.`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_BYTES) throw new Error(`${url} is ${Math.round(buf.length / 1048576)} MB; the limit is 30 MB.`);
  if (buf.subarray(0, 5).toString() !== '%PDF-') throw new Error(`${url} did not return a PDF (it sent ${res.headers.get('content-type') ?? 'no content type'}). Read it with WebFetch instead.`);
  const dir = mkdtempSync(path.join(os.tmpdir(), 'pdf-text-'));
  try {
    const pdf = path.join(dir, 'in.pdf');
    const txt = path.join(dir, 'out.txt');
    writeFileSync(pdf, buf);
    const range = [...(firstPage ? ['-f', String(firstPage)] : []), ...(lastPage ? ['-l', String(lastPage)] : [])];
    execFileSync(pdftotextPath(), ['-enc', 'UTF-8', ...range, pdf, txt], { stdio: 'ignore', timeout: 60_000 });
    const pages = readFileSync(txt, 'utf8').split('\f');
    if (pages.at(-1).trim() === '') pages.pop();
    const start = firstPage ?? 1;
    let text = pages.map((p, i) => `[page ${start + i}]\n${p.trim()}`).join('\n\n');
    if (!text.replace(/\[page \d+\]/g, '').trim()) return `${url} is a PDF with no text layer (a scan). pdftotext found nothing to read.`;
    if (text.length > MAX_CHARS) {
      const shown = text.slice(0, MAX_CHARS);
      const lastShown = [...shown.matchAll(/\[page (\d+)\]/g)].at(-1)?.[1];
      text = `${shown}\n\n[Cut at ${MAX_CHARS} of ${text.length} characters, partway through page ${lastShown}. Ask again with first_page: ${lastShown} for the rest.]`;
    }
    return text;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[2] === '--test') {
  console.log(await pdfText(process.argv[3]).catch((err) => `Error: ${err.message}`));
} else {
  const server = new McpServer({ name: 'pdf-text', version: '1.0.0' });
  server.registerTool(
    'pdf_text',
    {
      title: 'Read a PDF',
      description:
        'Downloads a PDF from a URL and returns its text, extracted with pdftotext, with a [page N] line before each page. Use it for a source that is only published as a PDF. Long documents are cut at 100,000 characters; ask for later pages with first_page and last_page.',
      inputSchema: {
        url: z.string().url().describe('The PDF\'s address, http or https.'),
        first_page: z.number().int().min(1).optional().describe('First page to extract. Default: 1.'),
        last_page: z.number().int().min(1).optional().describe('Last page to extract. Default: the last page.'),
      },
    },
    async ({ url, first_page, last_page }) => {
      try {
        return { content: [{ type: 'text', text: await pdfText(url, first_page, last_page) }] };
      } catch (err) {
        return { isError: true, content: [{ type: 'text', text: err.message }] };
      }
    },
  );
  await server.connect(new StdioServerTransport());
}
