// ---------- shot list: "Waarom heb je altijd tegenwind, heen én terug?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(8) - .1, wd(24) - .1, wd(41) - .1, wd(49) - .1, wd(77) - .1, wd(91) - .1, VO_DUR + .25];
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

// ===== 0. Hook: an angry wind cloud WHAMs Tim in the face; he flips around... WHAM from the other side. Zoom on the crumpled face =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const w1 = wd(2) + .05, flip = wd(5) - .1, w2 = wd(6) + .02, zoom = wd(7) - .05;
  const h1 = hitK(t, w1, .3), h2 = hitK(t, w2, .3), hk = Math.max(h1, h2);
  ctx.save(); const [sx, sy] = shake(t, 24 * hk, 3); ctx.translate(sx, sy);
  const zk = easeOut(clamp((t - zoom) / .2)), z = 1 + .9 * zk + .05 * hk;
  const dir = t < flip ? 1 : -1;
  ctx.translate(540, 700); ctx.scale(z, z); ctx.translate(-540 + (t > zoom ? (dir === 1 ? 0 : 0) : 0), -700 + 0);
  burstBg(ctx, t, '#ffb02e', '#ffd24a', 540, 760, .5);
  ctx.fillStyle = '#b5574a'; ctx.fillRect(-300, ROAD, W + 600, 900); line(ctx, -300, ROAD, W + 300, ROAD, 6);
  const crumple = t > w1;
  const head = rider(ctx, 540, ROAD + 50, .95, t, { eyes: crumple ? 'squint' : 'happy', mouth: crumple ? 'wavy' : 'smile', mouthS: 1.3, browAng: crumple ? .3 : 0 }, { dir, spd: 8, tilt: hk * -.25 * dir });
  // the cloud: right first, then jumps to the left
  const cx = t < flip ? 930 : 150, ck = t < flip ? 1 : clamp((t - flip) / .12);
  windCloud(ctx, t < flip ? 930 : 170, 420, .85 * ck, 'angry', t, t < flip ? -1 : 1, 1);
  if (h1 > 0) { burst(ctx, head.hx + 40, head.hy, 140 * h1 + 50, 12, '#ffffff', 4, .55); text(ctx, 'WHAM!', 760, 640, 110 * (.7 + .3 * h1), '#ffffff', INK, 12); }
  if (h2 > 0) { burst(ctx, head.hx - 40, head.hy, 140 * h2 + 50, 12, '#ffffff', 5, .55); text(ctx, 'WHAM!', 320, 640, 110 * (.7 + .3 * h2), '#ffffff', INK, 12); }
  if (t > flip - .05 && t < flip + .15) for (let i = 0; i < 5; i++) line(ctx, 300 + i * 120, 500 + i * 40, 420 + i * 120, 520 + i * 40, 10, 'rgba(255,255,255,.8)');
  ctx.restore();
  slam(ctx, 'HEEN ÉN TERUG?!', 540, 220, 82, t, wd(5) - .05, '#2a2530', -.04);
} });

