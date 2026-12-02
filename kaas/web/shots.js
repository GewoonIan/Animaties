// ---------- shot list: "Waarom is de kaasschaaf eigenlijk niet Nederlands?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(7) - .1, wd(26) - .1, wd(41) - .1, wd(55) - .1, wd(66) - .1, wd(77) - .1, wd(91) - .1, wd(105) - .1, VO_DUR + .25];
const UP = -260;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const THOR = { beard: true, beardCol: '#e0b060', beardMouth: true, hat: 'cap', capLift: .095, capCol: '#6a7a8a', noZip: true, cols: { hair: '#c8903a', hairDk: '#9a6a2a', jacket: '#8a5a3a', jacketDk: '#6a4428' } };

// ---------- helpers ----------
function burstBg(ctx, t, c1, c2, cx, cy, spin) {
  ctx.fillStyle = c1; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * spin); ctx.fillStyle = c2;
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2600, i * TAU / 18, (i + .5) * TAU / 18); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  const g = ctx.createRadialGradient(cx, cy, 120, cx, cy, 1300); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
}
function slam(ctx, str, x, y, size, t, t0, bg = '#d8443a', rot = -.06) {
  const k = clamp((t - t0) / .13); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(2.3, 1, easeIn(k)); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, k * 2); label(ctx, str, 0, 0, size, 1, '#fff', bg); ctx.restore();
}
// Gouda block, 3/4 view: front face w x h, top depth d; `cut` 0..1 shaves the top away
function cheese(ctx, x, y, w, h, d = 60, col = '#ffd23a') {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + d, -h - d * .6); ctx.lineTo(w / 2 + d, -h - d * .6); ctx.lineTo(w / 2, -h); ctx.closePath(); fillStroke(ctx, '#ffe27a', 6);
  ctx.beginPath(); ctx.moveTo(w / 2, -h); ctx.lineTo(w / 2 + d, -h - d * .6); ctx.lineTo(w / 2 + d, -d * .6); ctx.lineTo(w / 2, 0); ctx.closePath(); fillStroke(ctx, '#e8b830', 6);
  rrect(ctx, -w / 2, -h, w, h, 4); fillStroke(ctx, col, 6);
  ctx.fillStyle = 'rgba(200,140,20,.35)'; for (const [u, v, r] of [[.25, .35, .06], [.7, .6, .05], [.45, .75, .04]]) { if (h > 60) { circle(ctx, -w / 2 + u * w, -h + v * h, r * Math.min(w, 300)); ctx.fill(); } }
  line(ctx, -w / 2, -10, w / 2, -10, 8, '#e8b830');
  ctx.restore();
}
// cheese slicer (top-ish view): handle + flat blade with a slot. s = scale, rot
function kaasschaaf(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -22, 20, 44, 190, 20); fillStroke(ctx, '#8a5a3a', 7); line(ctx, -8, 60, -8, 180, 5, 'rgba(255,255,255,.25)');
  rrect(ctx, -14, -10, 28, 40, 6); fillStroke(ctx, '#b8c0cc', 6);
  ctx.beginPath(); ctx.moveTo(-70, -20); ctx.lineTo(70, -20); ctx.lineTo(80, -150); ctx.quadraticCurveTo(0, -175, -80, -150); ctx.closePath(); fillStroke(ctx, '#d6dce6', 7);
  rrect(ctx, -52, -108, 104, 18, 9); fillStroke(ctx, '#3d4660', 4);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-40, -40); ctx.lineTo(-50, -140); ctx.lineTo(-68, -140); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function cheeseSlice(ctx, x, y, w, rot = 0, curl = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -curl * w * .4, w / 2, 0); ctx.lineTo(w / 2, 10); ctx.quadraticCurveTo(0, 10 - curl * w * .4, -w / 2, 10); ctx.closePath(); fillStroke(ctx, '#ffe27a', 5); ctx.restore(); }
