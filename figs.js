/* Animated research figures. Each figure is drawn from the physics it illustrates
   (Lorentzian resonances, coupled-mode theory, Varshni law, etc.), not a decorative loop. */
(() => {
const INK='#16181d', INK2='#464b55', MUT='#8a8f98', LN='#dcd9cf', ACC='#d4410f', GOLD='#c9a24a', GOLDL='#e9dbb2', P2='#eceae2', PAPER='#fbfaf7';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI * 2;
let c;

/* ---------- helpers ---------- */
const font = (s = 11) => (c.font = `${s + .5}px "IBM Plex Sans", system-ui, sans-serif`);
function T(s, x, y, o = {}) { font(o.s || 10.5); c.fillStyle = o.c || MUT; c.textAlign = o.a || 'left'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function L(p, col = INK, w = 1.4, dash) { if (p.length < 2) return; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]); }
function R(x, y, w, h, fill, stroke) { c.beginPath(); c.rect(x, y, w, h); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); } }
function C(x, y, r, fill, stroke, w = 1) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(); } }
function glow(x, y, r, a = 1) { if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(212,65,15,${0.9 * a})`); g.addColorStop(1, 'rgba(212,65,15,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function arrow(x0, y0, x1, y1, col = INK, w = 1.2) { L([[x0, y0], [x1, y1]], col, w); const a = Math.atan2(y1 - y0, x1 - x0), h = 5; L([[x1 - h * Math.cos(a - .5), y1 - h * Math.sin(a - .5)], [x1, y1], [x1 - h * Math.cos(a + .5), y1 - h * Math.sin(a + .5)]], col, w); }
function frame(x, y, w, h, xl, yl) { L([[x, y], [x, y + h], [x + w, y + h]], MUT, 1); if (xl) T(xl, x + w, y + h + 13, { a: 'right' }); if (yl) T(yl, x + 5, y + 9); }
const X = (v, x, w, a, b) => x + (v - a) / (b - a) * w;
const Y = (v, y, h, y0, y1) => y + h - (v - y0) / (y1 - y0) * h;
function plot(x, y, w, h, f, a, b, y0, y1, col = INK, lw = 1.5, dash, upto = 1, N = 200) {
  const p = []; const n = Math.max(1, Math.round(N * Math.min(1, Math.max(0, upto))));
  for (let i = 0; i <= n; i++) { const v = a + (b - a) * i / N; p.push([x + w * i / N, Y(f(v), y, h, y0, y1)]); }
  c.save(); c.beginPath(); c.rect(x, y - 2, w + 2, h + 3); c.clip(); L(p, col, lw, dash); c.restore();
}
const lor = (d, g) => 1 / (1 + (d / g) ** 2);
const sm = (e0, e1, x) => { x = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return x * x * (3 - 2 * x); };
const rnd = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const title = s => T(s, 14, 20, { c: INK });

const F = {};

/* ---------- Projects ---------- */

// Plasmonic nanoantennas: EBL -> develop -> Au evaporation -> lift-off -> SEM
F.nanofab = (W, H, t) => {
  const tt = t % 12.5, s = Math.min(4, Math.floor(tt / 2.5)), p = (tt % 2.5) / 2.5;
  title(['EBL exposure', 'Resist development', 'Au e-beam evaporation', 'Lift-off', 'SEM inspection'][s]);
  for (let i = 0; i < 5; i++) C(W - 62 + i * 12, 16, 3, i === s ? ACC : LN);
  if (s === 4) {
    const a = sm(0, .25, p); c.globalAlpha = a;
    R(14, 30, W - 28, H - 44, '#2a2c30');
    for (let i = 0; i < 420; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * .13})`; c.fillRect(14 + rnd(i + 1) * (W - 28), 30 + rnd(i + 2) * (H - 44), 1.5, 1.5); }
    const cx = W / 2, cy = 30 + (H - 44) / 2, sz = Math.min(W * .3, (H - 44) * .62), g = W * .045;
    for (const d of [-1, 1]) {
      c.beginPath(); c.moveTo(cx + d * (g / 2 + sz), cy - sz * .6); c.lineTo(cx + d * g / 2, cy); c.lineTo(cx + d * (g / 2 + sz), cy + sz * .6); c.closePath();
      c.fillStyle = '#c4c6cb'; c.strokeStyle = '#e4e5e8'; c.lineJoin = 'round'; c.lineWidth = 5; c.stroke(); c.fill();
    }
    const a0 = cx - g / 2 + 2, b0 = cx + g / 2 - 2, yy = cy - sz * .6 + 4;
    L([[a0, cy], [a0, yy]], '#ff8a5c', 1); L([[b0, cy], [b0, yy]], '#ff8a5c', 1); L([[a0, yy + 4], [b0, yy + 4]], '#ff8a5c', 1);
    T('< 30 nm', cx, yy - 4, { a: 'center', c: '#ff8a5c' });
    c.globalAlpha = 1; return;
  }
  const sy = H * .76, sb = H * .92, rt = H * .14, ry = sy - rt;
  const w1 = [W * .27, W * .47], w2 = [W * .53, W * .73];
  R(14, sy, W - 28, sb - sy, P2, LN); T('Si / SiO₂', 20, sb - 5, { s: 9.5 });
  let lift = 0, la = 1; if (s === 3) { lift = -sm(0, 1, p) * H * .34; la = 1 - sm(.35, 1, p); }
  const resist = 'rgba(70,75,85,.2)', segs = [[14, w1[0]], [w1[1], w2[0]], [w2[1], W - 14]];
  c.globalAlpha = la;
  segs.forEach(([a, b]) => R(a, ry + lift, b - a, rt, resist));
  if (s === 0) [w1, w2].forEach(([a, b], k) => { R(a, ry, b - a, rt, resist); const pr = Math.min(1, Math.max(0, p * 2 - k)); R(a, ry, (b - a) * pr, rt, 'rgba(212,65,15,.3)'); });
  if (s === 1) [w1, w2].forEach(([a, b]) => R(a, ry, b - a, rt, `rgba(212,65,15,${.3 * (1 - sm(0, .8, p))})`));
  const th = s === 2 ? sm(.1, 1, p) * H * .045 : s === 3 ? H * .045 : 0;
  if (th > 0) segs.forEach(([a, b]) => R(a, ry + lift - th, b - a, th, GOLD));
  if (s <= 1) T('PMMA', 20, ry + 12, { s: 9.5 });
  c.globalAlpha = 1;
  if (th > 0) [w1, w2].forEach(([a, b]) => R(a, sy - th, b - a, th, GOLD));
  if (s === 0) {
    const k = p < .5 ? 0 : 1, w = k ? w2 : w1, pr = Math.min(1, (p - .5 * k) * 2), bx = w[0] + (w[1] - w[0]) * pr;
    c.beginPath(); c.moveTo(bx - 9, 34); c.lineTo(bx + 9, 34); c.lineTo(bx + 1, ry); c.lineTo(bx - 1, ry); c.closePath(); c.fillStyle = 'rgba(212,65,15,.22)'; c.fill();
    glow(bx, ry, 10, .8); T('e⁻ beam', bx + 12, 44, { c: ACC });
  }
  if (s === 2) for (let i = 0; i < 46; i++) C(20 + rnd(i) * (W - 40), 32 + ((rnd(i + 50) + p * 2.4) % 1) * (ry - 36), 1.4, GOLD);
  if (s === 3 && p > .55) {
    const a = w1[1], b = w2[0], y = sy - H * .1, al = sm(.55, .8, p); c.globalAlpha = al;
    L([[a, y], [b, y]], INK, 1); L([[a, y - 4], [a, y + 4]], INK, 1); L([[b, y - 4], [b, y + 4]], INK, 1);
    T('gap', (a + b) / 2, y - 7, { a: 'center', c: INK }); T('Au', (w1[0] + w1[1]) / 2, sy - 8 - H * .045, { a: 'center', c: INK2 }); T('Au', (w2[0] + w2[1]) / 2, sy - 8 - H * .045, { a: 'center', c: INK2 });
    c.globalAlpha = 1;
  }
};

