// Where pdftotext is, for scripts/pdf-text-mcp.mjs and scripts/fetch-sources.mjs.
//
// On this machine pdftotext comes with Git for Windows, in a folder that only
// Git Bash puts on PATH. Claude Code starts an MCP server with the Windows
// PATH, so on 9 December 2026 the pdf-text server's first call in an
// interactive session failed with "spawnSync pdftotext ENOENT". PATH first,
// then Git for Windows' folders.

import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

let found;

export function pdftotextPath() {
  if (found !== undefined) return found;
  if (!spawnSync('pdftotext', ['-v'], { stdio: 'ignore' }).error) return (found = 'pdftotext');
  if (process.platform === 'win32') {
    const git = path.join(process.env.ProgramFiles ?? 'C:\\Program Files', 'Git');
    for (const dir of ['clangarm64', 'mingw64', 'mingw32']) {
      const exe = path.join(git, dir, 'bin', 'pdftotext.exe');
      if (existsSync(exe)) return (found = exe);
    }
  }
  throw new Error('pdftotext was not found on PATH or in Git for Windows. Install poppler, or Git for Windows, which includes it.');
}
