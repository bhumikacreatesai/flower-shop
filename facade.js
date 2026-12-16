// Storefront (sketch + painted). World is 1600 x 900.
const WW = 1600, WH = 900;
const lg = (c, x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
let SPR = [null, null, null];
// ================= scene drawing (world 1600x900) =================
function rr(c, x, y, w, h, r){ c.beginPath(); c.roundRect(x, y, w, h, r); }
function dotBunch(c, x, y, r, cols, seed){
  const R = rand(seed);
  c.strokeStyle = "#3f6b35"; c.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x + (R() - .5) * 10, y + r * 1.6); c.lineTo(x + (R() - .5) * r * 1.6, y + (R() - .5) * r); c.stroke(); }
  for (let i = 0; i < 70; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * r; const cc = cols[(R() * cols.length) | 0];
    c.fillStyle = `rgb(${cc})`; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .8, 1.6 + R() * 2.4, 0, 6.283); c.fill(); }
}
const MIX = [[230,60,90],[255,190,60],[250,170,205],[255,240,230]];
// each part: path + paint colour. In "sketch" mode only the outline is drawn.
function facadeParts(){
  const P = [];
  const add = (fn, fill, opt = {}) => P.push({ fn, fill, ...opt });
  add(c => { c.beginPath(); c.rect(250, 40, 1100, 770); }, "#7a2c40");                         // building
  add(c => { c.beginPath(); c.rect(230, 40, 1140, 34); }, "#efe0cc");                           // cornice
  add(c => { c.beginPath(); c.rect(240, 74, 1120, 12); }, "#d7c3a8");
  for (const x of [400, 1000]) {                                                                // upper windows
    add(c => { c.beginPath(); c.roundRect(x, 120, 200, 170, [90, 90, 4, 4]); }, "#ffd79a", { glow: 1 });
    add(c => { c.beginPath(); c.moveTo(x + 100, 120); c.lineTo(x + 100, 290); c.moveTo(x, 205); c.lineTo(x + 200, 205); }, null, { line: "#efe0cc", w: 8 });
    add(c => { c.beginPath(); c.roundRect(x - 14, 290, 228, 16, 3); }, "#efe0cc");
    add(c => { c.beginPath(); c.roundRect(x - 4, 306, 208, 34, 4); }, "#4a2f28", { bunch: [x + 100, 300, 34] });
  }
  add(c => { c.beginPath(); c.roundRect(470, 360, 660, 62, 8); }, "#1f1418", { sign: 1 });     // sign board
  add(c => { c.beginPath(); c.moveTo(340, 470); c.lineTo(380, 430); c.lineTo(1220, 430); c.lineTo(1260, 470); c.closePath(); }, "#efe0cc", { awning: 1 });
  add(c => { c.beginPath(); c.rect(370, 490, 540, 290); }, "#ffd79a", { shopwin: 1 });           // shop window
  add(c => { c.beginPath(); c.rect(370, 490, 540, 290); c.moveTo(550, 490); c.lineTo(550, 780); c.moveTo(730, 490); c.lineTo(730, 780); c.moveTo(370, 560); c.lineTo(910, 560); }, null, { line: "#efe0cc", w: 10 });
  add(c => { c.beginPath(); c.rect(350, 780, 580, 24); }, "#efe0cc");
  add(c => { c.beginPath(); c.roundRect(990, 490, 200, 300, [100, 100, 0, 0]); }, "#1f4a44");     // door
  add(c => { c.beginPath(); c.roundRect(1020, 520, 140, 150, [70, 70, 4, 4]); }, "#ffd79a", { glow: 1 });
  add(c => { c.beginPath(); c.arc(1170, 690, 7, 0, 6.283); }, "#e9b85e");
  add(c => { c.beginPath(); c.roundRect(1045, 600, 90, 40, 4); }, "#efe0cc", { open: 1 });
  add(c => { c.beginPath(); c.rect(960, 790, 260, 16); }, "#d7c3a8");
  add(c => { c.beginPath(); c.moveTo(1235, 560); c.lineTo(1265, 560); c.lineTo(1258, 600); c.lineTo(1242, 600); c.closePath(); }, "#e9b85e", { lamp: [1250, 585] });
  for (const [x, s] of [[290, 3], [1270, 5], [1320, 7]]) {                                       // buckets on the street
    add(c => { c.beginPath(); c.moveTo(x - 28, 730); c.lineTo(x + 28, 730); c.lineTo(x + 22, 800); c.lineTo(x - 22, 800); c.closePath(); }, "#a9adb4", { bunch: [x, 700, 34], seed: s });
  }
  return P;
}
const FACADE = facadeParts();
function drawFacade(c, mode, tt){
  const sketch = mode === "sketch";
  c.lineJoin = "round"; c.lineCap = "round";
  if (!sketch) {             // dusk sky + street
    c.fillStyle = lg(c, 0, 0, 0, 820, "#2f2850", "#d98b84"); c.fillRect(-900, -400, WW + 1800, 1220);
    c.fillStyle = "#3b3035"; c.fillRect(-900, 806, WW + 1800, 600);
    c.fillStyle = "#4b3e43"; c.fillRect(-900, 806, WW + 1800, 14);
    const g = c.createRadialGradient(1470, 300, 0, 1470, 300, 260); g.addColorStop(0, "#ffd8a066"); g.addColorStop(1, "#ffd8a000");
    c.fillStyle = g; c.fillRect(1210, 40, 520, 520);
    c.fillStyle = "#2a2226"; c.fillRect(1464, 300, 10, 510); c.fillStyle = "#ffe2b0"; c.beginPath(); c.roundRect(1448, 268, 42, 50, 8); c.fill();
  } else {
    c.strokeStyle = "#4a3b36"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-900, 806); c.lineTo(WW + 900, 806); c.stroke();
    c.beginPath(); c.moveTo(1469, 806); c.lineTo(1469, 300); c.stroke(); c.beginPath(); c.roundRect(1448, 268, 42, 50, 8); c.stroke();
  }
  for (const part of FACADE) {
    part.fn(c);
    if (sketch) {
      c.strokeStyle = "#4a3b36"; c.lineWidth = part.line ? 2.4 : 2;
      c.stroke(); c.save(); c.translate(1.4, -1); c.globalAlpha = .35; c.stroke(); c.restore();
    } else if (part.line) { c.strokeStyle = part.line; c.lineWidth = part.w; c.stroke(); }
    else {
      if (part.shopwin) { const g = c.createRadialGradient(640, 640, 20, 640, 640, 360); g.addColorStop(0, "#ffe4b4"); g.addColorStop(1, "#c4703e"); c.fillStyle = g; }
      else if (part.glow) { const g = c.createLinearGradient(0, 120, 0, 680); g.addColorStop(0, "#ffe9bf"); g.addColorStop(1, "#e79a58"); c.fillStyle = g; }
      else c.fillStyle = part.fill;
      c.fill();
      if (part.awning) { c.save(); c.clip(); for (let x = 300; x < 1300; x += 60) { c.fillStyle = "#c2435e"; c.fillRect(x, 420, 30, 60); } c.restore(); }
    }
    if (part.awning) {          // scalloped edge
      for (let x = 340; x < 1260; x += 46) { c.beginPath(); c.arc(x + 23, 470, 23, 0, Math.PI);
        if (sketch) c.stroke(); else { c.fillStyle = ((x - 340) / 46) % 2 < 1 ? "#c2435e" : "#efe0cc"; c.fill(); } }
    }
    if (part.sign) {
      c.font = "italic 600 44px 'Playfair Display', serif"; c.textAlign = "center"; c.textBaseline = "middle";
      if (sketch) { c.lineWidth = 1.2; c.strokeText("Petal Pixels · Florist", 800, 392); }
      else { c.fillStyle = "#f3c98b"; c.shadowColor = "#f3c98b"; c.shadowBlur = 16; c.fillText("Petal Pixels · Florist", 800, 392); c.shadowBlur = 0; }
    }
    if (part.open) { c.font = "500 18px Jost"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = sketch ? "#4a3b36" : "#1f4a44"; c.fillText("OPEN", 1090, 621); }
    if (part.shopwin && !sketch) {
      c.fillStyle = "#8a4b2c"; c.fillRect(380, 742, 520, 12);                   // shelf inside the window
      SPR.forEach((s, i) => { if (s) c.drawImage(s, 372.85 + i * 170, 459.6, 166.3, 294.7); });
    }
    if (part.shopwin && sketch) { for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(460 + i * 170, 760); c.lineTo(430 + i * 170, 640); c.lineTo(500 + i * 170, 640); c.closePath(); c.stroke(); c.beginPath(); c.arc(465 + i * 170, 610, 34, 0, 6.283); c.stroke(); } }
    if (part.bunch) { if (!sketch) dotBunch(c, part.bunch[0], part.bunch[1], part.bunch[2], MIX, part.seed || part.bunch[0]);
      else { c.beginPath(); c.arc(part.bunch[0], part.bunch[1], part.bunch[2] * .8, 0, 6.283); c.stroke(); } }
    if (part.lamp && !sketch) { const g = c.createRadialGradient(1250, 590, 0, 1250, 590, 120); g.addColorStop(0, "#ffd8a0aa"); g.addColorStop(1, "#ffd8a000"); c.fillStyle = g; c.fillRect(1130, 470, 240, 240); }
  }
  if (!sketch) { c.fillStyle = "#00000018"; for (let y = 100; y < 800; y += 26) for (let x = 250 + (y % 52 ? 0 : 30); x < 1350; x += 60) c.fillRect(x, y, 56, 2); }
}

