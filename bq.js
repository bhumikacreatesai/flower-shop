// Petal Pixels — dot bouquets. Flowers come from Bhumika's photos, every pixel a moving dot.
// The wrapping paper and ribbon are made of dots too, so the whole bouquet is one material.
const BW = 540, BH = 960;
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
function rand(a){ let s = a; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const WAIST = 712;

// paper shapes in bouquet space (540 x 960)
function backPath(c){            // big fan behind the flowers
  c.beginPath(); c.moveTo(258, WAIST + 6);
  c.bezierCurveTo(150, 600, 40, 470, 18, 300);
  c.quadraticCurveTo(70, 268, 112, 228); c.quadraticCurveTo(150, 250, 196, 196);
  c.quadraticCurveTo(250, 222, 300, 186); c.quadraticCurveTo(350, 230, 400, 214);
  c.quadraticCurveTo(450, 260, 522, 290);
  c.bezierCurveTo(500, 470, 390, 600, 282, WAIST + 6); c.closePath();
}
function innerPath(c){           // second, lighter sheet just behind the heads
  c.beginPath(); c.moveTo(262, WAIST);
  c.bezierCurveTo(170, 610, 84, 500, 64, 360);
  c.quadraticCurveTo(160, 300, 270, 318); c.quadraticCurveTo(380, 300, 478, 352);
  c.bezierCurveTo(460, 500, 370, 610, 278, WAIST); c.closePath();
}
function frontPath(c){           // front wrap: a V cone folded across the stems
  c.beginPath(); c.moveTo(34, 448);
  c.quadraticCurveTo(150, 488, 250, 548); c.quadraticCurveTo(360, 470, 506, 430);
  c.bezierCurveTo(470, 560, 360, 660, 290, WAIST + 10);
  c.lineTo(250, WAIST + 10);
  c.bezierCurveTo(170, 650, 70, 560, 34, 448); c.closePath();
}
function flapPath(c){            // the folded-over flap (lighter) on the left
  c.beginPath(); c.moveTo(34, 448); c.quadraticCurveTo(150, 488, 250, 548);
  c.lineTo(282, WAIST + 10); c.lineTo(250, WAIST + 10);
  c.bezierCurveTo(170, 650, 70, 560, 34, 448); c.closePath();
}
function ribbonPaint(c, r){
  const y = WAIST;
  const g = c.createLinearGradient(0, y - 16, 0, y + 16); g.addColorStop(0, r[0]); g.addColorStop(1, r[1]);
  c.fillStyle = g;
  c.beginPath(); c.roundRect(236, y - 14, 68, 30, 6); c.fill();                       // band
  for (const s of [-1, 1]) {                                                         // loops
    c.beginPath(); c.moveTo(270, y);
    c.bezierCurveTo(270 + s * 30, y - 62, 270 + s * 98, y - 46, 270 + s * 84, y - 4);
    c.bezierCurveTo(270 + s * 92, y + 30, 270 + s * 40, y + 30, 270, y); c.fill();
  }
  for (const s of [-1, 1]) {                                                         // tails
    c.beginPath(); c.moveTo(270 + s * 6, y + 8);
    c.quadraticCurveTo(270 + s * 34, y + 80, 270 + s * 40, y + 170);
    c.lineTo(270 + s * 56, y + 156); c.lineTo(270 + s * 66, y + 176);
    c.quadraticCurveTo(270 + s * 58, y + 80, 270 + s * 22, y + 6); c.fill();
  }
  c.fillStyle = r[1]; c.beginPath(); c.ellipse(270, y + 1, 17, 15, 0, 0, 6.283); c.fill();
  c.fillStyle = r[0]; c.beginPath(); c.ellipse(268, y - 2, 11, 9, 0, 0, 6.283); c.fill();
}

function paintLayer(kind, P){
  const c = document.createElement("canvas"); c.width = BW; c.height = BH;
  const g = c.getContext("2d");
  const lin = (x0, y0, x1, y1, a, b) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
  if (kind === "back") {
    g.fillStyle = lin(0, 200, 0, WAIST, P.back[0], P.back[1]); backPath(g); g.fill();
    g.save(); backPath(g); g.clip(); g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 3;   // creases
    for (const [x, y] of [[112, 228], [196, 196], [300, 186], [400, 214]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + 270) / 2, 470, 270, WAIST); g.stroke(); }
    g.restore();
    g.fillStyle = lin(0, 300, 0, WAIST, P.inner[0], P.inner[1]); innerPath(g); g.fill();
  } else if (kind === "front") {
    g.fillStyle = lin(500, 430, 260, WAIST, P.front[0], P.front[1]); frontPath(g); g.fill();
    g.fillStyle = lin(34, 448, 260, WAIST, P.flap[0], P.flap[1]); flapPath(g); g.fill();
    g.save(); frontPath(g); g.clip(); g.strokeStyle = "rgba(0,0,0,.16)"; g.lineWidth = 3;
    for (const [x, y] of [[330, 500], [420, 462]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(310, 600, 276, WAIST + 6); g.stroke(); }
    g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(34, 448); g.quadraticCurveTo(150, 488, 250, 548); g.lineTo(282, WAIST + 10); g.stroke();
    g.restore();
  } else ribbonPaint(g, P.ribbon);
  return g.getImageData(0, 0, BW, BH).data;
}

function makeBouquet(img, P, seed){
  const r = rand(seed || 7);
  const L = { x:[], y:[], col:[], hot:[], sz:[], layer:[] };
  const push = (x, y, R, G, B, k, sz, layer) => {
    L.x.push(x); L.y.push(y); L.sz.push(sz); L.layer.push(layer);
    L.col.push((255 << 24) | (Math.min(255, B * k) << 16) | (Math.min(255, G * k) << 8) | Math.min(255, R * k));
    L.hot.push((255 << 24) | (Math.min(255, B * 1.4 + 90) << 16) | (Math.min(255, G * 1.4 + 90) << 8) | Math.min(255, R * 1.4 + 90));
  };
  // layer 0: paper behind
  const back = paintLayer("back", P), front = paintLayer("front", P), rib = paintLayer("ribbon", P);
  const sample = (D, layer, step, sz, jit) => {
    for (let y = 0; y < BH; y += step) for (let x = (y / step) % 2 ? step / 2 : 0; x < BW; x += step) {
      const i = ((y | 0) * BW + (x | 0)) * 4; if (D[i + 3] < 200) continue;
      const k = .9 + r() * .22;
      push(x + (r() - .5) * jit, y + (r() - .5) * jit, D[i], D[i + 1], D[i + 2], k, sz, layer);
    }
  };
  // (no back paper: flowers stand free above the wrap)
  const inBack = (x, y) => { x |= 0; y |= 0; return x >= 0 && x < BW && y >= 0 && y < BH && back[(y * BW + x) * 4 + 3] > 120; };
  // layer 1: flowers from the photo (heads up top, stems run down past the ribbon)
  const c = document.createElement("canvas"); c.width = BW; c.height = BH;
  const g = c.getContext("2d"); g.filter = "saturate(1.18) contrast(1.06)"; g.drawImage(img, 0, 0, BW, BH);
  const d = g.getImageData(0, 0, BW, BH).data;
  const frontA = (x, y) => { x |= 0; y |= 0; return x >= 0 && x < BW && y >= 0 && y < BH && (front[(y * BW + x) * 4 + 3] > 200 || rib[(y * BW + x) * 4 + 3] > 200); };
  const lumAt = (x, y) => { const i = (y * BW + x) * 4; return (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10; };
  const keepPt = (tx, ty) => !(ty > 920 || (ty > WAIST - 10 && Math.abs(tx - 270) > 40) || (ty > 470 && ty <= WAIST - 10 && !inBack(tx, ty)) || (ty > 380 && ty < 520 && Math.abs(tx - 270) > 230) || frontA(tx, ty));
  // every 2nd pixel becomes a 2x2 dot: solid like a photo, grainy up close (same feel as Reel 1)
  for (let y = 0; y < BH; y += 2) for (let x = 0; x < BW; x += 2) {
    const i = (y * BW + x) * 4, R = d[i], G = d[i + 1], B = d[i + 2], Lm = (R * 3 + G * 6 + B) / 10;
    if (Lm < 16 || r() > Math.min(1, .72 + Lm / 40)) continue;
    const tx = 270 + (x - 270) * .94, ty = 30 + y * .9;
    if (!keepPt(tx, ty)) continue;
    push(tx + .2, ty + .2, R, G, B, 1 + r() * .2, 3, 1);
  }
  // glowing fibres on the flower edges (pre-drawn once)
  const fib = document.createElement("canvas"); fib.width = BW; fib.height = BH; const fc = fib.getContext("2d");
  const on = (x, y) => x > 0 && y > 0 && x < BW - 1 && y < BH - 1 && lumAt(x, y) > 24;
  fc.lineWidth = 1; fc.globalAlpha = .85;
  for (let y = 6; y < BH - 6; y += 2) for (let x = 6; x < BW - 6; x += 2) {
    if (!on(x, y) || (on(x - 2, y) && on(x + 2, y) && on(x, y - 2) && on(x, y + 2))) continue;
    if (r() > .55) continue;
    let dx = (on(x - 5, y) ? 1 : 0) - (on(x + 5, y) ? 1 : 0), dy = (on(x, y - 5) ? 1 : 0) - (on(x, y + 5) ? 1 : 0);
    if (!dx && !dy) continue;
    const tx = 270 + (x - 270) * .94, ty = 30 + y * .9; if (!keepPt(tx, ty) || ty > WAIST - 20) continue;
    const ang = Math.atan2(dy, dx) + (r() - .5) * .7, L = 3 + 11 * r() ** 1.5, i = (y * BW + x) * 4;
    fc.strokeStyle = `rgb(${Math.min(255, d[i] * 1.35 + 40)},${Math.min(255, d[i + 1] * 1.35 + 40)},${Math.min(255, d[i + 2] * 1.35 + 40)})`;
    fc.beginPath(); fc.moveTo(tx, ty); fc.lineTo(tx + Math.cos(ang) * L, ty + Math.sin(ang) * L); fc.stroke();
  }
  // layer 2: front wrap, layer 3: ribbon
  sample(front, 2, 3, 2, .5);
  sample(rib, 3, 3, 2, .4);
  // mask: front wrap + ribbon hide whatever is behind them
  const mask = new Uint8Array(BW * BH);
  for (let i = 0; i < BW * BH; i++) if (front[i * 4 + 3] > 200 || rib[i * 4 + 3] > 200) mask[i] = 1;

  const n = L.x.length, o = { n, mask, tx: new Float32Array(L.x), ty: new Float32Array(L.y), col: new Uint32Array(L.col), hot: new Uint32Array(L.hot),
    sz: new Uint8Array(L.sz), layer: new Uint8Array(L.layer), ox: new Float32Array(n), oy: new Float32Array(n), dl: new Float32Array(n), ph: new Float32Array(n) };
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, rr = 180 + 480 * Math.pow(r(), 1.3);
    o.ox[i] = Math.cos(a) * rr; o.oy[i] = Math.sin(a) * rr * .8;
    // flowers settle top-down first, paper wraps around them after
    o.dl[i] = o.layer[i] === 1 ? .45 * (o.ty[i] / BH) + .25 * r() : .35 + .3 * r() + (o.layer[i] === 3 ? .15 : 0);
    o.ph[i] = r() * 6.283;
  }
  // order: back paper, flowers, front, ribbon (already in that order)
  o.cv = document.createElement("canvas"); o.cv.width = BW; o.cv.height = BH;
  o.cx = o.cv.getContext("2d");
  o.flw = document.createElement("canvas"); o.flw.width = BW; o.flw.height = BH; o.fcx = o.flw.getContext("2d");
  o.fib = fib; o.gq = document.createElement("canvas"); o.gq.width = BW / 4; o.gq.height = BH / 4; o.gqx = o.gq.getContext("2d");
  o.buf = o.cx.createImageData(BW, BH); o.px = new Uint32Array(o.buf.data.buffer);
  o.fbuf = o.cx.createImageData(BW, BH); o.fpx = new Uint32Array(o.fbuf.data.buffer);
  return o;
}

// opts: prog (0..1 assembly), t (seconds), live (0/1 wobble), glow (0..1), mx,my (cursor in bouquet space)
function drawBouquet(B, opts){
  const px = B.px, fpx = B.fpx, prog = opts.prog, t = opts.t, live = opts.live ?? 1; opts.glow = opts.glow ?? .75;
  px.fill(0); if (opts.glow) fpx.fill(0);
  const sway = Math.sin(t * 1.1);
  const assembled = prog >= 1;
  for (let i = 0; i < B.n; i++) {
    let loc = assembled ? 1 : (prog * 1.6 - B.dl[i]) / .55;
    if (loc <= 0) continue; if (loc > 1) loc = 1;
    const k = (1 - loc) ** 3, ly = B.layer[i], ty = B.ty[i];
    const h = ly === 1 ? Math.max(0, 1 - ty / 620) : 0;             // flower heads sway, paper barely moves
    const wob = ly === 1 ? .7 : .25;
    let x = B.tx[i] + B.ox[i] * k + (Math.sin(t * 2 + B.ph[i]) * wob + sway * 5 * h * h) * live;
    let y = ty + B.oy[i] * k + Math.cos(t * 1.6 + B.ph[i]) * .8 * wob * live;
    const xi = x | 0, yi = y | 0, s = B.sz[i];
    if (xi < 0 || xi >= BW - s || yi < 0 || yi >= BH - s) continue;
    if (ly < 2 && loc === 1 && B.mask[yi * BW + xi]) continue;           // hidden behind the front wrap
    let c = loc < 1 ? B.hot[i] : B.col[i];
    if (ly === 1 && loc === 1 && live && Math.sin(t * 3 + B.ph[i] * 7) > .997) c = B.hot[i];
    const o = yi * BW + xi;
    if (s === 1) px[o] = c;
    else if (s === 2) { px[o] = px[o + 1] = px[o + BW] = px[o + BW + 1] = c; }
    else { px[o] = px[o + 1] = px[o + 2] = px[o + BW] = px[o + BW + 1] = px[o + BW + 2] = px[o + 2 * BW] = px[o + 2 * BW + 1] = px[o + 2 * BW + 2] = c; }
    if (opts.glow && ly === 1) fpx[o] = c;
  }
  B.cx.putImageData(B.buf, 0, 0);
  const fibA = clamp01((prog - .75) * 4) * (.55 + .15 * Math.sin(t * 3));
  if (fibA > 0) { B.cx.save(); B.cx.globalCompositeOperation = "lighter"; B.cx.globalAlpha = fibA;
    B.cx.translate(Math.sin(t * 1.1) * 2, 0); B.cx.drawImage(B.fib, 0, 0); B.cx.restore(); }
  if (opts.glow) {
    B.fcx.putImageData(B.fbuf, 0, 0);
    B.gqx.clearRect(0, 0, BW / 4, BH / 4); B.gqx.filter = "blur(3px)"; B.gqx.drawImage(B.flw, 0, 0, BW / 4, BH / 4); B.gqx.filter = "none";
    B.cx.save(); B.cx.globalCompositeOperation = "lighter"; B.cx.globalAlpha = (.5 + .06 * Math.sin(t * 1.3)) * opts.glow;
    B.cx.drawImage(B.gq, 0, 0, BW, BH); B.cx.restore();
  }
  return B.cv;
}

const PRODUCTS = [
  { key: "rose", name: "Red Velvet Roses", price: 1499, tag: "Bestseller", desc: "Twelve red roses in kraft paper, tied with a satin bow.",
    paper: { back: ["#c99a6c", "#8d6440"], inner: ["#ead2b2", "#c9a27a"], front: ["#d8b083", "#a97c50"], flap: ["#ecd2ac", "#c9a073"], ribbon: ["#d01f3c", "#7e0d22"] } },
  { key: "sun", name: "Sunshine Bunch", price: 1299, tag: "Feel-good", desc: "Golden sunflowers in cream paper with a kraft inner wrap.",
    paper: { back: ["#c99a6c", "#8d6440"], inner: ["#f6efe2", "#ddd0b8"], front: ["#fbf6ec", "#d9ccb4"], flap: ["#ffffff", "#ece3d2"], ribbon: ["#e9c56a", "#a7822c"] } },
  { key: "lily", name: "Blush Lilies", price: 1799, tag: "New in", desc: "Pink lilies and buds wrapped in blush paper and a silk ribbon.",
    paper: { back: ["#e7b9c2", "#b67d8b"], inner: ["#fff4f3", "#f0d6d8"], front: ["#f4cfd4", "#cf98a3"], flap: ["#fff0f1", "#ecc6cc"], ribbon: ["#9e2f55", "#5e1530"] } },
];

// ---------- drifting petals ----------
// each bouquet sheds its own petals: velvet rose petals, long sunflower rays, pointed lily petals
const PETAL_COLS = { rose: ["#b3122d", "#d4223f", "#8a0a20"], sun: ["#f7c21b", "#ffd447", "#eaa414"], lily: ["#f49cc0", "#fbc2d8", "#ea86b0"] };
function makePetals(n, seed){ const r = rand(seed || 3);
  return Array.from({ length: n }, () => ({ x: r(), y: r(), s: .6 + r() * .9, sp: .35 + r() * .6, sw: r() * 6.28, rot: r() * 6.28, vr: (r() - .5) * 3, ci: (r() * 3) | 0, z: r() })); }
function petal(c, s, col, key){
  c.beginPath();
  if (key === "sun") {          // long, narrow ray with a pointed tip
    const w = s * .38; c.moveTo(0, -s * 1.25); c.bezierCurveTo(w, -s * .7, w * 1.1, s * .5, 0, s * .95); c.bezierCurveTo(-w * 1.1, s * .5, -w, -s * .7, 0, -s * 1.25);
    const g = c.createLinearGradient(0, -s, 0, s); g.addColorStop(0, "#ffe27a"); g.addColorStop(.6, col); g.addColorStop(1, "#b9700c"); c.fillStyle = g; c.fill();
    c.strokeStyle = "#c9850f88"; c.lineWidth = .8; c.beginPath(); c.moveTo(0, -s); c.lineTo(0, s * .8); c.stroke();
  } else if (key === "lily") {  // pointed lily petal, darker centre line and little spots
    const w = s * .55; c.moveTo(0, -s * 1.2); c.bezierCurveTo(w, -s * .5, w, s * .5, 0, s); c.bezierCurveTo(-w, s * .5, -w, -s * .5, 0, -s * 1.2);
    const g = c.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, "#fff3f8"); g.addColorStop(.5, col); g.addColorStop(1, "#fff3f8"); c.fillStyle = g; c.fill();
    c.strokeStyle = "#c2457e"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -s * .9); c.lineTo(0, s * .7); c.stroke();
    c.fillStyle = "#a8305f"; for (const [dx, dy] of [[-.15, .1], [.18, .25], [-.1, .45], [.12, -.1]]) { c.beginPath(); c.arc(dx * s, dy * s, s * .06, 0, 6.283); c.fill(); }
  } else {                      // round, cupped velvet rose petal
    c.moveTo(0, s); c.bezierCurveTo(s * 1.15, s * .6, s * 1.05, -s * .9, s * .2, -s * .85); c.quadraticCurveTo(0, -s * .62, -s * .2, -s * .85);
    c.bezierCurveTo(-s * 1.05, -s * .9, -s * 1.15, s * .6, 0, s);
    const g = c.createRadialGradient(0, s * .2, s * .1, 0, 0, s * 1.1); g.addColorStop(0, "#5e0614"); g.addColorStop(.45, col); g.addColorStop(1, "#e8475f"); c.fillStyle = g; c.fill();
  }
}
// box: {x,y,w,h} area they drift through; dir: "up" (lifted off the bouquet) or "fall"
function drawPetals(c, P, key, t, box, amt, size, dir){
  if (amt <= 0) return; const cols = PETAL_COLS[key];
  for (const p of P) {
    let k = (p.y + t * p.sp * .12) % 1; if (dir === "up") k = 1 - k;
    const x = box.x + (p.x + Math.sin(t * .7 + p.sw) * .06) * box.w, y = box.y + k * box.h;
    const fade = Math.min(1, k * 6, (1 - k) * 6) * amt;
    c.save(); c.globalAlpha = fade * (.55 + .45 * p.z); c.translate(x, y); c.rotate(p.rot + t * p.vr);
    c.scale(Math.cos(t * 1.7 + p.sw) * .9 + .1, 1); petal(c, size * p.s * (.6 + .6 * p.z), cols[p.ci], key); c.restore();
  }
}
