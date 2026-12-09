// Appends whatever an Interrupt hook receives on stdin to captures.jsonl, with the time it arrived.
import { appendFileSync } from 'node:fs';
let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  appendFileSync(new URL('./captures.jsonl', import.meta.url), JSON.stringify({ receivedAt: new Date().toISOString(), argv: process.argv.slice(2), input: raw }) + '\n');
});
