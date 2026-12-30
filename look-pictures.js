/* ===========================================================
   🎨 꾸미기 — 처음 화면과 말씀 화면의 머리 그림
   꾸미기 그림은 장식일 뿐 그날 본문의 장면이 아닙니다. 그래서 처음에는 꺼 두고, 보는 사람이 고를 때만 보입니다.
   본문 장면 그림(PASSAGE_PICTURES)은 배정표에 있는 날에만 처음부터 보이고, 아래에 본문 구절을 적습니다. 없는 날은 그림 없음.
   그림을 바꿀 때는 아래 LOOK_PICTURES 와 assets/look/ 만 고치면 됩니다.
   「날마다 바뀜」은 날짜마다 차례로 돌아갑니다(같은 날은 같은 그림). week 는 그림을 만든 주의 기록입니다.
   그림이 하나도 없는 화면에는 🎨 단추를 달지 않습니다.
   사람이 나오는 그림은 쓰지 않습니다.
   =========================================================== */
var LOOK_PICTURES = {
  kids: [
    { id: 'k01', src: 'assets/look/kids/k01.webp', alt: '호숫가의 배와 발자국', week: 1 },
    { id: 'k02', src: 'assets/look/kids/k02.webp', alt: '지붕이 열린 집', week: 2 },
    { id: 'k03', src: 'assets/look/kids/k03.webp', alt: '씨 뿌린 밭', week: 3 },
    { id: 'k04', src: 'assets/look/kids/k04.webp', alt: '물결 위의 배', week: 4 },
    { id: 'k05', src: 'assets/look/kids/k05.webp', alt: '떡 다섯 개와 물고기', week: 5 },
    { id: 'k06', src: 'assets/look/kids/k06.webp', alt: '맑은 샘', week: 6 },
    { id: 'k07', src: 'assets/look/kids/k07.webp', alt: '구름 위의 산길', week: 7 },
    { id: 'k08', src: 'assets/look/kids/k08.webp', alt: '물 한 컵과 대야', week: 8 },
    { id: 'k09', src: 'assets/look/kids/k09.webp', alt: '성으로 가는 길', week: 9 },
    { id: 'k10', src: 'assets/look/kids/k10.webp', alt: '어린 나귀', week: 10 },
    { id: 'k11', src: 'assets/look/kids/k11.webp', alt: '두 렙돈', week: 11 },
    { id: 'k12', src: 'assets/look/kids/k12.webp', alt: '새벽의 등잔', week: 12 },
    { id: 'k13', src: 'assets/look/kids/k13.webp', alt: '빈 무덤의 아침', week: 13 },
    { id: 'hero1', src: 'assets/look/kids/hero_1.webp', alt: '들판의 오솔길', week: 3 },
    { id: 'hero2', src: 'assets/look/kids/hero_2.webp', alt: '들판의 시냇물', week: 4 }
  ],
  youth: [
    { id: 'y01', src: 'assets/look/youth/y01.webp', alt: '광야의 요단 강', week: 1 },
    { id: 'y02', src: 'assets/look/youth/y02.webp', alt: '지붕에서 드는 빛', week: 2 },
    { id: 'y03', src: 'assets/look/youth/y03.webp', alt: '밀밭 사이 길', week: 3 },
    { id: 'y04', src: 'assets/look/youth/y04.webp', alt: '풍랑 이는 호수', week: 4 },
    { id: 'y05', src: 'assets/look/youth/y05.webp', alt: '떡과 물고기', week: 5 },
    { id: 'y06', src: 'assets/look/youth/y06.webp', alt: '일곱 광주리', week: 6 },
    { id: 'y07', src: 'assets/look/youth/y07.webp', alt: '산 위의 빛난 구름', week: 7 },
    { id: 'y08', src: 'assets/look/youth/y08.webp', alt: '냉수 한 그릇', week: 8 },
    { id: 'y09', src: 'assets/look/youth/y09.webp', alt: '예루살렘 가는 길', week: 9 },
    { id: 'y10', src: 'assets/look/youth/y10.webp', alt: '감람산에서 본 성', week: 10 },
    { id: 'y11', src: 'assets/look/youth/y11.webp', alt: '두 렙돈', week: 11 },
    { id: 'y12', src: 'assets/look/youth/y12.webp', alt: '깨어 있는 등불', week: 12 },
    { id: 'y13', src: 'assets/look/youth/y13.webp', alt: '열린 무덤', week: 13 }
  ],
  adult: [
    { id: 'a3', src: 'assets/look/adult/a3.webp', alt: '떡과 잔' },
    { id: 'a4', src: 'assets/look/adult/a4.webp', alt: '저녁의 빈 배' },
    { id: 'a5', src: 'assets/look/adult/a5.webp', alt: '오래된 감람나무' },
    { id: 'a6', src: 'assets/look/adult/a6.webp', alt: '빈 무덤의 빛' }
  ]
};

