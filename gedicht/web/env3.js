// ---------- props for "Waarom heeft Nederland het altijd zo druk?" ----------
const KEES = { cols: { hair: '#7a5230', hairDk: '#5a3a20', jacket: '#3fa35b', jacketDk: '#2f8048' } };
function grade(ctx, kind) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (kind === 'morning') { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,214,150,.45)'; }
  else if (kind === 'evening') { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(140,165,235,.42)'; }
  else if (kind === 'lamp') { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,160,70,.55)'; }
  else { ctx.restore(); return; }
  ctx.fillRect(0, 0, W, H); ctx.restore();
}
function speedLines(ctx, x, y, s, t, dir = -1) {
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 4; i++) { const ph = (t * 4 + i * .27) % 1; const yy = y + (i - 1.5) * s * .1; ctx.globalAlpha = 1 - ph; ctx.lineWidth = s * .012;
    ctx.beginPath(); ctx.moveTo(x + dir * s * (.22 + ph * .1), yy); ctx.lineTo(x + dir * s * (.45 + ph * .2), yy); ctx.stroke(); }
  ctx.restore();
}
// hand props (body units, called from drawGuy prop)
const P = {
  coffee: (c, p) => { c.save(); c.translate(p[0], p[1] - .02); rrect(c, -.03, -.07, .06, .08, .01); fillStroke(c, '#ffffff', .008); c.fillStyle = '#8a5a3a'; c.fillRect(-.03, -.05, .06, .02); rrect(c, -.034, -.085, .068, .018, .006); fillStroke(c, '#5a4632', .007); c.restore(); },
  phone: (c, p) => { c.save(); c.translate(p[0], p[1] - .03); c.rotate(-.2); rrect(c, -.025, -.05, .05, .09, .01); fillStroke(c, '#2a2530', .008); c.fillStyle = '#7cc8f5'; c.fillRect(-.018, -.042, .036, .07); c.restore(); },
  agenda: (c, p) => { c.save(); c.translate(p[0], p[1] - .03); c.rotate(-.15); rrect(c, -.05, -.06, .1, .09, .01); fillStroke(c, '#d8443a', .008); c.fillStyle = '#fff'; c.fillRect(-.04, -.05, .08, .07); line(c, -.03, -.03, .03, -.03, .006, '#999'); line(c, -.03, -.01, .03, -.01, .006, '#999'); c.restore(); },
  stopwatch: (c, p) => { c.save(); c.translate(p[0], p[1] - .02); circle(c, 0, 0, .04); fillStroke(c, '#e8e8ee', .008); line(c, 0, 0, .02, -.025, .006); rrect(c, -.008, -.06, .016, .02, .004); fillStroke(c, '#999', .005); c.restore(); },
  clipboard: (c, p) => { c.save(); c.translate(p[0], p[1] - .04); c.rotate(.15); rrect(c, -.055, -.07, .11, .14, .01); fillStroke(c, '#c98b4a', .008); c.fillStyle = '#fff'; c.fillRect(-.045, -.055, .09, .115); for (let i = 0; i < 4; i++) line(c, -.035, -.035 + i * .025, .035, -.035 + i * .025, .005, '#aab'); c.restore(); },
  magnifier: (c, p) => { c.save(); c.translate(p[0], p[1]); c.rotate(-.6); line(c, 0, 0, 0, -.1, .02, '#5a4632'); circle(c, 0, -.16, .07); c.fillStyle = 'rgba(190,230,255,.45)'; c.fill(); c.lineWidth = .016; c.strokeStyle = INK; c.stroke(); c.restore(); },
};
function propFn(map) { return (c, k, p) => { if (map[k]) P[map[k]](c, p); }; }
function busyStreet(ctx, t, scroll) {
  sky(ctx, ['#9fd3f5', '#ffe2b8']);
  roofs(ctx, 1180, 1.0, '#c98b4a', '#a8784a', '#fff1c8', 3);
  ctx.fillStyle = '#c9c4bd'; ctx.fillRect(-200, 1180, W + 400, 160); line(ctx, -200, 1180, W + 200, 1180, 6);
  ctx.fillStyle = '#8a8f99'; ctx.fillRect(-200, 1340, W + 400, 800); line(ctx, -200, 1340, W + 200, 1340, 6);
  ctx.strokeStyle = 'rgba(30,30,40,.18)'; ctx.lineWidth = 4; const o = ((scroll % 120) + 120) % 120; for (let x = -o; x < W + 120; x += 120) { ctx.beginPath(); ctx.moveTo(x, 1180); ctx.lineTo(x - 40, 1340); ctx.stroke(); }
}
const DAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
function weekBoard(ctx, x, y, w, h, opts = {}) {
  rrect(ctx, x, y, w, h, 20); fillStroke(ctx, '#ffffff', 8);
  rrect(ctx, x, y, w, 90, [20, 20, 0, 0]); fillStroke(ctx, '#2f63c9', 8);
  const cw = w / 7;
  DAYS.forEach((d, i) => {
    const cx = x + cw * i;
    if (i) line(ctx, cx, y + 90, cx, y + h, 3, 'rgba(34,28,34,.2)');
    text(ctx, d, cx + cw / 2, y + 47, 44, '#fff', INK, 0);
    if (i < 4 && opts.work !== false) { rrect(ctx, cx + 10, y + 110, cw - 20, h - 130, 12); fillStroke(ctx, '#c9ced8', 5); text(ctx, 'werk', cx + cw / 2, y + 110 + (h - 130) / 2, 28, '#6a7488', INK, 0); }
  });
  return { cw, top: y + 110, bottom: y + h - 20 };
}
function icon(ctx, kind, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  if (kind === 'dumbbell') { rrect(ctx, -40, -6, 80, 12, 6); fillStroke(ctx, '#8a8f99', 4); for (const sx of [-1, 1]) { rrect(ctx, sx * 42 - 10, -26, 20, 52, 6); fillStroke(ctx, '#3d4660', 4); } }
  else if (kind === 'cake') { rrect(ctx, -38, -10, 76, 40, 8); fillStroke(ctx, '#ffb3c7', 4); rrect(ctx, -38, -10, 76, 12, 6); fillStroke(ctx, '#fff', 4); for (const cx of [-18, 0, 18]) { line(ctx, cx, -12, cx, -34, 5, '#7cc8f5'); ellipse(ctx, cx, -40, 4, 7); ctx.fillStyle = '#ffcf3a'; ctx.fill(); } }
  else if (kind === 'hammer') { ctx.rotate(-.6); rrect(ctx, -6, -10, 12, 60, 5); fillStroke(ctx, '#c98b4a', 4); rrect(ctx, -30, -30, 60, 22, 5); fillStroke(ctx, '#8a8f99', 4); }
  else if (kind === 'hockey') { ctx.rotate(.4); ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(0, 25); ctx.quadraticCurveTo(0, 40, 18, 38); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#ff7a59'; ctx.stroke(); circle(ctx, 30, 40, 8); fillStroke(ctx, '#fff', 3); }
  else if (kind === 'coffee') { for (const cx of [-18, 18]) { rrect(ctx, cx - 14, -14, 28, 32, 6); fillStroke(ctx, '#fff', 4); ctx.beginPath(); ctx.arc(cx + 16, 0, 7, -1.2, 1.2); ctx.lineWidth = 4; ctx.stroke(); } ctx.strokeStyle = 'rgba(120,120,130,.6)'; ctx.lineWidth = 3; for (const cx of [-18, 18]) { ctx.beginPath(); ctx.moveTo(cx, -20); ctx.quadraticCurveTo(cx + 8, -30, cx, -40); ctx.stroke(); } }
  ctx.restore();
}
// a planner block with icon + label
function block(ctx, x, y, w, h, col, kind, lbl) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, 14); fillStroke(ctx, col, 6);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; rrect(ctx, x - w / 2 + 8, y - h / 2 + 8, w - 16, 14, 7); ctx.fill();
  icon(ctx, kind, x, y - (lbl ? 14 : 0), Math.min(w, h) / 120);
  if (lbl) text(ctx, lbl, x, y + h / 2 - 22, 24, '#fff', INK, 5);
}
function hamsterWheel(ctx, x, y, r, ang) {
  ctx.save(); ctx.translate(x, y);
  line(ctx, -r * .6, r * 1.15, 0, 0, 14); line(ctx, r * .6, r * 1.15, 0, 0, 14);
  ctx.rotate(ang);
  for (let i = 0; i < 16; i++) { ctx.save(); ctx.rotate(i / 16 * TAU); rrect(ctx, -r * .2, r - 40, r * .4, 60, 6); fillStroke(ctx, i % 2 ? '#ffffff' : '#fff6d8', 4); for (let k = 0; k < 3; k++) line(ctx, -r * .15, r - 30 + k * 14, r * .15, r - 30 + k * 14, 3, '#aab'); ctx.restore(); }
  circle(ctx, 0, 0, r); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, 0, 0, 22); fillStroke(ctx, '#d8443a', 6);
  ctx.restore();
}
function doorway(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -560, -1100, 1120, 1100, 6); fillStroke(ctx, '#b5574a', 8);
  ctx.strokeStyle = 'rgba(60,20,20,.3)'; ctx.lineWidth = 4; for (let r = 0; r < 19; r++) for (let c = 0; c < 9; c++) ctx.strokeRect(-560 + c * 130 + (r % 2) * 65, -1100 + r * 58, 130, 58);
  rrect(ctx, -170, -720, 340, 720, 10); fillStroke(ctx, '#2a2228', 8);
  rrect(ctx, -440, -820, 200, 260, 8); fillStroke(ctx, '#bfe6ff', 7); line(ctx, -340, -820, -340, -560, 6); line(ctx, -440, -690, -240, -690, 6);
  rrect(ctx, -12, -760, 24, 24, 4); fillStroke(ctx, '#e8b830', 4); text(ctx, '12', 0, -790, 36, '#fff', INK, 6);
  ctx.restore();
}
function scroll(ctx, x0, y0, len, t) {
  // paper roll unrolling to the right and down the street
  if (len <= 0) return;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + len, y0 + len * .12); ctx.lineTo(x0 + len, y0 + len * .12 + 120); ctx.lineTo(x0, y0 + 120); ctx.closePath(); fillStroke(ctx, '#fffaf0', 6);
  ctx.save(); ctx.clip(); for (let i = 0; i * 70 < len; i++) { const xx = x0 + i * 70; line(ctx, xx, y0 + i * 70 * .12, xx, y0 + i * 70 * .12 + 130, 2, 'rgba(34,28,34,.25)'); rrect(ctx, xx + 8, y0 + i * 70 * .12 + 25 + (i % 3) * 18, 52, 26, 6); ctx.fillStyle = ['#ff7a59', '#7cc8f5', '#ffd84a', '#7cd67c'][i % 4]; ctx.fill(); } ctx.restore();
  const rx = x0 + len, ry = y0 + len * .12 + 60; ctx.save(); ctx.translate(rx, ry); ctx.rotate(len * .02); circle(ctx, 0, 0, 62); fillStroke(ctx, '#fffaf0', 6); ctx.beginPath(); ctx.arc(0, 0, 40, 0, 4); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  ctx.restore();
}
function bigClock(ctx, x, y, r, fill, t) {
  ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, r + 24); fillStroke(ctx, '#2a2530', 10);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', 6);
  const n = 24, f = fill * n;
  for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i / n * TAU, a1 = a0 + TAU / n; const on = clamp(f - i);
    if (on > 0) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * (.35 + .6 * backOut(on)), a0 + .02, a1 - .02); ctx.closePath(); ctx.fillStyle = '#4cc36b'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#2f8048'; ctx.stroke(); } }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * r * .86, Math.sin(a) * r * .86, Math.cos(a) * r * .96, Math.sin(a) * r * .96, 8); }
  const ha = t * 3, ma = t * 12; line(ctx, 0, 0, Math.cos(ha) * r * .45, Math.sin(ha) * r * .45, 14); line(ctx, 0, 0, Math.cos(ma) * r * .7, Math.sin(ma) * r * .7, 9);
  circle(ctx, 0, 0, 14); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