function flagNL(ctx, x, y, w, h) { flagStripes(ctx, x, y, w, h, ['#ae1c28', '#ffffff', '#21468b']); }
function flagStripes(ctx, x, y, w, h, cols) { ctx.save(); ctx.translate(x, y); rrect(ctx, 0, 0, w, h, 4); ctx.save(); ctx.clip(); cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * h / cols.length, w, h / cols.length + 1); }); ctx.restore(); rrect(ctx, 0, 0, w, h, 4); fillStroke(ctx, null, 5); ctx.restore(); }
function flagNO(ctx, x, y, w, h) { ctx.save(); ctx.translate(x, y); rrect(ctx, 0, 0, w, h, 4); ctx.save(); ctx.clip(); ctx.fillStyle = '#ba0c2f'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#fff'; ctx.fillRect(w * .28, 0, w * .2, h); ctx.fillRect(0, h * .38, w, h * .24); ctx.fillStyle = '#00205b'; ctx.fillRect(w * .32, 0, w * .12, h); ctx.fillRect(0, h * .44, w, h * .12); ctx.restore(); rrect(ctx, 0, 0, w, h, 4); fillStroke(ctx, null, 5); ctx.restore(); }
function toothpickFlag(ctx, x, y, s, which, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); line(ctx, 0, 0, 0, -170, 7, '#e8c89a'); if (which === 'NO') flagNO(ctx, 0, -170, 120, 84); else flagNL(ctx, 0, -170, 120, 84); ctx.restore(); }
function woodPlane(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(150, 0); ctx.lineTo(140, -60); ctx.lineTo(-130, -60); ctx.closePath(); fillStroke(ctx, '#b8804a', 7); ctx.beginPath(); ctx.moveTo(-30, -60); ctx.lineTo(10, -130); ctx.lineTo(30, -60); ctx.closePath(); fillStroke(ctx, '#8a8f99', 6); circle(ctx, -100, -80, 26); fillStroke(ctx, '#8a5a3a', 6); ctx.beginPath(); ctx.moveTo(60, -60); ctx.quadraticCurveTo(110, -150, 140, -60); fillStroke(ctx, '#8a5a3a', 6); ctx.restore(); }
function shaving(ctx, x, y, r, rot, col = '#f2d4a0') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let a = 0; a < 9; a += .25) { const rr = r * (1 - a / 12); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .7); } ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
function bulb(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)) * s; ctx.scale(sc, sc); ctx.save(); ctx.globalAlpha = .5 + .3 * Math.sin(t * 10); for (let i = 0; i < 10; i++) { const a = i * TAU / 10; line(ctx, Math.cos(a) * 80, Math.sin(a) * 80 - 10, Math.cos(a) * 120, Math.sin(a) * 120 - 10, 8, '#fff3a0'); } ctx.restore(); circle(ctx, 0, -10, 55); fillStroke(ctx, '#ffe066', 7); rrect(ctx, -24, 40, 48, 36, 6); fillStroke(ctx, '#b8c0cc', 6); line(ctx, -14, 10, 0, -20, 5, '#e8a020'); line(ctx, 14, 10, 0, -20, 5, '#e8a020'); ctx.restore(); }
function workshop(ctx, t) {
  ctx.fillStyle = '#c89a62'; ctx.fillRect(-300, -300, W + 600, 2000);
  for (let x = -300; x < W + 300; x += 110) line(ctx, x, -300, x, 1500, 5, 'rgba(90,50,20,.35)');
  // window with snowy mountains
  rrect(ctx, 620, 300, 380, 360, 10); fillStroke(ctx, '#bfe6ff', 9);
  ctx.save(); rrect(ctx, 620, 300, 380, 360, 10); ctx.clip();
  for (const [mx, mh] of [[660, 220], [800, 290], [950, 200]]) { ctx.beginPath(); ctx.moveTo(mx - 150, 660); ctx.lineTo(mx, 660 - mh); ctx.lineTo(mx + 150, 660); ctx.closePath(); fillStroke(ctx, '#8a9aaa', 5); ctx.beginPath(); ctx.moveTo(mx - 50, 660 - mh * .67); ctx.lineTo(mx, 660 - mh); ctx.lineTo(mx + 50, 660 - mh * .67); ctx.closePath(); fillStroke(ctx, '#ffffff', 4); }
  for (let i = 0; i < 14; i++) { const ph = (t * .2 + i * .13) % 1; circle(ctx, 640 + (i * 97) % 360, 300 + ph * 360, 5); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore(); line(ctx, 810, 300, 810, 660, 7); line(ctx, 620, 480, 1000, 480, 7);
  // tools on the wall
  for (let i = 0; i < 4; i++) { line(ctx, 120 + i * 90, 380, 120 + i * 90, 560, 10, '#6a4428'); rrect(ctx, 100 + i * 90, 340, 40, 50, 6); fillStroke(ctx, '#8a8f99', 5); }
  ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
}
function bench(ctx, x, y, w) { rrect(ctx, x - w / 2, y - 30, w, 40, 6); fillStroke(ctx, '#a8784a', 7); line(ctx, x - w / 2 + 40, y + 10, x - w / 2 + 40, 1500, 16); line(ctx, x + w / 2 - 40, y + 10, x + w / 2 - 40, 1500, 16); }
function morningKitchen(ctx, t) {
  ctx.fillStyle = '#f4e8cc'; ctx.fillRect(-300, -300, W + 600, 2400);
  rrect(ctx, 640, 330, 320, 360, 12); fillStroke(ctx, '#bfe6ff', 9); line(ctx, 800, 330, 800, 690, 7); line(ctx, 640, 510, 960, 510, 7);
  const g = ctx.createRadialGradient(800, 510, 30, 800, 510, 800); g.addColorStop(0, 'rgba(255,240,180,.6)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2400);
  ctx.fillStyle = '#c9a878'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
}
function table(ctx, x, y, w) { rrect(ctx, x - w / 2, y - 24, w, 36, 8); fillStroke(ctx, '#c98b4a', 7); line(ctx, x - w / 2 + 40, y + 12, x - w / 2 + 40, 1500, 14); line(ctx, x + w / 2 - 40, y + 12, x + w / 2 - 40, 1500, 14); }

// ---------- v2 helpers ----------
function googly(ctx, x, y, r, lx, ly) { circle(ctx, x, y, r); fillStroke(ctx, '#fff', r * .16); circle(ctx, x + lx * r * .4, y + ly * r * .4, r * .45); ctx.fillStyle = INK; ctx.fill(); circle(ctx, x + lx * r * .4 - r * .15, y + ly * r * .4 - r * .15, r * .13); ctx.fillStyle = '#fff'; ctx.fill(); }
function sweatDrop(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * .7, 0, 0, r * .45); ctx.quadraticCurveTo(-r * .7, 0, 0, -r); fillStroke(ctx, '#8fd3ff', 4); ctx.restore(); }
function passport(ctx, x, y, s, open, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const w = 260, h = 360;
  if (open > 0) { // right page with the details
    rrect(ctx, 0, -h / 2, w, h, 12); fillStroke(ctx, '#fbf3df', 7);
    rrect(ctx, 24, -h / 2 + 30, 100, 120, 8); fillStroke(ctx, '#dfe8f5', 5); kaasschaaf(ctx, 74, -h / 2 + 150, .34, 0);
    ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#6a7488'; ctx.font = '700 22px Poppins, sans-serif'; ctx.fillText('naam:', 140, -h / 2 + 60); ctx.fillText('nationaliteit:', 24, 20); ctx.fillStyle = INK; ctx.font = '800 20px Poppins, sans-serif'; ctx.fillText('kaasschaaf', 136, -h / 2 + 95); ctx.restore();
    text(ctx, 'NOORS', w / 2, 80, 64, '#ba0c2f', INK, 0); flagNO(ctx, w / 2 - 50, 120, 100, 70);
  }
  // cover swings open around the spine (x = 0)
  const c = Math.cos(open * Math.PI);
  ctx.save(); ctx.scale(c, 1); rrect(ctx, 0, -h / 2, w, h, 12); fillStroke(ctx, c > 0 ? '#8a1c2a' : '#f2ead8', 7);
  if (c > 0) { text(ctx, 'PASPOORT', w / 2, -40, 36, '#e8c060', INK, 0); circle(ctx, w / 2, 50, 40); ctx.lineWidth = 6; ctx.strokeStyle = '#e8c060'; ctx.stroke(); }
  ctx.restore(); ctx.restore();
}
function thickChunk(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(75, -60); ctx.lineTo(60, 45); ctx.lineTo(-80, 30); ctx.closePath(); fillStroke(ctx, '#ffd23a', 6); ctx.fillStyle = 'rgba(200,140,20,.35)'; circle(ctx, -10, -5, 12); ctx.fill(); ctx.restore(); }
function ruler(ctx, x, y, h, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(1, backOut(clamp(k))); rrect(ctx, -22, -h, 44, h, 6); fillStroke(ctx, '#ffe066', 5); for (let i = 1; i < h / 18; i++) line(ctx, -22, -i * 18, i % 5 ? -10 : 0, -i * 18, 3); ctx.restore(); }
function stormCloud(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 5) * 6); ctx.scale(s, s); ctx.beginPath(); for (const [cx, cy, r] of [[-50, 0, 40], [0, -25, 52], [50, 0, 40], [0, 15, 45]]) { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU); } ctx.fillStyle = '#5a6070'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.fill(); ctx.beginPath(); ctx.moveTo(5, 40); ctx.lineTo(-15, 80); ctx.lineTo(5, 80); ctx.lineTo(-10, 120); ctx.lineWidth = 7; ctx.strokeStyle = '#ffe066'; ctx.stroke(); ctx.restore(); }
function counter_(ctx, x, y, w) { rrect(ctx, x - w / 2, y - 30, w, 46, 8); fillStroke(ctx, '#a8784a', 7); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(x - w / 2 + 10, y + 16, w - 20, 1500 - y); line(ctx, x - w / 2 + 10, y + 16, x - w / 2 + 10, 1500, 6); line(ctx, x + w / 2 - 10, y + 16, x + w / 2 - 10, 1500, 6); }
function dayTag(ctx, x, y, d, k, done) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(1.5 * backOut(clamp(k)), 1.5 * backOut(clamp(k))); rrect(ctx, -90, -55, 180, 110, 14); fillStroke(ctx, done ? '#c9ced8' : '#ffffff', 6); rrect(ctx, -90, -55, 180, 36, [14, 14, 0, 0]); fillStroke(ctx, '#2f63c9', 6); text(ctx, d, 0, 18, 50, INK, INK, 0); ctx.restore(); }

