// ---------- props for "Waarom komt Sinterklaas uit Spanje?" (Sint only as a silhouette; no brand names) ----------
function orange(ctx, x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circle(ctx, 0, 0, r); fillStroke(ctx, '#ff9a2a', r * .12); ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, -r * .35, -r * .35, r * .25, r * .14, -.6); ctx.fill(); ctx.beginPath(); ctx.ellipse(r * .1, -r * 1.05, r * .3, r * .14, -.4, 0, TAU); fillStroke(ctx, '#4cc36b', r * .08); ctx.restore(); }
function mandarin(ctx, x, y, r, rot = 0, sticker = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ellipse(ctx, 0, 0, r, r * .85); fillStroke(ctx, '#ff8a1a', r * .1);
  ctx.fillStyle = 'rgba(160,70,0,.25)'; for (let i = 0; i < 14; i++) { circle(ctx, Math.cos(i * 2.3) * r * .6, Math.sin(i * 1.7) * r * .5, r * .03); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, -r * .35, -r * .3, r * .25, r * .12, -.6); ctx.fill();
  if (sticker > 0) { ctx.save(); ctx.scale(Math.max(.05, sticker), 1); ellipse(ctx, 0, r * .05, r * .55, r * .3); fillStroke(ctx, '#ffffff', r * .06); text(ctx, 'SPANJE', 0, r * .07, r * .22, '#d8443a', INK, 0); ctx.restore(); }
  else { circle(ctx, 0, -r * .82, r * .1); ctx.fillStyle = '#4a7a2a'; ctx.fill(); }
  ctx.restore();
}
function fruitStall(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, -230, 0, -230, -420, 14); line(ctx, 230, 0, 230, -420, 14);
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-260 + i * 87, -440); ctx.lineTo(-173 + i * 87, -440); ctx.lineTo(-173 + i * 87, -380); ctx.quadraticCurveTo(-216 + i * 87, -350, -260 + i * 87, -380); ctx.closePath(); fillStroke(ctx, i % 2 ? '#ffd84a' : '#e24b4b', 6); }
  rrect(ctx, -250, -170, 500, 70, 8); fillStroke(ctx, '#a8784a', 7); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(-240, -100, 480, 100); line(ctx, -240, -100, 240, -100, 5);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9 - r; c++) orange(ctx, -200 + c * 50 + r * 25, -185 - r * 40, 26, c);
  ctx.restore();
}
function marketStreet(ctx, t) {
  sky(ctx, ['#5fb3f0', '#ffe6b8']); sunDisc(ctx, 880, 260, 80, t, false);
  const R = rng(8); let x = -40; while (x < W + 40) { const w = 170 + R() * 80, h = 380 + R() * 220; rrect(ctx, x, 1200 - h, w, h, 6); fillStroke(ctx, ['#fff6e0', '#f6d8a8', '#ffe0c0'][Math.floor(R() * 3)], 6); for (let i = 0; i < 2; i++) { rrect(ctx, x + w * (.22 + i * .38), 1200 - h + 60, w * .2, 80, 30); fillStroke(ctx, '#7cc8f5', 4); rrect(ctx, x + w * (.18 + i * .38), 1200 - h + 140, w * .28, 14, 4); fillStroke(ctx, '#8a5a3a', 3); } x += w + 6; }
  ctx.fillStyle = '#e0c8a0'; ctx.fillRect(-200, 1200, W + 400, 1000); line(ctx, -200, 1200, W + 200, 1200, 6);
  ctx.strokeStyle = 'rgba(120,90,60,.25)'; ctx.lineWidth = 3; for (let y = 1230; y < 1700; y += 40) for (let xx = (y / 40 % 2) * 40; xx < W; xx += 80) ctx.strokeRect(xx, y, 80, 40);
}
function silhouetteWalk(ctx, x, y, s, t, basketFill = 0) {
  ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(t * 6)) * 8 * s); nicolaasSil(ctx, 0, 0, s, 0);
  ctx.save(); ctx.translate(90 * s, -200 * s); ctx.scale(s, s); ctx.fillStyle = '#121622';
  ctx.beginPath(); ctx.arc(0, -40, 70, Math.PI, 0); ctx.lineWidth = 10; ctx.strokeStyle = '#121622'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-80, -40); ctx.lineTo(80, -40); ctx.lineTo(62, 40); ctx.lineTo(-62, 40); ctx.closePath(); ctx.fill();
  for (let i = 0; i < Math.round(5 * basketFill); i++) orange(ctx, -50 + i * 25, -50 - (i % 2) * 14, 18, i);
  ctx.restore(); ctx.restore();
}
function horse(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const lx of [-70, -40, 50, 80]) { rrect(ctx, lx - 9, -40, 18, 110, 8); fillStroke(ctx, '#f4f1ea', 5); }
  ellipse(ctx, 0, -60, 120, 55); fillStroke(ctx, '#f4f1ea', 6);
  ctx.beginPath(); ctx.moveTo(90, -90); ctx.lineTo(150, -190); ctx.lineTo(200, -170); ctx.lineTo(150, -70); ctx.closePath(); fillStroke(ctx, '#f4f1ea', 6);
  ellipse(ctx, 190, -170, 40, 24, .3); fillStroke(ctx, '#f4f1ea', 6); circle(ctx, 190, -178, 5); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.moveTo(135, -190); ctx.quadraticCurveTo(110, -150, 95, -100); ctx.lineWidth = 14; ctx.strokeStyle = '#c9c4bd'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-118, -70); ctx.quadraticCurveTo(-170, -40, -150, 20); ctx.lineWidth = 12; ctx.stroke();
  ctx.restore();
}
function movingVan(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -300, 360, 260, 12); fillStroke(ctx, '#f4f1ea', 7); rrect(ctx, 100, -200, 140, 160, 14); fillStroke(ctx, '#7cc8f5', 7); ctx.fillStyle = '#2a2530'; ctx.fillRect(-250, -290, 20, 240); for (const wx of [-170, 170]) { circle(ctx, wx, -40, 40); fillStroke(ctx, '#2a2530', 6); } ctx.restore(); }
function oldPaper(ctx, x, y, w, h, k, lines) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-.04); const sc = .9 + .1 * easeOut(clamp(k)); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 2);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); for (let i = 0; i <= 10; i++) ctx.lineTo(-w / 2 + i * w / 10, -h / 2 + Math.sin(i * 2.1) * 8); for (let i = 0; i <= 10; i++) ctx.lineTo(w / 2 + Math.sin(i * 1.7) * 8, -h / 2 + i * h / 10); for (let i = 0; i <= 10; i++) ctx.lineTo(w / 2 - i * w / 10, h / 2 + Math.sin(i * 1.3) * 8); ctx.closePath(); fillStroke(ctx, '#f2e2b8', 6);
  ctx.fillStyle = 'rgba(140,100,50,.12)'; for (let i = 0; i < 8; i++) { ellipse(ctx, (i * 97 % w) - w / 2, (i * 61 % h) - h / 2, 40, 24); ctx.fill(); }
  ctx.font = 'italic 600 60px serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#4a3018';
  lines.forEach((ln, i) => { const lk = clamp(k * 3 - i); if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.fillText(ln, 0, -h / 2 + 110 + i * 95); ctx.restore(); } });
  ctx.restore();
}
function anchor(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, 120); ctx.moveTo(-70, -90); ctx.lineTo(70, -90); ctx.moveTo(-120, 40); ctx.quadraticCurveTo(-110, 140, 0, 140); ctx.quadraticCurveTo(110, 140, 120, 40); ctx.stroke();
  ctx.strokeStyle = '#7a8a9a'; ctx.lineWidth = 14; ctx.stroke(); ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, -175, 28, 0, TAU); ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function sleepingBag(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -230, -70, 460, 110, 50); fillStroke(ctx, '#3fa35b', 7); for (let i = -2; i <= 2; i++) line(ctx, i * 70, -60, i * 70, 30, 4, 'rgba(0,0,0,.2)'); ctx.restore(); }
function frontDoor(ctx, x, y, s, plate) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -620, 340, 620, 10); fillStroke(ctx, '#2f63c9', 8); rrect(ctx, -120, -560, 240, 200, 8); fillStroke(ctx, '#bfe6ff', 6); circle(ctx, 120, -300, 14); fillStroke(ctx, '#e8b830', 4); if (plate) { rrect(ctx, -110, -330, 220, 64, 8); fillStroke(ctx, '#e8b830', 5); text(ctx, plate, 0, -298, 30, INK, INK, 0); } ctx.restore(); }
function calendarPage(ctx, x, y, s, label_) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -150, -170, 300, 300, 16); fillStroke(ctx, '#ffffff', 7); rrect(ctx, -150, -170, 300, 70, [16, 16, 0, 0]); fillStroke(ctx, '#d8443a', 7); text(ctx, label_, 0, 20, 64, INK, INK, 0); ctx.restore(); }
