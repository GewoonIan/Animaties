// ---------- shot list: "Waarom heb je altijd tegenwind, heen én terug?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(8) - .1, wd(15) - .1, wd(23) - .1, wd(30) - .1, wd(34) - .1, wd(54) - .1, wd(69) - .1, wd(83) - .1, wd(88) - .1, VO_DUR + .8];
const UP = -260, ROAD = 1180;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;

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
function sweatDrop(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * .7, 0, 0, r * .45); ctx.quadraticCurveTo(-r * .7, 0, 0, -r); fillStroke(ctx, '#8fd3ff', 4); ctx.restore(); }
// a cartoon wind cloud with a face; mood 'angry' | 'happy' | 'grin'; dir = blowing direction (-1 left, 1 right)
function windCloud(ctx, x, y, s, mood, t, dir = -1, blow = 1) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 8); ctx.scale(s, s);
  // blowing streaks
  if (blow > 0) { ctx.save(); ctx.globalAlpha = blow; for (let i = 0; i < 5; i++) { const ph = (t * 2.2 + i / 5) % 1, yy = -40 + i * 26 - 50; const x0 = dir * (150 + ph * 500), x1 = x0 + dir * 160; ctx.globalAlpha = blow * (1 - ph); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.quadraticCurveTo((x0 + x1) / 2, yy - 18, x1, yy); ctx.lineWidth = 12; ctx.strokeStyle = '#ffffff'; ctx.stroke(); } ctx.restore(); }
  const col = mood === 'angry' ? '#b8c4d4' : '#f4f8ff';
  ctx.beginPath(); for (const [cx, cy, r] of [[-110, 10, 75], [-40, -50, 95], [60, -40, 90], [120, 20, 70], [0, 40, 85]]) { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU); }
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.fill();
  // face looks in the blowing direction
  const fx = dir * 40;
  for (const sd of [-1, 1]) { circle(ctx, fx + sd * 34, -10, 15); ctx.fillStyle = INK; ctx.fill(); }
  if (mood === 'angry') { line(ctx, fx - 60, -46, fx - 14, -28, 9); line(ctx, fx + 60, -46, fx + 14, -28, 9); ellipse(ctx, fx + dir * 10, 40, 22, 26); fillStroke(ctx, '#3a1a20', 6); }
  else if (mood === 'grin') { ctx.beginPath(); ctx.arc(fx, 20, 46, .15, Math.PI - .15); ctx.closePath(); fillStroke(ctx, '#ffffff', 7); line(ctx, fx - 40, 34, fx + 40, 34, 4); }
  else { ctx.beginPath(); ctx.arc(fx, 18, 30, .3, Math.PI - .3); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ellipse(ctx, fx - 54, 20, 16, 9); ellipse(ctx, fx + 54, 20, 16, 9); ctx.fillStyle = 'rgba(240,120,120,.45)'; ctx.fill(); }
  ctx.restore();
}
// Tim on his bike. dir 1 = riding right, -1 = riding left. returns head position
function rider(ctx, bx, by, bs, t, face, o = {}) {
  ctx.save(); if (o.dir === -1) { ctx.translate(bx, 0); ctx.scale(-1, 1); ctx.translate(-bx, 0); }
  const crank = t * (o.spd || 7);
  const kp = bike(ctx, bx, by, bs, crank * 2.2, crank);
  const gs = 640 * bs / .95, ox = bx + kp.seat[0], oy = by + kp.seat[1] + .39 * gs + (o.bob || 0);
  const tb = (p) => [(bx + p[0] - ox) / gs, (by + p[1] - oy) / gs];
  const p1 = tb(kp.p1), p2 = tb(kp.p2), hb = tb(kp.bar);
  drawGuy(ctx, { x: ox, y: oy, s: gs, shadow: false, shoes: 'side', legs: { L: [p2[0], p2[1] - .01, -1], R: [p1[0], p1[1] - .01, -1] }, arms: { L: [hb[0] - .02, hb[1], -1], R: [hb[0] + .02, hb[1] + .01, 1] }, headTilt: o.tilt || 0, face: Object.assign({ turn: .7 }, face), ...(o.guy || {}) });
  ctx.restore();
  return { hx: bx + (o.dir === -1 ? -1 : 1) * (kp.seat[0] + .1 * gs), hy: oy - .835 * gs, gs };
}
function polder(ctx, t, scroll, skyCols) {
  sky(ctx, skyCols);
  // far fields + a windmill + trees scrolling for motion
  ctx.fillStyle = '#7fb85a'; ctx.fillRect(-300, ROAD - 260, W + 600, 300); line(ctx, -300, ROAD - 260, W + 300, ROAD - 260, 6);
  windmill(ctx, ((900 - scroll * .2) % 1600 + 1600) % 1600 - 200, ROAD - 250, .8, t * 1.2, '#6a7c99');
  for (let i = 0; i < 6; i++) { const x = ((i * 260 - scroll * .6) % 1560 + 1560) % 1560 - 240; line(ctx, x, ROAD - 60, x, ROAD - 190, 14, '#7a5230'); circle(ctx, x, ROAD - 220, 60); fillStroke(ctx, '#4f9a45', 6); }
  ctx.fillStyle = '#b5574a'; ctx.fillRect(-300, ROAD, W + 600, 160); line(ctx, -300, ROAD, W + 300, ROAD, 6);
  ctx.fillStyle = 'rgba(255,255,255,.85)'; const off = ((scroll % 220) + 220) % 220; for (let x = -off - 220; x < W + 220; x += 220) { rrect(ctx, x, ROAD + 80, 110, 12, 6); ctx.fill(); }
  ctx.fillStyle = '#6fa24a'; ctx.fillRect(-300, ROAD + 160, W + 600, 900); line(ctx, -300, ROAD + 160, W + 300, ROAD + 160, 6);
}
function grassTufts(ctx, t, sway, y = ROAD - 10) { for (let i = 0; i < 9; i++) { const x = 40 + i * 125; for (let j = -1; j <= 1; j++) { ctx.beginPath(); ctx.moveTo(x + j * 12, y); ctx.quadraticCurveTo(x + j * 14 + sway * Math.sin(t * 8 + i) * 20, y - 40, x + j * 22 + sway * (20 + Math.sin(t * 8 + i) * 25), y - 70); ctx.lineWidth = 7; ctx.strokeStyle = '#3f8a3a'; ctx.stroke(); } } }
function windVane(ctx, x, y, s, ang) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, 0, 0, -420, 14, '#5a5f6a'); ctx.save(); ctx.translate(0, -420); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(120, 0); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(110, -26); ctx.lineTo(110, 26); ctx.closePath(); fillStroke(ctx, '#d8443a', 6); ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-190, -50); ctx.lineTo(-110, -50); ctx.lineTo(-110, 0); ctx.closePath(); fillStroke(ctx, '#d8443a', 6); ctx.restore(); circle(ctx, 0, -420, 14); fillStroke(ctx, '#ffd84a', 5); ctx.restore(); }
function stopwatch(ctx, x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -16, -112, 32, 26, 6); fillStroke(ctx, '#8a8f99', 5); circle(ctx, 0, 0, 90); fillStroke(ctx, '#ffffff', 8); for (let i = 0; i < 12; i++) { const q = i * TAU / 12; line(ctx, Math.sin(q) * 70, -Math.cos(q) * 70, Math.sin(q) * 80, -Math.cos(q) * 80, 4); } line(ctx, 0, 0, Math.sin(a) * 62, -Math.cos(a) * 62, 7, '#d8443a'); circle(ctx, 0, 0, 9); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
function snail(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(50, 0); ctx.quadraticCurveTo(70, -10, 60, -30); ctx.lineTo(40, -20); ctx.closePath(); fillStroke(ctx, '#e8c89a', 5); line(ctx, 55, -28, 62, -55, 4); line(ctx, 48, -26, 46, -52, 4); circle(ctx, 62, -57, 5); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 46, -54, 5); ctx.fill(); circle(ctx, -10, -32, 36); fillStroke(ctx, '#c98b4a', 5); ctx.beginPath(); ctx.arc(-10, -32, 20, 0, 5); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function phoneBig(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * backOut(clamp(k)), s * backOut(clamp(k))); rrect(ctx, -130, -230, 260, 460, 36); fillStroke(ctx, '#2a2530', 8); rrect(ctx, -112, -205, 224, 410, 20); fillStroke(ctx, '#f4f8ff', 4);
  ctx.beginPath(); ctx.moveTo(-80, 120); ctx.bezierCurveTo(-90, 20, 60, 60, 20, -40); ctx.bezierCurveTo(-10, -110, 70, -150, 70, -160); ctx.lineWidth = 9; ctx.strokeStyle = '#ff7a1a'; ctx.stroke();
  text(ctx, '32 km/u', 0, 165, 36, INK, INK, 0);
  ctx.save(); ctx.translate(55, -110); ctx.rotate(.15); const pk = 1 + .08 * Math.sin(t * 8); ctx.scale(pk, pk); circle(ctx, 0, 0, 56); fillStroke(ctx, '#ffd23a', 6); text(ctx, 'PR!', 0, 3, 40, '#d8443a', INK, 0); ctx.restore();
  ctx.restore(); }