// ===== 1. Grey morning: Tim battles a south-west headwind (cheeks flapping); a map with a wind rose shows the fat SW arrow =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[1]) * 160;
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1000, 3, 2);
  polder(ctx, t, scroll, ['#9aa4b2', '#cfd4dc']);
  grassTufts(ctx, t, -1);
  rider(ctx, 400, ROAD + 50, .95, t, { eyes: 'squint', mouth: Math.sin(t * 16) > 0 ? 'o' : 'wavy', mouthS: 1.3, browAng: .3 }, { dir: 1, spd: 5, tilt: .18 });
  windCloud(ctx, 900, 520, .8, 'angry', t, -1, 1);
  for (let i = 0; i < 6; i++) { const ph = (t * 2.5 + i / 6) % 1; line(ctx, lerp(900, 300, ph), 560 + i * 40, lerp(980, 380, ph), 560 + i * 40, 7, `rgba(255,255,255,${.7 * (1 - ph)})`); }
  ctx.restore();
  // map card with the wind rose
  const mk = clamp((t - wd(13) + .1) / .25);
  if (mk > 0) {
    ctx.save(); ctx.translate(560, 290); ctx.rotate(-.03); ctx.scale(backOut(mk) * .8, backOut(mk) * .8);
    rrect(ctx, -330, -230, 660, 460, 22); fillStroke(ctx, '#8fd0f0', 9);
    ctx.beginPath(); [[-90, -170], [40, -190], [120, -150], [150, -40], [120, 80], [40, 150], [-60, 160], [-110, 90], [-80, 0], [-150, -60]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#ffd9a0', 6);
    text(ctx, 'NL', 10, 0, 48, '#d8443a', INK, 0);
    // wind rose
    ctx.save(); ctx.translate(230, -120); circle(ctx, 0, 0, 62); fillStroke(ctx, '#ffffff', 5); for (const [l, a] of [['N', -Math.PI / 2], ['O', 0], ['Z', Math.PI / 2], ['W', Math.PI]]) text(ctx, l, Math.cos(a) * 42, Math.sin(a) * 42, 24, INK, INK, 0); ctx.restore();
    // fat arrow from the south-west
    const ak = clamp((t - wd(13)) / .5), ax = lerp(-330, -60, ak), ay = lerp(230, 40, ak);
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(-Math.PI / 4); rrect(ctx, -150, -28, 150, 56, 10); fillStroke(ctx, '#3d7ad8', 7); ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(70, 0); ctx.lineTo(0, 60); ctx.closePath(); fillStroke(ctx, '#3d7ad8', 7); ctx.restore();
    text(ctx, 'ZW', -250, 190, 40, '#3d7ad8', INK, 0);
    ctx.restore();
  }
  if (t > wd(22) - .1) slam(ctx, 'MEESTE WIND: ZUIDWEST', 540, 540, 52, t, wd(22) - .1, '#3d7ad8', .03);
  grade5(ctx, 'grey');
} });

// ===== 2. Late-afternoon sun: Tim rides back; the cloud is now behind him, friendly and pushing... he still sweats and sighs =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const scroll = -(t - B[2]) * 300;
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[3] - B[2], 540, 1000, 3, 3);
  polder(ctx, t, scroll, ['#ffb46a', '#ffe2b0']);
  sunDisc(ctx, 220, 360, 90, t, false);
  grassTufts(ctx, t, -1);
  const sigh = t > wd(35) - .1;
  const head = rider(ctx, 560, ROAD + 50, .95, t, { eyes: sigh ? 'half' : 'normal', mouth: sigh ? 'o' : 'flat', browAng: sigh ? -.2 : 0 }, { dir: -1, spd: 7, tilt: .05 });
  windCloud(ctx, 950, 600, .75, 'happy', t, -1, .8);
  // two little hands pushing his back
  for (const dy of [-20, 30]) { line(ctx, 840, 640 + dy, 760, 700 + dy, 10); circle(ctx, 755, 702 + dy, 14); fillStroke(ctx, '#f4f8ff', 5); }
  for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i * .5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; sweatDrop(ctx, head.hx - 60 + i * 120, head.hy - 80 + ph * 50, 16); ctx.restore(); }
  if (sigh) { const ph = clamp((t - wd(35) + .1) / 1); puff(ctx, head.hx - 150 - ph * 80, head.hy + 40, 30 + ph * 30, t, '#ffffff', 3, 1 - ph); }
  ctx.restore();
  if (t > wd(29) - .1 && t < wd(35) - .1) label(ctx, 'wind mee?', 760, 420, 56, clamp((t - wd(29) + .1) / .15), '#fff', '#2f8048');
  if (sigh) slam(ctx, 'WÉÉR TEGENWIND?!', 540, 260, 70, t, wd(38) - .05, '#d8443a', -.04);
  grade3(ctx, 'warm', t);
} });

