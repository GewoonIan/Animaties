// Waarom is een sinterklaasgedicht eigenlijk een roast? — shots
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
function googly(ctx, x, y, r, lx, ly, blink) {
  ctx.save(); ctx.translate(x, y); circle(ctx, 0, 0, r); fillStroke(ctx, '#fff', r * .16);
  if (blink) { line(ctx, -r * .6, 0, r * .6, 0, r * .18); } else { circle(ctx, lx * r * .4, ly * r * .4, r * .45); ctx.fillStyle = INK; ctx.fill(); circle(ctx, lx * r * .4 - r * .15, ly * r * .4 - r * .15, r * .13); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
function homeRoom(ctx, t) {
  room2(ctx, t);
  // standing lamp glow + a garland of paper stars: evening, cosy
  const g = ctx.createRadialGradient(150, 520, 20, 150, 520, 700); g.addColorStop(0, 'rgba(255,210,130,.55)'); g.addColorStop(1, 'rgba(255,210,130,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2200);
  line(ctx, 150, 560, 150, 1500, 8); ctx.beginPath(); ctx.moveTo(70, 560); ctx.lineTo(110, 420); ctx.lineTo(190, 420); ctx.lineTo(230, 560); ctx.closePath(); fillStroke(ctx, '#f4d38a', 6);
  for (let i = 0; i < 7; i++) star5(ctx, 330 + i * 110, 250 + Math.sin(i * 1.3) * 22, 20, Math.sin(t * 2 + i) * .2, i % 2 ? '#ffd84a' : '#ff8a5a');
}
// ---------- props for the kerstboom reel ----------
const FOLD = { L: [.075, -.53], R: [-.075, -.5] }; // properly folded arms, elbows out
const MITREMAN = { hat: 'mitre', noZip: true, cols: { jacket: '#c8303a', jacketDk: '#a02630' } }; // just a man in a mitre hat in a queue, no Sint
function mitre(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const p = () => { ctx.beginPath(); ctx.moveTo(-48, 0); ctx.quadraticCurveTo(-58, -90, 0, -150); ctx.quadraticCurveTo(58, -90, 48, 0); ctx.closePath(); };
  p(); ctx.fillStyle = '#d42a35'; ctx.fill(); ctx.save(); p(); ctx.clip(); ctx.fillStyle = '#f2c94c'; ctx.fillRect(-60, -22, 120, 22); ctx.fillRect(-8, -150, 16, 150); ctx.fillRect(-30, -95, 60, 14); ctx.restore();
  p(); fillStroke(ctx, null, 7); ctx.restore();
}
// christmas tree: base of the trunk at (x, y), ~600*s tall. o: rot, bend (upper half), mitre (slide 0..1, or false), eyes [lx, ly], blink, lights, ticket
function tree(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rrect(ctx, -26, -70, 52, 72, 6); fillStroke(ctx, '#7a4a2a', 7);
  const tier = (i) => { const by = -60 - i * 150, w = 370 - i * 95; ctx.beginPath(); ctx.moveTo(-w / 2, by); ctx.quadraticCurveTo(0, by + 26, w / 2, by); ctx.lineTo(0, by - 240); ctx.closePath(); fillStroke(ctx, i % 2 ? '#3a9a58' : '#2f8048', 8);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-w / 2, by); ctx.quadraticCurveTo(0, by + 26, w / 2, by); ctx.lineTo(0, by - 240); ctx.closePath(); ctx.clip(); ctx.fillStyle = 'rgba(0,40,10,.22)'; ctx.fillRect(0, by - 260, w, 300); ctx.restore(); };
  tier(0);
  ctx.save(); ctx.translate(0, -230); ctx.rotate(o.bend || 0); ctx.translate(0, 230);
  tier(1); tier(2);
  if (o.lights) { // garlands: one sagging string per tier, bulbs evenly spaced, colours alternating
    const COLS = ['#ffd84a', '#ff5a5a', '#7cc8f5', '#8be07a']; let k = 0;
    for (const [ti, h] of [[0, 70], [1, 22], [2, 40], [2, 135]]) {
      const by = -60 - ti * 150, w = 370 - ti * 95, y = by - h, half = (w / 2) * (1 - h / 240) * .9, sag = 22;
      ctx.beginPath(); ctx.moveTo(-half, y - 6); ctx.quadraticCurveTo(0, y + sag * 2 - 6, half, y - 6); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(20,40,20,.7)'; ctx.stroke();
      const n = Math.max(3, Math.round(half * 2 / 62));
      for (let j = 0; j < n; j++) { const u = (j + .5) / n, lx = lerp(-half, half, u), ly = y - 6 + sag * 2 * 2 * u * (1 - u) + 8;
        if (o.eyes && Math.abs(lx) < 95 && ly < -215 && ly > -380) { k++; continue; }
        const col = COLS[k % 4], on = o.lightsOff ? 0 : (o.twinkle != null ? .55 + .45 * Math.sin(o.twinkle * 8 + k * 1.9) : 1);
        if (on > 0) { ctx.save(); ctx.globalAlpha = on * .4; circle(ctx, lx, ly, 22); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
        ellipse(ctx, lx, ly, 9, 12); fillStroke(ctx, o.lightsOff ? '#5a5a5a' : col, 3.5); k++; } } }
  if (o.eyes) { googly(ctx, -48, -330, 38, o.eyes[0], o.eyes[1], o.blink); googly(ctx, 48, -330, 38, o.eyes[0], o.eyes[1], o.blink); if (o.mouth === 'o') { ellipse(ctx, 0, -262, 22, 28); fillStroke(ctx, '#3a1010', 7); } else if (o.mouth === 'big') { ctx.beginPath(); ctx.arc(0, -282, 40, .15, Math.PI - .15); ctx.closePath(); fillStroke(ctx, '#3a1010', 7); } else if (o.mouth) { ctx.beginPath(); ctx.arc(0, -270, 26, .3, Math.PI - .3); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); } }
  if (o.ticket) { ctx.save(); ctx.translate(70, -200); ctx.rotate(.15); rrect(ctx, -46, -30, 92, 60, 8); fillStroke(ctx, '#fff6c0', 5); text(ctx, o.ticket, 0, 3, 34, INK, INK, 0); ctx.restore(); }
  if (o.mitre !== false && o.mitre != null) { const k = o.mitre; ctx.save(); ctx.translate(k * 170, -545 + k * k * 380); ctx.rotate(-.06 + k * 1.1); ctx.scale(1.15, 1); mitre(ctx, 0, 0, 1); ctx.restore(); }
  ctx.restore(); ctx.restore();
}
function needles(ctx, x, y, t0, lt, n = 18, seed = 2) { const f = lt - t0; if (f <= 0 || f > 1.6) return; const R = rng(seed); for (let i = 0; i < n; i++) { const vx = (R() - .5) * 600, vy = -200 - R() * 300, px = x + vx * f, py = y + vy * f + 900 * f * f; ctx.save(); ctx.translate(px, py); ctx.rotate(R() * 6 + f * 6); line(ctx, -12, 0, 12, 0, 6, '#2f8048'); ctx.restore(); } }
function stopSign(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, 0, 0, 520, 26, '#9aa4b2'); line(ctx, 0, 0, 0, 520, 8, INK);
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; ctx.lineTo(Math.cos(a) * 230, Math.sin(a) * 230); } ctx.closePath(); fillStroke(ctx, '#ffffff', 9);
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; ctx.lineTo(Math.cos(a) * 200, Math.sin(a) * 200); } ctx.closePath(); fillStroke(ctx, '#d8202f', 7);
  text(ctx, 'STOP', 0, 14, 120, '#ffffff', INK, 0); mitre(ctx, 0, -205, 1.15); ctx.restore(); }
