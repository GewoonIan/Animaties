// ---------- shot list: "Waarom heb je altijd tegenwind, heen én terug?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(8) - .1, wd(24) - .1, wd(41) - .1, wd(49) - .1, wd(77) - .1, wd(91) - .1, VO_DUR + .7];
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
  drawGuy(ctx, { x: ox, y: oy, s: gs, shadow: false, shoes: 'side', legs: { L: [p2[0], p2[1] - .01, -1], R: [p1[0], p1[1] - .01, -1] }, arms: { L: [hb[0] - .02, hb[1], -1], R: [hb[0] + .02, hb[1] + .01, 1] }, headTilt: o.tilt || 0, face: Object.assign({ turn: .7 }, face) });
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

// ===== 0. Hook: a BIG angry cloud blasts Tim (WHAM); he spins around... the cloud swoops over: WHAM again. Punch-in on his crumpled face =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const w1 = wd(2) + .05, flip = wd(5) - .12, w2 = wd(6) + .02, zoom = wd(7) - .05;
  const h1 = hitK(t, w1, .35), h2 = hitK(t, w2, .35), hk = Math.max(h1, h2);
  const dir = t < flip ? 1 : -1, spin = clamp((t - flip) / .14);
  ctx.save(); const [sx, sy] = shake(t, 26 * hk, 3); ctx.translate(sx, sy);
  const zk = easeOut(clamp((t - zoom) / .22)), z = 1 + 1.2 * zk + .05 * hk;
  ctx.translate(540, lerp(960, 760, zk)); ctx.scale(z, z); ctx.translate(-540, lerp(-960, -470, zk));
  burstBg(ctx, t, '#ffb02e', '#ffd24a', 540, 600, .5);
  ctx.fillStyle = '#b5574a'; ctx.fillRect(-300, ROAD, W + 600, 900); line(ctx, -300, ROAD, W + 300, ROAD, 6);
  const push = -dir * 60 * Math.max(h1 * (t < flip ? 1 : 0), h2 * (t > flip ? 1 : 0));
  const crumple = t > w1;
  ctx.save(); if (t > flip && spin < 1) { ctx.translate(540, 0); ctx.scale(lerp(-1, 1, spin) * (spin < .5 ? 1 : 1), 1); ctx.translate(-540, 0); }
  rider(ctx, 540 + push, BY, BS, t, { eyes: crumple ? 'squint' : 'happy', mouth: crumple ? 'wavy' : 'smile', mouthS: 1.4, browAng: crumple ? .35 : 0 }, { dir: t < flip ? 1 : (spin < 1 ? 1 : -1), spd: 8, tilt: hk * -.3 * dir });
  ctx.restore();
  // the cloud: big, top right; swoops to the left side for the second blast
  const sw = clamp((t - flip + .05) / .3), cx = lerp(870, 210, ease(sw)), cy = 330 - Math.sin(sw * Math.PI) * 120;
  windCloud(ctx, cx, cy, 1.15, 'angry', t, t < flip ? -1 : 1, 0);
  if (t > w1 - .15 && t < w1 + .35) gust(ctx, t, 300, 700, -1, 4, 10, 1);
  if (t > w2 - .15 && t < w2 + .35) gust(ctx, t, 300, 700, 1, 4, 10, 1);
  if (h1 > 0) { burst(ctx, 600, 470, 170 * h1 + 60, 12, '#ffffff', 4, .55); text(ctx, 'WHAM!', 820, 700, 120 * (.7 + .3 * h1), '#ffffff', INK, 13); }
  if (h2 > 0) { burst(ctx, 480, 470, 170 * h2 + 60, 12, '#ffffff', 5, .55); text(ctx, 'WHAM!', 260, 700, 120 * (.7 + .3 * h2), '#ffffff', INK, 13); }
  ctx.restore();
  slam(ctx, 'HEEN ÉN TERUG?!', 540, 200, 86, t, wd(5) - .05, '#2a2530', -.04);
} });