// ---------- v2 helpers ----------
const BS = 1.15, BY = ROAD + 50;
function leaf(ctx, x, y, s, rot, col = '#e8a030') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(0, -22, 30, 0); ctx.quadraticCurveTo(0, 22, -30, 0); fillStroke(ctx, col, 4); line(ctx, -26, 0, 26, 0, 3, 'rgba(0,0,0,.3)'); ctx.restore(); }
// thick wind streaks rushing past from x0 towards dir
function gust(ctx, t, y0, y1, dir, speed = 2.6, n = 9, a = .85) { for (let i = 0; i < n; i++) { const ph = (t * speed + i * .37) % 1, y = lerp(y0, y1, (i * .61) % 1); const xs = dir < 0 ? lerp(W + 200, -300, ph) : lerp(-300, W + 200, ph); ctx.save(); ctx.globalAlpha = a * Math.sin(ph * Math.PI); ctx.beginPath(); ctx.moveTo(xs, y); ctx.quadraticCurveTo(xs - dir * 120, y - 14, xs - dir * 260, y); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); } }
const SEATY = 1370;
function seated(x, s, extra) { const oy = SEATY + .39 * s; return Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (1500 - oy) / s, 1], R: [.1, (1500 - oy) / s, -1] } }, extra); }
function chair(ctx, x, col = '#b86a3a') { rrect(ctx, x - 70, SEATY - 10, 140, 26, 6); fillStroke(ctx, col, 6); rrect(ctx, x - 64, SEATY - 170, 128, 150, 12); fillStroke(ctx, col, 6); line(ctx, x - 55, SEATY + 16, x - 60, 1500, 8, '#6a4428'); line(ctx, x + 55, SEATY + 16, x + 60, 1500, 8, '#6a4428'); }