function doorway(ctx, x, y, w, h, col = '#8a5a3a') { rrect(ctx, x - w / 2 - 24, y - h - 24, w + 48, h + 24, 8); fillStroke(ctx, col, 8); ctx.fillStyle = '#20304a'; ctx.fillRect(x - w / 2, y - h, w, h); line(ctx, x - w / 2, y - h, x + w / 2, y - h, 6);
  ctx.beginPath(); ctx.moveTo(x + w / 2, y - h); ctx.lineTo(x + w / 2 + 70, y - h + 40); ctx.lineTo(x + w / 2 + 70, y + 10); ctx.lineTo(x + w / 2, y); ctx.closePath(); fillStroke(ctx, '#2f6a4a', 7); }
function wallCal(ctx, x, y, s, top, big) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -130, 220, 260, 10); fillStroke(ctx, '#ffffff', 7); ctx.fillStyle = '#d8443a'; ctx.fillRect(-106, -126, 212, 70); text(ctx, top, 0, -90, 40, '#fff', INK, 0); text(ctx, big, 0, 40, 120, INK, INK, 0); ctx.restore(); }
function stool(ctx, x, y) { rrect(ctx, x - 110, y, 220, 30, 8); fillStroke(ctx, '#c8945a', 7); line(ctx, x - 80, y + 30, x - 100, 1500, 12); line(ctx, x + 80, y + 30, x + 100, 1500, 12); line(ctx, x - 90, y + 140, x + 90, y + 140, 8); }
function bulb(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)) * s; ctx.scale(sc, sc);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(ctx, Math.cos(a) * 95, Math.sin(a) * 95 - 10, Math.cos(a) * 130, Math.sin(a) * 130 - 10, 8, '#ffd84a'); }
  circle(ctx, 0, -10, 70); fillStroke(ctx, '#fff3a0', 8); rrect(ctx, -30, 52, 60, 40, 8); fillStroke(ctx, '#9aa4b2', 6); ctx.restore(); }
// phone showing the December calendar; ring = 0..1 draws the red circle around 24
function phoneCal(ctx, x, y, s, ring, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -170, -300, 340, 600, 40); fillStroke(ctx, '#2a2a34', 8); rrect(ctx, -148, -270, 296, 540, 22); fillStroke(ctx, '#ffffff', 4);
  ctx.fillStyle = '#d8443a'; ctx.fillRect(-146, -268, 292, 80); text(ctx, 'DECEMBER', 0, -226, 40, '#fff', INK, 0);
  let d = 1; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const n = r * 7 + c - 0; if (n < 0 || d > 31) continue; const cx = -120 + c * 40, cy = -140 + r * 70; text(ctx, String(d), cx, cy, d === 24 ? 34 : 26, d === 24 ? '#d8202f' : INK, INK, 0, 'Poppins', 700); if (d === 24 && ring > 0) { ctx.beginPath(); ctx.arc(cx, cy - 2, 34, -1.6, -1.6 + TAU * clamp(ring)); ctx.lineWidth = 8; ctx.strokeStyle = '#d8202f'; ctx.stroke(); } d++; }
  ctx.restore(); }
function sepiaSky(ctx) { ctx.fillStyle = '#e8d2a8'; ctx.fillRect(-300, -300, W + 600, 2400); }
function borderSign(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, 0, 0, -300, 16, '#7a5a3a'); rrect(ctx, -260, -430, 520, 140, 12); fillStroke(ctx, '#f6efe0', 8);
  text(ctx, 'DUITSLAND', -120, -362, 44, INK, INK, 0); text(ctx, '→', 40, -362, 60, INK, INK, 0); text(ctx, 'NL', 160, -362, 52, '#d8443a', INK, 0); ctx.restore(); }
function cart(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 200, -110, 330, -170, 10, '#7a5a3a');
  rrect(ctx, -220, -190, 420, 110, 8); fillStroke(ctx, '#b8865a', 8); for (const wx of [-140, 120]) { circle(ctx, wx, -70, 66); fillStroke(ctx, '#d8b080', 8); ctx.save(); ctx.translate(wx, -70); ctx.rotate(t * 5); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 4); line(ctx, -60, 0, 60, 0, 6); } ctx.restore(); circle(ctx, wx, -70, 12); fillStroke(ctx, INK, 3); } ctx.restore(); }
function bakery(ctx) { rrect(ctx, -120, 420, 560, 1080, 6); fillStroke(ctx, '#e0c8a0', 8); ctx.beginPath(); ctx.moveTo(-140, 560); ctx.lineTo(460, 560); ctx.lineTo(420, 680); ctx.lineTo(-100, 680); ctx.closePath(); fillStroke(ctx, '#c86a5a', 7);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#f6efe0' : '#c86a5a'; ctx.fillRect(-100 + i * 87, 570, 87, 100); } line(ctx, -140, 560, 460, 560, 7);
  rrect(ctx, 40, 440, 260, 90, 10); fillStroke(ctx, '#f6efe0', 6); text(ctx, 'BAKKER', 170, 486, 46, INK, INK, 0);
  rrect(ctx, 180, 820, 200, 680, 8); fillStroke(ctx, '#6a4a3a', 7); rrect(ctx, -60, 760, 200, 220, 8); fillStroke(ctx, '#f6e7b0', 6); }

// ---------- extra fx: speed lines, timeline banner, red X ----------
function speedLines(ctx, t, cx, cy, a = 1, col = 'rgba(255,255,255,.55)', n = 26) { if (a <= 0) return; const R = rng(Math.floor(t * 20)); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ang = R() * TAU, r0 = 520 + R() * 300, r1 = r0 + 250 + R() * 400; ctx.lineWidth = 6 + R() * 10; ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0); ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); ctx.stroke(); } ctx.restore(); }
// timeline across the top of the history part: MIDDELEEUWEN · 1800 · NU; pos 0..2 moves the marker
function timeline(ctx, pos, t) {
  const xs = [150, 540, 930], y = 150, names = ['MIDDELEEUWEN', '19DE EEUW', 'NU'];
  ctx.save(); rrect(ctx, 40, 70, 1000, 170, 30); ctx.fillStyle = 'rgba(40,24,10,.82)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, xs[0], y, xs[2], y, 12, '#f6e7c6');
  const px = pos <= 1 ? lerp(xs[0], xs[1], pos) : lerp(xs[1], xs[2], pos - 1);
  line(ctx, xs[0], y, px, y, 12, '#ffd84a');
  xs.forEach((x, i) => { const on = pos >= i - .05; circle(ctx, x, y, on ? 22 : 16); fillStroke(ctx, on ? '#ffd84a' : '#f6e7c6', 5); text(ctx, names[i], x, y + 58, i === 1 ? 32 : i === 0 ? 30 : 36, on ? '#ffd84a' : '#d8c8a8', INK, 0); });
  // marker: a little mitre for the old days, a tree once it arrives
  ctx.translate(px, y - 34 + Math.sin(t * 8) * 4); if (pos < .5) mitre(ctx, 0, 0, .42); else tree(ctx, 0, 6, .1, {}); ctx.restore();
}
function redX(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = lerp(2.2, 1, easeIn(clamp(k * 1.4))) * s; ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, k * 3); ctx.rotate(-.08);
  for (const r of [.78, -.78]) { ctx.save(); ctx.rotate(r); rrect(ctx, -230, -42, 460, 84, 30); fillStroke(ctx, '#e8202f', 10); ctx.restore(); } ctx.restore(); }