// ===== 1. Grey morning: head down, cheeks puffed, leaves and wind streaks rush at him... then a full map: the wind comes from the south-west =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const mapT = wd(13) - .12;
  if (t < mapT) {
    const scroll = (t - B[1]) * 110;
    ctx.save(); cam(ctx, lt, 1.0, 1.06, mapT - B[1], 480, 700, 3, 2);
    polder(ctx, t, scroll, ['#9aa4b2', '#cfd4dc']); grassTufts(ctx, t, -1.6);
    rider(ctx, 440, BY, BS, t, { eyes: 'squint', mouth: 'o', mouthS: 1.7, browAng: .35 }, { dir: 1, spd: 3.2, tilt: .28 });
    windCloud(ctx, 930, 300, 1.0, 'angry', t, -1, 0);
    gust(ctx, t, 260, 1100, -1, 2.2, 12, .85);
    for (let i = 0; i < 7; i++) { const ph = (t * 1.4 + i * .3) % 1; leaf(ctx, lerp(W + 80, -100, ph), 300 + (i * 137) % 800 + Math.sin(ph * 10 + i) * 40, 1.2, ph * 14 + i, i % 2 ? '#e8a030' : '#9ac84a'); }
    ctx.restore();
    label(ctx, 'naar zijn werk', 540, 200, 60, clamp((t - wd(10)) / .15), '#fff', '#3d4660');
    grade5(ctx, 'grey'); return;
  }
  // full-screen map
  const mk = clamp((t - mapT) / .2), ak = clamp((t - wd(13)) / .6);
  burstBg(ctx, t, '#5fa8d8', '#76b8e2', 540, 760, .1);
  ctx.save(); ctx.translate(540, 760); ctx.scale(backOut(mk) * 1.5, backOut(mk) * 1.5);
  ctx.beginPath(); [[-90, -170], [40, -190], [120, -150], [150, -40], [120, 80], [40, 150], [-60, 160], [-110, 90], [-80, 0], [-150, -60]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#ffd9a0', 6);
  text(ctx, 'NL', 10, 0, 56, '#d8443a', INK, 0);
  ctx.save(); ctx.translate(200, -240); circle(ctx, 0, 0, 70); fillStroke(ctx, '#ffffff', 5); for (const [l, a] of [['N', -Math.PI / 2], ['O', 0], ['Z', Math.PI / 2], ['W', Math.PI]]) text(ctx, l, Math.cos(a) * 48, Math.sin(a) * 48, 26, INK, INK, 0); ctx.restore();
  ctx.save(); ctx.translate(lerp(-330, -70, easeOut(ak)), lerp(300, 60, easeOut(ak))); ctx.rotate(-Math.PI / 4); rrect(ctx, -170, -32, 170, 64, 12); fillStroke(ctx, '#3d7ad8', 7); ctx.beginPath(); ctx.moveTo(0, -68); ctx.lineTo(80, 0); ctx.lineTo(0, 68); ctx.closePath(); fillStroke(ctx, '#3d7ad8', 7); ctx.restore();
  text(ctx, 'ZW', -230, 250, 48, '#ffffff', INK, 8);
  ctx.restore();
  // wind lines sweeping across the map from SW
  ctx.save(); ctx.translate(540, 760); ctx.rotate(-Math.PI / 4); ctx.translate(-540, -760); gust(ctx, t, 300, 1200, 1, 1.8, 10, .7); ctx.restore();
  slam(ctx, 'MEESTE WIND: ZUIDWEST', 540, 220, 58, t, wd(22) - .1, '#3d7ad8', -.03);
} });

