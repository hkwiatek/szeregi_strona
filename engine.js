'use strict';
/* =========================================================
   SILNIK GRY — routing, postęp, renderowanie kroków
   ========================================================= */
const COURSE = [], GLOSS = [], VIZ = {};
const r = String.raw;
function World(w) { COURSE.push(w); }
function Gloss(term, def, ref) { GLOSS.push({ term, def, ref }); }
function Viz(id, title, desc, render) { VIZ[id] = { id, title, desc, render }; }
/* --- przebudowa krainy: nowe lekcje mogą zawierać {keep:'fragment tytułu/pytania'} = istniejący krok --- */
const KEEP = (q, type) => ({ keep: q, type });
const LN = (title, src, o) => Object.assign({ t: 'line', title, src }, o);
function Rebuild(wid, lessons) {
  const w = COURSE.find(x => x.id === wid);
  const byRef = new Map(), all = [];
  w.lessons.forEach(l => l.steps.forEach((st, i) => { byRef.set(`${wid}/${l.id}/${i}`, st); all.push(st); }));
  const find = (q, ty) => { const st = all.find(x => (!ty || x.t === ty) && ((x.title || '') + ' ' + (x.q || '')).includes(q)); if (!st) console.warn('KEEP nie znaleziono:', wid, q); return st; };
  lessons.forEach(l => { l.steps = l.steps.map(st => st && st.keep ? find(st.keep, st.type) : st).filter(Boolean); });
  const newLoc = new Map();
  lessons.forEach(l => l.steps.forEach((st, i) => newLoc.set(st, `${wid}/${l.id}/${i}`)));
  GLOSS.forEach(g => {
    if (!g.ref || !g.ref.startsWith(wid + '/')) return;
    const st = byRef.get(g.ref) || byRef.get(g.ref + '/0');
    g.ref = (st && newLoc.get(st)) || `${wid}/${lessons[0].id}/0`;
  });
  lessons.forEach(l => l.steps.forEach((st, i) => (st.gl || []).forEach(t => { const g = GLOSS.find(x => x.term === t); if (g) g.ref = `${wid}/${l.id}/${i}`; })));
  w.lessons = lessons;
}

/* --- pudełka do treści --- */
const box = (cls, icon, label) => (a, b) => {
  const title = b === undefined ? '' : a, html = b === undefined ? a : b;
  return `<div class="box ${cls}"><div class="bh">${icon} ${label}${title ? ': ' + title : ''}</div>${html}</div>`;
};
const DEF = box('def', '📘', 'Definicja');
const THM = box('thm', '📐', 'Twierdzenie');
const INT = box('int', '💡', 'Intuicja');
const NOTE = box('note', '📝', 'Uwaga');
const WARN = box('warn', '⚠️', 'Pułapka');
const EX = box('ex', '🔎', 'Przykład');
const KEY = box('key', '🔑', 'Do zapamiętania');
const READ = box('read', '📊', 'Jak czytać ten wykres i dlaczego tak wygląda');
const LECT = box('lect', '🎓', 'Z wykładu');
const HOW = box('how', '🛠️', 'Jak to sprawdzić w praktyce');
/* klikalne pojęcie: G('tekst', 'Nazwa w słowniku') — po kliknięciu pokazuje definicję */
const G = (label, term) => `<span class="term" data-g="${(term || label).replace(/"/g, '&quot;')}">${label}</span>`;
/* krok z uzasadnieniem w środku dowodu: rozpisanie równości linijka po linijce */
const STEPS = rows => `<div class="eqrows">${rows.map(([m, w]) => `<div class="eqrow"><div class="eqm">${m}</div><div class="eqw">${w || ''}</div></div>`).join('')}</div>`;

/* --- stan / zapis --- */
const KEY_LS = 'ts_game_v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY_LS)); } catch (e) { S = null; }
S = Object.assign({ xp: 0, seen: {}, quiz: {}, done: {}, proof: {}, last: null, best: 0 }, S || {});
function save() { try { localStorage.setItem(KEY_LS, JSON.stringify(S)); } catch (e) {} }

const RANKS = ['Nowicjusz', 'Obserwator danych', 'Tropiciel trendów', 'Pogromca sezonowości', 'Znawca ACF', 'Mistrz MA', 'Władca AR', 'Detektyw PACF', 'Arcymistrz ARMA'];
function levelInfo() {
  const xp = S.xp; let lvl = 0, need = 60, acc = 0;
  while (xp >= acc + need) { acc += need; lvl++; need = Math.round(need * 1.35); }
  return { lvl: lvl + 1, rank: RANKS[Math.min(lvl, RANKS.length - 1)], frac: (xp - acc) / need };
}
function updateHUD() {
  const L = levelInfo();
  document.getElementById('lvl').innerHTML = `Poz. <b>${L.lvl}</b> · ${L.rank} · <b>${S.xp}</b> XP`;
  document.getElementById('xpfill').style.width = (L.frac * 100).toFixed(1) + '%';
}
let toastT;
function toast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = msg; document.body.appendChild(t);
  clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2200);
}
function addXP(n, why) {
  const before = levelInfo().lvl;
  S.xp += n; save(); updateHUD();
  const after = levelInfo().lvl;
  toast(after > before ? `🎉 Awans! Poziom ${after}: <b>${levelInfo().rank}</b>` : `+${n} XP ${why || ''}`);
}