// CNT/ZnO: CVD CNT growth -> ZnO on CNTs -> UV photocurrent
F.cnt = (W, H, t) => {
  const tt = t % 9, ph = tt < 3 ? 0 : tt < 6 ? 1 : 2;
  title(['CVD growth of CNTs', 'CVD growth of ZnO on CNTs', 'UV on, photocurrent rises'][ph]);
  const sy = H * .8, sb = H * .92, x0 = W * .07, x1 = W * .56;
  R(x0 - 6, sy, x1 - x0 + 12, sb - sy, P2, LN); T('Si / SiO₂', x0, sb - 4, { s: 9.5 });
  const g = Math.min(1, tt / 2.6);
  for (let i = 0; i < 9; i++) {
    const bx = x0 + (x1 - x0) * (i + .5) / 9, hh = H * .5 * (.72 + .28 * rnd(i)) * sm(0, 1, g * 1.2 - rnd(i + 3) * .2);
    const xo = y => bx + Math.sin(y * .09 + i * 2) * 3.5, p = [];
    for (let y = 0; y <= hh; y += 2) p.push([xo(y), sy - y]);
    L(p, INK, 1.5);
    if (tt > 3) {
      const q = Math.min(1, (tt - 3) / 2.5), n = Math.floor(hh / 8);
      for (let k = 0; k < n; k++) if (k / n < q && rnd(i * 31 + k) < .85) { const y = k * 8 + 4; C(xo(y) + (rnd(k + i * 7) - .5) * 5, sy - y, 2.5, '#fff', INK2, 1); }
    }
  }
  if (ph === 2) {
    for (let k = 0; k < 4; k++) {
      const pr = ((tt - 6) / .9 + k * .25) % 1, xs = x0 + k * (x1 - x0) / 4 + 6, ys = 30, xe = xs + 24, ye = sy - H * .3, p = [];
      for (let u = 0; u <= 1; u += .04) { const f = pr - .3 + u * .3; if (f < 0) continue; p.push([xs + (xe - xs) * f + Math.sin(u * 26) * 3, ys + (ye - ys) * f]); }
      L(p, ACC, 1.3);
    }
  }
  if (ph >= 1) T('ZnO', x0, 40, { c: INK2, s: 9.5 });
  const px = W * .65, py = 34, pw = W * .31, phh = H * .55;
  frame(px, py, pw, phh, 't', 'I');
  const I = x => x < 6 ? .05 : .05 + .85 * (1 - Math.exp(-(x - 6) / .5));
  const ux = X(6, px, pw, 0, 9); L([[ux, py], [ux, py + phh]], LN, 1, [3, 3]); T('UV on', ux - 3, py + phh + 13, { a: 'right' });
  plot(px, py, pw, phh, I, 0, 9, 0, 1, ACC, 1.7, null, tt / 9);
};

// ENZ ITO / LT-GaAs hybrid bolometer: pump-probe delay scan
F.bolo = (W, H, t) => {
  const tau = -1 + 6 * ((t % 6) / 6);
  const f = x => .5 * (1 + Math.tanh(x / .22)) * Math.exp(-Math.max(0, x) / 1.1);
  title('Pump-probe delay scan');
  const dx = 14, dw = W * .3, dy = H * .42;
  R(dx, dy, dw, H * .1, '#ddd2b0', LN); T('ITO (ENZ)', dx + 4, dy + H * .1 - 4, { c: INK2, s: 9 });
  R(dx, dy + H * .1, dw, H * .34, P2, LN); T('LT-GaAs', dx + 4, dy + H * .44 - 5, { c: INK2, s: 9 });
  const a = f(tau);
  for (let i = 0; i < 26; i++) C(dx + 8 + rnd(i) * (dw - 16), dy + H * .13 + rnd(i + 9) * H * .24, 1.8, `rgba(212,65,15,${a})`);
  arrow(dx + dw * .33, dy - 22, dx + dw * .33, dy - 3, ACC); T('pump', dx + dw * .33, dy - 26, { a: 'center', c: ACC, s: 9.5 });
  arrow(dx + dw * .72, dy - 22, dx + dw * .72, dy - 3, INK); T('probe', dx + dw * .72, dy - 26, { a: 'center', c: INK, s: 9.5 });
  const px = W * .42, pw = W * .54, tx = v => X(v, px, pw, -1, 5), yb = H * .3;
  L([[px, yb], [px + pw, yb]], LN, 1);
  const gp = (c0, col) => { const p = []; for (let i = 0; i <= 60; i++) { const v = c0 - .45 + .9 * i / 60; p.push([tx(v), yb - 20 * Math.exp(-(((v - c0) / .13) ** 2))]); } L(p, col, 1.5); };
  gp(0, ACC); if (tau > -.95) gp(tau, INK);
  if (Math.abs(tau) > .25) { L([[tx(0), yb + 7], [tx(tau), yb + 7]], MUT, 1); T('τ', (tx(0) + tx(tau)) / 2, yb + 19, { a: 'center', c: INK }); }
  const py = H * .44, phh = H * .4;
  frame(px, py, pw, phh, 'τ (ps)', 'ΔI');
  [0, 2].forEach(v => T(String(v), tx(v), py + phh + 13, { a: 'center' }));
  plot(px, py, pw, phh, f, -1, 5, 0, 1.08, ACC, 1.7, null, (tau + 1) / 6);
  C(tx(tau), Y(f(tau), py, phh, 0, 1.08), 3.5, ACC);
};

// Graphene / Si grating / SiO2 / Au absorber: near-unity absorption at resonance
F.absorb = (W, H, t) => {
  const l = .5 + .38 * Math.sin(t * TAU / 5), A = v => .98 * lor(v - .5, .05), a = A(l);
  title('Graphene on grating, λ sweep');
  const x0 = 14, w = W * .46, gy = H * .5, th = H * .09, so = H * .15, au = H * .1;
  R(x0, gy + th + so, w, au, GOLD); R(x0, gy + th, w, so, '#dfe4e8');
  for (let i = 0; i < 6; i++) R(x0 + i * w / 6 + w / 24, gy, w / 12, th, '#8b9098');
  L([[x0, gy - 1], [x0 + w, gy - 1]], INK, 2);
  c.globalAlpha = a; L([[x0, gy - 1], [x0 + w, gy - 1]], ACC, 3.5); c.globalAlpha = 1;
  T('Au', x0 + 4, gy + th + so + au - 4, { c: INK, s: 9 }); T('SiO₂', x0 + 4, gy + th + so - 4, { c: INK2, s: 9 });
  T('graphene', x0 + w, gy - 6, { a: 'right', c: INK2, s: 9 });
  const k = TAU / (16 + 14 * l), ix = x0 + w * .3, rx = x0 + w * .62, ra = Math.sqrt(Math.max(0, 1 - a));
  const inc = [], ref = [];
  for (let y = 32; y < gy - 16; y++) { inc.push([ix + 5 * Math.sin(k * y - t * 8), y]); ref.push([rx + 5 * ra * Math.sin(-k * y - t * 8), y]); }
  L(inc, ACC, 1.4); arrow(ix, gy - 22, ix, gy - 8, ACC); L(ref, `rgba(212,65,15,${.2 + .8 * ra})`, 1.4); arrow(rx, 40, rx, 28, `rgba(212,65,15,${.2 + .8 * ra})`);
  T('R', rx + 8, 44, { c: INK2 });
  const qx = W * .56, qy = 32, qw = W * .4, qh = H - 62;
  frame(qx, qy, qw, qh, 'λ', 'A');
  plot(qx, qy, qw, qh, A, 0, 1, 0, 1.08, INK, 1.6);
  const mx = X(l, qx, qw, 0, 1); L([[mx, qy], [mx, qy + qh]], LN, 1, [3, 3]); C(mx, Y(a, qy, qh, 0, 1.08), 3.5, ACC);
  T(`A = ${a.toFixed(2)}`, qx + qw, qy + 10, { a: 'right', c: INK });
};

