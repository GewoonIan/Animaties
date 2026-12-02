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

// ---------- v3: "De Zuidwester" — the wind as a character (cloud body, yellow sou'wester hat, little legs and arms) ----------
// o: dir (-1 faces left / 1 right), mood: mean|blow|sneaky|bored|wink|whistle|happy|lazy, blow 0..1, walk (phase, tiptoe legs), legs false, arms [[x,y],[x,y]] in local units, prop: 'phone'|'coffee'
function zuidwester(ctx, x, y, s, t, o = {}) {
  const dir = o.dir || -1, mood = o.mood || 'mean';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // blowing streams from the mouth
  if (o.blow > 0) { for (let i = 0; i < 7; i++) { const ph = (t * 2.6 + i / 7) % 1, yy = 30 + (i - 3) * 30 * (1 + ph); const x0 = dir * (150 + ph * 700); ctx.save(); ctx.globalAlpha = o.blow * Math.sin(ph * Math.PI); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.quadraticCurveTo(x0 + dir * 100, yy - 16, x0 + dir * 220, yy); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); } }
  // legs (tiptoe boots)
  if (o.legs !== false) { const w = o.walk || 0; for (const sd of [-1, 1]) { const lift = Math.max(0, Math.sin(w + (sd > 0 ? Math.PI : 0))) * 40; const fx = sd * 40 + Math.cos(w + (sd > 0 ? Math.PI : 0)) * (o.walk != null ? 25 : 0), fy = 190 - lift; line(ctx, sd * 35, 80, fx, fy - 10, 12); ctx.save(); ctx.translate(fx + dir * 10, fy); ellipse(ctx, 0, 0, 30, 16); fillStroke(ctx, '#ffd23a', 6); ctx.restore(); } }
  // arms
  const arms = o.arms || [[-150, 60], [150, 60]];
  arms.forEach(([ax, ay], i) => { const sx = i ? 110 : -110, sy = 20; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ax) / 2, (sy + ay) / 2 - 30, ax, ay); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, ax, ay, 22); fillStroke(ctx, '#ffffff', 6); });
  // body
  ctx.beginPath(); for (const [cx, cy, r] of [[-115, 15, 72], [-45, -45, 92], [55, -38, 88], [118, 22, 68], [0, 45, 85]]) { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, TAU); }
  ctx.fillStyle = '#e4ecf8'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ellipse(ctx, -60, -70, 40, 18, -.4); ctx.fill();
  // face
  const fx = dir * 38, ey = -10;
  const eye = (ex, closed) => { if (closed) { ctx.beginPath(); ctx.arc(ex, ey + 4, 14, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); } else { circle(ctx, ex, ey, 17); fillStroke(ctx, '#ffffff', 5); circle(ctx, ex + dir * 5 + (mood === 'whistle' ? -dir * 8 : 0), ey + (mood === 'whistle' ? -7 : 0) + (mood === 'bored' ? 4 : 0), 9); ctx.fillStyle = INK; ctx.fill(); if (mood === 'bored' || mood === 'lazy') { ctx.fillStyle = '#e4ecf8'; ctx.fillRect(ex - 18, ey - 18, 36, 16); line(ctx, ex - 16, ey - 2, ex + 16, ey - 2, 5); } } };
  eye(fx - 32, false); eye(fx + 32, mood === 'wink');
  if (mood === 'mean' || mood === 'blow') { line(ctx, fx - 55, ey - 34, fx - 14, ey - 20, 8); line(ctx, fx + 55, ey - 34, fx + 14, ey - 20, 8); }
  if (mood === 'blow') { for (const sd of [-1, 1]) { circle(ctx, fx + sd * 46, 38, 26); ctx.fillStyle = 'rgba(240,140,150,.55)'; ctx.fill(); } ellipse(ctx, fx + dir * 14, 40, 14, 16); fillStroke(ctx, '#3a1a20', 5); }
  else if (mood === 'mean') { ctx.beginPath(); ctx.moveTo(fx - 40, 30); ctx.quadraticCurveTo(fx, 62, fx + 40, 30); ctx.closePath(); fillStroke(ctx, '#ffffff', 6); line(ctx, fx - 30, 38, fx + 30, 38, 3); }
  else if (mood === 'sneaky') { ctx.beginPath(); ctx.moveTo(fx - 26, 36); ctx.quadraticCurveTo(fx + 4, 48, fx + 30, 30); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  else if (mood === 'whistle') { circle(ctx, fx + dir * 18, 40, 9); fillStroke(ctx, '#3a1a20', 5); }
  else if (mood === 'bored' || mood === 'lazy') { line(ctx, fx - 18, 40, fx + 18, 40, 7); }
  else { ctx.beginPath(); ctx.arc(fx, 26, 30, .25, Math.PI - .25); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); for (const sd of [-1, 1]) { ellipse(ctx, fx + sd * 56, 28, 15, 8); ctx.fillStyle = 'rgba(240,120,120,.45)'; ctx.fill(); } }
  // the yellow sou'wester hat (long brim at the back)
  ctx.save(); ctx.translate(dir * 10, -112); ctx.rotate(dir * -.12);
  ctx.beginPath(); ctx.moveTo(-dir * 150, 30); ctx.quadraticCurveTo(-dir * 100, -6, 0, -4); ctx.quadraticCurveTo(dir * 80, -6, dir * 110, 12); ctx.quadraticCurveTo(dir * 80, 26, 0, 20); ctx.quadraticCurveTo(-dir * 100, 22, -dir * 150, 30); ctx.closePath(); fillStroke(ctx, '#ffd23a', 7);
  ctx.beginPath(); ctx.moveTo(-70, 2); ctx.quadraticCurveTo(-66, -78, 0, -82); ctx.quadraticCurveTo(66, -78, 70, 2); ctx.closePath(); fillStroke(ctx, '#ffd23a', 7);
  line(ctx, -50, -50, 50, -50, 4, 'rgba(0,0,0,.18)'); line(ctx, -62, -20, 62, -20, 4, 'rgba(0,0,0,.18)');
  ctx.restore();
  // props held in the right hand
  if (o.prop === 'phone') { const [ax, ay] = arms[1]; ctx.save(); ctx.translate(ax - 10, ay - 30); ctx.rotate(-.2); rrect(ctx, -20, -36, 40, 70, 8); fillStroke(ctx, '#2a2530', 5); ctx.fillStyle = '#7cc8f5'; ctx.fillRect(-14, -28, 28, 52); ctx.restore(); }
  if (o.prop === 'coffee') { const [ax, ay] = arms[1]; ctx.save(); ctx.translate(ax, ay - 30); rrect(ctx, -22, -30, 44, 50, 8); fillStroke(ctx, '#ffffff', 5); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(-22, -22, 44, 10); ctx.restore(); }
  ctx.restore();
}
function notes(ctx, x, y, t, n = 3) { for (let i = 0; i < n; i++) { const ph = (t * .8 + i / n) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; note(ctx, x + Math.sin(ph * 6 + i) * 40 + ph * 60, y - ph * 200, .9, Math.sin(t * 3 + i) * .2, ['#ffd84a', '#7cc8f5', '#ff7a59'][i % 3]); ctx.restore(); } }

