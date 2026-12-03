// ---------- shot list: "Waarom heb je altijd tegenwind, heen én terug?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(8) - .1, wd(20) - .1, wd(31) - .1, wd(40) - .1, wd(65) - .1, wd(94) - .1, VO_DUR + .35];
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
function seated(x, s, extra) { const oy = 1500 + .08 * s; return Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.06, (1500 - oy) / s, 1], R: [.06, (1500 - oy) / s, -1] } }, extra); }
function chair(ctx, x, col = '#b86a3a') { rrect(ctx, x - 70, SEATY - 10, 140, 26, 6); fillStroke(ctx, col, 6); rrect(ctx, x - 64, SEATY - 170, 128, 150, 12); fillStroke(ctx, col, 6); line(ctx, x - 55, SEATY + 16, x - 60, 1500, 8, '#6a4428'); line(ctx, x + 55, SEATY + 16, x + 60, 1500, 8, '#6a4428'); }

// ---------- gapen ----------
const SAN = SANNE;
const yawnK = (t, t0, dur = 1.0) => { const u = (t - t0) / dur; return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * Math.min(1, u * 1.3)) ** .7; };
const yawnFace = (k, extra = {}) => k > .05 ? Object.assign({ eyes: 'closed', mouth: 'o', mouthS: 1 + 2.6 * k }, extra) : Object.assign({ eyes: 'normal', mouth: 'smile' }, extra);
// the "yawn wave": rings travelling from a to b; returns progress
function yawnWave(ctx, ax, ay, bx, by, k, col = '#ffffff') { if (k <= 0 || k >= 1.2) return; const u = clamp(k), x = lerp(ax, bx, u), y = lerp(ay, by, u) - Math.sin(u * Math.PI) * 50, ang = Math.atan2(by - ay, bx - ax); ctx.save(); ctx.translate(x, y); ctx.rotate(ang); for (let i = 0; i < 3; i++) { const r = 30 + i * 26; ctx.globalAlpha = (1 - i * .25) * (k < 1 ? 1 : 1 - (k - 1) * 5); ctx.beginPath(); ctx.arc(-i * 26, 0, r, -.75, .75); ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke(); } ctx.restore(); }
function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; text(ctx, 'z', x + ph * 50 + i * 10, y - ph * 120, 40 + ph * 30, '#ffffff', INK, 7); ctx.restore(); } }
function brainIcon(ctx, x, y, s, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow > 0) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 140); g.addColorStop(0, `rgba(255,230,120,${.8 * glow})`); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g; ctx.fillRect(-150, -150, 300, 300); } ctx.beginPath(); for (const [cx, cy, r] of [[-35, -10, 38], [0, -28, 40], [35, -10, 38], [-22, 22, 34], [22, 22, 34]]) { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU); } ctx.fillStyle = glow > .5 ? '#ffb3d0' : '#f0c8d8'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.fill(); line(ctx, 0, -60, 0, 50, 5, 'rgba(0,0,0,.3)'); ctx.beginPath(); ctx.arc(-30, -8, 16, 0, 3); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.stroke(); ctx.beginPath(); ctx.arc(30, 8, 16, 3, 6); ctx.stroke(); ctx.restore(); }
function trainInterior(ctx, t, scroll) {
  ctx.fillStyle = '#d8dde4'; ctx.fillRect(-300, -300, W + 600, 2400);
  for (let i = 0; i < 2; i++) { const x = 120 + i * 480; rrect(ctx, x, 380, 360, 300, 30); fillStroke(ctx, '#9aa6b8', 8); ctx.save(); rrect(ctx, x, 380, 360, 300, 30); ctx.clip(); const o = (scroll % 500 + 500) % 500; for (let k = -1; k < 3; k++) { const px = x + k * 250 - o * .5; line(ctx, px, 560, px, 680, 10, '#6a7a6a'); circle(ctx, px, 530, 40); ctx.fillStyle = '#7a8a7a'; ctx.fill(); } ctx.fillStyle = '#a8b0a0'; ctx.fillRect(x, 640, 360, 60); ctx.restore(); }
  ctx.fillStyle = '#4a5a8a'; ctx.fillRect(-300, 1060, W + 600, 30); ctx.fillStyle = '#8a8f99'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
  line(ctx, -300, 300, W + 300, 300, 10, '#b8c0cc'); for (let i = 0; i < 6; i++) { line(ctx, 80 + i * 190, 300, 80 + i * 190, 360, 5, '#8a8f99'); circle(ctx, 80 + i * 190, 372, 14); ctx.lineWidth = 5; ctx.strokeStyle = '#8a8f99'; ctx.stroke(); }
}
function trainSeat(ctx, x) { rrect(ctx, x - 90, SEATY - 10, 180, 40, 10); fillStroke(ctx, '#3d5aa8', 6); rrect(ctx, x - 80, SEATY - 260, 160, 260, 18); fillStroke(ctx, '#3d5aa8', 6); line(ctx, x - 60, SEATY + 30, x - 60, 1500, 10, '#5a5f6a'); line(ctx, x + 60, SEATY + 30, x + 60, 1500, 10, '#5a5f6a'); }
function newspaper(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -150, -110, 300, 220, 6); fillStroke(ctx, '#f2efe6', 6); text(ctx, 'KRANT', 0, -70, 34, INK, INK, 0); for (let i = 0; i < 5; i++) line(ctx, -120, -30 + i * 26, i % 2 ? 40 : 120, -30 + i * 26, 5, 'rgba(0,0,0,.25)'); for (const sd of [-1, 1]) { circle(ctx, sd * 45, -15, 22); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, sd * 45 + Math.sin(t * 3) * 8, -15, 10); ctx.fillStyle = INK; ctx.fill(); } ctx.restore(); }
function tally(ctx, x, y, n, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -90, -110, 180, 220, 8); fillStroke(ctx, '#fffaf0', 6); for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), j = i % 5, gx = -60 + (g % 2) * 75, gy = -60 + Math.floor(g / 2) * 70; if (j < 4) line(ctx, gx + j * 12, gy, gx + j * 12, gy + 45, 5); else line(ctx, gx - 6, gy + 40, gx + 44, gy + 5, 5, '#d8443a'); } ctx.restore(); }
function pacifier(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 26, 16); fillStroke(ctx, '#7cc8f5', 5); circle(ctx, 0, 0, 9); fillStroke(ctx, '#ffffff', 4); ctx.beginPath(); ctx.arc(0, 18, 14, 0, Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = '#7cc8f5'; ctx.stroke(); ctx.restore(); }