/* PASSAGE-BEGIN — 본문 장면 그림 (검토한 그림 배정표에서 만든 것: 날짜 → 그림). 없는 날은 그림 없음. */
var PASSAGE_REF = {"2026-12-29":"1:1-8","2026-12-30":"1:9-13","2026-12-31":"1:14-20","2027-01-01":"1:21-28","2027-01-02":"1:29-34","2027-01-05":"2:1-12","2027-01-06":"2:13-17","2027-01-08":"2:23-28","2027-01-09":"3:1-6","2027-01-11":"3:13-19","2027-01-12":"3:20-30","2027-01-13":"3:31-35","2027-01-14":"4:1-9","2027-01-15":"4:10-20","2027-01-16":"4:21-25","2027-01-17":"4:26-34","2027-01-18":"4:35-41","2027-01-23":"6:1-6","2027-01-24":"6:7-13","2027-01-29":"6:45-52","2027-01-31":"7:1-8","2027-02-03":"7:24-30","2027-02-05":"8:1-10","2027-02-07":"8:14-21","2027-02-09":"8:27-30","2027-02-12":"9:2-8","2027-02-13":"9:9-13","2027-02-15":"9:30-32","2027-02-16":"9:33-37","2027-02-17":"9:38-41","2027-02-20":"10:10-12","2027-02-22":"10:17-22","2027-02-25":"10:32-34","2027-02-28":"10:46-52","2027-03-01":"11:1-11","2027-03-03":"11:15-19","2027-03-05":"11:27-33","2027-03-10":"12:35-37","2027-03-12":"12:41-44","2027-03-13":"13:1-2","2027-03-14":"13:3-8","2027-03-19":"13:28-37","2027-03-20":"14:1-11","2027-03-21":"11:1-11","2027-03-22":"14:12-25","2027-03-23":"14:26-42","2027-03-28":"16:1-8"};
var PASSAGE_PICTURES = {"kids":{"2026-12-29":"k18","2026-12-31":"k01","2027-01-01":"k17","2027-01-05":"k02","2027-01-06":"k14","2027-01-09":"k17","2027-01-11":"k07","2027-01-12":"k14","2027-01-14":"k03","2027-01-15":"k03","2027-01-16":"k12","2027-01-18":"k04","2027-01-23":"k17","2027-01-24":"k15","2027-01-29":"k04","2027-01-31":"k08","2027-02-03":"k14","2027-02-05":"k18","2027-02-07":"k04","2027-02-09":"k15","2027-02-12":"k07","2027-02-13":"k07","2027-02-15":"k15","2027-02-16":"k14","2027-02-20":"k14","2027-02-22":"k15","2027-02-25":"k15","2027-02-28":"k15","2027-03-01":"k10","2027-03-03":"k16","2027-03-05":"k16","2027-03-10":"k16","2027-03-12":"k11","2027-03-13":"k16","2027-03-20":"k14","2027-03-21":"k10","2027-03-28":"k13"},"youth":{"2026-12-29":"y18","2026-12-30":"y01","2027-01-01":"y17","2027-01-05":"y02","2027-01-06":"y14","2027-01-08":"y03","2027-01-09":"y17","2027-01-12":"y14","2027-01-14":"y03","2027-01-15":"y03","2027-01-16":"y12","2027-01-17":"y03","2027-01-18":"y04","2027-01-23":"y17","2027-01-24":"y15","2027-01-29":"y04","2027-02-03":"y14","2027-02-05":"y06","2027-02-09":"y15","2027-02-12":"y07","2027-02-13":"y07","2027-02-15":"y15","2027-02-16":"y14","2027-02-17":"y08","2027-02-20":"y14","2027-02-22":"y15","2027-02-25":"y09","2027-02-28":"y15","2027-03-01":"y10","2027-03-12":"y11","2027-03-20":"y14","2027-03-21":"y10"},"adult":{"2026-12-29":"a12","2026-12-31":"a4","2027-01-01":"a11","2027-01-02":"a2","2027-01-06":"a7","2027-01-08":"a10","2027-01-09":"a11","2027-01-12":"a7","2027-01-13":"a2","2027-01-14":"a10","2027-01-15":"a10","2027-01-17":"a10","2027-01-23":"a11","2027-01-24":"a8","2027-02-03":"a7","2027-02-05":"a12","2027-02-09":"a8","2027-02-15":"a8","2027-02-16":"a7","2027-02-20":"a7","2027-02-22":"a8","2027-02-25":"a8","2027-02-28":"a8","2027-03-03":"a9","2027-03-05":"a9","2027-03-10":"a9","2027-03-13":"a9","2027-03-14":"a5","2027-03-19":"a2","2027-03-20":"a7","2027-03-22":"a3","2027-03-23":"a5","2027-03-28":"a6"}};
/* PASSAGE-END */

