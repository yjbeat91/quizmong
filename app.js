/* 퀴즈몽 — 화면 전환과 게임 로직 */
{
  const DATA = window.QUIZ_DATA;
  const app = document.getElementById('app');

  // ---------- 상수 ----------
  const LEVELS = [
    { k: 'easy', name: '초급', n: 1 },
    { k: 'medium', name: '중급', n: 2 },
    { k: 'hard', name: '고급', n: 3 }
  ];
  const LEVEL_DESC = {
    easy: '가볍게 몸풀기! 누구나 할 수 있어',
    medium: '조금 더 생각해 봐! 할 수 있지?',
    hard: '진짜 실력 발휘! 퀴즈 박사 도전'
  };
  const CAT_DESC = {
    capital: '세계 여러 나라의 수도를 맞혀 봐! 큰 도시가 꼭 수도는 아니야.',
    uquiz: '방송처럼 재미있는 우리말·상식 문제! 단답형은 직접 써서 답해.',
    nonsense: '머리를 말랑말랑하게! 정답을 직접 써 봐. 힌트도 있어.',
    flag: '국기를 보고 어느 나라인지 맞혀 봐! 비슷한 국기를 조심해.'
  };
  const ICON = {
    capital: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="12" fill="#D9EEFF"/><path d="M4 16h24M16 4c4 3.5 5 8 5 12s-1 8.5-5 12M16 4c-4 3.5-5 8-5 12s1 8.5 5 12"/></svg>',
    uquiz: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="3" width="10" height="16" rx="5" fill="#FFE07A"/><path d="M7 15a9 9 0 0 0 18 0M16 24v5M11 29h10"/></svg>',
    nonsense: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3a9 9 0 0 0-5 16.5V23h10v-3.5A9 9 0 0 0 16 3z" fill="#A6EDCB"/><path d="M12 27h8M13.5 11.5c0-1.5 1.1-2.5 2.5-2.5s2.5 1 2.5 2.3c0 2.2-2.5 2-2.5 4.2M16 18.6v.1"/></svg>',
    flag: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 29V4" /><path d="M7 5c4-2 7 2 11 0s6-1 8 0v12c-2-1-4-2-8 0s-7-2-11 0z" fill="#CDBDFF"/></svg>',
    random: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="24" height="24" rx="6"/><circle cx="11" cy="11" r="1.6" fill="currentColor"/><circle cx="21" cy="11" r="1.6" fill="currentColor"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/><circle cx="11" cy="21" r="1.6" fill="currentColor"/><circle cx="21" cy="21" r="1.6" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="#FFC531" stroke="#E8A800" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
    fire: '<svg viewBox="0 0 24 24" fill="#FF8A5B" stroke="#E2507F" stroke-width="1.6" stroke-linejoin="round"><path d="M12 22c4.4 0 7-2.9 7-6.6 0-4.3-3.6-6.4-4.4-10.4-2.6 1.6-3.7 4-3.4 6.4-1.3-.7-2-2-2.2-3.4C6.9 10 5 12.6 5 15.4 5 19.1 7.6 22 12 22z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    retry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'
  };
  const FX_COLORS = ['#FF6F9C', '#FFC531', '#3B8FD9', '#2BA97A', '#7B5CE0', '#FF8A5B', '#6FE0B2', '#FFFFFF'];

  // ---------- 저장 ----------
  const KEY = 'quizmong-v1';
  const THEME_KEY = 'quizmong-theme';
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === 'object') return Object.assign({ progress: {}, streak: 0, lastDay: '', played: 0 }, s);
    } catch (e) { /* 저장소를 못 쓰는 환경 */ }
    return { progress: {}, streak: 0, lastDay: '', played: 0 };
  };
  const store = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* 무시 */ } };
  const dayStr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function markPlayed() {
    const today = dayStr(new Date());
    if (store.lastDay !== today) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      store.streak = store.lastDay === dayStr(y) ? (store.streak || 0) + 1 : 1;
      store.lastDay = today;
    }
    store.played = (store.played || 0) + 1;
    save();
  }
  const prog = (cat, lv) => store.progress[cat + '-' + lv] || { best: 0, stars: 0, total: 0 };
  const catStars = cat => LEVELS.reduce((s, l) => s + prog(cat, l.k).stars, 0);
  const totalStars = () => DATA.reduce((s, c) => s + catStars(c.id), 0);
  const unlocked = () => true; // 난이도는 처음부터 모두 열림 (사용자 요청)

  // ---------- 도우미 ----------
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const flagEmoji = code => String.fromCodePoint(...[...code.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
  const levelName = k => LEVELS.find(l => l.k === k).name;
  const catById = id => DATA.find(c => c.id === id);
  const starsHTML = (n, max = 3) => '<span class="stars" aria-label="별 ' + n + '개">' +
    Array.from({ length: max }, (_, i) => '<svg viewBox="0 0 24 24" stroke-width="1.6" stroke-linejoin="round"><path class="' + (i < n ? 'star-on' : 'star-off') + '" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>').join('') + '</span>';

  function mascot(size = 96, mood = 'happy') {
    const eyes = {
      happy: '<circle cx="45" cy="64" r="5.5" fill="#3A2E4F"/><circle cx="75" cy="64" r="5.5" fill="#3A2E4F"/><circle cx="47" cy="62" r="1.8" fill="#fff"/><circle cx="77" cy="62" r="1.8" fill="#fff"/>',
      crown: '<circle cx="45" cy="64" r="5.5" fill="#3A2E4F"/><circle cx="75" cy="64" r="5.5" fill="#3A2E4F"/><circle cx="47" cy="62" r="1.8" fill="#fff"/><circle cx="77" cy="62" r="1.8" fill="#fff"/>',
      joy: '<path d="M39 66q6-9 12 0M69 66q6-9 12 0" stroke="#3A2E4F" stroke-width="4" fill="none" stroke-linecap="round"/>',
      sad: '<path d="M39 63l11-4M81 63l-11-4" stroke="#3A2E4F" stroke-width="3.6" stroke-linecap="round"/><circle cx="45" cy="68" r="4.5" fill="#3A2E4F"/><circle cx="75" cy="68" r="4.5" fill="#3A2E4F"/><path d="M84 72q3 6 0 9q-3-3 0-9z" fill="#7CC7FF"/>'
    }[mood] || '';
    const mouth = mood === 'sad'
      ? '<path d="M54 84q6-5 12 0" stroke="#3A2E4F" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
      : mood === 'joy'
        ? '<path d="M52 78q8 12 16 0z" fill="#E2507F" stroke="#3A2E4F" stroke-width="3" stroke-linejoin="round"/>'
        : '<path d="M53 78q3.5 4 7 0q3.5 4 7 0" stroke="#3A2E4F" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    const crown = mood === 'crown'
      ? '<path d="M40 22l8 10 12-16 12 16 8-10-3 20H43z" fill="#FFC531" stroke="#E8A800" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="16" r="3" fill="#FF6F9C"/>'
      : '';
    return '<svg class="mascot" width="' + size + '" height="' + size + '" viewBox="0 0 120 120" role="img" aria-label="몽이">' +
      '<path d="M22 50L26 14l30 22z" fill="#FF9EBD" stroke="#E2507F" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M98 50L94 14 64 36z" fill="#FF9EBD" stroke="#E2507F" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M30 40l-2-16 14 11zM90 40l2-16-14 11z" fill="#FFD3E2"/>' +
      '<ellipse cx="60" cy="70" rx="44" ry="38" fill="#FFB6CE" stroke="#E2507F" stroke-width="3"/>' +
      '<ellipse cx="60" cy="80" rx="24" ry="16" fill="#FFE3EE"/>' +
      eyes +
      '<ellipse cx="34" cy="78" rx="7" ry="4.5" fill="#FF6F9C" opacity=".45"/><ellipse cx="86" cy="78" rx="7" ry="4.5" fill="#FF6F9C" opacity=".45"/>' +
      '<path d="M57 72h6l-3 3.5z" fill="#E2507F"/>' + mouth +
      '<path d="M20 72l12 2M20 80l12-1M100 72l-12 2M100 80l-12-1" stroke="#E2507F" stroke-width="2" stroke-linecap="round"/>' +
      crown + '</svg>';
  }

  let toastTimer = 0;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 1800);
  }

  let keyHandler = null;
  function setScreen(html, theme) {
    stopConfetti();               // 폭죽은 다음 화면에 절대 남기지 않기
    keyHandler = null;
    app.className = 't-' + (theme || 'pink');
    app.innerHTML = '<div class="screen">' + html + '</div>';
    window.scrollTo(0, 0);
  }
  document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });

  // ---------- 테마 (라이트/다크) ----------
  const isDark = () => {
    const t = document.documentElement.dataset.theme;
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };
  try { const t = localStorage.getItem(THEME_KEY); if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t; } catch (e) { /* 무시 */ }
  function toggleTheme() {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* 무시 */ }
    home();
  }

  // ---------- 홈 ----------
  function home() {
    const cards = DATA.map(c =>
      '<button class="cat t-' + c.theme + '" data-cat="' + c.id + '">' +
      '<span class="ico">' + ICON[c.id] + '</span>' +
      '<span class="name">' + esc(c.name) + '</span>' +
      '<span class="sub">' + esc(c.sub) + '</span>' +
      starsHTML(Math.round(catStars(c.id) / 3)) +
      '</button>').join('');
    setScreen(
      '<div class="home-top"><h1 class="logo">퀴즈몽</h1><div class="badges">' +
      (store.streak ? '<span class="badge" title="연속 출석">' + ICON.fire + store.streak + '일</span>' : '') +
      '<span class="badge" title="모은 별">' + ICON.star + totalStars() + '</span>' +
      '<button class="icon-btn" id="theme" aria-label="' + (isDark() ? '밝은 화면으로' : '어두운 화면으로') + '">' + (isDark() ? ICON.sun : ICON.moon) + '</button>' +
      '</div></div>' +
      '<div class="hero">' + mascot(104, 'happy') +
      '<div class="bubble"><span class="big">두근두근! 퀴즈 시간이야!</span><span class="small">안녕, 나는 몽이야! 반가워. 어떤 퀴즈를 풀어 볼까?</span></div></div>' +
      '<div class="cats">' + cards + '</div>' +
      '<div class="random"><button class="btn" id="random">' + ICON.random + '랜덤 10문제 도전</button></div>' +
      '<p class="footer-note">카테고리마다 초급 20 · 중급 15 · 고급 15문제</p>'
    );
    app.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => levelSelect(b.dataset.cat)));
    app.querySelector('#random').addEventListener('click', startRandom);
    app.querySelector('#theme').addEventListener('click', toggleTheme);
  }

  // ---------- 난이도 ----------
  function levelSelect(catId) {
    const c = catById(catId);
    const rows = LEVELS.map(l => {
      const p = prog(c.id, l.k);
      const n = c.levels[l.k].length;
      return '<button class="level" data-lv="' + l.k + '"' + (unlocked(c.id, l.k) ? '' : ' disabled') + '>' +
        '<span class="num">' + l.name.charAt(0) + '</span>' +
        '<span class="txt"><span class="ttl">' + l.name + ' ' + starsHTML(p.stars) + '</span>' +
        '<span class="desc">' + n + '문제 · ' + LEVEL_DESC[l.k] + (p.total ? ' · 최고 ' + p.best + '/' + p.total : '') + '</span></span>' +
        '<span class="go">' + ICON.go + '</span></button>';
    }).join('');
    setScreen(
      '<div class="head"><button class="icon-btn" id="back" aria-label="뒤로">' + ICON.back + '</button><h2>' + esc(c.name) + '<small>난이도를 골라 봐!</small></h2></div>' +
      '<div class="cat-hero"><span class="ico">' + ICON[c.id] + '</span><p>' + esc(CAT_DESC[c.id]) + '</p></div>' +
      '<div class="levels">' + rows + '</div>',
      c.theme
    );
    app.querySelector('#back').addEventListener('click', home);
    app.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => startQuiz(c.id, b.dataset.lv)));
  }

  // ---------- 게임 상태 ----------
  let S = null;
  const prep = (q, cat, lv) => Object.assign({}, q, { cat, lv, opts: q.type === 'short' ? null : shuffle([q.a].concat(q.w)) });

  function startQuiz(catId, lv) {
    const c = catById(catId);
    S = { mode: 'normal', catId, lv, theme: c.theme, list: shuffle(c.levels[lv]).map(q => prep(q, c, lv)) };
    begin();
  }
  function startRandom() {
    const pool = [];
    DATA.forEach(c => ['easy', 'medium'].forEach(lv => c.levels[lv].forEach(q => pool.push(prep(q, c, lv)))));
    S = { mode: 'random', theme: 'pink', list: shuffle(pool).slice(0, 10) };
    begin();
  }
  function retryWrong() {
    const prev = S;
    S = Object.assign({}, prev, { mode: 'retry', prevMode: prev.mode, list: shuffle(prev.wrong).map(q => prep(q, q.cat, q.lv)) });
    begin();
  }
  function begin() {
    Object.assign(S, { i: 0, correct: 0, wrong: [], start: Date.now() });
    play();
  }

  // ---------- 문제 풀기 ----------
  function play() {
    const q = S.list[S.i];
    const total = S.list.length;
    S.answered = false; S.hint = 0;
    const long = q.q.length > 44;
    const epChip = q.ep ? '<span class="chip ep">방송 기출' + (q.ep === true ? '' : ' · ' + esc(q.ep)) + '</span>' : '';
    const answer = q.type === 'short'
      ? '<div class="short" id="sform">' +
        '<div class="row"><input id="sin" type="text" inputmode="text" enterkeyhint="done" autocomplete="off" placeholder="정답을 써 봐!" aria-label="정답 입력" maxlength="40">' +
        '<button class="btn theme submit" type="button" id="submit">확인</button></div>' +
        '<div class="hint" id="hint" aria-live="polite"></div>' +
        '<div class="aux"><button class="btn ghost" type="button" id="hintBtn">힌트 보기</button><button class="btn ghost" type="button" id="giveup">모르겠어요</button></div>' +
        '</div>'
      : '<div class="opts">' + q.opts.map((o, k) => '<button class="opt" data-o="' + k + '"><span class="k">' + (k + 1) + '</span><span>' + esc(o) + '</span></button>').join('') + '</div>';
    setScreen(
      '<div class="topbar"><button class="icon-btn" id="quit" aria-label="그만하기">' + ICON.close + '</button>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + S.i + '"><span style="width:' + (S.i / total * 100) + '%"></span></div>' +
      '<span class="count">' + (S.i + 1) + '/' + total + '</span></div>' +
      '<div class="chips t-' + q.cat.theme + '"><span class="chip">' + esc(q.cat.name) + '</span><span class="chip">' + levelName(q.lv) + '</span>' + epChip +
      (S.mode === 'retry' ? '<span class="chip">다시 풀기</span>' : '') +
      '<span class="score">맞힌 개수 <b>' + S.correct + '</b></span></div>' +
      '<div class="qcard">' + (q.f ? '<div class="flag" role="img" aria-label="국기">' + flagEmoji(q.f) + '</div>' : '') +
      '<p class="qtext' + (long ? ' long' : '') + '">' + esc(q.q) + '</p></div>' +
      '<div id="answer">' + answer + '</div><div id="feedback" class="feedback"></div>',
      q.cat.theme
    );
    app.querySelector('#quit').addEventListener('click', () => {
      if (S.i === 0 && !S.answered) return S.mode === 'normal' ? levelSelect(S.catId) : home();
      // confirm() 대신 두 번 누르기: 미리보기 창(iframe)에서는 confirm 창이 막힐 수 있음
      if (S.quitArmed && Date.now() - S.quitArmed < 2500) return home();
      S.quitArmed = Date.now();
      toast('한 번 더 누르면 그만해. 푼 건 저장되지 않아!');
    });
    if (q.type === 'short') {
      const inp = app.querySelector('#sin');
      // <form> 대신 버튼·Enter 키로 제출: 미리보기 창(iframe)에서는 폼 제출이 막힐 수 있음
      const submit = () => {
        if (S.answered) return;
        const v = inp.value.trim();
        if (!v) { toast('정답을 먼저 써 줘!'); inp.focus(); return; }
        answerShort(v, false);
      };
      app.querySelector('#submit').addEventListener('click', submit);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); submit(); } });
      app.querySelector('#hintBtn').addEventListener('click', showHint);
      app.querySelector('#giveup').addEventListener('click', () => { if (!S.answered) answerShort('', true); });
      setTimeout(() => inp.focus({ preventScroll: true }), 50);
    } else {
      app.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => answerMC(+b.dataset.o)));
      keyHandler = e => {
        if (!S.answered && /^[1-4]$/.test(e.key) && q.opts[+e.key - 1] !== undefined) answerMC(+e.key - 1);
      };
    }
  }

  const norm = s => String(s).toLowerCase().replace(/[\s.,!?~'"‘’“”·\-()]/g, '');
  const isRight = (q, v) => { const n = norm(v); return [q.a].concat(q.alt || []).some(x => norm(x) === n); };

  function showHint() {
    if (S.answered) return;
    const q = S.list[S.i];
    const chars = [...q.a.replace(/\s/g, '')];
    S.hint = Math.min(S.hint + 1, Math.max(chars.length - 1, 1));
    const shown = chars.slice(0, S.hint).join('') + '○'.repeat(Math.max(chars.length - S.hint, 0));
    app.querySelector('#hint').textContent = chars.length + '글자 · ' + shown;
  }

  function answerShort(v, gaveUp) {
    const q = S.list[S.i];
    const ok = !gaveUp && isRight(q, v);
    const inp = app.querySelector('#sin');
    S.answered = true;
    inp.disabled = true;
    inp.classList.add(ok ? 'right' : 'wrong');
    app.querySelectorAll('#sform button').forEach(b => { b.disabled = true; });
    finish(ok, inp);
  }

  function answerMC(k) {
    if (S.answered) return;
    S.answered = true;
    const q = S.list[S.i];
    const btns = [...app.querySelectorAll('.opt')];
    const ok = q.opts[k] === q.a;
    btns.forEach((b, j) => {
      b.disabled = true;
      if (q.opts[j] === q.a) b.classList.add('right');
      else if (j === k) b.classList.add('wrong');
      else b.classList.add('dim');
    });
    finish(ok, btns[k]);
  }

  const CHEERS = ['정답이야! 대단해!', '딩동댕! 맞았어!', '우와, 천재 아니야?', '최고야! 맞혔어!', '척척박사 등장!'];
  function finish(ok, el) {
    const q = S.list[S.i];
    if (ok) S.correct++; else S.wrong.push(q);
    app.querySelector('.score b').textContent = S.correct;
    const bar = app.querySelector('.bar span');
    bar.style.width = ((S.i + 1) / S.list.length * 100) + '%';
    const last = S.i === S.list.length - 1;
    const title = ok ? CHEERS[Math.floor(Math.random() * CHEERS.length)] : '아쉬워! 정답은 ‘' + q.a + '’야.';
    const fb = app.querySelector('#feedback');
    fb.innerHTML =
      '<div class="say">' + mascot(76, ok ? 'joy' : 'sad') +
      '<div class="bubble"><span class="big ' + (ok ? 'ok' : 'no') + '">' + esc(title) + '</span>' +
      (q.e ? '<p>' + esc(q.e) + '</p>' : '') + '</div></div>' +
      '<button class="btn theme" id="next">' + (last ? '결과 보기' : '다음 문제') + ICON.go + '</button>';
    const next = fb.querySelector('#next');
    next.addEventListener('click', () => { if (last) result(); else { S.i++; play(); } });
    keyHandler = e => { if (e.key === 'Enter' && document.activeElement !== next) { e.preventDefault(); next.click(); } };
    if (ok && el) {
      const r = el.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height / 2);
    }
    setTimeout(() => {
      next.focus({ preventScroll: true });
      fb.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    }, 60);
  }

  // ---------- 결과 ----------
  function result() {
    const total = S.list.length;
    const rate = S.correct / total;
    const stars = rate >= 0.9 ? 3 : rate >= 0.7 ? 2 : rate >= 0.5 ? 1 : 0;
    const sec = Math.round((Date.now() - S.start) / 1000);
    const time = sec >= 60 ? Math.floor(sec / 60) + '분 ' + (sec % 60) + '초' : sec + '초';
    let isBest = false;
    if (S.mode === 'normal') {
      const key = S.catId + '-' + S.lv;
      const p = prog(S.catId, S.lv);
      isBest = S.correct > p.best;
      store.progress[key] = { best: Math.max(p.best, S.correct), stars: Math.max(p.stars, stars), total };
    }
    if (S.mode !== 'retry') markPlayed(); else save();

    const mood = stars === 3 ? 'crown' : stars >= 1 ? 'joy' : 'sad';
    const msg = stars === 3 ? '완벽해! 퀴즈 왕이야!' : stars === 2 ? '정말 잘했어!' : stars === 1 ? '좋아, 조금만 더!' : '괜찮아, 다시 해 보자!';
    const lvIdx = S.mode === 'normal' ? LEVELS.findIndex(l => l.k === S.lv) : -1;
    const nextLv = lvIdx >= 0 && lvIdx < 2 ? LEVELS[lvIdx + 1] : null;
    const sub = S.mode === 'random' ? '랜덤 10문제' : S.mode === 'retry' ? '틀린 문제 다시 풀기' : esc(catById(S.catId).name) + ' · ' + levelName(S.lv);
    const wrongList = S.wrong.length
      ? '<div class="wrong-list"><h3>틀린 문제 ' + S.wrong.length + '개</h3><ol>' +
        S.wrong.map(q => '<li>' + (q.f ? '<span class="fl">' + flagEmoji(q.f) + '</span>' : '') + esc(q.q) + '<span class="ans">정답: ' + esc(q.a) + '</span></li>').join('') +
        '</ol></div>'
      : '';
    const btns = [];
    if (nextLv) btns.push('<button class="btn theme" id="nextLv">' + ICON.up + nextLv.name + ' 도전하기</button>');
    if (S.wrong.length) btns.push('<button class="btn' + (nextLv ? ' ghost' : ' theme') + '" id="retryW">' + ICON.retry + '틀린 문제 다시 풀기</button>');
    btns.push('<button class="btn ghost" id="again">' + ICON.retry + '처음부터 다시</button>');
    btns.push('<button class="btn ghost" id="toHome">' + ICON.home + '다른 퀴즈 하기</button>');

    setScreen(
      '<div class="result">' + mascot(120, mood) +
      '<h2>' + msg + '</h2><p style="margin:0;color:var(--muted)">' + sub + (S.mode === 'retry' ? ' (기록은 저장되지 않아)' : '') + '</p>' +
      '<div class="bigstars">' + starsHTML(stars) + '</div>' +
      '<div class="stats"><div class="stat"><b>' + S.correct + '/' + total + '</b><span>맞힌 문제</span></div>' +
      '<div class="stat"><b>' + Math.round(rate * 100) + '%</b><span>정답률</span></div>' +
      '<div class="stat"><b>' + time + '</b><span>걸린 시간</span></div></div>' +
      (isBest ? '<p class="jua" style="color:var(--tacc);font-size:19px;margin:-6px 0 16px">최고 기록 달성!</p>' : '') +
      wrongList + '<div class="actions">' + btns.join('') + '</div></div>',
      S.theme
    );
    if (stars === 3) setTimeout(() => confetti(innerWidth / 2, innerHeight * 0.3), 150);
    const on = (id, fn) => { const b = app.querySelector('#' + id); if (b) b.addEventListener('click', fn); };
    on('nextLv', () => startQuiz(S.catId, nextLv.k));
    on('retryW', retryWrong);
    on('again', () => {
      const mode = S.mode === 'retry' ? S.prevMode : S.mode;
      if (mode === 'random') startRandom(); else startQuiz(S.catId, S.lv);
    });
    on('toHome', home);
  }

  // ---------- 폭죽 ----------
  // 고정 캔버스 오버레이. 동작 줄이기 설정과 상관없이 항상 터짐 (사용자 요청).
  let fx = null;
  function stopConfetti() {
    if (!fx) return;
    cancelAnimationFrame(fx.raf);
    clearTimeout(fx.timers.pop);
    fx.timers.launch.forEach(clearTimeout);
    fx.canvas.remove();
    fx = null;
  }
  function confetti(x, y) {
    stopConfetti();
    const canvas = document.createElement('canvas');
    canvas.className = 'fx';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const W = innerWidth, H = innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const rnd = (a, b) => a + Math.random() * (b - a);
    const pick = () => FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)];
    const paper = [], sparks = [], rockets = [];
    for (let i = 0; i < 80; i++) {
      const ang = rnd(-Math.PI * 0.95, -Math.PI * 0.05), sp = rnd(5, 14);
      paper.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, w: rnd(6, 11), h: rnd(4, 8), rot: rnd(0, 6.28), vr: rnd(-0.3, 0.3), c: pick(), round: Math.random() < 0.3, life: 0, max: rnd(70, 110) });
    }
    const timers = { launch: [], pop: 0 };
    let launched = 0;
    [0, 220, 420].forEach((d, i) => {
      timers.launch.push(setTimeout(() => {
        const tx = W * (0.22 + 0.28 * i) + rnd(-30, 30);
        const ty = H * rnd(0.16, 0.32);
        rockets.push({ x: tx, y: H + 10, vy: -Math.sqrt(2 * 0.18 * (H + 10 - ty)), ty, c: pick() });
        launched++;
      }, d));
    });
    function burst(r) {
      const n = 60, c2 = pick();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rnd(-0.05, 0.05), sp = rnd(2.5, 6.5);
        sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: Math.random() < 0.5 ? r.c : c2, life: 0, max: rnd(50, 80) });
      }
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy; r.vy += 0.18;
        ctx.fillStyle = r.c;
        ctx.beginPath(); ctx.arc(r.x, r.y, 3.2, 0, 6.28); ctx.fill();
        ctx.globalAlpha = 0.45; ctx.fillRect(r.x - 1.2, r.y + 3, 2.4, 14); ctx.globalAlpha = 1;
        if (r.vy >= 0 || r.y <= r.ty) { burst(r); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.97; s.vy = s.vy * 0.97 + 0.06; s.x += s.vx; s.y += s.vy; s.life++;
        const a = 1 - s.life / s.max;
        if (a <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = a; ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, s.y, 2.6, 0, 6.28); ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (let i = paper.length - 1; i >= 0; i--) {
        const p = paper[i];
        p.vx *= 0.985; p.vy += 0.32; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
        const a = Math.min(1, (p.max - p.life) / 20);
        if (a <= 0 || p.y > H + 20) { paper.splice(i, 1); continue; }
        ctx.globalAlpha = a; ctx.fillStyle = p.c;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.28); ctx.fill(); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 1.5)) + 1);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (launched === 3 && !rockets.length && !sparks.length && !paper.length) { stopConfetti(); return; }
      fx.raf = requestAnimationFrame(tick);
    }
    fx = { canvas, raf: 0, timers };
    timers.pop = setTimeout(stopConfetti, 4500); // 안전장치
    fx.raf = requestAnimationFrame(tick);
  }

  // 시작
  home();
}