// ===== 0. Hook: a proud googly-eyed cheese slicer waves a Dutch flag... a passport flips open: nationaliteit NOORS. NIET NEDERLANDS?! =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const pp = wd(3) - .1, caught = t > pp + .25, hk = hitK(t, pp + .1, .35), nk = hitK(t, wd(5) - .05, .35);
  ctx.save(); const [sx, sy] = shake(t, 20 * hk + 16 * nk, 3); ctx.translate(sx, sy);
  const z = 1 + lt * .05 + .05 * nk; ctx.translate(540, 800); ctx.scale(z, z); ctx.translate(-540, -800);
  if (t < wd(5) - .05) burstBg(ctx, t, '#ff8a1a', '#ffa64a', 540, 760, .3); else burstBg(ctx, t, '#ba0c2f', '#d62a48', 540, 760, .5);
  // the slicer character
  const bob = caught ? 0 : Math.abs(Math.sin(t * 7)) * -26, sc = 2.6;
  ctx.save(); ctx.translate(250, 1080 + bob); ctx.rotate(caught ? Math.sin(t * 40) * .02 : -.08 + Math.sin(t * 7) * .05); ctx.scale(sc, sc);
  // little arm with the Dutch flag
  const fl = caught ? clamp((t - pp - .25) / .4) : 0;
  line(ctx, 70, -90, 120, -130 + fl * 60, 6); ctx.save(); ctx.translate(120, -130 + fl * 60); ctx.rotate(fl * 1.9); line(ctx, 0, 0, 0, -70, 4, '#e8c89a'); flagNL(ctx, 0, -70, 56, 38); ctx.restore();
  line(ctx, -70, -90, -110, -40, 6);
  kaasschaaf(ctx, 0, 0, 1, 0);
  const look = caught ? [1, -.2] : [.3, -.3];
  googly(ctx, -30, -62, 19, ...look); googly(ctx, 28, -62, 19, ...look);
  if (caught) { ctx.beginPath(); ctx.ellipse(0, -32, 9, 7, 0, 0, TAU); fillStroke(ctx, '#3a1a20', 3); } else { ctx.beginPath(); ctx.arc(0, -40, 14, .2, Math.PI - .2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  if (caught) for (let i = 0; i < 2; i++) { const ph = (t * 1.6 + i * .5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; sweatDrop(ctx, -90 + i * 175, -150 + ph * 40, 12); ctx.restore(); }
  ctx.restore();
  // the passport slams in and opens
  const pk = clamp((t - pp) / .15);
  if (pk > 0) passport(ctx, 720, 560, lerp(2, 1.0, easeIn(pk)), clamp((t - pp - .2) / .3), .08);
  ctx.restore();
  slam(ctx, 'NIET NEDERLANDS?!', 540, 230, 80, t, wd(5) - .05, '#2a2530', -.04);
} });