// ---------- people walking up to the shop ----------
const PEOPLE = [
  { x0: 160, dir: 1, v: 120, coat: "#2f4858", pants: "#22262b", skin: "#d9a07f", hair: "#2b1d16", hs: "short", carry: "bag", h: 205, scarf: "#c2435e" },
  { x0: 860, dir: 1, v: 95, coat: "#c9a46a", pants: "#3a2f2a", skin: "#f0c3a4", hair: "#6b3d22", hs: "long", carry: "flowers", h: 192, skirt: "#7a2c40" },
  { x0: 1560, dir: -1, v: 115, coat: "#7a2c40", pants: "#1f1a1d", skin: "#b67a5a", hair: "#1a1210", hs: "short", h: 210, long: 1 },
  { x0: 1330, dir: -1, v: 80, coat: "#e9dccb", pants: "#45504f", skin: "#e8b594", hair: "#2a1a12", hs: "bun", h: 186, skirt: "#56708a" },
  { x0: -60, dir: 1, v: 150, coat: "#4f6b4a", pants: "#2a2a2a", skin: "#c58d6c", hair: "#3b2a1e", hs: "short", h: 214, scarf: "#e9b85e" },
  { x0: 1760, dir: -1, v: 140, coat: "#3d3466", pants: "#22202b", skin: "#f2c6a8", hair: "#8a5a32", hs: "long", carry: "flowers", h: 198, long: 1 },
  { x0: 410, stand: 1, dir: 1, coat: "#b0475c", pants: "#2b2326", skin: "#e2aa8a", hair: "#241712", hs: "long", h: 196, skirt: "#2b2326", scarf: "#efe0cc" },
  { x0: 880, stand: 1, dir: -1, coat: "#56708a", pants: "#23262a", skin: "#c79173", hair: "#121010", hs: "short", h: 210, long: 1 },
];
const DOOR = 1090, FEET = 872, PAPER = "#f4efe8", INK = "#4a3b36";
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
function drawPerson(c, P, x, ph, sketch, a){
  const H = P.h, walk = P.stand ? 0 : 1;
  c.save(); c.globalAlpha *= a; c.lineCap = "round"; c.lineJoin = "round";
  c.translate(x, FEET - Math.abs(Math.sin(ph)) * .014 * H * walk); c.scale(P.dir || 1, 1);
  // fill a shape, or outline it in the sketch
  const paint = col => { if (sketch) { c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); } else { c.fillStyle = col; c.fill(); } };
  const limb = (pts, w, col) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]);
    if (sketch) { c.strokeStyle = INK; c.lineWidth = w + 3; c.stroke(); c.strokeStyle = PAPER; c.lineWidth = w - 1; c.stroke(); } else { c.strokeStyle = col; c.lineWidth = w; c.stroke(); } };
  const hipY = -.48 * H, shY = -.79 * H;
  const leg = (s, col) => {
    const a1 = Math.sin(ph + s) * .45 * walk, bend = Math.max(0, -Math.cos(ph + s)) * .7 * walk;
    const kx = Math.sin(a1) * .25 * H, ky = hipY + Math.cos(a1) * .25 * H;
    const ax = kx + Math.sin(a1 - bend) * .24 * H, ay = Math.min(-.02 * H, ky + Math.cos(a1 - bend) * .24 * H);
    limb([[0, hipY], [kx, ky], [ax, ay]], .075 * H, col);
    c.beginPath(); c.ellipse(ax + .03 * H, ay + .006 * H, .05 * H, .019 * H, 0, 0, 6.283); paint("#1c1614");
  };
  const arm = (s, col, front) => {
    const a1 = -Math.sin(ph + s) * .42 * walk + (P.stand ? .12 : 0), ex = Math.sin(a1) * .17 * H, ey = shY + .02 * H + Math.cos(a1) * .17 * H;
    const a2 = a1 + .35 + (front && P.carry === "flowers" ? .9 : 0), hx = ex + Math.sin(a2) * .15 * H, hy = ey + Math.cos(a2) * .15 * H;
    limb([[0, shY + .02 * H], [ex, ey], [hx, hy]], .062 * H, col);
    c.beginPath(); c.arc(hx, hy, .024 * H, 0, 6.283); paint(P.skin);
    return [hx, hy];
  };
  // back limbs (darker), body, then front limbs
  leg(Math.PI, shade(P.pants, .72)); arm(0, shade(P.coat, .72), false);
  leg(0, P.pants);
  if (P.skirt) { c.beginPath(); c.moveTo(-.08 * H, -.55 * H); c.lineTo(.08 * H, -.55 * H); c.lineTo(.13 * H, -.29 * H); c.quadraticCurveTo(0, -.27 * H, -.13 * H, -.29 * H); c.closePath(); paint(P.skirt); }
  const hem = P.long ? -.27 * H : -.43 * H, w = .1 * H;
  c.beginPath(); c.moveTo(-w * .55, shY - .01 * H); c.quadraticCurveTo(-w, shY - .01 * H, -w * .95, shY + .05 * H);
  c.lineTo(-w * .85, -.56 * H); c.lineTo(-w * (P.long ? 1.15 : 1), hem); c.quadraticCurveTo(0, hem + .015 * H, w * (P.long ? 1.15 : 1), hem);
  c.lineTo(w * .85, -.56 * H); c.lineTo(w * .95, shY + .05 * H); c.quadraticCurveTo(w, shY - .01 * H, w * .55, shY - .01 * H); c.closePath(); paint(P.coat);
  if (!sketch) {               // lapel, buttons and a soft shadow down the back
    c.fillStyle = shade(P.coat, .8); c.beginPath(); c.moveTo(-w * .95, shY + .05 * H); c.lineTo(-w * .85, -.56 * H); c.lineTo(-w * (P.long ? 1.15 : 1), hem); c.lineTo(-w * .55, hem); c.lineTo(-w * .5, shY); c.closePath(); c.fill();
    c.strokeStyle = shade(P.coat, 1.25); c.lineWidth = 2; c.beginPath(); c.moveTo(w * .1, shY); c.lineTo(w * .5, shY + .09 * H); c.lineTo(w * .55, hem + .02 * H); c.stroke();
    c.fillStyle = shade(P.coat, .6); for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(w * .68, shY + .14 * H + k * .07 * H, 2.2, 0, 6.283); c.fill(); }
  }
  // neck + head
  c.beginPath(); c.rect(-.022 * H, shY - .05 * H, .044 * H, .06 * H); paint(shade(P.skin, .9));
  if (P.scarf) { c.beginPath(); c.roundRect(-.06 * H, shY - .03 * H, .12 * H, .045 * H, 6); paint(P.scarf); c.beginPath(); c.roundRect(.02 * H, shY, .035 * H, .15 * H, 4); paint(shade(P.scarf, .85)); }
  const hy = -.895 * H, hr = .062 * H;
  if (P.hs === "long" && !sketch) { c.fillStyle = P.hair; c.beginPath(); c.moveTo(-hr * .2, hy - hr); c.quadraticCurveTo(-hr * 1.6, hy, -hr * 1.3, hy + hr * 2.3); c.lineTo(hr * .1, hy + hr * 1.4); c.closePath(); c.fill(); }
  c.beginPath(); c.ellipse(0, hy, hr, hr * 1.12, 0, 0, 6.283); paint(P.skin);
  c.beginPath(); c.moveTo(hr * .92, hy - hr * .2); c.lineTo(hr * 1.22, hy + hr * .25); c.lineTo(hr * .9, hy + hr * .32); paint(P.skin);   // nose
  if (!sketch) { c.fillStyle = "#2a1c18"; c.beginPath(); c.arc(hr * .55, hy - hr * .12, 1.8, 0, 6.283); c.fill();   // eye
    c.fillStyle = shade(P.skin, .88); c.beginPath(); c.ellipse(-hr * .1, hy + hr * .05, hr * .18, hr * .26, 0, 0, 6.283); c.fill(); }   // ear
  c.beginPath();
  if (P.hs === "bun") { c.arc(0, hy - hr * .15, hr * 1.06, Math.PI * .95, Math.PI * 2.05); c.closePath(); paint(P.hair); c.beginPath(); c.arc(-hr * .9, hy - hr * .95, hr * .5, 0, 6.283); paint(P.hair); }
  else if (P.hs === "long") { c.arc(0, hy - hr * .1, hr * 1.08, Math.PI * .9, Math.PI * 2.02); c.quadraticCurveTo(hr * .2, hy - hr * .5, -hr * .2, hy + hr * .2); c.closePath(); paint(P.hair); }
  else { c.arc(0, hy - hr * .12, hr * 1.04, Math.PI * .88, Math.PI * 2.05); c.lineTo(-hr * .35, hy - hr * .3); c.lineTo(-hr * .5, hy + hr * .35); c.closePath(); paint(P.hair); }
  // front arm + whatever they carry
  const [hx, hy2] = arm(Math.PI, P.coat, true);
  if (P.carry === "flowers") { if (sketch) { c.beginPath(); c.arc(hx + 6, hy2 - 22, 16, 0, 6.283); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); }
    else { c.fillStyle = "#e9dccb"; c.beginPath(); c.moveTo(hx - 4, hy2 + 8); c.lineTo(hx - 16, hy2 - 20); c.lineTo(hx + 22, hy2 - 22); c.lineTo(hx + 6, hy2 + 8); c.closePath(); c.fill();
      dotBunch(c, hx + 3, hy2 - 30, 15, [[230, 60, 90], [255, 240, 230], [255, 190, 60]], 77); } }
  if (P.carry === "bag") { c.beginPath(); c.roundRect(hx - 14, hy2 + 2, 30, 36, 4); paint("#d9c3a2");
    if (!sketch) { c.strokeStyle = "#a88f6c"; c.lineWidth = 2; c.beginPath(); c.arc(hx + 1, hy2 + 4, 8, Math.PI, 0); c.stroke(); } }
  c.restore();
}
// t: seconds; fade: overall alpha (they go inside as the camera zooms in)
function drawPeople(c, t, sketch, fade){
  if (fade <= 0) return;
  c.save(); c.globalAlpha = fade;
  const list = PEOPLE.map(P => {
    if (P.stand) return { P, x: P.x0 + Math.sin(t * .8 + P.x0) * 3, ph: 0, a: 1 };
    const dist = P.v * t, x = P.x0 + P.dir * dist;
    const past = P.dir * (x - DOOR);                      // > 0 once they reach the door
    const a = past > 0 ? Math.max(0, 1 - past / 60) : Math.min(1, 1 - (Math.abs(x - 800) - 900) / 80);
    return { P, x: past > 0 ? DOOR + P.dir * Math.min(past, 30) : x, ph: dist / 38, a: Math.max(0, Math.min(1, a)) };
  }).filter(o => o.a > 0).sort((a, b) => a.P.h - b.P.h);
  for (const o of list) {
    if (!sketch) { c.save(); c.globalAlpha *= .25 * o.a; c.fillStyle = "#000"; c.beginPath(); c.ellipse(o.x, FEET, o.P.h * .2, 7, 0, 0, 6.283); c.fill(); c.restore(); }
    drawPerson(c, o.P, o.x, o.ph, sketch, o.a);
  }
  c.restore();
}
