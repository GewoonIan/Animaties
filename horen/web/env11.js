// ---------- props for "Waarom hoort hij je niet?" (no brand logos) ----------
function plank(ctx, x, y, w, h, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, 4); fillStroke(ctx, '#e8c89a', 5); ctx.strokeStyle = 'rgba(140,90,40,.35)'; ctx.lineWidth = 3; for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-w / 2 + 10, -h / 2 + i * h / 3); ctx.quadraticCurveTo(0, -h / 2 + i * h / 3 + 6, w / 2 - 10, -h / 2 + i * h / 3); ctx.stroke(); } for (const sx of [-1, 1]) { circle(ctx, sx * (w / 2 - 18), 0, 5); ctx.fillStyle = '#8a5a3a'; ctx.fill(); } ctx.restore(); }
function screwBag(ctx, x, y, s, lbl) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -40, -50, 80, 100, 8); fillStroke(ctx, 'rgba(230,240,255,.85)', 4); for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(-22 + (i % 3) * 22, -10 + Math.floor(i / 3) * 30); ctx.rotate(i); line(ctx, 0, -10, 0, 10, 4, '#8a96a8'); circle(ctx, 0, -12, 5); ctx.fillStyle = '#8a96a8'; ctx.fill(); ctx.restore(); } text(ctx, lbl, 0, -36, 24, INK, INK, 0); ctx.restore(); }
function kitBox(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -110, 340, 110, 6); fillStroke(ctx, '#c8a878', 6); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; ctx.strokeRect(-160, -100, 120, 90); text(ctx, 'BOUWPAKKET', 60, -55, 30, '#6a4a2a', INK, 0); ctx.restore(); }
// instruction sheet: a simple cabinet drawing with letters
function manual(ctx, x, y, w, h, rot = 0, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); fillStroke(ctx, '#ffffff', 5);
  ctx.strokeStyle = '#3d4660'; ctx.lineWidth = 3; ctx.strokeRect(-w * .3, -h * .32, w * .45, h * .6); ctx.beginPath(); ctx.moveTo(-w * .3, -h * .32); ctx.lineTo(-w * .15, -h * .42); ctx.lineTo(w * .3, -h * .42); ctx.lineTo(w * .15, -h * .32); ctx.moveTo(w * .3, -h * .42); ctx.lineTo(w * .3, h * .18); ctx.lineTo(w * .15, h * .28); ctx.stroke();
  ctx.font = `700 ${h * .08}px Poppins`; ctx.fillStyle = '#d8443a'; ctx.textAlign = 'center'; ctx.fillText('B', -w * .38, -h * .05); ctx.fillText('C', w * .38, -h * .1);
  if (hl > 0) { ctx.save(); ctx.globalAlpha = hl; ctx.setLineDash([8, 6]); ctx.strokeStyle = '#d8443a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w * .34, -h * .07); ctx.quadraticCurveTo(0, -h * .3, w * .34, -h * .12); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function bubble(ctx, x, y, r, txt, col = '#ffb3d0') { circle(ctx, x, y, r); fillStroke(ctx, col, r * .1); if (txt) text(ctx, txt, x, y + 2, r * .55, INK, INK, 0); }
function paperPlane(ctx, x, y, s, rot, lbl) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(120, 0); ctx.lineTo(-100, -60); ctx.lineTo(-60, 0); ctx.lineTo(-100, 60); ctx.closePath(); fillStroke(ctx, '#ffffff', 6); line(ctx, 120, 0, -60, 0, 4); if (lbl) { ctx.save(); ctx.rotate(0); text(ctx, lbl, -10, -24, 34, '#d8443a', INK, 0); ctx.restore(); } ctx.restore(); }
function blueprintBg(ctx) {
  ctx.fillStyle = '#1d4e89'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, -100); ctx.lineTo(x, H + 100); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(-100, y); ctx.lineTo(W + 100, y); ctx.stroke(); }
}
// cross-section of a head in white blueprint lines: eyes + ears both hang on one battery
function brainBattery(ctx, x, y, s, charge, eyeGlow, earDim, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.stroke();
  ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.arc(0, 0, 330, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  // eyes (front) and ears (sides)
  for (const ex of [-90, 90]) { ctx.beginPath(); ctx.ellipse(ex, -60, 50, 34, 0, 0, TAU); ctx.fillStyle = `rgba(255,240,140,${.25 + eyeGlow * .7})`; ctx.fill(); ctx.stroke(); circle(ctx, ex, -60, 14); ctx.fillStyle = '#fff'; ctx.fill(); }
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 300, 10, 34, 60, 0, 0, TAU); ctx.fillStyle = '#1d4e89'; ctx.fill(); ctx.stroke(); circle(ctx, sx * 300, -100, 22); ctx.fillStyle = `rgba(255,220,120,${clamp(1 - earDim)})`; ctx.fill(); ctx.stroke(); }
  // battery
  rrect(ctx, -70, 90, 140, 200, 14); ctx.stroke(); rrect(ctx, -26, 72, 52, 18, 5); ctx.stroke();
  const lvl = clamp(charge); ctx.fillStyle = lvl > .4 ? '#7cd67c' : '#ffb03a'; ctx.fillRect(-58, 278 - 176 * lvl, 116, 176 * lvl);
  // wires from battery to eyes and ears
  ctx.lineWidth = 4; ctx.globalAlpha = .9;
  for (const ex of [-90, 90]) { ctx.beginPath(); ctx.moveTo(0, 90); ctx.quadraticCurveTo(ex * .5, 20, ex, -26); ctx.stroke(); }
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 70, 190); ctx.quadraticCurveTo(sx * 200, 190, sx * 280, 60); ctx.stroke(); }
  // energy dots flowing to the eyes
  for (let i = 0; i < 6; i++) { const ph = (t * 1.5 + i / 6) % 1; for (const ex of [-90, 90]) { const px = lerp(0, ex, ph), py = lerp(90, -26, ph) - Math.sin(ph * Math.PI) * 40; circle(ctx, px, py, 7); ctx.fillStyle = '#ffe066'; ctx.fill(); } }
  ctx.restore();
}
function carScene(ctx, t, vol) {
  sky(ctx, ['#9fd3f5', '#e8f6ff']);
  const off = (t * 160) % 260; for (let i = -1; i < 6; i++) { const x = i * 260 - off; rrect(ctx, x, 560, 230, 360, 6); fillStroke(ctx, ['#e0a46a', '#c98b4a', '#f0d3a2'][((i % 3) + 3) % 3], 6); rrect(ctx, x + 85, 760, 60, 160, 6); fillStroke(ctx, '#7a4a2a', 5); rrect(ctx, x + 70, 700, 90, 44, 8); fillStroke(ctx, '#fff', 4); text(ctx, String(20 + (i + Math.floor(t * 160 / 260)) * 2), x + 115, 724, 30, INK, INK, 0); }
  ctx.fillStyle = '#8a8f99'; ctx.fillRect(-200, 920, W + 400, 200);
  // car interior frame
  ctx.fillStyle = '#2a2530'; ctx.fillRect(-200, 1100, W + 400, 900); rrect(ctx, -100, 360, W + 200, 760, 60); ctx.lineWidth = 60; ctx.strokeStyle = '#2a2530'; ctx.stroke();
  rrect(ctx, 150, 1180, 780, 120, 20); fillStroke(ctx, '#3d4660', 6);
  // radio + volume bar + knob
  rrect(ctx, 600, 1200, 280, 80, 12); fillStroke(ctx, '#1a1a22', 5); for (let i = 0; i < 10; i++) { rrect(ctx, 620 + i * 24, 1260 - i * 4, 16, 10 + i * 4, 3); ctx.fillStyle = i < vol * 10 ? '#7cd67c' : '#3d4660'; ctx.fill(); }
  ctx.save(); ctx.translate(560, 1240); ctx.rotate(-2 + vol * 3); circle(ctx, 0, 0, 34); fillStroke(ctx, '#9aa6b8', 5); line(ctx, 0, 0, 0, -28, 6); ctx.restore();
  if (vol > .5) for (let i = 0; i < 3; i++) note(ctx, 760 + i * 60, 1150 - ((t * 120 + i * 40) % 120), .6, 0, '#ffd84a');
}
function voiceWallpaper(ctx, k, t) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k);
  for (let y = 0; y < H; y += 150) for (let x = ((y / 150) % 2) * 90; x < W; x += 180) { ctx.save(); ctx.translate(x, y); rrect(ctx, -50, -30, 100, 60, 26); ctx.fillStyle = 'rgba(214,90,138,.35)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, 28); ctx.lineTo(0, 44); ctx.lineTo(10, 28); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function frietzak(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (let i = 0; i < 7; i++) { rrect(ctx, -46 + i * 14, -120 - (i % 3) * 16, 14, 90, 4); fillStroke(ctx, '#ffd84a', 3); } ctx.beginPath(); ctx.moveTo(-60, -60); ctx.lineTo(60, -60); ctx.lineTo(0, 90); ctx.closePath(); fillStroke(ctx, '#ffffff', 5); ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 3; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-60 + i * 30, -60); ctx.lineTo(0, 90); ctx.stroke(); } ctx.restore(); }
function halfCabinet(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -90, -150, 180, 300, 6); fillStroke(ctx, '#e8c89a', 6); line(ctx, -90, -10, 90, -10, 5); rrect(ctx, -70, -130, 140, 100, 4); fillStroke(ctx, '#f4ddb8', 4); ctx.restore(); }
function kitchenBg(ctx, x0) { rrect(ctx, x0, 900, 1200, 600, 6); fillStroke(ctx, '#eef0e6', 6); for (let i = 0; i < 3; i++) { rrect(ctx, x0 + 40 + i * 180, 930, 160, 200, 8); fillStroke(ctx, '#9fc4a8', 5); } rrect(ctx, x0, 1260, 600, 30, 5); fillStroke(ctx, '#e8e4da', 5); ctx.fillStyle = '#9fc4a8'; ctx.fillRect(x0, 1290, 600, 210); }
