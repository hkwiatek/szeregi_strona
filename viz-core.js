'use strict';
/* =========================================================
   RDZEŃ WIZUALIZACJI: losowanie, statystyka, wykresy, kontrolki
   ========================================================= */
const C = { blue: '#60a5fa', amber: '#fbbf24', green: '#34d399', red: '#f87171', vio: '#a78bfa', pink: '#f472b6', gray: '#94a3b8', teal: '#5eead4', white: '#e6ebff', orange: '#fb923c' };

/* ---------- losowanie ---------- */
function RNG(seed) {
  let a = (seed >>> 0) || 1;
  const u = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let spare = null;
  const g = () => {
    if (spare !== null) { const s = spare; spare = null; return s; }
    let x, y, q; do { x = 2 * u() - 1; y = 2 * u() - 1; q = x * x + y * y; } while (q >= 1 || q === 0);
    const f = Math.sqrt(-2 * Math.log(q) / q); spare = y * f; return x * f;
  };
  return { u, g };
}
const newSeed = () => Math.floor(Math.random() * 1e9);
const range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i));
const noise = (n, s, R) => range(n, () => s * R.g());
const cumsum = a => { let s = 0; return a.map(v => (s += v)); };
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const vari = a => { const m = mean(a); return a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length; };
const fmt = (v, d = 3) => (v === undefined || v === null || isNaN(v)) ? '—' : (+v).toFixed(d).replace(/\.?0+$/, m => m.includes('.') ? '' : m).replace('-0', '0') || '0';
const f3 = v => (isNaN(v) ? '—' : (Math.abs(v) < 5e-4 ? '0.000' : v.toFixed(3)));

