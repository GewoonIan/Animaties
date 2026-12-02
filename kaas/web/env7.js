// ---------- props for "Waarom zijn kruidnoten geen pepernoten?" (no brand logos, no Sint/Piet) ----------
function grade4(ctx, kind, t = 0) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (kind === 'cozy') { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,140,50,.55)'; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'cool') { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(170,200,235,.55)'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
// round, hard spiced cookie (kruidnoot)
function kruidnoot(ctx, x, y, r, rot = 0, seed = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * .92, 0, 0, TAU); fillStroke(ctx, '#a0602a', r * .07);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, r, r * .92, 0, 0, TAU); ctx.clip();
  const g = ctx.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r); g.addColorStop(0, 'rgba(255,200,130,.55)'); g.addColorStop(1, 'rgba(90,40,10,.25)'); ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
  const R = rng(seed); ctx.fillStyle = 'rgba(70,30,10,.55)'; for (let i = 0; i < 26; i++) { circle(ctx, (R() - .5) * 1.6 * r, (R() - .5) * 1.5 * r, r * (.02 + R() * .03)); ctx.fill(); }
  ctx.strokeStyle = 'rgba(70,30,10,.6)'; ctx.lineWidth = r * .04; for (let i = 0; i < 3; i++) { ctx.beginPath(); const a = R() * TAU; ctx.moveTo(Math.cos(a) * r * .2, Math.sin(a) * r * .2); ctx.lineTo(Math.cos(a + .3) * r * .6, Math.sin(a + .3) * r * .6); ctx.lineTo(Math.cos(a + .1) * r * .85, Math.sin(a + .1) * r * .85); ctx.stroke(); }
  ctx.restore(); ctx.restore();
}
// soft, angular chunk (real pepernoot) with anise seeds; stretch > 0 pulls it apart like taaitaai
function pepernoot(ctx, x, y, r, rot = 0, stretch = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const pts = [[-1, -.7], [.3, -.95], [1, -.4], [.85, .6], [-.1, .9], [-.95, .45]];
  const half = (sd) => { ctx.beginPath(); pts.forEach(([px, py], i) => { const sx = px * r + (px * sd > 0 ? sd * stretch * r * .6 : 0); i ? ctx.lineTo(sx, py * r) : ctx.moveTo(sx, py * r); }); ctx.closePath(); };
  if (stretch > 0) { // the stretchy middle
    ctx.beginPath(); ctx.moveTo(-r * .2, -r * .55); ctx.quadraticCurveTo(0, -r * (.2 - stretch * .1), r * .2, -r * .55); ctx.lineTo(r * .2, r * .55); ctx.quadraticCurveTo(0, r * (.2 - stretch * .1), -r * .2, r * .55); ctx.closePath(); fillStroke(ctx, '#c88a4a', r * .06);
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * stretch * r * .4, 0); ctx.beginPath(); ctx.rect(sd < 0 ? -2 * r : 0, -2 * r, 2 * r, 4 * r); ctx.clip(); ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px * r, py * r) : ctx.moveTo(px * r, py * r)); ctx.closePath(); fillStroke(ctx, '#b87a3a', r * .07); ctx.restore(); }
  } else { ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px * r, py * r) : ctx.moveTo(px * r, py * r)); ctx.closePath(); fillStroke(ctx, '#b87a3a', r * .07); }
  const R = rng(5); ctx.fillStyle = '#e8d8b0'; for (let i = 0; i < 6; i++) { ellipse(ctx, (R() - .5) * 1.2 * r, (R() - .5) * 1.1 * r, r * .07, r * .035, R() * 3); ctx.fill(); }
  ctx.restore();
}
function anise(ctx, x, y, r, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(i / 8 * TAU); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(r * .3, -r * .25, r, 0); ctx.quadraticCurveTo(r * .3, r * .25, 0, 0); fillStroke(ctx, '#8a4a2a', r * .06); ellipse(ctx, r * .6, 0, r * .1, r * .07); ctx.fillStyle = '#d8a860'; ctx.fill(); ctx.restore(); }
  circle(ctx, 0, 0, r * .14); ctx.fillStyle = '#5a2a1a'; ctx.fill(); ctx.restore();
}
// Tim's big supermarket bag. labelShow 0..1 (0 = hand over label / back side)
function bigBag(ctx, x, y, s, rot = 0, front = true, label = 'KRUIDNOTEN') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-150, -220); ctx.lineTo(150, -220); ctx.lineTo(165, 200); ctx.quadraticCurveTo(0, 225, -165, 200); ctx.closePath(); fillStroke(ctx, front ? '#e8f0ff' : '#dde6f6', 7);
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-140, -210, 40, 400);
  if (front) { rrect(ctx, -130, -60, 260, 110, 16); fillStroke(ctx, '#d8443a', 6); text(ctx, label, 0, -4, 46, '#fff', INK, 8); for (let i = 0; i < 7; i++) kruidnoot(ctx, -110 + i * 36, 120 + (i % 2) * 18, 26, i, i + 3); }
  else { for (let i = 0; i < 18; i++) kruidnoot(ctx, -120 + (i % 6) * 48, -120 + Math.floor(i / 6) * 90, 28, i, i + 9); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-160, -230, 320, 460); line(ctx, -120, 150, 120, 150, 5, '#9aa6b8'); }
  ctx.restore();
  rrect(ctx, -158, -240, 316, 34, 8); fillStroke(ctx, '#c8d4ea', 6);
  ctx.restore();
}
function paperBag(ctx, x, y, s, rot = 0, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-90, -150); ctx.lineTo(90, -150); ctx.lineTo(100, 120); ctx.lineTo(-100, 120); ctx.closePath(); fillStroke(ctx, '#d8b07a', 6);
  for (let i = 0; i < 5; i++) line(ctx, -90 + i * 4, -150 + i * 6, 90 - i * 4, -150 + i * 6, 2, 'rgba(120,80,40,.4)');
  if (open > 0) for (let i = 0; i < 4; i++) pepernoot(ctx, -50 + i * 34, -150 - 10 - (i % 2) * 14, 22, i);
  else { ctx.beginPath(); for (let i = 0; i <= 8; i++) ctx.lineTo(-90 + i * 22.5, -150 - (i % 2) * 10); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  text(ctx, 'bakker', 0, 10, 36, '#6a4a2a', INK, 0, 'Poppins', 700);
  ctx.restore();
}
function livingRoom(ctx, t) {
  ctx.fillStyle = '#7a3a3a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(255,220,160,.08)'; for (let x = -40; x < W + 80; x += 110) ctx.fillRect(x, -100, 46, H + 200);
  // window with evening + garland
  rrect(ctx, 640, 360, 340, 400, 12); fillStroke(ctx, '#1f2a4a', 9); line(ctx, 810, 360, 810, 760, 7); line(ctx, 640, 560, 980, 560, 7);
  for (let i = 0; i < 9; i++) { circle(ctx, 660 + i * 38, 360 + Math.sin(i) * 10, 10); ctx.fillStyle = ['#ffd84a', '#ff7a59', '#7cd67c'][i % 3]; ctx.globalAlpha = .7 + .3 * Math.sin(t * 4 + i); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.fillStyle = '#5a3a2a'; ctx.fillRect(-200, 1500, W + 400, 2000); line(ctx, -200, 1500, W + 200, 1500, 6);
  // presents on the floor
  gift(ctx, 120, 1540, 140, 110, '#2f63c9'); gift(ctx, 960, 1560, 120, 140, '#3fa35b', '#fff'); gift(ctx, 860, 1545, 90, 80, '#ffd84a', '#e24b4b');
  // floor lamp glow
  const g = ctx.createRadialGradient(140, 700, 30, 140, 800, 700); g.addColorStop(0, 'rgba(255,214,140,.5)'); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(-500, 0, 1400, 1700);
}
function bakery(ctx, t) {
  ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-W, -H, W * 3, H * 3);
  // oven
  rrect(ctx, 600, 420, 440, 520, 30); fillStroke(ctx, '#b5574a', 8); ctx.beginPath(); ctx.arc(820, 760, 140, Math.PI, 0); ctx.lineTo(960, 900); ctx.lineTo(680, 900); ctx.closePath(); fillStroke(ctx, '#2a1e22', 7);
  for (let i = 0; i < 3; i++) { const f = 1 + Math.sin(t * 13 + i) * .1; ctx.beginPath(); ctx.moveTo(760 + i * 60, 890); ctx.quadraticCurveTo(740 + i * 60, 830 * f, 760 + i * 60, 800 / f); ctx.quadraticCurveTo(780 + i * 60, 840, 760 + i * 60, 890); fillStroke(ctx, '#ffb03a', 4); }
  // shelves with loaves
  rrect(ctx, 40, 470, 480, 24, 6); fillStroke(ctx, '#8a5a3a', 6); for (let i = 0; i < 4; i++) { ellipse(ctx, 100 + i * 110, 440, 50, 28); fillStroke(ctx, '#d89a5a', 5); }
  ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
}
function honeyPot(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -90); ctx.lineTo(60, -90); ctx.quadraticCurveTo(90, -20, 60, 40); ctx.lineTo(-60, 40); ctx.quadraticCurveTo(-90, -20, -60, -90); ctx.closePath(); fillStroke(ctx, '#e8a83a', 6); rrect(ctx, -66, -112, 132, 26, 8); fillStroke(ctx, '#c98b4a', 5); ctx.beginPath(); ctx.moveTo(-60, -86); for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo(-60 + i * 20 - 10, -60 - (i % 2) * 10, -60 + i * 20, -80); ctx.lineWidth = 6; ctx.strokeStyle = '#ffcf3a'; ctx.stroke(); ctx.restore(); }
function sackSmall(ctx, x, y, s, lbl) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -90); ctx.lineTo(60, -90); ctx.lineTo(80, 50); ctx.quadraticCurveTo(0, 66, -80, 50); ctx.closePath(); fillStroke(ctx, '#e8dcc0', 6); text(ctx, lbl, 0, -10, 26, '#6a4a2a', INK, 0); ctx.restore(); }
function factory(ctx, t, swing = 0) {
  ctx.fillStyle = '#c9d3de'; ctx.fillRect(-W, -H, W * 3, H * 3);
  for (let x = 40; x < W; x += 260) { rrect(ctx, x, 240, 200, 150, 8); fillStroke(ctx, '#e8f0ff', 6); }
  ctx.fillStyle = '#8a96a8'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
  // old sign hanging on two chains
  ctx.save(); ctx.translate(540, 470); ctx.rotate(Math.sin(t * 3) * .03 + swing); line(ctx, -200, -170, -200, 0, 5); line(ctx, 200, -170, 200, 0, 5);
  rrect(ctx, -300, 0, 600, 130, 14); fillStroke(ctx, '#7a4a2a', 8); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(-290, 70, 580, 6); text(ctx, 'PEPERNOTEN', 0, 66, 72, '#f4e3b8', INK, 8); ctx.restore();
  // conveyor
  rrect(ctx, -60, 1060, W + 120, 70, 35); fillStroke(ctx, '#3d4660', 8); for (let x = 0; x < W; x += 160) { circle(ctx, x + 40, 1095, 26); fillStroke(ctx, '#9aa6b8', 5); }
  line(ctx, -60, 1060, W + 60, 1060, 10, '#2a2530');
  const off = (t * 220) % 80; for (let x = -off - 80; x < W + 80; x += 80) kruidnoot(ctx, x, 1020, 32, x * .02, Math.floor((x + t * 220) / 80));
  for (const lx of [100, 980]) { line(ctx, lx, 1130, lx, 1500, 16); }
}
function cafe(ctx, t) {
  ctx.fillStyle = '#5a6a5a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 40, H);
  rrect(ctx, 60, 380, 960, 300, 14); fillStroke(ctx, '#2a3a2a', 8); for (let i = 0; i < 7; i++) { rrect(ctx, 110 + i * 130, 440, 60, 180, 8); fillStroke(ctx, ['#7cc8f5', '#ffd84a', '#e24b4b', '#7cd67c'][i % 4], 5); }
  ctx.fillStyle = '#3a2a22'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
}
// plain water bottle, no label
function waterBottle(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-14, -230); ctx.lineTo(14, -230); ctx.lineTo(14, -180); ctx.quadraticCurveTo(44, -150, 44, -100); ctx.lineTo(44, 0); ctx.quadraticCurveTo(0, 10, -44, 0); ctx.lineTo(-44, -100); ctx.quadraticCurveTo(-44, -150, -14, -180); ctx.closePath(); fillStroke(ctx, 'rgba(190,230,255,.75)', 6); rrect(ctx, -16, -246, 32, 20, 4); fillStroke(ctx, '#2f63c9', 4); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-32, -120, 10, 100); ctx.restore(); }
function cafeTable(ctx, x, y, w) { rrect(ctx, x - w / 2, y, w, 30, 8); fillStroke(ctx, '#8a5a3a', 6); line(ctx, x, y + 30, x, y + 300, 14); ellipse(ctx, x, y + 300, 80, 16); fillStroke(ctx, '#3d3a45', 5); }