function dayCal(ctx, x, y, s, day, flip) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -130, -150, 260, 300, 14); fillStroke(ctx, '#ffffff', 8); ctx.fillStyle = '#d8443a'; ctx.fillRect(-126, -146, 252, 80); text(ctx, 'DEC', 0, -104, 46, '#fff', INK, 0); text(ctx, String(day), 0, 50, 150, INK, INK, 0);
  if (flip > 0 && flip < 1) { ctx.save(); ctx.translate(0, -66); ctx.scale(1, 1 - flip * 2 > -1 ? Math.cos(flip * Math.PI) : -1); rrect(ctx, -126, 0, 252, 212, 6); fillStroke(ctx, '#f4f1ea', 6); ctx.restore(); } ctx.restore(); }
function puffs(ctx, x, y, lt, n = 4) { for (let i = 0; i < n; i++) { const f = ((lt * 3 + i / n) % 1); ctx.save(); ctx.globalAlpha = (1 - f) * .8; circle(ctx, x - f * 140 - i * 20, y - f * 40 - (i % 2) * 20, 18 + f * 40); fillStroke(ctx, '#f3efe6', 5); ctx.restore(); } }



// ---------- props for the gedicht reel ----------
const SEAT = 1500;
function sitFront(x, s, extra) { const oy = SEAT - 110 + .39 * s; return Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (SEAT - oy) / s, 1], R: [.1, (SEAT - oy) / s, -1] }, arms: { L: [-.04, -.39, -1], R: [.04, -.39, -1] } }, extra); }
const HEAD = (x, y, s) => [x, y - .87 * s];
function scribbleLines(ctx, x, y, w, n, gap, seed, col = 'rgba(60,40,20,.75)', lw = 6) { const R = rng(seed); for (let i = 0; i < n; i++) { let px = x; const yy = y + i * gap, ww = w * (.6 + R() * .4); ctx.beginPath(); ctx.moveTo(px, yy); while (px < x + ww) { px += 14; ctx.lineTo(px, yy + Math.sin(px * .3 + i) * 3); } ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); } }
function paperRoll(ctx, x, y, r, len, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -len / 2, -r, len, 2 * r, r); fillStroke(ctx, '#f2e2b8', 6); ellipse(ctx, len / 2 - 4, 0, r * .45, r); fillStroke(ctx, '#e0c890', 5); ellipse(ctx, len / 2 - 4, 0, r * .15, r * .35); ctx.fillStyle = '#b8985a'; ctx.fill(); ctx.restore(); }
// vertical poem unrolling downwards from a top roller; k 0..1
function poemScroll(ctx, x, y, w, maxLen, k, o = {}) { const len = maxLen * k; ctx.save();
  ctx.fillStyle = o.hearts ? '#fff4f6' : '#f6e8c4'; ctx.fillRect(x - w / 2, y, w, len); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.strokeRect(x - w / 2, y, w, len);
  ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y, w, len); ctx.clip();
  if (o.title) text(ctx, o.title, x, y + 80, o.titleSize || 46, '#7a2a2a', INK, 0, 'Georgia', 700);
  if (o.lines) o.lines.forEach((ln, i) => text(ctx, ln, x, y + 150 + i * 62, o.lineSize || 38, '#4a3420', INK, 0, 'Georgia', 400));
  else scribbleLines(ctx, x - w / 2 + 50, y + 150, w - 100, Math.floor((maxLen - 260) / 60), 60, o.seed || 2);
  if (o.hearts) for (let i = 0; i < 8; i++) { const R = rng(i + 5); heart(ctx, o.lines ? (i % 2 ? x - w / 2 + 40 + R() * 50 : x + w / 2 - 40 - R() * 50) : x - w / 2 + 40 + R() * (w - 80), y + 60 + R() * (maxLen - 120), 18 + R() * 14, '#ff6b9a'); }
  if (o.sign) { ctx.save(); ctx.font = 'italic 700 86px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#8a1a1a'; ctx.fillText(o.sign, x + w * .15, y + maxLen - 90); ctx.restore(); line(ctx, x - w * .1, y + maxLen - 45, x + w * .4, y + maxLen - 52, 5, '#8a1a1a'); }
  ctx.restore();
  rrect(ctx, x - w / 2 - 30, y - 26, w + 60, 52, 26); fillStroke(ctx, '#e0c890', 6);
  rrect(ctx, x - w / 2 - 30, y + len - 26, w + 60, 52, 26); fillStroke(ctx, '#e0c890', 6);
  ctx.restore(); }
function heart(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, s * .35); ctx.bezierCurveTo(-s * 1.2, -s * .4, -s * .5, -s * 1.1, 0, -s * .45); ctx.bezierCurveTo(s * .5, -s * 1.1, s * 1.2, -s * .4, 0, s * .35); fillStroke(ctx, col, Math.max(2, s * .14)); ctx.restore(); }
function topHat(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 230, 50); fillStroke(ctx, '#2a2a34', 8); rrect(ctx, -150, -260, 300, 260, 16); fillStroke(ctx, '#2a2a34', 8); ctx.fillStyle = '#c8202f'; ctx.fillRect(-150, -70, 300, 40); ctx.strokeRect(-150, -70, 300, 40); ctx.restore(); }
function slip(ctx, x, y, s, rot, txt) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -130, -55, 260, 110, 8); fillStroke(ctx, '#ffffff', 6); if (txt) text(ctx, txt, 0, 4, 58, '#d8202f', INK, 0); ctx.restore(); }
function chatWin(ctx, x, y, w, h, o = {}) { // generic chat window: no logo, no brand
  ctx.save(); ctx.translate(x, y); rrect(ctx, -w / 2, -h / 2, w, h, 22); fillStroke(ctx, '#ffffff', 8); rrect(ctx, -w / 2, -h / 2, w, 70, [22, 22, 0, 0]); fillStroke(ctx, '#e4e8f0', 6);
  [['#ff6b6b', -w / 2 + 40], ['#ffd84a', -w / 2 + 80], ['#7cd67c', -w / 2 + 120]].forEach(([c, xx]) => { circle(ctx, xx, -h / 2 + 35, 12); fillStroke(ctx, c, 3); });
  text(ctx, 'Chat', 0, -h / 2 + 36, 34, '#5a6070', INK, 0);
  if (o.ask) { const str = o.ask.slice(0, Math.floor(o.ask.length * clamp(o.typeK))); ctx.font = '700 38px Poppins'; const tw = Math.min(w - 120, ctx.measureText(o.ask).width + 50);
    rrect(ctx, w / 2 - 30 - tw, -h / 2 + 100, tw, 120, 20); fillStroke(ctx, '#2f63c9', 5); wrapText(ctx, str, w / 2 - 30 - tw + 25, -h / 2 + 135, tw - 50, 46, '#ffffff', 38); }
  if (o.reply) o.reply(ctx, -w / 2, -h / 2 + 250, w, h - 250);
  ctx.restore(); }