// ===== 0. Hook: the Zuidwester BLOWS Tim back (WHAM). Tim turns around... the wind tiptoes over the top to the other side: WHAM again =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const w1 = wd(2) + .02, flip = wd(4) + .12, sneak0 = flip + .05, sneak1 = wd(6) - .08, w2 = wd(6) + .02, zoom = wd(7) + .1;
  const h1 = hitK(t, w1, .35), h2 = hitK(t, w2, .35), hk = Math.max(h1, h2);
  ctx.save(); const [sx, sy] = shake(t, 26 * hk, 3); ctx.translate(sx, sy);
  const zk = easeOut(clamp((t - zoom) / .22)), z = 1 + 1.1 * zk + .05 * hk;
  ctx.translate(540, lerp(960, 820, zk)); ctx.scale(z, z); ctx.translate(lerp(-540, -440, zk), lerp(-960, -437, zk));
  burstBg(ctx, t, '#ffb02e', '#ffd24a', 540, 600, .5);
  ctx.fillStyle = '#b5574a'; ctx.fillRect(-300, ROAD, W + 600, 900); line(ctx, -300, ROAD, W + 300, ROAD, 6);
  const back = t > flip, spin = clamp((t - flip) / .14);
  const push = back ? 70 * h2 : -70 * h1, crumple = t > w1;
  ctx.save(); if (back && spin < 1) { ctx.translate(440, 0); ctx.scale(lerp(1, -1, spin), 1); ctx.translate(-440, 0); }
  rider(ctx, 440 + push, BY, BS, t, { eyes: crumple ? 'squint' : 'happy', mouth: crumple ? 'wavy' : 'smile', mouthS: 1.4, browAng: crumple ? .35 : 0 }, { dir: back && spin >= 1 ? -1 : 1, spd: 8, tilt: hk * .3 });
  ctx.restore();
  // the wind: right side; tiptoes in an arc over the top to the left; blows again
  let zx = 860, zy = ROAD - 190 * 1.45, mood = t < w1 - .25 ? 'mean' : 'blow', zdir = -1, walk = null, blow = t > w1 - .05 && t < flip ? 1 : 0;
  if (t > sneak0) { const u = clamp((t - sneak0) / (sneak1 - sneak0)); zx = lerp(860, 190, ease(u)); zy = ROAD - 190 * 1.45 - Math.sin(u * Math.PI) * 480; mood = u < 1 ? 'sneaky' : 'blow'; walk = u < 1 ? t * 30 : null; zdir = u < 1 ? -1 : 1; blow = 0; }
  if (t > w2 - .05) { mood = 'blow'; zdir = 1; blow = 1; }
  zuidwester(ctx, zx, zy, 1.45, t, { dir: zdir, mood, walk, blow, arms: mood === 'sneaky' ? [[-60, 40], [dir_(zdir) * 60, 10]] : [[-140, 70], [140, 70]] });
  if (t > sneak0 && t < sneak1) { const ph = (t * 6) % 1; ctx.save(); ctx.globalAlpha = .9; text(ctx, 'tip tip tip', zx, zy + 360, 54, '#ffffff', INK, 8); ctx.restore(); }
  if (h1 > 0) { burst(ctx, 520, 470, 170 * h1 + 60, 12, '#ffffff', 4, .55); text(ctx, 'WHAM!', 700, 720, 120 * (.7 + .3 * h1), '#ffffff', INK, 13); }
  if (h2 > 0) { burst(ctx, 380, 470, 170 * h2 + 60, 12, '#ffffff', 5, .55); text(ctx, 'WHAM!', 300, 720, 120 * (.7 + .3 * h2), '#ffffff', INK, 13); }
  ctx.restore();
  slam(ctx, 'HEEN ÉN TERUG?!', 540, 200, 86, t, wd(5) - .05, '#2a2530', -.04);
} });
function dir_(d) { return d; }