function simARMA(phi, theta, n, sig = 1, R, burn = 300) {
  const N = n + burn, x = new Array(N).fill(0), e = noise(N, sig, R);
  for (let t = 0; t < N; t++) {
    let v = e[t];
    for (let i = 0; i < phi.length; i++) if (t - i - 1 >= 0) v += phi[i] * x[t - i - 1];
    for (let j = 0; j < theta.length; j++) if (t - j - 1 >= 0) v += theta[j] * e[t - j - 1];
    x[t] = v;
  }
  return x.slice(burn);
}
function acf(x, L) {
  const n = x.length, m = mean(x);
  const c = h => { let s = 0; for (let t = 0; t < n - h; t++) s += (x[t + h] - m) * (x[t] - m); return s / n; };
  const c0 = c(0);
  return range(L + 1, h => c(h) / c0);
}
function pacfFromAcf(rho, L) {
  const out = [1]; let phi = [];
  for (let k = 1; k <= L; k++) {
    let num = rho[k], den = 1;
    for (let j = 1; j < k; j++) { num -= phi[j - 1] * rho[k - j]; den -= phi[j - 1] * rho[j]; }
    const kk = num / den, np = [];
    for (let j = 1; j < k; j++) np.push(phi[j - 1] - kk * phi[k - j - 1]);
    np.push(kk); phi = np; out.push(kk);
  }
  return out;
}
function psiW(phi, theta, N) {
  const p = [1];
  for (let k = 1; k <= N; k++) {
    let v = k <= theta.length ? theta[k - 1] : 0;
    for (let i = 1; i <= Math.min(phi.length, k); i++) v += phi[i - 1] * p[k - i];
    p.push(v);
  }
  return p;
}
function theoACVF(phi, theta, L, sig2 = 1) {
  const M = 1500, ps = psiW(phi, theta, M + L);
  return range(L + 1, hh => { let s = 0; for (let j = 0; j < M; j++) s += ps[j] * ps[j + hh]; return sig2 * s; });
}
function theoACF(phi, theta, L) { const g = theoACVF(phi, theta, L); return g.map(v => v / g[0]); }
/* pierwiastki wielomianu c0 + c1 z + c2 z^2 */
function roots2(c0, c1, c2) {
  if (Math.abs(c2) < 1e-12) { if (Math.abs(c1) < 1e-12) return []; return [{ re: -c0 / c1, im: 0 }]; }
  const D = c1 * c1 - 4 * c2 * c0;
  if (D >= 0) { const s = Math.sqrt(D); return [{ re: (-c1 - s) / (2 * c2), im: 0 }, { re: (-c1 + s) / (2 * c2), im: 0 }]; }
  const s = Math.sqrt(-D); return [{ re: -c1 / (2 * c2), im: -s / (2 * c2) }, { re: -c1 / (2 * c2), im: s / (2 * c2) }];
}
const cabs = z => Math.hypot(z.re, z.im);
function solve(A, b) { // eliminacja Gaussa z wyborem elementu
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    [M[c], M[p]] = [M[p], M[c]];
    const d = M[c][c]; if (Math.abs(d) < 1e-14) continue;
    for (let i = 0; i < n; i++) if (i !== c) { const f = M[i][c] / d; if (f) for (let j = c; j <= n; j++) M[i][j] -= f * M[c][j]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
/* chi-kwadrat: dystrybuanta i kwantyl */
function gammaln(x) { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; for (const v of c) s += v / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
function gammaP(a, x) {
  if (x <= 0) return 0;
  if (x < a + 1) { let ap = a, sum = 1 / a, del = sum; for (let n = 0; n < 300; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-12) break; } return sum * Math.exp(-x + a * Math.log(x) - gammaln(a)); }
  let b = x + 1 - a, c = 1e300, d = 1 / b, hh = d;
  for (let i = 1; i < 300; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; hh *= del; if (Math.abs(del - 1) < 1e-12) break; }
  return 1 - Math.exp(-x + a * Math.log(x) - gammaln(a)) * hh;
}
const chi2cdf = (x, k) => gammaP(k / 2, x / 2);
function chi2q(p, k) { let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (chi2cdf(m, k) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
function normcdf(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }

/* ---------- wykresy ---------- */
const PLOTS = new Set();
function cv(parent, hgt = 200) { const c = document.createElement('canvas'); c.className = 'plot'; c.style.height = hgt + 'px'; parent.appendChild(c); return c; }
function plot(c, o) { c._o = o; PLOTS.add(c); draw(c); }
let _rz; window.addEventListener('resize', () => { clearTimeout(_rz); _rz = setTimeout(() => PLOTS.forEach(draw), 80); });
function niceTicks(a, b, n = 5) {
  if (!(b > a)) { b = a + 1; }
  const span = b - a, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const st = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0) || mag * 10;
  const out = []; for (let v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) out.push(+v.toFixed(10));
  return out;
}
function draw(c) {
  if (!c.isConnected) { PLOTS.delete(c); return; }
  const o = c._o, dpr = window.devicePixelRatio || 1;
  const W = c.clientWidth || 600, H = c.clientHeight || 200;
  c.width = W * dpr; c.height = H * dpr;
  const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  if (o.custom) { o.custom(g, W, H); return; }
  const P = { l: 46, r: 12, t: o.title ? 24 : 10, b: o.xlabel ? 34 : 22 };
  let xs = [], ys = [];
  o.series.forEach(s => {
    const ya = s.y || [];
    ya.forEach((v, i) => { if (isFinite(v)) { ys.push(v); xs.push(s.x ? s.x[i] : i + (s.x0 || 0)); } });
    if (s.lo) s.lo.forEach((v, i) => { if (isFinite(v)) ys.push(v, s.hi[i]); });
  });
  (o.hl || []).forEach(l => ys.push(l.y));
  if (o.zero) ys.push(0);
  let xmin = o.xmin ?? Math.min(...xs), xmax = o.xmax ?? Math.max(...xs);
  let ymin = o.ymin ?? Math.min(...ys), ymax = o.ymax ?? Math.max(...ys);
  if (!isFinite(xmin)) { xmin = 0; xmax = 1; } if (!isFinite(ymin)) { ymin = 0; ymax = 1; }
  if (xmax === xmin) xmax = xmin + 1;
  if (ymax === ymin) { ymax += 1; ymin -= 1; }
  if (o.ymin === undefined && o.ymax === undefined) { const pd = (ymax - ymin) * 0.06; ymin -= pd; ymax += pd; }
  if (o.ylim) { ymin = Math.max(ymin, o.ylim[0]); ymax = Math.min(ymax, o.ylim[1]); }
  const X = x => P.l + (x - xmin) / (xmax - xmin) * (W - P.l - P.r);
  const Y = y => H - P.b - (y - ymin) / (ymax - ymin) * (H - P.t - P.b);
  c._X = X; c._Y = Y; c._inv = { xmin, xmax, ymin, ymax, P, W, H };
  // siatka
  g.font = '11px system-ui'; g.fillStyle = '#7a86b3'; g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 1;
  niceTicks(ymin, ymax, Math.max(2, Math.round(H / 50))).forEach(v => { const y = Y(v); g.beginPath(); g.moveTo(P.l, y); g.lineTo(W - P.r, y); g.stroke(); g.textAlign = 'right'; g.fillText(+v.toFixed(4), P.l - 5, y + 4); });
  niceTicks(xmin, xmax, Math.max(2, Math.round(W / 90))).forEach(v => { const x = X(v); g.beginPath(); g.moveTo(x, P.t); g.lineTo(x, H - P.b); g.stroke(); g.textAlign = 'center'; g.fillText(+v.toFixed(4), x, H - P.b + 14); });
  if (ymin < 0 && ymax > 0) { g.strokeStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(P.l, Y(0)); g.lineTo(W - P.r, Y(0)); g.stroke(); }
  if (o.title) { g.fillStyle = '#cbd5f5'; g.font = '600 12.5px system-ui'; g.textAlign = 'left'; g.fillText(o.title, P.l, 15); }
  if (o.xlabel) { g.fillStyle = '#7a86b3'; g.font = '11px system-ui'; g.textAlign = 'center'; g.fillText(o.xlabel, (W + P.l) / 2, H - 4); }
  g.save(); g.beginPath(); g.rect(P.l, P.t - 2, W - P.l - P.r, H - P.t - P.b + 4); g.clip();
  (o.bands || []).forEach(bd => { g.fillStyle = bd.color || 'rgba(96,165,250,.12)'; g.fillRect(P.l, Y(bd.hi), W - P.l - P.r, Y(bd.lo) - Y(bd.hi)); });
  (o.hl || []).forEach(l => { g.strokeStyle = l.color || '#94a3b8'; g.setLineDash(l.dash || [5, 4]); g.lineWidth = l.w || 1.2; g.beginPath(); g.moveTo(P.l, Y(l.y)); g.lineTo(W - P.r, Y(l.y)); g.stroke(); g.setLineDash([]); });
  (o.vl || []).forEach(l => { g.strokeStyle = l.color || '#94a3b8'; g.setLineDash(l.dash || [5, 4]); g.lineWidth = l.w || 1.2; g.beginPath(); g.moveTo(X(l.x), P.t); g.lineTo(X(l.x), H - P.b); g.stroke(); g.setLineDash([]); });
  o.series.forEach(s => {
    const xv = i => s.x ? s.x[i] : i + (s.x0 || 0);
    g.strokeStyle = s.color || C.blue; g.fillStyle = s.color || C.blue; g.lineWidth = s.w || 1.6; g.globalAlpha = s.alpha ?? 1;
    g.setLineDash(s.dash || []);
    const t = s.type || 'line';
    if (s.lo) {
      g.beginPath(); let st = false;
      s.lo.forEach((v, i) => { if (isFinite(v)) { st ? g.lineTo(X(xv(i)), Y(v)) : g.moveTo(X(xv(i)), Y(v)); st = true; } });
      for (let i = s.hi.length - 1; i >= 0; i--) if (isFinite(s.hi[i])) g.lineTo(X(xv(i)), Y(s.hi[i]));
      g.closePath(); g.globalAlpha = s.alpha ?? 0.18; g.fill(); g.globalAlpha = 1;
    }
    if (!s.y) { g.globalAlpha = 1; return; }
    if (t === 'line') {
      g.beginPath(); let pen = false;
      s.y.forEach((v, i) => { if (!isFinite(v)) { pen = false; return; } const px = X(xv(i)), py = Y(v); pen ? g.lineTo(px, py) : g.moveTo(px, py); pen = true; });
      g.stroke();
    } else if (t === 'stem') {
      const y0 = Y(Math.max(ymin, Math.min(ymax, 0)));
      s.y.forEach((v, i) => { if (!isFinite(v)) return; const px = X(xv(i)) + (s.off || 0); g.beginPath(); g.moveTo(px, y0); g.lineTo(px, Y(v)); g.stroke(); g.beginPath(); g.arc(px, Y(v), s.r || 3, 0, 7); g.fill(); });
    } else if (t === 'dots' || t === 'pts') {
      s.y.forEach((v, i) => { if (!isFinite(v)) return; g.beginPath(); g.arc(X(xv(i)) + (s.off || 0), Y(v), s.r || 2.4, 0, 7); g.fill(); });
    } else if (t === 'bar') {
      const bw = Math.max(1, (X(xmin + (s.bw || 1)) - X(xmin)) * 0.85);
      const y0 = Y(Math.max(ymin, 0));
      s.y.forEach((v, i) => { if (!isFinite(v)) return; const px = X(xv(i)); g.fillRect(px - bw / 2, Math.min(Y(v), y0), bw, Math.abs(y0 - Y(v))); });
    }
    g.setLineDash([]); g.globalAlpha = 1;
  });
  (o.marks || []).forEach(m => { g.fillStyle = m.color || C.red; g.beginPath(); g.arc(X(m.x), Y(m.y), m.r || 4, 0, 7); g.fill(); });
  g.restore();
  // legenda
  const leg = o.series.filter(s => s.label);
  if (leg.length) {
    g.font = '11.5px system-ui'; let x = W - P.r - 6, y = P.t + 12;
    leg.slice().reverse().forEach(s => {
      const w = g.measureText(s.label).width;
      x -= w; g.fillStyle = '#cbd5f5'; g.textAlign = 'left'; g.fillText(s.label, x, y);
      x -= 16; g.fillStyle = s.color || C.blue; g.fillRect(x, y - 7, 11, 3 + (s.type === 'line' || !s.type ? 0 : 4));
      x -= 14;
    });
  }
}
/* płaszczyzna zespolona z okręgiem jednostkowym */
function plotRoots(c, roots, title, opts = {}) {
  plot(c, { custom: (g, W, H) => {
    const R = Math.max(2, ...roots.map(z => cabs(z) * 1.25));
    const cx = W / 2, cy = H / 2 + 8, s = Math.min(W, H - 30) / (2 * R);
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(10, cy); g.lineTo(W - 10, cy); g.moveTo(cx, 22); g.lineTo(cx, H - 6); g.stroke();
    g.fillStyle = 'rgba(248,113,113,.08)'; g.beginPath(); g.arc(cx, cy, s, 0, 7); g.fill();
    g.strokeStyle = C.amber; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.beginPath(); g.arc(cx, cy, s, 0, 7); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#7a86b3'; g.font = '11px system-ui'; g.textAlign = 'center';
    g.fillText('1', cx + s, cy + 13); g.fillText('−1', cx - s, cy + 13); g.fillText('i', cx + 8, cy - s); g.fillText('Re', W - 18, cy - 5); g.fillText('Im', cx + 14, 30);
    g.fillStyle = '#cbd5f5'; g.font = '600 12.5px system-ui'; g.textAlign = 'left'; g.fillText(title || 'Pierwiastki', 8, 15);
    roots.forEach(z => {
      const ok = cabs(z) > 1 + 1e-9, x = cx + z.re * s, y = cy - z.im * s;
      g.strokeStyle = ok ? C.green : C.red; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(x - 6, y - 6); g.lineTo(x + 6, y + 6); g.moveTo(x + 6, y - 6); g.lineTo(x - 6, y + 6); g.stroke();
      g.fillStyle = ok ? C.green : C.red; g.font = '11px system-ui'; g.textAlign = 'left';
      g.fillText(`|z|=${cabs(z).toFixed(2)}`, x + 8, y - 6);
    });
    if (!roots.length) { g.fillStyle = '#7a86b3'; g.textAlign = 'center'; g.fillText(opts.empty || 'brak pierwiastków (wielomian stały)', cx, H - 12); }
  } });
}

/* ---------- kontrolki ---------- */
function ctrl(p) { const d = document.createElement('div'); d.className = 'ctrls'; p.appendChild(d); return d; }
function slider(p, label, min, max, step, val, fn, fm) {
  const l = document.createElement('label'); l.innerHTML = `<span>${label}</span>`;
  const i = document.createElement('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = val;
  const s = document.createElement('span'); s.className = 'val';
  const show = () => s.textContent = fm ? fm(+i.value) : (+i.value);
  show();
  i.addEventListener('input', () => { show(); fn(+i.value); });
  l.append(i, s); p.appendChild(l);
  i.set = v => { i.value = v; show(); };
  return i;
}
function btn(p, label, fn, cls) { const b = document.createElement('button'); b.innerHTML = label; if (cls) b.className = cls; b.onclick = fn; p.appendChild(b); return b; }
function sel(p, label, opts, val, fn) {
  const l = document.createElement('label'); if (label) l.innerHTML = `<span>${label}</span>`;
  const s = document.createElement('select'); opts.forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o); });
  s.value = val; s.onchange = () => fn(s.value); l.appendChild(s); p.appendChild(l); return s;
}
function chk(p, label, val, fn) { const l = document.createElement('label'); const i = document.createElement('input'); i.type = 'checkbox'; i.checked = val; i.onchange = () => fn(i.checked); l.append(i, document.createTextNode(label)); p.appendChild(l); return i; }
function info(p) { const d = document.createElement('div'); d.className = 'vinfo'; p.appendChild(d); d.set = html => { d.innerHTML = html; tex(d); }; return d; }
function grid(p, cols) { const d = document.createElement('div'); d.className = 'vgrid'; d.style.gridTemplateColumns = cols; p.appendChild(d); return d; }
function toggleGroup(p, label, opts, val, fn) {
  const l = document.createElement('label'); if (label) l.innerHTML = `<span>${label}</span>`;
  const bs = opts.map(([v, t]) => { const b = document.createElement('button'); b.innerHTML = t; b.className = v === val ? 'on' : ''; b.onclick = () => { bs.forEach(x => x.className = ''); b.className = 'on'; fn(v); }; l.appendChild(b); return b; });
  p.appendChild(l); return bs;
}
const bandACF = n => [{ lo: -1.96 / Math.sqrt(n), hi: 1.96 / Math.sqrt(n), color: 'rgba(96,165,250,.13)' }];
const lagsX = L => range(L + 1);