/* --- narzędzia DOM --- */
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    if (k === 'html') e.innerHTML = attrs[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
    else if (k === 'cls') e.className = attrs[k];
    else e.setAttribute(k, attrs[k]);
  }
  kids.flat().forEach(k => k != null && e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k));
  return e;
}
function texRaw(node) {
  if (window.renderMathInElement) {
    try {
      renderMathInElement(node, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false, trust: true, strict: false
      });
    } catch (e) { console.warn(e); }
  }
}
/* --- własności K1–K9: zamiast samego numeru wstawiamy od razu treść własności --- */
const KP = {
  1: ['kowariancja z samą sobą', r`\mathrm{Cov}(X,X)=\mathrm{Var}(X)`],
  2: ['symetria', r`\mathrm{Cov}(X,Y)=\mathrm{Cov}(Y,X)`],
  3: ['stałe nie wpływają na kowariancję', r`\mathrm{Cov}(X+c,\,Y+d)=\mathrm{Cov}(X,Y),\ \ \mathrm{Cov}(c,Y)=0`],
  4: ['wyciąganie liczb', r`\mathrm{Cov}(aX,\,bY)=ab\,\mathrm{Cov}(X,Y)`],
  5: ['addytywność', r`\mathrm{Cov}(X+Z,\,Y)=\mathrm{Cov}(X,Y)+\mathrm{Cov}(Z,Y)`],
  6: ['dwuliniowość', r`\mathrm{Cov}\big(\textstyle\sum_ia_iX_i,\ \sum_kb_kY_k\big)=\sum_i\sum_ka_ib_k\,\mathrm{Cov}(X_i,Y_k)`],
  7: ['wariancja sumy', r`\mathrm{Var}\big(\textstyle\sum_ia_iX_i\big)=\sum_i\sum_ka_ia_k\,\mathrm{Cov}(X_i,X_k)`],
  8: ['zmienne nieskorelowane', r`\mathrm{Var}\big(\textstyle\sum_ia_iX_i\big)=\sum_ia_i^2\,\mathrm{Var}(X_i)\ \text{ gdy }\mathrm{Cov}(X_i,X_k)=0\text{ dla }i\ne k`],
  9: ['skalowanie wariancji', r`\mathrm{Var}(aX+c)=a^2\,\mathrm{Var}(X)`]
};
const KSKIP = 'h1,h2,h3,h4,.crumb,aside,.ttoc,summary,button,[data-nok],.katex,script,style,textarea,input';
function expandK(node) {
  const tw = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null), hits = [];
  let n;
  while ((n = tw.nextNode())) if (/\bK[1-9]\b/.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest(KSKIP))) hits.push(n);
  hits.forEach(t => {
    const span = document.createElement('span');
    span.innerHTML = t.nodeValue.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\bK([1-9])\b/g, (m, d) =>
      `<span class="kref" data-nok title="Własność ${m} z Krainy 0"><b>${m}</b> <span class="kq">(${KP[d][0]}: $${KP[d][1]}$)</span></span>`);
    t.replaceWith(span); texRaw(span);
  });
}
function tex(node) {
  texRaw(node); expandK(node); bindTerms(node);
}
function texOld(node) {
  if (window.renderMathInElement) {
    try {
      renderMathInElement(node, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false, trust: true, strict: false
      });
    } catch (e) { console.warn(e); }
  }
  bindTerms(node);
}
function bindTerms(node) {
  node.querySelectorAll('.term:not([data-b])').forEach(t => {
    t.setAttribute('data-b', 1);
    t.addEventListener('click', e => { e.stopPropagation(); showTerm(t); });
  });
}
function showTerm(t) {
  document.querySelectorAll('.pop').forEach(p => p.remove());
  const name = t.dataset.g, g = GLOSS.find(x => x.term.toLowerCase() === name.toLowerCase());
  const p = h('div', { cls: 'pop' });
  p.appendChild(h('div', { cls: 'ph', html: '📖 ' + (g ? g.term : name) }));
  p.appendChild(h('div', { html: g ? g.def : 'Brak w słowniku.' }));
  if (g && g.ref) {
    const [wid, lid, st] = g.ref.split('/');
    p.appendChild(h('button', { cls: 'ghost', style: 'margin-top:8px;font-size:13px', onclick: () => { p.remove(); go(`#/lesson/${wid}/${lid}/${st || 0}`); } }, '→ Pełne wyjaśnienie w lekcji'));
  }
  document.body.appendChild(p);
  const b = t.getBoundingClientRect();
  p.style.left = Math.max(10, Math.min(window.innerWidth - 400, b.left + window.scrollX - 20)) + 'px';
  p.style.top = (b.bottom + window.scrollY + 8) + 'px';
  tex(p);
}
document.addEventListener('click', e => { if (!e.target.closest('.pop')) document.querySelectorAll('.pop').forEach(p => p.remove()); });
let CLEAN = [];
function cleanup() { CLEAN.forEach(f => { try { f(); } catch (e) {} }); CLEAN = []; }