function wrapText(ctx, str, x, y, maxW, lh, col, size) { ctx.font = `700 ${size}px Poppins`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; let ln = '', yy = y; for (const w of str.split(' ')) { const tst = ln ? ln + ' ' + w : w; if (ctx.measureText(tst).width > maxW && ln) { ctx.fillText(ln, x, yy); ln = w; yy += lh; } else ln = tst; } ctx.fillText(ln, x, yy); }
function laptopBack(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createRadialGradient(0, -250, 20, 0, -250, 700); g.addColorStop(0, 'rgba(120,180,255,.35)'); g.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = g; ctx.fillRect(-800, -1000, 1600, 1100);
  ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(-260, -360); ctx.lineTo(260, -360); ctx.lineTo(300, 0); ctx.closePath(); fillStroke(ctx, '#9aa3b2', 8); rrect(ctx, -360, -10, 720, 36, 12); fillStroke(ctx, '#7a8292', 7); ctx.restore(); }
function digiClock(ctx, x, y, s, str) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -120, 520, 240, 30); fillStroke(ctx, '#1a1d26', 10); rrect(ctx, -220, -85, 440, 170, 14); fillStroke(ctx, '#0b0e14', 5); text(ctx, str, 0, 6, 130, '#ff4a4a', INK, 0, 'Poppins', 700); ctx.restore(); }
function calPage(ctx, x, y, s, day, month) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -190, 340, 380, 18); fillStroke(ctx, '#ffffff', 9); rrect(ctx, -170, -190, 340, 100, [18, 18, 0, 0]); fillStroke(ctx, '#d8202f', 9); text(ctx, month, 0, -138, 52, '#fff', INK, 0); text(ctx, day, 0, 50, 190, INK, INK, 0); ctx.restore(); }
function jesterHat(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [[-1, '#d8202f'], [0, '#ffd84a'], [1, '#2f8048']].forEach(([d, c]) => { const sw = Math.sin(t * 6 + d) * 8; ctx.beginPath(); ctx.moveTo(-70 + d * 40, 0); ctx.quadraticCurveTo(d * 90, -90, d * 140 + sw, -60 + Math.abs(d) * 20 - (d === 0 ? 70 : 0)); ctx.lineTo(d * 40 + 40, 0); ctx.closePath(); fillStroke(ctx, c, 7); circle(ctx, d * 140 + sw, -60 + Math.abs(d) * 20 - (d === 0 ? 70 : 0), 18); fillStroke(ctx, '#ffd84a', 5); });
  rrect(ctx, -120, -12, 240, 34, 14); fillStroke(ctx, '#7a3ac8', 7); ctx.restore(); }
const JESTER = { noZip: true, hair: 'none', cols: { jacket: '#7a3ac8', jacketDk: '#5a2a98' } };
const MAYOR = { noZip: true, hat: 'tophat', cols: { jacket: '#2a2a34', jacketDk: '#1a1a22', hair: '#8a8a94', hairDk: '#5a5a64' } };
function chain(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, -.62, .14, .15 * Math.PI, .85 * Math.PI); ctx.lineWidth = .025; ctx.strokeStyle = '#e8b830'; ctx.stroke(); circle(ctx, 0, -.47, .04); ctx.fillStyle = '#ffd84a'; ctx.fill(); ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function oldPaperBg(ctx, t) { const g = ctx.createRadialGradient(540, 800, 100, 540, 900, 1300); g.addColorStop(0, '#f0d8a8'); g.addColorStop(1, '#a87a48'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2400); }
function candleGlow(ctx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createRadialGradient(540, 900, 300, 540, 900, 1300); g.addColorStop(0, 'rgba(255,230,190,1)'); g.addColorStop(1, 'rgba(120,70,30,1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function blueGrade(ctx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(170,190,245,1)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(30,60,140,.15)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function villageBg(ctx, t) { oldPaperBg(ctx, t); ctx.fillStyle = '#c8a070'; ctx.fillRect(-300, 1300, W + 600, 900);
  [[60, '#b8805a'], [330, '#9a7050'], [620, '#c8905a'], [900, '#a87a50']].forEach(([hx, c], i) => { ctx.fillStyle = c; rrect(ctx, hx - 130, 700, 260, 600, 4); fillStroke(ctx, c, 6); ctx.beginPath(); ctx.moveTo(hx - 140, 700); ctx.lineTo(hx, 520 - i % 2 * 40); ctx.lineTo(hx + 140, 700); ctx.closePath(); fillStroke(ctx, '#7a4a2a', 6); rrect(ctx, hx - 50, 800, 100, 110, 6); fillStroke(ctx, '#f8e0a0', 5); });
  for (let i = 0; i < 9; i++) { const x = 40 + i * 125, y = 640 + Math.sin(i * 1.3) * 30; line(ctx, x, y, x + 125, 640 + Math.sin((i + 1) * 1.3) * 30, 3, '#6a4a2a'); ctx.beginPath(); ctx.moveTo(x + 40, y + 2); ctx.lineTo(x + 85, y + 2); ctx.lineTo(x + 62, y + 50); ctx.closePath(); fillStroke(ctx, ['#d8202f', '#ffd84a', '#2f63c9'][i % 3], 4); } }
function crowd(ctx, t, laughK, xs, y, s, seed = 1) { const cols = ['#8a5a3a', '#5a7a4a', '#7a4a6a', '#4a6a8a', '#9a7a3a'], hair = ['#3a2a1a', '#8a6a3a', '#c8c8d0', '#5a3a1a']; xs.forEach((x, i) => { const lk = laughK > 0 && Math.sin(t * 18 + i * 2) > 0;
  drawGuy(ctx, { x, y: y + (laughK > 0 ? Math.abs(Math.sin(t * 9 + i)) * -10 : 0), s, noZip: true, longHair: i % 3 === 1, cols: { jacket: cols[(i + seed) % 5], jacketDk: cols[(i + seed + 1) % 5], hair: hair[i % 4], hairDk: '#1a1008' }, arms: laughK > 0 && i % 2 ? { L: [-.2, -.5, 1], R: [.2, -.5, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: laughK > 0 ? { eyes: 'happy', mouth: lk ? 'grin' : 'open', turn: (540 - x) / 900 } : { eyes: 'normal', mouth: 'smile', turn: (540 - x) / 900 } }); }); }
function door(ctx, x, y, s, open) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -160, -600, 320, 600, 8); fillStroke(ctx, '#1a2440', 8); ctx.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 5; i++) { circle(ctx, -100 + i * 50, -500 + i * 40, 4); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-160, -600); ctx.lineTo(-160 + 320 * (1 - open * .75), -600 + open * 40); ctx.lineTo(-160 + 320 * (1 - open * .75), -open * 40); ctx.lineTo(-160, 0); ctx.closePath(); fillStroke(ctx, '#8a4a2a', 8); ctx.restore(); }