// ---------- v4 (schoen-zetten recipe): object-character hook, Tim & Sanne dialogue, deadpan beat, story-like explanation, punchline ----------
const SAN = SANNE;
// weathervane rooster with a googly eye. face: 1 right, -1 left; spin: 0..1 scaleX animation; mood: 'mean'|'blow'|'happy'
function windhaan(ctx, x, y, s, t, o = {}) {
  const face = o.face || 1, sx = o.scaleX != null ? o.scaleX : face;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.pole !== false) { line(ctx, 0, 40, 0, 520, 16, '#5a5f6a'); line(ctx, -150, 300, 150, 300, 10, '#5a5f6a'); line(ctx, 0, 200, 0, 420, 10, '#5a5f6a'); text(ctx, 'W', -185, 304, 44, '#ffffff', INK, 8); text(ctx, 'O', 185, 304, 44, '#ffffff', INK, 8); circle(ctx, 0, 300, 16); fillStroke(ctx, '#ffd84a', 5); }
  if (o.blow > 0) { const d = Math.sign(sx) || 1; for (let i = 0; i < 7; i++) { const ph = (t * 2.6 + i / 7) % 1, yy = -90 + (i - 3) * 26 * (1 + ph); const x0 = d * (140 + ph * 700); ctx.save(); ctx.globalAlpha = o.blow * Math.sin(ph * Math.PI); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.quadraticCurveTo(x0 + d * 100, yy - 16, x0 + d * 220, yy); ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); } }
  ctx.save(); ctx.scale(sx, 1);
  // arrow
  ctx.beginPath(); ctx.moveTo(-190, 40); ctx.lineTo(170, 40); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(210, 40); ctx.lineTo(160, 10); ctx.lineTo(160, 70); ctx.closePath(); fillStroke(ctx, '#e8b830', 6); ctx.beginPath(); ctx.moveTo(-190, 40); ctx.lineTo(-240, 0); ctx.lineTo(-150, 0); ctx.lineTo(-150, 40); ctx.closePath(); fillStroke(ctx, '#e8b830', 6);
  // tail feathers
  for (const [a, l] of [[-2.5, 130], [-2.1, 150], [-1.75, 120]]) { ctx.save(); ctx.translate(-70, -40); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(l * .6, -40, l, 0); ctx.quadraticCurveTo(l * .6, 30, 0, 18); ctx.closePath(); fillStroke(ctx, '#d8a020', 6); ctx.restore(); }
  // body
  ctx.beginPath(); ctx.moveTo(-90, -40); ctx.quadraticCurveTo(-80, 30, 0, 30); ctx.quadraticCurveTo(70, 30, 80, -40); ctx.quadraticCurveTo(90, -100, 60, -130); ctx.lineTo(20, -60); ctx.quadraticCurveTo(-40, -90, -90, -40); ctx.closePath(); fillStroke(ctx, '#f2c43a', 7);
  line(ctx, -30, 30, -30, 40, 8); line(ctx, 20, 30, 20, 40, 8);
  // head, comb, wattle, beak
  circle(ctx, 70, -150, 46); fillStroke(ctx, '#f2c43a', 7);
  for (let i = 0; i < 3; i++) { circle(ctx, 45 + i * 22, -200 + Math.abs(i - 1) * 6, 16); fillStroke(ctx, '#e24b4b', 5); }
  ctx.beginPath(); ctx.ellipse(112, -118, 12, 20, 0, 0, TAU); fillStroke(ctx, '#e24b4b', 5);
  const open = o.mood === 'blow' ? 1 : 0;
  ctx.beginPath(); ctx.moveTo(108, -160); ctx.lineTo(150, -150 - open * 14); ctx.lineTo(110, -142); ctx.closePath(); fillStroke(ctx, '#ff9a2a', 5);
  if (open) { ctx.beginPath(); ctx.moveTo(110, -140); ctx.lineTo(148, -130); ctx.lineTo(108, -128); ctx.closePath(); fillStroke(ctx, '#ff9a2a', 5); }
  // googly eye + brow
  circle(ctx, 78, -162, 22); fillStroke(ctx, '#ffffff', 5); circle(ctx, 86, -160, 10); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 83, -164, 3); ctx.fillStyle = '#fff'; ctx.fill();
  if (o.mood === 'mean' || o.mood === 'blow') line(ctx, 54, -196, 100, -178, 8); else { ctx.beginPath(); ctx.arc(80, -175, 20, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  if (o.mood === 'mean') { ctx.beginPath(); ctx.moveTo(100, -126); ctx.quadraticCurveTo(116, -118, 126, -126); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore(); ctx.restore();
}
function roofRidge(ctx, y) { ctx.fillStyle = '#c0503a'; ctx.beginPath(); ctx.moveTo(-200, H + 200); ctx.lineTo(-200, y + 120); ctx.lineTo(540, y); ctx.lineTo(W + 200, y + 120); ctx.lineTo(W + 200, H + 200); ctx.closePath(); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); for (let r = 1; r < 12; r++) { ctx.beginPath(); ctx.moveTo(-200, y + 120 + r * 70); ctx.lineTo(540, y + r * 70); ctx.lineTo(W + 200, y + 120 + r * 70); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.stroke(); } }
function beach(ctx, t, scroll) {
  sky(ctx, ['#ffb46a', '#ffe2b0']); sunDisc(ctx, 860, 300, 90, t, false);
  ctx.fillStyle = '#4a9ad0'; ctx.fillRect(-300, ROAD - 330, W + 600, 140); for (let i = 0; i < 6; i++) { const x = ((i * 220 - scroll * .3) % 1320 + 1320) % 1320 - 120; ctx.beginPath(); ctx.arc(x, ROAD - 300, 30, Math.PI, 0); ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke(); }
  ctx.fillStyle = '#f2d68a'; ctx.fillRect(-300, ROAD - 190, W + 600, 190); line(ctx, -300, ROAD - 190, W + 300, ROAD - 190, 5);
  for (let i = 0; i < 3; i++) { const x = ((i * 470 - scroll * .6) % 1410 + 1410) % 1410 - 150; line(ctx, x, ROAD - 40, x + 10, ROAD - 210, 8, '#8a8f99'); ctx.beginPath(); ctx.moveTo(x - 110, ROAD - 200); ctx.quadraticCurveTo(x + 10, ROAD - 290, x + 130, ROAD - 200); ctx.closePath(); fillStroke(ctx, ['#e24b4b', '#3d7ad8', '#ffd23a'][i], 6); }
  ctx.fillStyle = '#b5574a'; ctx.fillRect(-300, ROAD, W + 600, 160); line(ctx, -300, ROAD, W + 300, ROAD, 6); ctx.fillStyle = 'rgba(255,255,255,.85)'; const off = ((scroll % 220) + 220) % 220; for (let x = -off - 220; x < W + 220; x += 220) { rrect(ctx, x, ROAD + 80, 110, 12, 6); ctx.fill(); }
  ctx.fillStyle = '#e8d090'; ctx.fillRect(-300, ROAD + 160, W + 600, 900); line(ctx, -300, ROAD + 160, W + 300, ROAD + 160, 6);
}
// tandem: returns attachment points for the rear (stoker) and front (captain) rider
function tandem(ctx, x, y, s, wheelAng, crank) {
  const R = 150 * s, rw = [-430 * s, -R], fw = [320 * s, -R], bb1 = [-190 * s, -R], bb2 = [70 * s, -R], s1 = [-260 * s, -R - 230 * s], s2 = [0, -R - 230 * s], hd = [230 * s, -R - 190 * s], b1 = [-70 * s, -R - 250 * s], b2 = [255 * s, -R - 250 * s];
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const wheel = (c) => { circle(ctx, c[0], c[1], R); ctx.lineWidth = 16 * s; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, c[0], c[1], R - 14 * s); ctx.lineWidth = 5 * s; ctx.strokeStyle = '#9aa6b8'; ctx.stroke(); for (let i = 0; i < 8; i++) { const a = wheelAng + i * Math.PI / 4; line(ctx, c[0], c[1], c[0] + Math.cos(a) * (R - 18 * s), c[1] + Math.sin(a) * (R - 18 * s), 3 * s, '#6a7488'); } circle(ctx, c[0], c[1], 14 * s); fillStroke(ctx, '#ccd3de', 5 * s); };
  wheel(rw); wheel(fw);
  const tube = (pts, w = 20) => { ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.lineWidth = w * s + 9 * s; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = w * s; ctx.strokeStyle = '#2f8acb'; ctx.stroke(); };
  tube([rw, bb1, s1]); tube([rw, s1]); tube([bb1, bb2]); tube([s1, s2]); tube([bb2, s2]); tube([s2, hd]); tube([bb2, hd]); tube([hd, fw]);
  tube([s1, [b1[0] - 10 * s, b1[1] + 20 * s]], 12); tube([hd, [b2[0] - 10 * s, b2[1] + 10 * s]], 12);
  for (const c of [rw, fw]) { ctx.beginPath(); ctx.arc(c[0], c[1], R + 18 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 12 * s; ctx.strokeStyle = INK; ctx.stroke(); }
  for (const b of [b1, b2]) { ctx.beginPath(); ctx.moveTo(b[0] - 10 * s, b[1] + 10 * s); ctx.quadraticCurveTo(b[0] - 40 * s, b[1] - 15 * s, b[0] - 80 * s, b[1] - 5 * s); ctx.lineWidth = 12 * s; ctx.strokeStyle = INK; ctx.stroke(); }
  for (const se of [s1, s2]) { rrect(ctx, se[0] - 45 * s, se[1] - 8 * s, 90 * s, 22 * s, 10 * s); fillStroke(ctx, '#3a2c2a', 6 * s); }
  const pr = 55 * s, ped = (bb) => [[bb[0] + Math.cos(crank) * pr, bb[1] + Math.sin(crank) * pr], [bb[0] - Math.cos(crank) * pr, bb[1] - Math.sin(crank) * pr]];
  const P1 = ped(bb1), P2 = ped(bb2);
  for (const [a, b] of [P1, P2]) { line(ctx, a[0], a[1], b[0], b[1], 10 * s); } circle(ctx, bb1[0], bb1[1], 20 * s); fillStroke(ctx, '#ccd3de', 5 * s); circle(ctx, bb2[0], bb2[1], 20 * s); fillStroke(ctx, '#ccd3de', 5 * s);
  ctx.restore();
  return { rear: { seat: [s1[0], s1[1] - 10 * s], bar: [b1[0] - 75 * s, b1[1] - 5 * s], p1: P1[0], p2: P1[1] }, front: { seat: [s2[0], s2[1] - 10 * s], bar: [b2[0] - 75 * s, b2[1] - 5 * s], p1: P2[0], p2: P2[1] } };
}
function seatRider(ctx, bx, by, bs, kp, face, guy = {}, extra = {}) {
  const gs = 640 * bs / .95, ox = bx + kp.seat[0], oy = by + kp.seat[1] + .39 * gs;
  const tb = (p) => [(bx + p[0] - ox) / gs, (by + p[1] - oy) / gs];
  const p1 = tb(kp.p1), p2 = tb(kp.p2), hb = tb(kp.bar);
  drawGuy(ctx, Object.assign({ x: ox, y: oy, s: gs, shadow: false, shoes: 'side', legs: { L: [p2[0], p2[1] - .01, -1], R: [p1[0], p1[1] - .01, -1] }, arms: extra.arms || { L: [hb[0] - .02, hb[1], -1], R: [hb[0] + .02, hb[1] + .01, 1] }, headTilt: extra.tilt || 0, face: Object.assign({ turn: .7 }, face) }, guy));
  return { hx: ox + .05 * gs, hy: oy - .835 * gs };
}
const sanTalk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 20) > 0;