/* --- routing --- */
function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
function route() {
  cleanup();
  const p = location.hash.replace(/^#\/?/, '').split('/');
  document.querySelectorAll('nav.tabs button').forEach(b => b.classList.toggle('on', b.dataset.r === (p[0] || 'map')));
  const app = document.getElementById('app'); app.innerHTML = '';
  if (p[0] === 'lesson') renderLesson(app, p[1], p[2], +p[3] || 0);
  else if (p[0] === 'glossary') renderGlossary(app, decodeURIComponent(p[1] || ''));
  else if (p[0] === 'lab') renderLab(app, p[1]);
  else if (p[0] === 'game') renderDetective(app);
  else if (p[0] === 'exam') renderExam(app);
  else if (p[0] === 'topics') renderTopics(app);
  else if (p[0] === 'topic') renderTopic(app, p[1]);
  else renderMap(app);
  window.scrollTo(0, 0);
}

function findLesson(wid, lid) {
  const w = COURSE.find(x => x.id === wid); if (!w) return {};
  const li = w.lessons.findIndex(x => x.id === lid);
  return { w, l: w.lessons[li], li, wi: COURSE.indexOf(w) };
}
function nextLessonOf(wid, lid) {
  const { wi, li } = findLesson(wid, lid);
  const w = COURSE[wi];
  if (li + 1 < w.lessons.length) return [w.id, w.lessons[li + 1].id];
  if (wi + 1 < COURSE.length) return [COURSE[wi + 1].id, COURSE[wi + 1].lessons[0].id];
  return null;
}
function firstUndone() {
  for (const w of COURSE) for (const l of w.lessons) if (!S.done[w.id + '/' + l.id]) return [w.id, l.id];
  return null;
}

/* --- MAPA --- */
function renderMap(app) {
  const total = COURSE.reduce((a, w) => a + w.lessons.length, 0);
  const done = Object.keys(S.done).filter(k => S.done[k]).length;
  const totalQ = COURSE.reduce((a, w) => a + w.lessons.reduce((b, l) => b + l.steps.filter(s => s.t === 'quiz' || s.t === 'num').length, 0), 0);
  const okQ = Object.values(S.quiz).filter(v => v === 'ok').length;
  const nxt = firstUndone();
  const cont = S.last ? S.last : (nxt ? `#/lesson/${nxt[0]}/${nxt[1]}/0` : null);
  const hero = h('div', { cls: 'hero' },
    h('div', null,
      h('h1', { html: 'Szeregi czasowe — <em>od zera do ARMA</em>' }),
      h('p', { html: 'Interaktywna gra-kurs zbudowana na Twoich 6 wykładach. Każde pojęcie wyjaśnione po ludzku, każdy dowód rozbity na kroki z odpowiedzią na <i>„dlaczego?”</i>, a do każdego tematu — wizualizacja, którą możesz kręcić suwakami. Zdobywaj XP za przejście kroków, pytań i dowodów.' }),
      h('div', { style: 'display:flex;gap:10px;flex-wrap:wrap' },
        h('button', { cls: 'big', onclick: () => go(cont || '#/lesson/w1/l1/0') }, S.last ? '▶ Kontynuuj' : '▶ Zacznij przygodę'),
        h('button', { cls: 'ghost', onclick: () => go('#/glossary') }, '📖 Słownik pojęć'),
        h('button', { cls: 'ghost', onclick: () => go('#/game') }, '🕵️ Detektyw modeli')
      )
    ),
    h('div', { cls: 'stats' },
      h('div', { cls: 'stat', html: `<b>${done}/${total}</b><small>lekcji ukończonych</small>` }),
      h('div', { cls: 'stat', html: `<b>${okQ}/${totalQ}</b><small>zadań rozwiązanych</small>` }),
      h('div', { cls: 'stat', html: `<b>${S.best || 0}</b><small>rekord detektywa</small>` })
    )
  );
  app.appendChild(hero);
  app.appendChild(h('h2', { cls: 'section-title' }, '🗺️ Mapa świata — Niezbędnik + 6 krain (= 6 wykładów)'));
  const grid = h('div', { cls: 'worlds' });
  COURSE.forEach((w, wi) => {
    const nd = w.lessons.filter(l => S.done[w.id + '/' + l.id]).length;
    const card = h('div', { cls: 'world' },
      h('div', { cls: 'wnum' }, String(w.num ?? wi)),
      h('h3', null, `${w.icon} ${w.title}`),
      h('div', { cls: 'sub' }, w.sub),
      h('div', { cls: 'prog', html: `<i style="width:${(100 * nd / w.lessons.length).toFixed(0)}%"></i>` })
    );
    const ls = h('div', { cls: 'lessons' });
    w.lessons.forEach((l, li) => {
      const key = w.id + '/' + l.id;
      const isNext = nxt && nxt[0] === w.id && nxt[1] === l.id;
      const b = h('button', { cls: 'lesson-btn' + (S.done[key] ? ' done' : '') + (isNext ? ' next' : ''), onclick: () => go(`#/lesson/${w.id}/${l.id}/0`) },
        h('span', { cls: 'dot' }, S.done[key] ? '✓' : String(li + 1)),
        h('span', { html: `${l.title}<small>${l.steps.length} kroków${isNext ? ' · ← polecana następna' : ''}</small>` })
      );
      ls.appendChild(b);
    });
    card.appendChild(ls); grid.appendChild(card);
  });
  app.appendChild(grid);
  app.appendChild(h('h2', { cls: 'section-title' }, '🎮 Tryby dodatkowe'));
  const ex = h('div', { cls: 'extra' });
  [['🎯 Zagadnienia i egzamin', 'Każde z 18 zagadnień egzaminacyjnych i każde pytanie z zeszłorocznej zerówki: wzorcowa odpowiedź + szczegółowe omówienie + fiszki.', '#/topics'],
   ['🕵️ Detektyw modeli', 'Widzisz szereg, ACF i PACF — zgadnij, czy to biały szum, AR, MA czy ARMA. Seria trafień = rekord.', '#/game'],
   ['🧪 Laboratorium', 'Wszystkie wizualizacje w jednym miejscu — eksperymentuj bez lekcji.', '#/lab'],
   ['📝 Egzamin próbny', '12 losowych pytań ze wszystkich lekcji. Sprawdź się przed kolokwium.', '#/exam'],
   ['📖 Słownik pojęć', 'Każde pojęcie z wykładów — wyszukiwarka + skok do lekcji, która je tłumaczy.', '#/glossary']
  ].forEach(([t, d, hs]) => ex.appendChild(h('div', { cls: 'xcard', onclick: () => go(hs) }, h('h4', null, t), h('p', null, d))));
  app.appendChild(ex);
  app.appendChild(h('p', { style: 'margin-top:30px;color:var(--mut);font-size:13px', html: 'Postęp zapisuje się w przeglądarce (localStorage). <a href="#" id="reset">Zresetuj postęp</a>' }));
  document.getElementById('reset').onclick = e => { e.preventDefault(); if (confirm('Na pewno wyzerować XP i postęp?')) { localStorage.removeItem(KEY_LS); location.hash = ''; location.reload(); } };
}

/* --- LEKCJA --- */
const TYPE_LABEL = { line: 'Z wykładu — linijka po linijce', text: 'Teoria', proof: 'Dowód', calc: 'Przykład krok po kroku', quiz: 'Sprawdzian', num: 'Zadanie rachunkowe', viz: 'Wizualizacja' };
const TYPE_ICON = { line: '🎓', text: '📖', proof: '🧠', calc: '🧮', quiz: '❓', num: '✏️', viz: '📈' };
function renderLesson(app, wid, lid, si) {
  const { w, l, wi, li } = findLesson(wid, lid);
  if (!l) { renderMap(app); return; }
  si = Math.max(0, Math.min(si, l.steps.length - 1));
  S.last = `#/lesson/${wid}/${lid}/${si}`; save();
  const step = l.steps[si];
  const sk = `${wid}/${lid}/${si}`;
  if (!S.seen[sk]) { S.seen[sk] = 1; save(); if (si > 0) addXP(2, ''); }

  const side = h('aside', { cls: 'side' }, h('h4', null, `${w.icon} Kraina ${w.num ?? wi} · Lekcja ${li + 1}`));
  const ol = h('ol');
  l.steps.forEach((s, i) => {
    const seen = S.seen[`${wid}/${lid}/${i}`];
    ol.appendChild(h('li', { cls: (i === si ? 'cur ' : '') + (seen ? 'seen' : ''), onclick: () => go(`#/lesson/${wid}/${lid}/${i}`) },
      h('span', { html: `${s.title || TYPE_LABEL[s.t]}<span class="ty">${TYPE_ICON[s.t]} ${TYPE_LABEL[s.t]}</span>` })));
  });
  side.appendChild(ol);

  const main = h('div');
  main.appendChild(h('div', { cls: 'crumb', html: `<a onclick="go('#/map')">Mapa</a> › ${w.title} › <b>${l.title}</b>` }));
  main.appendChild(h('div', { cls: 'stepbar', html: `<i style="width:${(100 * (si + 1) / l.steps.length).toFixed(1)}%"></i>` }));
  const card = h('div', { cls: 'card' });
  card.appendChild(h('div', { cls: 'kind' }, `${TYPE_ICON[step.t]} ${TYPE_LABEL[step.t]} · krok ${si + 1}/${l.steps.length}`));
  if (step.title) card.appendChild(h('h2', { html: step.title }));
  const body = h('div');
  card.appendChild(body);
  main.appendChild(card);

  const last = si === l.steps.length - 1;
  const nav = h('div', { cls: 'navrow' },
    h('button', { cls: 'ghost', onclick: () => si > 0 ? go(`#/lesson/${wid}/${lid}/${si - 1}`) : go('#/map') }, si > 0 ? '← Wstecz' : '← Mapa'),
    h('span', { cls: 'hint' }, 'Strzałki ← → też działają'),
    h('button', { cls: 'big', onclick: () => {
      if (!last) go(`#/lesson/${wid}/${lid}/${si + 1}`);
      else {
        const key = wid + '/' + lid;
        if (!S.done[key]) { S.done[key] = 1; save(); addXP(25, '— lekcja ukończona!'); }
        const n = nextLessonOf(wid, lid);
        go(n ? `#/lesson/${n[0]}/${n[1]}/0` : '#/map');
      }
    } }, last ? '✓ Zakończ lekcję →' : 'Dalej →')
  );
  main.appendChild(nav);
  app.appendChild(h('div', { cls: 'lesson' }, side, main));

  STEP[step.t](step, body, sk);
  tex(card); tex(side);
  const onKey = e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === 'ArrowRight') nav.lastChild.click();
    if (e.key === 'ArrowLeft') nav.firstChild.click();
  };
  document.addEventListener('keydown', onKey);
  CLEAN.push(() => document.removeEventListener('keydown', onKey));
}

