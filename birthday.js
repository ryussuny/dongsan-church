/* ===========================================================
   생일 축하 — 이름과 생일(월·일)은 이 휴대폰(localStorage)에만 둔다.
   서버·양식·방문 집계 어디로도 보내지 않는다.

   축복 말씀 본문은 손으로 적지 않고 dongsan_bible.js(개역개정)에서 꺼낸다.
   생일은 한국 날짜(자정 기준)로 본다. 2월 29일생은 평년에는 2월 28일.
   =========================================================== */
(function () {
  'use strict';

  var KEY = 'dongsan_bday';              /* {n:이름, m:월, d:일} */
  var SEEN = 'dongsan_bday_seen';        /* 카드를 닫은 날짜 YYYY-MM-DD */
  var VKEY = 'dongsan_bday_verse';       /* 꺼내 둔 말씀(인터넷이 없어도 보이게) */
  var BOOK = '시편', CH = '121', VS = ['8'];              /* 축복 말씀 한 절 */
  var REF = BOOK + ' ' + CH + ':' + VS.join(',');
  var NAME_MAX = 20;

  var page = location.pathname.split('/').pop();
  var kids = page === 'word-kids.html';

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function del(k) { try { localStorage.removeItem(k); } catch (e) {} }

  /* ---------- 이름 · 날짜 ---------- */
  function cutName(s) {
    s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    var parts;
    if (window.Intl && Intl.Segmenter) {                 /* 이모지가 반으로 잘리지 않게 */
      parts = [];
      var it = new Intl.Segmenter('ko').segment(s)[Symbol.iterator](), x;
      while (!(x = it.next()).done) parts.push(x.value.segment);
    } else parts = Array.from(s);
    return parts.slice(0, NAME_MAX).join('').trim();
  }
  function daysIn(m) { return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1] || 0; }
  function profile() {
    var p;
    try { p = JSON.parse(get(KEY) || 'null'); } catch (e) { return null; }
    if (!p || typeof p !== 'object') return null;
    var m = Number(p.m), d = Number(p.d), n = cutName(p.n);
    if (!n || !(m >= 1 && m <= 12) || !(d >= 1 && d <= daysIn(m)) || m % 1 || d % 1) return null;
    return { n: n, m: m, d: d };
  }
  function kstDate() {
    var n = new Date();
    try {
      var o = {};
      new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' })
        .formatToParts(n).forEach(function (p) { o[p.type] = p.value; });
      if (o.year && o.month && o.day) return { y: +o.year, m: +o.month, d: +o.day, s: o.year + '-' + o.month + '-' + o.day };
    } catch (e) {}
    var k = new Date(n.getTime() + 9 * 3600000);
    return { y: k.getUTCFullYear(), m: k.getUTCMonth() + 1, d: k.getUTCDate(), s: k.toISOString().slice(0, 10) };
  }
  function leap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function isBirthday(p, t) {
    if (!p) return false;
    var d = p.m === 2 && p.d === 29 && !leap(t.y) ? 28 : p.d;
    return t.m === p.m && t.d === d;
  }

  /* ---------- 말씀: dongsan_bible.js 에서 꺼낸다 ---------- */
  function fromBible() {                                  /* 고른 절이 다 있을 때만 */
    try {
      var t = VS.map(function (v) { return String(BIBLE_DATA[BOOK].data[CH][v] || ''); });
      return t.every(Boolean) ? t : null;
    } catch (e) { return null; }
  }
  var loading = null;
  function loadBible() {
    /* word.html 은 묵상집용 작은 성경(book-bible.js)을 같은 이름 BIBLE_DATA 로 싣는다.
       이름이 있는지가 아니라 이 구절이 있는지를 본다 */
    if (fromBible()) return Promise.resolve();
    if (window.WordBible) return WordBible.load();
    if (loading) return loading;
    loading = new Promise(function (res) {
      var s = document.createElement('script');
      s.src = 'dongsan_bible.js';
      s.onload = function () { loading = null; res(); };  /* book-bible.js 가 덮어쓰면 다시 실어야 한다 */
      s.onerror = function () { loading = null; s.remove(); res(); };
      document.head.appendChild(s);
    });
    return loading;
  }
  function verse() {
    return loadBible().then(function () {
      var t = fromBible();
      if (t) { put(VKEY, JSON.stringify({ ref: REF, t: t })); return t; }
      try {
        var c = JSON.parse(get(VKEY) || 'null');
        return c && c.ref === REF && Array.isArray(c.t) && c.t.length === VS.length ? c.t.map(String) : null;
      } catch (e) { return null; }
    });
  }

  /* ---------- 화면 ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;              /* 이름은 늘 글자로만 넣는다 */
    return e;
  }
  function button(cls, text, fn) {
    var b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function remove(id) { var e = document.getElementById(id); if (e) e.remove(); }
  function dialog(id, label, onEsc) {
    var s = el('div', 'bd-back');
    s.id = id;
    s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', label);
    s.addEventListener('keydown', function (e) { if (e.key === 'Escape') onEsc(); });
    var box = el('div', 'bd-box');
    s.appendChild(box);
    document.body.appendChild(s);
    return box;
  }

  function closeCard() {
    put(SEEN, kstDate().s);
    remove('bdCard');
    var b = document.getElementById('bdEntry'); if (b && b.offsetParent) b.focus();
  }
  function card() {
    var p = profile();
    if (!p || document.getElementById('bdCard')) return;
    var box = dialog('bdCard', '생일 축하', closeCard);
    box.classList.add('bd-card');
    box.appendChild(el('p', 'bd-cake', '🎂'));
    box.appendChild(el('h2', 'bd-h', kids ? '생일 축하해요!' : '생일을 축하합니다!'));
    box.appendChild(el('p', 'bd-name', p.n + (kids ? ' 친구' : ' 님')));
    box.appendChild(el('p', 'bd-msg', kids
      ? '하나님이 주신 소중한 날이에요. 동산감리교회가 함께 기뻐해요!'
      : '하나님이 주신 귀한 날, 동산감리교회가 함께 기뻐하며 축복합니다.'));
    var q = el('blockquote', 'bd-verse'); q.hidden = true;
    box.appendChild(q);
    var close = button('bd-main', '닫기', closeCard);
    box.appendChild(close);
    var logo = el('div', 'bd-logo');
    ['dongsan-logo', 'dongsan-logo-white'].forEach(function (f, i) {
      var img = el('img', i ? 'bd-ld' : 'bd-ll');
      img.src = 'assets/logo/' + f + '.png'; img.alt = i ? '' : '동산감리교회'; img.width = 776; img.height = 211;
      logo.appendChild(img);
    });
    box.appendChild(logo);
    close.focus({ preventScroll: true });               /* 낮은 화면에서도 카드 위부터 보이게 */
    verse().then(function (t) {
      if (!t) return;                                    /* 못 꺼내면 말씀 칸을 비워 두지 않고 숨긴다 */
      t.forEach(function (line) { q.appendChild(el('p', 'bd-vt', line)); });
      q.appendChild(el('cite', 'bd-ref', REF + ' (개역개정)'));
      q.hidden = false;
    });
  }

  function closeForm() {
    remove('bdForm');
    var b = document.getElementById('bdEntry'); if (b) b.focus();
  }
  function select(id, label, from, to, unit, value) {
    var s = el('select'); s.id = id; s.setAttribute('aria-label', label);
    s.appendChild(new Option(label, ''));
    for (var i = from; i <= to; i++) s.appendChild(new Option(i + unit, String(i)));
    s.value = value ? String(value) : '';
    return s;
  }
  function form() {
    if (document.getElementById('bdForm')) return;
    var p = profile();
    var box = dialog('bdForm', '내 생일', closeForm);
    var top = el('div', 'bd-top');
    top.appendChild(el('b', '', '🎂 내 생일'));
    top.appendChild(button('bd-x', '닫기', closeForm));
    box.appendChild(top);

    var lab = el('label', 'bd-l', '이름'); lab.htmlFor = 'bdName';
    var name = el('input'); name.id = 'bdName'; name.type = 'text'; name.maxLength = 40;
    name.autocomplete = 'off'; name.value = p ? p.n : '';
    box.appendChild(lab); box.appendChild(name);
    box.appendChild(el('p', 'bd-l', '생일 (양력, 월·일만)'));
    var row = el('div', 'bd-row');
    var month = select('bdMonth', '월', 1, 12, '월', p && p.m);
    var day = select('bdDay', '일', 1, 31, '일', p && p.d);
    row.appendChild(month); row.appendChild(day);
    box.appendChild(row);
    box.appendChild(el('p', 'bd-note', '이름과 생일은 이 휴대폰에만 저장되고, 어디로도 보내지 않습니다.'));
    var msg = el('p', 'bd-err'); msg.setAttribute('role', 'status');
    box.appendChild(msg);

    box.appendChild(button('bd-main', '저장', function () {
      var n = cutName(name.value), m = +month.value, d = +day.value;
      if (!n) { msg.textContent = '이름을 적어 주세요.'; name.focus(); return; }
      if (!m || !d) { msg.textContent = '월과 일을 골라 주세요.'; return; }
      if (d > daysIn(m)) { msg.textContent = m + '월에는 ' + d + '일이 없어요.'; return; }
      if (!put(KEY, JSON.stringify({ n: n, m: m, d: d }))) { msg.textContent = '이 브라우저에서는 저장할 수 없어요.'; return; }
      del(SEEN);
      paintEntry();
      closeForm();
      verse();                                           /* 인터넷이 될 때 말씀을 미리 꺼내 둔다 */
      check();
    }));
    if (p) {
      if (isBirthday(p, kstDate())) box.appendChild(button('bd-sub', '축하 카드 다시 보기', function () { closeForm(); card(); }));
      box.appendChild(button('bd-sub', '지우기', function () {
        del(KEY); del(SEEN); del(VKEY);
        paintEntry();
        closeForm();
      }));
    }
    name.focus();
  }

  /* 화면마다 있는 「내 생일」 단추. 생일날에는 카드를 다시 여는 단추도 함께 */
  function paintEntry() {
    var wrap = document.getElementById('bdMenu');
    if (!wrap) return;
    wrap.textContent = '';
    var p = profile();
    if (p && isBirthday(p, kstDate())) wrap.appendChild(button('bd-again', '🎉 생일 축하 카드 보기', card));
    var b = button('bd-entry', p ? '🎂 내 생일 ' + p.m + '월 ' + p.d + '일 · 고치기' : '🎂 내 생일 넣기', form);
    b.id = 'bdEntry';
    wrap.appendChild(b);
  }
  function placeEntry() {
    var wrap = el('div'); wrap.id = 'bdMenu';
    var at;
    if (page === 'word-adult.html') { at = document.querySelector('#pg-set .card'); if (at) at.parentNode.insertBefore(wrap, at.nextSibling); }
    else if (kids) { at = document.getElementById('pg-parent'); if (at) at.insertBefore(wrap, at.firstChild); }
    else if (page === 'word-youth.html') { at = document.querySelector('.foot'); if (at) at.parentNode.insertBefore(wrap, at); }
    else { at = document.querySelector('nav.toc'); if (at) at.parentNode.insertBefore(wrap, at.nextSibling); }
    paintEntry();
  }

  function check() {
    var p = profile(), t = kstDate();
    if (p && isBirthday(p, t) && get(SEEN) !== t.s) card();
  }

  var css =
    '#bdMenu{display:flex;flex-direction:column;gap:8px;margin:12px 0}' +
    '#bdMenu button{min-height:48px;width:100%;padding:8px 14px;border-radius:12px;border:1px solid rgba(128,128,128,.45);background:transparent;color:inherit;font:inherit;font-size:15px;cursor:pointer}' +
    '#bdMenu .bd-again{border:2px solid #c99a3f;font-weight:700}' +
    '.bd-back{position:fixed;inset:0;z-index:220;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.55)}' +
    '.bd-box{width:100%;max-width:380px;max-height:100%;overflow:auto;padding:18px 18px 20px;border-radius:20px;background:#fbf8f1;color:#1f1b16;font-size:15px;line-height:1.55;text-align:left}' +
    '[data-theme="dark"] .bd-box{background:#1c1f26;color:#ece6da}' +
    '.bd-box p,.bd-box h2,.bd-box blockquote{margin:0}' +
    '.bd-top{display:flex;align-items:center;justify-content:space-between;font-size:17px}' +
    '.bd-x{min-width:44px;min-height:44px;border:none;background:none;color:inherit;font:inherit;cursor:pointer}' +
    '.bd-box .bd-l{display:block;margin:10px 0 4px;font-size:13.5px;font-weight:700}' +
    '.bd-box input,.bd-box select{box-sizing:border-box;width:100%;min-height:46px;margin:0;padding:8px 10px;border-radius:10px;border:1px solid rgba(128,128,128,.55);background:#fff;color:#1f1b16;font:inherit;font-size:16px}' +
    '.bd-row{display:flex;gap:8px}' +
    '.bd-box .bd-note{margin-top:10px;font-size:13px}' +
    '.bd-box .bd-err{min-height:1.2em;margin-top:4px;font-size:13.5px;font-weight:700}' +
    '.bd-main,.bd-sub{display:block;width:100%;min-height:48px;margin-top:8px;border-radius:12px;font:inherit;font-weight:700;cursor:pointer}' +
    '.bd-main{border:none;background:#26355e;color:#fff}' +
    '.bd-sub{border:1px solid rgba(128,128,128,.55);background:transparent;color:inherit}' +
    '.bd-card{text-align:center}' +
    '.bd-box .bd-cake{font-size:44px;line-height:1.2}' +
    '.bd-box .bd-h{margin-top:4px;padding:0;border:none;color:inherit;font-size:22px}' +
    '.bd-box .bd-name{margin-top:6px;font-size:19px;font-weight:700;overflow-wrap:anywhere}' +
    '.bd-box .bd-msg{margin-top:10px;word-break:keep-all}' +
    '.bd-box .bd-verse{margin-top:14px;padding:12px;border:none;border-top:2px solid #c99a3f;border-bottom:2px solid #c99a3f}' +
    '.bd-box .bd-vt{font-size:16px;word-break:keep-all}' +
    '.bd-box .bd-vt + .bd-vt{margin-top:6px}' +
    '.bd-ref{display:block;margin-top:6px;font-size:13px;font-style:normal}' +
    '.bd-card .bd-main{margin-top:14px}' +
    '.bd-logo img{display:block;width:120px;height:auto;margin:14px auto 0}' +
    '.bd-logo .bd-ld,[data-theme="dark"] .bd-logo .bd-ll{display:none}' +
    '[data-theme="dark"] .bd-logo .bd-ld{display:block}' +
    '@media print{#bdMenu,.bd-back{display:none!important}}';

  function start() {
    var st = el('style', '', css); st.id = 'bdCss';
    document.head.appendChild(st);
    placeEntry();
    check();
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) { paintEntry(); check(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