// ===== 0. Hook: extreme close-up of Sanne's giant yawn... hard cut: split screen, Tim yawns the exact mirrored yawn. BOING. BESMETTELIJK?! =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const split = wd(4) - .1, ks = yawnK(t, -.25, 1.6), kt = yawnK(t, split, 1.2), hk = hitK(t, split, .3);
  ctx.save(); const [sx, sy] = shake(t, 16 * hk, 3); ctx.translate(sx, sy);
  if (t < split) {
    burstBg(ctx, t, '#ff7aa8', '#ffa8c8', 540, 760, .3);
    drawGuy(ctx, Object.assign({ x: 540, y: 760 + .835 * 1700, s: 1700, shadow: false, headTilt: -.08 * ks, face: yawnFace(ks) }, SAN));
    for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; line(ctx, 160 - ph * 40, 600 + i * 90, 260 - ph * 40, 600 + i * 90, 8, `rgba(255,255,255,${1 - ph})`); line(ctx, 920 + ph * 40, 600 + i * 90, 820 + ph * 40, 600 + i * 90, 8, `rgba(255,255,255,${1 - ph})`); }
  } else {
    const D = 760;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, D); ctx.clip(); burstBg(ctx, t, '#ff7aa8', '#ffa8c8', 540, 380, .3); drawGuy(ctx, Object.assign({ x: 540, y: 420 + .835 * 1150, s: 1150, shadow: false, face: yawnFace(Math.max(.6, ks)) }, SAN)); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, D, W, H - D); ctx.clip(); burstBg(ctx, t, '#3d7ad8', '#5a90e8', 540, 1150, -.3); ctx.translate(W, 0); ctx.scale(-1, 1); drawGuy(ctx, { x: 540, y: 1140 + .835 * 1150, s: 1150, shadow: false, face: yawnFace(kt) }); ctx.restore();
    line(ctx, 0, D, W, D, 18, INK); line(ctx, 0, D, W, D, 10, '#ffffff');
  }
  ctx.restore();
  slam(ctx, 'BESMETTELIJK?!', 540, t < split ? 220 : 760, 86, t, wd(5) - .05, '#2a2530', -.04);
} });