// a flat open hand (fingers spread) lying on something, e.g. covering a label
function flatHand(ctx, x, y, s, rot = 0, col = '#ffffff') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = 'round';
  const fingers = [[-34, -62, 15, 40, -.18], [-12, -74, 15, 48, -.05], [12, -72, 15, 46, .06], [33, -60, 14, 38, .18]];
  ctx.beginPath(); for (const [fx, fy, w, h, r] of fingers) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(r); ctx.roundRect(-w / 2, -h / 2, w, h + 20, w / 2); ctx.restore(); }
  ctx.save(); ctx.translate(-50, -6); ctx.rotate(-.9); ctx.roundRect(-8, -28, 16, 42, 8); ctx.restore();
  ctx.roundRect(-46, -44, 92, 74, 26);
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-44, -42, 88, 70, 24); ctx.fillStyle = col; ctx.fill(); // hide inner seams
  ctx.strokeStyle = 'rgba(34,28,34,.35)'; ctx.lineWidth = 3; for (const fx of [-23, 0, 22]) { ctx.beginPath(); ctx.moveTo(fx, -42); ctx.lineTo(fx, -30); ctx.stroke(); }
  ctx.restore();
}
// a real pepernoot with a bite taken out of it (bite 0..1)
function pepernootBitten(ctx, x, y, r, rot, bite) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (bite > 0) { ctx.beginPath(); ctx.rect(-3 * r, -3 * r, 6 * r, 6 * r); ctx.arc(-r * .95, -r * .05, r * .62 * clamp(bite * 1.5), 0, TAU, true); ctx.clip(); }
  pepernoot(ctx, 0, 0, r, 0, 0);
  ctx.restore();
}
