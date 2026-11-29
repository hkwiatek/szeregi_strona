'use strict';
/* =========================================================
   WIZUALIZACJE: wykład 3–6 (ACF, testy, MA, AR, PACF, ARMA)
   ========================================================= */
function genProc(kind, n, R, p = {}) {
  switch (kind) {
    case 'wn': return noise(n, 1, R);
    case 'ar1': return simARMA([p.phi ?? 0.7], [], n, 1, R);
    case 'ma1': return simARMA([], [p.theta ?? 0.8], n, 1, R);
    case 'rw': return cumsum(noise(n, 1, R));
    case 'seas': return range(n, t => 2 * Math.sin(2 * Math.PI * t / 12) + R.g());
    case 'trend': return range(n, t => 0.05 * t + R.g());
  }
}

Viz('acfScatter', 'Skąd się bierze ρ̂(h)? Wykres rozrzutu', 'Każdy słupek ACF to korelacja chmury punktów $(x_t, x_{t+h})$.', (root, o) => {
  const Cc = ctrl(root); let kind = o.kind || 'ar1', h0 = 1, phi = 0.7, seed = newSeed();
  sel(Cc, 'Proces', [['wn', 'Biały szum'], ['ar1', 'AR(1)'], ['ma1', 'MA(1) θ=0.8'], ['seas', 'Sezon d=12 + szum'], ['trend', 'Trend + szum']], kind, v => { kind = v; upd(); });
  slider(Cc, 'φ (dla AR(1))', -0.95, 0.95, 0.05, phi, v => { phi = v; upd(); });
  slider(Cc, 'Opóźnienie h', 0, 24, 1, h0, v => { h0 = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c0 = cv(root, 170); const G = grid(root, '1fr 1.5fr'); const c1 = cv(G, 260), c2 = cv(G, 260); const I = info(root);
  function upd() {
    const n = 200, x = genProc(kind, n, RNG(seed), { phi }), r = acf(x, 24);
    plot(c0, { title: `x_t (szary) i x_{t+${h0}} (żółty) — przesunięta kopia`, series: [{ y: x.slice(0, 80), color: C.gray }, { y: x.slice(h0, h0 + 80), color: C.amber, alpha: 0.85 }] });
    plot(c1, { title: `Rozrzut (x_t, x_{t+${h0}})`, series: [{ type: 'pts', x: x.slice(0, n - h0), y: x.slice(h0), color: C.amber, r: 2.2, alpha: 0.7 }], xlabel: 'x_t' });
    plot(c2, { title: 'Próbkowa ACF ρ̂(h)', series: [{ y: r, color: C.teal, type: 'stem' }, { y: r.map((v, i) => i === h0 ? v : NaN), color: C.amber, type: 'stem', r: 5, w: 3 }], bands: bandACF(n), ymin: -1, ymax: 1, xlabel: 'h' });
    I.set(`$\\hat\\rho(${h0}) = ${r[h0].toFixed(3)}$. Liczymy: $\\hat\\gamma(h)=\\frac1n\\sum_{t=1}^{n-h}(x_{t+h}-\\bar x)(x_t-\\bar x)$, a potem dzielimy przez $\\hat\\gamma(0)$. Chmura „ukośna w górę” ⇒ dodatnia korelacja, okrągła ⇒ $\\approx0$, ukośna w dół ⇒ ujemna. Niebieski pas: $\\pm1.96/\\sqrt n$.`);
  }
  upd();
});

Viz('acfBands', 'Pasmo ±1.96/√n dla białego szumu', 'Ile słupków ACF czystego szumu „wystaje”? Powinno ok. 5%.', (root) => {
  const Cc = ctrl(root); let n = 200, seed = newSeed(), tot = 0, out = 0;
  slider(Cc, 'n', 30, 2000, 10, n, v => { n = v; tot = 0; out = 0; upd(); });
  btn(Cc, '🎲 Nowa próbka', () => { seed = newSeed(); upd(); });
  btn(Cc, '⚡ 200 próbek naraz', () => { for (let i = 0; i < 200; i++) { const r = acf(noise(n, 1, RNG(newSeed())), 40); count(r); } seed = newSeed(); upd(); });
  const c1 = cv(root, 260); const I = info(root);
  const count = r => { const b = 1.96 / Math.sqrt(n); r.slice(1).forEach(v => { tot++; if (Math.abs(v) > b) out++; }); };
  function upd() {
    const r = acf(noise(n, 1, RNG(seed)), 40); count(r);
    const b = 1.96 / Math.sqrt(n);
    plot(c1, { title: `ACF białego szumu, n = ${n}`, series: [{ y: r.map((v, i) => i && Math.abs(v) <= b ? v : NaN), color: C.teal, type: 'stem' }, { y: r.map((v, i) => i && Math.abs(v) > b ? v : NaN), color: C.red, type: 'stem', r: 4 }, { y: [1], color: C.gray, type: 'stem' }], bands: bandACF(n), ymin: -0.5, ymax: 1, xlabel: 'h' });
    I.set(`Granica $1.96/\\sqrt{${n}}=${b.toFixed(4)}$. Skumulowany odsetek słupków poza pasmem: <b>${(100 * out / tot).toFixed(1)}%</b> (z ${tot}). Bartlett: dla iid $\\hat\\rho(h)\\approx N(0,1/n)$, więc ≈5% „fałszywych alarmów” to norma — przy 40 opóźnieniach spodziewamy się ok. 2 czerwonych słupków!`);
  }
  upd();
});

Viz('varMean', 'Wariancja średniej przy zależnych danych', '$n\\,\\mathrm{Var}(\\bar X_n)\\to\\sum_h\\gamma(h)$ — dla AR(1) z $\\sigma^2=1$.', (root) => {
  const Cc = ctrl(root); let phi = 0.6;
  slider(Cc, 'φ', -0.9, 0.95, 0.05, phi, v => { phi = v; upd(); });
  const c1 = cv(root, 260); const I = info(root);
  function upd() {
    const g = h => Math.pow(phi, Math.abs(h)) / (1 - phi * phi), N = 200;
    const y = range(N, i => { const n = i + 1; let s = 0; for (let h = -(n - 1); h <= n - 1; h++) s += (1 - Math.abs(h) / n) * g(h); return s; });
    const lim = 1 / (1 - phi) ** 2;
    plot(c1, { title: 'n·Var(X̄_n) w funkcji n', series: [{ y, x: range(N, i => i + 1), color: C.amber, w: 2.2, label: 'n·Var(X̄_n) (dokładnie)' }], hl: [{ y: lim, color: C.teal, label: '' }, { y: g(0), color: C.red }], zero: true, xlabel: 'n' });
    I.set(`<span style="color:${C.teal}">Turkusowa</span>: granica $\\sum_h\\gamma(h)=\\frac{\\sigma^2}{(1-\\phi)^2}=${lim.toFixed(2)}$. <span style="color:${C.red}">Czerwona</span>: $\\gamma(0)=${g(0).toFixed(2)}$ — tyle byłoby, gdyby obserwacje były niezależne. ` +
      `Dla $\\phi>0$ średnia jest <b>mniej dokładna</b> niż przy iid: „efektywna liczba obserwacji” $\\approx n\\cdot\\gamma(0)/\\sum\\gamma(h)=${(g(0) / lim).toFixed(2)}\\,n$.`);
  }
  upd();
});

Viz('ljungBox', 'Kalkulator Boxa–Pierce’a i Ljunga–Boxa', 'Wpisz autokorelacje reszt albo wylosuj je z procesu.', (root) => {
  const Cc = ctrl(root);
  const nI = document.createElement('input'); nI.type = 'number'; nI.value = 100; nI.style.width = '80px';
  const rI = document.createElement('input'); rI.type = 'text'; rI.value = '0.15, -0.12, 0.08'; rI.style.width = '260px';
  const l1 = document.createElement('label'); l1.append('n = ', nI); const l2 = document.createElement('label'); l2.append('ρ̂(1..h) = ', rI);
  Cc.append(l1, l2); btn(Cc, 'Oblicz', () => upd());
  const C2 = ctrl(root); let phi = 0.3;
  btn(C2, '🎲 Reszty = biały szum', () => gen(0)); btn(C2, '🎲 Reszty = AR(1) φ=0.3', () => gen(0.3));
  const c1 = cv(root, 190); const I = info(root);
  function gen(ph) { const n = +nI.value || 100; const x = ph ? simARMA([ph], [], n, 1, RNG(newSeed())) : noise(n, 1, RNG(newSeed())); rI.value = acf(x, 10).slice(1).map(v => v.toFixed(3)).join(', '); upd(); }
  function upd() {
    const n = +nI.value, rh = rI.value.split(/[,;\s]+/).map(Number).filter(v => !isNaN(v)), h = rh.length;
    if (!h || !n) return;
    const qbp = n * rh.reduce((s, v) => s + v * v, 0), qlb = n * (n + 2) * rh.reduce((s, v, j) => s + v * v / (n - j - 1), 0);
    const crit = chi2q(0.95, h), p1 = 1 - chi2cdf(qbp, h), p2 = 1 - chi2cdf(qlb, h);
    plot(c1, { title: 'Wpisane ρ̂(j)', series: [{ y: rh, x: range(h, i => i + 1), color: C.teal, type: 'stem' }], bands: bandACF(n), ymin: -0.6, ymax: 0.6, xmin: 0, xmax: h + 1 });
    const dec = qlb > crit ? '<span class="tag bad">Odrzucamy H₀</span> — reszty wykazują autokorelację; model niedopasowany.' : '<span class="tag ok">Brak podstaw do odrzucenia H₀</span> — nie widać autokorelacji (co nie dowodzi niezależności!).';
    I.set(`$Q_{BP}=n\\sum_{j=1}^{${h}}\\hat\\rho^2(j)=${qbp.toFixed(3)}$ (p = ${p1.toFixed(3)}) &nbsp;·&nbsp; $Q_{LB}=n(n+2)\\sum_{j=1}^{${h}}\\frac{\\hat\\rho^2(j)}{n-j}=${qlb.toFixed(3)}$ (p = ${p2.toFixed(3)})<br>Wartość krytyczna $\\chi^2_{0.95}(${h})=${crit.toFixed(3)}$. ${dec}`);
  }
  upd();
});

Viz('turningPoints', 'Test punktów zwrotnych', 'Policz „górki” i „dołki”. Dla iid oczekujemy ich $\\frac{2(n-2)}{3}$.', (root) => {
  const Cc = ctrl(root); let phi = 0, n = 60, seed = newSeed();
  slider(Cc, 'φ (0 = iid)', -0.9, 0.95, 0.05, phi, v => { phi = v; upd(); });
  slider(Cc, 'n', 15, 300, 1, n, v => { n = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c1 = cv(root, 250); const I = info(root);
  function upd() {
    const x = phi ? simARMA([phi], [], n, 1, RNG(seed)) : noise(n, 1, RNG(seed));
    const marks = []; let T = 0;
    for (let i = 1; i < n - 1; i++) if ((x[i] > x[i - 1] && x[i] > x[i + 1]) || (x[i] < x[i - 1] && x[i] < x[i + 1])) { T++; marks.push({ x: i, y: x[i], color: x[i] > x[i - 1] ? C.red : C.green, r: 4 }); }
    const mu = 2 * (n - 2) / 3, sd = Math.sqrt((16 * n - 29) / 90), Z = (T - mu) / sd;
    plot(c1, { title: `Szereg z zaznaczonymi punktami zwrotnymi (T = ${T})`, series: [{ y: x, color: C.gray, w: 1.3 }], marks });
    I.set(`$T=${T}$, $\\mu_T=\\frac{2(n-2)}3=${mu.toFixed(2)}$, $\\sigma_T=\\sqrt{\\frac{16n-29}{90}}=${sd.toFixed(3)}$, $Z=\\frac{T-\\mu_T}{\\sigma_T}=${Z.toFixed(2)}$. ` +
      (Math.abs(Z) > 1.96 ? `<span class="tag bad">|Z| > 1.96 → odrzucamy losowość</span> ${Z < 0 ? '(za mało zwrotów — szereg „gładki”, dodatnia autokorelacja)' : '(za dużo zwrotów — szereg „poszarpany”, ujemna autokorelacja)'}` : '<span class="tag ok">|Z| ≤ 1.96 → brak podstaw do odrzucenia iid</span>'));
  }
  upd();
});

Viz('maProcess', 'Laboratorium MA(q)', 'Ustaw $\\theta_1,\\theta_2$. Zobacz, że ACF urywa się po $q$, a pierwiastki $\\Theta(z)$ decydują o odwracalności.', (root, o) => {
  const Cc = ctrl(root); let t1 = o.t1 ?? 0.5, t2 = o.t2 ?? -0.3, q = o.q ?? 2, seed = newSeed();
  toggleGroup(Cc, 'Rząd', [[1, 'MA(1)'], [2, 'MA(2)']], q, v => { q = v; upd(); });
  slider(Cc, 'θ₁', -2.5, 2.5, 0.05, t1, v => { t1 = v; upd(); });
  slider(Cc, 'θ₂', -2.5, 2.5, 0.05, t2, v => { t2 = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c0 = cv(root, 170); const G = grid(root, '1.6fr 1fr'); const c1 = cv(G, 240), c2 = cv(G, 240); const I = info(root);
  function upd() {
    const th = q === 1 ? [t1] : [t1, t2], n = 400, x = simARMA([], th, n, 1, RNG(seed));
    const rt = theoACF([], th, 15), rs = acf(x, 15);
    const g0 = 1 + th.reduce((s, v) => s + v * v, 0);
    plot(c0, { title: `X_t = e_t + ${t1}e_{t−1}` + (q === 2 ? ` + ${t2}e_{t−2}` : ''), series: [{ y: x.slice(0, 200), color: C.amber, w: 1.2 }] });
    plot(c1, { title: 'ACF: teoretyczna (słupki) vs próbkowa (kropki)', series: [{ y: rt, color: C.teal, type: 'stem', label: 'ρ(h)' }, { y: rs, color: C.amber, type: 'dots', r: 3.5, off: 4, label: 'ρ̂(h)' }], bands: bandACF(n), ymin: -1, ymax: 1, xlabel: 'h' });
    const R2 = q === 1 ? roots2(1, t1, 0) : roots2(1, t1, t2);
    plotRoots(c2, R2, 'Pierwiastki Θ(z)=1+θ₁z' + (q === 2 ? '+θ₂z²' : ''));
    const inv = R2.every(z => cabs(z) > 1);
    I.set(`$\\gamma(0)=\\sigma^2(1+\\theta_1^2${q === 2 ? '+\\theta_2^2' : ''})=${g0.toFixed(3)}$, $\\rho(1)=${rt[1].toFixed(3)}$` + (q === 2 ? `, $\\rho(2)=${rt[2].toFixed(3)}$` : '') + `, $\\rho(h)=0$ dla $h>${q}$ — <b>ACF urywa się po q</b>. ` +
      (inv ? '<span class="tag ok">ODWRACALNY</span> wszystkie pierwiastki poza kołem jednostkowym.' : '<span class="tag bad">NIEODWRACALNY</span> jakiś pierwiastek w kole $|z|\\le1$.') + ' Stacjonarny jest <b>zawsze</b>.');
  }
  upd();
});

Viz('maTwins', 'Bliźniaki MA(1): θ i 1/θ', 'Dwa różne modele, identyczna ACF. Dlatego wymagamy odwracalności.', (root) => {
  const Cc = ctrl(root); let th = 0.5, seed = newSeed();
  slider(Cc, 'θ', -3, 3, 0.05, th, v => { th = v || 0.05; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const G = grid(root, '1fr 1fr'); const a1 = cv(G, 150), b1 = cv(G, 150), a2 = cv(G, 200), b2 = cv(G, 200), a3 = cv(G, 190), b3 = cv(G, 190); const I = info(root);
  function upd() {
    const s = seed, xa = simARMA([], [th], 150, 1, RNG(s)), xb = simARMA([], [1 / th], 150, Math.abs(th), RNG(s + 1));
    plot(a1, { title: `Model A: X_t = e_t + ${th.toFixed(2)}e_{t−1}, σ²=1`, series: [{ y: xa, color: C.amber, w: 1.1 }] });
    plot(b1, { title: `Model B: Y_t = u_t + ${(1 / th).toFixed(2)}u_{t−1}, σ²=${(th * th).toFixed(2)}`, series: [{ y: xb, color: C.pink, w: 1.1 }] });
    const ra = theoACF([], [th], 8), rb = theoACF([], [1 / th], 8);
    plot(a2, { title: 'ACF modelu A', series: [{ y: ra, color: C.amber, type: 'stem' }], ymin: -1, ymax: 1 });
    plot(b2, { title: 'ACF modelu B', series: [{ y: rb, color: C.pink, type: 'stem' }], ymin: -1, ymax: 1 });
    plotRoots(a3, roots2(1, th, 0), 'Pierwiastek Θ_A: z = −1/θ'); plotRoots(b3, roots2(1, 1 / th, 0), 'Pierwiastek Θ_B: z = −θ');
    I.set(`$\\rho_A(1)=\\frac{\\theta}{1+\\theta^2}=${ra[1].toFixed(4)}$, $\\rho_B(1)=\\frac{1/\\theta}{1+1/\\theta^2}=${rb[1].toFixed(4)}$ — <b>identyczne</b>. Także $\\gamma(0)$: $1+\\theta^2$ vs $\\theta^2(1+1/\\theta^2)=1+\\theta^2$. Z danych nie da się ich odróżnić! Dokładnie jeden z nich (ten z $|\\theta|<1$) jest odwracalny — to ten wybieramy.`);
  }
  upd();
});

Viz('ar1', 'Laboratorium AR(1)', 'Kręć $\\phi$. Przy $|\\phi|\\ge1$ proces „ucieka”.', (root, o) => {
  const Cc = ctrl(root); let phi = o.phi ?? 0.8, seed = newSeed();
  slider(Cc, 'φ', -1.1, 1.1, 0.01, phi, v => { phi = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const c0 = cv(root, 190); const G = grid(root, '1.6fr 1fr'); const c1 = cv(G, 230), c2 = cv(G, 230); const I = info(root);
  function upd() {
    const R = RNG(seed), n = 200, x = [0]; for (let t = 1; t < n; t++) x.push(phi * x[t - 1] + R.g());
    plot(c0, { title: `X_t = ${phi.toFixed(2)}·X_{t−1} + e_t   (start X_0 = 0)`, series: [{ y: x, color: Math.abs(phi) >= 1 ? C.red : C.amber, w: 1.3 }], ylim: [-60, 60] });
    const caus = Math.abs(phi) < 1;
    plot(c1, { title: caus ? 'ACF: ρ(h) = φ^h (słupki), próbkowa (kropki)' : 'ACF próbkowa (teoretyczna nie istnieje)', series: [caus ? { y: range(21, hh => phi ** hh), color: C.teal, type: 'stem' } : { y: [] }, { y: acf(x, 20), color: C.amber, type: 'dots', r: 3.5, off: 4 }], ymin: -1, ymax: 1, bands: bandACF(n), xlabel: 'h' });
    plotRoots(c2, Math.abs(phi) < 1e-9 ? [] : [{ re: 1 / phi, im: 0 }], 'Pierwiastek Φ(z)=1−φz: z=1/φ', { empty: 'φ = 0 → biały szum' });
    I.set(caus ? `<span class="tag ok">PRZYCZYNOWY i STACJONARNY</span> $|\\phi|<1$ ⇔ $|1/\\phi|>1$. $\\mathrm{Var}(X_t)=\\frac{\\sigma^2}{1-\\phi^2}=${(1 / (1 - phi * phi)).toFixed(3)}$, $\\psi_j=\\phi^j$. ` + (phi > 0 ? 'ACF dodatnia, maleje geometrycznie.' : phi < 0 ? 'ACF zmienia znak co krok, moduł maleje geometrycznie.' : 'φ=0: biały szum.')
      : `<span class="tag bad">${Math.abs(phi) === 1 ? 'PIERWIASTEK JEDNOSTKOWY' : 'EKSPLOZJA'}</span> ${Math.abs(phi) === 1 ? 'φ=±1: błądzenie losowe — wariancja rośnie liniowo.' : 'Rozwiązanie przyczynowe nie istnieje; z X₀=0 wartości rosną wykładniczo. (Istnieje dziwne rozwiązanie stacjonarne zależne od przyszłości — nieprzyczynowe.)'}`);
  }
  upd();
});

Viz('ar2Triangle', 'Trójkąt przyczynowości AR(2)', 'Kliknij w trójkąt (lub przeciągnij). Pod parabolą: pierwiastki zespolone → tłumione oscylacje ACF.', (root, o) => {
  const Cc = ctrl(root); let p1 = o.p1 ?? 0.5, p2 = o.p2 ?? -0.6, seed = newSeed();
  const s1 = slider(Cc, 'φ₁', -2, 2, 0.01, p1, v => { p1 = v; upd(); });
  const s2 = slider(Cc, 'φ₂', -1, 1, 0.01, p2, v => { p2 = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const G = grid(root, '1fr 1fr'); const ct = cv(G, 270), c2 = cv(G, 270); const G2 = grid(root, '1.6fr 1fr'); const c1 = cv(G2, 200), c3 = cv(G2, 200); const I = info(root);
  let drag = false;
  const pick = e => { const b = ct.getBoundingClientRect(), iv = ct._inv; if (!iv) return; const P = iv.P; const x = iv.xmin + (e.clientX - b.left - P.l) / (iv.W - P.l - P.r) * (iv.xmax - iv.xmin); const y = iv.ymin + (iv.H - P.b - (e.clientY - b.top)) / (iv.H - P.t - P.b) * (iv.ymax - iv.ymin); p1 = Math.max(-2, Math.min(2, +x.toFixed(2))); p2 = Math.max(-1, Math.min(1, +y.toFixed(2))); s1.set(p1); s2.set(p2); upd(); };
  ct.style.cursor = 'crosshair';
  ct.addEventListener('mousedown', e => { drag = true; pick(e); }); ct.addEventListener('mousemove', e => drag && pick(e)); window.addEventListener('mouseup', () => drag = false);
  function upd() {
    const xs = range(81, i => -2 + i * 0.05);
    plot(ct, { title: 'Płaszczyzna (φ₁, φ₂)', xmin: -2.2, xmax: 2.2, ymin: -1.2, ymax: 1.2, series: [{ x: [-2, 0, 2, -2], y: [-1, 1, -1, -1], color: C.teal, w: 2, label: 'trójkąt' }, { x: xs, y: xs.map(v => -v * v / 4), color: C.vio, dash: [5, 4], label: 'φ₁²+4φ₂=0' }], marks: [{ x: p1, y: p2, color: C.amber, r: 7 }], xlabel: 'φ₁' });
    const caus = p1 + p2 < 1 && p2 - p1 < 1 && Math.abs(p2) < 1;
    const R = RNG(seed), x = [0, 0]; for (let t = 2; t < 250; t++) x.push(p1 * x[t - 1] + p2 * x[t - 2] + R.g());
    plot(c1, { title: `X_t = ${p1}X_{t−1} + ${p2}X_{t−2} + e_t`, series: [{ y: x, color: caus ? C.amber : C.red, w: 1.2 }], ylim: [-80, 80] });
    plot(c2, { title: caus ? 'Teoretyczna ACF ρ(h)' : 'Poza trójkątem — brak rozwiązania przyczynowego', series: caus ? [{ y: theoACF([p1, p2], [], 30), color: C.teal, type: 'stem', r: 2.5 }] : [{ y: [0] }], ymin: -1, ymax: 1, xlabel: 'h' });
    plotRoots(c3, roots2(1, -p1, -p2), 'Pierwiastki Φ(z)=1−φ₁z−φ₂z²');
    const D = p1 * p1 + 4 * p2;
    let msg = caus ? '<span class="tag ok">PRZYCZYNOWY</span> ' : '<span class="tag bad">NIEPRZYCZYNOWY</span> ';
    msg += `Warunki: $\\phi_1+\\phi_2=${(p1 + p2).toFixed(2)}<1$ ${p1 + p2 < 1 ? '✓' : '✗'}, $\\phi_2-\\phi_1=${(p2 - p1).toFixed(2)}<1$ ${p2 - p1 < 1 ? '✓' : '✗'}, $|\\phi_2|=${Math.abs(p2).toFixed(2)}<1$ ${Math.abs(p2) < 1 ? '✓' : '✗'}. `;
    msg += `$\\Delta=\\phi_1^2+4\\phi_2=${D.toFixed(3)}$ → ` + (D > 0 ? 'pierwiastki rzeczywiste: ACF to suma dwóch wykładniczo gasnących ciągów.' : D < 0 ? `pierwiastki zespolone: $r=\\sqrt{-\\phi_2}=${Math.sqrt(-p2).toFixed(3)}$, $\\cos\\omega=\\frac{\\phi_1}{2r}$ ⇒ <b>tłumione oscylacje</b> o okresie $2\\pi/\\omega\\approx${(2 * Math.PI / Math.acos(Math.max(-1, Math.min(1, p1 / (2 * Math.sqrt(-p2)))))).toFixed(1)}$.` : 'pierwiastek podwójny.');
    if (caus) msg += ` $\\rho(1)=\\frac{\\phi_1}{1-\\phi_2}=${(p1 / (1 - p2)).toFixed(3)}$.`;
    I.set(msg);
  }
  upd();
});

Viz('yuleWalker', 'Estymator Yule’a–Walkera w akcji', 'Symulujemy AR(2), liczymy $\\hat\\rho(1),\\hat\\rho(2)$ i rozwiązujemy $\\hat R_2\\hat\\phi=\\hat\\rho_2$.', (root) => {
  const Cc = ctrl(root); let p1 = 0.6, p2 = 0.2, n = 200, seed = newSeed(), cloud = [];
  slider(Cc, 'φ₁', -1.5, 1.5, 0.05, p1, v => { p1 = v; cloud = []; upd(); });
  slider(Cc, 'φ₂', -0.9, 0.9, 0.05, p2, v => { p2 = v; cloud = []; upd(); });
  slider(Cc, 'n', 30, 2000, 10, n, v => { n = v; cloud = []; upd(); });
  btn(Cc, '🎲 Nowa próba', () => { seed = newSeed(); upd(); });
  btn(Cc, '⚡ 300 powtórzeń', () => { cloud = range(300, () => est(simARMA([p1, p2], [], n, 1, RNG(newSeed())))); upd(); });
  const G = grid(root, '1fr 1fr'); const c1 = cv(G, 260), c2 = cv(G, 260); const I = info(root);
  function est(x) { const r = acf(x, 2); const ph = solve([[1, r[1]], [r[1], 1]], [r[1], r[2]]); const g0 = vari(x); return { ph, r, s2: g0 * (1 - ph[0] * r[1] - ph[1] * r[2]) }; }
  function upd() {
    const caus = p1 + p2 < 1 && p2 - p1 < 1 && Math.abs(p2) < 1;
    if (!caus) { I.set('<span class="tag bad">Wybierz parametry w trójkącie przyczynowości</span> (φ₁+φ₂<1, φ₂−φ₁<1, |φ₂|<1).'); return; }
    const x = simARMA([p1, p2], [], n, 1, RNG(seed)), E = est(x);
    plot(c1, { title: 'Próbkowa ACF (kropki) vs teoretyczna (słupki)', series: [{ y: theoACF([p1, p2], [], 15), color: C.teal, type: 'stem' }, { y: acf(x, 15), color: C.amber, type: 'dots', r: 3.5, off: 4 }], ymin: -1, ymax: 1, bands: bandACF(n), xlabel: 'h' });
    plot(c2, { title: 'Oszacowania (φ̂₁, φ̂₂)', xmin: -2, xmax: 2, ymin: -1.1, ymax: 1.1, series: [{ x: [-2, 0, 2, -2], y: [-1, 1, -1, -1], color: C.gray, w: 1 }, { type: 'pts', x: cloud.map(c => c.ph[0]), y: cloud.map(c => c.ph[1]), color: C.vio, r: 2, alpha: 0.6 }], marks: [{ x: p1, y: p2, color: C.teal, r: 6 }, { x: E.ph[0], y: E.ph[1], color: C.amber, r: 5 }], xlabel: 'φ₁' });
    I.set(`$\\begin{pmatrix}1&\\hat\\rho(1)\\\\ \\hat\\rho(1)&1\\end{pmatrix}\\begin{pmatrix}\\hat\\phi_1\\\\ \\hat\\phi_2\\end{pmatrix}=\\begin{pmatrix}\\hat\\rho(1)\\\\ \\hat\\rho(2)\\end{pmatrix}$, gdzie $\\hat\\rho(1)=${E.r[1].toFixed(3)}$, $\\hat\\rho(2)=${E.r[2].toFixed(3)}$ ⇒ $\\hat\\phi_1=${E.ph[0].toFixed(3)}$, $\\hat\\phi_2=${E.ph[1].toFixed(3)}$ (prawda: ${p1}, ${p2}). $\\hat\\sigma^2=\\hat\\gamma(0)(1-\\hat\\phi_1\\hat\\rho(1)-\\hat\\phi_2\\hat\\rho(2))=${E.s2.toFixed(3)}$ (prawda: 1).` + (cloud.length ? ` Fioletowa chmura: ${cloud.length} oszacowań — skupia się wokół prawdy (turkus), tym ciaśniej, im większe $n$.` : ''));
  }
  upd();
});

Viz('pacfResid', 'PACF(2) = korelacja reszt', 'Usuwamy liniowy wpływ $X_{t-1}$ z $X_t$ i $X_{t-2}$, potem korelujemy to, co zostało.', (root, o) => {
  const Cc = ctrl(root); let kind = o.kind || 'ar1', seed = newSeed();
  sel(Cc, 'Proces', [['ar1', 'AR(1), φ = 0.8'], ['ma1', 'MA(1), θ = 0.5']], kind, v => { kind = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const G = grid(root, '1fr 1fr'); const c1 = cv(G, 280), c2 = cv(G, 280); const I = info(root);
  const corr = (a, b) => { const ma = mean(a), mb = mean(b); let s = 0, sa = 0, sb = 0; a.forEach((v, i) => { s += (v - ma) * (b[i] - mb); sa += (v - ma) ** 2; sb += (b[i] - mb) ** 2; }); return s / Math.sqrt(sa * sb); };
  function upd() {
    const n = 1500, x = kind === 'ar1' ? simARMA([0.8], [], n, 1, RNG(seed)) : simARMA([], [0.5], n, 1, RNG(seed));
    const r1 = acf(x, 2)[1];
    const Xt = x.slice(2), Xt1 = x.slice(1, n - 1), Xt2 = x.slice(0, n - 2);
    const U = Xt.map((v, i) => v - r1 * Xt1[i]), V = Xt2.map((v, i) => v - r1 * Xt1[i]);
    const K = 500;
    plot(c1, { title: `(X_{t−2}, X_t): korelacja = ${corr(Xt2, Xt).toFixed(3)}  ← to jest ρ̂(2)`, series: [{ type: 'pts', x: Xt2.slice(0, K), y: Xt.slice(0, K), color: C.amber, r: 2, alpha: 0.6 }], xlabel: 'X_{t−2}' });
    plot(c2, { title: `(V_t, U_t) po usunięciu X_{t−1}: korelacja = ${corr(V, U).toFixed(3)}  ← α̂(2)`, series: [{ type: 'pts', x: V.slice(0, K), y: U.slice(0, K), color: C.teal, r: 2, alpha: 0.6 }], xlabel: 'V_t = X_{t−2} − ρ(1)X_{t−1}' });
    I.set(kind === 'ar1' ? `AR(1): $\\rho(2)=0.64$ — chmura ukośna. Ale po odjęciu $\\rho(1)X_{t-1}$ z obu końców korelacja znika: $\\alpha(2)=\\frac{0.64-0.8^2}{1-0.8^2}=0$. Cała zależność $X_t$ od $X_{t-2}$ szła <b>przez</b> $X_{t-1}$.`
      : `MA(1): $\\rho(2)=0$ — chmura okrągła. A jednak reszty są skorelowane: $\\alpha(2)=\\frac{0-0.4^2}{1-0.4^2}=-\\frac{4}{21}\\approx-0.19$. Odejmując wspólny składnik, sami wprowadzamy zależność.`);
  }
  upd();
});

Viz('pacf', 'ACF i PACF — tablica identyfikacji', 'Wybierz model i porównaj oba wykresy. AR: PACF się urywa. MA: ACF się urywa.', (root, o) => {
  const Cc = ctrl(root); let ph = o.phi || [0.7, 0], th = o.theta || [0, 0], seed = newSeed();
  const sl = [];
  const presets = { 'AR(1)': [[0.7, 0], [0, 0]], 'AR(2)': [[0.5, 0.3], [0, 0]], 'AR(2) osc.': [[1.0, -0.6], [0, 0]], 'MA(1)': [[0, 0], [0.8, 0]], 'MA(2)': [[0, 0], [0.6, 0.4]], 'ARMA(1,1)': [[0.7, 0], [0.5, 0]] };
  Object.keys(presets).forEach(k => btn(Cc, k, () => { [ph, th] = presets[k].map(a => a.slice()); sl[0].set(ph[0]); sl[1].set(ph[1]); sl[2].set(th[0]); sl[3].set(th[1]); upd(); }));
  const C2 = ctrl(root);
  sl.push(slider(C2, 'φ₁', -1.5, 1.5, 0.05, ph[0], v => { ph[0] = v; upd(); }));
  sl.push(slider(C2, 'φ₂', -0.95, 0.95, 0.05, ph[1], v => { ph[1] = v; upd(); }));
  sl.push(slider(C2, 'θ₁', -1.5, 1.5, 0.05, th[0], v => { th[0] = v; upd(); }));
  sl.push(slider(C2, 'θ₂', -1.5, 1.5, 0.05, th[1], v => { th[1] = v; upd(); }));
  btn(C2, '🎲', () => { seed = newSeed(); upd(); });
  const G = grid(root, '1fr 1fr'); const a = cv(G, 220), b = cv(G, 220), c = cv(G, 200), d = cv(G, 200); const I = info(root);
  function upd() {
    const P = ph.slice(), T = th.slice(); while (P.length && !P[P.length - 1]) P.pop(); while (T.length && !T[T.length - 1]) T.pop();
    const caus = roots2(1, -ph[0], -ph[1]).every(z => cabs(z) > 1);
    if (!caus) { I.set('<span class="tag bad">Φ ma pierwiastek w kole jednostkowym — brak rozwiązania przyczynowego.</span> Zmień φ.'); return; }
    const rt = theoACF(P, T, 20), pt = pacfFromAcf(rt, 20), n = 500, x = simARMA(P, T, n, 1, RNG(seed)), rs = acf(x, 20), ps = pacfFromAcf(rs, 20);
    const st = (y, col) => ({ y: y.map((v, i) => i ? v : NaN), color: col, type: 'stem' });
    plot(a, { title: 'ACF teoretyczna ρ(h)', series: [st(rt, C.teal)], ymin: -1, ymax: 1, xlabel: 'h' });
    plot(b, { title: 'PACF teoretyczna α(h)', series: [st(pt, C.vio)], ymin: -1, ymax: 1, xlabel: 'h' });
    plot(c, { title: 'ACF próbkowa (n=500)', series: [st(rs, C.amber)], ymin: -1, ymax: 1, bands: bandACF(n) });
    plot(d, { title: 'PACF próbkowa', series: [st(ps, C.pink)], ymin: -1, ymax: 1, bands: bandACF(n) });
    const p = P.length, q = T.length;
    const name = !p && !q ? 'biały szum' : !q ? `AR(${p})` : !p ? `MA(${q})` : `ARMA(${p},${q})`;
    const hint = !p && !q ? 'Obie funkcje zerowe dla h ≥ 1.' : !q ? `ACF gaśnie stopniowo, <b>PACF urywa się po h = ${p}</b>.` : !p ? `<b>ACF urywa się po h = ${q}</b>, PACF gaśnie stopniowo.` : 'Obie funkcje gasną stopniowo — żadna się nie urywa.';
    const invert = roots2(1, th[0], th[1]).every(z => cabs(z) > 1);
    I.set(`Model: <b>${name}</b>. ${hint} ${invert ? '' : '<span class="tag mid">część MA nieodwracalna</span>'}`);
  }
  upd();
});

Viz('impulse', 'Reakcja na impuls ψⱼ w ARMA(1,1)', 'Dwa przebiegi różniące się tylko jednym zakłóceniem. Ich różnica to $\\psi_j$.', (root, o) => {
  const Cc = ctrl(root); let phi = 0.8, th = 0, seed = newSeed();
  const s1 = slider(Cc, 'φ', -0.95, 0.95, 0.05, phi, v => { phi = v; upd(); });
  const s2 = slider(Cc, 'θ', -1, 1, 0.05, th, v => { th = v; upd(); });
  [['A: θ=0', 0.8, 0], ['B: θ=−0.75', 0.8, -0.75], ['C: θ=−0.8', 0.8, -0.8]].forEach(([t, a, b]) => btn(Cc, t, () => { phi = a; th = b; s1.set(a); s2.set(b); upd(); }));
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const G = grid(root, '1.4fr 1fr'); const c1 = cv(G, 260), c2 = cv(G, 260); const I = info(root);
  function upd() {
    const n = 70, t0 = 25, R = RNG(seed), e = noise(n, 1, R), es = e.slice(); es[t0] += 3;
    const run = ee => { const x = [ee[0]]; for (let t = 1; t < n; t++) x.push(phi * x[t - 1] + ee[t] + th * ee[t - 1]); return x; };
    const x = run(e), xs = run(es);
    plot(c1, { title: 'X_t (szary) i X*_t z impulsem +3 w chwili t=25 (żółty)', series: [{ y: x, color: C.gray, w: 1.5 }, { y: xs, color: C.amber, w: 1.8 }], vl: [{ x: t0, color: C.red }] });
    const ps = psiW([phi], [th], 12);
    plot(c2, { title: 'ψ_j = (X*_{t+j} − X_{t+j}) / 3', series: [{ y: ps, color: C.teal, type: 'stem' }], zero: true, ymin: Math.min(-0.2, ...ps) - 0.05, ymax: 1.1, xlabel: 'j' });
    I.set(`$\\psi_0=1$, $\\psi_j=(\\phi+\\theta)\\phi^{j-1}$: $\\psi_1=${(phi + th).toFixed(3)}$, $\\psi_2=${((phi + th) * phi).toFixed(3)}$, $\\psi_3=${((phi + th) * phi * phi).toFixed(3)}$. Suma $\\phi+\\theta$ mówi, jak silna jest reakcja po 1 kroku; $\\phi$ — jak szybko potem gaśnie.` + (Math.abs(phi + th) < 1e-9 ? ' <b>φ+θ=0: wspólny pierwiastek, proces to biały szum!</b>' : ''));
  }
  upd();
});

/* =========================================================
   MINI-GRA: DETEKTYW MODELI
   ========================================================= */
function renderDetective(app) {
  app.appendChild(h('h1', null, '🕵️ Detektyw modeli'));
  app.appendChild(h('p', { style: 'color:var(--tx2)', html: 'Pokazujemy realizację (n = 400), jej próbkową ACF i PACF. Zgadnij, z jakiego modelu pochodzi. Ściąga: <b>AR(p)</b> — PACF urywa się po p; <b>MA(q)</b> — ACF urywa się po q; <b>ARMA</b> — obie gasną; <b>biały szum</b> — wszystko w paśmie.' }));
  const head = h('div', { cls: 'gamehead' }); app.appendChild(head);
  const v = h('div', { cls: 'viz' }); app.appendChild(v);
  const c0 = cv(v, 170); const G = grid(v, '1fr 1fr'); const ca = cv(G, 220), cp = cv(G, 220);
  const ans = h('div', { cls: 'answers' }); v.appendChild(ans);
  const fb = h('div', { cls: 'fb' }); v.appendChild(fb);
  const nextB = h('button', { cls: 'big', style: 'margin-top:12px;display:none', onclick: () => newRound() }, 'Następna zagadka →'); v.appendChild(nextB);
  let score = 0, streak = 0, rounds = 0, cur;
  const opts = ['Biały szum', 'AR(1)', 'AR(2)', 'MA(1)', 'MA(2)', 'ARMA(1,1)'];
  const rs = (a, b) => a + Math.random() * (b - a), sgn = () => Math.random() < 0.5 ? -1 : 1;
  function gen() {
    const k = opts[Math.floor(Math.random() * opts.length)];
    let p = [], q = [];
    if (k === 'AR(1)') p = [sgn() * rs(0.55, 0.9)];
    if (k === 'AR(2)') { do { p = [rs(-1.2, 1.4), rs(-0.8, -0.35) * (Math.random() < 0.35 ? -0.6 : 1)]; } while (!(p[0] + p[1] < 0.95 && p[1] - p[0] < 0.95 && Math.abs(p[1]) < 0.95 && Math.abs(p[1]) > 0.3)); }
    if (k === 'MA(1)') q = [sgn() * rs(0.6, 0.95)];
    if (k === 'MA(2)') q = [sgn() * rs(0.4, 0.9), sgn() * rs(0.5, 0.85)];
    if (k === 'ARMA(1,1)') { p = [sgn() * rs(0.6, 0.85)]; q = [Math.sign(p[0]) * rs(0.4, 0.8)]; }
    return { k, p, q };
  }
  function hud() { head.innerHTML = `<span class="pill">Punkty: <b>${score}</b> / ${rounds}</span><span class="pill">Seria: <b>${streak}</b> 🔥</span><span class="pill">Rekord serii: <b>${S.best || 0}</b></span>`; }
  function newRound() {
    cur = gen(); fb.className = 'fb'; nextB.style.display = 'none';
    const n = 400, x = simARMA(cur.p, cur.q, n, 1, RNG(newSeed())), r = acf(x, 20), pa = pacfFromAcf(r, 20);
    cur.x = x;
    plot(c0, { title: 'Realizacja x_t', series: [{ y: x.slice(0, 250), color: C.amber, w: 1.1 }] });
    const st = (y, col) => ({ y: y.map((v, i) => i ? v : NaN), color: col, type: 'stem' });
    plot(ca, { title: 'Próbkowa ACF', series: [st(r, C.teal)], ymin: -1, ymax: 1, bands: bandACF(n), xlabel: 'h' });
    plot(cp, { title: 'Próbkowa PACF', series: [st(pa, C.vio)], ymin: -1, ymax: 1, bands: bandACF(n), xlabel: 'h' });
    ans.innerHTML = '';
    opts.forEach(o => { const b = h('button', { cls: 'opt' }, o); b.onclick = () => answer(o, b); ans.appendChild(b); });
    hud();
  }
  function answer(o, b) {
    ans.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.textContent === cur.k) x.classList.add('ok'); });
    rounds++;
    const par = [cur.p.length ? 'φ = (' + cur.p.map(v => v.toFixed(2)).join(', ') + ')' : '', cur.q.length ? 'θ = (' + cur.q.map(v => v.toFixed(2)).join(', ') + ')' : ''].filter(Boolean).join(', ');
    if (o === cur.k) { score++; streak++; if (streak > (S.best || 0)) { S.best = streak; save(); } addXP(8, '— trafienie!'); fb.className = 'fb show ok'; fb.innerHTML = `✅ Tak! To był <b>${cur.k}</b> ${par ? '(' + par + ')' : ''}.`; }
    else { b.classList.add('bad'); streak = 0; fb.className = 'fb show bad'; fb.innerHTML = `❌ To był <b>${cur.k}</b> ${par ? '(' + par + ')' : ''}. Porównaj, która funkcja się urywa (ACF ⇒ MA, PACF ⇒ AR), a która gaśnie. Pamiętaj też, że ok. 5% słupków może przypadkiem wyjść poza pasmo.`; }
    nextB.style.display = 'inline-block'; hud();
  }
  newRound();
}