// ===== 2. Late-afternoon sun: riding back, the friendly cloud pushes from behind, leaves float along with him... but he still sweats and sighs =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const scroll = -(t - B[2]) * 320, sigh = t > wd(35) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[3] - B[2], 560, 700, 3, 3);
  polder(ctx, t, scroll, ['#ffb46a', '#ffe2b0']); sunDisc(ctx, 200, 330, 90, t, false); grassTufts(ctx, t, -.8);
  const head = rider(ctx, 560, BY, BS, t, { eyes: sigh ? 'half' : 'normal', mouth: sigh ? 'o' : 'flat', browAng: sigh ? -.2 : 0 }, { dir: -1, spd: 6, tilt: .08 });
  windCloud(ctx, 930, 520, 1.0, 'happy', t, -1, 0);
  for (const dy of [-30, 40]) { line(ctx, 830, 560 + dy, 730, 620 + dy, 12); circle(ctx, 724, 622 + dy, 17); fillStroke(ctx, '#f4f8ff', 5); }
  for (let i = 0; i < 4; i++) leaf(ctx, 300 + i * 150 + Math.sin(t * 2 + i) * 20, 380 + (i % 2) * 90 + Math.sin(t * 3 + i) * 15, 1.1, Math.sin(t * 2 + i), '#e8a030');
  for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i * .5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; sweatDrop(ctx, head.hx - 70 + i * 140, head.hy - 90 + ph * 50, 18); ctx.restore(); }
  if (sigh) { const ph = clamp((t - wd(35) + .1) / 1); puff(ctx, head.hx - 170 - ph * 80, head.hy + 50, 34 + ph * 30, t, '#ffffff', 3, 1 - ph); }
  ctx.restore();
  if (t > wd(29) - .1 && !sigh) slam(ctx, 'WIND MEE!', 540, 200, 72, t, wd(32) - .05, '#2f8048', .04);
  if (sigh) slam(ctx, 'WÉÉR TEGENWIND?!', 540, 200, 72, t, wd(38) - .05, '#d8443a', -.04);
  grade3(ctx, 'warm', t);
} });

// ===== 3. "Wacht." Tim stops next to a wind vane spinning like crazy; ZEUREN? or KLOPT HET? =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  const hk = hitK(t, wd(41), .35);
  ctx.save(); const [sx, sy] = shake(t, 14 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 540, 760, -.3);
  ctx.fillStyle = '#6fa24a'; ctx.fillRect(-300, ROAD + 60, W + 600, 900); line(ctx, -300, ROAD + 60, W + 300, ROAD + 60, 6);
  const va = t * 16 + Math.sin(t * 5) * 2; for (let k = 3; k >= 1; k--) { ctx.save(); ctx.globalAlpha = .15; windVane(ctx, 860, ROAD + 60, 1.7, va - k * .25); ctx.restore(); }
  windVane(ctx, 860, ROAD + 60, 1.7, va);
  ctx.save(); ctx.translate(0, ROAD + 60 - 1500); bike(ctx, 230, 1500, .9, 0, 0); ctx.restore();
  drawGuy(ctx, { x: 460, y: ROAD + 60, s: 820, arms: { L: [-.125, -.375], R: [.15, -.5, -1] }, face: { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } });
  questionMark(ctx, 470, 260, 1.1, clamp((t - wd(42)) / .25), t);
  ctx.restore();
  slam(ctx, 'WACHT.', 540, 180, 96, t, wd(41), '#2a2530', -.04);
  slam(ctx, 'ZEUREN?', 210, 520, 60, t, wd(45) - .05, '#8a8f99', -.08);
  slam(ctx, 'KLOPT HET?', 820, 980, 60, t, wd(47) - .05, '#2f8048', .08);
} });