// ===== 1. Tim (puzzled ?) shaves a slice onto his sandwich, then holds the slicer up, offended: TYPISCH NL! =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const shaveA = wd(14) - .1, shaveB = wd(19) + .1, typ = t > wd(20) - .1;
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 1300, 3, 2);
  morningKitchen(ctx, t);
  const shaving_ = t > shaveA && t < shaveB, u = clamp((t - shaveA) / (shaveB - shaveA));
  const rArm = typ ? [.3, -.98, 1] : shaving_ ? [.24 + Math.sin(u * Math.PI * 2) * .07, -.42, 1] : [.25, -.55, 1];
  drawGuy(ctx, { x: 540, y: 1500, s: 720, headTilt: t < shaveA ? .18 : typ ? Math.sin(t * 12) * .04 : 0, arms: { L: typ ? [-.3, -.6, 1] : [-.2, -.42, 1], R: rArm },
    prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1]); c.scale(1 / 720, 1 / 720); kaasschaaf(c, 0, -10, .85, typ ? -.15 : shaving_ ? 1.3 : .3); c.restore(); } },
    face: t < shaveA ? { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } : typ ? { eyes: 'normal', mouth: 'open', look: [0, 0], browAng: .38 } : { eyes: 'half', mouth: 'smile', look: [.8, 1] } });
  table(ctx, 540, 1330, 900); cheese(ctx, 760, 1306, 220, 130, 45); plate(ctx, 310, 1306, .8); breadSlice(ctx, 310, 1270, .55, 'choc', 0);
  // slices fly from the block onto the bread
  for (let i = 0; i < 2; i++) { const k = clamp((t - shaveA - .3 - i * .5) / .45); if (k <= 0) continue; const x = lerp(760, 310, easeOut(k)), y = lerp(1170, 1236 - i * 8, k) - Math.sin(k * Math.PI) * 150; cheeseSlice(ctx, x, y, 150, lerp(.8, 0, k), lerp(.6, .05, k)); }
  if (t < shaveA) questionMark(ctx, 820, 640, 1.2, clamp((t - B[1]) / .25), t);
  ctx.restore();
  if (typ) slam(ctx, 'TYPISCH NL!', 540, 250, 84, t, wd(21) - .05, '#21468b', -.05);
  grade5(ctx, 'morning');
} });