// ===== 1. Grey morning: the Zuidwester shoves Tim in the face like a bouncer; introduces himself; then stamps every month of the year =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const cal = wd(16) - .12;
  if (t < cal) {
    const scroll = (t - B[1]) * 90, intro = t > wd(13) - .1, pal = hitK(t, wd(14), .4);
    ctx.save(); const [sx, sy] = shake(t, 10 * pal, 3); ctx.translate(sx, sy); cam(ctx, lt, 1.0, 1.06, cal - B[1], 560, 700, 3, 2);
    polder(ctx, t, scroll, ['#9aa4b2', '#cfd4dc']); grassTufts(ctx, t, -1.6);
    const head = rider(ctx, 380 - 30 * pal, BY, BS, t, { eyes: 'squint', mouth: 'o', mouthS: 1.7, browAng: .35 }, { dir: 1, spd: 3, tilt: .28 });
    gust(ctx, t, 260, 1100, -1, 2.2, 8, .6);
    // the bouncer: walks backwards, both mittens on Tim's face
    const tip = intro && t < wd(14) + .2;
    { const zs = 1.35, zx = 820, zy = ROAD - 190 * zs; const fxL = (head.hx + 40 - zx) / zs, fyL = (head.hy - zy) / zs; zuidwester(ctx, zx, zy, zs, t, { dir: -1, mood: 'mean', walk: t * 6, arms: tip ? [[fxL, fyL + 20], [40, -200]] : [[fxL, fyL - 20], [fxL + 10, fyL + 70]], blow: 0 }); }
    ctx.restore();
    if (!intro) label(ctx, 'naar zijn werk', 540, 200, 60, clamp((t - wd(10)) / .15), '#fff', '#3d4660');
    else slam(ctx, 'DE ZUIDWESTER', 540, 200, 82, t, wd(13) - .05, '#e8a020', -.04);
    if (t > wd(14) - .05) slam(ctx, 'PAL TEGEN!', 760, 360, 60, t, wd(14) - .05, '#d8443a', .06);
    grade5(ctx, 'grey'); return;
  }
  // calendar: 12 months, the Zuidwester stamps them all
  burstBg(ctx, t, '#5fa8d8', '#76b8e2', 540, 760, .1);
  const months = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const s0 = wd(17) - .05, s1 = wd(23) + .1, n = Math.floor(clamp((t - s0) / (s1 - s0)) * 12 + (t > s0 ? 1 : 0));
  rrect(ctx, 110, 300, 860, 780, 24); fillStroke(ctx, '#ffffff', 9); rrect(ctx, 110, 300, 860, 100, [24, 24, 0, 0]); fillStroke(ctx, '#d8443a', 9); text(ctx, 'WINDRICHTING NR. 1', 540, 352, 50, '#fff', INK, 0);
  months.forEach((m, i) => { const x = 220 + (i % 4) * 213, y = 500 + Math.floor(i / 4) * 200; rrect(ctx, x - 90, y - 75, 180, 150, 12); fillStroke(ctx, '#f4f6fa', 5); text(ctx, m, x, y - 42, 34, INK, INK, 0);
    if (i < n) { const k = clamp((t - (s0 + i * (s1 - s0) / 12)) / .12); ctx.save(); ctx.translate(x, y + 20); ctx.rotate(-.15 + (i % 3) * .1); const sc = lerp(1.8, 1, easeIn(k)); ctx.scale(sc * .55, sc * .55); ctx.beginPath(); ctx.moveTo(-90, 20); ctx.quadraticCurveTo(-60, -6, 0, -4); ctx.quadraticCurveTo(60, -6, 80, 12); ctx.quadraticCurveTo(60, 26, 0, 20); ctx.closePath(); fillStroke(ctx, '#ffd23a', 8); ctx.beginPath(); ctx.moveTo(-60, 2); ctx.quadraticCurveTo(-56, -70, 0, -74); ctx.quadraticCurveTo(56, -70, 60, 2); ctx.closePath(); fillStroke(ctx, '#ffd23a', 8); text(ctx, 'ZW', 0, -28, 40, INK, INK, 0); ctx.restore(); } });
  // the wind with a stamp in his hand, hopping along
  const cur = Math.min(11, Math.max(0, n - 1)), hx = 220 + (cur % 4) * 213, hy = 500 + Math.floor(cur / 4) * 200;
  zuidwester(ctx, Math.min(900, hx + 170), hy - 160 - Math.abs(Math.sin(t * 12)) * 30, .55, t, { dir: -1, mood: 'happy', legs: false, arms: [[-160, 120], [120, 60]] });
  slam(ctx, 'ELKE MAAND NR. 1', 540, 1160, 62, t, wd(22) - .05, '#3d7ad8', -.03);
} });

