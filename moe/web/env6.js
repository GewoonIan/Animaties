// ---------- props for "Waarom heet de rekening delen 'going Dutch'?" (no app logos) ----------
const BRIT = { hat: 'bowler', mustache: true, noZip: true, cols: { jacket: '#6a5a4a', jacketDk: '#55483b', hair: '#8a6a4a', hairDk: '#6a4a2a' } };
const SOLDIER = { hat: 'cavalier', noZip: true, cols: { jacket: '#b8282f', jacketDk: '#921f25', hair: '#7a5230', hairDk: '#5a3a20' } };
function grade3(ctx, kind, t = 0) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (kind === 'warm') { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,150,60,.5)'; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'sepia') { ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(160,110,60,.85)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,235,200,.9)'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over'; const R = rng(4); ctx.fillStyle = 'rgba(90,60,30,.08)'; for (let i = 0; i < 60; i++) { ellipse(ctx, R() * W, R() * H, 20 + R() * 80, 10 + R() * 40, R() * 3); ctx.fill(); }
    const g = ctx.createRadialGradient(540, 960, 600, 540, 960, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(80,50,20,.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  else if (kind === 'party') { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,120,200,.35)'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function pizzeria(ctx, t, o = {}) {
  ctx.fillStyle = '#b5574a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.strokeStyle = 'rgba(60,20,20,.3)'; ctx.lineWidth = 4; for (let r = 0; r < 40; r++) for (let c = 0; c < 10; c++) ctx.strokeRect(-60 + c * 130 + (r % 2) * 65, r * 58 - 100, 130, 58);
  // hanging lamps
  for (const lx of [270, 810]) { line(ctx, lx, -100, lx, 330, 5); ctx.beginPath(); ctx.moveTo(lx - 90, 400); ctx.lineTo(lx - 40, 330); ctx.lineTo(lx + 40, 330); ctx.lineTo(lx + 90, 400); ctx.closePath(); fillStroke(ctx, '#2a5a3a', 6);
    const g = ctx.createRadialGradient(lx, 420, 10, lx, 600, 500); g.addColorStop(0, 'rgba(255,220,140,.6)'); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 500, 380, 1000, 900); }
  ctx.fillStyle = '#6a3a2a'; ctx.fillRect(-200, 1500, W + 400, 800);
  if (o.table !== false) table(ctx, 540, 1230, t, o);
}
function table(ctx, x, y, t, o = {}) {
  // checkered tablecloth table; y = table top line
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-420, 0); ctx.lineTo(420, 0); ctx.lineTo(460, 70); ctx.lineTo(-460, 70); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = '#d8443a'; for (let i = -12; i < 12; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) ctx.fillRect(i * 40, j * 24, 40, 24); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-420, 0); ctx.lineTo(420, 0); ctx.lineTo(460, 70); ctx.lineTo(-460, 70); ctx.closePath(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#f4f1ea'; ctx.fillRect(-460, 70, 920, 200); ctx.save(); ctx.fillStyle = '#d8443a'; for (let i = -12; i < 12; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2 === 0) ctx.fillRect(i * 40, 70 + j * 24, 40, 24); ctx.restore(); line(ctx, -460, 270, 460, 270, 7); line(ctx, -460, 70, -460, 270, 7); line(ctx, 460, 70, 460, 270, 7);
  if (o.candle !== false) { rrect(ctx, -20, -120, 40, 90, 12); fillStroke(ctx, '#3a7a4a', 5); rrect(ctx, -9, -160, 18, 44, 5); fillStroke(ctx, '#fff6e0', 4); const f = 1 + Math.sin(t * 23) * .1; ctx.beginPath(); ctx.moveTo(0, -160); ctx.quadraticCurveTo(-12, -175, 0, -160 - 30 * f); ctx.quadraticCurveTo(12, -175, 0, -160); fillStroke(ctx, '#ffcf3a', 3); }
  if (o.pizzas) for (const px of [-250, 250]) { ellipse(ctx, px, -6, 140, 30); fillStroke(ctx, '#f4f1ea', 5); ellipse(ctx, px, -12, 110, 22); fillStroke(ctx, '#f2b05a', 5); for (let k = 0; k < 5; k++) { ellipse(ctx, px - 60 + k * 30, -14 + (k % 2) * 6, 10, 5); ctx.fillStyle = '#c8302f'; ctx.fill(); } }
  ctx.restore();
}
function receipt(ctx, x, y, s, rot = 0, cut = 0, stamp = 0, stampTxt = 'DUTCH') {
  // paper bill with total €47,80; cut 0..1 = split down the middle
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const sd of (cut > 0 ? [-1, 1] : [0])) {
    ctx.save(); ctx.translate(sd * cut * 40, 0); ctx.rotate(sd * cut * .08);
    ctx.beginPath(); if (sd === 0) ctx.rect(-130, -220, 260, 440); else if (sd < 0) ctx.rect(-130, -220, 130, 440); else ctx.rect(0, -220, 130, 440); ctx.clip();
    ctx.beginPath(); ctx.moveTo(-130, -220); ctx.lineTo(130, -220); ctx.lineTo(130, 200); for (let i = 0; i <= 10; i++) ctx.lineTo(130 - i * 26, 200 + (i % 2) * 18); ctx.closePath(); fillStroke(ctx, '#fffdf6', 6);
    text(ctx, 'PIZZERIA', 0, -180, 34, INK, INK, 0);
    const rows = [['2x pizza', '29,00'], ['2x cola', '7,00'], ['knoflooksaus', '1,80'], ['tiramisu', '10,00']];
    rows.forEach(([a, b], i) => { ctx.font = '700 22px Poppins'; ctx.fillStyle = '#555'; ctx.textAlign = 'left'; ctx.fillText(a, -110, -120 + i * 40); ctx.textAlign = 'right'; ctx.fillText(b, 110, -120 + i * 40); });
    line(ctx, -110, 50, 110, 50, 3, '#999');
    ctx.font = '700 28px Poppins'; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText('totaal', -110, 100); ctx.font = '700 34px Poppins'; ctx.textAlign = 'right'; ctx.fillText('€47,80', 112, 100);
    ctx.restore();
  }
  if (cut > 0 && cut < 1) { line(ctx, 0, -230, 0, 230, 3, 'rgba(34,28,34,.4)'); }
  if (stamp > 0) stampMark(ctx, 0, 0, 1.1, stamp, stampTxt);
  ctx.restore();
}
function stampMark(ctx, x, y, s, k, txt = 'DUTCH', col = '#c8202f') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-.18); const sc = 1 + (1 - easeOut(clamp(k))) * .6; ctx.scale(s * sc, s * sc); ctx.globalAlpha = clamp(k * 1.5) * .9;
  ctx.font = '700 64px Poppins'; const w = ctx.measureText(txt).width + 50; rrect(ctx, -w / 2, -48, w, 96, 12); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke();
  text(ctx, txt, 0, 4, 64, col, col, 0); ctx.restore();
}
function rulerProp(ctx, x, y, w, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -22, w, 44, 6); fillStroke(ctx, '#ffe066', 5); for (let i = 0; i <= 20; i++) line(ctx, -w / 2 + i * w / 20, -22, -w / 2 + i * w / 20, i % 5 ? -10 : 0, 3); ctx.restore(); }
function calculator(ctx, x, y, s, t, shown = '23,90') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -90, -130, 180, 260, 18); fillStroke(ctx, '#3d4660', 6); rrect(ctx, -70, -110, 140, 50, 8); fillStroke(ctx, '#b8e0a8', 4);
  ctx.font = '700 30px Poppins'; ctx.textAlign = 'right'; ctx.fillStyle = INK; ctx.fillText(shown, 60, -74);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const pressed = Math.floor(t * 8) % 12 === r * 3 + c; rrect(ctx, -65 + c * 46, -40 + r * 40 + (pressed ? 3 : 0), 38, 30, 6); fillStroke(ctx, pressed ? '#ffd84a' : '#e8e4da', 4); }
  ctx.restore();
}
function colaBottle(ctx, x, y, s, split = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * split * 40, 0); ctx.beginPath(); if (sd < 0) ctx.rect(-80, -300, 80, 320); else ctx.rect(0, -300, 80, 320); ctx.clip();
    ctx.beginPath(); ctx.moveTo(-14, -290); ctx.lineTo(14, -290); ctx.lineTo(14, -230); ctx.quadraticCurveTo(46, -190, 46, -130); ctx.lineTo(46, 0); ctx.quadraticCurveTo(0, 14, -46, 0); ctx.lineTo(-46, -130); ctx.quadraticCurveTo(-46, -190, -14, -230); ctx.closePath(); fillStroke(ctx, '#5a2a1a', 6);
    ctx.fillStyle = '#e24b4b'; ctx.fillRect(-46, -120, 92, 50); ctx.fillStyle = '#fff'; ctx.fillRect(-46, -98, 92, 6); rrect(ctx, -16, -306, 32, 20, 4); fillStroke(ctx, '#e24b4b', 4);
    ctx.restore(); }
  ctx.restore();
}
function saw(ctx, x, y, s, t) { ctx.save(); ctx.translate(x + Math.sin(t * 30) * 30 * s, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-160, -20); ctx.lineTo(120, -20); ctx.lineTo(120, 20); for (let i = 0; i <= 14; i++) ctx.lineTo(120 - i * 20, 20 + (i % 2) * 12); ctx.closePath(); fillStroke(ctx, '#d7dde6', 5); rrect(ctx, 120, -40, 80, 70, 20); fillStroke(ctx, '#c98b4a', 6); ctx.restore(); }
function sauceCup(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-50, -20); ctx.lineTo(50, -20); ctx.lineTo(38, 30); ctx.lineTo(-38, 30); ctx.closePath(); fillStroke(ctx, '#ffffff', 5); ellipse(ctx, 0, -20, 50, 12); fillStroke(ctx, '#f4f1d8', 5); ctx.restore(); }
// generic phone with a pink "betaalverzoek" notification (no app branding)
function payPhone(ctx, x, y, s, k, amount = '€ 1,80', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -70, -130, 140, 260, 22); fillStroke(ctx, '#2a2530', 6); ctx.fillStyle = '#e8eef6'; rrect(ctx, -58, -112, 116, 224, 12); ctx.fill();
  if (k > 0) { ctx.save(); const sc = backOut(clamp(k)); ctx.translate(0, -50); ctx.scale(sc, sc); rrect(ctx, -54, -36, 108, 72, 14); fillStroke(ctx, '#ff5fa2', 4); text(ctx, 'betaal-', 0, -16, 15, '#fff', INK, 0); text(ctx, 'verzoek', 0, 2, 15, '#fff', INK, 0); text(ctx, amount, 0, 22, 18, '#fff', INK, 0); ctx.restore(); }
  ctx.restore();
}
function ping(ctx, x, y, s, rot = 0, alpha = 1) {
  // a small pink payment-request bubble
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -40, -26, 80, 52, 14); fillStroke(ctx, '#ff5fa2', 5); ctx.beginPath(); ctx.moveTo(-10, 26); ctx.lineTo(0, 40); ctx.lineTo(10, 26); fillStroke(ctx, '#ff5fa2', 5);
  text(ctx, '€', 0, 2, 32, '#fff', INK, 0); ctx.restore();
}
function chicRoom(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a1e4a'); g.addColorStop(1, '#6a3a5a'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(232,184,48,.18)'; for (let x = 0; x < W; x += 140) ctx.fillRect(x, -100, 6, H + 200);
  // chandelier
  ctx.save(); ctx.translate(540, 1080); line(ctx, 0, -200, 0, -100, 5, '#e8b830'); ctx.beginPath(); ctx.ellipse(0, -60, 160, 40, 0, 0, Math.PI); ctx.lineWidth = 8; ctx.strokeStyle = '#e8b830'; ctx.stroke();
  for (let i = -3; i <= 3; i++) { const cx = i * 50, cy = -60 + Math.sqrt(Math.max(0, 1 - (i * 50 / 160) ** 2)) * 40; circle(ctx, cx, cy + 14, 9); ctx.fillStyle = '#fff6c4'; ctx.fill(); sparkle(ctx, cx, cy + 30, 10, .6 + .4 * Math.sin(t * 6 + i)); } ctx.restore();
}
function goldTable(ctx, x, y) { ctx.save(); ctx.translate(x, y); rrect(ctx, -420, 0, 840, 50, 10); fillStroke(ctx, '#f4f1ea', 6); ctx.fillStyle = '#e8b830'; ctx.fillRect(-420, 40, 840, 10); ctx.fillStyle = '#f4f1ea'; ctx.fillRect(-400, 50, 800, 200); line(ctx, -400, 50, -400, 250, 6); line(ctx, 400, 50, 400, 250, 6);
  for (const gx of [-260, -90, 90, 260]) { ctx.beginPath(); ctx.moveTo(gx - 16, -50); ctx.lineTo(gx + 16, -50); ctx.lineTo(gx + 6, -10); ctx.lineTo(gx - 6, -10); ctx.closePath(); fillStroke(ctx, 'rgba(255,255,255,.6)', 4); line(ctx, gx, -10, gx, 0, 4); } ctx.restore(); }