// ===== 0. Hook: a googly-eyed weathervane rooster spins round on the roof and BLOWS — left on "heen", right on "terug" =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const sw = wd(5) - .05, b1 = wd(3) + .05, b2 = wd(7) - .02;
  const h1 = hitK(t, b1 + .1, .35), h2 = hitK(t, b2 + .1, .35), hk = Math.max(h1, h2);
  ctx.save(); const [sx, sy] = shake(t, 22 * hk, 3); ctx.translate(sx, sy);
  const z = 1 + lt * .06 + .05 * hk; ctx.translate(540, 800); ctx.scale(z, z); ctx.translate(-540, -800);
  if (t < sw) burstBg(ctx, t, '#ff8a1a', '#ffa64a', 540, 700, .3); else burstBg(ctx, t, '#d8443a', '#ee5a48', 540, 700, -.5);
  roofRidge(ctx, 1150);
  // spin-in, face left, blow; spin round, face right, blow
  let scaleX; if (t < .35) scaleX = Math.cos(t * 26); else if (t < sw) scaleX = -1; else scaleX = lerp(-1, 1, ease(clamp((t - sw) / .18))) * (t < sw + .18 ? Math.cos((t - sw) * 30) : 1);
  if (t > sw + .18) scaleX = 1;
  const blowing = (t > b1 && t < sw) || t > b2;
  windhaan(ctx, 520, 760, 2.1, t, { scaleX, mood: blowing ? 'blow' : 'mean', blow: blowing ? 1 : 0 });
  if (h1 > 0) text(ctx, 'FFFT!', 200, 470, 110 * (.7 + .3 * h1), '#ffffff', INK, 12);
  if (h2 > 0) text(ctx, 'FFFT!', 880, 470, 110 * (.7 + .3 * h2), '#ffffff', INK, 12);
  ctx.restore();
  slam(ctx, 'HEEN ÉN TERUG?!', 540, 220, 86, t, wd(5) - .05, '#2a2530', -.04);
} });