const STEP = {
  text(s, b) { b.innerHTML = s.html; },
  viz(s, b) {
    if (s.html) b.appendChild(h('div', { html: s.html }));
    const v = h('div', { cls: 'viz' }); b.appendChild(v);
    if (VIZ[s.viz]) setTimeout(() => { VIZ[s.viz].render(v, s.opts || {}); tex(v); }, 0);
    else v.textContent = 'Brak wizualizacji: ' + s.viz;
    if (s.read) b.appendChild(h('div', { html: READ(s.read) }));
    if (s.after) b.appendChild(h('div', { html: s.after }));
  },
  proof(s, b, sk) { proofLike(s, b, sk, 'Dowód'); },
  calc(s, b, sk) { proofLike(s, b, sk, 'Rozwiązanie'); },
  quiz(s, b, sk) { quizStep(s, b, sk); },
  num(s, b, sk) { numStep(s, b, sk); },
  line(s, b, sk) {
    const sec = (icon, label, html, cls) => html ? `<div class="ln ${cls || ''}"><div class="lh">${icon} ${label}</div><div class="lb">${html}</div></div>` : '';
    let out = s.src ? `<div class="src">📄 ${s.src}</div>` : '';
    out += sec('🎓', 'Co mówi wykład', s.lec, 'lec');
    if (s.sym) out += sec('🔤', 'Symbol po symbolu', '<table class="t sym">' + s.sym.map(([a, d]) => `<tr><td>${a}</td><td>${d}</td></tr>`).join('') + '</table>', 'symb');
    out += sec('🗣️', 'Po ludzku', s.human, 'hum');
    out += sec('🎯', 'Po co to jest / skąd się bierze', s.why, 'why2');
    if (s.props) out += sec('📋', 'Własności i konsekwencje', '<ul>' + s.props.map(p => `<li>${p}</li>`).join('') + '</ul>', 'prp');
    out += sec('🔎', 'Przykład', s.ex, 'exm');
    out += sec('⚠️', 'Typowe błędy i pułapki', s.pit, 'pit');
    out += sec('➕', 'Dodatkowo', s.more, 'mor');
    b.innerHTML = out;
    if (s.check) {
      const c = h('div', { cls: 'ln chk' }); c.appendChild(h('div', { cls: 'lh' }, '✅ Sprawdź, czy rozumiesz'));
      const inner = h('div'); c.appendChild(inner); b.appendChild(c); quizStep(s.check, inner, sk + 'c');
    }
  }
};

