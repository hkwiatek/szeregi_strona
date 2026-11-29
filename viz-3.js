'use strict';
/* =========================================================
   WIZUALIZACJE: narzędzia matematyczne + praktyczne sprawdzanie urywania
   ========================================================= */

Viz('doubleSum', 'Jak zwija się podwójna suma kowariancji (MA)', 'Każda kratka to składnik $\\theta_j\\theta_k\\,\\mathrm{Cov}(e_{t+h-j},e_{t-k})$. Świecą tylko te, gdzie indeksy czasu są równe.', (root, o) => {
  const Cc = ctrl(root); let q = o.q ?? 2, hh = o.h ?? 1;
  slider(Cc, 'Rząd q', 1, 5, 1, q, v => { q = v; upd(); });
  slider(Cc, 'Opóźnienie h', 0, 6, 1, hh, v => { hh = v; upd(); });
  const c1 = cv(root, 360); const I = info(root);
  function upd() {
    plot(c1, { custom: (g, W, H) => {
      const n = q + 1, cell = Math.min((W - 170) / n, (H - 90) / n, 70), x0 = 150, y0 = 60;
      g.font = '600 12.5px system-ui'; g.fillStyle = '#cbd5f5'; g.textAlign = 'left';
      g.fillText(`γ(${hh}) = Σ_j Σ_k θ_j θ_k · Cov(e_{t+${hh}−j}, e_{t−k})`, 10, 18);
      g.font = '11.5px system-ui'; g.fillStyle = '#7a86b3';
      g.fillText('k →  (szok z X_t)', x0, y0 - 28); g.save(); g.translate(18, y0 + n * cell / 2 + 40); g.rotate(-Math.PI / 2); g.fillText('j →  (szok z X_{t+h})', 0, 0); g.restore();
      for (let k = 0; k < n; k++) { g.fillStyle = '#a9b4dc'; g.textAlign = 'center'; g.fillText(`k=${k}: e_{t−${k}}`, x0 + k * cell + cell / 2, y0 - 8); }
      for (let j = 0; j < n; j++) { g.fillStyle = '#a9b4dc'; g.textAlign = 'right'; g.fillText(`j=${j}: e_{t${hh - j >= 0 ? '+' : '−'}${Math.abs(hh - j)}}`, x0 - 8, y0 + j * cell + cell / 2 + 4); }
      for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
        const on = (hh - j) === -k, x = x0 + k * cell, y = y0 + j * cell;
        g.fillStyle = on ? 'rgba(94,234,212,.85)' : 'rgba(255,255,255,.04)'; g.fillRect(x + 2, y + 2, cell - 4, cell - 4);
        g.strokeStyle = 'rgba(255,255,255,.12)'; g.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
        g.fillStyle = on ? '#04211d' : '#56608a'; g.textAlign = 'center'; g.font = (on ? '700 ' : '') + '12px system-ui';
        g.fillText(on ? 'σ²' : '0', x + cell / 2, y + cell / 2 + 4);
      }
    } });
    const terms = range(q + 1).filter(j => j - hh >= 0 && j - hh <= q).map(j => `\\theta_{${j}}\\theta_{${j - hh}}`);
    I.set(`Kratka $(j,k)$ jest niezerowa tylko gdy <b>ten sam moment czasu</b>: $t+h-j=t-k\\iff k=j-h$ (bo dla białego szumu $\\mathrm{Cov}(e_a,e_b)=\\sigma^2$ gdy $a=b$, a $0$ gdy $a\\ne b$). To jest jedna „przekątna” przesunięta o $h$. ` +
      (terms.length ? `Zostaje: $\\gamma(${hh})=\\sigma^2\\big(${terms.join('+')}\\big)$, gdzie $\\theta_0=1$.` : `<b>Żadna kratka nie świeci</b> — przekątna „wyjechała” poza kwadrat, bo $h=${hh}>q=${q}$. Dlatego $\\gamma(${hh})=0$: <b>ACF urywa się po q</b>.`));
  }
  upd();
});