/* ---------- 아래는 화면 코드 ----------
   처음에는 「본문 장면」: 그날 장면 그림이 있으면 보이고 없으면 예전 모습. 🎨에서 꾸미기 그림이나 「예전 모습」을 고를 수 있습니다.
   선택은 이 휴대폰(localStorage dongsan_look2_kids/_youth/_adult, 보는 방식 dongsan_look_mode_…)에만 남습니다.
   처음 화면(word.html)은 어른 선택(dongsan_look2_adult)을 함께 씁니다. */
(function () {
  var page = location.pathname.split('/').pop();
  var VER = page === 'word-kids.html' ? 'kids' : page === 'word-youth.html' ? 'youth' : 'adult';
  var KEY = 'dongsan_look2_' + VER;                      /* 2: 장면 이름으로 보이던 때의 선택은 읽지 않는다 */
  var HEAD = page === 'word-kids.html' || page === 'word-youth.html' || page === 'word-adult.html' ? '#hero' : 'header.mast';
  var list = (LOOK_PICTURES && LOOK_PICTURES[VER]) || [];

  var MKEY = 'dongsan_look_mode_' + VER;
  var memory = null, modeMemory = null;                  /* 저장이 막힌 브라우저에서도 이번에는 적용 */
  function stored(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function choice() {
    if (!list.length) return 'old';
    var v = memory !== null ? memory : stored(KEY);
    if (v === 'daily' || v === 'old' || list.some(function (p) { return p.id === v; })) return v;
    return 'auto';                                       /* 고르지 않았으면 그날 본문 장면만 */
  }
  function mode() { return (modeMemory !== null ? modeMemory : stored(MKEY)) === 'B' ? 'B' : 'A'; }
  function choose(v) {
    memory = v;
    try { localStorage.setItem(KEY, v); } catch (e) {}
    apply();
  }
  function chooseMode(m) {
    modeMemory = m;
    try { localStorage.setItem(MKEY, m); } catch (e) {}
    apply();
  }
  function current() {
    var c = choice();
    if (c === 'old') return null;
    if (c === 'auto') return scene();
    if (c !== 'daily') return list.filter(function (p) { return p.id === c; })[0] || null;
    var date = window.viewDate || (window.WordData && WordData.today());
    var day = Math.floor(Date.parse(date) / 864e5);        /* 날짜마다 돌아가며 */
    return list[day % list.length] || list[0] || null;
  }

  /* 화면에 보이는 날짜의 본문 장면 그림. 배정표에 없으면 null */
  function scene() {
    var date = window.viewDate || (window.WordData && WordData.today());
    var id = (PASSAGE_PICTURES[VER] || {})[date];
    return id ? { src: 'assets/look/' + VER + '/' + id + '.webp', ref: PASSAGE_REF[date] } : null;
  }
  /* 장면 그림 아래의 본문 표시. 장면이 아니면 지운다(바뀐 것이 없으면 손대지 않는다: 관찰자가 다시 돌지 않게) */
  function caption(head, p) {
    var el = document.getElementById('lookRef');
    if (!p || !p.ref) { if (el) el.remove(); return; }
    var text = '📖 마가복음 ' + p.ref + '의 장면';
    if (!el) { el = document.createElement('p'); el.id = 'lookRef'; }
    if (el.textContent !== text) el.textContent = text;
    if (head.nextElementSibling !== el) head.parentNode.insertBefore(el, head.nextSibling);
  }

  function picture(p, cls) {
    var img = document.createElement('img');
    img.className = cls;
    img.setAttribute('loading', 'lazy');
    img.width = 780; img.height = 520;
    img.alt = '';                                        /* 장식 그림: 읽어 주는 말 없음 */
    img.src = p.src;
    return img;
  }
  function show(img, p) {
    if (img.getAttribute('src') !== p.src) { img.setAttribute('src', p.src); }
  }
  /* 전체 그림: 바탕에 바로 놓여 있던 덩어리에는 카드를 깔아 준다(글이 그림 위에 바로 놓이지 않게) */
  function cards() {
    [].forEach.call(document.querySelectorAll('body, .wrap, .pg'), function (box) {
      [].forEach.call(box.children, function (e) {
        if (e.classList.contains('look-card') || e.matches('script,style,header,.wrap,.pg,#hero,.look-bg,#lookSheet')) return;
        var st = getComputedStyle(e), c = st.backgroundColor.match(/[\d.]+/g) || [];
        if (st.position === 'fixed' || st.backgroundImage !== 'none' || c.length === 3 || +c[3] >= 0.9) return;
        e.classList.add('look-card');
      });
    });
  }
  function apply() {
    var head = document.querySelector(HEAD);
    if (!head) return;
    var p = current(), m = p ? mode() : '';
    var root = document.documentElement;
    var img = head.querySelector(':scope > .look-img');
    var bg = document.querySelector('body > .look-bg');
    caption(head, p);
    if (m !== 'A') {
      if (img) { img.remove(); head.querySelector(':scope > .look-scrim').remove(); }
      if (head.classList.contains('look-on')) head.classList.remove('look-on');
    }
    if (m !== 'B') {
      if (bg) bg.remove();
      if (root.classList.contains('look-b')) {
        root.classList.remove('look-b');
        [].forEach.call(document.querySelectorAll('.look-card'), function (e) { e.classList.remove('look-card'); });
      }
    }
    if (m === 'A') {
      if (!head.classList.contains('look-on')) head.classList.add('look-on');
      if (img) return show(img, p);
      img = picture(p, 'look-img');
      var scrim = document.createElement('div');
      scrim.className = 'look-scrim';
      scrim.setAttribute('aria-hidden', 'true');
      var first = head.querySelector(':scope > svg');    /* 그려 둔 새벽 그림 위, 글자 아래에 놓는다 */
      head.insertBefore(img, first ? first.nextSibling : head.firstChild);
      head.insertBefore(scrim, img.nextSibling);
    }
    if (m === 'B') {
      if (!root.classList.contains('look-b')) root.classList.add('look-b');
      if (!bg) {
        bg = document.createElement('div');
        bg.className = 'look-bg';
        bg.appendChild(picture(p, ''));
        document.body.appendChild(bg);
      } else show(bg.firstChild, p);
      cards();
    }
  }

  /* 그림은 화면에서만. 글자가 놓이는 곳은 어둡게 덮는다(흰 그림 위에서도 작은 글자 4.5:1 이상) */
  var PAPER = 'var(--paper,var(--card,#fbf8f1))';
  var H = HEAD === 'header.mast' ? 'header.mast.look-on' : '#hero.look-on';
  var css =
    '#lookRef{margin:4px 6px 10px;font-size:12.5px;line-height:1.5;text-align:right}' +
    '#lookBtn{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--rule,var(--line,var(--border,#ccc)));background:transparent;font-size:17px;line-height:1;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    'body > header #lookBtn{width:34px;height:34px;border:none;background:rgba(255,255,255,.22);font-size:16px}' +
    '.look-wrap{display:flex;align-items:center;gap:6px;flex:none}' +
    '@media screen{' +
    H + '{position:relative;overflow:hidden;color:#fff}' +
    H + ' > .look-img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}' +
    H + ' > .look-scrim{position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(180deg,rgba(6,10,22,.72),rgba(6,10,22,.68) 70%,rgba(6,10,22,.66))}' +
    'header.mast.look-on{border-color:transparent;border-radius:14px;padding:22px 14px 20px}' +
    'header.mast.look-on > .ch,header.mast.look-on > h1,header.mast.look-on > .sub{position:relative;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.45)}' +
    'body:not([data-x]) #hero.hero.look-on::after{display:none}' +
    /* 어른 (오늘 화면의 머리는 여백 없는 글머리라 그림 위에서는 여백과 둥근 모서리를 준다) */
    'div.hero#hero.look-on:not(.today-hero):not(:has(> .hx)){padding:18px 16px;border-radius:18px}' +
    'div.hero.look-on > :not(.look-img):not(.look-scrim):not(svg):not(.hx):not(.nav){position:relative;text-shadow:0 1px 6px rgba(0,0,0,.45)}' +
    'div.hero.look-on .k,div.hero.look-on .k span,div.hero.look-on .ttl,div.hero.look-on .pl,div.hero.look-on .pl b,div.hero.look-on .pl span,div.hero.look-on .sr,div.hero.look-on .sr a,div.hero.look-on .th{color:#fff}' +
    /* 청년 · 청소년 */
    'div.hero.look-on > .hx .k{color:#ffe3a3}' +
    'div.hero.look-on > .hx .ref{color:#fff}' +
    'div.hero.look-on > .hx{text-shadow:0 1px 6px rgba(0,0,0,.45)}' +
    'div.hero.look-on > .hx .fe{text-shadow:none}' +
    'div.hero.look-on > .hx .nav button:disabled{opacity:.65}' +
    /* 어린이: 머리 그림 자리(390x250)만 덮고, 아래 묵상집 단추 띠는 그대로 */
    'div.today-hero.look-on > .look-img,div.today-hero.look-on > .look-scrim{height:auto;aspect-ratio:390/250}' +
    'div.today-hero.look-on > .emo{display:none}' +
    'div.today-hero.look-on > .hx{text-shadow:0 1px 6px rgba(0,0,0,.45)}' +
    'div.today-hero.look-on .hx .ttl,div.today-hero.look-on .hx .ps,div.today-hero.look-on .hx .dt{color:#fff}' +
    'div.today-hero.look-on .hx .dt{background:rgba(6,10,22,.55)}' +
    /* ===== 전체 그림(B): 그림은 화면 바탕에 고정, 글은 카드 위에 ===== */
    'html.look-b{background:#1a2234}' +
    'html.look-b body{background:transparent!important}' +
    '.look-bg{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;z-index:-1;pointer-events:none}' +
    '.look-bg img{display:block;width:100%;height:100%;object-fit:cover}' +
    'html.look-b .look-card{background:' + PAPER + '!important;background:color-mix(in srgb,' + PAPER + ' 97%,transparent)!important;border-radius:16px;padding:10px 14px}' +
    'html.look-b .look-card:empty{display:none}' +
    'html.look-b .look-card{margin-bottom:10px}' +
    'html.look-b .look-card[data-install-slot] .ib-bar{margin:0}' +
    'html.look-b[data-theme="dark"] .wx-lab,html.look-b[data-theme="dark"] .memo .h{color:#d9b26a}' +   /* 어두운 화면의 벽돌색 작은 글자는 카드 위에서 너무 흐리다 */
    (VER === 'youth' ? 'html.look-b{--ink3:#5a5f78}' : '') +            /* 청년 밝은 화면의 옅은 회색 글자를 카드 위에서 조금 진하게(어두운 화면 색은 그대로) */
    'html.look-b .card,html.look-b .sec{background-color:color-mix(in srgb,' + PAPER + ' 97%,transparent)}' +
    'html.look-b header.mast{margin-top:150px;border:none;border-radius:16px;padding:18px 14px;background:rgba(6,10,22,.7)}' +
    'html.look-b header.mast > .ch,html.look-b header.mast > h1,html.look-b header.mast > .sub{color:#fff}' +
    'html.look-b div#hero{background:rgba(6,10,22,.7)}' +
    'html.look-b div#hero:not(.today-hero):not(:has(> .hx)){margin-top:140px}' +
    'html.look-b div#hero:not(.today-hero):not(:has(> .hx)){padding:18px 16px;border-radius:18px}' +
    'html.look-b div#hero:has(> .nav){padding-top:120px}' +
    'html.look-b div#hero::after{display:none}' +
    'html.look-b div#hero:has(> .hx),html.look-b div.today-hero#hero{background:transparent}' +
    'html.look-b div#hero > svg{visibility:hidden}' +
    'html.look-b div#hero > .hx{top:auto;bottom:34px;left:10px;right:10px;padding:12px 14px;border-radius:18px;background:rgba(6,10,22,.7)}' +
    'html.look-b div.today-hero#hero > .hx{top:auto;bottom:66px}' +
    'html.look-b div.today-hero#hero > .emo{display:none}' +
    'html.look-b div.today-hero#hero > .bot{background:transparent}' +
    'html.look-b div#hero .k,html.look-b div#hero .k span,html.look-b div#hero .ttl,html.look-b div#hero .pl,html.look-b div#hero .pl b,html.look-b div#hero .pl span,html.look-b div#hero .sr,html.look-b div#hero .sr a,html.look-b div#hero .ref,html.look-b div#hero .ps,html.look-b div#hero .th{color:#fff}' +
    'html.look-b div#hero > .hx .k{color:#ffe3a3}' +
    'html.look-b div#hero .nav button:disabled{opacity:.65}' +
    'html.look-b div.today-hero#hero .dt{color:#fff;background:rgba(6,10,22,.55)}' +
    'html.look-b div.today-hero#hero .bookln{background:#26355e;color:#fff}' +
    /* 어른 화면의 절기 표시는 테마의 먹색 글자라, 그림 위에서는 흰 글자로 */
    'div.hero.look-on .chips .fe,html.look-b div#hero .chips .fe{color:#fff;border-color:rgba(255,255,255,.7)}' +
    /* 어린이만 밝게: 수채화를 어둡게 덮지 않는다. 머리 그림(A)은 그림 아래 크림색 띠에, 전체 그림(B)은 크림색 카드에 남색 글자 */
    (VER !== 'kids' ? '' :
      'div#hero.today-hero.look-on > .look-img,div#hero.today-hero.look-on > .look-scrim{height:auto;aspect-ratio:390/250;background:none}' +
      'div#hero.today-hero.look-on > .hx{position:static;padding:12px 18px 14px;background:#fffaf0;text-shadow:none}' +
      'html.look-b div#hero.today-hero > .hx{background:rgba(255,250,240,.94);text-shadow:none}' +
      'div#hero.today-hero.look-on > .hx .ttl,div#hero.today-hero.look-on > .hx .ps,html.look-b div#hero.today-hero > .hx .ttl,html.look-b div#hero.today-hero > .hx .ps{color:#17244a}' +
      'div#hero.today-hero.look-on > .hx .ttl{margin-top:8px;max-width:none}' +
      'div#hero.today-hero.look-on > .hx .dt,html.look-b div#hero.today-hero > .hx .dt{color:#17244a;background:rgba(23,36,74,.09)}') +
    '}' +
    '@media print{#lookRef,.look-img,.look-scrim,.look-bg,#lookBtn,#lookSheet{display:none!important}}' +
    '#lookSheet .mode{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13.5px}' +
    '#lookSheet .mode button{flex:1;min-height:44px;border:2px solid rgba(128,128,128,.35);border-radius:12px;background:none;color:inherit;font:inherit;cursor:pointer}' +
    '#lookSheet .mode button[aria-pressed="true"]{border-color:#c99a3f;font-weight:700}' +
    '#lookSheet{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}' +
    '#lookSheet .box{width:100%;max-width:460px;max-height:80vh;overflow:auto;background:#fbf8f1;color:#1f1b16;border-radius:20px 20px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom));font-family:"Noto Sans KR",sans-serif}' +
    '[data-theme="dark"] #lookSheet .box{background:#1c1f26;color:#ece6da}' +
    '#lookSheet .top{display:flex;align-items:center;justify-content:space-between;margin:0;padding:0;font-size:17px;font-weight:700}' +
    '#lookSheet .x{min-width:44px;min-height:44px;border:none;background:none;color:inherit;font:inherit;cursor:pointer}' +
    '#lookSheet .note{margin:8px 0 0;font-size:12.5px;line-height:1.5}' +
    '#lookSheet .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}' +
    '#lookSheet .opt{display:flex;flex-direction:column;gap:5px;padding:4px;border:2px solid transparent;border-radius:12px;background:none;color:inherit;font:inherit;font-size:12.5px;line-height:1.4;cursor:pointer;text-align:center}' +
    '#lookSheet .opt[aria-pressed="true"]{border-color:#c99a3f}' +
    '#lookSheet .th{display:flex;align-items:center;justify-content:center;width:100%;height:auto;aspect-ratio:3/2;border-radius:8px;object-fit:cover;background:rgba(128,128,128,.18);font-size:22px}';

  function opt(value, label, pic, icon) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'opt'; b.setAttribute('data-look', value);
    b.setAttribute('aria-pressed', choice() === value ? 'true' : 'false');
    var t;
    if (pic) { t = document.createElement('img'); t.setAttribute('loading', 'lazy'); t.width = 780; t.height = 520; t.src = pic.src; t.alt = ''; }
    else { t = document.createElement('span'); t.textContent = icon; t.setAttribute('aria-hidden', 'true'); }
    t.className = 'th';
    var s = document.createElement('span'); s.textContent = label;
    b.appendChild(t); b.appendChild(s);
    b.addEventListener('click', function () { choose(value); close(); });
    return b;
  }
  function close() {
    var s = document.getElementById('lookSheet');
    if (s) s.remove();
    var b = document.getElementById('lookBtn'); if (b) b.focus();
  }
  function open() {
    if (document.getElementById('lookSheet')) return;
    var s = document.createElement('div'); s.id = 'lookSheet';
    s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', '꾸미기');
    s.innerHTML = '<div class="box"><div class="top"><span>🎨 꾸미기</span><button type="button" class="x">닫기</button></div>' +
      '<div class="mode" role="group" aria-label="보는 방식"><button type="button" data-mode="A">머리 그림</button><button type="button" data-mode="B">전체 그림</button></div>' +
      '<p class="note">꾸미기 그림은 장식입니다. 그날 말씀의 장면이 아닙니다. 「본문 장면」은 있는 날에만 보이고 아래에 구절을 적습니다.</p><div class="grid"></div></div>';
    var g = s.querySelector('.grid');
    g.appendChild(opt('auto', '본문 장면 (있는 날만)', null, '📖'));
    g.appendChild(opt('daily', '꾸미기 그림 날마다 바꾸기', null, '🔄'));
    list.forEach(function (p, i) { g.appendChild(opt(p.id, '꾸미기 그림 ' + (i + 1), p)); });
    g.appendChild(opt('old', '예전 모습', null, '✝'));
    var modes = s.querySelectorAll('[data-mode]');
    function paint() { [].forEach.call(modes, function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-mode') === mode() ? 'true' : 'false'); }); }
    [].forEach.call(modes, function (x) { x.addEventListener('click', function () { chooseMode(x.getAttribute('data-mode')); paint(); }); });
    paint();
    s.addEventListener('click', function (e) { if (e.target === s) close(); });
    s.querySelector('.x').addEventListener('click', close);
    s.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(s);
    s.querySelector('.x').focus();
  }

  function start() {
    if (!list.length || document.getElementById('lookBtn')) return;
    var slot = document.getElementById('themeSlot');
    var head = document.querySelector(HEAD);
    if (!slot || !head) return;
    var st = document.createElement('style'); st.id = 'lookCss'; st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button');
    b.id = 'lookBtn'; b.type = 'button'; b.textContent = '🎨';
    b.setAttribute('aria-label', '꾸미기'); b.title = '꾸미기';
    b.addEventListener('click', open);
    var wrap = document.createElement('span'); wrap.className = 'look-wrap';
    slot.parentNode.insertBefore(wrap, slot);
    wrap.appendChild(b); wrap.appendChild(slot);
    /* 화면이 날짜를 바꿔 머리를 다시 그릴 때마다 다시 맞춘다 */
    var waiting = false;
    new MutationObserver(function () {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () { waiting = false; apply(); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