// 1.4 GHz LNA: gain 15 ± 1 dB across 20% band, NF ≤ 1.5 dB, sim vs VNA
F.lna = (W, H, t) => {
  title('1.4 GHz LNA, VNA sweep');
  const cy = H * .42, x0 = 14, xa = W * .2, xb = W * .29, x1 = W * .46;
  const wave = (xs, xe, amp) => { const p = []; for (let x = xs; x <= xe; x++) p.push([x, cy + amp * Math.sin((x - t * 40) * .25)]); return p; };
  L(wave(x0, xa - 4, 3), INK, 1.4); L(wave(xb + 4, x1, 16.8), ACC, 1.6);
  c.beginPath(); c.moveTo(xa, cy - 15); c.lineTo(xb, cy); c.lineTo(xa, cy + 15); c.closePath(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke();
  T('in', x0, cy + 32, { s: 9.5 }); T('out ×5.6 (15 dB)', x1, cy + 32, { a: 'right', c: ACC, s: 9.5 });
  const qx = W * .54, qy = 32, qw = W * .42, qh = H - 62, fa = 1, fb = 1.8, ya = 0, yb = 20;
  frame(qx, qy, qw, qh, null, 'dB');
  const u = f => (f - 1.4) / .14, G = f => 16 - 2 * u(f) ** 2 - .6 * u(f) ** 4, M = f => G(f) - .3 + .25 * Math.sin(f * 40), NF = f => 1.2 + .25 * u(f) ** 2;
  const b0 = X(1.26, qx, qw, fa, fb), b1 = X(1.54, qx, qw, fa, fb); R(b0, qy, b1 - b0, qh, 'rgba(212,65,15,.07)');
  [1, 1.4, 1.8].forEach(v => T(v.toFixed(1), X(v, qx, qw, fa, fb), qy + qh + 13, { a: 'center' })); T('GHz', qx + qw, qy + qh + 24, { a: 'right' });
  plot(qx, qy, qw, qh, G, fa, fb, ya, yb, INK, 1.1, [4, 3]);
  const sw = (t % 4) / 4;
  plot(qx, qy, qw, qh, M, fa, fb, ya, yb, ACC, 1.7, null, sw);
  plot(qx, qy, qw, qh, NF, fa, fb, ya, yb, INK2, 1.3, null, sw);
  T('S21', b1 + 3, Y(17.5, qy, qh, ya, yb), { c: ACC }); T('NF', b1 + 3, Y(3.2, qy, qh, ya, yb), { c: INK2 });
};

// Fully differential OTA in a sample-and-hold: track/hold + CMFB
F.ota = (W, H, t) => {
  title('Sample and hold with differential OTA');
  const x0 = 14, w = W - 28, span = 2, Ts = .125, t0 = t * .35;
  const vin = s => Math.sin(TAU * s), vsh = s => { const k = Math.floor(s / Ts), ph = (s - k * Ts) / Ts; return ph < .5 ? vin(s) : vin(k * Ts + .5 * Ts); };
  const cy1 = H * .34, a1 = H * .15, cy2 = H * .7, a2 = H * .1, N = 500;
  const pin = [], psh = [], pp = [], pm = [];
  for (let i = 0; i <= N; i++) { const s = t0 + span * i / N, x = x0 + w * i / N, v = vsh(s); pin.push([x, cy1 - a1 * vin(s)]); psh.push([x, cy1 - a1 * v]); pp.push([x, cy2 - a2 * v]); pm.push([x, cy2 + a2 * v]); }
  L(pin, MUT, 1.1, [3, 3]); L(psh, ACC, 1.6);
  L([[x0, cy2], [x0 + w, cy2]], INK2, 1, [5, 4]); L(pp, INK, 1.3); L(pm, INK2, 1.3);
  T('V_in', x0 + w, 20, { a: 'right', c: MUT }); T('S/H out', x0 + w - 42, 20, { a: 'right', c: ACC });
  T('V_out± about V_CM (held by CMFB)', x0, cy2 - a2 - 8, { c: INK2, s: 9.5 });
  const yb = H - 12; T('φ1', x0, yb - 1, { s: 9.5 });
  for (let k = Math.floor(t0 / Ts); k * Ts < t0 + span; k++) { const xs = x0 + 18 + (w - 18) * Math.max(0, (k * Ts - t0) / span), xe = x0 + 18 + (w - 18) * Math.min(1, (k * Ts + .5 * Ts - t0) / span); if (xe > xs) R(xs, yb - 7, xe - xs, 6, 'rgba(22,24,29,.25)'); }
};

// 6T SRAM: write 1, read, write 0, read
F.sram = (W, H, t) => {
  const P = 8, tt = t % P, op = Math.floor(tt / 2);
  title(['Write 1', 'Read (Q = 1)', 'Write 0', 'Read (Q = 0)'][op]);
  const Q = s => { const o = Math.floor(s / 2) % 4, r = s % 2; return o === 0 ? (r < .8 ? 0 : 1) : o === 1 ? 1 : o === 2 ? (r < .8 ? 1 : 0) : 0; };
  const WL = s => { const r = s % 2; return sm(.58, .66, r) * (1 - sm(1.46, 1.54, r)); };
  const SAE = s => { const o = Math.floor(s / 2) % 4, r = s % 2; return o % 2 ? sm(1.28, 1.32, r) * (1 - sm(1.52, 1.56, r)) : 0; };
  const BL = (s, side) => { const o = Math.floor(s / 2) % 4, r = s % 2, rec = 1 - sm(1.6, 1.8, r);
    if (o === 0) return side ? 1 - sm(.5, .6, r) * rec : 1; if (o === 2) return side ? 1 : 1 - sm(.5, .6, r) * rec;
    const q = o === 1 ? 1 : 0, discharging = side ? q === 1 : q === 0; return discharging ? 1 - .28 * sm(.62, 1.4, r) * rec : 1; };
  // cell
  const lx = 22, rx = W * .34, wy = 34, cyy = H * .58, q = Q(tt), wl = WL(tt);
  L([[lx, wy], [rx, wy]], wl > .5 ? ACC : INK, 1.6); T('WL', (lx + rx) / 2, wy - 4, { a: 'center', c: wl > .5 ? ACC : MUT, s: 9.5 });
  L([[lx, wy + 8], [lx, H - 12]], `rgba(22,24,29,${.25 + .75 * BL(tt, 0)})`, 2); L([[rx, wy + 8], [rx, H - 12]], `rgba(22,24,29,${.25 + .75 * BL(tt, 1)})`, 2);
  T('BL', lx + 4, H - 14, { s: 9 }); T('BLB', rx - 4, H - 14, { a: 'right', s: 9 });
  const qx = lx + (rx - lx) * .3, qbx = lx + (rx - lx) * .7;
  R(lx - 4, cyy - 5, 8, 10, wl > .5 ? ACC : PAPER, INK); R(rx - 4, cyy - 5, 8, 10, wl > .5 ? ACC : PAPER, INK);
  L([[lx + 4, cyy], [qx, cyy]], INK, 1); L([[rx - 4, cyy], [qbx, cyy]], INK, 1);
  const inv = (x, y, d) => { c.beginPath(); c.moveTo(x - d * 9, y - 8); c.lineTo(x + d * 7, y); c.lineTo(x - d * 9, y + 8); c.closePath(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); C(x + d * 10, y, 2.5, PAPER, INK, 1); };
  const mx = (qx + qbx) / 2; inv(mx, cyy - 16, 1); inv(mx, cyy + 16, -1);
  L([[qx, cyy], [qx, cyy - 16], [mx - 9, cyy - 16]], INK, 1); L([[mx + 13, cyy - 16], [qbx, cyy - 16], [qbx, cyy]], INK, 1);
  L([[qbx, cyy], [qbx, cyy + 16], [mx + 9, cyy + 16]], INK, 1); L([[mx - 13, cyy + 16], [qx, cyy + 16], [qx, cyy]], INK, 1);
  C(qx, cyy, 7, q ? ACC : PAPER, INK); C(qbx, cyy, 7, q ? PAPER : ACC, INK);
  T(String(q), qx, cyy + 3.5, { a: 'center', c: q ? '#fff' : INK, s: 9 }); T(String(1 - q), qbx, cyy + 3.5, { a: 'center', c: q ? INK : '#fff', s: 9 });
  T('Q', qx, cyy - 26, { a: 'center', c: INK, s: 9 }); T('QB', qbx, cyy - 26, { a: 'center', c: INK, s: 9 });
  // waveforms
  const px = W * .45, pw = W * .52, rows = [['WL', WL], ['BL', s => BL(s, 0)], ['BLB', s => BL(s, 1)], ['SAE', SAE], ['Q', Q]], rh = (H - 44) / rows.length;
  rows.forEach(([n, f], i) => {
    const y = 30 + i * rh, hgt = rh * .62;
    T(n, px - 6, y + hgt, { a: 'right', s: 9 }); L([[px, y + hgt], [px + pw, y + hgt]], LN, 1);
    const pts = []; for (let k = 0; k <= 400; k++) { const s = P * k / 400; if (s > tt) break; pts.push([px + pw * k / 400, y + hgt - hgt * f(s)]); }
    L(pts, n === 'Q' ? ACC : INK, 1.3);
  });
  const ph = px + pw * tt / P; L([[ph, 26], [ph, H - 10]], 'rgba(212,65,15,.35)', 1);
};

// Test bench, top view of the optical table. Sequence: align input fiber to the grating coupler,
// then RF on (AWG + DC through bias tee to the GSG probe), ring modulates, eye builds on the DCA.
F.setup = (W, H, t) => {
  const tt = t % 11, bitT = .28, bit = k => rnd(k * 3.7 + 11) > .5 ? 1 : 0;
  const align = sm(0, 2.6, tt), rfOn = tt > 3.2, off = (1 - align) * H * .09, eff = Math.exp(-((off / (H * .025)) ** 2));
  const FIBER = '#e2b33b', COAX = '#2b2d31', PANEL = '#ecebe5', STEEL = '#b9bcc2';
  const quad = (p0, p1, p2, n = 24) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; o.push([v * v * p0[0] + 2 * u * v * p1[0] + u * u * p2[0], v * v * p0[1] + 2 * u * v * p1[1] + u * u * p2[1]]); } return o; };
  const along = pts => { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const Lt = cum[cum.length - 1];
    return f => { const d = f * Lt; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const u = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u]; }; };
  const knob = (x, y, rr = 2.6) => C(x, y, rr, '#9a9ea6', INK, .8);
  const box = (x0, y0, x1, y1, name, edge) => { const a = W * x0, b = H * y0, w = W * (x1 - x0), h = H * (y1 - y0); R(a, b, w, h, PANEL, INK2);
    if (edge === 'r') R(a + w - 4, b, 4, h, '#3b3e45'); if (edge === 'b') R(a, b + h - 4, w, 4, '#3b3e45');
    T(name, a + 6, b + 13, { c: INK, s: 9.5 }); return [a, b, w, h]; };

  // optical breadboard
  R(0, 0, W, H, '#dcd9cf');
  for (let x = 6; x < W; x += 11) for (let y = 6; y < H; y += 11) C(x, y, 1, '#bdb9ad');

  // chip on the chuck
  const ch = { x: W * .4, y: H * .3, w: W * .2, h: H * .36 }, ccx = ch.x + ch.w / 2;
  C(ccx, ch.y + ch.h / 2, Math.max(ch.w, ch.h) * .72, '#c9c6bd', '#a9a69c');
  R(ch.x, ch.y, ch.w, ch.h, '#3d4048', INK);
  const wgY = ch.y + ch.h * .3, gL = ch.x + 9, gR = ch.x + ch.w - 9;
  L([[gL, wgY], [gR, wgY]], '#c9ccd2', 1.6);
  for (const [g, d] of [[gL, -1], [gR, 1]]) { c.beginPath(); c.moveTo(g - d * 1, wgY); c.lineTo(g + d * 6, wgY - 4); c.lineTo(g + d * 6, wgY + 4); c.closePath(); c.fillStyle = '#c9ccd2'; c.fill(); for (let k = 1; k <= 3; k++) { c.beginPath(); c.arc(g - d * 1, wgY, 6 + k * 2.2, d > 0 ? -.55 : Math.PI - .55, d > 0 ? .55 : Math.PI + .55); c.strokeStyle = '#c9ccd2'; c.lineWidth = .9; c.stroke(); } }
  const r = Math.min(ch.h * .16, ch.w * .17), rcy = wgY + 2.5 + r; C(ccx, rcy, r, null, '#c9ccd2', 1.6);
  const padY = ch.y + ch.h - 11; [-1, 0, 1].forEach(k => R(ccx + k * 9 - 3.5, padY, 7, 7, GOLD));
  c.beginPath(); c.arc(ccx, rcy, r + 2.2, .15 * Math.PI, .85 * Math.PI); c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke(); L([[ccx, rcy + r + 2.2], [ccx, padY]], GOLD, 1.2); L([[ccx - 9, padY], [ccx - 9, wgY + 3]], '#8d7a4a', .8); L([[ccx + 9, padY], [ccx + 9, wgY + 3]], '#8d7a4a', .8);

  // XYZ stages with micrometers and fiber holders
  const stage = (x0, dir) => { const w = W * .065, h = H * .2, a = W * x0, b = wgY - h * .45; R(a, b, w, h, STEEL, INK2); R(a + 3, b + 3, w - 6, h - 6, '#c8cbd0');
    const mx = dir < 0 ? a : a + w; [[mx, b + h * .3], [mx, b + h * .72]].forEach(([x, y]) => { R(dir < 0 ? x - 6 : x, y - 2, 6, 4, '#9a9ea6', INK2); R(dir < 0 ? x - 8 : x + 6, y - 2.5, 2, 5, INK2); });
    R(a + w / 2 - 2, b + h, 4, 6, '#9a9ea6', INK2); R(a + w / 2 - 2.5, b + h + 6, 5, 2, INK2); return [a, b, w, h]; };
  const sL = stage(.29, -1), sR = stage(.645, 1);
  T('XYZ stage', sL[0] + sL[2] / 2, sL[1] + sL[3] + 18, { a: 'center', s: 9 }); T('XYZ stage', sR[0] + sR[2] / 2, sR[1] + sR[3] + 18, { a: 'center', s: 9 });
  // holders: arm from stage to the coupler; input arm is aligning
  const tipL = [gL - 2, wgY + off], tipR = [gR + 2, wgY];
  R(sL[0] + sL[2], tipL[1] - 3, tipL[0] - (sL[0] + sL[2]) - 7, 6, '#8d9098'); R(tipR[0] + 7, tipR[1] - 3, sR[0] - tipR[0] - 7, 6, '#8d9098');
  L([[sL[0] + sL[2] - 6, tipL[1]], tipL], '#f4f2ea', 1.2); L([tipR, [sR[0] + 6, tipR[1]]], '#f4f2ea', 1.2);

  // GSG probe on its manipulator
  const pm = [ccx - W * .07, H * .82, W * .14, H * .15]; R(...pm, STEEL, INK2); T('GSG probe', pm[0] + pm[2] + 5, pm[1] + 12, { s: 9 });
  R(ccx - 4, padY + 8, 8, pm[1] - padY - 8, '#8d9098');
  [-1, 0, 1].forEach(k => L([[ccx + k * 2, padY + 9], [ccx + k * 9, padY + 4]], INK, .8));

  // instruments around the table
  const las = box(.02, .04, .22, .24, 'Tunable laser', 'b');
  const amp = box(.8, .04, .98, .24, 'Optical amp', 'b');
  const awg = box(.02, .4, .2, .64, 'AWG', 'r');
  const dc = box(.02, .74, .2, .95, 'DC supply', 'r');
  const dca = box(.8, .32, .98, .95, 'DCA', 'l');
  // instrument details
  const lcd = (bx, w, txt) => { R(bx[0] + 6, bx[1] + 18, w, 11, '#14161a'); T(txt, bx[0] + 9, bx[1] + 27, { c: '#7fe3c9', s: 8.5 }); };
  lcd(las, Math.min(46, las[2] - 12), 'λ'); for (let k = 0; k < 2; k++) knob(las[0] + las[2] - 9 - k * 11, las[1] + las[3] - 12, 3);
  lcd(amp, Math.min(46, amp[2] - 12), rfOn || align > .9 ? 'ON' : 'STBY'); knob(amp[0] + amp[2] - 9, amp[1] + amp[3] - 12, 3);
  lcd(dc, Math.min(46, dc[2] - 16), rfOn ? 'BIAS ON' : 'OFF'); C(dc[0] + 12, dc[1] + dc[3] - 10, 3, '#c0392b', INK, .8); C(dc[0] + 24, dc[1] + dc[3] - 10, 3, '#16181d', INK, .8);
  // AWG screen with the data pattern
  const asx = awg[0] + 6, asy = awg[1] + 18, asw = awg[2] - 16, ash = awg[3] - 24; R(asx, asy, asw, ash, '#14161a');
  const nrz = []; for (let x = 0; x <= asw - 4; x++) { const k = Math.floor(t / bitT + x / (asw / 5)); nrz.push([asx + 2 + x, asy + ash / 2 - ash * .28 * (rfOn ? 2 * bit(k) - 1 : 0)]); } L(nrz, '#f2c94c', 1);
  // DCA screen
  const ex0 = dca[0] + 6, ey0 = dca[1] + 18, ew = dca[2] - 12, eh = dca[3] - 26; R(ex0, ey0, ew, eh, '#0e0f12');
  L([[ex0, ey0 + eh / 2], [ex0 + ew, ey0 + eh / 2]], '#2a2d35', 1); L([[ex0 + ew / 2, ey0], [ex0 + ew / 2, ey0 + eh]], '#2a2d35', 1);
  const hi = ey0 + eh * .3, lo = ey0 + eh * .7;
  c.save(); c.beginPath(); c.rect(ex0, ey0, ew, eh); c.clip();
  if (!rfOn) { if (eff > .05) L([[ex0, hi + (lo - hi) * (1 - eff)], [ex0 + ew, hi + (lo - hi) * (1 - eff)]], 'rgba(255,138,92,.8)', 1); }
  else { const n = 2 + Math.floor(Math.min(1, (tt - 3.2) / 6) * 40);
    for (let i = 0; i < n; i++) { const a = bit(i * 3) ? hi : lo, b = bit(i * 3 + 1) ? hi : lo, e = bit(i * 3 + 2) ? hi : lo, j = (rnd(i) - .5) * .05, nz = (rnd(i + 99) - .5) * eh * .05, p = [];
      for (let k = 0; k <= 30; k++) { const u = k / 30, y = u < .25 ? a + (b - a) * sm(.15, .35, u + j) : u < .75 ? b : b + (e - b) * sm(.65, .85, u + j); p.push([ex0 + ew * u, y + nz]); } L(p, 'rgba(255,138,92,.4)', 1); } }
  c.restore();

  // fibers (yellow patch cords) with an inline polarizer
  const pol = [W * .28, H * .14];
  const fin = [[las[0] + las[2], pol[1]], [pol[0] - 7, pol[1]], [pol[0] + 7, pol[1]], ...quad([pol[0] + 7, pol[1]], [W * .3, pol[1]], [sL[0] + sL[2] / 2, sL[1]]).slice(1)];
  const fout = [[sR[0] + sR[2] / 2, sR[1]], ...quad([sR[0] + sR[2] / 2, sR[1]], [W * .71, H * .14], [amp[0], H * .14]).slice(1)];
  const famp = [[amp[0] + amp[2] / 2, amp[1] + amp[3]], [amp[0] + amp[2] / 2, dca[1]]];
  [fin, fout, famp].forEach(f => L(f, FIBER, 2.6));
  R(pol[0] - 7, pol[1] - 4, 14, 8, '#6f747d', INK); T('Polarizer', pol[0] + 2, pol[1] + 15, { a: 'center', s: 9 });

  // coax: AWG and DC into the bias tee, bias tee to the probe
  const bt = [W * .3, H * .88];
  L([[awg[0] + awg[2], awg[1] + awg[3] * .6], ...quad([awg[0] + awg[2], awg[1] + awg[3] * .6], [bt[0], awg[1] + awg[3] * .6], [bt[0], bt[1] - 5]).slice(1)], COAX, 2);
  L([[dc[0] + dc[2], bt[1]], [bt[0] - 8, bt[1]]], COAX, 2);
  L([[bt[0] + 8, bt[1]], [pm[0], bt[1]]], COAX, 2);
  R(bt[0] - 8, bt[1] - 5, 16, 10, '#b08a3c', INK); T('Bias tee', bt[0], bt[1] + 16, { a: 'center', s: 9 });
  if (rfOn) for (let j = 0; j < 4; j++) { const x = bt[0] + 8 + ((t * .9 + j / 4) % 1) * (pm[0] - bt[0] - 8); C(x, bt[1], 2, GOLD); }

  // light
  const A = along([...fin, [sL[0] + sL[2] - 6, tipL[1]], tipL]);
  for (let j = 0; j < 16; j++) { const p = A((t * .2 + j / 16) % 1); glow(p[0], p[1], 4.2, .85); }
  const bNow = rfOn ? bit(Math.floor(t / bitT)) : 1, outA = eff * (rfOn ? bNow : .8);
  for (let j = 0; j < 4; j++) { const x = gL + ((t * .7 + j / 4) % 1) * (gR - gL); glow(x, wgY, 4, eff * (x < ccx ? 1 : outA)); }
  if (rfOn) { c.globalAlpha = .4 + .6 * (1 - bNow); C(ccx, rcy, r, null, ACC, 1.8); c.globalAlpha = 1; }
  const B = along([tipR, [sR[0] + 6, tipR[1]], ...fout]);
  for (let j = 0; j < 12; j++) { const f = (t * .25 + j / 12) % 1, p = B(f); glow(p[0], p[1], 4.2, .6 * eff * (rfOn ? bit(Math.floor((t - f * 1.5) / bitT)) : .8)); }
  const Cc = along(famp); for (let j = 0; j < 2; j++) { const f = (t * .8 + j / 2) % 1, p = Cc(f); glow(p[0], p[1], 6, eff * (rfOn ? bit(Math.floor((t - 1.6 - f) / bitT)) : .9)); }

  // status
  const st = tt < 2.6 ? 'Aligning input fiber to grating coupler' : !rfOn ? 'Coupled, CW light through the chip' : 'RF on, ring modulates, eye on DCA';
  font(9.5); const tw = c.measureText(st).width + 12;
  R(W / 2 - tw / 2, H * .015, tw, 15, 'rgba(246,245,240,.92)'); T(st, W / 2, H * .015 + 11, { a: 'center', c: tt < 2.6 ? ACC : INK, s: 9.5 });
};

