// ---------- props for "Waarom eten wij hagelslag op brood?" (no brand logos) ----------
function grade5(ctx, kind) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (kind === 'morning') { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,220,140,.5)'; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'office') { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(225,235,245,.6)'; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'grey') { ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,.45)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(190,198,210,.65)'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
const CHOC = ['#5a3220', '#6a3a22', '#4a2818'], RAINBOW = ['#ff6b9a', '#ffd84a', '#7cd67c', '#7cc8f5', '#b48cff', '#ff9a4a'], MUIS = ['#ff9ac0', '#ffffff'], MUIS_B = ['#8ac0ff', '#ffffff'];
// sprinkles in an area. kind: 'rod' (hagelslag) or 'round' (muisjes)
function sprinkles(ctx, x0, y0, w, h, n, seed, cols, kind = 'rod', size = 1, fall = null) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    let x = x0 + R() * w, y = y0 + R() * h; const c = cols[Math.floor(R() * cols.length)], rot = R() * Math.PI;
    if (fall) { const d = fall(i, R()); if (d == null) continue; x += d[0]; y += d[1]; }
    ctx.fillStyle = c;
    if (kind === 'rod') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.roundRect(-7 * size, -2.6 * size, 14 * size, 5.2 * size, 2.6 * size); ctx.fill(); ctx.restore(); }
    else { circle(ctx, x, y, 4.2 * size); ctx.fill(); }
  }
}
function breadSlice(ctx, x, y, s, topping = 'choc', amount = 1, seed = 3) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const shape = () => { ctx.beginPath(); ctx.moveTo(-130, 110); ctx.lineTo(-130, -40); ctx.bezierCurveTo(-150, -150, -40, -170, 0, -130); ctx.bezierCurveTo(40, -170, 150, -150, 130, -40); ctx.lineTo(130, 110); ctx.closePath(); };
  shape(); fillStroke(ctx, '#c88a4a', 8);
  ctx.save(); ctx.scale(.86, .86); ctx.translate(0, 8); shape(); ctx.fillStyle = '#f6e3b8'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.scale(.84, .84); ctx.translate(0, 8); shape(); ctx.clip();
  ctx.fillStyle = 'rgba(255,240,170,.8)'; ctx.fillRect(-140, -160, 280, 280); // butter
  if (amount > 0) { const n = Math.floor(260 * amount); sprinkles(ctx, -125, -140, 250, 250, n, seed, topping === 'choc' ? CHOC : topping === 'anise' ? ['#ffffff', '#f4f1ea'] : topping === 'muis' ? MUIS : RAINBOW, topping === 'muis' ? 'round' : 'rod', 1.6); }
  ctx.restore(); ctx.restore();
}
function plate(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 200, 40); fillStroke(ctx, '#ffffff', 7); ellipse(ctx, 0, -4, 150, 26); ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
function cake(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 10, 240, 34); fillStroke(ctx, '#e8e4da', 6);
  rrect(ctx, -190, -230, 380, 230, 30); fillStroke(ctx, '#ffd0e0', 8);
  ctx.fillStyle = '#ff9ac0'; ctx.fillRect(-186, -120, 372, 22);
  ctx.beginPath(); ctx.moveTo(-195, -200); for (let i = 0; i <= 8; i++) ctx.quadraticCurveTo(-195 + i * 48.75 - 24, -160 + (i % 2) * 20, -195 + i * 48.75, -200); ctx.lineTo(195, -240); ctx.lineTo(-195, -240); ctx.closePath(); fillStroke(ctx, '#ffffff', 6);
  sprinkles(ctx, -180, -235, 360, 50, 120, 11, RAINBOW, 'rod', 1.4);
  for (const cx of [-80, 0, 80]) { line(ctx, cx, -240, cx, -300, 10, '#7cc8f5'); ellipse(ctx, cx, -315, 8, 14); ctx.fillStyle = '#ffcf3a'; ctx.fill(); }
  ctx.restore();
}
function sprinkleBox(ctx, x, y, s, lbl, col, rot = 0, cols = CHOC, kind = 'rod') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -90, -150, 180, 300, 14); fillStroke(ctx, col, 7);
  rrect(ctx, -70, -40, 140, 90, 10); fillStroke(ctx, '#ffffff', 5); sprinkles(ctx, -60, -30, 120, 70, 40, 5, cols, kind, 1.3);
  text(ctx, lbl, 0, -95, lbl.length > 7 ? 28 : 34, '#fff', INK, 6);
  rrect(ctx, -60, -170, 120, 26, 8); fillStroke(ctx, '#e8e4da', 5);
  ctx.restore();
}
function kitchenTable(ctx, t) {
  ctx.fillStyle = '#f4e8cc'; ctx.fillRect(-W, -H, W * 3, H * 3);
  rrect(ctx, 620, 330, 340, 380, 12); fillStroke(ctx, '#bfe6ff', 9); line(ctx, 790, 330, 790, 710, 7); line(ctx, 620, 520, 960, 520, 7);
  const g = ctx.createRadialGradient(790, 520, 30, 790, 520, 700); g.addColorStop(0, 'rgba(255,240,180,.55)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#c9a878'; ctx.fillRect(-200, 1500, W + 400, 1000);
}
function deskFront(ctx, y) { rrect(ctx, -40, y, W + 80, 40, 8); fillStroke(ctx, '#c98b4a', 7); ctx.fillStyle = '#a8784a'; ctx.fillRect(-40, y + 40, W + 80, 1200); line(ctx, -40, y + 40, W + 40, y + 40, 6); }
function office(ctx, t) {
  ctx.fillStyle = '#dfe6ee'; ctx.fillRect(-W, -H, W * 3, H * 3);
  for (let x = 40; x < W; x += 260) { rrect(ctx, x, 260, 200, 260, 8); fillStroke(ctx, '#bfe6ff', 6); }
  rrect(ctx, 760, 620, 240, 170, 10); fillStroke(ctx, '#2a2530', 6); ctx.fillStyle = '#7cc8f5'; ctx.fillRect(775, 635, 210, 140);
}
function lunchbox(ctx, x, y, s, open, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -60, 340, 120, 20); fillStroke(ctx, '#3fa35b', 7);
  if (open > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-160, -60, 320, 60); ctx.clip(); breadSlice(ctx, 0, -40, .9, 'choc', 1, 7); ctx.restore(); }
  if (open < .5) { ctx.save(); ctx.translate(-170, -60); ctx.rotate(-open * 1.2); rrect(ctx, 0, -30, 340, 34, 16); fillStroke(ctx, '#4cc36b', 7); ctx.restore(); }
  ctx.restore();
}
function sandwich(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const [dy, c] of [[0, '#f6e3b8'], [-14, '#7cd67c'], [-24, '#ff7a59'], [-36, '#f6e3b8']]) { ctx.beginPath(); ctx.moveTo(-70, dy + 30); ctx.lineTo(70, dy + 30); ctx.lineTo(0, dy - 50); ctx.closePath(); fillStroke(ctx, c, 5); } ctx.restore(); }
function thoughtCloud(ctx, x, y, w, h, k, drawIn) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.moveTo(Math.cos(a) * w * .5 + w * .14, Math.sin(a) * h * .5); ctx.arc(Math.cos(a) * w * .5, Math.sin(a) * h * .5, w * .14, 0, TAU); } ctx.ellipse(0, 0, w * .5, h * .5, 0, 0, TAU);
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, w * .5, h * .5, 0, 0, TAU); ctx.fill();
  drawIn(ctx);
  ctx.restore();
}
function grain(ctx, x, y, s, rot, col = '#5a3220') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -40 * s, -12 * s, 80 * s, 24 * s, 12 * s); fillStroke(ctx, col, 5 * s); ctx.fillStyle = 'rgba(255,255,255,.25)'; rrect(ctx, -30 * s, -8 * s, 50 * s, 6 * s, 3 * s); ctx.fill(); ctx.restore(); }
function beschuit(ctx, x, y, s, cols, seed) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 110, 40); fillStroke(ctx, '#d8a860', 6); ellipse(ctx, 0, -6, 96, 30); ctx.fillStyle = '#fff4d0'; ctx.fill(); ctx.save(); ellipse(ctx, 0, -6, 96, 30); ctx.clip(); sprinkles(ctx, -96, -36, 192, 60, 160, seed, cols, 'round', 1.3); ctx.restore(); ctx.restore(); }
function cradle(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-160, -120); ctx.lineTo(160, -120); ctx.lineTo(130, 0); ctx.lineTo(-130, 0); ctx.closePath(); fillStroke(ctx, '#e8d8b8', 7); ctx.beginPath(); ctx.arc(-150, -120, 90, Math.PI, Math.PI * 1.6); ctx.lineTo(-150, -120); fillStroke(ctx, '#e8d8b8', 7); ctx.beginPath(); ctx.arc(0, 10, 200, Math.PI * .2, Math.PI * .8); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, 40, -130, 34); fillStroke(ctx, '#fff', 5); ctx.restore(); }
function machine(ctx, x, y, s, t, col, running, n0 = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-120, -520); ctx.lineTo(120, -520); ctx.lineTo(60, -400); ctx.lineTo(-60, -400); ctx.closePath(); fillStroke(ctx, '#9aa6b8', 7); // hopper
  rrect(ctx, -200, -400, 400, 320, 20); fillStroke(ctx, '#6a7488', 8);
  for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(-90 + i * 180, -250); ctx.rotate(t * (running ? 4 : 0) * (i ? -1 : 1)); circle(ctx, 0, 0, 60); fillStroke(ctx, '#c9a24a', 6); for (let k = 0; k < 8; k++) { ctx.rotate(TAU / 8); rrect(ctx, -10, -78, 20, 22, 4); fillStroke(ctx, '#c9a24a', 4); } ctx.restore(); }
  rrect(ctx, 140, -140, 220, 50, 10); fillStroke(ctx, '#9aa6b8', 6); // chute
  if (running) for (let i = 0; i < 26; i++) { const ph = ((t * 1.4 + i / 26) % 1); const gx = 360 + ph * 160, gy = -115 + ph * ph * 110; if (gy > -12) continue; grain(ctx, gx + Math.sin(i) * 20, gy, .55, i + t * 4, col); }
  ctx.restore();
}
function cacaoSack(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -80); ctx.lineTo(60, -80); ctx.quadraticCurveTo(85, 0, 70, 60); ctx.lineTo(-70, 60); ctx.quadraticCurveTo(-85, 0, -60, -80); ctx.closePath(); fillStroke(ctx, '#c8a878', 6); text(ctx, 'CACAO', 0, -6, 26, '#6a3a22', INK, 0); ctx.restore(); }
function chipsBag2(ctx, x, y, s, lbl, col, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(s * sc, s * sc);
  ctx.beginPath(); ctx.moveTo(-110, -200); for (let i = 0; i <= 10; i++) ctx.lineTo(-110 + i * 22, -200 - (i % 2) * 14); ctx.lineTo(120, 160); for (let i = 0; i <= 10; i++) ctx.lineTo(110 - i * 22, 170 + (i % 2) * 14); ctx.closePath(); fillStroke(ctx, col, 7);
  rrect(ctx, -90, -60, 180, 70, 12); fillStroke(ctx, '#fff', 5); text(ctx, lbl, 0, -24, 32, INK, INK, 0);
  for (let i = 0; i < 3; i++) { ellipse(ctx, -50 + i * 50, 90, 34, 22, i); fillStroke(ctx, lbl === 'PAPRIKA' ? '#ff9a4a' : '#f6d36a', 5); }
  ctx.restore();
}
function hailSky(ctx, t, n = 80, seed = 3, area = [0, 0, W, H]) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a6270'); g.addColorStop(1, '#a8b0bc'); ctx.fillStyle = g; ctx.fillRect(area[0], area[1], area[2] - area[0], area[3] - area[1]);
  rainCloud(ctx, area[0] + 200, area[1] + 140, 160, 3, .8); rainCloud(ctx, area[2] - 200, area[1] + 200, 140, 5, .8);
}
function hailstones(ctx, t, n, seed, area, speed = 1600, r = 9) {
  const R = rng(seed); const [x0, y0, x1, y1] = area;
  for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), ph = R(); const y = y0 + ((ph * (y1 - y0) + t * speed * (.8 + R() * .4)) % (y1 - y0)); circle(ctx, x - (y - y0) * .08, y, r * (.7 + R() * .6)); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(80,90,110,.6)'; ctx.stroke(); }
}