// ===== 1. Sunday evening on the sofa: Sanne yawns, a yawn-wave travels to Tim, he yawns within a second =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const ys = wd(13) - .15, wv = wd(14), yt = wd(17) - .1;
  const ks = yawnK(t, ys, 1.3), kt = yawnK(t, yt, 1.1);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.45, 1.55, B[2] - B[1], 480, 1180, 2, 2);
  livingRoom(ctx, t);
  // TV glow on the right
  rrect(ctx, 880, 880, 220, 160, 10); fillStroke(ctx, '#2a2530', 7); ctx.fillStyle = `rgba(150,200,255,${.6 + .2 * Math.sin(t * 7)})`; ctx.fillRect(895, 895, 190, 130);
  sofa(ctx, 470, 1500, .9);
  drawGuy(ctx, seated(330, 560, Object.assign({ arms: { L: [-.125, -.4], R: [.125, -.4] }, face: yawnFace(ks, { turn: .3 }) }, SAN)));
  drawGuy(ctx, seated(620, 560, { arms: { L: [-.125, -.4], R: [.125, -.4] }, face: yawnFace(kt, { turn: -.2, look: t > wv && t < yt ? [-1, 0] : [1, 0] }) }));
  yawnWave(ctx, 380, 1150, 590, 1150, clamp((t - wv) / (yt - wv)));
  ctx.restore();
  label(ctx, 'zondagavond', 540, 220, 64, clamp((t - B[1]) / .15), '#fff', '#e8a020');
  if (t > wd(14)) { ctx.save(); ctx.translate(820, 420); const k = clamp((t - wd(14)) / .2); ctx.scale(backOut(k), backOut(k)); stopwatch(ctx, 0, 0, .8, (t - wd(14)) * 6); ctx.restore(); }
  if (t > yt) slam(ctx, '< 1 SECONDE', 540, 380, 60, t, yt, '#d8443a', .04);
  grade4(ctx, 'cozy', t);
} });

// ===== 2. Monday on the train (grey): a stranger opposite yawns a giant yawn; the wave bounces off a shield round Tim. Tim keeps scrolling. NIKS. =====
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  const ys = wd(24) - .1, wv = ys + .35, hit = wv + .5, ks = yawnK(t, ys, 1.4), bounce = hitK(t, hit, .4);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.3, 1.38, B[3] - B[2], 540, 1180, 2, 3);
  trainInterior(ctx, t, (t - B[2]) * 900);
  trainSeat(ctx, 260); trainSeat(ctx, 820);
  drawGuy(ctx, seated(260, 560, { noZip: true, hair: 'grey', mustache: true, cols: { jacket: '#5a5f6a', jacketDk: '#44484f', hair: '#c8c8d0', hairDk: '#9a9aa6' }, face: yawnFace(ks, { turn: .4 }) }));
  drawGuy(ctx, seated(820, 560, { arms: { L: [-.06, -.55, -1], R: [.06, -.55, 1] }, prop: (c, k, p) => { if (k === 'R') P.phone(c, p); }, face: { eyes: 'half', mouth: 'flat', look: [0, 1], turn: -.2 } }));
  // the shield bubble and the wave that bounces off it
  const sk = clamp((t - wv) / .3);
  if (sk > 0) { ctx.save(); ctx.globalAlpha = .35 * sk + .4 * bounce; ellipse(ctx, 820, 1050, 260, 330); ctx.fillStyle = '#bfe6ff'; ctx.fill(); ctx.restore(); ctx.save(); ctx.globalAlpha = sk; ellipse(ctx, 820, 1050, 260, 330); ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
  if (t < hit) yawnWave(ctx, 320, 1150, 560, 1150, clamp((t - wv) / (hit - wv)));
  else { const u = clamp((t - hit) / .6); yawnWave(ctx, 560, 1150, 300, 1030, u * .9); }
  if (bounce > 0) { burst(ctx, 560, 1150, 90 * bounce + 30, 10, '#ffffff', 4, .5); text(ctx, 'PING!', 560, 990, 70 * (.7 + .3 * bounce), '#ffffff', INK, 9); }
  ctx.restore();
  label(ctx, 'maandag', 540, 220, 64, clamp((t - B[2]) / .15), '#fff', '#3d4660');
  slam(ctx, 'NIKS.', 540, 380, 80, t, wd(28) - .05, '#2a2530', -.04);
  grade5(ctx, 'grey');
} });