const SADBROW = .3;
// ---------- shots ----------
const SHOTS = []; window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const punchZ = (ctx, t, times, cx = 540, cy = 900, amt = .07) => { const k = Math.max(0, ...times.map(x => hitK(t, x, .25))); ctx.translate(cx, cy); ctx.scale(1 + k * amt, 1 + k * amt); ctx.translate(-cx, -cy); };
const B = [0, wd(12) - .1, wd(15) - .1, wd(19) - .1, wd(26) - .1, wd(35) - .1, wd(40) - .1, wd(42) - .1, wd(59) - .1, wd(68) - .1, wd(78) - .1, wd(87) - .1, wd(92) - .1, wd(99) - .1, wd(107) - .45, VO_DUR + .7];
const flash = (ctx, k) => { if (k > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); } };
function stampBig(ctx, x, y, s, k, txt, col) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-.14); const sc = s * (1 + (1 - easeOut(k)) * .7); ctx.scale(sc, sc); ctx.font = '700 64px Poppins'; const w = ctx.measureText(txt).width + 70; rrect(ctx, -w / 2, -60, w, 120, 16); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); ctx.restore(); stampMark(ctx, x, y, s, k, txt, col); }

// ===== 0. HOOK: a rolled poem WHAMs open like a roller blind, right in Tim's face. Signed "Sint". Zoom in on his shocked face: GEROAST?! =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const tz = wd(4) - .05, hit = hitK(t, .04, .35), hitZ = hitK(t, tz, .3);
  ctx.save(); const [sx, sy] = shake(t, 28 * Math.max(hit, hitZ * .8), 3); ctx.translate(sx, sy);
  const zk = ease(clamp((t - tz) / .25)), z = lerp(1, 1.55, zk); const [hx, hy] = HEAD(760, 1720, 1000);
  ctx.translate(lerp(540, hx, zk), lerp(960, hy + 120, zk)); ctx.scale(z, z); ctx.translate(-lerp(540, hx, zk), -lerp(960, hy + 120, zk));
  if (t < tz) burstBg(ctx, t, '#ffd23a', '#ffb000', 700, 800, .6); else burstBg(ctx, t, '#c8102f', '#ff3a3a', 700, 800, .6);
  if (t < tz) drawGuy(ctx, { x: 760, y: 1720, s: 1000, lean: -.06 * hit, arms: { L: [-.32, -.95, 1], R: [.33, -.9, 1] }, face: { eyes: 'happy', mouth: Math.sin(t * 16) > 0 ? 'grin' : 'open', look: [-1, 0] } });
  else drawGuy(ctx, { x: 760, y: 1720, s: 1000, headTilt: .08, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'half', mouth: 'frown', browAng: SADBROW, look: [-1, .5] } });
  const k = clamp((lt + .08) / .18); poemScroll(ctx, 330, 150, 520, 1350, easeOut(k), { sign: 'Sint', seed: 4 });
  if (k < 1) speedLines && speedLines(ctx, t, 330, 800, 1);
  ctx.restore();
  stampBig(ctx, 760, 300, 1.4, clamp((lt + .04) / .12) * (t < tz ? 1 : 0), 'WHAM!', '#d8202f');
  if (t > tz) stampBig(ctx, 540, 280, 1.55, clamp((t - tz) / .12), 'GEROAST?!', '#d8202f');
  flash(ctx, Math.max(hit, hitZ) * .5);
} });

// ===== 1. 4 december, 23:47 — blue night, clock + calendar slam in =====
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  ctx.fillStyle = '#141c38'; ctx.fillRect(-300, -300, W + 600, 2400); const g = ctx.createRadialGradient(540, 960, 100, 540, 960, 1100); g.addColorStop(0, 'rgba(80,120,220,.5)'); g.addColorStop(1, 'rgba(80,120,220,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const k1 = clamp((t - wd(12) + .05) / .2), k2 = clamp((t - wd(14) + .05) / .2);
  if (k1 > 0) { ctx.save(); ctx.translate(540, 520); ctx.rotate(-.06); ctx.scale(backOut(k1), backOut(k1)); calPage(ctx, 0, 0, 1.4, '4', 'DECEMBER'); ctx.restore(); }
  if (k2 > 0) { ctx.save(); ctx.translate(540, 1030); ctx.rotate(.04); ctx.scale(backOut(k2), backOut(k2)); digiClock(ctx, 0, 0, 1.4, Math.sin(t * 6) > -.3 ? '23:47' : '23 47'); ctx.restore(); }
  const [sx, sy] = shake(t, 14 * Math.max(hitK(t, wd(12), .25), hitK(t, wd(14), .25)), 3); ctx.translate(sx, sy);
} });

// ===== 2. The lottery hat: Tim pulls a slip — SANNE =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.06, B[3] - B[2], 540, 1000);
  ctx.fillStyle = '#1e2a50'; ctx.fillRect(-300, -300, W + 600, 2400);
  const pull = ease(clamp((t - wd(16)) / .4)), reveal = clamp((t - wd(17) + .05) / .15);
  drawGuy(ctx, { x: 380, y: 1900, s: 1000, arms: { L: [-.125, -.375], R: [.36, -.95 - pull * .15, 1] }, face: reveal > 0 ? { eyes: 'wide', mouth: 'o', look: [1, -1], browUp: 1 } : { eyes: 'squint', mouth: 'flat', look: [1, 1] } });
  topHat(ctx, 820, 1400, 1.0);
  for (let i = 0; i < 4; i++) slip(ctx, 750 + i * 45, 1150, .4, -.3 + i * .2, '');
  ctx.save(); ctx.globalAlpha = 1; slip(ctx, lerp(820, 700, pull), lerp(1150, 600, pull), lerp(.4, 1.3, reveal), -.1 + .1 * reveal, reveal > 0 ? 'SANNE' : ''); ctx.restore();
  if (reveal > 0) for (let i = 0; i < 5; i++) sparkle(ctx, 700 + Math.cos(i * 1.3) * 220, 600 + Math.sin(i * 1.3) * 120, 26, reveal);
  label(ctx, 'LOOTJES', 540, 200, 66, clamp(lt / .12), '#fff', '#2f63c9');
  blueGrade(ctx);
} });

// ===== 3. Tim, stressed, behind the laptop. Chat window: he types, a heart-covered poem rolls out =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.fillStyle = '#121a34'; ctx.fillRect(-300, -300, W + 600, 2400);
  drawGuy(ctx, { x: 540, y: 2050, s: 1000, arms: { L: [-.2, -.55, 1], R: [.2, -.55, 1] }, face: { eyes: 'wide', mouth: 'wavy', look: [0, 1], browAng: -.3 } });
  sweat(ctx, 700, 1060, 40, 1); sweat(ctx, 380, 1120, 30, Math.sin(t * 5) * .5 + .5);
  laptopBack(ctx, 540, 1840, 1.1, t);
  const typeK = clamp((t - wd(19) + .1) / .9), rk = ease(clamp((t - wd(24) + .05) / .55));
  blueGrade(ctx);
  chatWin(ctx, 540, 560, 900, 860, { ask: 'Schrijf sinterklaasgedicht voor Sanne', typeK, reply: (c, x, y, w, h) => { if (rk > 0) poemScroll(c, 0, y + 20, 620, 500, rk, { hearts: true, seed: 6 }); } });
} });