// ===== 4. Blue evening: split screen — HEEN (headwind): even a snail overtakes Tim / TERUG (tailwind): he zooms by. Then time bars: 40 min vs 48 min = +20% =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const sp = wd(53) - .15, bars = wd(63) - .12;
  if (t < bars) {
    const D = 620, inK = easeOut(clamp((t - sp) / .25)), bk = easeOut(clamp((t - wd(59) + .15) / .25));
    burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
    if (t < sp) { const k = clamp((t - B[4]) / .25); ctx.save(); ctx.translate(540, 700); ctx.scale(backOut(k), backOut(k)); circle(ctx, 0, 0, 220); fillStroke(ctx, '#ffffff', 12); ctx.beginPath(); ctx.moveTo(0, -220); ctx.arc(0, 0, 220, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = '#4cc36b'; ctx.fill(); circle(ctx, 0, 0, 220); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(-20, 80); ctx.lineTo(120, -90); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); slam(ctx, 'KLOPT HALF', 540, 1060, 90, t, wd(50) - .1, '#e8a020', -.05); return; }
    const panel = (y0, y1, k, fromLeft, head) => {
      ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip(); ctx.translate((1 - k) * (fromLeft ? -W : W), 0);
      ctx.save(); ctx.translate(0, y1 - 30 - BY); const s = (t - B[4]) * (head ? 40 : 900);
      sky(ctx, head ? ['#7a8aa8', '#b8c2d4'] : ['#7fc0f0', '#dff0ff']); ctx.fillStyle = '#6fa24a'; ctx.fillRect(-300, ROAD - 80, W + 600, 80); ctx.fillStyle = '#b5574a'; ctx.fillRect(-300, ROAD, W + 600, 400); line(ctx, -300, ROAD, W + 300, ROAD, 6);
      for (let i = 0; i < 6; i++) { const x = ((i * 260 - s) % 1560 + 1560) % 1560 - 240; line(ctx, x, ROAD - 60, x, ROAD - 170, 12, '#7a5230'); circle(ctx, x, ROAD - 200, 50); fillStroke(ctx, '#4f9a45', 6); }
      if (head) { rider(ctx, 500, BY, .62, t, { eyes: 'squint', mouth: 'o', mouthS: 1.6, browAng: .35 }, { dir: 1, spd: 2.2, tilt: .28 }); const snx = lerp(250, 900, clamp((t - sp) / (bars - sp))); snail(ctx, snx, ROAD + 10, 1.2, t); gust(ctx, t, ROAD - 500, ROAD - 60, -1, 2.4, 7, .8); }
      else { const x = 540; rider(ctx, x, BY, .62, t, { eyes: 'happy', mouth: 'grin' }, { dir: 1, spd: 14 }); for (let i = 0; i < 5; i++) line(ctx, x - 300 - i * 40, ROAD - 380 + i * 60, x - 160 - i * 40, ROAD - 380 + i * 60, 10, 'rgba(255,255,255,.85)'); }
      ctx.restore();
      label(ctx, head ? 'HEEN · tegenwind' : 'TERUG · wind mee', 300, y0 + 70, 50, 1, '#fff', head ? '#e8443a' : '#2f8048');
      if (head) { ctx.save(); ctx.translate(950, y0 + 190); stopwatch(ctx, 0, 0, .6, (t - sp) * 8); ctx.restore(); } else { ctx.save(); ctx.translate(950, y0 + 190); stopwatch(ctx, 0, 0, .6, (t - wd(59)) * 2); ctx.restore(); }
      ctx.restore();
    };
    panel(0, D, inK, true, true);
    if (bk > 0) { panel(D, 1240, bk, false, false); line(ctx, 0, D, W, D, 18, INK); line(ctx, 0, D, W, D, 10, '#ffffff'); }
    if (t > wd(55)) slam(ctx, 'REMT HARDER', 780, 330, 46, t, wd(55) - .05, '#e8443a', .05);
    if (t > wd(60)) slam(ctx, 'HELPT MINDER', 800, 950, 50, t, wd(60), '#2f8048', .05);
    return;
  }
  // time bars
  burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
  label(ctx, 'wind = jouw snelheid', 540, 220, 58, clamp((t - bars) / .15), '#fff', '#3d7ad8');
  const b1 = easeOut(clamp((t - bars - .1) / .5)), b2 = easeOut(clamp((t - wd(70)) / (wd(76) - wd(70))));
  const X0 = 120, Wmax = 760;
  text(ctx, 'zonder wind', X0 + 10, 430, 44, '#fff', INK, 7, 'Poppins', 800, 'left');
  rrect(ctx, X0, 470, Wmax * (40 / 48) * b1, 110, 16); fillStroke(ctx, '#9aa6b8', 7); if (b1 > .95) text(ctx, '40 min', X0 + Wmax * (40 / 48) - 110, 528, 50, '#fff', INK, 8);
  text(ctx, 'heen + terug met wind', X0 + 10, 720, 44, '#fff', INK, 7, 'Poppins', 800, 'left');
  const m = Math.round(lerp(40, 48, b2)); rrect(ctx, X0, 760, Math.max(20, Wmax * (m / 48) * (t > wd(70) ? 1 : b1 * .83)), 110, 16); fillStroke(ctx, '#e8443a', 7); if (b1 > .95) text(ctx, m + ' min', X0 + Wmax * (m / 48) - 110, 818, 50, '#fff', INK, 8);
  if (t > wd(70)) { ctx.save(); ctx.setLineDash([16, 12]); line(ctx, X0 + Wmax * (40 / 48), 450, X0 + Wmax * (40 / 48), 900, 6, '#ffffff'); ctx.restore(); }
  slam(ctx, '+20%', 540, 1080, 130, t, wd(75) - .05, '#e8443a', -.04);
} });