// ===== 3. "Wacht." Tim stops next to a wind vane spinning like crazy; ZEUREN? or KLOPT HET? =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  const hk = hitK(t, wd(41), .35);
  ctx.save(); const [sx, sy] = shake(t, 14 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 540, 760, -.3);
  ctx.fillStyle = '#6fa24a'; ctx.fillRect(-300, ROAD + 60, W + 600, 900); line(ctx, -300, ROAD + 60, W + 300, ROAD + 60, 6);
  windVane(ctx, 880, ROAD + 60, 1.6, t * 14 + Math.sin(t * 5) * 2);
  ctx.save(); ctx.translate(0, ROAD + 60 - 1500); bike(ctx, 250, 1500, .8, 0, 0); ctx.restore();
  drawGuy(ctx, { x: 470, y: ROAD + 60, s: 680, arms: { L: [-.125, -.375], R: [.15, -.5, -1] }, face: { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } });
  questionMark(ctx, 470, 380, 1.1, clamp((t - wd(42)) / .25), t);
  ctx.restore();
  slam(ctx, 'WACHT.', 540, 220, 96, t, wd(41), '#2a2530', -.04);
  slam(ctx, 'ZEUREN?', 210, 560, 60, t, wd(45) - .05, '#8a8f99', -.08);
  slam(ctx, 'KLOPT HET?', 840, 900, 60, t, wd(47) - .05, '#2f8048', .08);
} });

// ===== 4. Blue evening: the round trip as a track. Headwind half (red, long, a snail), tailwind half (green, zips by). Stopwatch to +20% =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const r0 = wd(53) - .1, r1 = wd(59) - .1, g1 = wd(62) + .2, sw = wd(63) - .1;
  burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
  // the track: top straight = headwind (red), bottom straight = tailwind (green)
  const L = 180, R = 900, T = 430, Bm = 830, rr = 200;
  ctx.save(); ctx.lineCap = 'round';
  const red = () => { ctx.beginPath(); ctx.moveTo(R, Bm - rr); ctx.arcTo(R, T, R - rr, T, rr); ctx.lineTo(L + rr, T); ctx.arcTo(L, T, L, T + rr, rr); ctx.lineTo(L, Bm - rr); };
  const green = () => { ctx.beginPath(); ctx.moveTo(L, Bm - rr); ctx.arcTo(L, Bm, L + rr, Bm, rr); ctx.lineTo(R - rr, Bm); ctx.arcTo(R, Bm, R, Bm - rr, rr); };
  red(); ctx.lineWidth = 64; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 50; ctx.strokeStyle = '#e8443a'; ctx.stroke();
  green(); ctx.lineWidth = 64; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 50; ctx.strokeStyle = '#4cc36b'; ctx.stroke();
  ctx.restore();
  label(ctx, 'TEGENWIND', 540, T - 90, 52, clamp((t - B[4] - .1) / .2), '#fff', '#e8443a'); label(ctx, 'WIND MEE', 540, Bm + 90, 52, clamp((t - B[4] - .2) / .2), '#fff', '#2f8048');
  // the rider dot: slow along the red half, a flash along the green half
  const path = (u) => { // u 0..1 over the whole loop, starting bottom-right going up (red), then bottom (green)
    if (u < .5) { const v = u / .5; if (v < .25) return [R, lerp(Bm - rr, T + 20, v / .25)]; if (v < .75) return [lerp(R - 20, L + 20, (v - .25) / .5), T]; return [L, lerp(T + 20, Bm - rr, (v - .75) / .25)]; }
    const v = (u - .5) / .5; if (v < .25) return [L, lerp(Bm - rr, Bm - 20, v / .25)]; if (v < .75) return [lerp(L + 20, R - 20, (v - .25) / .5), Bm]; return [R, lerp(Bm - 20, Bm - rr, (v - .75) / .25)]; };
  let u = 0; if (t > r0) u = t < r1 ? .5 * (t - r0) / (r1 - r0) : .5 + .5 * clamp((t - r1) / (g1 - r1));
  const [px, py] = path(Math.min(u, .999));
  if (t > r0 && t < r1) { snail(ctx, px + 10, py - 50, 1.5, t); }
  circle(ctx, px, py, 26); fillStroke(ctx, '#ffffff', 7);
  if (t > r1 && t < g1) for (let i = 1; i < 5; i++) { const [qx, qy] = path(Math.max(.5, u - i * .03)); circle(ctx, qx, qy, 26 - i * 4); ctx.fillStyle = `rgba(255,255,255,${.5 - i * .1})`; ctx.fill(); }
  // stopwatch -> +20%
  const sk = clamp((t - sw) / .25);
  if (sk > 0) { const pc = Math.round(20 * easeOut(clamp((t - wd(65)) / (wd(74) - wd(65))))); ctx.save(); ctx.translate(540, 630); ctx.scale(backOut(sk), backOut(sk)); stopwatch(ctx, 0, -40, 1.0, (t - sw) * 5); ctx.restore(); slam(ctx, '+' + pc + '%', 540, 1120, 110, t, sw, pc >= 20 ? '#e8443a' : '#2a2530', -.03); }
  if (t > wd(49) - .1 && t < r0 + .4) slam(ctx, 'KLOPT HALF', 540, 630, 70, t, wd(51) - .1, '#e8a020', -.04);
} });