// ===== 2. Afternoon, riding back: the Zuidwester sits on the luggage rack, scrolling his phone... one lazy finger-poke. Tim still sweats =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const scroll = -(t - B[2]) * 260, poke = t > wd(32) - .05 && t < wd(34) + .2, yawn = t > wd(35) - .1, sigh = t > wd(38) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[3] - B[2], 600, 760, 3, 3);
  polder(ctx, t, scroll, ['#ffb46a', '#ffe2b0']); sunDisc(ctx, 200, 330, 90, t, false); grassTufts(ctx, t, -.6);
  const head = rider(ctx, 520, BY, BS, t, { eyes: sigh ? 'half' : 'normal', mouth: sigh ? 'o' : 'flat', browAng: sigh ? -.2 : 0 }, { dir: -1, spd: 5, tilt: .08 });
  // on the rack behind him (rear wheel is on the right when riding left)
  zuidwester(ctx, 870, BY - 172 * 2 - 100, .8, t, { dir: -1, mood: yawn ? 'lazy' : 'bored', legs: false, prop: poke ? null : 'phone', arms: poke ? [[-280, -40], [100, 40]] : [[-60, 90], [40, 70]] });
  if (poke) { const k = clamp((t - wd(32) + .05) / .2); if (k > .9) text(ctx, 'tik', 650, 640, 40, '#ffffff', INK, 6); }
  for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i * .5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; sweatDrop(ctx, head.hx - 70 + i * 140, head.hy - 90 + ph * 50, 18); ctx.restore(); }
  if (sigh) { const ph = clamp((t - wd(38) + .1) / 1); puff(ctx, head.hx - 170 - ph * 80, head.hy + 50, 34 + ph * 30, t, '#ffffff', 3, 1 - ph); }
  ctx.restore();
  if (t > wd(29) - .1 && !sigh) slam(ctx, 'WIND MEE?', 540, 200, 72, t, wd(29) - .05, '#2f8048', .04);
  if (sigh) slam(ctx, 'WÉÉR TEGENWIND?!', 540, 200, 72, t, wd(38) - .05, '#d8443a', -.04);
  grade3(ctx, 'warm', t);
} });