Viz('powerSeries', 'Szereg potęgowy 1/(1 − z/a): kiedy współczynniki są sumowalne?', 'Pierwiastek mianownika w punkcie $a$. Współczynniki rozwinięcia to $a^{-j}$ — maleją tylko gdy $|a|>1$.', (root) => {
  const Cc = ctrl(root); let a = 2;
  slider(Cc, 'Położenie pierwiastka a', -3, 3, 0.05, a, v => { a = Math.abs(v) < 0.2 ? (v < 0 ? -0.2 : 0.2) : v; upd(); });
  const G2 = grid(root, '1.4fr 1fr'); const c1 = cv(G2, 240), c2 = cv(G2, 240); const c3 = cv(root, 170); const I = info(root);
  function upd() {
    const N = 30, cf = range(N, j => Math.pow(a, -j)), ps = cumsum(cf.map(Math.abs));
    plot(c1, { title: 'Współczynniki c_j = a^{−j}', series: [{ y: cf, color: Math.abs(a) > 1 ? C.teal : C.red, type: 'stem' }], zero: true, ylim: [-20, 20], xlabel: 'j' });
    plotRoots(c2, [{ re: a, im: 0 }], 'Pierwiastek mianownika: z = a');
    plot(c3, { title: 'Sumy częściowe Σ|c_j|', series: [{ y: ps, color: C.amber }], ylim: [0, 60], hl: Math.abs(a) > 1 ? [{ y: 1 / (1 - 1 / Math.abs(a)), color: C.teal }] : [], xlabel: 'liczba wyrazów' });
    I.set(Math.abs(a) > 1
      ? `<span class="tag ok">|a| = ${Math.abs(a).toFixed(2)} > 1</span> Współczynniki maleją geometrycznie jak $(1/|a|)^j$, a $\\sum|c_j|=\\frac{1}{1-1/|a|}=${(1 / (1 - 1 / Math.abs(a))).toFixed(3)}$ (turkusowa linia) — <b>skończone</b>. Im dalej pierwiastek od koła, tym szybciej współczynniki gasną. Tak właśnie działa $\\psi_j$ w AR i $\\pi_j$ w MA.`
      : `<span class="tag bad">|a| = ${Math.abs(a).toFixed(2)} ≤ 1</span> Współczynniki <b>nie maleją</b> (lub rosną), suma $\\sum|c_j|$ ucieka do nieskończoności. Filtru $1/(1-B/a)$ nie da się zbudować z przeszłości — dlatego żądamy pierwiastków poza kołem jednostkowym.`);
  }
  upd();
});