// ===== 4. Sanne reads over his shoulder, one eyebrow up: "Lieve Sanne, je bent zo fijn…" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[5] - B[4], 540, 900);
  ctx.fillStyle = '#121a34'; ctx.fillRect(-300, -300, W + 600, 2400);
  drawGuy(ctx, Object.assign({ x: 780, y: 1900, s: 900, headTilt: -.08, face: { eyes: 'half', mouth: talk(t, 26, 34) ? 'open' : 'flat', look: [-1, -.4], browOne: 1, turn: -.3 } }, SANNE));
  drawGuy(ctx, { x: 360, y: 2100, s: 950, arms: { L: [-.2, -.55, 1], R: [.2, -.55, 1] }, face: { eyes: 'normal', mouth: 'smile', look: [1, -.6], turn: .3 } });
  laptopBack(ctx, 360, 1900, 1.0, t);
  blueGrade(ctx);
  chatWin(ctx, 540, 600, 900, 800, { reply: (c, x, y, w, h) => { poemScroll(c, 0, y - 160, 740, 600, 1, { hearts: true, title: 'Lieve Sanne,', titleSize: 60, lineSize: 50, lines: ['je bent zo fijn,', 'zo lief, zo klein…', 'je hart is puur', 'als zonneschijn ♥'] }); } });
  if (t > wd(31)) slam(ctx, 'WAAR IS DE SNEER?', 540, 1180, 60, t, wd(31), '#d8202f');
} });

// ===== 5. Tim turns, palms up: "Waarom moet het eigenlijk gemeen?" =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  ctx.translate(540, 800); const z = lerp(1.15, 1.04, ease(clamp(lt / .15))); ctx.scale(z, z); ctx.translate(-540, -800);
  burstBg(ctx, t, '#2f63c9', '#4a7ee0', 540, 700, -.3);
  drawGuy(ctx, { x: 540, y: 1740, s: 1000, arms: { L: [-.3, -.52, 1], R: [.3, -.52, 1] }, face: { eyes: 'wide', mouth: talk(t, 35, 39) ? 'open' : 'o', browUp: 1 } });
  [[200, 520, .8], [880, 450, .9], [840, 920, .6]].forEach(([x, y, s], i) => questionMark(ctx, x, y, s, clamp((t - wd(35 + i * 2)) / .18), t + i));
} });

// ===== 6. Sanne into the camera: "Goeie vraag." =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.translate(540, 800); const z = lerp(1.0, 1.1, ease(clamp(lt / (B[7] - B[6])))); ctx.scale(z, z); ctx.translate(-540, -800);
  ctx.fillStyle = '#1a2448'; ctx.fillRect(-300, -300, W + 600, 2400);
  drawGuy(ctx, Object.assign({ x: 540, y: 1760, s: 1050, face: { eyes: 'normal', mouth: talk(t, 40, 41) ? 'open' : 'flat', look: [0, 0], browOne: 1 } }, SANNE));
  questionMark(ctx, 540, 330, 1.0, clamp(lt / .2), t);
  blueGrade(ctx);
} });

// ===== 7. Old village feast (candlelight / old paper): the jester points and laughs at the mayor — the whole village laughs, the mayor too =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.08, B[8] - B[7], 540, 1100);
  villageBg(ctx, t);
  const laugh = t > wd(52) - .2 ? 1 : 0, mayorLaugh = t > wd(55) - .1;
  crowd(ctx, t, laugh, [60, 200, 880, 1020], 1500, 420, 2);
  drawGuy(ctx, Object.assign({ x: 720, y: 1620, s: 620, face: mayorLaugh ? { eyes: 'happy', mouth: Math.sin(t * 18) > 0 ? 'grin' : 'open', turn: -.4, blush: 1 } : { eyes: 'wide', mouth: 'o', turn: -.4, blush: 1 } }, MAYOR));
  chain(ctx, 720, 1620, 620);
  drawGuy(ctx, Object.assign({ x: 330, y: 1620 - Math.abs(Math.sin(t * 8)) * 10, s: 620, arms: { L: [-.125, -.375], R: [.42, -.62, 1] }, face: { eyes: 'happy', mouth: Math.sin(t * 16) > 0 ? 'grin' : 'open', turn: .4 } }, JESTER));
  { const [hx, hy] = HEAD(330, 1620 - Math.abs(Math.sin(t * 8)) * 10, 620); jesterHat(ctx, hx, hy - 75, .75, t); }
  label(ctx, 'OUDE TRADITIE', 540, 200, 64, clamp(lt / .12), '#fff', '#7a4a2a');
  if (t > wd(48) - .05) slam(ctx, '1× PER JAAR', 540, 330, 70, t, wd(48) - .05, '#d8202f');
  if (t > wd(55) - .05) slam(ctx, 'SPOTTEND DE WAARHEID', 540, 460, 56, t, wd(55) - .05, '#2f8048');
  grade3(ctx, 'sepia'); candleGlow(ctx);
} });

// ===== 8. "Via iemand van buiten": the jester walks in from outside the village sign. Nobody angry =====
SHOTS.push({ start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
  oldPaperBg(ctx, t); ctx.fillStyle = '#c8a070'; ctx.fillRect(-300, 1300, W + 600, 900); ctx.fillStyle = '#b89060'; ctx.fillRect(-300, 1380, W + 600, 120);
  ctx.save(); ctx.translate(640, 1380); line(ctx, 0, 0, 0, -300, 14, '#6a4a2a'); rrect(ctx, -150, -420, 300, 140, 10); fillStroke(ctx, '#f8f0d8', 8); text(ctx, 'DORP', 0, -348, 64, INK, INK, 0); ctx.restore();
  for (let i = 0; i < 3; i++) { const hx = 820 + i * 170; ctx.fillStyle = '#a8784a'; rrect(ctx, hx, 1000, 150, 380, 4); fillStroke(ctx, '#a8784a', 6); ctx.beginPath(); ctx.moveTo(hx - 10, 1000); ctx.lineTo(hx + 75, 880); ctx.lineTo(hx + 160, 1000); ctx.closePath(); fillStroke(ctx, '#7a4a2a', 6); }
  const wk = ease(clamp(lt / 1.3)), jx = lerp(-150, 470, wk);
  drawGuy(ctx, Object.assign({ x: jx, y: 1560 - (wk < 1 ? Math.abs(Math.sin(t * 12)) * 14 : 0), s: 520, legs: wk < 1 ? { L: [-.1 + Math.sin(t * 12) * .08, 0], R: [.1 - Math.sin(t * 12) * .08, 0] } : undefined, face: { eyes: 'happy', mouth: 'grin', turn: .5 } }, JESTER));
  { const [hx, hy] = HEAD(jx, 1560, 520); jesterHat(ctx, hx, hy - 63, .63, t); }
  ctx.save(); const ak = clamp((lt - .15) / .3); ctx.globalAlpha = ak; line(ctx, 60, 900, 360, 900, 14, '#d8202f'); ctx.beginPath(); ctx.moveTo(390, 900); ctx.lineTo(340, 870); ctx.lineTo(340, 930); ctx.closePath(); ctx.fillStyle = '#d8202f'; ctx.fill(); ctx.restore();
  label(ctx, 'VAN BUITEN', 220, 820, 50, ak, '#fff', '#d8202f');
  const nk = clamp((t - wd(65) + .1) / .2);
  if (nk > 0) { crowd(ctx, t, 1, [130, 330, 540, 750, 950], 760, 330, 3); ctx.save(); ctx.translate(540, 300); ctx.scale(backOut(nk), backOut(nk)); rrect(ctx, -330, -70, 660, 140, 24); fillStroke(ctx, '#ffffff', 8); text(ctx, 'NIEMAND BOOS', -40, 4, 60, INK, INK, 0); ctx.beginPath(); ctx.moveTo(220, 0); ctx.lineTo(255, 36); ctx.lineTo(310, -40); ctx.lineWidth = 16; ctx.strokeStyle = '#2f8048'; ctx.stroke(); ctx.restore(); }
  grade3(ctx, 'sepia'); candleGlow(ctx);
} });