// ===== 3. "Wacht." Tim stops and looks at the camera; behind him the Zuidwester whistles innocently, hands behind his back =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  const hk = hitK(t, wd(41), .35);
  ctx.save(); const [sx, sy] = shake(t, 14 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 540, 760, -.3);
  ctx.fillStyle = '#6fa24a'; ctx.fillRect(-300, ROAD + 60, W + 600, 900); line(ctx, -300, ROAD + 60, W + 300, ROAD + 60, 6);
  zuidwester(ctx, 820, ROAD + 60 - 190 * 1.0, 1.0, t, { dir: 1, mood: 'whistle', arms: [[-60, 120], [60, 120]], walk: null });
  notes(ctx, 900, 640, t, 3);
  ctx.save(); ctx.translate(0, ROAD + 60 - 1500); bike(ctx, 200, 1500, .85, 0, 0); ctx.restore();
  drawGuy(ctx, { x: 420, y: ROAD + 60, s: 820, arms: { L: [-.125, -.375], R: [.15, -.5, -1] }, face: { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } });
  questionMark(ctx, 420, 260, 1.0, clamp((t - wd(42)) / .25), t);
  ctx.restore();
  slam(ctx, 'WACHT.', 540, 180, 96, t, wd(41), '#2a2530', -.04);
  slam(ctx, 'ZEUREN?', 200, 540, 60, t, wd(45) - .05, '#8a8f99', -.08);
  slam(ctx, 'KLOPT HET?', 800, 1030, 60, t, wd(47) - .05, '#2f8048', .08);
} });

// ===== 4. The race: same loop, two Tims. Lane A no wind; lane B with the Zuidwester blowing from the right (headwind out, tailwind back). 40 vs 48 min =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const r0 = wd(53) - .1, rB = wd(76) + .05, dB = rB - r0, dA = dB / 1.2;
  burstBg(ctx, t, '#1e3a7a', '#274a92', 540, 760, .12);
  const X0 = 170, X1 = 860;
  const lane = (yc, name, col, withWind) => {
    rrect(ctx, 40, yc - 200, 1000, 350, 26); fillStroke(ctx, withWind ? '#c9d6ea' : '#d9e6d0', 7);
    ctx.fillStyle = '#b5574a'; ctx.fillRect(60, yc + 60, 960, 60); line(ctx, 60, yc + 60, 1020, yc + 60, 5);
    rrect(ctx, X0 - 46, yc + 50, 14, 80, 4); fillStroke(ctx, '#ffffff', 4); text(ctx, 'START', X0 - 40, yc + 140, 22, INK, INK, 0, 'Poppins', 800);
    ctx.save(); ctx.translate(X1 + 50, yc + 70); ctx.beginPath(); ctx.moveTo(-26, 50); ctx.lineTo(0, -40); ctx.lineTo(26, 50); ctx.closePath(); fillStroke(ctx, '#ff7a1a', 5); ctx.restore();
    label(ctx, name, 250, yc - 160, 38, 1, '#fff', col);
  };
  lane(470, 'ZONDER WIND', '#2f8048', false); lane(880, 'MET DE ZUIDWESTER', '#d8443a', true);
  // positions
  const posA = (e) => { const u = clamp(e / dA); return u < .5 ? [lerp(X0, X1, u / .5), 1] : [lerp(X1, X0, (u - .5) / .5), -1]; };
  const posB = (e) => { const u = clamp(e / dB), split = .62; return u < split ? [lerp(X0, X1, u / split), 1] : [lerp(X1, X0, (u - split) / (1 - split)), -1]; };
  const e = Math.max(0, t - r0);
  const [ax, ad] = posA(e), [bx, bd] = posB(e);
  const aDone = e >= dA, bDone = e >= dB;
  ctx.save(); rider(ctx, ax, 470 + 70, .3, t, { eyes: aDone ? 'happy' : 'normal', mouth: aDone ? 'grin' : 'smile' }, { dir: ad, spd: aDone ? 0 : 9 }); ctx.restore();
  const headB = bd === 1 && !bDone;
  ctx.save(); rider(ctx, bx, 880 + 70, .3, t, { eyes: headB ? 'squint' : 'happy', mouth: headB ? 'o' : 'smile', browAng: headB ? .35 : 0 }, { dir: bd, spd: bDone ? 0 : headB ? 4 : 12, tilt: headB ? .25 : 0 }); ctx.restore();
  // the wind at the right end of lane B, blowing left the whole time
  zuidwester(ctx, 960, 790, .62, t, { dir: -1, mood: t > r0 ? 'blow' : 'mean', blow: t > r0 && !bDone ? 1 : 0, legs: false });
  // timers
  const minA = Math.min(40, Math.round(40 * e / dA)), minB = Math.min(48, Math.round(48 * e / dB));
  text(ctx, minA + ' min', 880, 315, 46, aDone ? '#2f8048' : INK, INK, 0, 'Poppins', 800);
  text(ctx, minB + ' min', 720, 725, 46, bDone ? '#d8443a' : INK, INK, 0, 'Poppins', 800);
  if (aDone) { slam(ctx, 'KLAAR!', 560, 330, 44, t, r0 + dA, '#2f8048', -.05); }
  if (headB && t > wd(54)) slam(ctx, 'REMT HARD', 520, 1080, 44, t, wd(54) - .05, '#d8443a', .05);
  if (!headB && !bDone && e > 0) slam(ctx, 'helpt een beetje', 520, 1080, 40, t, r0 + dB * .62, '#2f8048', .05);
  if (t < r0) slam(ctx, 'KLOPT HALF', 540, 200, 80, t, wd(50) - .05, '#e8a020', -.04);
  else label(ctx, 'heen + terug', 540, 200, 60, 1, '#fff', '#3d7ad8');
  if (t > wd(75) - .05) slam(ctx, '+20%', 540, 1150, 130, t, wd(75) - .05, '#e8443a', -.04);
} });