// ===== 5. Tailwind: the leaves float right next to him (he moves WITH the air), the little flag hangs limp... thought bubble: Tim on a podium with a gold medal =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[5]) * 520, proud = t > wd(83) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 700, 3, 6);
  polder(ctx, t, scroll, ['#7fc0f0', '#dff0ff']); grassTufts(ctx, t, 0);
  const fx = ((1000 - scroll * .9) % 1400 + 1400) % 1400 - 150; line(ctx, fx, ROAD - 10, fx, ROAD - 300, 8, '#8a8f99'); ctx.beginPath(); ctx.moveTo(fx, ROAD - 295); ctx.lineTo(fx + 22, ROAD - 290); ctx.lineTo(fx + 16, ROAD - 190); ctx.lineTo(fx, ROAD - 200); ctx.closePath(); fillStroke(ctx, '#ff7a1a', 5);
  windCloud(ctx, 140, 520, .85, 'happy', t, 1, 0);
  rider(ctx, 600, BY, BS, t, { eyes: proud ? 'happy' : 'normal', mouth: proud ? 'grin' : 'smile', look: [1, 0], turn: .5 }, { dir: 1, spd: 11 });
  // leaves keep pace with him: they hardly move on screen while the world rushes by
  for (let i = 0; i < 4; i++) leaf(ctx, 380 + i * 150 + Math.sin(t * 1.5 + i) * 12, 460 + (i % 2) * 110 + Math.sin(t * 2 + i) * 10, 1.2, Math.sin(t + i) * .5, i % 2 ? '#9ac84a' : '#e8a030');
  ctx.restore();
  if (!proud) slam(ctx, 'GEEN WIND?', 540, 200, 72, t, wd(79) - .05, '#3d7ad8', -.04);
  thoughtCloud(ctx, 560, 330, 620, 400, clamp((t - wd(84) + .1) / .3), (c) => {
    c.save(); c.translate(0, 120);
    rrect(c, -90, -60, 180, 60, 6); fillStroke(c, '#ffd23a', 5); text(c, '1', 0, -28, 40, INK, INK, 0);
    rrect(c, -240, -30, 150, 30, 6); fillStroke(c, '#c9ced8', 5); rrect(c, 90, -20, 150, 20, 6); fillStroke(c, '#e8a060', 5);
    drawGuy(c, { x: 0, y: -60, s: 250, arms: { L: [-.3, -.95, 1], R: [.3, -.95, -1] }, face: { eyes: 'happy', mouth: 'grin' } });
    circle(c, 0, -150, 22); fillStroke(c, '#ffd23a', 5); line(c, -20, -190, 0, -165, 4, '#d8443a'); line(c, 20, -190, 0, -165, 4, '#d8443a');
    c.restore();
  });
  if (proud) slam(ctx, 'IK BEN GEWOON STERK', 540, 640, 58, t, wd(88), '#e8a020', .03);
  grade5(ctx, 'morning');
} });