// ===== 1. Tim and Sanne cycle to the beach: Sanne breezy, Tim puffing =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[1]) * 180;
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 760, 3, 2);
  polder(ctx, t, scroll, ['#9fc4e4', '#e6eef4']); grassTufts(ctx, t, -1.2);
  const px = ((1100 - scroll * .9) % 1500 + 1500) % 1500 - 150; line(ctx, px, ROAD - 10, px, ROAD - 330, 10, '#8a8f99'); ctx.save(); ctx.translate(px, ROAD - 330); rrect(ctx, -10, -50, 220, 80, 10); fillStroke(ctx, '#ffffff', 6); text(ctx, 'STRAND →', 100, -8, 38, '#3d7ad8', INK, 0); ctx.restore();
  rider(ctx, 250, BY - 20, .9, t, { eyes: 'squint', mouth: 'o', mouthS: 1.4, browAng: .3 }, { dir: 1, spd: 4, tilt: .2 });
  rider(ctx, 810, BY, 1.0, t, { eyes: 'happy', mouth: 'smile' }, { dir: 1, spd: 5, guy: SAN });
  gust(ctx, t, 200, 1100, -1, 2, 8, .7);
  ctx.restore();
  grade5(ctx, 'morning');
} });

// ===== 2. Dialogue on the bikes: Tim "Tegenwind. Natuurlijk." — Sanne "Straks terug hebben we hem mee." (camera follows the speaker) =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[1]) * 180, sp = t < wd(17) - .1 ? 0 : 1, k = ease(clamp((t - wd(17) + .25) / .35));
  ctx.save(); ctx.translate(540, 800); const z = 1.45; ctx.scale(z, z); ctx.translate(-lerp(280, 820, k), -lerp(620, 600, k));
  polder(ctx, t, scroll, ['#9fc4e4', '#e6eef4']); grassTufts(ctx, t, -1.2);
  rider(ctx, 250, BY - 20, .9, t, { eyes: t > wd(16) ? 'half' : 'squint', mouth: sanTalk(t, 15, 16) ? 'open' : 'wavy', mouthS: 1.2, browAng: .35 }, { dir: 1, spd: 4, tilt: .2 });
  rider(ctx, 810, BY, 1.0, t, { eyes: 'happy', mouth: sanTalk(t, 17, 22) ? 'open' : 'smile', turn: sp ? -.2 : .7, look: sp ? [-1, 0] : [1, 0] }, { dir: 1, spd: 5, guy: SAN });
  gust(ctx, t, 200, 1100, -1, 2, 8, .6);
  ctx.restore();
  grade5(ctx, 'morning');
} });