// ===== 5. Tailwind: the Zuidwester pushes Tim with one finger and goes "shh" at the camera... Tim thinks it's his legs (podium dream) =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const scroll = (t - B[5]) * 520, proud = t > wd(83) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 700, 3, 6);
  polder(ctx, t, scroll, ['#7fc0f0', '#dff0ff']); grassTufts(ctx, t, 0);
  const head = rider(ctx, 640, BY, BS, t, { eyes: proud ? 'happy' : 'normal', mouth: proud ? 'grin' : 'smile', look: [1, 0], turn: .5 }, { dir: 1, spd: 11 });
  // flying behind him: one finger on Tim's back, the other hand "shh"
  zuidwester(ctx, 230, 640 + Math.sin(t * 3) * 10, 1.1, t, { dir: 1, mood: proud ? 'wink' : 'sneaky', legs: false, arms: [[60, -30], [230, -20]] });
  if (!proud) text(ctx, 'sst…', 160, 430, 48, '#ffffff', INK, 7);
  ctx.restore();
  if (!proud) slam(ctx, 'VOEL JE NIKS', 540, 200, 70, t, wd(80) - .05, '#3d7ad8', -.04);
  thoughtCloud(ctx, 600, 330, 600, 380, clamp((t - wd(84) + .1) / .3), (c) => {
    c.save(); c.translate(0, 110);
    rrect(c, -90, -60, 180, 60, 6); fillStroke(c, '#ffd23a', 5); text(c, '1', 0, -28, 40, INK, INK, 0);
    rrect(c, -240, -30, 150, 30, 6); fillStroke(c, '#c9ced8', 5); rrect(c, 90, -20, 150, 20, 6); fillStroke(c, '#e8a060', 5);
    drawGuy(c, { x: 0, y: -60, s: 240, arms: { L: [-.3, -.95, 1], R: [.3, -.95, -1] }, face: { eyes: 'happy', mouth: 'grin' } });
    circle(c, 0, -145, 22); fillStroke(c, '#ffd23a', 5); c.restore();
  });
  if (proud) slam(ctx, 'MIJN BENEN!', 540, 640, 62, t, wd(89) - .05, '#e8a020', .03);
  grade5(ctx, 'morning');
} });

