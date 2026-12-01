// ---------- props for "Waarom zetten we onze schoen?" (kid-friendly: nobody fills the shoe, no Pieten, Nicolaas only as a silhouette) ----------
function radiator(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -200, -260, 400, 240, 14); fillStroke(ctx, '#f4f1ea', 7);
  for (let i = 0; i < 8; i++) { rrect(ctx, -185 + i * 47, -245, 36, 210, 12); fillStroke(ctx, '#ffffff', 4); }
  line(ctx, -170, -20, -170, 0, 12); line(ctx, 170, -20, 170, 0, 12);
  circle(ctx, 210, -60, 14); fillStroke(ctx, '#d8443a', 4);
  ctx.restore();
}
// side-view sneaker; o.carrot, o.coins
function shoe(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-110, -70); ctx.quadraticCurveTo(-120, 0, -110, 0); ctx.lineTo(120, 0); ctx.quadraticCurveTo(140, -40, 60, -50); ctx.lineTo(10, -80); ctx.quadraticCurveTo(-50, -95, -110, -70); ctx.closePath(); fillStroke(ctx, o.col || '#2f63c9', 6);
  ellipse(ctx, -60, -76, 46, 12); ctx.fillStyle = '#1a1a22'; ctx.fill(); // opening
  rrect(ctx, -118, -12, 252, 20, 8); fillStroke(ctx, '#ffffff', 5);
  for (let i = 0; i < 3; i++) line(ctx, 0 + i * 18, -70 + i * 8, 30 + i * 18, -60 + i * 8, 4, '#fff');
  if (o.carrot) { ctx.save(); ctx.beginPath(); ctx.rect(-200, -400, 400, 400 - 78); ctx.clip(); drawCarrot(ctx, -62, -128, 1, .18); ctx.restore(); }
  ctx.restore();
}
// carrot with its top at (x,y), pointing down; leafy green top above
function drawCarrot(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const leaf = (a, l) => { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-5, 0); ctx.quadraticCurveTo(-16, -l * .55, 0, -l); ctx.quadraticCurveTo(16, -l * .55, 5, 0); ctx.closePath(); fillStroke(ctx, '#3fae5a', 4); line(ctx, 0, -4, 0, -l * .8, 3, '#2a8a44'); ctx.restore(); };
  leaf(-.55, 62); leaf(.55, 62); leaf(-.2, 78); leaf(.2, 78);
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-26, -8, 0, -9); ctx.quadraticCurveTo(26, -8, 24, 0); ctx.quadraticCurveTo(20, 80, 2, 150); ctx.quadraticCurveTo(-2, 152, -4, 148); ctx.quadraticCurveTo(-20, 80, -24, 0); ctx.closePath(); fillStroke(ctx, '#ff8a1f', 5);
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ellipse(ctx, -11, 30, 5, 22); ctx.fill();
  for (const [yy, ww] of [[26, 14], [52, 12], [80, 9], [106, 7]]) { ctx.beginPath(); ctx.moveTo(yy % 2 ? -ww : 4, yy); ctx.lineTo(yy % 2 ? 2 : ww, yy + 3); ctx.lineWidth = 3; ctx.strokeStyle = '#c85a10'; ctx.stroke(); }
  ctx.restore();
}
function boot(ctx, x, y, s, coins = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (coins > 0) for (let i = 0; i < Math.round(9 * coins); i++) coin(ctx, -60 + (i % 4) * 36, -390 - Math.floor(i / 4) * 24 - (i % 2) * 8, 26, i * .7, t);
  ctx.beginPath(); ctx.moveTo(-80, -380); ctx.lineTo(70, -380); ctx.lineTo(70, -90); ctx.quadraticCurveTo(200, -80, 200, -20); ctx.lineTo(200, 0); ctx.lineTo(-90, 0); ctx.lineTo(-90, -360); ctx.closePath(); fillStroke(ctx, '#3a7a4a', 7);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-70, -370, 24, 340);
  rrect(ctx, -96, -400, 172, 34, 10); fillStroke(ctx, '#2f6a3c', 6); rrect(ctx, -96, -14, 300, 22, 8); fillStroke(ctx, '#2a3a2a', 5);
  ctx.restore();
}
// gold chocolate coin (no logo, just a plain embossed ring)
function coin(ctx, x, y, r, rot = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * .2);
  ellipse(ctx, 0, 0, r, r * .92); fillStroke(ctx, '#f2c94c', r * .12);
  ellipse(ctx, 0, 0, r * .68, r * .62); ctx.lineWidth = r * .08; ctx.strokeStyle = '#c99a2e'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ellipse(ctx, -r * .35, -r * .35, r * .22, r * .1, -.6); ctx.fill();
  ctx.restore();
}
function poorHouse(ctx, t) {
  ctx.fillStyle = '#3a2e2a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < H; y += 70) ctx.fillRect(0, y, W, 34); // plank wall
  // window with moon
  rrect(ctx, 640, 300, 320, 360, 10); fillStroke(ctx, '#1a2440', 9); moon(ctx, 820, 420, 55); line(ctx, 800, 300, 800, 660, 8, '#5a4632'); line(ctx, 640, 480, 960, 480, 8, '#5a4632');
  const g = ctx.createRadialGradient(800, 480, 30, 700, 900, 900); g.addColorStop(0, 'rgba(200,220,255,.35)'); g.addColorStop(1, 'rgba(200,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#5a4030'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
}
function hearth(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -200, -360, 400, 360, 10); fillStroke(ctx, '#7a6a5a', 7);
  ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-120, -180); ctx.arc(0, -180, 120, Math.PI, 0); ctx.lineTo(120, 0); ctx.closePath(); fillStroke(ctx, '#1a1210', 6);
  for (let i = 0; i < 3; i++) { const f = 1 + Math.sin(t * 10 + i * 2) * .12; ctx.beginPath(); ctx.moveTo(-50 + i * 50, -10); ctx.quadraticCurveTo(-80 + i * 50, -60 * f, -50 + i * 50, -100 * f); ctx.quadraticCurveTo(-20 + i * 50, -60 * f, -50 + i * 50, -10); fillStroke(ctx, i === 1 ? '#ffb03a' : '#ff7a3a', 4); }
  ctx.restore();
}
function sleepingSisters(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -260, -120, 520, 120, 14); fillStroke(ctx, '#8a6a4a', 7);
  for (let i = 0; i < 3; i++) { circle(ctx, -170 + i * 170, -150, 46); fillStroke(ctx, '#fff', 6); ctx.beginPath(); ctx.arc(-170 + i * 170, -165, 48, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(-170 + i * 170 + 48, -120); ctx.lineTo(-170 + i * 170 - 48, -120); fillStroke(ctx, ['#7a4a2a', '#c8903a', '#3a2a22'][i], 5);
    ctx.beginPath(); ctx.arc(-185 + i * 170, -145, 8, .2, Math.PI - .2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(-155 + i * 170, -145, 8, .2, Math.PI - .2); ctx.stroke(); }
  rrect(ctx, -270, -150, 540, 90, 30); fillStroke(ctx, '#c9b89a', 7);
  for (let i = 0; i < 3; i++) text(ctx, 'z', 200 + i * 30, -230 - i * 40 - Math.sin(t * 2 + i) * 10, 40 + i * 8, '#fff', INK, 6);
  ctx.restore();
}
function nicolaasSil(ctx, x, y, s, armUp = 0) {
  // dark silhouette with mitre and crook staff, nothing more
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#121622'; ctx.strokeStyle = '#121622'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-60, -330); ctx.lineTo(60, -330); ctx.lineTo(110, 0); ctx.lineTo(-110, 0); ctx.closePath(); ctx.fill();
  circle(ctx, 0, -380, 52); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-46, -410); ctx.quadraticCurveTo(-50, -500, 0, -540); ctx.quadraticCurveTo(50, -500, 46, -410); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-120, -470); ctx.arc(-95, -470, 25, Math.PI, Math.PI * 2.2); ctx.stroke();
  ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(50, -300); ctx.lineTo(50 + Math.sin(armUp * 2) * 110, -300 - Math.cos(armUp * 2) * 110 * (armUp > 0 ? 1 : -1)); ctx.stroke();
  ctx.restore();
}
function pouch(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-14, -30); ctx.quadraticCurveTo(-50, 10, -36, 36); ctx.quadraticCurveTo(0, 50, 36, 36); ctx.quadraticCurveTo(50, 10, 14, -30); ctx.closePath(); fillStroke(ctx, '#a87a4a', 5); line(ctx, -16, -30, 16, -30, 6, '#5a3a20'); circle(ctx, 0, 6, 9); ctx.fillStyle = '#f2c94c'; ctx.fill(); ctx.restore(); }
function weddingBox(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -180, 220, 180, 14); fillStroke(ctx, '#ffffff', 7); rrect(ctx, -60, -186, 120, 14, 6); ctx.fillStyle = INK; ctx.fill(); ctx.beginPath(); ctx.moveTo(-30, -110); ctx.bezierCurveTo(-30, -150, 0, -150, 0, -120); ctx.bezierCurveTo(0, -150, 30, -150, 30, -110); ctx.lineTo(0, -70); ctx.closePath(); fillStroke(ctx, '#ff9ac0', 5); ctx.restore(); }
function envelope(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -60, -38, 120, 76, 6); fillStroke(ctx, '#fff6e0', 5); ctx.beginPath(); ctx.moveTo(-60, -38); ctx.lineTo(0, 10); ctx.lineTo(60, -38); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function veil(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-.12, -.98); ctx.quadraticCurveTo(-.32, -.6, -.26, -.4); ctx.lineTo(.26, -.4); ctx.quadraticCurveTo(.32, -.6, .12, -.98); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill(); ctx.lineWidth = .008; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function mug(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -30, -40, 60, 70, 10); fillStroke(ctx, '#e24b4b', 5); ctx.beginPath(); ctx.arc(32, -5, 16, -1.3, 1.3); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function room2(ctx, t, morning = false) {
  ctx.fillStyle = morning ? '#f0d8b0' : '#7a3a3a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(255,220,160,.08)'; for (let x = -40; x < W + 80; x += 110) ctx.fillRect(x, -100, 46, H + 200);
  rrect(ctx, 640, 360, 340, 400, 12); fillStroke(ctx, morning ? '#bfe6ff' : '#1f2a4a', 9); line(ctx, 810, 360, 810, 760, 7); line(ctx, 640, 560, 980, 560, 7);
  if (morning) { const g = ctx.createRadialGradient(810, 560, 30, 810, 560, 800); g.addColorStop(0, 'rgba(255,250,210,.6)'); g.addColorStop(1, 'rgba(255,250,210,0)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3); }
  ctx.fillStyle = morning ? '#8a6a4a' : '#5a3a2a'; ctx.fillRect(-200, 1500, W + 400, 2000); line(ctx, -200, 1500, W + 200, 1500, 6);
}