// ===== 2. Rewind (everything runs backwards, year counter 2025 -> 1925) ... Norway: Thor hacks thick crooked chunks with a knife =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const rw = wd(30) - .15;
  if (t < rw) {
    const u = clamp((t - B[2]) / (rw - B[2]));
    ctx.save(); ctx.translate(0, UP); morningKitchen(ctx, t);
    drawGuy(ctx, { x: 540 + Math.sin(t * 50) * 14, y: 1500, s: 720, arms: { L: [-.2, -.42, 1], R: [.24 + Math.sin(t * 40) * .1, -.42, 1] }, face: { eyes: 'wide', mouth: 'o' } });
    table(ctx, 540, 1330, 900); cheese(ctx, 760, 1306, 220, 130, 45); plate(ctx, 310, 1306, .8);
    for (let i = 0; i < 3; i++) { const k = (u * 3 + i / 3) % 1; cheeseSlice(ctx, lerp(310, 760, k), lerp(1236, 1170, k) - Math.sin(k * Math.PI) * 150, 150, lerp(0, .8, k), .3); }
    ctx.restore();
    grade3(ctx, 'sepia', t); vhs(ctx, t, '◀◀', 1.8);
    const yr = Math.round(lerp(2025, 1925, easeIn(u)));
    ctx.save(); ctx.translate(540, 820 + Math.sin(t * 60) * 4); text(ctx, String(yr), 0, 0, 230, '#ffffff', INK, 16); ctx.restore();
    if (u > .85) label(ctx, 'NOORWEGEN', 540, 1010, 70, clamp((u - .85) / .15), '#fff', '#ba0c2f');
    return;
  }
  const cuts = [[wd(33) + .1, -.5], [wd(38), .55], [wd(39), -.9]];
  const mad = t > wd(38) - .1, ck = Math.max(...cuts.map(c => hitK(t, c[0] + .25, .25)));
  ctx.save(); const [sx, sy] = shake(t, 8 * ck, 3); ctx.translate(sx, sy);
  ctx.save(); ctx.translate(0, UP); cam(ctx, t - rw, 1.0, 1.08, B[3] - rw, 560, 1300, 3, 3);
  workshop(ctx, t);
  const chop = cuts.some(c => t > c[0] - .25 && t < c[0] + .05);
  drawGuy(ctx, Object.assign({ x: 400, y: 1500, s: 720, arms: { L: [.3, -.5, 1], R: [.34, chop ? -.7 + Math.abs(Math.sin(t * 20)) * .25 : -.62, 1] },
    prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1]); c.rotate(2.6); rrect(c, -.016, -.02, .032, .08, .01); fillStroke(c, '#5a3a20', .008); c.beginPath(); c.moveTo(-.013, -.02); c.lineTo(.013, -.02); c.lineTo(.004, -.18); c.closePath(); fillStroke(c, '#d6dce6', .008); c.restore(); } },
    face: { eyes: mad ? 'squint' : 'normal', mouth: mad ? 'wavy' : 'flat', look: [1, .8], browAng: mad ? .4 : .1, turn: .3 } }, THOR));
  bench(ctx, 560, 1300, 820); cheese(ctx, 720, 1276, 230, 150, 50);
  cuts.forEach(([c0, rot], i) => { const k = clamp((t - c0) / .3); if (k <= 0) return; thickChunk(ctx, lerp(650, 520 + i * 120, k), lerp(1150, 1225 - (i === 2 ? 40 : 0), easeIn(k)), 1.0, lerp(0, rot, k)); });
  ruler(ctx, 900, 1270, 160, clamp((t - wd(40)) / .25));
  if (mad) stormCloud(ctx, 400, 600, 1, t);
  ctx.restore(); ctx.restore();
  label(ctx, 'Thor Bjørklund', 540, 230, 64, clamp((t - wd(31)) / .15), '#fff', '#8a5a3a');
  if (t > wd(38)) slam(ctx, 'DIK & SCHEEF', 540, 370, 66, t, wd(38), '#2a2530', .04);
  if (t > wd(40)) slam(ctx, '3 cm!', 860, 760, 56, t, wd(40), '#d8443a', .1);
  grade3(ctx, 'sepia', t);
} });

// ===== 3. Thor planes wood (thin curls fly up)... light bulb! He pushes the wood plane over the cheese: a perfect thin cheese curl =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const idea = wd(49) - .1, go = wd(51) - .1, gk = clamp((t - go) / (B[4] - go - .3));
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.08, B[4] - B[3], 560, 1300, 3, 4);
  workshop(ctx, t);
  // plane position: on the plank, then over to the cheese
  let px, py = 1238;
  if (t < idea) px = 470 + Math.sin((t - B[3]) * 6.5) * 120; else if (t < go) px = 470; else px = lerp(600, 880, gk);
  if (t > go) py = 1238 - 150 + 60 * 0;
  drawGuy(ctx, Object.assign({ x: 260, y: 1500, s: 720, arms: { L: [(px - 80 - 260) / 720, (py - 70 - 1500) / 720, 1], R: [(px + 40 - 260) / 720, (py - 90 - 1500) / 720, 1] },
    face: { eyes: t > idea ? 'wide' : 'half', mouth: t > idea ? (t > go + .3 ? 'grin' : 'o') : 'smile', look: t > idea && t < go ? [Math.sin((t - idea) * 9) > 0 ? 1 : .3, .6] : [1, .6], browUp: t > idea ? 1 : 0, turn: .3 } }, THOR));
  bench(ctx, 560, 1300, 820);
  rrect(ctx, 300, 1244, 380, 36, 4); fillStroke(ctx, '#e8c89a', 6);
  cheese(ctx, 880, 1276, 230, 150, 50);
  // wood curls spring up while planing
  if (t < idea + .6) for (let i = 0; i < 6; i++) { const ph = ((t - B[3]) * .9 + i / 6) % 1; const x = 470 + Math.sin(i * 2.1) * 140 + ph * 40, y = 1220 - Math.sin(ph * Math.PI) * 260 + ph * 200; ctx.save(); ctx.globalAlpha = 1 - clamp((t - idea) / .6); shaving(ctx, x, y, 34, ph * 5 + i); ctx.restore(); }
  woodPlane(ctx, px, py, .75);
  // the cheese curl
  if (t > go) { const ck = clamp((t - go - .2) / .8); if (ck > 0) { ctx.save(); ctx.translate(lerp(820, 600, ck), 1110 - ck * 140); ctx.rotate(-.3 + ck * .2); cheeseSlice(ctx, 0, 0, 220, 0, .25 + ck * .3); ctx.restore(); for (let i = 0; i < 5; i++) sparkle(ctx, 640 + Math.cos(i * 1.3 + t * 3) * 120, 960 + Math.sin(i * 1.7 + t * 3) * 70, 22, ck); } }
  bulb(ctx, 260, 640, 1.1, clamp((t - idea) / .25), t);
  ctx.restore();
  if (t < idea) label(ctx, 'dunne, gladde krullen', 540, 260, 58, clamp((t - wd(46)) / .15), '#fff', '#8a5a3a');
  if (t > wd(52) - .05) slam(ctx, 'EEN SCHAAF VOOR KAAS!', 540, 260, 64, t, wd(52) - .05, '#e8a020', -.04);
  grade3(ctx, 'sepia', t);
} });

