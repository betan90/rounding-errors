// Starts a headless Claude Code session, asks it to run a long sleep, then sends the SDK's interrupt control request.
import { spawn } from 'node:child_process';
import { appendFileSync } from 'node:fs';
const dir = process.argv[2];
const log = (s) => appendFileSync(`${dir}/drive-sub-log.jsonl`, s + '\n');
const p = spawn('claude', ['-p', '--input-format', 'stream-json', '--output-format', 'stream-json', '--verbose', '--model', 'haiku', '--settings', `${dir}/headless-settings-sub.json`, '--allowedTools', 'Bash(sleep *)'], { cwd: dir, stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '', sent = false;
const send = (o) => p.stdin.write(JSON.stringify(o) + '\n');
send({ type: 'user', message: { role: 'user', content: 'Use the Agent tool once, with subagent_type general-purpose, in the foreground, and ask it to write a 3000-word essay on how mountains are surveyed without using any tools. Then reply with the word done.' } });
p.stdout.on('data', (d) => {
  buf += d; let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue;
    log(line);
    let m; try { m = JSON.parse(line); } catch { continue; }
    const hasBash = m.type === 'assistant' && m.message?.content?.some((c) => c.type === 'tool_use' && (c.name === 'Agent' || c.name === 'Task'));
    if (hasBash && !sent) { sent = true; setTimeout(() => { console.log('sending interrupt'); send({ type: 'control_request', request_id: 'int-1', request: { subtype: 'interrupt' } }); }, 12000); }
    if (m.type === 'result') { console.log('result:', m.subtype, m.is_error, (m.result || '').slice(0, 120)); setTimeout(() => p.stdin.end(), 3000); }
  }
});
p.on('exit', (c) => console.log('exit', c));
setTimeout(() => { console.log('timeout, killing'); p.kill(); }, 150000);
