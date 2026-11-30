// ---------- props for "Waarom kan niemand stoppen met GTA 6?" (no real game imagery) ----------
const SANNE = { longHair: true, cols: { hair: '#8a4a2a', hairDk: '#6a3418', jacket: '#d65a8a', jacketDk: '#b8476f' }, noZip: true };
const SANNE_PJ = { longHair: true, cols: { hair: '#8a4a2a', hairDk: '#6a3418', jacket: '#9fc4f0', jacketDk: '#86aee0', leg: '#9fc4f0' }, noZip: true };
const MAM = { longHair: true, cols: { hair: '#6a5040', hairDk: '#4a3628', jacket: '#7a9a6a', jacketDk: '#5f7d52' }, cardigan: true, noZip: true };
function grade2(ctx, kind, t = 0) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (kind === 'tv') { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(95,120,230,.62)'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'screen'; const f = .25 + .05 * Math.sin(t * 9) + .04 * Math.sin(t * 23); const g = ctx.createRadialGradient(200, 900, 50, 200, 900, 900); g.addColorStop(0, `rgba(120,200,255,${f})`); g.addColorStop(1, 'rgba(120,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'grey') { ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,.55)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,205,215,.6)'; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'warm') { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,150,60,.5)'; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'sepia') { ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(160,110,60,.85)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,235,200,.9)'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
// VHS noise: scanlines, tracking band, jitter, timestamp
function vhs(ctx, t, label, strength = 1) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = .12 * strength; ctx.fillStyle = '#000'; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);
  const by = ((t * 380) % (H + 300)) - 150; ctx.globalAlpha = .35 * strength; const R = rng(Math.floor(t * 30) + 1);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = R() > .5 ? '#fff' : '#888'; ctx.fillRect(R() * W, by + R() * 70, 20 + R() * 160, 3); }
  ctx.globalAlpha = 1;
  if (label) { ctx.font = '700 54px Poppins'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 6; ctx.fillText(label, 70, 250); }
  ctx.restore();
}
// generic neon open-world game screen: sunset, palms, road, a couple in a car driving away
function gameScreen(ctx, x, y, w, h, t, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y);
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a1a5e'); g.addColorStop(.45, '#c8408a'); g.addColorStop(.62, '#ff9a4a'); g.addColorStop(.63, '#2a1840'); g.addColorStop(1, '#120a24');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const hz = h * .62; // horizon
  ctx.save(); ctx.beginPath(); ctx.arc(w / 2, hz, w * .2, Math.PI, 0); ctx.closePath(); ctx.clip(); const sg = ctx.createLinearGradient(0, hz - w * .2, 0, hz); sg.addColorStop(0, '#ffe36a'); sg.addColorStop(1, '#ff4f8a'); ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#c8408a'; for (let i = 0; i < 5; i++) ctx.fillRect(0, hz - w * .02 - i * w * .035, w, w * .008 + i * .002 * w); ctx.restore();
  // road with perspective lines
  ctx.fillStyle = '#1a1030'; ctx.beginPath(); ctx.moveTo(w * .47, hz); ctx.lineTo(w * .53, hz); ctx.lineTo(w * .95, h); ctx.lineTo(w * .05, h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3ef0ff'; ctx.lineWidth = Math.max(2, w * .006); ctx.beginPath(); ctx.moveTo(w * .47, hz); ctx.lineTo(w * .05, h); ctx.moveTo(w * .53, hz); ctx.lineTo(w * .95, h); ctx.stroke();
  for (let i = 0; i < 6; i++) { const p = ((i / 6 + t * .8) % 1); const yy = hz + (h - hz) * p * p; ctx.strokeStyle = `rgba(62,240,255,${p})`; ctx.beginPath(); ctx.moveTo(w / 2, yy); ctx.lineTo(w / 2, yy + (h - hz) * .04 * p); ctx.stroke(); }
  // palms
  const palmS = (px, sc) => { ctx.save(); ctx.translate(px, hz + 4); ctx.scale(sc, sc); ctx.fillStyle = '#0c0618'; ctx.fillRect(-4, -150, 8, 150); for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(0, -150); ctx.rotate(-Math.PI / 2 + (i - 2.5) * .5 + Math.sin(t * 2 + i) * .04); ctx.beginPath(); ctx.ellipse(40, 0, 45, 9, 0, 0, TAU); ctx.fill(); ctx.restore(); } ctx.restore(); };
  palmS(w * .12, w / 900); palmS(w * .25, w / 1300); palmS(w * .84, w / 950); palmS(w * .72, w / 1400);
  // the couple's car driving into the sunset
  if (o.car !== false) { const cs = w / 900 * (o.carScale || 1); const cy = hz + (h - hz) * .45;
    ctx.save(); ctx.translate(w / 2, cy); ctx.scale(cs, cs);
    rrect(ctx, -110, -50, 220, 60, 18); ctx.fillStyle = '#ff3e9e'; ctx.fill(); ctx.strokeStyle = '#ffe36a'; ctx.lineWidth = 4; ctx.stroke();
    rrect(ctx, -70, -95, 140, 50, 14); ctx.fillStyle = '#ff3e9e'; ctx.fill(); ctx.stroke();
    for (const sx of [-1, 1]) { circle(ctx, sx * 30, -78, 16); ctx.fillStyle = '#1a1030'; ctx.fill(); }
    line(ctx, -14, -70, 14, -70, 6, '#1a1030'); // holding hands
    for (const sx of [-1, 1]) { ellipse(ctx, sx * 80, 2, 22, 10); ctx.fillStyle = '#ff2a4a'; ctx.fill(); }
    ctx.restore(); }
  ctx.restore();
}
function flatTV(ctx, x, y, w, h, t, o = {}) {
  rrect(ctx, x - 14, y - 14, w + 28, h + 28, 14); fillStroke(ctx, '#15121a', 8);
  gameScreen(ctx, x, y, w, h, t, o);
  rrect(ctx, x + w / 2 - 50, y + h + 14, 100, 40, 6); fillStroke(ctx, '#15121a', 6);
}
function crtTV(ctx, x, y, w, h, t) {
  rrect(ctx, x - 40, y - 40, w + 80, h + 110, 30); fillStroke(ctx, '#6a6470', 8);
  ctx.save(); rrect(ctx, x, y, w, h, 40); ctx.clip(); gameScreen(ctx, x, y, w, h, t, { carScale: 1.2 }); ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let yy = y; yy < y + h; yy += 5) ctx.fillRect(x, yy, w, 2); ctx.restore();
  rrect(ctx, x, y, w, h, 40); fillStroke(ctx, null, 7);
  for (let i = 0; i < 3; i++) { circle(ctx, x + w - 30 - i * 40, y + h + 38, 12); fillStroke(ctx, '#3d3a45', 4); }
}
function consoleBox(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -120, -40, 240, 40, 12); fillStroke(ctx, '#16141a', 6); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-100, -32, 160, 6); circle(ctx, 95, -20, 5); ctx.fillStyle = '#5aff7a'; ctx.fill(); ctx.restore(); }
function tvStand(ctx, x, y, w) { rrect(ctx, x, y, w, 120, 10); fillStroke(ctx, '#5a4632', 7); line(ctx, x + w / 2, y + 10, x + w / 2, y + 110, 5, 'rgba(0,0,0,.3)'); }
function chipsBag(ctx, x, y, s, fill = 1, t = 0, open = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (.45 + .55 * fill));
  ctx.beginPath(); ctx.moveTo(-90, -230); ctx.lineTo(90, -230); ctx.quadraticCurveTo(110, -110, 95, 0); ctx.lineTo(-95, 0); ctx.quadraticCurveTo(-110, -110, -90, -230); ctx.closePath(); fillStroke(ctx, '#ffcc33', 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = '#e24b4b'; ctx.fillRect(-120, -170, 240, 70); ctx.restore();
  text(ctx, 'CHIPS', 0, -134, 50, '#fff', INK, 8);
  ellipse(ctx, 0, -60, 40, 26, .3); fillStroke(ctx, '#f6d36a', 5);
  if (open) { ctx.beginPath(); ctx.moveTo(-90, -230); for (let i = 0; i <= 8; i++) ctx.lineTo(-90 + i * 22.5, -230 - (i % 2) * 18); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function chip(ctx, x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.ellipse(0, 0, r, r * .75, 0, 0, TAU); fillStroke(ctx, '#f6d36a', r * .14); ctx.fillStyle = 'rgba(200,120,40,.35)'; circle(ctx, r * .3, -r * .2, r * .12); ctx.fill(); ctx.restore(); }
const PROPS4 = {
  controller: (c, p) => { c.save(); c.translate(p[0], p[1] + .01); rrect(c, -.07, -.025, .14, .05, .025); fillStroke(c, '#2a2530', .008); circle(c, -.035, 0, .01); circle(c, .035, 0, .01); c.fillStyle = '#7cc8f5'; c.fill(); c.restore(); },
  phone: P.phone, magnifier: P.magnifier,
};
function prop4(map) { return (c, k, p) => { if (map[k]) PROPS4[map[k]](c, p); }; }
function digitalClock(ctx, x, y, s, str, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -260, -110, 520, 220, 30); fillStroke(ctx, '#15121a', 10);
  ctx.shadowColor = '#ff3a3a'; ctx.shadowBlur = 20 + glow * 30; text(ctx, str, 0, 6, 150, '#ff3a3a', INK, 0); ctx.shadowBlur = 0;
  ctx.restore();
}
function confetti(ctx, x, y, t0, t, n = 40) {
  const k = t - t0; if (k < 0 || k > 2) return; const R = rng(77);
  for (let i = 0; i < n; i++) { const a = R() * TAU, sp = 300 + R() * 600; const px = x + Math.cos(a) * sp * k, py = y + Math.sin(a) * sp * k + 900 * k * k; ctx.save(); ctx.globalAlpha = clamp(2 - k * 1.2); ctx.translate(px, py); ctx.rotate(k * 10 + i); ctx.fillStyle = ['#ff3e9e', '#ffd84a', '#3ef0ff', '#7cd67c', '#b48cff'][i % 5]; ctx.fillRect(-10, -5, 20, 10); ctx.restore(); }
}
function yearPage(ctx, x, y, s, year) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -200, -180, 400, 340, 20); fillStroke(ctx, '#ffffff', 8); rrect(ctx, -200, -180, 400, 90, [20, 20, 0, 0]); fillStroke(ctx, '#d8443a', 8);
  for (const rx of [-110, 110]) { rrect(ctx, rx - 10, -205, 20, 50, 10); fillStroke(ctx, '#ccd3de', 5); }
  text(ctx, String(year), 0, 40, 120, INK, INK, 0); ctx.restore();
}
function room(ctx, era, t, o = {}) {
  // wall + floor, TV on the left, doorway on the right. Key content between y 520 and 1460.
  const old = era === 2013;
  ctx.fillStyle = old ? '#d9c49a' : '#2c3450'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (old) { ctx.fillStyle = 'rgba(160,120,70,.25)'; for (let x = -40; x < W + 80; x += 90) ctx.fillRect(x, -100, 34, H + 200); }
  ctx.fillStyle = old ? '#9a7048' : '#3a3040'; ctx.fillRect(-200, 1250, W + 400, 900); line(ctx, -200, 1250, W + 200, 1250, 6);
  // doorway
  rrect(ctx, 760, 560, 260, 690, 6); fillStroke(ctx, old ? '#f6efe0' : '#4a5270', 9); rrect(ctx, 790, 590, 200, 660, 4); fillStroke(ctx, old ? '#8a6a4a' : '#e8d9a8', 6);
  if (o.inDoor) drawGuy(ctx, Object.assign({ x: 890, y: 1255, s: 520, shadow: false }, o.inDoor));
  // tv
  if (old) { tvStand(ctx, 40, 1130, 420); crtTV(ctx, 90, 830, 300, 230, t); consoleBox(ctx, 250, 1185, .7); }
  else { tvStand(ctx, 30, 1130, 440); flatTV(ctx, 50, 790, 400, 240, t); }
  if (o.behind) drawGuy(ctx, o.behind);
  if (!old && o.sofa !== false) sofa(ctx, 560, 1420, .78);
  if (o.tim) drawGuy(ctx, o.tim);
  if (!old && o.chips !== false) chipsBag(ctx, 720, 1290, .55, o.chipsFill == null ? 1 : o.chipsFill, t);
}
function timSitting(x, y, s, finger, extra = {}, floorY = null) {
  // sitting, facing the tv on the left; seat at y, feet on floorY
  const oy = y + .39 * s; const fy = floorY == null ? -.12 : (floorY - oy) / s;
  return Object.assign({ x, y: oy, s, shadow: false, shoes: 'side', flip: -1, legs: { L: [-.045 + .174, fy, -1], R: [.045 + .174, fy, -1] },
    arms: finger ? { L: [-.18, -.5, 1], R: [.21, -.93, 1] } : { L: [-.18, -.5, 1], R: [-.06, -.5, -1] },
    face: { eyes: 'half', mouth: 'flat', turn: .7, look: [1, 0] } }, extra);
}
function brain(ctx, x, y, s, pct, t, blink = true) {
  // side view: cerebrum with folds, cerebellum at the back, brain stem
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const outline = () => { ctx.beginPath(); const n = 22;
    for (let i = 0; i <= n; i++) { const a = Math.PI * .92 + i / n * Math.PI * 1.25; const rx = 230, ry = 165; const wob = 1 + .045 * Math.sin(i * 2.7);
      const px = Math.cos(a) * rx * wob, py = Math.sin(a) * ry * wob - 10; if (!i) ctx.moveTo(px, py); else { const am = a - Math.PI * 1.25 / n / 2; ctx.quadraticCurveTo(Math.cos(am) * rx * 1.07, Math.sin(am) * ry * 1.07 - 10, px, py); } }
    ctx.quadraticCurveTo(170, 120, 60, 105); ctx.quadraticCurveTo(-60, 130, -150, 95); ctx.quadraticCurveTo(-235, 70, -228, 15); ctx.closePath(); };
  // brain stem + cerebellum (behind)
  ctx.beginPath(); ctx.moveTo(40, 90); ctx.quadraticCurveTo(70, 170, 50, 230); ctx.lineTo(10, 230); ctx.quadraticCurveTo(20, 160, -10, 100); ctx.closePath(); fillStroke(ctx, '#f3a3b5', 8);
  ctx.beginPath(); ctx.ellipse(120, 105, 95, 58, -.15, 0, TAU); fillStroke(ctx, '#f08aa4', 8);
  ctx.save(); ctx.beginPath(); ctx.ellipse(120, 105, 95, 58, -.15, 0, TAU); ctx.clip(); ctx.strokeStyle = 'rgba(150,40,70,.55)'; ctx.lineWidth = 5;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(30, 105 + i * 16); ctx.quadraticCurveTo(120, 95 + i * 16, 215, 110 + i * 16); ctx.stroke(); } ctx.restore();
  // cerebrum
  outline(); fillStroke(ctx, '#ffb3c7', 9);
  ctx.save(); outline(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-60, -90, 120, 40, -.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(190,70,100,.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  const R = rng(12);
  for (let k = 0; k < 16; k++) { // winding gyri
    const cx = -190 + R() * 380, cy = -140 + R() * 220, len = 70 + R() * 70, ang = R() * Math.PI;
    ctx.beginPath(); for (let j = 0; j <= 14; j++) { const u = j / 14 - .5; const px = cx + Math.cos(ang) * u * len - Math.sin(ang) * Math.sin(j * 1.3) * 14, py = cy + Math.sin(ang) * u * len + Math.cos(ang) * Math.sin(j * 1.3) * 14; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  // lateral fissure
  ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(150,40,70,.8)'; ctx.beginPath(); ctx.moveTo(-150, 60); ctx.quadraticCurveTo(-40, 20, 80, 0); ctx.quadraticCurveTo(110, -5, 130, -30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -175); ctx.quadraticCurveTo(30, -100, 0, -20); ctx.stroke();
  ctx.restore();
  outline(); fillStroke(ctx, null, 9);
  // loading bar
  rrect(ctx, -230, 260, 460, 70, 35); fillStroke(ctx, '#ffffff', 8);
  ctx.save(); rrect(ctx, -222, 268, 444 * clamp(pct / 100), 54, 27); ctx.fillStyle = '#4cc36b'; ctx.fill(); ctx.restore();
  const on = !blink || Math.sin(t * 8) > -.3; if (on) text(ctx, `${Math.round(pct)}%`, 0, 296, 46, INK, INK, 0);
  ctx.restore();
}
function gameMap(ctx, x, y, w, h, t, nBang, labels) {
  ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2, -h / 2, w, h, 24); fillStroke(ctx, '#1a2a5a', 9);
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 24); ctx.clip();
  ctx.fillStyle = '#2a5aa8'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(-w * .4, -h * .35); ctx.quadraticCurveTo(0, -h * .5, w * .38, -h * .3); ctx.quadraticCurveTo(w * .48, 0, w * .3, h * .38); ctx.quadraticCurveTo(0, h * .48, -w * .35, h * .32); ctx.quadraticCurveTo(-w * .5, 0, -w * .4, -h * .35); ctx.closePath(); fillStroke(ctx, '#3f8a5a', 8);
  ctx.strokeStyle = '#ff3e9e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const [a, b, c, d] of [[-.3, -.2, .3, .25], [-.25, .25, .25, -.25], [-.35, 0, .38, .05], [0, -.4, .05, .4]]) { ctx.beginPath(); ctx.moveTo(a * w, b * h); ctx.quadraticCurveTo(0, 0, c * w, d * h); ctx.stroke(); }
  ctx.restore();
  const R = rng(9);
  for (let i = 0; i < nBang; i++) { const bx = (R() - .5) * w * .7, by = (R() - .5) * h * .7; const k = clamp(nBang - i); ctx.save(); ctx.translate(bx, by - Math.abs(Math.sin(t * 5 + i)) * 10); ctx.scale(backOut(k), backOut(k)); circle(ctx, 0, 0, 34); fillStroke(ctx, '#ffd84a', 6); text(ctx, '!', 0, 2, 48, INK, INK, 0); ctx.restore(); }
  ctx.restore();
}
function speech(ctx, x, y, str, size, k, tail = -1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size; const h = size * 1.6;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.moveTo(tail * w * .2, h / 2 - 2); ctx.lineTo(tail * w * .2 + tail * 30, h / 2 + 40); ctx.lineTo(tail * w * .2 + tail * 60, h / 2 - 2); fillStroke(ctx, '#ffffff', 7);
  text(ctx, str, 0, 2, size, INK, INK, 0); ctx.restore();
}
