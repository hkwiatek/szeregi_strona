'use strict';
/* =========================================================
   WIZUALIZACJE: wykład 1–2 (podstawy, stacjonarność, dekompozycja, trend)
   ========================================================= */

Viz('realizations', 'Proces stochastyczny vs realizacja', 'Jeden proces → wiele możliwych przebiegów. Dla ustalonego $t_0$ wartość $X_{t_0}$ jest zmienną losową.', (root, o) => {
  const Cc = ctrl(root); let kind = o.kind || 'ar1', seed = newSeed(), t0 = 60;
  sel(Cc, 'Proces', [['wn', 'Biały szum (iid N(0,1))'], ['ar1', 'AR(1), φ = 0.8'], ['rw', 'Błądzenie losowe']], kind, v => { kind = v; upd(); });
  slider(Cc, 'Chwila t₀', 2, 99, 1, t0, v => { t0 = v; upd(); });
  btn(Cc, '🎲 Nowe losowanie', () => { seed = newSeed(); upd(); });
  const G = grid(root, '3fr 1.2fr'); const c1 = cv(G, 270), c2 = cv(G, 270); const I = info(root);
  function gen(R) { const n = 100; if (kind === 'wn') return noise(n, 1, R); if (kind === 'ar1') return simARMA([0.8], [], n, 1, R); return [0, ...cumsum(noise(n - 1, 1, R))]; }
  function upd() {
    const R = RNG(seed), P = range(400, () => gen(R));
    const ser = P.slice(1, 30).map(y => ({ y, color: C.gray, w: 1, alpha: 0.28 }));
    ser.push({ y: P[0], color: C.amber, w: 2.2, label: 'jedna realizacja x_t' });
    plot(c1, { title: '30 realizacji tego samego procesu', series: ser, vl: [{ x: t0, color: C.teal, w: 2 }], xlabel: 't' });
    const vals = P.map(p => p[t0]); const lo = Math.min(...vals), hi = Math.max(...vals), B = 18, bw = (hi - lo) / B || 1;
    const cnt = new Array(B).fill(0); vals.forEach(v => cnt[Math.min(B - 1, Math.floor((v - lo) / bw))]++);
    plot(c2, { title: `Histogram X_${t0} (400 realizacji)`, series: [{ type: 'bar', x: range(B, i => lo + (i + .5) * bw), y: cnt, bw, color: C.teal }] });
    I.set(`Przy ustalonym $t_0=${t0}$ zebraliśmy wartość z każdej z 400 realizacji: średnia $\\approx ${mean(vals).toFixed(2)}$, wariancja $\\approx ${vari(vals).toFixed(2)}$` +
      (kind === 'rw' ? ` (teoria: $\\mathrm{Var}(X_t)=t\\sigma^2=${t0}$ — rośnie z czasem!)` : kind === 'ar1' ? ` (teoria: $\\sigma^2/(1-\\phi^2)=2.78$ — nie zależy od $t$)` : ` (teoria: 1)`) +
      `. <b>Żółta linia</b> to to, co widzimy w praktyce — <i>jedną</i> realizację $\\{x_t\\}$. Proces $\\{X_t\\}$ to cały „wachlarz” możliwości.`);
  }
  upd();
});