// ===== 5. Tailwind: grass and a little flag stand still, as if there were no wind... Tim proudly shows his calves =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[5]) * 420, proud = t > wd(84) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 1000, 3, 6);
  polder(ctx, t, scroll, ['#7fc0f0', '#dff0ff']);
  grassTufts(ctx, t, 0);
  // a limp little flag on a pole
  const fx = ((900 - scroll * .9) % 1400 + 1400) % 1400 - 150; line(ctx, fx, ROAD - 10, fx, ROAD - 260, 8, '#8a8f99'); ctx.beginPath(); ctx.moveTo(fx, ROAD - 255); ctx.lineTo(fx + 20, ROAD - 250); ctx.lineTo(fx + 14, ROAD - 170); ctx.lineTo(fx, ROAD - 180); ctx.closePath(); fillStroke(ctx, '#ff7a1a', 5);
  windCloud(ctx, 140, 560, .7, 'happy', t, 1, .5);
  const head = rider(ctx, 560, ROAD + 50, .95, t, { eyes: proud ? 'happy' : 'normal', mouth: proud ? 'grin' : 'smile', look: proud ? [0, 0] : [1, 0], turn: proud ? .2 : .7 }, { dir: 1, spd: 10 });
  ctx.restore();
  if (t > wd(78) && !proud) label(ctx, 'geen wind?', 540, 300, 60, clamp((t - wd(78)) / .15), '#fff', '#3d7ad8');
  // calf close-up bubble
  if (proud) {
    const k = clamp((t - wd(84) + .1) / .25), flex = 1 + .12 * Math.abs(Math.sin(t * 6));
    ctx.save(); ctx.translate(800, 420); ctx.scale(backOut(k), backOut(k)); circle(ctx, 0, 0, 200); fillStroke(ctx, '#bfe2ff', 9); ctx.save(); circle(ctx, 0, 0, 192); ctx.clip();
    // a leg seen from the side: knee at the top, a bulging calf at the back, shoe at the bottom
    ctx.beginPath(); ctx.moveTo(20, -230); ctx.lineTo(25, -40); ctx.lineTo(30, 110); ctx.lineTo(-20, 110); ctx.bezierCurveTo(-40 - 70 * flex, 40, -40 - 70 * flex, -90, -45, -150); ctx.lineTo(-40, -230); ctx.closePath(); fillStroke(ctx, '#ffffff', 8);
    ctx.beginPath(); ctx.moveTo(-30, -110); ctx.quadraticCurveTo(-60 - 40 * flex, -20, -25, 60); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-40, 110); ctx.lineTo(40, 110); ctx.lineTo(110, 160); ctx.lineTo(110, 190); ctx.lineTo(-40, 190); ctx.closePath(); fillStroke(ctx, '#3d4660', 7); line(ctx, -40, 180, 110, 180, 6, '#ffffff');
    ctx.restore(); ctx.restore();
    for (let i = 0; i < 4; i++) sparkle(ctx, 800 + Math.cos(t * 3 + i * 1.6) * 230, 420 + Math.sin(t * 3 + i * 1.6) * 230, 24, .9);
    slam(ctx, 'STERKE BENEN!', 540, 260, 66, t, wd(86) - .05, '#e8a020', -.04);
  }
  grade5(ctx, 'morning');
} });