// ===== 9. "Bij ons doet Sinterklaas dat": Sint's silhouette with mitre leafs through his big book and chuckles =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.0, B[10] - B[9], 540, 1000);
  oldPaperBg(ctx, t); const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 700); g.addColorStop(0, 'rgba(255,240,190,.9)'); g.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const chuckle = t > wd(73) - .1 ? Math.abs(Math.sin(t * 14)) * 8 : 0;
  nicolaasSil(ctx, 480, 1650 - chuckle, 2.3, 0);
  // big book held in front, pages flipping
  ctx.save(); ctx.translate(640, 1150 - chuckle); ctx.rotate(-.08); rrect(ctx, -260, -170, 520, 340, 16); fillStroke(ctx, '#8a1a1a', 9); rrect(ctx, -240, -150, 235, 300, 6); fillStroke(ctx, '#f8ecd0', 5); rrect(ctx, 5, -150, 235, 300, 6); fillStroke(ctx, '#f8ecd0', 5);
  scribbleLines(ctx, -220, -110, 190, 6, 44, 3, 'rgba(60,40,20,.6)', 5); scribbleLines(ctx, 25, -110, 190, 6, 44, 8, 'rgba(60,40,20,.6)', 5);
  const fp = (t * 2.2) % 1; ctx.save(); ctx.scale(Math.cos(fp * Math.PI), 1); rrect(ctx, 0, -150, 235, 300, 6); fillStroke(ctx, '#fff6e0', 5); ctx.restore(); ctx.restore();
  if (t > wd(73) - .1) { text(ctx, 'HAHA', 860, 560 + Math.sin(t * 9) * 10, 70, '#fff', INK, 10); }
  if (t > wd(73) - .05) slam(ctx, 'SINT MAG ALLES ZEGGEN', 540, 260, 58, t, wd(73) - .05, '#d8202f');
  else label(ctx, 'BIJ ONS: SINTERKLAAS', 540, 260, 58, clamp(lt / .12), '#fff', '#8a1a1a');
  grade3(ctx, 'sepia'); candleGlow(ctx);
} });

// ===== 10. Candlelit living room: an uncle reads his poem, goes bright red, but laughs. Nobody fights with Sint =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.06, B[11] - B[10], 540, 1000);
  homeRoom(ctx, t);
  candle(ctx, 880, 1420, 1.1, t); candle(ctx, 160, 1420, .9, t + 1);
  const red = clamp((t - wd(80)) / .5), laugh = t > wd(83) - .1;
  drawGuy(ctx, { x: 540, y: 1720, s: 900, noZip: true, cols: { jacket: '#5a7a4a', jacketDk: '#4a6a3a', hair: '#8a8a94', hairDk: '#5a5a64', head: red > 0 ? mixHex('#ffffff', '#ff8a8a', red) : '#ffffff' }, arms: { L: [-.27, -.63, 1], R: [.27, -.63, 1] },
    face: laugh ? { eyes: 'happy', mouth: Math.sin(t * 18) > 0 ? 'grin' : 'open', blush: 1 } : { eyes: 'wide', mouth: 'wavy', blush: 1 } });
  poemScroll(ctx, 540, 1153, 400, 400, 1, { seed: 9 }); // held in front of him with both hands on the top roller
  for (const hx of [540 - .27 * 900, 540 + .27 * 900]) { circle(ctx, hx, 1720 - .63 * 900, 30); fillStroke(ctx, '#ffffff', 7); }
  if (laugh) text(ctx, 'HAHA!', 200, 700 + Math.sin(t * 9) * 10, 80, '#ffd84a', INK, 10);
  if (t > wd(84) - .05) slam(ctx, 'GEEN RUZIE MET DE SINT', 540, 260, 54, t, wd(84) - .05, '#2f8048');
  grade3(ctx, 'sepia'); candleGlow(ctx);
} });

// ===== 11. Pakjesavond: warm room, presents; Tim rises proudly with a tiny note; Sanne on the sofa, sweet smile =====
const pakjesRoom = (ctx, t) => { homeRoom(ctx, t); for (const [x, w, h, c] of [[120, 160, 120, '#d8202f'], [270, 120, 160, '#2f63c9'], [930, 180, 110, '#2f8048'], [820, 110, 90, '#ffd84a']]) gift(ctx, x, 1560, w, h, c, c === '#ffd84a' ? '#d8202f' : '#ffd84a'); };
SHOTS.push({ start: B[11], end: B[12], tr: 'whip', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[12] - B[11], 540, 1100);
  pakjesRoom(ctx, t); sofa(ctx, 720, 1500, .75);
  drawGuy(ctx, Object.assign(sitFront(740, 520, { face: { eyes: 'happy', mouth: 'smile', turn: -.4 } }), SANNE));
  const up = ease(clamp(lt / .4));
  drawGuy(ctx, { x: 330, y: 1560 + (1 - up) * 120, s: 600, lean: (1 - up) * .2, arms: { L: [-.125, -.375], R: [.2, -.75, 1] }, prop: (c, k, p) => { if (k === 'R') slip(c, p[0] + .03, p[1] - .05, 1 / 600 * .55, .1, ''); }, face: { eyes: 'half', mouth: 'grin', browOne: 1, turn: .2 } });
  slam(ctx, 'PAKJESAVOND', 540, 220, 76, t, B[11] + .05, '#d8202f');
  grade3(ctx, 'warm');
} });

// ===== 12. Tim reads his roast: snoring-train bubble =====
SHOTS.push({ start: B[12], end: B[13], tr: 'cut', draw(ctx, lt, t) {
  ctx.translate(540, 900); const z = lerp(1.12, 1.0, ease(clamp(lt / .15))); ctx.scale(z, z); ctx.translate(-540, -900);
  pakjesRoom(ctx, t);
  drawGuy(ctx, { x: 540, y: 1900, s: 1000, arms: { L: [-.125, -.375], R: [.25, -.75, 1] }, prop: (c, k, p) => { if (k === 'R') slip(c, p[0] + .02, p[1] - .06, 1 / 1000 * .7, .1, ''); }, face: { eyes: 'half', mouth: talk(t, 92, 98) ? 'open' : 'grin', browOne: 1 } });
  const bk = clamp((t - wd(93)) / .2);
  thoughtCloud(ctx, 540, 470, 760, 440, bk, (c) => { // sleeping Sanne snoring like a steam train
    const tx = Math.sin(t * 3) * 30; c.save(); c.translate(tx, 40);
    rrect(c, -200, -60, 260, 110, 14); fillStroke(c, '#d8202f', 6); rrect(c, 60, -130, 130, 180, 12); fillStroke(c, '#2a2a34', 6); rrect(c, -170, -130, 50, 70, 6); fillStroke(c, '#2a2a34', 6);
    for (const wx of [-140, -40, 120]) { circle(c, wx, 60, 40); fillStroke(c, '#2a2a34', 6); }
    for (let i = 0; i < 3; i++) { const ph = (t * 1.3 + i / 3) % 1; c.globalAlpha = 1 - ph; circle(c, -145 - ph * 60, -150 - ph * 140, 26 + ph * 30); fillStroke(c, '#e8e8ee', 4); } c.globalAlpha = 1;
    c.restore(); text(c, 'ZZZ', 250, -150 + Math.sin(t * 5) * 8, 70, '#2f63c9', '#fff', 8); });
  if (t > wd(98) - .05) { const [sx, sy] = shake(t, 10 * hitK(t, wd(98), .3), 3); ctx.translate(sx, sy); slam(ctx, 'TOET TOET!', 540, 860, 60, t, wd(98) - .05, '#d8202f'); }
  grade3(ctx, 'warm');
} });