// ===== 6. Birthday circle: Tim brags about his PR... and the Zuidwester sits in the circle with coffee and cake, winking at us. "Gewoon wind mee." =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const gap0 = we(102) + .1, sees = wd(103) - .1;
  const pushIn = easeOut(clamp((t - gap0) / .5)) * (1 - easeOut(clamp((t - sees) / .3)));
  ctx.save(); ctx.translate(0, UP); ctx.translate(820, 1150); const z = 1 + .6 * pushIn; ctx.scale(z, z); ctx.translate(-820, -1150); cam(ctx, lt, 1.0, 1.04, B[7] - B[6], 540, 1300, 2, 7);
  livingRoom(ctx, t);
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(140 + i * 135, 600); ctx.rotate(Math.sin(i) * .15); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(0, 70); ctx.closePath(); fillStroke(ctx, ['#ff7a59', '#ffd84a', '#7cc8f5', '#7cd67c'][i % 4], 5); ctx.restore(); }
  line(ctx, 60, 600, 1020, 600, 4);
  const guests = [[110, '#e24b4b', '#7a5230', 0, 'yawn'], [280, '#7a9a6a', '#c8c8d0', 1, 'phone']];
  [...guests.map(g => g[0]), 840].forEach(x => chair(ctx, x));
  guests.forEach(([x, jc, hc, lh, mood]) => drawGuy(ctx, seated(x, 460, { longHair: !!lh, noZip: true, cols: { jacket: jc, jacketDk: '#444', hair: hc, hairDk: '#2a1a10' }, headTilt: mood === 'doze' ? .25 : 0,
    arms: mood === 'phone' ? { L: [-.05, -.5, -1], R: [.05, -.5, 1] } : mood === 'yawn' ? { L: [-.02, -.72, -1], R: [.125, -.4] } : { L: [-.12, -.4], R: [.12, -.4] }, prop: (c, k, p) => { if (mood === 'phone' && k === 'R') P.phone(c, p); },
    face: mood === 'yawn' ? { eyes: 'closed', mouth: 'o', mouthS: 1.6 } : mood === 'phone' ? { eyes: 'half', mouth: 'flat', look: [0, 1] } : { eyes: 'closed', mouth: 'flat' } })));
  // the Zuidwester on the 4th chair with coffee and a slice of cake
  const wink = t > gap0 + .3 && t < sees + 1.2;
  zuidwester(ctx, 850, SEATY - 150, .95, t, { dir: -1, mood: wink ? 'wink' : t > sees ? 'happy' : 'bored', legs: false, prop: 'coffee', arms: [[-120, 90], t > sees + .1 ? [190, -60 + Math.sin(t * 12) * 20] : [150, 70]] });
  if (!wink && t < sees) { ctx.save(); ctx.translate(700, 1300); ellipse(ctx, 0, 0, 60, 14); fillStroke(ctx, '#ffffff', 5); ctx.beginPath(); ctx.moveTo(-34, -4); ctx.lineTo(30, -4); ctx.lineTo(-2, -48); ctx.closePath(); fillStroke(ctx, '#ffb3c7', 5); ctx.restore(); }
  const drop_ = t > sees ? clamp((t - sees) / .5) : 0;
  drawGuy(ctx, { x: 520, y: 1500, s: 600, arms: t > sees ? { L: [-.125, -.375], R: [.2, -.5, 1] } : { L: [-.125, -.375], R: [.32, -.9, 1] }, prop: (c, k, p) => { if (k === 'R') P.phone(c, p); }, face: t > sees ? { eyes: drop_ > .4 ? 'half' : 'wide', mouth: drop_ > .4 ? 'frown' : 'o', look: [1, 0], turn: .5 } : { eyes: 'happy', mouth: Math.sin(t * 14) > 0 ? 'open' : 'grin', turn: .2 } });
  ctx.restore();
  if (t < gap0) { phoneBig(ctx, 760, 470, .85, clamp((t - wd(92)) / .25), t); slam(ctx, 'SNELSTE RIT OOIT!', 400, 200, 62, t, wd(93) - .05, '#e8443a', -.05); }
  if (wink && t < sees) text(ctx, '*knipoog*', 600, 330, 60, '#ffffff', INK, 9);
  if (t > wd(104) - .05) slam(ctx, 'GEWOON WIND MEE', 540, 200, 72, t, wd(104) - .05, '#3d7ad8', -.04);
  grade4(ctx, 'cozy', t);
} });
