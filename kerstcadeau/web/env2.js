// ---------- Sinterklaas props ----------
const SINT = { robe: '#c8202f', hair: 'none', beard: true, hat: 'mitre', noZip: true, cols: { jacket: '#f4f1ea', jacketDk: '#ddd6c8' } };
function sint(o) { return Object.assign({}, SINT, o, { cols: Object.assign({}, SINT.cols, o.cols || {}) }); }
// crook staff held in a hand (prop callback)
function staffProp(side) {
  return (c, k, p) => { if (k !== side) return; c.save(); c.translate(p[0], p[1]);
    line(c, 0, .35, 0, -.42, .022, INK); line(c, 0, .35, 0, -.42, .012, '#e8b830');
    c.beginPath(); c.arc(.045, -.42, .045, Math.PI, Math.PI * 2.2); c.lineWidth = .022; c.strokeStyle = INK; c.stroke(); c.lineWidth = .012; c.strokeStyle = '#e8b830'; c.stroke(); c.restore(); };
}
function sea(ctx, y, t, col = '#3f8fd2', col2 = '#2a6aa8') {
  const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, col); g.addColorStop(1, col2); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-200, H + 200); for (let x = -200; x <= W + 200; x += 20) ctx.lineTo(x, y + Math.sin(x * .012 + t * 2) * 8); ctx.lineTo(W + 200, H + 200); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const R = rng(i + 5); const x = ((R() * 1400 + t * 40 * (R() + .5)) % 1400) - 150, yy = y + 40 + R() * (H - y); ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 25, yy - 10, x + 50, yy); ctx.stroke(); }
}
// 1850s paddle steamer; returns deck point. dir 1 = sailing right
function steamboat(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  ctx.rotate(Math.sin(t * 1.6) * .015 + (o.cough || 0) * Math.sin(t * 40) * .02);
  // smoke
  const sm = o.smoke == null ? 1 : o.smoke;
  for (let i = 0; i < 6; i++) { const ph = (t * .55 + i / 6) % 1;
    const px = 70 - ph * 260, py = -430 - ph * 300; puff(ctx, px, py, (40 + ph * 70) * sm * (o.bigSmoke || 1), t, o.smokeCol || '#cfd3da', i + 2, (1 - ph) * sm); }
  // funnel
  rrect(ctx, 40, -430, 60, 220, 8); fillStroke(ctx, '#2a2530', 7); ctx.fillStyle = '#d8443a'; ctx.fillRect(43, -425, 54, 30);
  // masts
  line(ctx, -230, -200, -230, -520, 10); line(ctx, 260, -200, 260, -460, 10);
  // flag on mast (red-white-blue, no text)
  for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#d8443a', '#ffffff', '#2f63c9'][i]; ctx.fillRect(-226, -520 + i * 22, 90 + Math.sin(t * 6 + i) * 6, 22); }
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-226, -520, 90, 66);
  // cabin
  rrect(ctx, -200, -260, 330, 80, 12); fillStroke(ctx, '#f4ead2', 7);
  ctx.fillStyle = '#7cc8f5'; for (let i = 0; i < 4; i++) { circle(ctx, -160 + i * 80, -220, 20); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); }
  // hull
  ctx.beginPath(); ctx.moveTo(-430, -190); ctx.lineTo(420, -190); ctx.quadraticCurveTo(400, -40, 300, 0); ctx.lineTo(-340, 0); ctx.quadraticCurveTo(-420, -60, -430, -190); ctx.closePath(); fillStroke(ctx, '#2c3a5a', 8);
  ctx.save(); ctx.clip(); ctx.fillStyle = '#c8202f'; ctx.fillRect(-500, -45, 1000, 60); ctx.fillStyle = '#f2c94c'; ctx.fillRect(-500, -190, 1000, 18); ctx.restore();
  // paddle box
  ctx.beginPath(); ctx.arc(-40, -150, 120, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#f2c94c', 8);
  ctx.save(); ctx.beginPath(); ctx.arc(-40, -150, 120, Math.PI, 0); ctx.closePath(); ctx.clip();
  for (let i = 0; i < 8; i++) { const a = Math.PI + (i + .5) / 8 * Math.PI; line(ctx, -40, -150, -40 + Math.cos(a) * 120, -150 + Math.sin(a) * 120, 6, '#b8871f'); }
  ctx.restore();
  ctx.restore();
  return [x + (o.dir || 1) * 230 * s, y - 190 * s];
}
// a tilted map card of the Mediterranean with a pin
function mapCard(ctx, x, y, w, k, t, labels = {}) {
  if (k <= 0) return;
  const sc = backOut(clamp(k)); ctx.save(); ctx.translate(x, y); ctx.rotate(-.05); ctx.scale(sc, sc);
  const h = w * .72;
  rrect(ctx, -w / 2, -h / 2, w, h, 18); fillStroke(ctx, '#8fd0f0', 8);
  const blob = (pts) => { ctx.beginPath(); pts.forEach(([u, v], i) => { const px = -w / 2 + u * w, py = -h / 2 + v * h; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath(); fillStroke(ctx, '#f2dca0', 5); };
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 18); ctx.clip();
  blob([[0, 0], [.75, 0], [.72, .2], [.55, .25], [.52, .32], [.47, .3], [.4, .22], [.3, .2], [.25, .26], [.15, .24], [0, .3]]); // europe
  blob([[0, .3], [.15, .26], [.19, .33], [.16, .48], [.05, .52], [0, .5]]); // iberia
  blob([[.38, .23], [.42, .26], [.48, .42], [.52, .5], [.48, .52], [.42, .4], [.37, .28]]); // italy
  blob([[.55, .3], [.6, .32], [.62, .45], [.58, .5], [.54, .4]]); // greece
  blob([[.64, .3], [.98, .28], [1, .44], [.9, .48], [.75, .5], [.66, .45], [.63, .38]]); // anatolia
  blob([[0, .7], [.4, .68], [.6, .76], [.75, .72], [1, .72], [1, 1], [0, 1]]); // north africa
  ctx.restore();
  rrect(ctx, -w / 2, -h / 2, w, h, 18); fillStroke(ctx, null, 8);
  for (const [name, [u, v, kk]] of Object.entries(labels)) { if (kk <= 0) continue; label(ctx, name, -w / 2 + u * w, -h / 2 + v * h, w * .07, kk, '#fff', name === 'Spanje' ? '#2f63c9' : '#d8443a'); }
  ctx.restore();
}
function pin(ctx, x, y, s, k) {
  if (k <= 0) return; const d = easeOut(clamp(k)); ctx.save(); ctx.translate(x, y - (1 - d) * 200); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-34, -50, -34, -72); ctx.arc(0, -72, 34, Math.PI, 0); ctx.quadraticCurveTo(34, -50, 0, 0); ctx.closePath(); fillStroke(ctx, '#d8443a', 6);
  circle(ctx, 0, -74, 12); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
}
function candy(ctx, x, y, r, kind, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const cols = ['#ff6b9a', '#ffd84a', '#7cd67c', '#7cc8f5', '#b48cff'];
  if (kind % 3 === 0) { // wrapped sweet
    ctx.beginPath(); ctx.moveTo(-r * 1.8, -r * .6); ctx.lineTo(-r * .8, 0); ctx.lineTo(-r * 1.8, r * .6); ctx.closePath(); fillStroke(ctx, cols[kind % 5], r * .14);
    ctx.beginPath(); ctx.moveTo(r * 1.8, -r * .6); ctx.lineTo(r * .8, 0); ctx.lineTo(r * 1.8, r * .6); ctx.closePath(); fillStroke(ctx, cols[kind % 5], r * .14);
    circle(ctx, 0, 0, r); fillStroke(ctx, cols[kind % 5], r * .14);
  } else if (kind % 3 === 1) { // lollipop
    line(ctx, 0, 0, 0, r * 2.4, r * .25, '#fff'); circle(ctx, 0, 0, r); fillStroke(ctx, cols[kind % 5], r * .14);
    ctx.beginPath(); ctx.arc(0, 0, r * .55, 0, Math.PI * 1.4); ctx.lineWidth = r * .18; ctx.strokeStyle = '#fff'; ctx.stroke();
  } else { // chocolate letter-ish block (plain, no text)
    rrect(ctx, -r * .8, -r * 1.1, r * 1.6, r * 2.2, r * .25); fillStroke(ctx, '#7a4a2a', r * .14);
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-r * .6, -r * .9, r * .3, r * 1.6);
  }
  ctx.restore();
}
function candyShop(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -420, -900, 840, 900, 10); fillStroke(ctx, '#f3d9a6', 8);
  // awning
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-440 + i * 110, -760); ctx.lineTo(-330 + i * 110, -760); ctx.lineTo(-330 + i * 110, -660); ctx.quadraticCurveTo(-385 + i * 110, -620, -440 + i * 110, -660); ctx.closePath(); fillStroke(ctx, i % 2 ? '#ffffff' : '#e24b4b', 6); }
  rrect(ctx, -300, -880, 600, 100, 20); fillStroke(ctx, '#e8b830', 7); text(ctx, 'DULCES', 0, -828, 72, '#fff', INK, 12);
  // window with jars
  rrect(ctx, -380, -600, 760, 330, 12); fillStroke(ctx, '#bfe6ff', 7);
  for (let i = 0; i < 5; i++) { const jx = -300 + i * 150; rrect(ctx, jx - 50, -540, 100, 210, 20); fillStroke(ctx, 'rgba(255,255,255,.55)', 5); for (let k = 0; k < 6; k++) { circle(ctx, jx - 25 + (k % 2) * 50, -360 - Math.floor(k / 2) * 45, 20); fillStroke(ctx, ['#ff6b9a', '#ffd84a', '#7cd67c', '#7cc8f5', '#b48cff'][(i + k) % 5], 4); } rrect(ctx, jx - 40, -560, 80, 26, 8); fillStroke(ctx, '#e24b4b', 5); }
  rrect(ctx, -420, -260, 840, 30, 6); fillStroke(ctx, '#c98b4a', 6);
  ctx.restore();
}
function basket(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 7; i++) candy(ctx, -60 + i * 20, -40 - (i % 3) * 18 + Math.sin(t * 3 + i) * 3, 16, i, i * .7);
  ctx.beginPath(); ctx.arc(0, -40, 85, Math.PI, 0); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-95, -40); ctx.lineTo(95, -40); ctx.lineTo(75, 50); ctx.lineTo(-75, 50); ctx.closePath(); fillStroke(ctx, '#c98b4a', 7);
  ctx.strokeStyle = 'rgba(80,40,10,.5)'; ctx.lineWidth = 4; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 35, -40); ctx.lineTo(i * 28, 50); ctx.stroke(); }
  ctx.restore();
}
function sack(ctx, x, y, s, fill = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (.7 + fill * .3));
  ctx.beginPath(); ctx.moveTo(-40, -150); ctx.quadraticCurveTo(-130, -80, -110, 0); ctx.quadraticCurveTo(0, 30, 110, 0); ctx.quadraticCurveTo(130, -80, 40, -150); ctx.closePath(); fillStroke(ctx, '#b8875a', 7);
  line(ctx, -45, -150, 45, -150, 10, INK); ctx.fillStyle = 'rgba(60,30,10,.15)'; ellipse(ctx, 40, -50, 50, 70); ctx.fill();
  ctx.restore();
}
function signpost(ctx, x, y, s, txt, col = '#2f63c9') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -14, -520, 28, 520, 6); fillStroke(ctx, '#8a6a4a', 7);
  ctx.beginPath(); ctx.moveTo(-200, -520); ctx.lineTo(160, -520); ctx.lineTo(220, -460); ctx.lineTo(160, -400); ctx.lineTo(-200, -400); ctx.closePath(); fillStroke(ctx, col, 8);
  text(ctx, txt, -10, -458, 70, '#fff', INK, 10);
  ctx.restore();
}
function church(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -220, -380, 440, 380, 6); fillStroke(ctx, '#f6e7c6', 7);
  ctx.beginPath(); ctx.arc(0, -380, 150, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#e0a46a', 7);
  line(ctx, 0, -530, 0, -620, 8); line(ctx, -30, -590, 30, -590, 8);
  ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-60, -150); ctx.arc(0, -150, 60, Math.PI, 0); ctx.lineTo(60, 0); ctx.closePath(); fillStroke(ctx, '#8a5a3a', 6);
  for (const wx of [-150, 150]) { ctx.beginPath(); ctx.moveTo(wx - 30, -180); ctx.lineTo(wx - 30, -260); ctx.arc(wx, -260, 30, Math.PI, 0); ctx.lineTo(wx + 30, -180); ctx.closePath(); fillStroke(ctx, '#7cc8f5', 5); }
  ctx.restore();
}
function oldHouses(ctx, baseY, s, seed = 3) {
  const R = rng(seed); let x = -60;
  while (x < W + 60) { const w = (150 + R() * 90) * s, h = (180 + R() * 160) * s; rrect(ctx, x, baseY - h, w, h, 4); fillStroke(ctx, ['#f6e7c6', '#f0d3a2', '#ffffff', '#ead8b8'][Math.floor(R() * 4)], 6);
    ctx.fillStyle = '#7cc8f5'; for (let i = 0; i < 2; i++) { rrect(ctx, x + w * (.2 + i * .4), baseY - h * .75, w * .22, h * .22, 6); ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); } x += w + 8 * s; }
}
function palm(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-30, -200, 10, -400); ctx.lineTo(30, -400); ctx.quadraticCurveTo(0, -200, 14, 0); ctx.closePath(); fillStroke(ctx, '#a8784a', 6);
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .55 + Math.sin(t * 1.5 + i) * .05; ctx.beginPath(); ctx.moveTo(20, -400); ctx.quadraticCurveTo(20 + Math.cos(a) * 120, -400 + Math.sin(a) * 120 - 40, 20 + Math.cos(a) * 220, -400 + Math.sin(a) * 160 + 60); ctx.quadraticCurveTo(20 + Math.cos(a) * 110, -400 + Math.sin(a) * 90, 20, -400); fillStroke(ctx, '#5fb35a', 6); }
  ctx.restore();
}
// candle-lit study
function candle(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(0, -130, 10, 0, -130, 420); g.addColorStop(0, 'rgba(255,210,120,.55)'); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g; ctx.fillRect(-450, -560, 900, 900);
  rrect(ctx, -30, -110, 60, 110, 8); fillStroke(ctx, '#fff6e0', 6); ellipse(ctx, 0, 0, 70, 16); fillStroke(ctx, '#c9a24a', 6);
  const fl = 1 + Math.sin(t * 23) * .08 + Math.sin(t * 37) * .05;
  ctx.beginPath(); ctx.moveTo(0, -112); ctx.quadraticCurveTo(-22, -140, 0, -112 - 60 * fl); ctx.quadraticCurveTo(22, -140, 0, -112); fillStroke(ctx, '#ffcf3a', 4);
  ellipse(ctx, 0, -135, 8, 14 * fl); ctx.fillStyle = '#fff3b0'; ctx.fill();
  ctx.restore();
}
// open picture book (top-ish view), k = 0 closed .. 1 open
function book(ctx, x, y, s, k, t, page) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const o = ease(clamp(k));
  rrect(ctx, -330 * (.5 + o * .5), -220, 660 * (.5 + o * .5), 440, 16); fillStroke(ctx, '#8a2a2a', 8);
  if (o > .05) {
    for (const sd of [-1, 1]) { ctx.save(); ctx.scale(sd < 0 ? o : 1, 1); rrect(ctx, sd < 0 ? -310 : 0, -200, 310, 400, 8); fillStroke(ctx, '#fbf3df', 6); ctx.restore(); }
    line(ctx, 0, -200, 0, 200, 6, 'rgba(34,28,34,.4)');
    if (page) page(ctx, o);
  } else { ctx.fillStyle = '#e8b830'; rrect(ctx, -100, -60, 200, 40, 8); ctx.fill(); }
  ctx.restore();
}
function note(ctx, x, y, s, rot = 0, col = '#ffd84a') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line(ctx, 18, 0, 18, -70, 9); line(ctx, 18, -70, 50, -55, 9);
  ellipse(ctx, 0, 0, 24, 17, -.4); fillStroke(ctx, col, 6);
  ctx.restore();
}
function fireplace(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -280, -700, 560, 700, 8); fillStroke(ctx, '#b5574a', 8);
  ctx.strokeStyle = 'rgba(60,20,20,.35)'; ctx.lineWidth = 4; for (let r = 0; r < 12; r++) for (let c = 0; c < 5; c++) ctx.strokeRect(-280 + c * 112 + (r % 2) * 56, -700 + r * 58, 112, 58);
  rrect(ctx, -330, -420, 660, 50, 10); fillStroke(ctx, '#8a5a3a', 7);
  ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-170, -230); ctx.arc(0, -230, 170, Math.PI, 0); ctx.lineTo(170, 0); ctx.closePath(); fillStroke(ctx, '#2a1e22', 7);
  for (let i = 0; i < 3; i++) { const f = 1 + Math.sin(t * 15 + i * 2) * .12; ctx.beginPath(); ctx.moveTo(-80 + i * 80, -20); ctx.quadraticCurveTo(-120 + i * 80, -90 * f, -80 + i * 80, -150 * f); ctx.quadraticCurveTo(-40 + i * 80, -90 * f, -80 + i * 80, -20); fillStroke(ctx, i === 1 ? '#ffcf3a' : '#ff8a3a', 5); }
  rrect(ctx, -150, -40, 300, 40, 10); fillStroke(ctx, '#7a4a2a', 6);
  ctx.restore();
}
function questionMark(ctx, x, y, s, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 4) * 8); const sc = backOut(clamp(k)); ctx.scale(sc * s, sc * s); ctx.rotate(Math.sin(t * 3) * .08);
  text(ctx, '?', 0, 0, 260, '#ffd84a', INK, 22); ctx.restore();
}
function drone(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const ax of [-260, 260]) {
    line(ctx, 0, 0, ax, -40, 22); line(ctx, 0, 0, ax, -40, 10, '#d7dde6');
    rrect(ctx, ax - 10, -90, 20, 50, 6); fillStroke(ctx, '#3d4660', 5);
    const blur = Math.abs(Math.sin(t * 50)); ellipse(ctx, ax, -92, 120, 14 + blur * 4); ctx.fillStyle = 'rgba(200,210,225,.6)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  }
  rrect(ctx, -220, -20, 440, 60, 22); fillStroke(ctx, '#f4f4f6', 7);
  circle(ctx, 0, 45, 22); fillStroke(ctx, '#2a2530', 5); circle(ctx, 180, 10, 8); ctx.fillStyle = '#ff5a5a'; ctx.fill();
  ctx.restore();
}
function gift(ctx, x, y, w, h, col, rib = '#ffd84a') {
  rrect(ctx, x - w / 2, y - h, w, h, 6); fillStroke(ctx, col, 5);
  ctx.fillStyle = rib; ctx.fillRect(x - 7, y - h, 14, h); ctx.fillRect(x - w / 2, y - h * .55 - 7, w, 14);
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(x - w / 2, y - h, w, h);
  ctx.beginPath(); ctx.ellipse(x - 16, y - h - 8, 18, 10, .4, 0, TAU); ctx.ellipse(x + 16, y - h - 8, 18, 10, -.4, 0, TAU); fillStroke(ctx, rib, 4);
}
function roofs(ctx, baseY, s, colA, colB, win, seed = 6) {
  const R = rng(seed); let x = -80;
  while (x < W + 80) { const w = (170 + R() * 80) * s, h = (220 + R() * 200) * s;
    ctx.beginPath(); ctx.moveTo(x, baseY); ctx.lineTo(x, baseY - h); ctx.lineTo(x + w / 2, baseY - h - w * .55); ctx.lineTo(x + w, baseY - h); ctx.lineTo(x + w, baseY); ctx.closePath(); fillStroke(ctx, R() > .5 ? colA : colB, 6);
    rrect(ctx, x + w * .65, baseY - h - w * .45, w * .14, w * .3, 4); fillStroke(ctx, colB, 5);
    ctx.fillStyle = win; for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { rrect(ctx, x + w * (.2 + c * .38), baseY - h + 30 * s + r * 90 * s, w * .22, 50 * s, 5); ctx.fill(); }
    x += w; }
}
function quay(ctx, y, col = '#8a7c68') {
  ctx.fillStyle = col; ctx.fillRect(-200, y, W + 400, 700); line(ctx, -200, y, W + 200, y, 7);
  ctx.strokeStyle = 'rgba(30,20,20,.25)'; ctx.lineWidth = 4; for (let x = -200; x < W + 200; x += 120) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 60); ctx.stroke(); }
  for (const bx of [140, 940]) { rrect(ctx, bx - 22, y - 70, 44, 75, 14); fillStroke(ctx, '#3d3a45', 6); }
}