/* ---------- Publications ---------- */

// JLT 2025: MOSCAP ring, laser biased at maximum-slope point -> linear output
F.plin = (W, H, t) => {
  const per = 2.2, g = .06, D = .9, V = s => Math.sin(s * TAU / per), lam0 = s => .5 - .035 * V(s), lL = .5 - g / Math.sqrt(3);
  const Tr = (l, l0) => 1 - D * lor(l - l0, g);
  title('Biased at max slope, linear output');
  const qx = 14, qy = 32, qw = W * .5, qh = H - 62;
  frame(qx, qy, qw, qh, 'λ', 'T');
  plot(qx, qy, qw, qh, v => Tr(v, .5), .2, .8, 0, 1.08, MUT, 1, [3, 3]);
  plot(qx, qy, qw, qh, v => Tr(v, lam0(t)), .2, .8, 0, 1.08, INK, 1.6);
  const lx = X(lL, qx, qw, .2, .8); L([[lx, qy], [lx, qy + qh]], ACC, 1.2); T('λ_laser', lx - 3, qy + 10, { a: 'right', c: ACC });
  C(lx, Y(Tr(lL, lam0(t)), qy, qh, 0, 1.08), 3.5, ACC);
  const rx = W * .62, rw = W * .34, y1 = H * .36, y2 = H * .72, a = H * .12, pts1 = [], pts2 = [], N = 160;
  const pm = Tr(lL, .5), pa = Tr(lL, .5 - .035) - pm;
  for (let i = 0; i <= N; i++) { const s = t - 2 * per * (1 - i / N), x = rx + rw * i / N; pts1.push([x, y1 - a * V(s)]); pts2.push([x, y2 - a * (Tr(lL, lam0(s)) - pm) / pa]); }
  L(pts1, INK2, 1.3); L(pts2, ACC, 1.6);
  T('V(t)', rx, y1 - a - 6, { c: INK2, s: 9.5 }); T('P_out(t)', rx, y2 - a - 6, { c: ACC, s: 9.5 });
};

