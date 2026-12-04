import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const LINE = "I panicked, sent k, and have been drafting a three-paragraph explanation of it ever since.";

function check(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`length outside ${MIN_CHARS}-${MAX_CHARS}: ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error('only white space');
  }
}

const line = LINE;
check(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = `${outDir}/entry.txt`;
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, `${line}\n`, 'utf8');

const back = readFileSync(file, 'utf8').replace(/\n$/, '');
check(back);
if (back !== line) {
  throw new Error('read-back mismatch');
}
console.log(`wrote ${back.length} chars to ${file}`);