// ===== 3. "Wacht." Tim looks into the camera, finger on chin, question mark =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  const hk = hitK(t, wd(31), .35);
  ctx.save(); const [sx, sy] = shake(t, 14 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 540, 760, -.3);
  drawGuy(ctx, { x: 540, y: 820 + .835 * 900, s: 900, shadow: false, arms: { L: [-.125, -.375], R: [.06, -.72, 1] }, face: { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } });
  questionMark(ctx, 820, 420, 1.1, clamp((t - wd(32)) / .25), t);
  // tiny reminder cards: Sanne (yawn) vs stranger (no yawn)
  const ck = clamp((t - wd(35)) / .2), ck2 = clamp((t - wd(38)) / .2);
  if (ck > 0) { ctx.save(); ctx.translate(230, 560); ctx.scale(backOut(ck), backOut(ck)); circle(ctx, 0, 0, 110); fillStroke(ctx, '#ffffff', 8); ctx.save(); circle(ctx, 0, 0, 104); ctx.clip(); drawGuy(ctx, Object.assign({ x: 0, y: 330, s: 400, shadow: false, face: yawnFace(.8) }, SAN)); ctx.restore(); text(ctx, '✓', 80, 80, 60, '#2f8048', INK, 0); ctx.restore(); }
  if (ck2 > 0) { ctx.save(); ctx.translate(850, 760); ctx.scale(backOut(ck2), backOut(ck2)); circle(ctx, 0, 0, 110); fillStroke(ctx, '#ffffff', 8); ctx.save(); circle(ctx, 0, 0, 104); ctx.clip(); drawGuy(ctx, { x: 0, y: 330, s: 400, shadow: false, noZip: true, hair: 'grey', mustache: true, cols: { jacket: '#5a5f6a', jacketDk: '#44484f', hair: '#c8c8d0', hairDk: '#9a9aa6' }, face: yawnFace(.8) }); ctx.restore(); text(ctx, '✗', 80, 80, 60, '#d8443a', INK, 0); ctx.restore(); }
  ctx.restore();
  slam(ctx, 'WACHT.', 540, 200, 96, t, wd(31), '#2a2530', -.04);
} });

// ===== 4. The study: a pin in Italy; spies behind a newspaper (eye holes) and under a dinner table tally yawns... then a staircase: family > friends > acquaintances > strangers =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const spy = wd(43) - .1, stairs = wd(50) - .1;
  burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
  if (t < spy) {
    const k = clamp((t - B[4]) / .25);
    ctx.save(); ctx.translate(540, 760); ctx.scale(backOut(k) * 1.4, backOut(k) * 1.4);
    rrect(ctx, -300, -340, 600, 680, 20); fillStroke(ctx, '#8fd0f0', 8);
    ctx.beginPath(); [[-150, -300], [40, -310], [70, -240], [40, -190], [110, -100], [190, -10], [250, 70], [290, 110], [260, 150], [220, 120], [200, 170], [230, 230], [190, 280], [150, 220], [110, 130], [40, 40], [-30, -40], [-110, -130], [-170, -200]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 6); ellipse(ctx, 130, 315, 55, 28, -.1); fillStroke(ctx, '#f2dca0', 6); ellipse(ctx, -150, 60, 30, 55); fillStroke(ctx, '#f2dca0', 6);
    pin(ctx, -40, -160, 1.0, clamp((t - B[4] - .3) / .3)); text(ctx, 'Pisa', -40, -80, 36, INK, INK, 0);
    ctx.restore();
    slam(ctx, 'ITALIË', 540, 220, 80, t, wd(41) - .05, '#2f8048', -.04);
    return;
  }
  if (t < stairs) {
    // left: spy behind a newspaper on the train; right: spy under the dinner table
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2 - 5, 1240); ctx.clip(); ctx.translate(0, UP); trainInterior(ctx, t, (t - spy) * 600); trainSeat(ctx, 270);
    drawGuy(ctx, seated(270, 520, { noZip: true, cols: { jacket: '#c8a878', jacketDk: '#a88858', hair: '#3a2a1a', hairDk: '#1a1008' }, arms: { L: [-.1, -.62, 1], R: [.1, -.62, -1] }, face: { eyes: 'normal', mouth: 'flat' } }));
    newspaper(ctx, 270, 920, 1.0, t); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2 + 5, 0, W / 2, 1240); ctx.clip(); ctx.translate(0, UP); livingRoom(ctx, t);
    rrect(ctx, 560, 1150, 480, 36, 6); fillStroke(ctx, '#a8784a', 7); line(ctx, 600, 1186, 600, 1500, 14); line(ctx, 1000, 1186, 1000, 1500, 14);
    drawGuy(ctx, { x: 800, y: 1500, s: 300, noZip: true, cols: { jacket: '#c8a878', jacketDk: '#a88858', hair: '#3a2a1a', hairDk: '#1a1008' }, glasses: true, face: { eyes: 'normal', mouth: 'flat', look: [-1, -.5] } });
    tally(ctx, 690, 1330, Math.floor((t - spy) * 5), .55);
    ctx.restore();
    line(ctx, W / 2, 0, W / 2, 1240, 14, INK);
    label(ctx, 'een jaar lang', 540, 220, 64, clamp((t - wd(44)) / .15), '#fff', '#3d7ad8');
    return;
  }
  // the staircase of yawns
  const steps = [['FAMILIE', wd(56), 1.0, '#e24b4b'], ['VRIENDEN', wd(58), .72, '#ff9a2a'], ['KENNISSEN', wd(60), .48, '#ffd23a'], ['VREEMDEN', wd(62), .25, '#9aa6b8']];
  steps.forEach(([name, t0, sz, col], i) => {
    const k = clamp((t - t0 + .05) / .25); if (k <= 0) return;
    const x = 120 + i * 230, y = 420 + i * 200;
    ctx.save(); ctx.translate(0, (1 - easeOut(k)) * 400); ctx.globalAlpha = Math.min(1, k * 2);
    rrect(ctx, x - 20, y + 120, 260, 1300 - y, 10); fillStroke(ctx, col, 7);
    text(ctx, name, x + 110, y + 170, 36, '#fff', INK, 7);
    ctx.save(); ctx.translate(x + 110, y + 10); ctx.scale(sz * 1.25, sz * 1.25); circle(ctx, 0, 0, 90); fillStroke(ctx, '#ffffff', 8); circle(ctx, -32, -20, 8); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 32, -20, 8); ctx.fill(); ellipse(ctx, 0, 30, 30, 40); fillStroke(ctx, '#3a1a20', 6); ctx.restore();
    ctx.restore();
  });
  slam(ctx, 'MEEGAPEN', 540, 200, 80, t, wd(51) - .05, '#2a2530', -.04);
} });