// ===== 4. Patent office: Thor slaps his slicer on the counter; the clerk inspects it with a magnifier and STAMPS 1925. OSTEHØVEL -> KAASSCHAAF =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const slap = wd(55) + .25, st = wd(59) + .05, press = t < st - .15 ? 0 : t < st ? (t - st + .15) / .15 : 1 - clamp((t - st - .2) / .3), hk = hitK(t, st, .35), sk = hitK(t, slap, .25);
  ctx.save(); const [sx, sy] = shake(t, 16 * hk + 8 * sk, 3); ctx.translate(sx, sy);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 1300, 3, 5);
  ctx.fillStyle = '#d8c09a'; ctx.fillRect(-300, -300, W + 600, 2400); rrect(ctx, 320, 420, 440, 150, 10); fillStroke(ctx, '#ffffff', 7); text(ctx, 'OCTROOIBUREAU', 540, 496, 40, INK, INK, 0);
  ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
  // clerk behind the counter, Thor in front-left
  drawGuy(ctx, { x: 790, y: 1500, s: 640, glasses: true, hair: 'grey', noZip: true, cols: { jacket: '#3d4660', jacketDk: '#2a3048', hair: '#c8c8d0', hairDk: '#9a9aa6' }, arms: t > wd(57) && t < st - .3 ? { L: [-.3, -.62, 1], R: [-.1, -.45, 1] } : { L: [-.2, -.45, 1], R: [-.05, -.42, 1] }, prop: (c, k, p) => { if (k === 'L' && t > wd(57) && t < st - .3) P.magnifier(c, p); }, face: { eyes: t > st ? 'happy' : 'normal', mouth: t > st ? 'smile' : 'flat', look: [-1, .7], turn: -.3 } });
  counter_(ctx, 600, 1240, 700);
  const placed = t > slap;
  drawGuy(ctx, Object.assign({ x: 230, y: 1500, s: 700, arms: placed ? { L: [-.125, -.375], R: [.3, -.45, 1] } : { L: [-.125, -.375], R: [.3, -.9, 1] }, prop: (c, k, p) => { if (k === 'R' && !placed) { c.save(); c.translate(p[0], p[1]); c.scale(1 / 700, 1 / 700); kaasschaaf(c, 0, -10, .8, .1); c.restore(); } }, face: { eyes: t > st ? 'happy' : 'normal', mouth: 'grin', turn: .3, look: [1, .4] } }, THOR));
  if (placed) kaasschaaf(ctx, 520, 1205, .55, -1.57);
  // patent sheet + stamp
  rrect(ctx, 650, 1150, 200, 70, 6); fillStroke(ctx, '#fbf3df', 5);
  if (t > st) { ctx.save(); ctx.translate(750, 1185); ctx.rotate(-.15); circle(ctx, 0, 0, 30); ctx.lineWidth = 6; ctx.strokeStyle = '#c8202f'; ctx.stroke(); ctx.restore(); }
  if (t > st - .5 && t < st + .6) bigStamp(ctx, 750, 1150, .55, clamp(press));
  ctx.restore();
  if (t > st) { const k = clamp((t - st) / .13); ctx.save(); ctx.translate(540, 700); ctx.rotate(-.12); ctx.scale(lerp(2.2, 1, easeIn(k)), lerp(2.2, 1, easeIn(k))); circle(ctx, 0, 0, 150); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = '#c8202f'; ctx.stroke(); text(ctx, 'PATENT', 0, -40, 44, '#c8202f', INK, 0); text(ctx, '1925', 0, 30, 84, '#c8202f', INK, 0); ctx.restore(); }
  ctx.restore();
  const wk = clamp((t - wd(63) + .05) / .15), fl = clamp((t - wd(65) + .05) / .25);
  if (wk > 0) { ctx.save(); ctx.translate(540, 230); ctx.scale(backOut(wk), Math.abs(Math.cos(fl * Math.PI)) * backOut(wk)); label(ctx, fl < .5 ? 'OSTEHØVEL' : 'KAASSCHAAF', 0, 0, 92, 1, '#fff', fl < .5 ? '#ba0c2f' : '#e8a020'); ctx.restore(); }
  grade3(ctx, 'sepia', t);
} });