// PRJ 2024: heterogeneously integrated MOSCAP microring modulator array (WDM)
F.parray = (W, H, t) => {
  title('Microring array, one λ per ring');
  const by = H * .42, xs = [.2, .4, .6, .8], rad = [10, 11.5, 13, 14.5], k = Math.floor(t * 2), fr = t * 2 - k;
  const bit = (i, kk) => rnd(kk * 13 + i * 7) > .5 ? 1 : 0;
  const sh = xs.map((_, i) => { const a = bit(i, k - 1), b = bit(i, k); return a + (b - a) * sm(0, .25, fr); });
  L([[14, by], [W - 14, by]], INK, 3);
  for (let i = 0; i < 4; i++) { const x = 14 + 30 * (i - 1.5) / 3 * 0 + W * xs[i], r = rad[i] * Math.min(1, W / 320); C(x, by - r - 5, r, null, INK, 2.6); if (sh[i] > .02) { c.globalAlpha = sh[i]; C(x, by - r - 5, r, null, ACC, 2.6); c.globalAlpha = 1; } }
  for (let j = 0; j < 3; j++) glow(14 + ((t * .35 + j / 3) % 1) * (W - 28), by, 8, .8);
  const qx = 14, qy = H * .56, qw = W - 28, qh = H * .44 - 26, lam = xs, dl = .035;
  const Tf = v => lam.reduce((p, l, i) => p * (1 - .85 * lor(v - l - dl * sh[i], .016)), 1);
  frame(qx, qy, qw, qh, 'λ', 'T');
  plot(qx, qy, qw, qh, Tf, 0, 1, 0, 1.1, INK, 1.4, null, 1, 400);
  lam.forEach((l, i) => T(`λ${i + 1}`, X(l, qx, qw, 0, 1), qy + qh + 13, { a: 'center', c: sh[i] > .5 ? ACC : MUT, s: 9 }));
};