function bankCard(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -85, -54, 170, 108, 12); fillStroke(ctx, '#1a1a1a', 5); rrect(ctx, -62, -20, 36, 28, 5); fillStroke(ctx, '#e8b830', 3); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-85, -40, 170, 14); ctx.restore(); }
function ship(ctx, x, y, s, t, flagCols, fire = 0, dir = 1) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.5 + x) * 6); ctx.scale(s * dir, s); ctx.rotate(Math.sin(t * 1.2 + x) * .03);
  ctx.beginPath(); ctx.moveTo(-260, -60); ctx.lineTo(240, -60); ctx.quadraticCurveTo(230, 20, 170, 40); ctx.lineTo(-200, 40); ctx.quadraticCurveTo(-270, 0, -260, -60); ctx.closePath(); fillStroke(ctx, '#7a4a2a', 7);
  ctx.fillStyle = '#5a3418'; ctx.fillRect(-250, -40, 480, 12); for (let i = 0; i < 5; i++) { rrect(ctx, -180 + i * 80, -22, 28, 20, 4); fillStroke(ctx, '#2a1a10', 3); }
  rrect(ctx, 150, -110, 100, 55, 6); fillStroke(ctx, '#8a5a3a', 6);
  for (const [mx, mh] of [[-120, 330], [40, 380]]) { line(ctx, mx, -60, mx, -60 - mh, 9); for (let k = 0; k < 2; k++) { const sy = -60 - mh * (.35 + k * .4); ctx.beginPath(); ctx.moveTo(mx - 90, sy); ctx.quadraticCurveTo(mx, sy - 20, mx + 90, sy); ctx.quadraticCurveTo(mx + 100 + Math.sin(t * 3) * 6, sy + 70, mx + 80, sy + 110); ctx.quadraticCurveTo(mx, sy + 125, mx - 80, sy + 110); ctx.quadraticCurveTo(mx - 100, sy + 70, mx - 90, sy); fillStroke(ctx, '#f4ead2', 6); } }
  for (let i = 0; i < flagCols.length; i++) { ctx.fillStyle = flagCols[i]; ctx.fillRect(40, -440 + i * 14, 70, 14); } ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(40, -440, 70, 14 * flagCols.length);
  if (fire > 0 && fire < 1) { for (let i = 0; i < 3; i++) { burst(ctx, 280 + fire * 60, -12 - i * 4, 40 * (1 - fire) + 10, 9, '#ffcf3a', i); puff(ctx, 300 + fire * 200 + i * 40, -20 - i * 20, 40 + fire * 60, t, '#e8e0d0', i + 3, 1 - fire); } }
  ctx.restore();
}
function brokenChair(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -70, -20, 140, 24, 5); fillStroke(ctx, '#a8784a', 5); line(ctx, -60, 4, -70, 110, 10); line(ctx, 60, 4, 30, 80, 10); line(ctx, 40, 90, 70, 110, 10); rrect(ctx, -70, -150, 22, 130, 5); fillStroke(ctx, '#a8784a', 5); rrect(ctx, 30, -150, 22, 100, 5); ctx.save(); ctx.rotate(.4); fillStroke(ctx, null, 0); ctx.restore(); line(ctx, -60, -140, 40, -110, 10); ctx.restore(); }
function rottenFish(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 110, 45, 0, 0, TAU); fillStroke(ctx, '#9aa86a', 6); ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(160, -40); ctx.lineTo(160, 40); ctx.closePath(); fillStroke(ctx, '#8a985a', 6); line(ctx, -80, -8, -60, 8, 5); line(ctx, -80, 8, -60, -8, 5);
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-30 + i * 40, -60); ctx.quadraticCurveTo(-20 + i * 40 + Math.sin(t * 4 + i) * 10, -90, -30 + i * 40, -120); ctx.lineWidth = 5; ctx.strokeStyle = '#7a9a3a'; ctx.stroke(); } ctx.restore(); }
function bigStamp(ctx, x, y, s, press) { ctx.save(); ctx.translate(x, y - (1 - press) * 120 * s); ctx.scale(s, s); rrect(ctx, -26, -170, 52, 120, 16); fillStroke(ctx, '#7a4a2a', 6); circle(ctx, 0, -180, 40); fillStroke(ctx, '#7a4a2a', 6); rrect(ctx, -90, -60, 180, 60, 10); fillStroke(ctx, '#3d3a45', 6); ctx.fillStyle = '#c8202f'; ctx.fillRect(-84, -8, 168, 8); ctx.restore(); }
function medal(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(s * sc, s * sc);
  ctx.beginPath(); ctx.moveTo(-30, -90); ctx.lineTo(0, -20); ctx.lineTo(30, -90); ctx.closePath(); fillStroke(ctx, '#ff7a1a', 5); circle(ctx, 0, 20, 52); fillStroke(ctx, '#f2c94c', 6); circle(ctx, 0, 20, 38); fillStroke(ctx, '#ffd84a', 4); text(ctx, 'NL', 0, 22, 34, '#b8871f', INK, 0);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ellipse(ctx, -18, 0, 12, 6, -.5); ctx.fill(); ctx.restore(); }
function stringLights(ctx, t) { for (let row = 0; row < 2; row++) { const y0 = 250 + row * 160; ctx.beginPath(); ctx.moveTo(-50, y0); ctx.quadraticCurveTo(540, y0 + 120, 1130, y0); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); for (let i = 0; i < 12; i++) { const u = i / 11, x = lerp(-50, 1130, u), y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (y0 + 120) + u * u * y0; circle(ctx, x, y + 14, 12); ctx.fillStyle = ['#ffd84a', '#ff5fa2', '#7cc8f5', '#7cd67c'][(i + row) % 4]; ctx.globalAlpha = .7 + .3 * Math.sin(t * 5 + i); ctx.fill(); ctx.globalAlpha = 1; } } }
function capeFx(ctx, x, y, s, t, col = '#2f63c9') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-.09, -.66); ctx.lineTo(.09, -.66); ctx.quadraticCurveTo(.28 + Math.sin(t * 9) * .03, -.3, .25 + Math.sin(t * 7) * .05, -.05); ctx.lineTo(-.25 - Math.sin(t * 8) * .05, -.05); ctx.quadraticCurveTo(-.28, -.3, -.09, -.66); ctx.closePath(); fillStroke(ctx, col, .013); ctx.restore(); }