// ===== 6. Warm living room, Dutch birthday: Tim shows his PR on his phone, family bored. Flashback: the cloud pushed him. His smile drops =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const fb0 = wd(103) - .1, fb1 = wd(104) + .05, back = t > fb1;
  if (t > fb0 && t < fb1) { // flashback
    const scroll = (t - fb0) * 900;
    ctx.save(); polder(ctx, t, scroll, ['#7fc0f0', '#dff0ff']);
    rider(ctx, 600, ROAD + 50, .95, t, { eyes: 'happy', mouth: 'grin' }, { dir: 1, spd: 14 });
    windCloud(ctx, 230, 620, .85, 'grin', t, 1, 1);
    for (const dy of [-20, 30]) { line(ctx, 330, 640 + dy, 420, 690 + dy, 10); circle(ctx, 424, 692 + dy, 14); fillStroke(ctx, '#f4f8ff', 5); }
    ctx.restore();
    grade3(ctx, 'sepia', t); vhs(ctx, t, null, .8);
    label(ctx, 'die dag…', 540, 230, 64, 1, '#fff', '#7a4a2a');
    return;
  }
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[7] - B[6], 540, 1300, 2, 7);
  livingRoom(ctx, t);
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(140 + i * 135, 640); ctx.rotate(Math.sin(i) * .15); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(0, 70); ctx.closePath(); fillStroke(ctx, ['#ff7a59', '#ffd84a', '#7cc8f5', '#7cd67c'][i % 4], 5); ctx.restore(); }
  line(ctx, 60, 640, 1020, 640, 4);
  const fam = [[110, '#e24b4b', '#7a5230', 0], [290, '#7a9a6a', '#c8c8d0', 1], [790, '#b48cff', '#c8903a', 1], [970, '#ff9a2a', '#3a2a22', 0]];
  fam.forEach(([x, jc, hc, lh]) => drawGuy(ctx, { x, y: 1500, s: 470, longHair: !!lh, noZip: true, cols: { jacket: jc, jacketDk: '#444', hair: hc, hairDk: '#2a1a10' }, arms: { L: [-.125, -.375], R: [.2, -.5, 1] }, prop: (c, k, p) => { if (k === 'R') P.coffee(c, p); }, face: { eyes: 'half', mouth: 'flat', turn: x < 540 ? .4 : -.4, look: [x < 540 ? 1 : -1, 0] } }));
  const drop_ = back ? clamp((t - fb1) / .5) : 0;
  drawGuy(ctx, { x: 540, y: 1500, s: 560, arms: { L: [-.125, -.375], R: [.3, -.85, 1] }, face: back ? { eyes: drop_ > .5 ? 'half' : 'normal', mouth: drop_ > .5 ? 'frown' : 'flat', look: [0, 0] } : { eyes: 'happy', mouth: Math.sin(t * 14) > 0 ? 'open' : 'grin', turn: .2 } });
  icon(ctx, 'cake', 540, 1440, 1.4);
  ctx.restore();
  phoneBig(ctx, 800, 520, .9, clamp((t - wd(92)) / .25), t);
  if (!back) slam(ctx, 'SNELSTE RIT OOIT!', 460, 220, 62, t, wd(93) - .05, '#e8443a', -.05);
  else slam(ctx, 'GEWOON WIND MEE', 540, 220, 66, t, fb1, '#3d7ad8', -.04);
  grade4(ctx, 'cozy', t);
} });