// JLT 2018: critical coupling, A_max = 4γaγr/(γa+γr)^2
F.pabs = (W, H, t) => {
  const r = Math.exp(1.25 * Math.sin(t * TAU / 6)), gr = .05, ga = gr * r;
  const A = v => 4 * ga * gr / ((v - .5) ** 2 + (ga + gr) ** 2), Am = 4 * r / (1 + r) ** 2;
  const reg = r < .85 ? 'under-coupled' : r > 1.18 ? 'over-coupled' : 'critical coupling';
  T(reg, 14, 20, { c: reg[0] === 'c' ? ACC : INK });
  T(`γ_abs/γ_rad = ${r.toFixed(2)}`, W - 14, 20, { a: 'right', c: INK2 });
  const qx = 14, qy = 32, qw = W * .72, qh = H - 62;
  frame(qx, qy, qw, qh, 'ω', 'A');
  plot(qx, qy, qw, qh, A, 0, 1, 0, 1.08, ACC, 1.7);
  const bx = W * .82, bw = W * .1; R(bx, qy, bw, qh, null, LN); R(bx, Y(Am, qy, qh, 0, 1.08), bw, qh - (Y(Am, qy, qh, 0, 1.08) - qy), 'rgba(212,65,15,.75)');
  T('A_max', bx + bw / 2, qy + qh + 13, { a: 'center', s: 9.5 }); T(Am.toFixed(2), bx + bw / 2, Y(Am, qy, qh, 0, 1.08) - 4, { a: 'center', c: INK, s: 9.5 });
};