// ===== 5. "Wacht." Tim pulls open a kitchen drawer: an avalanche of cheese slicers pours out =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  const hk = hitK(t, wd(66), .35), open = easeOut(clamp((t - wd(69)) / .3)), pour = clamp((t - wd(71) + .1) / 1.6);
  ctx.save(); const [sx, sy] = shake(t, 16 * hk + 6 * (pour > 0 && pour < 1 ? 1 : 0), 3); ctx.translate(sx, sy);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.08, B[6] - B[5], 640, 1300, 3, 6);
  morningKitchen(ctx, t);
  // cabinet with drawers
  rrect(ctx, 560, 900, 460, 600, 8); fillStroke(ctx, '#e8d8b8', 7);
  for (let i = 1; i < 3; i++) { rrect(ctx, 580, 900 + i * 195 + 10, 420, 175, 8); fillStroke(ctx, '#f4ead4', 6); rrect(ctx, 750, 900 + i * 195 + 85, 80, 18, 9); fillStroke(ctx, '#8a8f99', 4); }
  const dx = -open * 200;
  if (open > 0) { rrect(ctx, 580 + dx, 920, 420, 60, 4); fillStroke(ctx, '#c9b898', 6); }
  // slicers spilling out of the open drawer
  for (let i = 0; i < 18; i++) { const k = clamp(pour * 1.6 - i * .05); if (k <= 0) continue; const x = lerp(560 + dx + (i % 5) * 60, 160 + (i * 73) % 420, k), y = lerp(930, 1440 - Math.floor(i / 6) * 50, easeIn(k)) - Math.sin(k * Math.PI) * 180; kaasschaaf(ctx, x, y, .42, k * 7 + i); }
  rrect(ctx, 580 + dx, 910, 420, 175, 8); fillStroke(ctx, '#f4ead4', 6); rrect(ctx, 750 + dx, 985, 80, 18, 9); fillStroke(ctx, '#8a8f99', 4);
  const pull = t > wd(68) && t < wd(70) + .2;
  drawGuy(ctx, { x: 330, y: 1500, s: 680, arms: pull ? { L: [-.125, -.375], R: [(750 + dx - 330) / 680, (995 - 1500) / 680, 1] } : { L: [-.125, -.375], R: [.25, -.6, 1] }, prop: (c, k, p) => { if (k === 'R' && !pull) { c.save(); c.translate(p[0], p[1]); c.scale(1 / 680, 1 / 680); kaasschaaf(c, 0, -10, .8, .2); c.restore(); } }, face: pour > 0 ? { eyes: 'wide', mouth: 'o', mouthS: 1.4, look: [1, .5], browUp: 1 } : t > wd(67) ? { eyes: 'normal', mouth: 'flat', look: [.6, -.3], browOne: 1, turn: .3 } : { eyes: 'wide', mouth: 'flat', look: [0, 0] } });
  ctx.restore(); ctx.restore();
  slam(ctx, 'WACHT.', 540, 240, 96, t, wd(66), '#2a2530', -.04);
  if (pour > .2) slam(ctx, 'IN ELKE LA?!', 540, 380, 70, t, wd(74), '#21468b', .04);
  grade5(ctx, 'morning');
} });

// ===== 6. Kees (knife) vs Tim (slicer), same block of cheese; the days tick by: Kees is out by Wednesday, Tim still has plenty on Sunday =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const days = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], d0 = wd(84) - .1, dd = (B[7] - .2 - d0) / 7;
  const day = t < d0 ? 0 : Math.min(6, Math.floor((t - d0) / dd));
  const kLeft = t < d0 ? 1 : Math.max(0, 1 - (day + 1) / 3), tLeft = t < d0 ? 1 : 1 - (day + 1) * .06;
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.04, B[7] - B[6], 540, 1300, 3, 7);
  morningKitchen(ctx, t);
  line(ctx, 540, 380, 540, 1500, 10, 'rgba(0,0,0,.25)');
  // Kees (knife) left
  const cutK = Math.sin(t * 14) > 0;
  drawGuy(ctx, Object.assign({ x: 200, y: 1500, s: 560, arms: { L: [-.125, -.375], R: [.32, cutK && kLeft > 0 ? -.55 : -.45, 1] }, face: kLeft <= 0 ? { eyes: 'wide', mouth: 'frown', look: [1, .8] } : { eyes: 'normal', mouth: 'smile', look: [1, .8] } }, KEES));
  table(ctx, 330, 1330, 380);
  if (kLeft > 0) cheese(ctx, 380, 1306, 170 * kLeft + 10, 120, 40); else { plate(ctx, 380, 1306, .45); }
  if (t < d0 + 1 && t > wd(78)) thickChunk(ctx, 270, 1270, .6, .3);
  // Tim (slicer) right
  drawGuy(ctx, { x: 740, y: 1500, s: 560, arms: { L: [-.125, -.375], R: [.3 + (Math.sin(t * 14) * .05), -.45, 1] }, prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1]); c.scale(1 / 560, 1 / 560); kaasschaaf(c, 0, -10, .7, 1.3); c.restore(); } }, face: { eyes: 'happy', mouth: 'smile', look: [1, .8] } });
  table(ctx, 870, 1330, 380); cheese(ctx, 920, 1306, 170 * tLeft + 10, 120, 40);
  if (t > wd(80)) cheeseSlice(ctx, 820, 1290, 110, 0, .1);
  ctx.restore();
  label(ctx, 'MES', 270, 200, 60, 1, '#fff', '#3d4660'); label(ctx, 'SCHAAF', 810, 200, 60, 1, '#fff', '#e8a020');
  if (t < d0) { slam(ctx, 'DIK', 270, 420, 80, t, wd(78), '#3d4660', -.05); slam(ctx, 'DUN', 810, 420, 80, t, wd(81), '#e8a020', .05); }
  else { dayTag(ctx, 270, 420, days[day], 1, kLeft <= 0); dayTag(ctx, 810, 420, days[day], 1, false); if (kLeft <= 0) slam(ctx, 'OP!', 270, 620, 80, t, d0 + 2 * dd, '#d8443a', -.08); if (day >= 6) slam(ctx, 'nog genoeg!', 735, 620, 42, t, d0 + 6 * dd, '#2f8048', .06); }
  grade5(ctx, 'morning');
} });