Viz('complexPowers', 'Potęgi liczby zespolonej → tłumione oscylacje', 'Ciąg $\\lambda^h$ dla $\\lambda=re^{i\\omega}$ kręci się po spirali; jego część rzeczywista to tłumiony cosinus.', (root) => {
  const Cc = ctrl(root); let rr = 0.85, om = 0.6;
  slider(Cc, 'moduł r', 0.3, 1.1, 0.01, rr, v => { rr = v; upd(); });
  slider(Cc, 'kąt ω', 0, 3.14, 0.02, om, v => { om = v; upd(); });
  const G2 = grid(root, '1fr 1.4fr'); const c1 = cv(G2, 280), c2 = cv(G2, 280); const I = info(root);
  function upd() {
    const N = 30, re = range(N, hh => Math.pow(rr, hh) * Math.cos(hh * om)), im = range(N, hh => Math.pow(rr, hh) * Math.sin(hh * om));
    plot(c1, { custom: (g, W, H) => {
      const cx = W / 2, cy = H / 2 + 6, s = Math.min(W, H - 30) / 2.6;
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(8, cy); g.lineTo(W - 8, cy); g.moveTo(cx, 20); g.lineTo(cx, H - 4); g.stroke();
      g.strokeStyle = C.amber; g.setLineDash([5, 4]); g.beginPath(); g.arc(cx, cy, s, 0, 7); g.stroke(); g.setLineDash([]);
      g.strokeStyle = C.vio; g.beginPath(); re.forEach((v, i) => { const x = cx + v * s, y = cy - im[i] * s; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
      re.forEach((v, i) => { g.fillStyle = i ? C.teal : C.amber; g.beginPath(); g.arc(cx + v * s, cy - im[i] * s, i ? 3 : 5, 0, 7); g.fill(); });
      g.fillStyle = '#cbd5f5'; g.font = '600 12.5px system-ui'; g.fillText('λ^h na płaszczyźnie zespolonej', 8, 15);
    } });
    plot(c2, { title: 'Re(λ^h) = r^h cos(hω)', series: [{ y: re, color: C.teal, type: 'stem' }, { y: range(N, hh => Math.pow(rr, hh)), color: C.gray, dash: [4, 4], label: '±r^h' }, { y: range(N, hh => -Math.pow(rr, hh)), color: C.gray, dash: [4, 4] }], zero: true, ylim: [-3, 3], xlabel: 'h' });
    I.set(`$\\lambda=re^{i\\omega}=r(\\cos\\omega+i\\sin\\omega)$, więc $\\lambda^h=r^he^{ih\\omega}$: <b>moduł mnoży się</b> przez $r$ w każdym kroku, a <b>kąt dodaje</b> o $\\omega$. Punkt kręci się (oscylacja, okres $2\\pi/\\omega\\approx${om > 0.01 ? (2 * Math.PI / om).toFixed(1) : '∞'}$ kroków) i ${rr < 1 ? 'zbliża się do zera (tłumienie)' : rr > 1 ? '<b>oddala się</b> — eksplozja' : 'kręci po okręgu bez tłumienia'}. Część rzeczywista to dokładnie kształt ACF procesu AR(2) z pierwiastkami zespolonymi.`);
  }
  upd();
});

Viz('cutoff', 'Praktyczne sprawdzanie: gdzie urywa się ACF / PACF?', 'Próbkowa funkcja + właściwe pasmo ufności + tabela decyzji lag po lagu.', (root, o) => {
  const Cc = ctrl(root); let kind = o.kind || 'ma2', mode = o.mode || 'acf', n = 300, seed = newSeed();
  const procs = { wn: ['Biały szum', [], []], ma1: ['MA(1) θ=0.7', [], [0.7]], ma2: ['MA(2) θ=(0.6, 0.5)', [], [0.6, 0.5]], ar1: ['AR(1) φ=0.7', [0.7], []], ar2: ['AR(2) φ=(0.5, 0.3)', [0.5, 0.3], []], arma: ['ARMA(1,1) φ=0.6, θ=0.4', [0.6], [0.4]] };
  sel(Cc, 'Proces', Object.entries(procs).map(([k, v]) => [k, v[0]]), kind, v => { kind = v; upd(); });
  toggleGroup(Cc, 'Funkcja', [['acf', 'ACF'], ['pacf', 'PACF']], mode, v => { mode = v; upd(); });
  slider(Cc, 'n', 60, 2000, 20, n, v => { n = v; upd(); });
  btn(Cc, '🎲 Nowa próba', () => { seed = newSeed(); upd(); });
  const c1 = cv(root, 270); const T = h('div', { style: 'overflow-x:auto' }); root.appendChild(T); const I = info(root);
  function upd() {
    const [, ph, th] = procs[kind], L = 20, x = simARMA(ph, th, n, 1, RNG(seed)), r = acf(x, L), pa = pacfFromAcf(r, L);
    const v = mode === 'acf' ? r : pa;
    const band = range(L + 1, hh => {
      if (!hh) return NaN;
      if (mode === 'pacf') return 1.96 / Math.sqrt(n);
      let s = 1; for (let j = 1; j < hh; j++) s += 2 * r[j] * r[j]; return 1.96 * Math.sqrt(s / n);
    });
    plot(c1, { title: mode === 'acf' ? 'Próbkowa ACF; pasmo Bartletta dla MA (rośnie z h) i przerywane ±1.96/√n' : 'Próbkowa PACF; pasmo ±1.96/√n', series: [
      { y: null, lo: band.map(b => -b), hi: band, color: C.blue, alpha: 0.16 },
      { y: v.map((val, i) => i && Math.abs(val) > band[i] ? val : NaN), color: C.red, type: 'stem', r: 4 },
      { y: v.map((val, i) => i && Math.abs(val) <= band[i] ? val : NaN), color: C.teal, type: 'stem' }],
      hl: [{ y: 1.96 / Math.sqrt(n), color: C.gray }, { y: -1.96 / Math.sqrt(n), color: C.gray }], ymin: -1, ymax: 1, xmin: 0.5, xmax: L + 0.5, xlabel: 'h' });
    const out = range(L + 1, i => i && Math.abs(v[i]) > band[i]);
    let k = 0; for (let c = 0; c <= L; c++) { const rest = out.slice(c + 1).filter(Boolean).length; if ((c === 0 || out[c]) && rest <= 1) { k = c; break; } }
    T.innerHTML = '<table class="t" style="font-size:13px"><tr><th>h</th>' + range(12, i => `<th>${i + 1}</th>`).join('') + '</tr><tr><td>wartość</td>' + range(12, i => `<td>${v[i + 1].toFixed(2)}</td>`).join('') + '</tr><tr><td>granica</td>' + range(12, i => `<td>±${band[i + 1].toFixed(2)}</td>`).join('') + '</tr><tr><td>poza?</td>' + range(12, i => `<td>${out[i + 1] ? '<span class="tag bad">TAK</span>' : '—'}</td>`).join('') + '</tr></table>';
    const truth = mode === 'acf' ? (ph.length ? 'nie urywa się (gaśnie), bo jest część AR' : `urywa się po q = ${th.length}`) : (th.length ? 'nie urywa się (gaśnie), bo jest część MA' : `urywa się po p = ${ph.length}`);
    I.set(`<b>Odczyt z próby:</b> ostatni „wystający” lag, po którym (prawie) wszystko leży w paśmie: <b>${k}</b> → sugerowany ${mode === 'acf' ? 'rząd MA: q̂' : 'rząd AR: p̂'} = ${k}. <b>Prawda teoretyczna:</b> ${mode.toUpperCase()} ${truth}.` +
      (mode === 'acf' ? ' Pasmo Bartletta przy lagu $h$: $\\pm1.96\\sqrt{\\frac{1}{n}\\big(1+2\\sum_{j=1}^{h-1}\\hat\\rho^2(j)\\big)}$ — tak wygląda prawdziwa wariancja $\\hat\\rho(h)$, <i>jeśli</i> proces jest MA(h−1).' : ' Dla AR(p) próbkowe $\\hat\\alpha(h)$ przy $h>p$ mają w przybliżeniu rozkład $N(0,1/n)$, więc pasmo $\\pm1.96/\\sqrt n$ jest tu właściwe.'));
  }
  upd();
});

Viz('cauchySchwarz', 'Korelacja jako kąt: skąd |ρ| ≤ 1?', 'Chmura punktów (U, V) i prosta tU. Wariancja reszty $V - tU$ nie może być ujemna.', (root) => {
  const Cc = ctrl(root); let rho = 0.6, seed = newSeed();
  slider(Cc, 'prawdziwa korelacja', -1, 1, 0.05, rho, v => { rho = v; upd(); });
  btn(Cc, '🎲', () => { seed = newSeed(); upd(); });
  const G2 = grid(root, '1fr 1fr'); const c1 = cv(G2, 260), c2 = cv(G2, 260); const I = info(root);
  function upd() {
    const R = RNG(seed), N = 400, U = noise(N, 1, R), V = U.map(u => rho * u + Math.sqrt(Math.max(0, 1 - rho * rho)) * R.g());
    const cuv = mean(U.map((u, i) => u * V[i])), vu = mean(U.map(u => u * u)), vv = mean(V.map(x => x * x));
    const ts = range(81, i => -2 + i * 0.05);
    plot(c1, { title: 'Chmura (U, V)', series: [{ type: 'pts', x: U, y: V, color: C.amber, r: 2, alpha: 0.6 }, { x: [-3, 3], y: [-3 * cuv / vu, 3 * cuv / vu], color: C.teal, w: 2, label: 'najlepsza prosta' }], xmin: -3, xmax: 3, ymin: -3, ymax: 3, xlabel: 'U' });
    plot(c2, { title: 'f(t) = E[(V − tU)²] ≥ 0 dla każdego t', series: [{ x: ts, y: ts.map(t => vv - 2 * t * cuv + t * t * vu), color: C.vio, w: 2.2 }], zero: true, xlabel: 't' });
    I.set(`$f(t)=E[V^2]-2t\\,E[UV]+t^2E[U^2]$ to parabola, która <b>nigdy nie schodzi pod zero</b> (bo to wartość oczekiwana kwadratu). Parabola $\\ge0$ ⇒ wyróżnik $\\le0$: $4E[UV]^2-4E[U^2]E[V^2]\\le0$, czyli $|E[UV]|\\le\\sqrt{E U^2}\\sqrt{E V^2}$. Tutaj: $|${cuv.toFixed(3)}|\\le\\sqrt{${vu.toFixed(3)}\\cdot${vv.toFixed(3)}}=${Math.sqrt(vu * vv).toFixed(3)}$. Przy $|\\rho|=1$ parabola dotyka zera — chmura leży idealnie na prostej.`);
  }
  upd();
});