// MIM square-ring resonator: refractive-index sensing, read at a fixed probe wavelength
F.mims = (W, H, t) => {
  const n = 1 + .05 * (.5 - .5 * Math.cos(t * TAU / 6)), l0 = .42, lc = l0 + 3.2 * (n - 1), lp = l0 + .1;
  const Tf = (v, l) => 1 - .85 * lor(v - l, .05), Tp = Tf(lp, lc), cpl = (1 - Tp) / .85;
  title('MIM square ring, index sensing');
  const x0 = 14, y0 = 32, w = W * .42, h = H - 46;
  R(x0, y0, w, h, GOLDL);
  const wy = y0 + h * .8, s = h * .48, sx = x0 + w / 2 - s / 2, sy = wy - 3 - 6 - s - 3;
  R(x0, wy - 3, w, 6, PAPER);
  c.strokeStyle = PAPER; c.lineWidth = 6; c.strokeRect(sx, sy, s, s);
  c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
  for (let j = 0; j < 8; j++) { const x = x0 + ((t * .45 + j / 8) % 1) * w; glow(x, wy, 8, x < sx + s / 2 ? .85 : .85 * Tp); }
  c.globalAlpha = cpl; c.strokeStyle = ACC; c.lineWidth = 2; c.strokeRect(sx, sy, s, s); c.globalAlpha = 1;
  const per = 4 * s, sq = u => { u = ((u % 1) + 1) % 1 * per; return u < s ? [sx + s - u, sy + s] : u < 2 * s ? [sx, sy + s - (u - s)] : u < 3 * s ? [sx + (u - 2 * s), sy] : [sx + s, sy + (u - 3 * s)]; };
  for (let j = 0; j < 8; j++) { const [x, y] = sq(t * .35 + j / 8); glow(x, y, 6, cpl); }
  // evanescent coupling across the gap
  c.globalAlpha = cpl; for (let k = -1; k <= 1; k++) arrow(sx + s / 2 + k * s * .3, wy - 4, sx + s / 2 + k * s * .3, sy + s + 3, ACC, 1); c.globalAlpha = 1;
  c.restore();
  T(`n = ${n.toFixed(3)}`, x0 + 6, y0 + 14, { c: INK });
  const qx = W * .54, qy = 32, qw = W * .42, qh = H - 62;
  frame(qx, qy, qw, qh, 'λ', 'T');
  plot(qx, qy, qw, qh, v => Tf(v, l0), 0, 1, 0, 1.08, MUT, 1.1, [3, 3]);
  plot(qx, qy, qw, qh, v => Tf(v, lc), 0, 1, 0, 1.08, ACC, 1.7);
  const xp = X(lp, qx, qw, 0, 1); L([[xp, qy], [xp, qy + qh]], INK, 1, [2, 3]); C(xp, Y(Tp, qy, qh, 0, 1.08), 3.5, INK);
  T('λ_probe', xp + 4, qy + 10, { c: INK, s: 9.5 });
  const xa = X(l0, qx, qw, 0, 1), xb = X(lc, qx, qw, 0, 1), ya = Y(.07, qy, qh, 0, 1.08);
  if (xb - xa > 6) arrow(xa, ya, xb, ya, INK, 1);
  T('Δλ ∝ Δn', qx + qw, qy + qh - 6, { a: 'right', c: INK });
};

// IET 2018: slow light , light couples into the asymmetric resonators and is delayed
F.pmim = (W, H, t) => {
  title('Slow light and group delay');
  const x0 = 14, x1 = W - 14, s0 = W * .36, s1 = W * .64, y1 = H * .3, y2 = H * .62, v = (x1 - x0) / 2.2, S = 3, P = 4.2, tt = t % P;
  const t1 = (s0 - x0) / v, t2 = t1 + (s1 - s0) / (v / S);
  const pos1 = Math.min(x1 + 30, x0 + v * tt);
  const pos2 = tt < t1 ? x0 + v * tt : tt < t2 ? s0 + (v / S) * (tt - t1) : Math.min(x1 + 30, s1 + v * (tt - t2));
  const inSec = sm(s0 - 14, s0 + 6, pos2) * (1 - sm(s1 - 6, s1 + 14, pos2));
  const lane = y => { R(x0, y - 9, x1 - x0, 18, GOLDL); R(x0, y - 2, x1 - x0, 4, PAPER); };
  lane(y1); lane(y2);
  R(s0, y2 - 34, s1 - s0, 68, GOLDL); R(s0, y2 - 2, s1 - s0, 4, PAPER);
  const rs = Math.min(20, (s1 - s0) * .32), r1 = [s0 + 8, y2 - 2 - 4 - rs, rs, rs], r2 = [s1 - 8 - rs * 1.5, y2 + 2 + 4, rs * 1.5, rs * .7];
  c.strokeStyle = PAPER; c.lineWidth = 3.5; c.strokeRect(...r1); c.strokeRect(...r2);
  c.globalAlpha = inSec; c.strokeStyle = ACC; c.lineWidth = 1.4; c.strokeRect(...r1); c.strokeRect(...r2); c.globalAlpha = 1;
  const loop = (r, u) => { const [x, y, w, h] = r, p = 2 * (w + h); u = ((u % 1) + 1) % 1 * p; return u < w ? [x + u, y] : u < w + h ? [x + w, y + u - w] : u < 2 * w + h ? [x + w - (u - w - h), y + h] : [x, y + h - (u - 2 * w - h)]; };
  for (let j = 0; j < 5; j++) { const a = loop(r1, t * .8 + j / 5), b = loop(r2, -t * .8 + j / 5); glow(a[0], a[1], 5, inSec); glow(b[0], b[1], 5, inSec); }
  c.globalAlpha = inSec; arrow(r1[0] + rs / 2, y2 - 3, r1[0] + rs / 2, r1[1] + rs + 1, ACC, 1); arrow(r2[0] + r2[2] / 2, y2 + 3, r2[0] + r2[2] / 2, r2[1] - 1, ACC, 1); c.globalAlpha = 1;
  T('reference', x0, y1 - 14, { s: 9.5 }); T('asymmetric resonators', x0, y2 + 34 + 12, { s: 9.5 });
  c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, H); c.clip(); glow(pos1, y1, 12); glow(pos2, y2, 12, 1 - .35 * inSec); c.restore();
  if (pos1 > s0 && pos2 < x1) { const yy = (y1 + y2) / 2 - 6; L([[pos2, yy], [Math.min(pos1, x1), yy]], MUT, 1, [3, 3]); T('Δτ_g', (pos2 + Math.min(pos1, x1)) / 2, yy - 4, { a: 'center', c: INK }); }
};

// QE 2018: MQW barrier thickness -> tunnelling coupling between wells
F.pmqwb = (W, H, t) => {
  const q = .5 - .5 * Math.cos(t * TAU / 6), x0 = 14, w = W - 28;
  const Lw = w * .15, lb = w * (.04 + .1 * q), tot = 3 * Lw + 2 * lb, sx = x0 + (w - tot) / 2, yh = H * .3, yl = H * .8;
  title('Barrier width and well coupling');
  const wells = [0, 1, 2].map(i => sx + i * (Lw + lb));
  const prof = [[x0, yh], [sx, yh]]; wells.forEach((a, i) => { prof.push([a, yh], [a, yl], [a + Lw, yl], [a + Lw, yh]); if (i < 2) prof.push([a + Lw + lb, yh]); }); prof.push([x0 + w, yh]);
  L(prof, INK, 1.5);
  const tcp = 11 * Math.exp(-(lb - w * .04) / (w * .035)), E0 = H * .62, lev = [-Math.SQRT2 * tcp, 0, Math.SQRT2 * tcp];
  lev.forEach(d => L([[sx - 6, E0 + d], [sx + tot + 6, E0 + d]], 'rgba(212,65,15,.7)', 1.1));
  const kap = 1 / (w * .03), psi = x => { let s = 0; wells.forEach(a => { const c0 = a + Lw / 2; const d = Math.abs(x - c0) - Lw / 2; s += d <= 0 ? Math.cos(Math.PI * (x - c0) / (Lw * 1.25)) : Math.cos(Math.PI * .4) * Math.exp(-d * kap); }); return s; };
  const pts = []; for (let x = sx - 20; x <= sx + tot + 20; x += 1.5) pts.push([x, E0 - 26 * psi(x)]);
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineTo(pts[pts.length - 1][0], E0); c.lineTo(pts[0][0], E0); c.closePath(); c.fillStyle = 'rgba(212,65,15,.1)'; c.fill(); L(pts, ACC, 1.4);
  const b0 = wells[0] + Lw, b1 = wells[1];
  L([[b0, yh - 8], [b1, yh - 8]], INK, 1); L([[b0, yh - 12], [b0, yh - 4]], INK, 1); L([[b1, yh - 12], [b1, yh - 4]], INK, 1); T('L_b', (b0 + b1) / 2, yh - 14, { a: 'center', c: INK });
  T('GaAs', wells[2] + Lw / 2, yl + 13, { a: 'center', s: 9.5 }); T('AlGaAs', x0 + 2, yh - 6, { s: 9.5 });
  T('splitting ∝ exp(−κ L_b)', x0 + w, H - 6, { a: 'right', c: INK2, s: 9.5 });
};