// ===== 6. Warm living room, Dutch circle birthday: Tim shows off his PR; the circle yawns. Flashback: the cloud pushed him. His smile drops =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const fb0 = we(102) + .1, fb1 = wd(103) - .15, back = t > fb1;
  if (t > fb0 && t < fb1) {
    const scroll = (t - fb0) * 1000;
    ctx.save(); polder(ctx, t, scroll, ['#7fc0f0', '#dff0ff']);
    rider(ctx, 620, BY, BS, t, { eyes: 'happy', mouth: 'grin' }, { dir: 1, spd: 15 });
    windCloud(ctx, 220, 520, 1.0, 'grin', t, 1, 0);
    for (const dy of [-30, 40]) { line(ctx, 330, 560 + dy, 440, 610 + dy, 12); circle(ctx, 446, 612 + dy, 17); fillStroke(ctx, '#f4f8ff', 5); }
    ctx.restore();
    grade3(ctx, 'sepia', t); vhs(ctx, t, null, .8);
    label(ctx, 'die dag…', 540, 200, 64, 1, '#fff', '#7a4a2a');
    return;
  }
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[7] - B[6], 540, 1300, 2, 7);
  livingRoom(ctx, t);
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(140 + i * 135, 600); ctx.rotate(Math.sin(i) * .15); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(0, 70); ctx.closePath(); fillStroke(ctx, ['#ff7a59', '#ffd84a', '#7cc8f5', '#7cd67c'][i % 4], 5); ctx.restore(); }
  line(ctx, 60, 600, 1020, 600, 4);
  const guests = [[120, '#e24b4b', '#7a5230', 0, 'yawn'], [290, '#7a9a6a', '#c8c8d0', 1, 'phone'], [790, '#b48cff', '#c8903a', 1, 'doze'], [960, '#ff9a2a', '#3a2a22', 0, 'coffee']];
  guests.forEach(([x]) => chair(ctx, x));
  guests.forEach(([x, jc, hc, lh, mood]) => drawGuy(ctx, seated(x, 470, { longHair: !!lh, noZip: true, cols: { jacket: jc, jacketDk: '#444', hair: hc, hairDk: '#2a1a10' }, headTilt: mood === 'doze' ? .25 : 0,
    arms: mood === 'phone' ? { L: [-.05, -.5, -1], R: [.05, -.5, 1] } : mood === 'coffee' ? { L: [-.125, -.4], R: [.15, -.55, 1] } : mood === 'yawn' ? { L: [-.02, -.72, -1], R: [.125, -.4] } : { L: [-.12, -.4], R: [.12, -.4] },
    prop: (c, k, p) => { if (mood === 'phone' && k === 'R') P.phone(c, p); if (mood === 'coffee' && k === 'R') P.coffee(c, p); },
    face: mood === 'yawn' ? { eyes: 'closed', mouth: 'o', mouthS: 1.6 } : mood === 'phone' ? { eyes: 'half', mouth: 'flat', look: [0, 1] } : mood === 'doze' ? { eyes: 'closed', mouth: 'flat' } : { eyes: 'half', mouth: 'flat', look: [-1, 0], turn: -.4 } })));
  if (true) { const ph = (t * .8) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; text(ctx, 'z', 820 + ph * 40, 900 - ph * 80, 40 + ph * 20, '#ffffff', INK, 6); ctx.restore(); }
  const drop_ = back ? clamp((t - fb1) / .5) : 0;
  drawGuy(ctx, { x: 540, y: 1500, s: 600, arms: back ? { L: [-.125, -.375], R: [.2, -.5, 1] } : { L: [-.125, -.375], R: [.32, -.9, 1] }, prop: (c, k, p) => { if (k === 'R') P.phone(c, p); }, face: back ? { eyes: drop_ > .5 ? 'half' : 'normal', mouth: drop_ > .5 ? 'frown' : 'flat', look: [0, 0] } : { eyes: 'happy', mouth: Math.sin(t * 14) > 0 ? 'open' : 'grin', turn: .2 } });
  ctx.restore();
  if (!back) phoneBig(ctx, 790, 480, .85, clamp((t - wd(92)) / .25), t);
  if (!back) slam(ctx, 'SNELSTE RIT OOIT!', 420, 200, 62, t, wd(93) - .05, '#e8443a', -.05);
  else slam(ctx, 'GEWOON WIND MEE', 540, 200, 70, t, wd(104), '#3d7ad8', -.04);
  grade4(ctx, 'cozy', t);
} });
