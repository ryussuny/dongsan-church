// Fails (rc 1) if private Bible material is in the working tree or staged for commit. usage: node scripts/check-no-private-bible.js
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const git = (...a) => execFileSync('git', a, { cwd: root, maxBuffer: 1 << 28 });
const list = (...a) => git(...a).toString('utf8').split('\0').filter(Boolean);
const SELF = new Set(['scripts/check-no-private-bible.js', '.gitignore']);
const BAD_PATH = /((^|\/)(eng_?niv|kor_?nrsv)(\/|$)|(^|\/)_private\/|\.bdf$)/i;
const BAD_TEXT = /data[\\/]+(engNIV|korNRSV)|_private[\\/]/i;
const BDF = /^\d\d(?:[1-3] ?)?[^\d\s:]{1,6} ?\d{1,3}:\d{1,3}(?:\s|$)/;
const RUN = 5; // this many consecutive bdf-shaped lines = Bible source text

// {"b": <book number>, "c": {"<chapter>": {"<verse>": "text"}}}
function converterShape(text) {
  let j;
  try { j = JSON.parse(text); } catch (e) { return false; }
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);
  return obj(j) && Number.isInteger(j.b) && obj(j.c) && Object.keys(j.c).length > 0 &&
    Object.values(j.c).every(ch => obj(ch) && Object.values(ch).every(v => typeof v === 'string'));
}

function problems(name, buf) {
  const out = [];
  if (BAD_PATH.test(name)) out.push('private path');
  if (SELF.has(name)) return out;
  const utf16 = buf[0] === 0xff && buf[1] === 0xfe;
  if (!utf16 && buf.subarray(0, 8000).includes(0)) return out; // binary
  const text = buf.toString(utf16 ? 'utf16le' : 'utf8').replace(/^\uFEFF/, '');
  if (BAD_TEXT.test(text)) out.push('mentions a private data path');
  if (/\.json$/i.test(name) && converterShape(text)) out.push('JSON shaped like the private converter output');
  let run = 0;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    run = BDF.test(line) ? run + 1 : 0;
    if (run === RUN) { out.push('run of bdf-format lines'); break; }
  }
  return out;
}

const found = [];
const files = list('ls-files', '-z', '--cached', '--others', '--exclude-standard');
for (const f of files) {
  const p = path.join(root, f);
  if (!fs.existsSync(p) || !fs.statSync(p).isFile()) continue;
  for (const why of problems(f, fs.readFileSync(p))) found.push(`tree   ${f}: ${why}`);
}
const staged = list('diff', '--cached', '--name-only', '-z', '--diff-filter=d');
for (const f of staged) for (const why of problems(f, git('show', ':' + f))) found.push(`staged ${f}: ${why}`);
console.log(`checked ${files.length} files, ${staged.length} staged`);
if (found.length) { console.log(found.join('\n')); process.exit(1); }
console.log('OK: no private Bible material');