// ===== 5. Why: a glowing line between Tim and Sanne, their brains light up together (empathie). Toddler with a dummy doesn't yawn along... cake with "4": now he does =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const kid = wd(78) - .1;
  burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
  if (t < kid) {
    const gk = clamp((t - wd(68)) / .4);
    ctx.save(); ctx.translate(0, UP);
    drawGuy(ctx, Object.assign({ x: 300, y: 1500, s: 640, face: { eyes: 'happy', mouth: 'smile', turn: .4 } }, SAN));
    drawGuy(ctx, { x: 780, y: 1500, s: 640, face: { eyes: 'happy', mouth: 'smile', turn: -.4 } });
    ctx.restore();
    if (gk > 0) { ctx.save(); ctx.globalAlpha = gk; ctx.beginPath(); ctx.moveTo(380, 640); ctx.quadraticCurveTo(540, 520 + Math.sin(t * 6) * 20, 700, 640); ctx.lineWidth = 16; ctx.strokeStyle = '#ffe066'; ctx.shadowColor = '#ffe066'; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore(); }
    brainIcon(ctx, 300, 300, 1.0, gk * (.7 + .3 * Math.sin(t * 8))); brainIcon(ctx, 780, 300, 1.0, gk * (.7 + .3 * Math.sin(t * 8)));
    slam(ctx, 'EMPATHIE', 540, 140, 84, t, wd(68) - .05, '#e8a020', -.04);
    if (t > wd(71)) label(ctx, 'je brein voelt mee', 540, 1140, 54, clamp((t - wd(71)) / .15), '#fff', '#3d7ad8');
    return;
  }
  // mum yawns, the toddler with a dummy doesn't... cake with a 4: now he does
  const four = wd(88) - .1, mk = yawnK(t, kid + .1, 1.6), ck = clamp((t - four) / .25), kk = t > four + .4 ? yawnK(t, four + .4, 1.4) : 0;
  ctx.save(); ctx.translate(0, UP);
  drawGuy(ctx, Object.assign({ x: 330, y: 1500, s: 680, face: yawnFace(mk, { turn: .4 }) }, MAM));
  drawGuy(ctx, { x: 740, y: 1500, s: 380, noZip: true, cols: { jacket: '#7cd67c', jacketDk: '#5ab85a', hair: '#e8c060', hairDk: '#b8903a' }, face: kk > 0 ? yawnFace(kk) : { eyes: 'wide', mouth: 'flat', look: [-1, -.3] } });
  if (!kk) pacifier(ctx, 740 + 6, 1500 - .835 * 380 + .075 * 380, 1.1);
  if (ck > 0) { ctx.save(); ctx.translate(900, 1500); ctx.scale(backOut(ck), backOut(ck)); rrect(ctx, -110, -110, 220, 110, 14); fillStroke(ctx, '#ffb3c7', 7); rrect(ctx, -110, -130, 220, 30, 12); fillStroke(ctx, '#ffffff', 6); rrect(ctx, -18, -250, 36, 120, 8); fillStroke(ctx, '#7cc8f5', 6); text(ctx, '4', 0, -190, 60, '#ffffff', INK, 8); ellipse(ctx, 0, -275, 12, 22); ctx.fillStyle = '#ffcf3a'; ctx.fill(); ctx.restore(); }
  ctx.restore();
  label(ctx, 'peuter', 740, 1180, 50, clamp((t - kid) / .15) * (ck > 0 ? 0 : 1), '#fff', '#3d4660');
  if (ck > 0) slam(ctx, 'VANAF ± 4 JAAR', 540, 200, 72, t, four, '#e8a020', -.04);
  if (t > wd(91)) label(ctx, 'emoties lezen', 540, 340, 54, clamp((t - wd(91)) / .15), '#fff', '#3d7ad8');
} });