Viz('decomp', 'Dekompozycja: trend + sezonowość + szum', 'Zbuduj szereg ze składowych. Porównaj model addytywny i multiplikatywny.', (root, o) => {
  const Cc = ctrl(root); let b = 0.25, A = 6, d = 12, sg = 1.5, mode = o.mode || 'add', seed = newSeed();
  toggleGroup(Cc, 'Model', [['add', 'addytywny'], ['mult', 'multiplikatywny']], mode, v => { mode = v; upd(); });
  slider(Cc, 'Nachylenie trendu', 0, 1, 0.01, b, v => { b = v; upd(); });
  slider(Cc, 'Amplituda sezonu', 0, 12, 0.5, A, v => { A = v; upd(); });
  slider(Cc, 'Okres d', 4, 24, 1, d, v => { d = v; upd(); });
  slider(Cc, 'Szum σ', 0, 5, 0.1, sg, v => { sg = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c0 = cv(root, 240); const G = grid(root, '1fr 1fr 1fr'); const c1 = cv(G, 150), c2 = cv(G, 150), c3 = cv(G, 150); const I = info(root);
  function upd() {
    const n = 144, R = RNG(seed), z = noise(n, 1, R);
    const pat = range(n, t => Math.sin(2 * Math.PI * t / d) + 0.4 * Math.cos(4 * Math.PI * t / d));
    let m, s, u, x;
    if (mode === 'add') { m = range(n, t => 20 + b * t); s = pat.map(p => A * p / 1.2); u = z.map(v => sg * v); x = range(n, t => m[t] + s[t] + u[t]); }
    else { m = range(n, t => 10 + b * t); s = pat.map(p => 1 + A / 30 * p); u = z.map(v => Math.exp(sg / 25 * v)); x = range(n, t => m[t] * s[t] * u[t]); }
    plot(c0, { title: mode === 'add' ? 'X_t = m_t + s_t + U_t' : 'X_t = m_t · s_t · U_t', series: [{ y: x, color: C.amber, w: 1.8, label: 'X_t' }, { y: m, color: C.teal, dash: [5, 4], label: 'trend m_t' }] });
    plot(c1, { title: 'Trend m_t', series: [{ y: m, color: C.teal }] });
    plot(c2, { title: 'Sezonowość s_t' + (mode === 'add' ? ' (wokół 0)' : ' (wokół 1)'), series: [{ y: s, color: C.vio }], hl: [{ y: mode === 'add' ? 0 : 1 }] });
    plot(c3, { title: 'Szum U_t' + (mode === 'add' ? ' (E=0)' : ' (E≈1)'), series: [{ y: u, color: C.gray, w: 1 }] });
    const sumS = s.slice(0, d).reduce((a, v) => a + v, 0);
    I.set(mode === 'add'
      ? `Model <b>addytywny</b>: wahania sezonowe mają <b>stałą amplitudę</b>, niezależnie od poziomu trendu. Warunek normalizacji: $\\sum_{j=1}^{d}s_j = ${sumS.toFixed(2)}\\approx 0$.`
      : `Model <b>multiplikatywny</b>: wahania <b>rosną razem z trendem</b> (zwiększ nachylenie i zobacz „lejek”). Normalizacja: $\\tfrac1d\\sum s_j = ${(sumS / d).toFixed(2)}\\approx 1$. Logarytm zamienia ten model w addytywny: $\\ln X_t=\\ln m_t+\\ln s_t+\\ln U_t$.`);
  }
  upd();
});

Viz('basicModels', 'Galeria modeli: szum, błądzenie, dryf, trend', 'Cztery najprostsze modele z wykładu 1 obok siebie.', (root) => {
  const Cc = ctrl(root); let dl = 0.3, be = 0.15, seed = newSeed();
  slider(Cc, 'Dryf δ', -1, 1, 0.05, dl, v => { dl = v; upd(); });
  slider(Cc, 'Nachylenie β', -0.5, 0.5, 0.01, be, v => { be = v; upd(); });
  btn(Cc, '🎲 Nowe losowanie', () => { seed = newSeed(); upd(); });
  const G = grid(root, '1fr 1fr'); const cs = range(4, () => cv(G, 190));
  function upd() {
    const n = 150, R = RNG(seed), U = noise(n, 1, R);
    plot(cs[0], { title: 'iid szum: X_t = U_t', series: [{ y: U, color: C.gray, w: 1.2 }], hl: [{ y: 0, color: C.teal }] });
    plot(cs[1], { title: 'Błądzenie losowe: X_t = U_1+…+U_t', series: [{ y: [0, ...cumsum(U.slice(1))], color: C.amber }], zero: true });
    const rd = [dl]; for (let t = 1; t < n; t++) rd.push(dl + rd[t - 1] + U[t]);
    plot(cs[2], { title: `Błądzenie z dryfem: X_t = δ + X_{t−1} + U_t  (δ=${dl})`, series: [{ y: rd, color: C.pink }, { y: range(n, t => dl * (t + 1)), color: C.teal, dash: [5, 4], label: 'E[X_t]=δ(t+1)' }] });
    plot(cs[3], { title: `Trend liniowy: X_t = α + βt + U_t  (β=${be})`, series: [{ y: range(n, t => 2 + be * t + U[t]), color: C.blue }, { y: range(n, t => 2 + be * t), color: C.teal, dash: [5, 4], label: 'α+βt' }] });
  }
  upd();
});

Viz('stationarity', 'Test „na oko”: średnia i wariancja w oknie', 'Ruchoma średnia ± 2 ruchome odchylenia. Stacjonarny = pas „stoi w miejscu” i ma stałą szerokość.', (root, o) => {
  const Cc = ctrl(root); let kind = o.kind || 'wn', win = 30, seed = newSeed();
  sel(Cc, 'Proces', [['wn', 'Biały szum'], ['ar1', 'AR(1) φ=0.7'], ['rw', 'Błądzenie losowe'], ['trend', 'Trend liniowy + szum'], ['het', 'Rosnąca wariancja'], ['seas', 'Sezonowość']], kind, v => { kind = v; upd(); });
  slider(Cc, 'Okno', 10, 80, 2, win, v => { win = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c1 = cv(root, 260); const I = info(root);
  const verdict = { wn: ['ok', 'Stacjonarny: $E=0$, $\\gamma(h)=\\sigma^2\\mathbb 1_{h=0}$.'], ar1: ['ok', 'Stacjonarny (|φ|<1): stała średnia i wariancja, ale sąsiednie wartości są skorelowane.'], rw: ['bad', 'Niestacjonarny: $\\mathrm{Var}(X_t)=t\\sigma^2$ rośnie; średnia w oknie „wędruje”.'], trend: ['bad', 'Niestacjonarny: $E[X_t]=\\alpha+\\beta t$ zależy od $t$.'], het: ['bad', 'Niestacjonarny: średnia stała, ale wariancja rośnie (warunek 3 dla h=0 łamany).'], seas: ['bad', 'Niestacjonarny: $E[X_t]=s_t$ zmienia się okresowo.'] };
  function upd() {
    const n = 300, R = RNG(seed), U = noise(n, 1, R); let x;
    if (kind === 'wn') x = U; else if (kind === 'ar1') x = simARMA([0.7], [], n, 1, R);
    else if (kind === 'rw') x = cumsum(U); else if (kind === 'trend') x = range(n, t => 0.03 * t + U[t]);
    else if (kind === 'het') x = range(n, t => (0.3 + t / 80) * U[t]); else x = range(n, t => 3 * Math.sin(2 * Math.PI * t / 50) + U[t]);
    const m = [], lo = [], hi = [];
    for (let t = 0; t < n; t++) { if (t < win - 1) { m.push(NaN); lo.push(NaN); hi.push(NaN); continue; } const w = x.slice(t - win + 1, t + 1), mm = mean(w), sd = Math.sqrt(vari(w)); m.push(mm); lo.push(mm - 2 * sd); hi.push(mm + 2 * sd); }
    plot(c1, { series: [{ y: x, color: C.gray, w: 1 }, { y: null, lo, hi, color: C.teal, alpha: 0.18 }, { y: m, color: C.amber, w: 2.2, label: 'średnia w oknie' }, { y: lo, color: C.teal, w: 1, label: '±2·sd w oknie' }, { y: hi, color: C.teal, w: 1 }], xlabel: 't' });
    const [k, txt] = verdict[kind]; I.set(`<span class="tag ${k}">${k === 'ok' ? 'STACJONARNY' : 'NIESTACJONARNY'}</span> ${txt}`);
  }
  upd();
});

Viz('rwFan', 'Błądzenie losowe: wariancja rośnie jak t', 'Setki ścieżek, teoretyczna obwiednia $\\delta t\\pm1.96\\sigma\\sqrt t$ oraz efekt różnicowania.', (root) => {
  const Cc = ctrl(root); let dl = 0, sg = 1, diff = false, seed = newSeed();
  slider(Cc, 'Dryf δ', -0.5, 0.5, 0.05, dl, v => { dl = v; upd(); });
  slider(Cc, 'σ', 0.2, 2, 0.1, sg, v => { sg = v; upd(); });
  chk(Cc, ' pokaż ∇X_t = X_t − X_{t−1}', diff, v => { diff = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const G = grid(root, '1.4fr 1fr'); const c1 = cv(G, 280), c2 = cv(G, 280); const I = info(root);
  function upd() {
    const n = 120, R = RNG(seed), K = 500, P = [];
    for (let k = 0; k < K; k++) { const x = [0]; for (let t = 1; t < n; t++) x.push(dl + x[t - 1] + sg * R.g()); P.push(diff ? range(n, t => t ? x[t] - x[t - 1] : NaN) : x); }
    const ser = P.slice(0, 60).map(y => ({ y, color: C.gray, w: 1, alpha: 0.22 }));
    if (!diff) {
      ser.push({ y: range(n, t => dl * t), color: C.amber, w: 2, label: 'E[X_t] = δt' });
      ser.push({ y: range(n, t => dl * t + 1.96 * sg * Math.sqrt(t)), color: C.teal, w: 2, label: '±1.96σ√t' });
      ser.push({ y: range(n, t => dl * t - 1.96 * sg * Math.sqrt(t)), color: C.teal, w: 2 });
    } else { ser.push({ y: range(n, () => dl), color: C.amber, w: 2, label: 'E[∇X_t] = δ' }); }
    plot(c1, { title: diff ? '60 ścieżek ∇X_t (po różnicowaniu)' : '60 ścieżek błądzenia losowego', series: ser, xlabel: 't' });
    const v = range(n, t => t ? vari(P.map(p => p[t])) : NaN);
    plot(c2, { title: 'Wariancja w chwili t (z 500 ścieżek)', series: [{ y: v, color: C.amber, label: 'empiryczna' }, { y: range(n, t => t ? (diff ? sg * sg : t * sg * sg) : NaN), color: C.teal, dash: [5, 4], label: diff ? 'σ²' : 'tσ²' }], zero: true, xlabel: 't' });
    I.set(diff ? `Po różnicowaniu $\\nabla X_t=\\delta+U_t$: średnia $\\delta$ i wariancja $\\sigma^2$ są <b>stałe</b> → proces stacjonarny (Tw. 3.3).`
      : `Teoria: $E[X_t]=\\delta t$, $\\mathrm{Var}(X_t)=t\\sigma^2$. Oba zależą od $t$ → <b>brak stacjonarności</b>. Zaznacz „pokaż ∇X_t”, żeby zobaczyć, jak różnicowanie to naprawia.`);
  }
  upd();
});

function wineLike(R, n = 144) { // szereg multiplikatywny podobny do sprzedaży wina
  return range(n, t => (60 + 1.2 * t) * (1 + 0.35 * Math.sin(2 * Math.PI * (t - 3) / 12) + 0.12 * Math.cos(4 * Math.PI * t / 12)) * Math.exp(0.06 * R.g()));
}
Viz('boxcox', 'Transformacja Boxa–Coxa', 'Dobierz $\\lambda$ tak, by wahania sezonowe miały stałą amplitudę.', (root) => {
  const Cc = ctrl(root); let lam = 1, seed = newSeed();
  slider(Cc, 'λ', -1, 1.5, 0.05, lam, v => { lam = v; upd(); }, v => v.toFixed(2));
  btn(Cc, 'λ = 0 (log)', () => { lam = 0; sl.set(0); upd(); });
  const sl = Cc.querySelector('input');
  const G = grid(root, '1fr 1.4fr'); const c1 = cv(G, 240), c2 = cv(G, 240); const I = info(root);
  function upd() {
    const R = RNG(seed), x = wineLike(R);
    const f = v => Math.abs(lam) < 1e-9 ? Math.log(v) : (Math.pow(v, lam) - 1) / lam;
    const y = x.map(f);
    const amp = a => { const d = range(a.length - 12, t => a[t + 12] - a[t]); return Math.sqrt(vari(range(a.length, t => t >= 6 && t < a.length - 6 ? a[t] - mean(a.slice(t - 6, t + 6)) : NaN).filter(isFinite))); };
    const sd = seg => { const z = seg.map((v, i) => i >= 6 && i < seg.length - 6 ? v - mean(seg.slice(i - 6, i + 7)) : NaN).filter(isFinite); return Math.sqrt(vari(z)); };
    const ratio = sd(y.slice(96)) / sd(y.slice(0, 48));
    plot(c1, { title: 'Oryginał X_t (lejek)', series: [{ y: x, color: C.gray }] });
    plot(c2, { title: `f_λ(X_t), λ = ${lam.toFixed(2)}`, series: [{ y, color: C.amber }] });
    const tag = Math.abs(ratio - 1) < 0.15 ? 'ok' : Math.abs(ratio - 1) < 0.4 ? 'mid' : 'bad';
    I.set(`Stosunek rozrzutu sezonowego (ostatnie 4 lata / pierwsze 4 lata): <span class="tag ${tag}">${ratio.toFixed(2)}</span> — idealnie ≈ 1. ` +
      `$f_\\lambda(x)=\\frac{x^\\lambda-1}{\\lambda}$ dla $\\lambda\\neq0$, $f_0(x)=\\ln x$. Dla danych multiplikatywnych zwykle wygrywa $\\lambda\\approx0$ (logarytm).`);
  }
  upd();
});

Viz('olsTrend', 'Trend wielomianowy metodą najmniejszych kwadratów', 'Zmieniaj stopień wielomianu $k$ i patrz na reszty $\\hat U_t = X_t-\\hat m_t$.', (root) => {
  const Cc = ctrl(root); let ds = 'huron', k = 1, seed = 7;
  sel(Cc, 'Dane', [['huron', 'Jezioro Huron (symulacja)'], ['quad', 'Trend kwadratowy'], ['wave', 'Trend „falisty”']], ds, v => { ds = v; upd(); });
  const ks = slider(Cc, 'Stopień k', 0, 7, 1, k, v => { k = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c1 = cv(root, 240), c2 = cv(root, 150); const I = info(root);
  function upd() {
    const R = RNG(seed); let n, x;
    if (ds === 'huron') { n = 98; const e = simARMA([0.8], [], n, 0.45, R); x = range(n, i => 580.05 - 0.0202 * (i + 1) + e[i]); }
    else if (ds === 'quad') { n = 100; x = range(n, i => 5 + 0.3 * i - 0.004 * i * i + 1.2 * R.g()); }
    else { n = 120; x = range(n, i => 10 + 0.05 * i + 3 * Math.sin(i / 14) + 0.8 * R.g()); }
    const t = range(n, i => i + 1), tb = (n + 1) / 2, u = t.map(v => (v - tb) / (n / 2));
    const T = u.map(v => range(k + 1, j => v ** j));
    const A = range(k + 1, a => range(k + 1, b => T.reduce((s, row) => s + row[a] * row[b], 0)));
    const bvec = range(k + 1, a => T.reduce((s, row, i) => s + row[a] * x[i], 0));
    const be = solve(A, bvec); const fit = T.map(row => row.reduce((s, v, j) => s + v * be[j], 0));
    const res = x.map((v, i) => v - fit[i]); const sse = res.reduce((s, v) => s + v * v, 0);
    plot(c1, { title: `Dane i dopasowany trend (k = ${k})`, series: [{ y: x, x: t, color: C.gray, type: 'dots', r: 2 }, { y: fit, x: t, color: C.amber, w: 2.4, label: 'm̂_t' }] });
    plot(c2, { title: 'Reszty Û_t = X_t − m̂_t', series: [{ y: res, x: t, color: C.teal, type: 'stem', r: 1.5, w: 1 }], zero: true });
    let extra = '';
    if (k === 1) {
      const xb = mean(x), sxy = t.reduce((s, v, i) => s + (v - tb) * (x[i] - xb), 0), stt = n * (n * n - 1) / 12;
      const b1 = sxy / stt, b0 = xb - b1 * tb;
      extra = `<br>Wzory jawne: $\\bar t=${tb}$, $\\sum(t-\\bar t)^2=\\frac{n(n^2-1)}{12}=${stt.toFixed(1)}$, $\\sum(t-\\bar t)(X_t-\\bar X)=${sxy.toFixed(2)}$ ⇒ $\\hat\\beta_1=${b1.toFixed(4)}$, $\\hat\\beta_0=${b0.toFixed(2)}$.`;
    }
    I.set(`Suma kwadratów reszt $S(\\hat\\beta)=${sse.toFixed(2)}$. Wyższy stopień zawsze zmniejsza $S$, ale grozi <b>przeuczeniem</b> (dziwne końce!). Szukamy modelu „oszczędnego”: reszty mają wyglądać jak stacjonarny szum.` + extra);
  }
  upd();
});

Viz('maFilter', 'Filtry wygładzające', 'Prosta średnia ruchoma, filtr $2\\times12$, Spencer i wygładzanie wykładnicze.', (root, o) => {
  const Cc = ctrl(root); let f = o.filter || 'ma', q = 3, al = 0.3, seed = newSeed();
  sel(Cc, 'Filtr', [['ma', 'Prosta MA (2q+1)'], ['m212', '2×12-MA'], ['spencer', 'Spencer 15-pkt'], ['exp', 'Wykładnicze (α)']], f, v => { f = v; upd(); });
  slider(Cc, 'q', 1, 15, 1, q, v => { q = v; upd(); });
  slider(Cc, 'α', 0.02, 1, 0.01, al, v => { al = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const G = grid(root, '2.2fr 1fr'); const c1 = cv(G, 260), c2 = cv(G, 260); const I = info(root);
  function upd() {
    const R = RNG(seed), n = 144, x = range(n, t => 20 + 0.08 * t + 6 * Math.sin(t / 18) + 3 * Math.sin(2 * Math.PI * t / 12) + 1.5 * R.g());
    let w, wx, sm, txt;
    if (f === 'exp') {
      sm = [x[0]]; for (let t = 1; t < n; t++) sm.push(al * x[t] + (1 - al) * sm[t - 1]);
      wx = range(25, j => -j); w = range(25, j => al * (1 - al) ** j);
      txt = `$\\hat m_t=\\alpha X_t+(1-\\alpha)\\hat m_{t-1}$. Wagi $\\alpha(1-\\alpha)^j$ maleją geometrycznie w przeszłość (filtr <b>jednostronny</b>). Małe $\\alpha$ = mocne wygładzanie, ale opóźnienie.`;
    } else {
      let a;
      if (f === 'ma') a = range(2 * q + 1, () => 1 / (2 * q + 1));
      else if (f === 'm212') a = range(13, j => (j === 0 || j === 12) ? 1 / 24 : 1 / 12);
      else { const h = [74, 67, 46, 21, 3, -5, -6, -3]; a = range(15, j => h[Math.abs(j - 7)] / 320); }
      const Q = (a.length - 1) / 2;
      sm = range(n, t => t - Q < 0 || t + Q >= n ? NaN : a.reduce((s, v, j) => s + v * x[t + j - Q], 0));
      wx = range(a.length, j => j - Q); w = a;
      txt = f === 'ma' ? `$\\hat m_t=\\frac1{2q+1}\\sum_{j=-q}^{q}X_{t+j}$. Zauważ: przy $q=6$ (okno 13) sezonowość o okresie 12 prawie znika, ale nie całkiem — tu pomaga filtr 2×12.`
        : f === 'm212' ? `Wagi $\\frac1{24}[1,2,\\dots,2,1]$: okno obejmuje <b>dokładnie 12 miesięcy</b> (połówki na końcach), więc każdy miesiąc ma tę samą wagę → sezonowość o okresie 12 znika całkowicie.`
          : `Filtr Spencera: $\\frac1{320}[74,67,46,21,3,-5,-6,-3]$ (symetryczny). Suma wag $=1$; przepuszcza bez zmian wielomiany stopnia $\\le 3$. Ujemne wagi na krańcach korygują obciążenie przy krzywiźnie.`;
    }
    plot(c1, { title: 'Szereg i wygładzony trend m̂_t', series: [{ y: x, color: C.gray, w: 1 }, { y: sm, color: C.amber, w: 2.4, label: 'm̂_t' }] });
    plot(c2, { title: `Wagi a_j (suma = ${w.reduce((s, v) => s + v, 0).toFixed(3)})`, series: [{ y: w, x: wx, color: C.teal, type: 'stem' }], zero: true, xlabel: 'j' });
    I.set(txt);
  }
  upd();
});

Viz('differencing', 'Różnicowanie zabija trend wielomianowy', 'Trend stopnia $k$: po $k$ różnicowaniach zostaje stała $k!\\,c_k$, po $k+1$ — zero.', (root) => {
  const Cc = ctrl(root); let k = 2, sg = 0, d = 0, seed = newSeed();
  slider(Cc, 'Stopień trendu k', 1, 3, 1, k, v => { k = v; upd(); });
  slider(Cc, 'Szum σ', 0, 3, 0.1, sg, v => { sg = v; upd(); });
  const ds = slider(Cc, 'Liczba różnicowań', 0, 4, 1, d, v => { d = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c1 = cv(root, 260); const I = info(root);
  const coef = { 1: [5, 2], 2: [10, -2, 0.05], 3: [10, -1, -0.1, 0.004] };
  function upd() {
    const n = 60, R = RNG(seed), c = coef[k];
    let x = range(n, t => c.reduce((s, v, j) => s + v * (t + 1) ** j, 0) + sg * R.g());
    for (let i = 0; i < d; i++) x = x.map((v, t) => t === 0 ? NaN : v - x[t - 1]);
    plot(c1, { title: d ? `∇^${d} X_t` : 'X_t (trend + szum)', series: [{ y: x, color: d ? C.amber : C.teal, type: d ? 'line' : 'line' }, { y: x, color: d ? C.amber : C.teal, type: 'dots', r: 2 }], zero: true, xlabel: 't' });
    const fact = [1, 1, 2, 6][k], ck = c[k];
    const binom = [1, 2, 6, 20, 70][d];
    let msg = `Trend $m_t=${c.map((v, j) => j ? `${v}t^{${j}}` : v).join('+').replace(/\+-/g, '-')}$, czyli $c_k=${ck}$. `;
    if (d < k) msg += `Po ${d} różnicowaniach trend jest wciąż wielomianem stopnia ${k - d}.`;
    else if (d === k) msg += `<b>Teraz $d=k$:</b> trend → stała $k!\\,c_k = ${fact}\\cdot${ck} = ${(fact * ck).toFixed(3)}$. (Ustaw σ=0, by zobaczyć idealnie płaską linię.)`;
    else msg += `<b>$d>k$:</b> trend całkowicie wyeliminowany ($\\nabla^{k+1}m_t=0$). Zostaje sam przekształcony szum.`;
    if (sg > 0 && d > 0) msg += ` Koszt: wariancja szumu rośnie: $\\mathrm{Var}(\\nabla^{d}U_t)=\\binom{2d}{d}\\sigma^2=${binom}\\sigma^2$ — dlatego nie różnicujemy „na zapas”.`;
    I.set(msg);
  }
  upd();
});

Viz('seasonalDiff', 'Log + ∇ + ∇₁₂: od wina do stacjonarności', 'Przykład 2 z wykładu 2 — krok po kroku zdejmujemy wariancję, trend i sezon.', (root) => {
  const Cc = ctrl(root); let lg = false, d1 = false, d12 = false, seed = newSeed();
  chk(Cc, ' ln', lg, v => { lg = v; upd(); }); chk(Cc, ' ∇₁₂ (sezonowe)', d12, v => { d12 = v; upd(); }); chk(Cc, ' ∇ (zwykłe)', d1, v => { d1 = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c1 = cv(root, 230), c2 = cv(root, 170); const I = info(root);
  function upd() {
    const R = RNG(seed); let x = wineLike(R, 156);
    if (lg) x = x.map(Math.log);
    if (d12) x = x.map((v, t) => t < 12 ? NaN : v - x[t - 12]);
    if (d1) x = x.map((v, t) => !isFinite(x[t - 1]) ? NaN : v - x[t - 1]);
    const xs = x.filter(isFinite);
    plot(c1, { title: (lg ? 'ln X_t' : 'X_t') + (d12 ? ' → ∇₁₂' : '') + (d1 ? ' → ∇' : ''), series: [{ y: x, color: C.amber }], xlabel: 't (miesiące)' });
    const r = acf(xs, 36);
    plot(c2, { title: 'Próbkowa ACF', series: [{ y: r, color: C.teal, type: 'stem', r: 2 }], bands: bandACF(xs.length), ymin: -1, ymax: 1, xlabel: 'h' });
    I.set(!lg && !d1 && !d12 ? 'Surowy szereg: trend, sezon o okresie 12 i rosnąca amplituda. ACF maleje bardzo wolno + fale co 12 — typowy obraz niestacjonarności.'
      : lg && d12 && d1 ? `$W_t=\\nabla\\nabla_{12}\\ln X_t=\\ln X_t-\\ln X_{t-1}-\\ln X_{t-12}+\\ln X_{t-13}$. Wygląda stacjonarnie: ACF szybko gaśnie (zostaje typowa ujemna korelacja przy h=1 i h=12 — skutek różnicowania szumu).`
        : 'Spróbuj włączyć kolejno: ln (stabilizuje wariancję), ∇₁₂ (usuwa sezon i częściowo trend), ∇ (usuwa resztę trendu). Patrz, jak zmienia się ACF.');
  }
  upd();
});

Viz('fourier', 'Sezonowość przez szereg Fouriera', 'Okres $d=52$ (tygodnie). Ile harmonicznych $K$ wystarczy?', (root) => {
  const Cc = ctrl(root); let K = 3;
  slider(Cc, 'Liczba harmonicznych K', 1, 26, 1, K, v => { K = v; upd(); });
  const c1 = cv(root, 250); const I = info(root);
  const d = 52, s = range(d, t => 4 * Math.sin(2 * Math.PI * (t - 8) / d) + 1.5 * Math.cos(4 * Math.PI * t / d) + (t >= 49 ? 6 : 0) + (t >= 13 && t <= 15 ? 2 : 0));
  const sm = mean(s); const sc = s.map(v => v - sm);
  function upd() {
    const fit = range(d, () => 0);
    for (let k = 1; k <= K; k++) {
      const half = k === d / 2;
      const a = (half ? 1 : 2) / d * sc.reduce((S, v, t) => S + v * Math.cos(2 * Math.PI * k * t / d), 0);
      const b = half ? 0 : 2 / d * sc.reduce((S, v, t) => S + v * Math.sin(2 * Math.PI * k * t / d), 0);
      for (let t = 0; t < d; t++) fit[t] += a * Math.cos(2 * Math.PI * k * t / d) + b * Math.sin(2 * Math.PI * k * t / d);
    }
    const rss = sc.reduce((S, v, t) => S + (v - fit[t]) ** 2, 0);
    plot(c1, { title: 'Wzorzec sezonowy s_t (kropki) i przybliżenie Fouriera', series: [{ y: sc, color: C.gray, type: 'dots', r: 3, label: 'prawdziwe s_t' }, { y: fit, color: C.amber, w: 2.4, label: `K = ${K}` }], zero: true, xlabel: 'tydzień w roku' });
    const p = K === 26 ? 51 : 2 * K;
    I.set(`$s_t=\\sum_{k=1}^{K}\\big[\\alpha_k\\cos\\tfrac{2\\pi kt}{d}+\\beta_k\\sin\\tfrac{2\\pi kt}{d}\\big]$. Parametrów: <b>${p}</b> (zmienne 0-1 potrzebowałyby $d-1=51$). Suma kwadratów błędu: ${rss.toFixed(1)}. Gładki kształt łapie się małym $K$; ostry „skok świąteczny” wymaga wielu harmonicznych. Przy $K=\\lfloor d/2\\rfloor=26$ dopasowanie jest dokładne.`);
  }
  upd();
});

Viz('hp', 'Filtr Hodricka–Prescotta', 'Suwak $\\lambda$: od „trend = dane” do „trend = prosta OLS”.', (root) => {
  const Cc = ctrl(root); let lv = Math.log10(1600), seed = newSeed();
  const sl = slider(Cc, 'log₁₀ λ', -1, 8, 0.1, lv, v => { lv = v; upd(); }, v => 'λ=' + (10 ** v < 10 ? (10 ** v).toFixed(2) : Math.round(10 ** v)));
  [['100 (roczne)', 2], ['1600 (kwartalne)', Math.log10(1600)], ['14400 (mies.)', Math.log10(14400)]].forEach(([t, v]) => btn(Cc, t, () => { lv = v; sl.set(v); upd(); }));
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c1 = cv(root, 240), c2 = cv(root, 160); const I = info(root);
  function hp(y, lam) {
    const n = y.length, A = range(n, i => range(n, j => (i === j ? 1 : 0)));
    for (let t = 0; t < n - 2; t++) { const idx = [t, t + 1, t + 2], w = [1, -2, 1]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) A[idx[a]][idx[b]] += lam * w[a] * w[b]; }
    return solve(A, y);
  }
  function upd() {
    const R = RNG(seed), n = 120, y = range(n, t => 100 + 0.5 * t + 0.002 * t * t + (2 + t / 40) * Math.sin(2 * Math.PI * t / 30) + 0.8 * R.g());
    const m = hp(y, 10 ** lv), c = y.map((v, i) => v - m[i]);
    plot(c1, { title: 'Y_t i trend m_t', series: [{ y, color: C.gray, w: 1.2 }, { y: m, color: C.amber, w: 2.6, label: 'trend HP' }] });
    plot(c2, { title: 'Cykl c_t = Y_t − m_t', series: [{ y: c, color: C.teal }], zero: true });
    I.set(`Minimalizujemy $\\sum(Y_t-m_t)^2+\\lambda\\sum(\\nabla^2 m_{t+1})^2$. Pierwszy człon: „trzymaj się danych”, drugi: „nie wyginaj się”. $\\lambda\\to0$: $m_t\\to Y_t$, cykl $\\to0$. $\\lambda\\to\\infty$: $\\nabla^2m_t\\to0$, czyli trend → prosta (OLS).`);
  }
  upd();
});