function proofLike(s, b, sk, label) {
  if (s.statement) b.appendChild(h('div', { cls: 'statement', html: s.statement }));
  if (s.idea) b.appendChild(h('div', { cls: 'idea', html: '🧭 <b>Plan / idea:</b> ' + s.idea }));
  b.appendChild(h('div', { style: 'margin-top:12px;font-weight:700;color:var(--tx2)' }, label + ':'));
  const list = h('div'); b.appendChild(list);
  let k = 0;
  const ctl = h('div', { cls: 'proofctl' });
  const nextB = h('button', { cls: 'big', onclick: () => reveal() }, '▶ Pokaż następny krok');
  const allB = h('button', { cls: 'ghost', onclick: () => { while (k < s.steps.length) reveal(true); } }, 'Pokaż wszystko');
  ctl.append(nextB, allB); b.appendChild(ctl);
  const endBox = h('div');
  b.appendChild(endBox);
  function reveal(silent) {
    if (k >= s.steps.length) return;
    const [m, why] = s.steps[k];
    const st = h('div', { cls: 'pstep' }, h('div', { cls: 'n' }, String(k + 1)));
    const right = h('div', { cls: 'm', html: m });
    if (why) {
      const wd = h('div', { cls: 'why' });
      wd.appendChild(h('button', { onclick: () => wd.classList.toggle('open') }, '💡 Dlaczego? / skąd to się bierze?'));
      wd.appendChild(h('div', { cls: 'w', html: why }));
      right.appendChild(wd);
    }
    st.appendChild(right); list.appendChild(st); tex(st);
    k++;
    if (k >= s.steps.length) {
      ctl.style.display = 'none';
      endBox.innerHTML = `<div class="qed">∎ ${label === 'Dowód' ? 'Co kończy dowód.' : 'Gotowe.'}</div>` + (s.end ? `<div class="box key"><div class="bh">🔑 Wniosek</div>${s.end}</div>` : '');
      tex(endBox);
      if (!S.proof[sk]) { S.proof[sk] = 1; save(); addXP(10, '— przeszedłeś cały ' + (label === 'Dowód' ? 'dowód' : 'przykład')); }
    } else if (!silent) st.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  if (S.proof[sk]) { /* już przerobiony — pokaż pierwszy krok */ }
  reveal(true);
}

function quizStep(s, b, sk) {
  b.appendChild(h('div', { cls: 'q', html: s.q }));
  const opts = h('div', { cls: 'opts' }); b.appendChild(opts);
  const fb = h('div', { cls: 'fb' });
  let tries = 0;
  const order = s.o.map((_, i) => i);
  if (!s.fixed) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  order.forEach(i => {
    const bt = h('button', { cls: 'opt', html: s.o[i] });
    bt.onclick = () => {
      tries++;
      if (i === s.a) {
        bt.classList.add('ok'); opts.querySelectorAll('.opt').forEach(x => x.disabled = true);
        fb.className = 'fb show ok'; fb.innerHTML = '✅ <b>Dobrze!</b> ' + (s.why || ''); tex(fb);
        if (S.quiz[sk] !== 'ok') { S.quiz[sk] = 'ok'; save(); addXP(tries === 1 ? 15 : 5, tries === 1 ? '— za pierwszym razem!' : ''); }
      } else {
        bt.classList.add('bad'); bt.disabled = true;
        fb.className = 'fb show bad'; fb.innerHTML = '❌ Nie tym razem. ' + ((s.hints && s.hints[i]) || 'Spróbuj jeszcze raz — przeczytaj uważnie treść.'); tex(fb);
        if (!S.quiz[sk]) { S.quiz[sk] = 'bad'; save(); }
      }
    };
    opts.appendChild(bt);
  });
  b.appendChild(fb);
}
function numStep(s, b, sk) {
  b.appendChild(h('div', { cls: 'q', html: s.q }));
  const inp = h('input', { type: 'text', placeholder: 'Twoja odpowiedź (np. 0.25)' });
  const fb = h('div', { cls: 'fb' });
  let tries = 0;
  const check = () => {
    const v = parseFloat(inp.value.replace(',', '.'));
    if (isNaN(v)) return;
    tries++;
    const ok = Math.abs(v - s.a) <= (s.tol ?? 0.01);
    fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
    if (ok) {
      fb.innerHTML = '✅ <b>Zgadza się!</b> ' + (s.why || '');
      if (S.quiz[sk] !== 'ok') { S.quiz[sk] = 'ok'; save(); addXP(tries === 1 ? 20 : 8, ''); }
    } else {
      fb.innerHTML = `❌ Jeszcze nie. ${s.hint || ''} ` + (tries >= 2 ? `<details style="margin-top:6px"><summary>Pokaż rozwiązanie</summary>${s.why || ''}<br>Odpowiedź: <b>${s.a}</b></details>` : '');
      if (!S.quiz[sk]) { S.quiz[sk] = 'bad'; save(); }
    }
    tex(fb);
  };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  b.appendChild(h('div', { cls: 'numrow' }, inp, h('button', { cls: 'big', onclick: check }, 'Sprawdź')));
  b.appendChild(fb);
}

/* --- SŁOWNIK --- */
function renderGlossary(app, q0) {
  app.appendChild(h('h1', null, '📖 Słownik pojęć'));
  app.appendChild(h('p', { style: 'color:var(--tx2)' }, `${GLOSS.length} pojęć z wykładów. Wpisz frazę — przy każdym pojęciu jest przycisk do lekcji, która tłumaczy je krok po kroku.`));
  const inp = h('input', { cls: 'gsearch', placeholder: '🔍 Szukaj: np. stacjonarność, PACF, Bartlett, odwracalność…', value: q0 });
  app.appendChild(inp);
  const letters = h('div', { cls: 'letters' });
  const list = h('div', { cls: 'gl' });
  app.appendChild(letters); app.appendChild(list);
  const sorted = GLOSS.slice().sort((a, b) => a.term.localeCompare(b.term, 'pl'));
  const L = [...new Set(sorted.map(g => g.term[0].toUpperCase()))];
  L.forEach(c => letters.appendChild(h('button', { onclick: () => { inp.value = ''; draw(c); } }, c)));
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  function draw(letter) {
    list.innerHTML = '';
    const q = norm(inp.value.trim());
    sorted.filter(g => letter ? g.term[0].toUpperCase() === letter : (!q || norm(g.term + ' ' + g.def.replace(/<[^>]+>/g, '')).includes(q))).forEach(g => {
      const it = h('div', { cls: 'gi' }, h('h4', { html: g.term }), h('div', { cls: 'd', html: g.def }));
      if (g.ref) {
        const [wid, lid, st] = g.ref.split('/');
        const { w, l } = findLesson(wid, lid);
        if (l) it.appendChild(h('button', { cls: 'ghost', onclick: () => go(`#/lesson/${wid}/${lid}/${st || 0}`) }, `→ ${w.icon} ${l.title}`));
      }
      list.appendChild(it);
    });
    if (!list.children.length) list.appendChild(h('p', { style: 'color:var(--mut)' }, 'Nic nie znaleziono. Spróbuj innej frazy.'));
    tex(list);
  }
  inp.addEventListener('input', () => draw());
  draw(); inp.focus();
}

/* --- LABORATORIUM --- */
function renderLab(app, id) {
  if (id && VIZ[id]) {
    app.appendChild(h('div', { cls: 'crumb', html: `<a onclick="go('#/lab')">Laboratorium</a> › <b>${VIZ[id].title}</b>` }));
    app.appendChild(h('h1', { html: VIZ[id].title }));
    app.appendChild(h('p', { style: 'color:var(--tx2)', html: VIZ[id].desc }));
    const v = h('div', { cls: 'viz' }); app.appendChild(v);
    setTimeout(() => { VIZ[id].render(v, {}); tex(app); }, 0);
    return;
  }
  app.appendChild(h('h1', null, '🧪 Laboratorium wizualizacji'));
  app.appendChild(h('p', { style: 'color:var(--tx2)' }, 'Każda wizualizacja z kursu — do swobodnej zabawy.'));
  const g = h('div', { cls: 'extra' });
  Object.values(VIZ).forEach(v => g.appendChild(h('div', { cls: 'xcard', onclick: () => go('#/lab/' + v.id) }, h('h4', { html: v.title }), h('p', { html: v.desc }))));
  app.appendChild(g); tex(g);
}

/* --- EGZAMIN --- */
function renderExam(app) {
  const pool = [];
  COURSE.forEach(w => w.lessons.forEach(l => l.steps.forEach((s, i) => { if (s.t === 'quiz' || s.t === 'num') pool.push({ s, w, l, i }); if (s.t === 'line' && s.check) pool.push({ s: Object.assign({ t: 'quiz' }, s.check), w, l, i }); })));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pick = pool.slice(0, 12);
  app.appendChild(h('h1', null, '📝 Egzamin próbny'));
  app.appendChild(h('p', { style: 'color:var(--tx2)' }, `12 losowych zadań z ${pool.length} dostępnych. Odśwież stronę (lub kliknij „Nowy zestaw”), aby wylosować inne.`));
  app.appendChild(h('button', { cls: 'ghost', onclick: () => route() }, '🎲 Nowy zestaw'));
  pick.forEach((p, k) => {
    const c = h('div', { cls: 'card', style: 'margin-top:16px;min-height:0' });
    c.appendChild(h('div', { cls: 'kind', html: `Pytanie ${k + 1} · z lekcji: ${p.w.icon} ${p.l.title}` }));
    const b = h('div'); c.appendChild(b);
    STEP[p.s.t](p.s, b, `${p.w.id}/${p.l.id}/${p.i}`);
    c.appendChild(h('button', { cls: 'ghost', style: 'margin-top:10px', onclick: () => go(`#/lesson/${p.w.id}/${p.l.id}/0`) }, '↗ Powtórz tę lekcję'));
    app.appendChild(c);
  });
  tex(app);
}

/* --- ZAGADNIENIA I EGZAMIN Z ZESZŁEGO ROKU --- */
const TOPICS = [];
function Topic(t) { TOPICS.push(t); }
/* sekcja omówienia: P('Tytuł', html, {viz, read}) */
const P = (h, html, o) => Object.assign({ h, html }, o || {});
/* odpowiedź wzorcowa: linijki [tekst do napisania, komentarz dlaczego] */
const ANS = rows => `<div class="ansrows">${rows.map(([a, c]) => `<div class="ansrow"><div class="ansa">${a}</div>${c ? `<div class="ansc">${c}</div>` : ''}</div>`).join('')}</div>`;
const TGROUPS = [
  ['exam', '📄 Zerówka z zeszłego roku — pytanie po pytaniu', 'Dokładnie te pytania padły na zerówce. Przy każdym: co egzaminator chce zobaczyć, gotowa odpowiedź do napisania i pełne omówienie każdego jej zdania.'],
  ['zag', '📋 Oficjalna lista zagadnień egzaminacyjnych', 'Wszystkie 18 punktów z listy zagadnień. Każdy rozłożony na części: definicje, wzory, dowody krok po kroku, przykłady liczbowe, pułapki.']
];
function topicDone(id) { return !!(S.topics && S.topics[id]); }
function renderTopics(app) {
  S.topics = S.topics || {};
  const done = TOPICS.filter(t => topicDone(t.id)).length;
  app.appendChild(h('h1', null, '🎯 Zagadnienia i egzamin'));
  app.appendChild(h('p', { style: 'color:var(--tx2)', html: `Tu przygotowujesz się <b>dokładnie pod egzamin</b>. Każda karta to jedno pytanie: najpierw <b>co trzeba umieć</b>, potem <b>wzorcowa odpowiedź</b> (tak napisz na kartce — każde zdanie z komentarzem, po co tam jest), a pod nią <b>szczegółowe omówienie</b>: skąd się to bierze, dlaczego tak, dowody linijka po linijce, przykłady liczbowe, pułapki i fiszki.` }));
  app.appendChild(h('div', { cls: 'tprog' }, h('div', { cls: 'xpbar', style: 'width:100%;height:10px' }, h('i', { style: `width:${(100 * done / Math.max(1, TOPICS.length)).toFixed(1)}%` })),
    h('small', null, `Opanowane: ${done} / ${TOPICS.length}`)));
  TGROUPS.forEach(([g, title, desc]) => {
    app.appendChild(h('h2', { style: 'margin-top:30px' }, title));
    app.appendChild(h('p', { style: 'color:var(--tx2);margin-top:-6px' }, desc));
    const grid = h('div', { cls: 'tgrid' });
    TOPICS.filter(t => t.group === g).forEach(t => grid.appendChild(h('div', { cls: 'tcard' + (topicDone(t.id) ? ' done' : ''), onclick: () => go('#/topic/' + t.id) },
      h('div', { cls: 'tno' }, String(t.no)), h('div', null, h('h4', { html: t.title }), h('p', { html: t.short || '' })))));
    app.appendChild(grid);
  });
  tex(app);
}
function renderTopic(app, id) {
  S.topics = S.topics || {};
  const i = TOPICS.findIndex(t => t.id === id), t = TOPICS[i];
  if (!t) { renderTopics(app); return; }
  const grp = TGROUPS.find(g => g[0] === t.group);
  app.appendChild(h('div', { cls: 'crumb', html: `<a onclick="go('#/topics')">Zagadnienia i egzamin</a> › ${t.group === 'exam' ? 'Zerówka' : 'Lista zagadnień'} › <b>${t.group === 'exam' ? 'Pytanie' : 'Zagadnienie'} ${t.no}</b>` }));
  app.appendChild(h('h1', { html: `${t.group === 'exam' ? 'Pytanie' : 'Zagadnienie'} ${t.no}. ${t.title}` }));
  const body = h('div', { cls: 'topic' });
  body.appendChild(h('div', { cls: 'box ask', html: `<div class="bh">📜 ${t.group === 'exam' ? 'Treść pytania (zerówka)' : 'Treść zagadnienia z listy'}</div>${t.ask}` }));
  if (t.note) body.appendChild(h('div', { cls: 'box note', html: `<div class="bh">📝 Uwaga</div>${t.note}` }));
  if (t.need) body.appendChild(h('div', { cls: 'box need', html: `<div class="bh">🎯 Co dokładnie musisz umieć (checklista)</div><ul class="chk">${t.need.map(x => `<li>${x}</li>`).join('')}</ul>` }));
  if (t.answer) body.appendChild(h('div', { cls: 'box ans', html: `<div class="bh">✍️ Wzorcowa odpowiedź — tak to napisz na egzaminie</div>${t.answer}` }));
  if (t.parts && t.parts.length) {
    body.appendChild(h('h2', { style: 'margin-top:28px' }, '🔬 Omówienie krok po kroku'));
    const toc = h('div', { cls: 'ttoc' });
    t.parts.forEach((p, k) => toc.appendChild(h('a', { onclick: () => document.getElementById('tp' + k).scrollIntoView({ behavior: 'smooth', block: 'start' }), html: `${k + 1}. ${p.h}` })));
    body.appendChild(toc);
    t.parts.forEach((p, k) => {
      const d = h('details', { cls: 'tp', id: 'tp' + k, open: '' }, h('summary', { html: `<span class="tpn">${k + 1}</span> ${p.h}` }));
      const inner = h('div', { cls: 'tpb', html: p.html || '' });
      d.appendChild(inner);
      if (p.viz && VIZ[p.viz]) {
        const v = h('div', { cls: 'viz' });
        inner.appendChild(h('div', { cls: 'vizt', html: '🧪 Interaktywnie: ' + VIZ[p.viz].title }));
        inner.appendChild(v);
        setTimeout(() => { VIZ[p.viz].render(v, p.opts || {}); tex(v); }, 0);
        if (p.read) inner.appendChild(h('div', { html: READ(p.read) }));
      }
      body.appendChild(d);
    });
  }
  if (t.pit) body.appendChild(h('div', { html: WARN('Najczęstsze błędy na egzaminie', t.pit) }));
  if (t.cards && t.cards.length) {
    body.appendChild(h('h2', { style: 'margin-top:28px' }, '🃏 Fiszki — sprawdź się (kliknij kartę, by odsłonić odpowiedź)'));
    const fc = h('div', { cls: 'fcards' });
    t.cards.forEach(([q, a]) => { const c = h('div', { cls: 'fcard', onclick: () => c.classList.toggle('open') }, h('div', { cls: 'fq', html: q }), h('div', { cls: 'fa', html: a })); fc.appendChild(c); });
    body.appendChild(fc);
  }
  if (t.links && t.links.length) {
    const L = h('div', { cls: 'tlinks' }, h('b', null, '🎮 Gdzie to jest w grze: '));
    t.links.forEach(([ref, label]) => { const [w, l, st] = ref.split('/'); L.appendChild(h('button', { cls: 'ghost', onclick: () => go(`#/lesson/${w}/${l}/${st || 0}`), html: label })); });
    body.appendChild(L);
  }
  app.appendChild(body);
  const mark = h('button', { cls: topicDone(t.id) ? 'ghost' : 'big', onclick: () => {
    if (!topicDone(t.id)) { S.topics[t.id] = 1; save(); addXP(25, 'za opanowanie zagadnienia'); } else { delete S.topics[t.id]; save(); }
    route();
  } }, topicDone(t.id) ? '↺ Oznacz jako nieopanowane' : '✅ Umiem to — oznacz jako opanowane (+25 XP)');
  const lab = x => (x.group === 'exam' ? 'Pyt. ' : 'Zag. ') + x.no;
  app.appendChild(h('div', { cls: 'navrow' },
    h('button', { cls: 'ghost', onclick: () => go(i > 0 ? '#/topic/' + TOPICS[i - 1].id : '#/topics') }, i > 0 ? '← ' + lab(TOPICS[i - 1]) : '← Lista'),
    mark,
    h('button', { cls: 'ghost', onclick: () => go(i + 1 < TOPICS.length ? '#/topic/' + TOPICS[i + 1].id : '#/topics') }, i + 1 < TOPICS.length ? lab(TOPICS[i + 1]) + ' →' : 'Lista →')));
  tex(app);
}

/* --- START --- */
const App = {
  start() {
    updateHUD();
    window.addEventListener('hashchange', route);
    route();
  }
};