// ===== 3. On the way back (beach, late sun): Tim "Wéér tegenwind?!" — Sanne "Je zeurt." =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  const scroll = -(t - B[3]) * 260, k = ease(clamp((t - wd(28) + .2) / .3)), close = t > wd(26) - .2;
  ctx.save(); ctx.translate(540, 800); const z = close ? 1.4 : 1.0 + lt * .03; ctx.scale(z, z); ctx.translate(close ? -lerp(820, 270, k) : -540, close ? -lerp(600, 620, k) : -800);
  beach(ctx, t, scroll);
  const mad = t > wd(26) - .1;
  rider(ctx, 830, BY - 20, .9, t, { eyes: mad ? 'wide' : 'half', mouth: sanTalk(t, 26, 27) ? 'open' : mad ? 'frown' : 'flat', mouthS: 1.5, browAng: .4 }, { dir: -1, spd: 5, tilt: .15 });
  rider(ctx, 260, BY, 1.0, t, { eyes: t > wd(28) - .1 ? 'half' : 'normal', mouth: sanTalk(t, 28, 29) ? 'open' : 'flat', turn: t > wd(28) - .1 ? .3 : .7, look: [1, 0] }, { dir: -1, spd: 5, guy: SAN });
  if (mad) for (let i = 0; i < 2; i++) { const ph = (t * 1.6 + i * .5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; sweatDrop(ctx, 770 + i * 120, 470 + ph * 40, 16); ctx.restore(); }
  ctx.restore();
  if (!close) label(ctx, 'op de terugweg', 540, 220, 62, clamp((t - B[3]) / .15), '#fff', '#e8a020');
  grade3(ctx, 'warm', t);
} });

// ===== 4. Deadpan: Sanne looks straight into the camera. "Of heeft hij gelijk?" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900, 2, 4);
  beach(ctx, t, 0);
  drawGuy(ctx, Object.assign({ x: 540, y: 2120, s: 1150, face: lt > .25 ? { eyes: 'half', mouth: 'flat', look: [0, 0], browOne: 1 } : { eyes: 'normal', mouth: 'flat', look: [-1, 0] } }, SAN));
  questionMark(ctx, 540, 700, 1.6, clamp((t - wd(31) + .05) / .25), t);
  ctx.restore(); grade3(ctx, 'warm', t);
} });

// ===== 5. Story-style explanation: the rooster on a map points south-west... then a balance: HEADWIND (heavy block) vs TAILWIND (a feather) =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  const bal = wd(43) - .12;
  if (t < bal) {
    burstBg(ctx, t, '#5fa8d8', '#76b8e2', 540, 760, .1);
    const mk = clamp((t - B[5]) / .25);
    ctx.save(); ctx.translate(540, 820); ctx.scale(backOut(mk) * 1.6, backOut(mk) * 1.6);
    ctx.beginPath(); [[-90, -170], [40, -190], [120, -150], [150, -40], [120, 80], [40, 150], [-60, 160], [-110, 90], [-80, 0], [-150, -60]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#ffd9a0', 5);
    text(ctx, 'NL', 30, 40, 48, '#d8443a', INK, 0); ctx.restore();
    // the rooster stands on the map, faces south-west and blows north-east
    const blowing = t > wd(39);
    windhaan(ctx, 330, 560, 1.1, t, { scaleX: -1, mood: blowing ? 'happy' : 'mean', pole: false });
    if (t > wd(40)) { const ak = clamp((t - wd(40)) / .5); ctx.save(); ctx.translate(lerp(120, 430, easeOut(ak)), lerp(1300, 1000, easeOut(ak))); ctx.rotate(-Math.PI / 4); rrect(ctx, -200, -36, 200, 72, 12); fillStroke(ctx, '#3d7ad8', 7); ctx.beginPath(); ctx.moveTo(0, -76); ctx.lineTo(90, 0); ctx.lineTo(0, 76); ctx.closePath(); fillStroke(ctx, '#3d7ad8', 7); ctx.restore(); }
    slam(ctx, 'MEESTAL ZUIDWEST', 540, 220, 70, t, wd(42) - .08, '#3d7ad8', -.04);
    return;
  }
  // balance scale
  burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
  const hv = clamp((t - wd(44) + .05) / .3), ft = clamp((t - wd(50)) / .3), tilt = .32 * easeOut(hv);
  ctx.save(); ctx.translate(540, 1150); line(ctx, 0, 0, 0, -560, 22, '#8a8f99'); rrect(ctx, -160, -10, 320, 40, 12); fillStroke(ctx, '#8a8f99', 7);
  ctx.save(); ctx.translate(0, -560); ctx.rotate(-tilt); line(ctx, -380, 0, 380, 0, 18, '#c9a868');
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 360, 0); ctx.rotate(tilt); line(ctx, -100, 160, 0, 0, 5); line(ctx, 100, 160, 0, 0, 5); ellipse(ctx, 0, 165, 130, 26); fillStroke(ctx, '#e8d8a8', 7);
    if (sd < 0 && hv > 0) { const y = lerp(-600, 15, easeIn(hv)); rrect(ctx, -110, y - 10, 220, 140, 14); fillStroke(ctx, '#d8443a', 8); text(ctx, 'TEGEN', 0, y + 45, 44, '#fff', INK, 0); text(ctx, 'WIND', 0, y + 95, 44, '#fff', INK, 0); }
    if (sd > 0 && ft > 0) { ctx.save(); ctx.translate(0, lerp(-500, 130, ft) + Math.sin(t * 4) * 10 * (1 - ft)); ctx.rotate(.4 + Math.sin(t * 3) * .2 * (1 - ft)); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -40, 70, 0); ctx.quadraticCurveTo(0, 26, -70, 0); fillStroke(ctx, '#7cd67c', 6); line(ctx, -80, 4, 70, 0, 4); ctx.restore(); text(ctx, 'mee', 0, 230, 40, '#fff', INK, 7); }
    ctx.restore(); }
  ctx.restore(); circle(ctx, 0, -560, 26); fillStroke(ctx, '#ffd84a', 6); ctx.restore();
  slam(ctx, 'REMT HARDER', 300, 300, 58, t, wd(45), '#d8443a', -.05);
  slam(ctx, 'HELPT MINDER', 790, 300, 58, t, wd(52) - .05, '#2f8048', .05);
} });