// AO 2017: PIT , MIM waveguide → triangle cavity (bright) → ellipse ring (dark); coupled-mode theory
F.ppit = (W, H, t) => {
  const g1 = 1, ge = .92, g2 = .05, k = .6;
  const cm = d => { const D = g2 * g2 + d * d, ar = g1 + k * k * g2 / D, ai = -d + k * k * d / D, m = ar * ar + ai * ai, rr = ge * ar / m, ri = -ge * ai / m; return [(1 - rr) ** 2 + ri ** 2, Math.min(1, 1 / m), Math.min(1, k * k / (m * D) / 2.2)]; };
  const d = 2.3 * Math.sin(t * TAU / 8), [Tv, a1, a2] = cm(d);
  title('Waveguide, triangle, ellipse ring');
  const x0 = 14, y0 = 32, w = W * .42, h = H - 46, wy = y0 + h * .84, cx = x0 + w * .5;
  R(x0, y0, w, h, GOLDL); R(x0, wy - 3, w, 6, PAPER);
  const yb = wy - 3 - 6, ya = yb - h * .26, hw = h * .17, ry = Math.min(h * .12, (ya - y0 - 12) / 2.2), yr = ya - 5 - ry, rx = Math.min(w * .3, h * .22);
  const tri = () => { c.beginPath(); c.moveTo(cx - hw, yb); c.lineTo(cx + hw, yb); c.lineTo(cx, ya); c.closePath(); };
  tri(); c.fillStyle = `rgba(212,65,15,${.6 * a1})`; c.fill(); c.strokeStyle = PAPER; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.ellipse(cx, yr, rx, ry, 0, 0, TAU); c.strokeStyle = PAPER; c.lineWidth = 3.5; c.stroke();
  c.globalAlpha = a2; c.beginPath(); c.ellipse(cx, yr, rx, ry, 0, 0, TAU); c.strokeStyle = ACC; c.lineWidth = 1.6; c.stroke(); c.globalAlpha = 1;
  for (let j = 0; j < 7; j++) { const th = t * 2.2 + j * TAU / 7; glow(cx + rx * Math.cos(th), yr + ry * Math.sin(th), 5, a2); }
  c.globalAlpha = a1; arrow(cx, wy - 3, cx, yb + 1, ACC, 1); c.globalAlpha = a2; arrow(cx, ya - 1, cx, yr + ry + 1, ACC, 1); c.globalAlpha = 1;
  c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
  for (let j = 0; j < 8; j++) { const x = x0 + ((t * .45 + j / 8) % 1) * w; glow(x, wy, 7, x < cx ? .85 : .85 * Tv); }
  c.restore();
  const qx = W * .54, qy = 32, qw = W * .42, qh = H - 62;
  frame(qx, qy, qw, qh, 'λ', 'T');
  plot(qx, qy, qw, qh, v => cm(v)[0], -2.5, 2.5, 0, 1.08, INK, 1.6, null, 1, 300);
  const mx = X(d, qx, qw, -2.5, 2.5); L([[mx, qy], [mx, qy + qh]], LN, 1, [3, 3]); C(mx, Y(Tv, qy, qh, 0, 1.08), 3.5, ACC);
  T('PIT window', X(0, qx, qw, -2.5, 2.5), qy + 10, { a: 'center', c: INK2, s: 9 });
};
// AO 2017: temperature (Varshni red shift) and hydrostatic pressure (blue shift) on MQW absorption
F.pmqwtp = (W, H, t) => {
  const tt = t % 10; let Tk = 300, Pk = 0, ph;
  if (tt < 5) { Tk = 250 - 150 * Math.cos(tt / 5 * TAU); ph = 0; } else { Pk = 5 - 5 * Math.cos((tt - 5) / 5 * TAU); ph = 1; }
  const Eg = (T, P) => 1.519 - 5.405e-4 * T * T / (T + 204) + .0107 * P + .03;
  const al = (E, Ep) => .85 * lor(E - Ep, .011) + .3 * sm(Ep - .004, Ep + .035, E);
  const Ep = Eg(Tk, Pk), Er = Eg(300, 0);
  T(`T = ${Math.round(Tk)} K`, 14, 20, { c: ph === 0 ? ACC : INK }); T(`P = ${Pk.toFixed(1)} kbar`, 120, 20, { c: ph === 1 ? ACC : INK });
  const qx = 14, qy = 32, qw = W - 28, qh = H - 62, a = 1.34, b = 1.62;
  frame(qx, qy, qw, qh, null, 'α');
  [1.4, 1.5].forEach(v => T(v.toFixed(1), X(v, qx, qw, a, b), qy + qh + 13, { a: 'center' })); T('E (eV)', qx + qw, qy + qh + 13, { a: 'right' });
  plot(qx, qy, qw, qh, E => al(E, Er), a, b, 0, 1.1, MUT, 1, [3, 3], 1, 300);
  plot(qx, qy, qw, qh, E => al(E, Ep), a, b, 0, 1.1, ACC, 1.7, null, 1, 300);
  const xr = X(Er, qx, qw, a, b), xp = X(Ep, qx, qw, a, b), ya = Y(.98, qy, qh, 0, 1.1);
  if (Math.abs(xp - xr) > 8) arrow(xr, ya, xp, ya, INK, 1);
  T(ph === 1 ? 'pressure → blue shift' : Tk > 300 ? 'heating → red shift' : 'cooling → blue shift', qx + qw, qy + 10, { a: 'right', c: INK2, s: 9.5 });
};

/* ---------- runtime ---------- */
const figs = [...document.querySelectorAll('[data-fig]')].filter(el => F[el.dataset.fig]).map(el => {
  const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); el.appendChild(cv);
  return { el, cv, ctx: cv.getContext('2d'), fn: F[el.dataset.fig], vis: false, w: 0, h: 0 };
});
const STILL = 4.3;
function draw(f, t) {
  const dpr = Math.min(2, devicePixelRatio || 1), W = f.el.clientWidth, H = f.el.clientHeight;
  if (!W || !H) return;
  if (W !== f.w || H !== f.h) { f.cv.width = Math.round(W * dpr); f.cv.height = Math.round(H * dpr); f.w = W; f.h = H; }
  c = f.ctx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
  try { f.fn(W, H, t); } catch (e) { console.error(f.el.dataset.fig, e); }
}
const io = new IntersectionObserver(es => es.forEach(e => { const f = figs.find(x => x.el === e.target); f.vis = e.isIntersecting; if (f.vis && reduce) draw(f, STILL); }), { rootMargin: '120px' });
figs.forEach(f => io.observe(f.el));
if (!reduce) { const loop = n => { const t = n / 1000; for (const f of figs) if (f.vis) draw(f, t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
else { addEventListener('resize', () => figs.forEach(f => f.vis && draw(f, STILL))); }
if (document.fonts) document.fonts.ready.then(() => figs.forEach(f => f.vis && draw(f, reduce ? STILL : performance.now() / 1000)));
})();