// ===== 7. A tower of cheese blocks drops in next to Tim: ± 22 kg per persoon per jaar =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const n = Math.round(22 * easeOut(clamp((t - wd(95)) / (wd(104) - wd(95))))), hk = hitK(t, wd(97), .35);
  ctx.save(); const [sx, sy] = shake(t, 10 * hk, 3); ctx.translate(sx, sy);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[8] - B[7], 540, 1300, 3, 8);
  morningKitchen(ctx, t);
  // blocks stack up (each block = 2 kg)
  for (let i = 0; i < Math.ceil(n / 2); i++) { const row = Math.floor(i / 3), col = i % 3; const k = clamp((t - wd(95) - i * .1) / .2); if (k <= 0) continue; cheese(ctx, 560 + col * 150 + (row % 2) * 20, 1500 - row * 120 - (1 - easeIn(k)) * 700, 140, 110, 30); }
  drawGuy(ctx, { x: 260, y: 1500, s: 620, arms: { L: [-.125, -.375], R: [.3, -.85, 1] }, face: { eyes: t > wd(97) ? 'wide' : 'normal', mouth: t > wd(97) ? 'grin' : 'smile', look: [1, -.6], turn: .3 } });
  ctx.restore();
  ctx.save(); ctx.translate(540, 330); const sc = 1 + .12 * hk; ctx.scale(sc, sc); text(ctx, '± ' + n + ' KG', 0, 0, 140, '#ffd23a', INK, 14); ctx.restore();
  ctx.restore();
  label(ctx, 'kaas per persoon per jaar', 540, 470, 52, clamp((t - wd(99)) / .15), '#fff', '#2a3a6a');
  grade5(ctx, 'morning');
} });

// ===== 8. The budget as a block of cheese; a man in a suit shaves a thin slice off every column. KAASSCHAAFMETHODE. Tim shrugs =====
SHOTS.push({ start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
  const cols = [['zorg', '#7cc8f5'], ['onderwijs', '#7cd67c'], ['wegen', '#ff9a6a']];
  const times = [wd(117), wd(118) + .1, wd(120)];
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[9] - B[8], 540, 1300, 3, 9);
  morningKitchen(ctx, t); table(ctx, 560, 1330, 900);
  // the budget block
  rrect(ctx, 120, 830, 670, 80, [16, 16, 0, 0]); fillStroke(ctx, '#ffffff', 7); text(ctx, 'BEGROTING', 455, 872, 50, INK, INK, 0);
  cols.forEach(([name, c], i) => { const shaved = clamp((t - times[i]) / .3); const h = 380 - shaved * 30; rrect(ctx, 130 + i * 220, 1306 - h, 210, h, 6); fillStroke(ctx, c, 6); text(ctx, name, 235 + i * 220, 1260, name.length > 6 ? 30 : 38, '#fff', INK, 7); if (shaved > 0 && shaved < 1) cheeseSlice(ctx, 235 + i * 220 + shaved * 60, 1306 - h - 14 - shaved * 30, 200, .1, .5); });
  // man in a suit: walks in at "bezuinigen"; the giant slicer only appears at "kaasschaafmethode", then shaves column by column
  const show = t > wd(116) - .1, sk = clamp((t - wd(116) + .1) / .25);
  const which = times.filter(x => t > x - .25).length - 1, ux = which < 0 ? 235 : 235 + which * 220;
  const mx = lerp(-150, 150, easeOut(clamp((t - wd(112) + .2) / .5))) + (show ? lerp(0, ux - 150, clamp((t - wd(116)) / .3)) : 0) - 40;
  const sh = times.some(x => t > x - .2 && t < x + .3);
  drawGuy(ctx, { x: mx, y: 1500, s: 560, glasses: true, noZip: true, cols: { jacket: '#2a2a3a', jacketDk: '#1a1a24', hair: '#3a2a1a', hairDk: '#1a1008' }, arms: show ? { L: [.3, -.95, 1], R: [.35, -.9, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'half', mouth: 'smile', turn: .3 } });
  if (show) { ctx.save(); ctx.translate(mx + 180, 820 + (sh ? Math.sin(t * 18) * 12 : 0)); ctx.scale(backOut(sk), backOut(sk)); kaasschaaf(ctx, 0, 0, 1.1, -1.57 + .3); ctx.restore(); }
  // Tim just stands and watches
  drawGuy(ctx, { x: 945, y: 1500, s: 500, face: { eyes: 'normal', mouth: t > wd(120) ? 'flat' : 'smile', look: t > wd(116) ? [-1, .3] : [0, 0], browOne: t > wd(120) ? 1 : 0 } });
  ctx.restore();
  slam(ctx, 'KAASSCHAAFMETHODE', 540, 240, 70, t, wd(116) - .05, '#e8a020', -.04);
  grade5(ctx, 'morning');
} });