// ===== 6. Wind as hard as you cycle (rooster vs Tim, equal arrows) -> a trip clock: 40 min + a red 8-minute wedge = +20% =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const clk = wd(61) - .1;
  burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
  if (t < clk) {
    // clean "even hard": Tim (left) and the rooster (right), each with a 20 km/u sign, a big "=" between them
    const k1 = clamp((t - B[6]) / .25), k2 = clamp((t - B[6] - .15) / .25), ke = clamp((t - wd(57) + .05) / .2);
    ctx.save(); ctx.translate(0, -330); rider(ctx, 290, BY, .7, t, { eyes: 'normal', mouth: 'smile' }, { dir: 1, spd: 7 }); ctx.restore();
    windhaan(ctx, 850, 700, .85, t, { scaleX: -1, mood: 'happy', pole: false });
    const sign = (x, k, txt, col) => { if (k <= 0) return; ctx.save(); ctx.translate(x, 960); ctx.scale(backOut(k), backOut(k)); rrect(ctx, -170, -70, 340, 140, 22); fillStroke(ctx, '#ffffff', 8); text(ctx, txt, 0, -18, 34, '#6a7488', INK, 0); text(ctx, '20 km/u', 0, 30, 56, col, INK, 0); ctx.restore(); };
    sign(270, k1, 'jij', '#2f63c9'); sign(810, k2, 'wind', '#d8443a');
    if (ke > 0) { ctx.save(); ctx.translate(540, 960); ctx.scale(backOut(ke), backOut(ke)); text(ctx, '=', 0, 0, 170, '#ffe066', INK, 14); ctx.restore(); }
    slam(ctx, 'EVEN HARD', 540, 220, 86, t, wd(57) - .05, '#e8a020', -.04);
    return;
  }
  const c40 = easeOut(clamp((t - clk) / .6)), c8 = easeOut(clamp((t - wd(65)) / .4)), hk = hitK(t, wd(66), .35);
  ctx.save(); const [sx, sy] = shake(t, 12 * hk, 3); ctx.translate(540 + sx, 720 + sy); const r = 320;
  circle(ctx, 0, 0, r + 26); fillStroke(ctx, '#2a2530', 10); circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', 6);
  const a0 = -Math.PI / 2, a40 = a0 + TAU * (40 / 60) * c40, a48 = a40 + TAU * (8 / 60) * c8;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 20, a0, a40); ctx.closePath(); fillStroke(ctx, '#4cc36b', 5);
  if (c8 > 0) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 20 + 18 * hk, a40, a48); ctx.closePath(); fillStroke(ctx, '#e8443a', 5); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * r * .86, Math.sin(a) * r * .86, Math.cos(a) * r * .96, Math.sin(a) * r * .96, 8); }
  text(ctx, '40 min', -60, 80, 60, '#ffffff', INK, 9); if (c8 > .5) text(ctx, '+8', Math.cos((a40 + a48) / 2) * r * .62, Math.sin((a40 + a48) / 2) * r * .62, 56, '#ffffff', INK, 9);
  ctx.restore();
  slam(ctx, '+20%', 540, 1150, 130, t, wd(66) - .05, '#e8443a', -.04);
} });