function juggleItem(ctx, kind, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (kind === 0) { rrect(ctx, -22, -40, 44, 80, 8); fillStroke(ctx, '#2a2530', 5); ctx.fillStyle = '#7cc8f5'; ctx.fillRect(-16, -32, 32, 60); }
  else if (kind === 1) { circle(ctx, 0, 0, 36); fillStroke(ctx, '#3d4660', 5); rrect(ctx, 30, -7, 60, 14, 6); fillStroke(ctx, '#5a4632', 5); }
  else if (kind === 2) { rrect(ctx, -46, -30, 92, 56, 6); fillStroke(ctx, '#c9ced8', 5); ctx.fillStyle = '#7cc8f5'; ctx.fillRect(-38, -23, 76, 42); rrect(ctx, -56, 26, 112, 10, 4); fillStroke(ctx, '#9aa6b8', 4); }
  else if (kind === 3) { circle(ctx, 0, 0, 26); fillStroke(ctx, '#ff7a59', 5); }
  else if (kind === 4) { icon(ctx, 'cake', 0, 0, .9); }
  else { rrect(ctx, -30, -38, 60, 76, 6); fillStroke(ctx, '#d8443a', 5); ctx.fillStyle = '#fff'; ctx.fillRect(-22, -30, 44, 60); }
  ctx.restore();
}
function officeDesk(ctx, x, y, s, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y + (1 - easeOut(k)) * 300); ctx.globalAlpha = clamp(k * 2); ctx.scale(s, s);
  rrect(ctx, -260, -30, 520, 40, 8); fillStroke(ctx, '#c98b4a', 6); line(ctx, -230, 10, -230, 240, 14); line(ctx, 230, 10, 230, 240, 14);
  rrect(ctx, -120, -230, 240, 160, 10); fillStroke(ctx, '#2a2530', 6); ctx.fillStyle = '#7cc8f5'; ctx.fillRect(-105, -215, 210, 130); rrect(ctx, -20, -70, 40, 40, 4); fillStroke(ctx, '#2a2530', 5);
  rrect(ctx, 150, -100, 60, 70, 10); fillStroke(ctx, '#c98b4a', 5); for (let i = 0; i < 5; i++) { ellipse(ctx, 180 + Math.cos(i * 1.3) * 30, -130 - Math.sin(i * 1.3) * 25, 22, 12, i); fillStroke(ctx, '#5fb35a', 4); }
  ctx.restore();
}
function pieCake(ctx, x, y, r, k, t) {
  // a pie chart that is literally a cake (top view) with a slice pulled out
  ctx.save(); ctx.translate(x, y);
  const slices = [[.45, '#ffb3c7'], [.3, '#fff1c8'], [.25, '#8a5a3a']];
  let a = -Math.PI / 2;
  slices.forEach(([f, col], i) => { const a1 = a + f * TAU; const off = i === 2 ? 30 * k : 0; const mid = (a + a1) / 2;
    ctx.save(); ctx.translate(Math.cos(mid) * off, Math.sin(mid) * off); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a, a1); ctx.closePath(); fillStroke(ctx, col, 6);
    for (let c = 0; c < 3; c++) { const ca = a + (c + .5) / 3 * (a1 - a); circle(ctx, Math.cos(ca) * r * .75, Math.sin(ca) * r * .75, r * .06); fillStroke(ctx, '#e24b4b', 3); } ctx.restore(); a = a1; });
  ctx.restore();
}
function sofa(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -330, -330, 660, 220, 50); fillStroke(ctx, '#d0704a', 8);
  rrect(ctx, -300, -150, 600, 110, 30); fillStroke(ctx, '#e08a5f', 8);
  for (const sx of [-1, 1]) { rrect(ctx, sx * 330 - 60, -260, 120, 240, 40); fillStroke(ctx, '#c0603d', 8); }
  for (const sx of [-1, 1]) { rrect(ctx, sx * 280 - 12, -20, 24, 40, 6); fillStroke(ctx, '#5a4632', 6); }
  ctx.restore();
}
function floorLamp(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(0, -640, 20, 0, -500, 700); g.addColorStop(0, 'rgba(255,214,140,.55)'); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(-800, -1300, 1600, 1500);
  line(ctx, 0, 0, 0, -600, 14); ellipse(ctx, 0, 0, 70, 16); fillStroke(ctx, '#3d3a45', 6);
  ctx.beginPath(); ctx.moveTo(-90, -600); ctx.lineTo(90, -600); ctx.lineTo(60, -720); ctx.lineTo(-60, -720); ctx.closePath(); fillStroke(ctx, '#ffe6a8', 7);
  ctx.restore();
}
function gauge(ctx, x, y, r, v, lbl) {
  ctx.save(); ctx.translate(x, y);
  rrect(ctx, -r - 30, -r - 30, 2 * r + 60, r + 130, 24); fillStroke(ctx, '#ffffff', 8);
  const segs = [['#4cc36b', 0, .33], ['#ffd84a', .33, .66], ['#e24b4b', .66, 1]];
  for (const [c, a, b] of segs) { ctx.beginPath(); ctx.arc(0, 0, r, Math.PI + a * Math.PI, Math.PI + b * Math.PI); ctx.arc(0, 0, r * .62, Math.PI + b * Math.PI, Math.PI + a * Math.PI, true); ctx.closePath(); fillStroke(ctx, c, 5); }
  const a = Math.PI + clamp(v) * Math.PI; line(ctx, 0, 0, Math.cos(a) * r * .85, Math.sin(a) * r * .85, 12); circle(ctx, 0, 0, 18); ctx.fillStyle = INK; ctx.fill();
  text(ctx, lbl, 0, 60, 40, INK, INK, 0);
  ctx.restore();
}
function planner(ctx, x, y, w, h, t, opts) {
  ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2 - 20, -h / 2 - 20, w + 40, h + 40, 24); fillStroke(ctx, '#d8443a', 9);
  rrect(ctx, -w / 2, -h / 2, w, h, 12); fillStroke(ctx, '#fffaf0', 7);
  for (let i = 0; i < 6; i++) { circle(ctx, -w / 2 + 30 + i * (w - 60) / 5, -h / 2 - 2, 14); fillStroke(ctx, '#c9ced8', 5); }
  text(ctx, opts.title, 0, -h / 2 + 70, 54, INK, INK, 0);
  const rows = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
  rows.forEach((r, i) => { const yy = -h / 2 + 140 + i * (h - 170) / 7; line(ctx, -w / 2 + 20, yy, w / 2 - 20, yy, 3, 'rgba(34,28,34,.2)'); text(ctx, r, -w / 2 + 60, yy + 40, 34, '#6a7488', INK, 0, 'Poppins', 700, 'center'); if (opts.row === i || opts.row === 'all') opts.draw(ctx, -w / 2 + 110, yy + 8, w - 150, (h - 170) / 7 - 16); });
  ctx.restore();
}