// ===== 6. Tim looks into the camera, yawns slowly and hugely... then points at you with a grin. GAAP JIJ NU? =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const yt = wd(97) - .2, k = yawnK(t, yt, 1.9), point = t > wd(104) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[7] - B[6], 540, 900, 2, 7);
  burstBg(ctx, t, '#ffb02e', '#ffcf4a', 540, 760, .2);
  drawGuy(ctx, { x: 540, y: 820 + .835 * 1000, s: 1000, shadow: false, headTilt: -.08 * k, arms: point ? { L: [-.125, -.375], R: [.1, -.62, 1] } : k > .3 ? { L: [-.3, -.95, 1], R: [.3, -.95, -1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: point ? { eyes: 'happy', mouth: 'grin', look: [0, 0] } : yawnFace(k, { look: [0, 0] }) });
  if (point) { // "I want YOU": arm forward, fist with curled fingers, index finger pointing straight at the viewer
    const fk = easeOut(clamp((t - wd(104) + .1) / .2)), hx = 760, hy = 1000, sc = 1.05 + .45 * fk;
    ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(625, 1010); ctx.quadraticCurveTo(720, 930, hx + 30, hy - 10); ctx.lineWidth = 78; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 62; ctx.strokeStyle = '#2f4f86'; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(hx, hy); ctx.scale(sc, sc);
    // fist seen from the side, index finger pointing forward-down at the viewer
    ellipse(ctx, 0, 0, 58, 50); fillStroke(ctx, '#ffffff', 7);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-20 + i * 22, 30, 12, Math.PI * .1, Math.PI * .9); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-25, 10); ctx.lineTo(-95, 95); ctx.lineWidth = 50; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 36; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(-95, 95); ctx.rotate(-.9); ellipse(ctx, -4, 0, 10, 13); fillStroke(ctx, '#ffd6dc', 4); ctx.restore();
    ctx.save(); ctx.translate(-10, -42); ctx.rotate(-.6); ellipse(ctx, 0, 0, 16, 30); fillStroke(ctx, '#ffffff', 6); ctx.restore();
    for (let i = 0; i < 3; i++) { const a = Math.PI * .72 + (i - 1) * .4; line(ctx, -95 + Math.cos(a) * 50, 95 + Math.sin(a) * 50, -95 + Math.cos(a) * 85, 95 + Math.sin(a) * 85, 7, `rgba(255,255,255,${fk})`); }
    ctx.restore(); }
  ctx.restore();
  if (t > wd(96) && t < yt + .3) label(ctx, 'alleen al horen…', 540, 220, 60, clamp((t - wd(96)) / .15), '#fff', '#3d7ad8');
  slam(ctx, 'GAAP JIJ NU?', 540, 220, 92, t, wd(102) - .05, '#2a2530', -.04);
  if (t > wd(108)) slam(ctx, 'OFFICIEEL VRIENDEN', 540, 360, 58, t, wd(108) - .05, '#2f8048', .03);
  grade4(ctx, 'cozy', t);
} });