// ===== 7. Tailwind: you move WITH the air — a bubble of air (and the leaves in it) travels along with Tim; he hardly feels a thing =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[7]) * 520;
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[8] - B[7], 540, 700, 3, 8);
  polder(ctx, t, scroll, ['#7fc0f0', '#dff0ff']); grassTufts(ctx, t, 0);
  const show = clamp((t - wd(76) + .2) / .4);
  if (show > 0) { ctx.save(); ctx.globalAlpha = .25 * show; ellipse(ctx, 560, 720, 440, 380); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); ctx.save(); ctx.globalAlpha = show; ctx.setLineDash([20, 16]); ellipse(ctx, 560, 720, 440, 380); ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
  for (let i = 0; i < 18; i++) { const a = i * 2.4, r = 120 + (i * 53) % 280; circle(ctx, 560 + Math.cos(a + t * .3) * r, 720 + Math.sin(a + t * .3) * r * .8, 7); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); }
  for (let i = 0; i < 3; i++) leaf(ctx, 380 + i * 170 + Math.sin(t * 1.5 + i) * 12, 470 + (i % 2) * 120, 1.2, Math.sin(t + i) * .5, i % 2 ? '#9ac84a' : '#e8a030');
  rider(ctx, 560, BY, BS, t, { eyes: 'happy', mouth: 'smile', look: [1, 0], turn: .6 }, { dir: 1, spd: 11 });
  ctx.restore();
  slam(ctx, 'VOEL JE BIJNA NIET', 540, 200, 66, t, wd(72) - .05, '#3d7ad8', -.04);
  if (show > 0) slam(ctx, 'JE FIETST MEE MET DE LUCHT', 540, 1150, 50, t, wd(76) - .1, '#2f8048', .03);
  grade5(ctx, 'morning');
} });

// ===== 8. "Tim heeft nu de oplossing." — a brand-new tandem with a bow in front of the house =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.08, B[9] - B[8], 600, 1300, 2, 9);
  ctx.fillStyle = '#c8604a'; ctx.fillRect(-300, -300, W + 600, 1800); for (let y = 0, r = 0; y < 1500; y += 46, r++) { line(ctx, -300, y, W + 300, y, 4, 'rgba(80,30,20,.3)'); for (let x = (r % 2) * 60 - 300; x < W + 300; x += 120) line(ctx, x, y, x, y + 46, 4, 'rgba(80,30,20,.3)'); }
  rrect(ctx, 60, 860, 300, 640, 10); fillStroke(ctx, '#2f63c9', 8); rrect(ctx, 100, 920, 220, 200, 8); fillStroke(ctx, '#bfe6ff', 6);
  ctx.fillStyle = '#9a9a9a'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
  tandem(ctx, 640, 1500, .85, 0, 0);
  ctx.save(); ctx.translate(640, 1180); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sd * 60, -60, sd * 90, 0); ctx.quadraticCurveTo(sd * 60, 40, 0, 0); fillStroke(ctx, '#e24b4b', 6); } circle(ctx, 0, 0, 16); fillStroke(ctx, '#e24b4b', 5); ctx.restore();
  for (let i = 0; i < 6; i++) sparkle(ctx, 640 + Math.cos(t * 3 + i) * 330, 1200 + Math.sin(t * 4 + i * 2) * 150, 24, .5 + .5 * Math.sin(t * 6 + i));
  drawGuy(ctx, { x: 250, y: 1500, s: 600, arms: { L: [-.125, -.375], R: [.38, -.75, 1] }, face: { eyes: 'happy', mouth: 'grin', turn: .3 } });
  ctx.restore();
  slam(ctx, 'DE OPLOSSING', 540, 220, 84, t, wd(86) - .05, '#2f8048', -.04);
} });

// ===== 9. Punchline: on the tandem, Sanne in front takes all the wind; Tim relaxes behind her. "En terug?" "Dan ook." =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[9]) * 200, q = t > wd(92) - .1, end = t > wd(94) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[10] - B[9], 560, 700, 3, 10);
  polder(ctx, t, scroll, ['#9fc4e4', '#e6eef4']); grassTufts(ctx, t, -1.4);
  const bx = 560, crank = t * 4, kp = tandem(ctx, bx, BY, .95, crank * 2.2, crank);
  seatRider(ctx, bx, BY, .95, kp.rear, { eyes: end ? 'happy' : 'half', mouth: sanTalk(t, 88, 91) || sanTalk(t, 94, 95) ? 'open' : 'smile', turn: end ? .2 : .7, look: end ? [0, 0] : [1, 0] }, {}, { arms: { L: [-.3, -.78, 1], R: [.3, -.78, -1] }, tilt: -.08 });
  seatRider(ctx, bx, BY, .95, kp.front, { eyes: end ? 'half' : q ? 'normal' : 'squint', mouth: sanTalk(t, 92, 93) ? 'open' : end ? 'flat' : 'wavy', turn: q ? (end ? 0 : -.5) : .7, look: q ? (end ? [0, 0] : [-1, 0]) : [1, 0], browAng: q ? 0 : .35, browOne: end ? 1 : 0 }, SAN, { tilt: q ? 0 : .15 });
  gust(ctx, t, 200, 1000, -1, 2.2, 9, .75);
  ctx.restore();
  if (!q) slam(ctx, 'SANNE VOOROP', 540, 200, 74, t, wd(89) - .05, '#d65a8a', -.04);
  else if (!end) slam(ctx, 'EN TERUG?', 540, 200, 74, t, wd(92) - .05, '#d65a8a', .04);
  else slam(ctx, 'DAN OOK.', 540, 200, 80, t, wd(94) - .05, '#2a2530', -.04);
  grade5(ctx, 'morning');
} });