// ===== 13. "Gelukkig zegt Sint dit, en niet ik. Fijn!" — Tim smug, Sanne smiles sweetly =====
SHOTS.push({ start: B[13], end: B[14], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[14] - B[13], 540, 1100);
  pakjesRoom(ctx, t); sofa(ctx, 740, 1500, .75);
  drawGuy(ctx, Object.assign(sitFront(760, 520, { face: { eyes: 'happy', mouth: 'smile', turn: -.4, look: [-1, -.3] } }), SANNE));
  const fijn = t > wd(106) - .05;
  drawGuy(ctx, { x: 320, y: 1560, s: 620, arms: fijn ? { L: [-.1, -.43, 'hip'], R: [.1, -.43, 'hip'] } : { L: [-.125, -.375], R: [.25, -1.0, 1] }, face: fijn ? { eyes: 'happy', mouth: 'grin', turn: .3 } : { eyes: 'half', mouth: talk(t, 99, 105) ? 'open' : 'grin', browOne: 1, turn: .3 } });
  if (!fijn && t > wd(100) - .05) { label(ctx, '— SINT', 330, 560, 54, clamp((t - wd(100)) / .15), '#fff', '#8a1a1a'); }
  if (fijn) { for (let i = 0; i < 4; i++) sparkle(ctx, 320 + [-200, 200, -150, 170][i], 900 + [0, -40, 200, 220][i], 30, 1); slam(ctx, 'FIJN!', 330, 520, 90, t, wd(106) - .05, '#2f8048'); }
  grade3(ctx, 'warm');
} });

// ===== 14. Payoff: Sanne smiles, "Leuk." pulls a giant roll from behind the sofa, drops it: it rolls across the room, under the table,
//            out the front door, down the street. "Ik had jou ook." Tim watches it go, the colour drains from his face. =====
SHOTS.push({ start: B[14], end: B[15], tr: 'cut', draw(ctx, lt, t) {
  const tDrop = wd(108) - .1, tEnd = we(111) - .1;
  const rollK = clamp((t - tDrop) / (tEnd - tDrop)); // 0..1 roll journey
  if (t < tEnd) {
    const x1r = lerp(700, 4300, rollK * rollK * .4 + rollK * .6), camX = clamp((x1r - 620) / 3000) * 3000; ctx.save(); ctx.translate(-Math.min(camX, 2900), 0);
    { const zz = lerp(1.35, 1, ease(clamp((t - tDrop) / .35))); ctx.translate(400, 1350); ctx.scale(zz, zz); ctx.translate(-400, -1350); }
    // room 0..1300, hall/door at 1500, street beyond
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 1700, 2400); ctx.clip(); pakjesRoom(ctx, t); ctx.restore();
    ctx.fillStyle = '#7a4a3a'; ctx.fillRect(1400, -300, 400, 2400); ctx.fillStyle = '#5a3a2a'; ctx.fillRect(1400, 1500, 400, 900); door(ctx, 1600, 1500, 1.2, clamp((rollK - .35) / .15));
    const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#141c3a'); g.addColorStop(1, '#2a3a6a'); ctx.fillStyle = g; ctx.fillRect(1800, -300, 2400, 1800); ctx.fillStyle = '#3a3a44'; ctx.fillRect(1800, 1500, 2400, 900);
    for (let i = 0; i < 5; i++) { const hx = 1900 + i * 420; ctx.fillStyle = '#2a3050'; ctx.fillRect(hx, 800, 360, 700); rrect(ctx, hx + 60, 950, 100, 120, 6); fillStroke(ctx, '#ffd84a', 5); rrect(ctx, hx + 200, 950, 100, 120, 6); fillStroke(ctx, '#ffd84a', 5); }
    // table in the room
    rrect(ctx, 980, 1300, 360, 40, 8); fillStroke(ctx, '#a8784a', 7); line(ctx, 1010, 1340, 1010, 1500, 14, '#8a5a3a'); line(ctx, 1310, 1340, 1310, 1500, 14, '#8a5a3a');
    sofa(ctx, 560, 1500, .75);
    const pulling = clamp((t - B[14]) / .45);
    const hold = t < tDrop && pulling > .55; drawGuy(ctx, Object.assign(sitFront(580, 520, { arms: hold ? { L: [-.22, -1.08, 1], R: [.22, -1.08, 1] } : t < tDrop ? { L: [-.04, -.39, -1], R: [.3, -.7, 1] } : { L: [-.04, -.39, -1], R: [.04, -.39, -1] }, face: { eyes: 'happy', mouth: talk(t, 107, 111) ? 'open' : 'smile', turn: -.2 } }), SANNE));
    drawGuy(ctx, { x: 260, y: 1560, s: 600, face: { eyes: t > tDrop ? 'wide' : 'half', mouth: t > tDrop ? 'o' : 'grin', turn: .3 + rollK * .4, look: [1, 0] } });
    if (t < tDrop) { const py = hold ? 990 : lerp(1500, 1000, ease(pulling / .55)), px = hold ? 580 : lerp(820, 600, ease(pulling / .55)); paperRoll(ctx, px, py, 95, 330, hold ? 0 : -.6); if (hold) text(ctx, 'VOOR TIM', 580, 860, 44, '#d8202f', '#fff', 8); }
    else { const x0 = 700, x1 = x1r, r = lerp(110, 60, rollK); ctx.fillStyle = '#f6e8c4'; ctx.fillRect(x0, 1500 - 12, x1 - x0, 22); line(ctx, x0, 1492, x1, 1492, 4); scribbleLines(ctx, x0 + 20, 1499, x1 - x0 - 40, 1, 1, 3, 'rgba(60,40,20,.5)', 3);
      ctx.save(); ctx.translate(x1, 1500 - r); ctx.rotate(t * 25); circle(ctx, 0, 0, r); fillStroke(ctx, '#f2e2b8', 6); circle(ctx, 0, 0, r * .3); ctx.fillStyle = '#b8985a'; ctx.fill(); line(ctx, -r * .7, 0, r * .7, 0, 4); ctx.restore(); }
    ctx.restore();
  } else { // Tim, drained of colour, the paper trail running out the door behind him
    const k = clamp((t - tEnd) / .25);
    homeRoom(ctx, t); ctx.fillStyle = '#f6e8c4'; ctx.fillRect(-300, 1640, W + 600, 30); line(ctx, -300, 1640, W + 300, 1640, 4);
    drawGuy(ctx, { x: 540, y: 1900, s: 1050, arms: { L: [-.125, -.375], R: [.125, -.375] }, cols: { head: mixHex('#ffffff', '#c8d0d8', k), jacket: mixHex('#2f4f86', '#8a909a', k), jacketDk: mixHex('#253f6c', '#6a707a', k), hair: mixHex('#f2c94c', '#c8c8b0', k) }, face: { eyes: 'wide', mouth: 'flat', look: [1, 0], browUp: 1 } });
    sweat(ctx, 760, 820, 46, k);
  }
  grade3(ctx, 'warm');
} });
function mixHex(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
