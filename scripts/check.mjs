// Check the inline Markdown links and ATX headings used in this repository.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path/posix';

const read = path => readFileSync(path, 'utf8');
for (const file of ['.agents/kit.json', '.claude/settings.json']) JSON.parse(read(file));

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const docs = new Map();
const targets = new Set(tracked);
for (const file of tracked) {
  for (let dir = dirname(file); dir !== '.'; dir = dirname(dir)) targets.add(dir);
  if (!file.endsWith('.md')) continue;
  const text = read(file).replace(/^(\x60{3}|~~~)[^\n]*\n[\s\S]*?^\1\s*$/gm, '');
  const anchors = new Set();
  for (const [, title] of text.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const slug = title.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').replaceAll(' ', '-');
    let id = slug;
    for (let n = 1; anchors.has(id); n++) id = slug + '-' + n;
    anchors.add(id);
  }
  docs.set(file, { text, anchors });
}

let count = 0;
for (const [file, { text }] of docs) {
  for (const [, link] of text.matchAll(/\]\((?![a-z][a-z0-9+.-]*:)([^)\s]+)\)/gi)) {
    const [path, anchor] = decodeURIComponent(link).split('#');
    const target = path ? join(dirname(file), path).replace(/\/$/, '') : file;
    count++;
    if (!targets.has(target) || (anchor && target.endsWith('.md') && !docs.get(target).anchors.has(anchor))) {
      console.error(file + ' has a broken link to ' + link);
      process.exitCode = 1;
    }
  }
}
console.log('Checked %d local links in %d Markdown files.', count, docs.size);
