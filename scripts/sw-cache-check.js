// sw.js 가 영상·조각 요청·5MB 넘는 응답을 담지 않고, 보통 파일은 계속 담는지 확인한다.  node scripts/sw-cache-check.js [sw.js]
const fs = require('fs'), vm = require('vm'), path = require('path');
const file = process.argv[2] || path.join(__dirname, '..', 'sw.js');
const ORIGIN = 'https://example.test';

async function run(url, { headers = {}, size = 100, length } = {}) {
  const on = {}, puts = [];
  const cache = { put: async r => puts.push(r.url), add: async () => {}, keys: async () => [], delete: async () => {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), {
    self: { addEventListener: (n, f) => { on[n] = f; }, skipWaiting() {}, clients: { claim() {} } },
    location: { origin: ORIGIN }, URL,
    caches: { open: async () => cache, match: async () => undefined, keys: async () => [] },
    fetch: async () => new Response(new Uint8Array(size), { status: 200, headers: length ? { 'content-length': String(length) } : {} })
  });
  let answered = null;
  on.fetch({ request: new Request(ORIGIN + '/' + url, { headers }), respondWith: p => { answered = p; } });
  if (answered) await answered;
  await new Promise(r => setTimeout(r, 100));
  return { intercepted: !!answered, cached: puts.length > 0 };
}

const BIG = 5 * 1024 * 1024 + 1;
const CASES = [
  // [이름, 주소, 선택, 가로채는가, 담는가]
  ['video mp4', 'videos/2026-review.mp4', {}, false, false],
  ['video mp4 with query', 'videos/2026-review.mp4?v=2', {}, false, false],
  ['grow robot clip', 'assets/grow/videos/a.mp4', {}, false, false],
  ['Range request', 'dongsan_bible.js', { headers: { Range: 'bytes=0-99' } }, false, false],
  ['over 5 MB, no length', 'book/big.pdf', { size: BIG }, true, false],
  ['over 5 MB by length header', 'book/big.pdf', { length: BIG }, true, false],
  ['over 5 MB, keep-first path', 'photos/huge.jpg', { size: BIG }, true, false],
  ['bible 4.8 MB', 'dongsan_bible.js', { size: 4836571 }, true, true],
  ['daily word', 'word-today.json', {}, true, true],
  ['page', 'word.html', {}, true, true],
  ['icon', 'icons/icon-192.png', {}, true, true]
];
(async () => {
  let bad = 0;
  for (const [name, url, opt, wantI, wantC] of CASES) {
    const r = await run(url, opt), ok = r.intercepted === wantI && r.cached === wantC;
    if (!ok) bad++;
    console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name + ' | intercepted=' + r.intercepted + ' cached=' + r.cached);
  }
  console.log(CASES.length + ' cases, ' + bad + ' failed');
  process.exit(bad ? 1 : 0);
})();
