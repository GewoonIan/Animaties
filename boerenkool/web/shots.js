// Je luistert al 27 jaar naar een eenmalige uitzending — shots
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

function mixHex(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * k).toString(16).padStart(2, '0')).join(''); }

// ---------- props for the top2000 reel (no broadcaster logo, no band, no lyrics) ----------
function oldRadio(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const on = o.on || 0;
  line(ctx, 150, -200, 260, -420, 8, '#8a909a'); circle(ctx, 260, -420, 10); fillStroke(ctx, '#c8ccd0', 4);
  rrect(ctx, -300, -200, 600, 340, 40); fillStroke(ctx, o.col || '#c8302f', 10); rrect(ctx, -300, -200, 600, 340, 40); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill();
  circle(ctx, -140, -30, 110); fillStroke(ctx, '#3a3440', 8); const pulse = on ? 1 + Math.max(0, Math.sin(t * 18)) * .06 : 1; circle(ctx, -140, -30, 70 * pulse); fillStroke(ctx, '#5a5460', 6); circle(ctx, -140, -30, 20); ctx.fillStyle = '#8a8490'; ctx.fill();
  rrect(ctx, 20, -140, 240, 90, 12); fillStroke(ctx, on ? '#ffe9a0' : '#d8d0b8', 6); for (let i = 0; i < 9; i++) line(ctx, 40 + i * 25, -120, 40 + i * 25, i % 2 ? -100 : -90, 3); line(ctx, 40 + ((o.tune || .6) * 200), -135, 40 + ((o.tune || .6) * 200), -55, 6, '#d8202f');
  circle(ctx, 80, 50, 40); fillStroke(ctx, '#e8e4dc', 6); circle(ctx, 200, 50, 40); fillStroke(ctx, '#e8e4dc', 6);
  if (o.dust > 0) { ctx.save(); ctx.globalAlpha = o.dust; rrect(ctx, -300, -200, 600, 340, 40); ctx.fillStyle = 'rgba(150,140,120,.55)'; ctx.fill(); ctx.restore(); }
  if (on > 0 && o.notes !== false) for (let i = 0; i < 3; i++) { const ph = (t * .9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * on; note8(ctx, -140 + Math.sin(ph * 6 + i) * 60, -200 - ph * 300, 1); ctx.restore(); }
  ctx.restore(); }
function note8(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 26, 19); ctx.fillStyle = INK; ctx.fill(); line(ctx, 22, 0, 22, -80, 8); line(ctx, 22, -80, 52, -55, 8); ctx.restore(); }
function tag(ctx, x, y, s, txt, rot = .15) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); line(ctx, -120, -70, -60, -10, 4, '#8a6a3a'); rrect(ctx, -70, -40, 300, 90, 12); fillStroke(ctx, '#f8ecc8', 6); circle(ctx, -45, 5, 10); fillStroke(ctx, '#fff', 3); text(ctx, txt, 85, 6, 46, '#c8202f', INK, 0); ctx.restore(); }
function yearCal(ctx, x, y, s, year) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -230, -180, 460, 360, 22); fillStroke(ctx, '#ffffff', 9); rrect(ctx, -230, -180, 460, 90, [22, 22, 0, 0]); fillStroke(ctx, '#d8202f', 9); circle(ctx, -120, -180, 16); fillStroke(ctx, '#aaa', 4); circle(ctx, 120, -180, 16); fillStroke(ctx, '#aaa', 4); text(ctx, String(year), 0, 50, 150, INK, INK, 0); ctx.restore(); }
function headphones(ctx, x, y, s, flip = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s); ctx.beginPath(); ctx.arc(0, -.87, .17, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = .035; ctx.strokeStyle = '#2a2a34'; ctx.stroke(); rrect(ctx, -.215, -.93, .075, .15, .03); ctx.fillStyle = '#d8202f'; ctx.fill(); ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.stroke(); rrect(ctx, .14, -.93, .075, .15, .03); ctx.fill(); ctx.stroke(); ctx.restore(); }
function checklist(ctx, x, y, s, n, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -110, -150, 220, 300, 10); fillStroke(ctx, '#ffffff', 6); for (let i = 0; i < 6; i++) { line(ctx, -40, -100 + i * 44, 80, -100 + i * 44, 5, 'rgba(0,0,0,.3)'); if (i < n) { ctx.beginPath(); ctx.moveTo(-85, -102 + i * 44); ctx.lineTo(-72, -88 + i * 44); ctx.lineTo(-52, -118 + i * 44); ctx.lineWidth = 7; ctx.strokeStyle = '#2f8048'; ctx.stroke(); } else { rrect(ctx, -88, -112 + i * 44, 26, 26, 4); fillStroke(ctx, null, 4); } } ctx.restore(); }
function rose(ctx, x, y, s, wilt = 0, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -120, 0 + wilt * 60, -200 + wilt * 40); ctx.lineWidth = 10; ctx.strokeStyle = mixHex('#2f8048', '#7a6a3a', wilt); ctx.stroke();
  ctx.save(); ctx.translate(-12, -100); ctx.rotate(-.6); ellipse(ctx, 0, 0, 30, 12); fillStroke(ctx, mixHex('#3a9a4a', '#8a7a4a', wilt), 4); ctx.restore();
  ctx.save(); ctx.translate(wilt * 60, -200 + wilt * 40); ctx.rotate(wilt * 2.2); const c = mixHex('#e8203f', '#5a3a2a', wilt), c2 = mixHex('#b8102f', '#3a2a1a', wilt);
  ellipse(ctx, 0, -20, 46 - wilt * 12, 40 - wilt * 10); fillStroke(ctx, c, 6); ctx.beginPath(); ctx.arc(0, -24, 22 - wilt * 6, .2, 5.2); ctx.lineWidth = 5; ctx.strokeStyle = c2; ctx.stroke(); ctx.restore(); ctx.restore(); }
function crtMonitor(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -150, 340, 270, 20); fillStroke(ctx, '#d8d0bc', 8); rrect(ctx, -140, -125, 280, 200, 26); fillStroke(ctx, '#2a4a3a', 6);
  ctx.save(); rrect(ctx, -140, -125, 280, 200, 26); ctx.clip(); for (let i = 0; i < 6; i++) line(ctx, -110, -95 + i * 30, -110 + 140 + ((i * 37) % 90), -95 + i * 30, 7, 'rgba(120,255,150,.75)'); ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let yy = -125; yy < 75; yy += 6) ctx.fillRect(-140, yy, 280, 2); ctx.restore();
  rrect(ctx, -60, 120, 120, 40, 6); fillStroke(ctx, '#c8c0ac', 6); rrect(ctx, -200, 160, 400, 60, 10); fillStroke(ctx, '#d8d0bc', 7); ctx.restore(); }
function bigBoard(ctx, x, y, s, txt, t, lights = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -300, -150, 600, 300, 24); fillStroke(ctx, '#1a1d2a', 10); text(ctx, txt, 0, 10, 190, lights > 0 ? '#ffd84a' : '#f8f0d8', INK, 0); if (lights > 0) for (let i = 0; i < 26; i++) { const a = i / 26; const px = a < .5 ? -280 + a * 2 * 560 : 280 - (a - .5) * 2 * 560, py = a < .5 ? -130 : 130; circle(ctx, px, py, 12); ctx.fillStyle = Math.sin(t * 12 + i) > 0 ? '#ffd84a' : '#ff6b3a'; ctx.globalAlpha = lights; ctx.fill(); ctx.globalAlpha = 1; } ctx.restore(); }
function songList(ctx, x, y, s, tapK) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -230, 340, 460, 12); fillStroke(ctx, '#ffffff', 7); text(ctx, '2000 BESTE', 0, -180, 40, INK, INK, 0); text(ctx, 'LIEDJES', 0, -138, 40, INK, INK, 0); text(ctx, 'VAN DE EEUW', 0, -96, 30, '#c8202f', INK, 0);
  for (let i = 0; i < 7; i++) { text(ctx, (i + 1) + '.', -130, -40 + i * 38, 26, INK, INK, 0, 'Poppins', 700, 'left'); line(ctx, -90, -40 + i * 38, 130 - (i * 23) % 70, -40 + i * 38, 5, 'rgba(0,0,0,.3)'); } ctx.restore(); }
function firework(ctx, x, y, t, t0, col, r = 220) { const k = (t - t0); if (k < 0 || k > 1.2) return; const e = easeOut(clamp(k / .5)); ctx.save(); ctx.globalAlpha = clamp(1.2 - k); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; line(ctx, x + Math.cos(a) * r * e * .5, y + Math.sin(a) * r * e * .5 + k * 40, x + Math.cos(a) * r * e, y + Math.sin(a) * r * e + k * 60, 8, col); } ctx.restore(); }
function startBtn(ctx, x, y, s, press) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -180, -40, 360, 120, 20); fillStroke(ctx, '#5a5460', 8); const d = press * 26; rrect(ctx, -150, -90 + d, 300, 110, 26); fillStroke(ctx, '#2f8048', 8); text(ctx, 'START', 0, -36 + d, 64, '#fff', INK, 0); ctx.restore(); }
function goldOne(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -130, 220, 260, 24); fillStroke(ctx, '#ffd23a', 9); rrect(ctx, -86, -106, 172, 212, 16); fillStroke(ctx, '#ffe680', 5); text(ctx, '1', 0, 10, 170, '#b8860b', INK, 0); ctx.restore(); }
const PJ = { noZip: true, cols: { jacket: '#7fb0e8', jacketDk: '#5f90c8', leg: '#7fb0e8' } };
const MANAGER = { glasses: true, noZip: true, cols: { jacket: '#8a909a', jacketDk: '#6a707a', hair: '#6a4a2a', hairDk: '#4a3018' } };
function xmasLights(ctx, t, y0 = 120) { for (let i = 0; i < 14; i++) { const x = 20 + i * 80, y = y0 + Math.sin(i * .8) * 24; circle(ctx, x, y, 14); ctx.fillStyle = ['#ffd84a', '#ff6b3a', '#7cd67c', '#6ab0ff'][i % 4]; ctx.globalAlpha = .65 + .35 * Math.sin(t * 4 + i); ctx.fill(); ctx.globalAlpha = 1; } ctx.beginPath(); for (let i = 0; i < 14; i++) { const x = 20 + i * 80, y = y0 - 14 + Math.sin(i * .8) * 24; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = 3; ctx.strokeStyle = '#2a3a2a'; ctx.stroke(); }
function nineties(ctx, t) { grade3(ctx, 'sepia'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2); const R = rng(Math.floor(t * 24)); ctx.fillStyle = 'rgba(40,20,0,.25)'; for (let i = 0; i < 30; i++) ctx.fillRect(R() * W, R() * H, 2 + R() * 3, 2 + R() * 3); ctx.restore(); }

// ---------- shots ----------
const SHOTS = []; window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const flash = (ctx, k) => { if (k > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); } };
function stampBig(ctx, x, y, s, k, txt, col) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-.14); const sc = s * (1 + (1 - easeOut(k)) * .7); ctx.scale(sc, sc); ctx.font = '700 64px Poppins'; const w = ctx.measureText(txt).width + 70; rrect(ctx, -w / 2, -60, w, 120, 16); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); ctx.restore(); stampMark(ctx, x, y, s, k, txt, col); }

// ---------- props for the boerenkool reel (no brands or logos: the bag only says BOERENKOOL) ----------
const FL = 1560, CT = 1240;
function sunK(ctx, x, y, r, t) { ctx.save(); const g = ctx.createRadialGradient(x, y, r * .5, x, y, r * 3); g.addColorStop(0, 'rgba(255,230,120,.7)'); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  ctx.translate(x, y); ctx.rotate(t * .6); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); line(ctx, 0, r * 1.2, 0, r * 1.65, r * .14, '#ffb000'); } ctx.restore(); circle(ctx, x, y, r); fillStroke(ctx, '#ffd23a', r * .07); }
function shades(ctx, x, y, w, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (const sd of [-1, 1]) { rrect(ctx, sd * w * .27 - w * .22, -w * .13, w * .44, w * .28, w * .1); fillStroke(ctx, '#1a1a22', w * .035); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(sd * w * .27 - w * .14, -w * .08, w * .1, w * .05); } line(ctx, -w * .06, -w * .06, w * .06, -w * .06, w * .035); ctx.restore(); }
// clear bag of chopped kale with a plain white label: BOERENKOOL
function kaleBag(ctx, x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-140, -190); ctx.lineTo(140, -190); ctx.quadraticCurveTo(160, 0, 145, 200); ctx.lineTo(-145, 200); ctx.quadraticCurveTo(-160, 0, -140, -190); ctx.closePath(); };
  body(); ctx.fillStyle = 'rgba(225,245,215,.9)'; ctx.fill();
  ctx.save(); body(); ctx.clip(); const R = rng(5), fill = o.fill == null ? 1 : o.fill, top = lerp(200, -170, fill);
  for (let i = 0; i < 46; i++) { const px = (R() - .5) * 280, py = lerp(top, 200, R()); curly(ctx, px, py, 18 + R() * 14, i % 3 ? '#2f7a3a' : '#4a9a4a', R() * 6); } ctx.restore();
  body(); fillStroke(ctx, null, 8); line(ctx, -110, -150, -118, 150, 10, 'rgba(255,255,255,.65)');
  for (const yy of [-190, 200]) { rrect(ctx, -150, yy - 20, 300, 40, 6); fillStroke(ctx, '#e8f4e0', 6); for (let i = -130; i <= 130; i += 20) line(ctx, i, yy - 16, i, yy + 16, 3, 'rgba(0,0,0,.18)'); }
  rrect(ctx, -120, -10, 240, 90, 12); fillStroke(ctx, '#ffffff', 6); text(ctx, 'BOERENKOOL', 0, 36, 38, '#2f7a3a', INK, 0);
  if (o.shades) shades(ctx, 0, -95, 240, 0);
  if (o.smile) { ctx.beginPath(); ctx.arc(0, -55, 30, .2 * Math.PI, .8 * Math.PI); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function curly(ctx, x, y, r, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, rr = r * (1 + .22 * Math.sin(a * 7)); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8); } ctx.closePath(); fillStroke(ctx, col, Math.max(2, r * .12)); ctx.restore(); }
// frilly kale leaf from (0,0) along +x
function kaleLeaf(ctx, len, w, col, frost = 0, glass = 0) {
  ctx.beginPath(); ctx.moveTo(0, 0);
  for (let i = 0; i <= 30; i++) { const u = i / 30, rr = w * Math.sin(u * Math.PI) * (1 + .25 * Math.sin(u * 40)); ctx.lineTo(u * len, -rr); }
  for (let i = 30; i >= 0; i--) { const u = i / 30, rr = w * Math.sin(u * Math.PI) * (1 + .25 * Math.sin(u * 40 + 1.5)); ctx.lineTo(u * len, rr); }
  ctx.closePath(); fillStroke(ctx, col, Math.max(3, w * .09));
  line(ctx, 4, 0, len * .9, 0, Math.max(2, w * .1), glass ? 'rgba(220,255,240,.7)' : '#9ac87a');
  if (frost > 0) { ctx.fillStyle = `rgba(255,255,255,${.9 * frost})`; for (let i = 1; i < 12; i++) { const u = i / 12; circle(ctx, u * len, -w * Math.sin(u * Math.PI) * 1.05, w * .09); ctx.fill(); circle(ctx, u * len, w * Math.sin(u * Math.PI) * 1.05, w * .07); ctx.fill(); } }
  if (glass > 0) { ctx.save(); ctx.globalAlpha = .6 * glass; line(ctx, len * .2, -w * .35, len * .6, -w * .45, w * .12, '#ffffff'); ctx.restore(); }
}
// a whole kale plant (y = ground or pot bottom). o: face ('happy'|'sad'|'proud'), frost, scarf, hips, droop (0..1, glassy+slumped), pot, sweet
function kalePlant(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const dr = o.droop || 0, base = o.pot ? -150 : 0;
  if (o.pot) { ctx.beginPath(); ctx.moveTo(-110, -150); ctx.lineTo(110, -150); ctx.lineTo(85, 0); ctx.lineTo(-85, 0); ctx.closePath(); fillStroke(ctx, '#c8683a', 7); rrect(ctx, -125, -175, 250, 40, 8); fillStroke(ctx, '#d87a4a', 7); }
  const sway = Math.sin(t * 2) * .03 * (1 - dr), col = dr > 0 ? mixHex('#2f7a3a', '#6ab0a0', dr) : (o.col || '#2f7a3a'), col2 = dr > 0 ? mixHex('#3f8a4a', '#8ac8b8', dr) : '#3f8a4a';
  ctx.save(); ctx.translate(0, base); ctx.rotate(sway + dr * .25); ctx.scale(1, 1 - dr * .35);
  if (dr > 0) ctx.globalAlpha = 1 - dr * .15;
  line(ctx, 0, 0, 0, -330, 46, INK); line(ctx, 0, 0, 0, -330, 34, dr > 0 ? mixHex('#9ac87a', '#b8e0d0', dr) : '#9ac87a');
  const leaves = [[-250, 2.5, 170, 60], [-250, .65, 170, 60], [-190, 2.9, 200, 70], [-190, .25, 200, 70], [-120, 3.2, 210, 72], [-120, -.05, 210, 72]];
  leaves.forEach(([ly, a, len, w], i) => { if (o.hips && i >= 4) return; ctx.save(); ctx.translate(0, ly); const side = Math.cos(a) > 0 ? 1 : -1; ctx.rotate(a + side * (dr * 1.1 + Math.sin(t * 3 + i) * .04)); kaleLeaf(ctx, len, w, i % 2 ? col : col2, o.frost || 0, dr); ctx.restore(); });
  if (o.hips) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(sd * 150, -170, sd * 120, -95); ctx.quadraticCurveTo(sd * 60, -80, 0, -105); ctx.closePath(); fillStroke(ctx, col2, 7); }
  // crown
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(0, -320); ctx.rotate(-Math.PI / 2 + (i - 1) * .7 + (i - 1) * dr * .8); kaleLeaf(ctx, 150, 62, i % 2 ? col2 : col, o.frost || 0, dr); ctx.restore(); }
  if (o.face) { const fy = -265, sad = o.face === 'sad'; ctx.save(); ctx.translate(0, fy); circle(ctx, 0, 0, 62); fillStroke(ctx, dr > 0 ? mixHex('#cfe8b8', '#d8f0ec', dr) : '#cfe8b8', 6);
    for (const sd of [-1, 1]) { circle(ctx, sd * 22, -10, 14); fillStroke(ctx, '#fff', 4); circle(ctx, sd * 22 + (o.look || 0) * 4, sad ? -4 : -8, 7); ctx.fillStyle = INK; ctx.fill(); if (sad) line(ctx, sd * 10, -34, sd * 34, -28 + 0, 5); else if (o.face === 'proud') line(ctx, sd * 10, -32, sd * 34, -38, 5); }
    ctx.beginPath(); if (sad) ctx.arc(0, 30, 16, 1.15 * Math.PI, 1.85 * Math.PI); else ctx.arc(0, 12, 18, .15 * Math.PI, .85 * Math.PI); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  if (o.scarf) { const k = clamp(o.scarf); ctx.save(); ctx.translate(0, -200); rrect(ctx, -40 * k - 8, -16, 80 * k + 16, 32, 12); fillStroke(ctx, '#d8303a', 6); if (k > .6) { ctx.rotate(.15); rrect(ctx, 14, 0, 30, 90, 8); fillStroke(ctx, '#d8303a', 6); line(ctx, 18, 70, 40, 70, 4, '#fff'); } ctx.restore(); }
  ctx.restore();
  if (o.sweet) for (let i = 0; i < 6; i++) sparkle(ctx, Math.cos(t * 2 + i * 1.05) * 200, -240 + Math.sin(t * 2.4 + i) * 160, 22 + 10 * Math.sin(t * 6 + i), o.sweet);
  ctx.restore();
}
// upright freezer (x = centre, y = floor). Control panel with a green "-18°C" display above the door. open 0..1
function freezer(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = 380, h = 950, open = o.open || 0;
  rrect(ctx, -w / 2, -h, w, h, 14); fillStroke(ctx, '#e8edf2', 8);
  rrect(ctx, -w / 2 + 14, -h + 14, w - 28, 92, 10); fillStroke(ctx, '#cfd6de', 5);
  rrect(ctx, -105, -h + 22, 210, 76, 8); fillStroke(ctx, '#0e1a14', 5); ctx.shadowColor = '#4aff7a'; ctx.shadowBlur = 14; text(ctx, '-18°C', 0, -h + 62, 54, '#6aff8a', INK, 0); ctx.shadowBlur = 0;
  const dT = -h + 120, dB = -10;
  if (open > 0) { rrect(ctx, -w / 2 + 14, dT, w - 28, dB - dT, 6); ctx.fillStyle = '#d8ecff'; ctx.fill(); for (let i = 1; i < 4; i++) line(ctx, -w / 2 + 20, dT + i * (dB - dT) / 4, w / 2 - 20, dT + i * (dB - dT) / 4, 6, '#b0c8e0');
    ctx.save(); rrect(ctx, -w / 2 + 14, dT, w - 28, dB - dT, 6); ctx.clip(); if (o.content) o.content(ctx); const g = ctx.createRadialGradient(0, (dT + dB) / 2, 40, 0, (dT + dB) / 2, 420); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(200,230,255,0)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, dT, w, dB - dT); ctx.restore();
    rrect(ctx, -w / 2 + 14, dT, w - 28, dB - dT, 6); fillStroke(ctx, null, 6); }
  // door swings open towards the viewer, hinge on the right
  const dw = (w - 20) * Math.cos(open * Math.PI * .5), dx0 = w / 2 - 10 - dw * (1 - open * .0);
  if (open < .98) { ctx.beginPath(); ctx.moveTo(w / 2 - 10, dT - 6); ctx.lineTo(w / 2 - 10 - dw, dT - 6 - open * 40); ctx.lineTo(w / 2 - 10 - dw, dB + open * 40); ctx.lineTo(w / 2 - 10, dB); ctx.closePath(); fillStroke(ctx, open > 0 ? '#f4f7fa' : '#f0f4f8', 7);
    if (open < .5) { rrect(ctx, w / 2 - 10 - dw + 24, dT + 60, 18, 260, 9); fillStroke(ctx, '#b8c0ca', 5); } }
  else { ctx.beginPath(); ctx.moveTo(w / 2 - 10, dT - 6); ctx.lineTo(w / 2 + 50, dT - 46); ctx.lineTo(w / 2 + 50, dB + 40); ctx.lineTo(w / 2 - 10, dB); ctx.closePath(); fillStroke(ctx, '#dfe6ee', 7); }
  ctx.restore();
}
function displayBig(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -360, -170, 720, 340, 30); fillStroke(ctx, '#cfd6de', 10); rrect(ctx, -300, -120, 600, 240, 18); fillStroke(ctx, '#0e1a14', 8);
  ctx.shadowColor = '#4aff7a'; ctx.shadowBlur = 40; text(ctx, '-18°C', 0, 8, 170, '#6aff8a', INK, 0); ctx.shadowBlur = 0; ctx.restore(); }
function potatoPan(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -150, -150, 300, 150, 16); fillStroke(ctx, '#8b96a6', 7); line(ctx, -150, -110, -210, -120, 14); line(ctx, 150, -110, 210, -120, 14); ellipse(ctx, 0, -150, 158, 30); fillStroke(ctx, '#5f6a7a', 7);
  for (let i = 0; i < 6; i++) { ellipse(ctx, -100 + i * 40, -155 + (i % 2) * 8, 26, 18, i); fillStroke(ctx, '#e8c878', 4); } for (let i = 0; i < 3; i++) { const f = (t * .6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - f) * .6; circle(ctx, -60 + i * 60 + Math.sin(t * 3 + i) * 10, -200 - f * 160, 18 + f * 20); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); } ctx.restore(); }
function kitchenK(ctx, t, o = {}) {
  ctx.fillStyle = '#f2e2bc'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let y = 800; y < CT; y += 66) for (let x = -40 + ((y / 66) % 2) * 33; x < 600; x += 66) ctx.fillRect(x, y, 62, 62);
  ctx.fillStyle = '#a8744a'; ctx.fillRect(-W, FL, W * 3, H); for (let y = FL + 60; y < H + 400; y += 90) line(ctx, -W, y, W * 2, y, 4, 'rgba(0,0,0,.15)'); line(ctx, -W, FL, W * 2, FL, 6);
  // window
  rrect(ctx, 100, 380, 340, 360, 10); fillStroke(ctx, '#ffffff', 10); ctx.save(); rrect(ctx, 120, 400, 300, 320, 4); ctx.clip(); const g = ctx.createLinearGradient(0, 400, 0, 720);
  if (o.grey) { g.addColorStop(0, '#9aa4b0'); g.addColorStop(1, '#c8ccd2'); } else { g.addColorStop(0, '#7ab0e8'); g.addColorStop(1, '#c8e0f8'); } ctx.fillStyle = g; ctx.fillRect(120, 400, 300, 320); ctx.restore(); line(ctx, 270, 400, 270, 720, 8, '#fff');
  rrect(ctx, -60, CT, 640, FL - CT, 4); fillStroke(ctx, '#b8784a', 8); for (const dx of [-20, 300]) { rrect(ctx, dx, CT + 50, 220, FL - CT - 80, 8); fillStroke(ctx, '#c88a5a', 6); }
  rrect(ctx, -70, CT - 24, 660, 30, 6); fillStroke(ctx, '#e8e2d4', 8); rrect(ctx, 170, CT - 14, 320, 16, 4); ctx.fillStyle = '#2a2a34'; ctx.fill();
  if (o.pan !== false) potatoPan(ctx, 330, CT - 14, .9, t);
  freezer(ctx, 830, FL, 1, t, o.freezer || {});
}
function frostField(ctx, t, k = 1, night = true) {
  const g = ctx.createLinearGradient(0, 0, 0, 1300); if (night) { g.addColorStop(0, '#0e1838'); g.addColorStop(1, '#3a4a8a'); } else { g.addColorStop(0, '#9ac8f0'); g.addColorStop(1, '#e0f0ff'); } ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1600);
  if (night) { const R = rng(3); for (let i = 0; i < 40; i++) { circle(ctx, R() * W, R() * 900, 2 + R() * 2); ctx.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.abs(Math.sin(t * 3 + i))})`; ctx.fill(); } }
  ctx.fillStyle = mixHex('#5a7a4a', '#dfe8f0', k * .8); ctx.fillRect(-300, 1250, W + 600, 1000);
  for (let r = 0; r < 5; r++) { const y = 1300 + r * 140; line(ctx, -300, y, W + 300, y, 10, mixHex('#4a6a3a', '#c8d4e0', k * .7)); for (let i = 0; i < 9; i++) curly(ctx, (i * 140 + r * 70) % 1300 - 100, y - 10, 34 + r * 6, mixHex('#2f7a3a', '#7aa8a0', k * .4), i); }
  if (k > 0) { ctx.fillStyle = `rgba(255,255,255,${.6 * k})`; const R = rng(6); for (let i = 0; i < 160; i++) { circle(ctx, R() * W, 1260 + R() * 660, 2 + R() * 3); ctx.fill(); } }
}
function thermoK(ctx, x, y, s, val) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const k = clamp((10 - val) / 30);
  rrect(ctx, -34, -300, 68, 560, 34); fillStroke(ctx, '#ffffff', 8); circle(ctx, 0, 290, 58); fillStroke(ctx, '#ffffff', 8);
  const top = lerp(-200, 220, k), c = val > 0 ? '#ff4a4a' : '#4aa8ff'; rrect(ctx, -16, top, 32, 300 - top, 16); ctx.fillStyle = c; ctx.fill(); circle(ctx, 0, 290, 46); ctx.fill();
  const zy = lerp(-200, 220, 10 / 30); line(ctx, -50, zy, 50, zy, 6, '#2a2a34'); text(ctx, '0', 80, zy, 40, '#fff', INK, 8);
  text(ctx, (val > 0 ? '+' : '') + Math.round(val) + '°', 0, -370, 72, '#fff', INK, 12); ctx.restore(); }
function lounger(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, -280, 0, -260, 90, 14); line(ctx, 260, 0, 280, 90, 14);
  ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(300, 0); ctx.lineTo(300, 34); ctx.lineTo(-300, 34); ctx.closePath(); fillStroke(ctx, '#ffffff', 7);
  ctx.save(); ctx.beginPath(); ctx.rect(-300, 0, 600, 34); ctx.clip(); for (let i = -300; i < 300; i += 60) { ctx.fillStyle = '#2fa8d8'; ctx.fillRect(i, 0, 30, 34); } ctx.restore(); ctx.beginPath(); ctx.rect(-300, 0, 600, 34); fillStroke(ctx, null, 7);
  ctx.save(); ctx.translate(-290, 10); ctx.rotate(-1.05); ctx.beginPath(); ctx.rect(0, -34, 360, 34); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.save(); ctx.clip(); for (let i = 0; i < 360; i += 60) { ctx.fillStyle = '#2fa8d8'; ctx.fillRect(i, -34, 30, 34); } ctx.restore(); ctx.beginPath(); ctx.rect(0, -34, 360, 34); fillStroke(ctx, null, 7); ctx.restore(); ctx.restore(); }
function cocktail(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, -160); ctx.lineTo(70, -160); ctx.lineTo(0, -60); ctx.closePath(); fillStroke(ctx, '#ff9a4a', 6); line(ctx, 0, -60, 0, 0, 8); ellipse(ctx, 0, 0, 40, 10); fillStroke(ctx, '#fff', 5);
  line(ctx, 20, -150, 60, -230, 5, '#8a5a3a'); ctx.beginPath(); ctx.moveTo(20, -230); ctx.quadraticCurveTo(60, -290, 110, -230); ctx.closePath(); fillStroke(ctx, '#ff5a8a', 5); circle(ctx, -40, -160, 18); fillStroke(ctx, '#ffe04a', 4); ctx.restore(); }
function harvester(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const bob = Math.sin(t * 20) * 3;
  ctx.translate(0, bob); rrect(ctx, -230, -260, 400, 170, 20); fillStroke(ctx, '#3aa84a', 8); rrect(ctx, -60, -420, 180, 170, 16); fillStroke(ctx, '#3aa84a', 8); rrect(ctx, -40, -400, 140, 110, 10); fillStroke(ctx, '#bfe2ff', 6);
  // chute up and back
  ctx.beginPath(); ctx.moveTo(-180, -260); ctx.quadraticCurveTo(-200, -520, -420, -540); ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 42; ctx.strokeStyle = '#3aa84a'; ctx.stroke();
  // header with rotating reel
  rrect(ctx, 170, -150, 140, 110, 10); fillStroke(ctx, '#ffd23a', 7); ctx.save(); ctx.translate(250, -100); ctx.rotate(t * 10); for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 4); line(ctx, 0, 0, 0, 46, 8); } ctx.restore();
  for (const [wx, r] of [[-140, 95], [110, 65]]) { ctx.save(); ctx.translate(wx, -r + 10); ctx.rotate(t * 8); circle(ctx, 0, 0, r); fillStroke(ctx, '#2a2a34', 8); circle(ctx, 0, 0, r * .45); fillStroke(ctx, '#ffd23a', 6); line(ctx, -r * .4, 0, r * .4, 0, 6); ctx.restore(); }
  ctx.restore(); }

// thought bubble from the sunbathing bag: a real frosty field (what it never saw), crossed out at "nooit"
function frostDream(ctx, t, cx = 610, cy = 1000, t0 = 0, tails = [[430, 1300, 16], [480, 1235, 24]]) {
  const k = backOut(clamp((t - t0 + .05) / .2)), rw = 250, rh = 190;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy);
  for (const [x, y, r] of tails) { circle(ctx, x, y, r); fillStroke(ctx, '#ffffff', 6); }
  const shape = () => { ctx.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, w = 1 + .07 * Math.cos(a * 9); ctx.lineTo(cx + Math.cos(a) * rw * w, cy + Math.sin(a) * rh * w); } ctx.closePath(); };
  shape(); fillStroke(ctx, '#ffffff', 16);
  ctx.save(); shape(); ctx.clip();
  const g = ctx.createLinearGradient(0, cy - rh, 0, cy + rh); g.addColorStop(0, '#5a78c8'); g.addColorStop(1, '#b8d0f0'); ctx.fillStyle = g; ctx.fillRect(cx - rw * 1.2, cy - rh * 1.2, rw * 2.4, rh * 2.4);
  ctx.fillStyle = '#f4f8ff'; ctx.fillRect(cx - rw * 1.2, cy + 40, rw * 2.4, rh);
  for (const [px, ps] of [[470, .32], [610, .4], [750, .32]]) kalePlant(ctx, px, cy + 120, ps, t, { frost: 1, col: '#3a7a5a' });
  ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 18; i++) { const x = cx - rw + ((i * 97) % (rw * 2)), y = cy - rh + ((i * 61 + t * 90) % (rh * 2)); circle(ctx, x, y, 5); ctx.fill(); }
  // icicles on the top edge + frost rim
  for (let i = 0; i < 9; i++) { const x = cx - 180 + i * 45; ctx.beginPath(); ctx.moveTo(x - 12, cy - rh + 10); ctx.lineTo(x + 12, cy - rh + 10); ctx.lineTo(x, cy - rh + 50 + (i % 3) * 14); ctx.closePath(); fillStroke(ctx, '#e8f6ff', 4); }
  ctx.restore();
  shape(); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); shape(); ctx.lineWidth = 8; ctx.strokeStyle = '#cfe8ff'; ctx.stroke();
  label(ctx, '❄ VORST', cx, cy - rh + 4, 46, 1, '#fff', '#2f63c9');
  ctx.restore();
  const xk = clamp((t - wd(4) + .05) / .15);
  if (xk > 0) { ctx.save(); ctx.translate(cx, cy); ctx.scale(1 + (1 - xk) * .6, 1 + (1 - xk) * .6); ctx.globalAlpha = xk; for (const sd of [-1, 1]) { line(ctx, -190, -150 * sd, 190, 150 * sd, 58, INK); line(ctx, -190, -150 * sd, 190, 150 * sd, 40, '#e8303a'); } ctx.restore(); }
}

const B = [0, wd(7) - .1, wd(12) - .1, wd(29) - .1, wd(47) - .1, wd(63) - .1, wd(77) - .1, wd(86) - .1, we(95) + .45, VO_DUR + .7];
const PLANT_BLUE = (ctx, k) => { if (k <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(150,170,230)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };
function googly(ctx, x, y, r, t) { for (const dx of [-r * 1.2, r * 1.2]) { circle(ctx, x + dx, y, r); fillStroke(ctx, '#fff', r * .18); circle(ctx, x + dx + Math.sin(t * 9 + dx) * r * .3, y + r * .2, r * .42); ctx.fillStyle = INK; ctx.fill(); } }

// ===== 0. HERO HOOK (schoen-style): the bag sunbathes on a sunburst with shades; it dreams of a frosty field, crossed out at "nooit" =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const pk = 1 - clamp(t / .2); ctx.save(); ctx.translate(540, 960); ctx.scale(1.02 + .1 * pk - lt * .0, 1.02 + .1 * pk); ctx.translate(-540, -960);
  burstBg(ctx, t, '#ffc23a', '#ffb01a', 540, 1200, .25); sunK(ctx, 900, 1000, 80, t);
  ellipse(ctx, 540, 1640, 260, 46); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  kaleBag(ctx, 540, 1350, 1.2, -.06, { shades: true, smile: true });
  frostDream(ctx, t, 520, 690, 0, [[500, 1000, 16], [520, 935, 24]]);
  ctx.restore();
  stampBig(ctx, 540, 250, 1.5, 1, 'NOOIT GEVROREN?!', '#2f63c9');
} });
// ===== 0b. purple flip: "Maar waarom maakt dat uit?" — googly eyes, question marks =====
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  burstBg(ctx, t, '#7a4ad8', '#6a3ac8', 540, 1100, .3);
  const k = clamp(lt / .2); ctx.save(); ctx.translate(540, 1200); ctx.rotate(Math.sin(t * 7) * .04); kaleBag(ctx, 0, 0, 1.3, 0, {}); googly(ctx, 0, -130, 46 * backOut(k), t); ctx.restore();
  questionMark(ctx, 200, 900, 1.3, clamp(lt / .2), t); questionMark(ctx, 880, 760, 1.1, clamp((lt - .1) / .2), t);
  stampBig(ctx, 540, 270, 1.05, clamp(lt / .12), 'WAAROM MAAKT DAT UIT?', '#7a4ad8');
} });

// ===== 1. kitchen gag: Tim tips the bag into the pan ("Zak erin, klaar"); Sanne: NEE, echte eet je ná de vorst. "Waarom dan?" "Goeie vraag." Freezer -18°C readable =====
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  const tNee = wd(18) - .1, tGQ = wd(27) - .1, zq = ease(clamp((t - tGQ) / .3)), stopped = t > tNee;
  ctx.save(); const z = 1.05 + zq * .4; ctx.translate(540, lerp(1150, 1000, zq)); ctx.scale(z, z); ctx.translate(-lerp(560, 600, zq), -lerp(1150, 1060, zq));
  kitchenK(ctx, t);
  const tip = stopped ? 0 : ease(clamp((t - wd(15) + .1) / .3));
  if (t > tNee - .5) drawGuy(ctx, Object.assign({ x: lerp(-200, 170, easeOut(clamp((t - tNee + .5) / .4))), y: 1800, s: 800, arms: stopped ? { L: [-.125, -.375], R: [.3, -.86] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'normal', mouth: talk(t, 18, 24) ? 'open' : 'flat', turn: .4, look: [1, 0], browAng: .3 } }, SANNE));
  const tf = t > tGQ ? { eyes: 'wide', mouth: 'o', turn: 0, look: [0, 0], browUp: 1 } : { eyes: stopped ? 'normal' : 'happy', mouth: talk(t, 12, 17) || talk(t, 25, 26) ? 'open' : stopped ? 'frown' : 'grin', turn: stopped ? -.3 : 0, look: stopped ? [-1, 0] : [0, 0], browAng: stopped ? .3 : 0 };
  const hands = drawGuy(ctx, { x: 600, y: 1800, s: 860, arms: { L: [-.3, -.74], R: [.1, -.43, 'hip'] }, face: tf });
  const bx = 600 + hands.L[0] * 860, by = 1800 + hands.L[1] * 860;
  kaleBag(ctx, bx - 10, by + 120 - tip * 30, .42, .1 - tip * 2.2);
  if (tip > .5) for (let i = 0; i < 8; i++) { const f = ((t * 2 + i / 8) % 1); curly(ctx, bx - 40 + (i % 3) * 20, by + 60 + f * 120, 12, i % 2 ? '#2f7a3a' : '#4a9a4a', t * 5 + i); }
  circle(ctx, bx, by, .029 * 860); fillStroke(ctx, '#ffffff', 11);
  ctx.restore(); grade3(ctx, 'warm');
  if (t > wd(15) - .1 && t < tNee) label(ctx, 'ZAK ERIN, KLAAR 😎', 540, 300, 56, clamp((t - wd(15) + .1) / .2), '#fff', '#2f63c9');
  if (stopped && t < tGQ) { stampBig(ctx, 540, 280, 1.6, clamp((t - tNee) / .12), 'NEE!', '#d8303a'); if (t > wd(19) - .1) label(ctx, 'ÉCHTE: NÁ DE VORST ❄', 540, 450, 52, clamp((t - wd(19) + .1) / .2), '#fff', '#2f63c9'); }
  if (t > tGQ) { questionMark(ctx, 280, 700, 1.2, clamp((t - tGQ) / .2), t); questionMark(ctx, 820, 640, 1, clamp((t - tGQ - .1) / .2), t); stampBig(ctx, 540, 280, 1.4, clamp((t - tGQ) / .12), 'GOEIE VRAAG.', '#7a4ad8'); }
} });

// ===== 2. KIJK: Sanne joins → zoom to a kale on a frosty field: thermometer below zero, starch blocks turn into sugar cubes, the kale puts on a scarf =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  const tZ = wd(30) - .15, zk = ease(clamp((t - tZ) / .4));
  if (zk < 1) { ctx.save(); ctx.translate(540, 1100); const z = 1.05 + zk * 3; ctx.scale(z, z); ctx.translate(-560, -1100);
    kitchenK(ctx, t); drawGuy(ctx, Object.assign({ x: 300, y: 1800, s: 820, arms: { L: [-.125, -.375], R: [.3, -.7, 1] }, face: { eyes: 'normal', mouth: talk(t, 29, 29) ? 'open' : 'smile', turn: .4, look: [1, 0] } }, SANNE));
    drawGuy(ctx, { x: 700, y: 1800, s: 860, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'normal', mouth: 'flat', turn: -.4, look: [-1, 0] } });
    ctx.restore(); grade3(ctx, 'warm'); }
  if (zk > 0) { ctx.save(); ctx.beginPath(); ctx.arc(540, 1000, 1400 * zk, 0, TAU); ctx.clip();
    frostField(ctx, t, clamp((t - tZ) / 2), true); moon(ctx, 860, 330, 80);
    const val = lerp(4, -6, clamp((t - wd(32) + .2) / 1.2));
    const scarf = clamp((t - wd(44) + .1) / .3);
    kalePlant(ctx, 600, 1560, 1.55, t, { face: 'happy', frost: clamp((t - wd(32)) / 1), scarf, sweet: 0 });
    thermoK(ctx, 150, 1050, .8, val);
    // magnifier: starch blocks → sugar cubes
    const mk = clamp((t - wd(37) + .25) / .3) * (1 - clamp((t - wd(43) + .2) / .3));
    if (mk > 0) { ctx.save(); ctx.translate(780, 700); ctx.scale(backOut(mk), backOut(mk)); circle(ctx, 0, 0, 210); fillStroke(ctx, '#3f8a4a', 14); ctx.save(); circle(ctx, 0, 0, 200); ctx.clip(); ctx.fillStyle = '#5aa85a'; ctx.fillRect(-210, -210, 420, 420); for (let i = -200; i < 200; i += 70) line(ctx, i, -210, i + 40, 210, 4, 'rgba(0,60,0,.25)');
      const sk = clamp((t - wd(38) + .1) / .5); for (let i = 0; i < 6; i++) { const cx = -110 + (i % 3) * 110, cy = -50 + Math.floor(i / 3) * 110 + Math.sin(t * 3 + i) * 5, c = mixHex('#d8c08a', '#ffffff', sk); rrect(ctx, cx - 38, cy - 38, 76, 76, 8 - sk * 4); fillStroke(ctx, c, 6); if (sk > .5) sparkle(ctx, cx + 22, cy - 22, 16, sk); }
      ctx.restore(); ctx.lineWidth = 12; ctx.strokeStyle = INK; circle(ctx, 0, 0, 210); ctx.stroke(); line(ctx, 150, 150, 240, 240, 30, '#5a4a3a'); ctx.restore(); }
    // snowflake bounces off at "bevriest minder snel"
    const bf = t - wd(40) + .1; if (bf > 0 && bf < 1) { ctx.save(); ctx.translate(lerp(1000, 720, clamp(bf / .4)) + (bf > .4 ? (bf - .4) * 600 : 0), lerp(500, 820, clamp(bf / .4)) - (bf > .4 ? (bf - .4) * 500 : 0)); ctx.rotate(bf * 6); for (let i = 0; i < 6; i++) { ctx.rotate(TAU / 6); line(ctx, 0, 0, 0, 50, 8, '#ffffff'); } ctx.restore(); if (bf > .38 && bf < .6) text(ctx, 'BOING', 760, 760, 54, '#ffd23a', INK, 10); }
    ctx.restore(); PLANT_BLUE(ctx, .2 * zk);
    if (t > wd(37) - .2) { const k = clamp((t - wd(37) + .2) / .25); label(ctx, 'ZETMEEL', 300, 300, 62, k, '#5a3a1a', '#e8d4a0'); if (t > wd(38) - .15) { const k2 = clamp((t - wd(38) + .15) / .25); ctx.save(); ctx.globalAlpha = k2; line(ctx, 520, 300, 600, 300, 14); ctx.beginPath(); ctx.moveTo(630, 300); ctx.lineTo(590, 272); ctx.lineTo(590, 328); ctx.closePath(); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); label(ctx, 'SUIKER', 790, 300, 62, k2, INK, '#ffffff'); } }
  }
} });

// ===== 3. time-lapse of nights: moon, frost, moon, frost; the kale gets tougher and sweeter, stands with hands on hips in the snow: TOT ± -15°C =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  const tN = wd(55) - .1, snow = clamp((t - tN) / .4);
  const cyc = clamp((t - B[4]) / (tN - B[4])) * 3, ph = cyc % 1;
  frostField(ctx, t, lerp(.5 + .5 * Math.abs(Math.sin(ph * Math.PI)), 1, snow), true);
  if (snow < 1) { const mx = lerp(1150, -70, ph); moon(ctx, mx, 420 - Math.sin(ph * Math.PI) * 220, 80); }
  else moon(ctx, 860, 330, 80);
  if (t < tN) { label(ctx, 'NACHT ' + (Math.floor(cyc) + 1), 540, 520, 56, 1, '#fff', '#2f63c9'); }
  if (snow > 0) { ctx.fillStyle = '#ffffff'; ctx.fillRect(-300, 1600 - snow * 60, W + 600, 600); const R = rng(4); for (let i = 0; i < 70; i++) { const x = (R() * W + Math.sin(t + i) * 40), y = (R() * H + t * 160) % H; circle(ctx, x, y, 4 + R() * 5); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); } }
  const grow = 1.35 + .25 * clamp(cyc / 3);
  kalePlant(ctx, 540, 1620, grow, t, { face: snow > 0 ? 'proud' : 'happy', frost: 1, scarf: 1, hips: snow > 0, sweet: clamp((t - wd(51) + .2) / .3) });
  if (t > wd(54) - .1) label(ctx, 'ZOETER', 820, 760, 64, clamp((t - wd(54) + .1) / .25), '#fff', '#e8609a');
  if (t > wd(61) - .1) { const k = clamp((t - wd(61) + .1) / .25); thermoK(ctx, 150, 1080, .8, lerp(-6, -15, k)); stampBig(ctx, 540, 330, 1.6, k, 'TOT ± -15°C', '#2f63c9'); }
  PLANT_BLUE(ctx, .15);
} });

// ===== 4. TWIST: smash cut to sunshine. A harvester mows little plants; chopped bits fly straight into a bag; the bag gets its shades (callback) =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#3aa0f0'); g.addColorStop(1, '#c8ecff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1700);
  sunK(ctx, 870, 560, 100, t);
  ctx.fillStyle = '#8ac860'; ctx.fillRect(-300, 1300, W + 600, 900);
  const scroll = lt * 420;
  for (let r = 0; r < 3; r++) { const y = 1430 + r * 140; for (let i = -2; i < 14; i++) { const x = ((i * 110 - scroll * (1 + r * .1)) % 1540 + 1540) % 1540 - 200; if (x > 760 - r * 20) curly(ctx, x, y, 30 + r * 8, '#3f8a4a', i); else { line(ctx, x - 10, y + 10, x + 10, y + 10, 6, '#5a8a3a'); } } }
  // trailer + bag behind the machine
  rrect(ctx, 20, 1420, 300, 40, 8); fillStroke(ctx, '#8a5a3a', 7); for (const wx of [80, 260]) { circle(ctx, wx, 1480, 34); fillStroke(ctx, '#2a2a34', 7); }
  const fillK = clamp(lt / (B[6] - B[5] - .6));
  kaleBag(ctx, 170, 1210, .95, 0, { fill: .2 + .8 * fillK, shades: false });
  harvester(ctx, 700, 1500, 1.05, t);
  // chopped bits arcing from the chute into the bag
  for (let i = 0; i < 16; i++) { const f = (t * 1.6 + i / 16) % 1, x = lerp(240 + 700 - 700 - 0 + 260, 170, f), y = lerp(950, 1020, f) - Math.sin(f * Math.PI) * 140; curly(ctx, x + (i % 3) * 14, y, 14, i % 2 ? '#2f7a3a' : '#4a9a4a', t * 8 + i); }
  const sk = clamp((t - we(76) - .05) / .35);
  if (sk > 0) { shades(ctx, 170, lerp(700, 1210 - 95 * .95, easeOut(sk)), 240 * .95, 0); if (sk >= 1) { ctx.beginPath(); ctx.arc(170, 1210 - 55 * .95, 28, .2 * Math.PI, .8 * Math.PI); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); } }
  if (t > wd(67) - .1) label(ctx, 'MAAIBOERENKOOL', 540, 280, 72, clamp((t - wd(67) + .1) / .25), '#fff', '#3aa84a');
  if (t > wd(70) - .1) label(ctx, 'VÓÓR DE VORST', 540, 410, 62, clamp((t - wd(70) + .1) / .25), '#fff', '#d8303a');
  flash(ctx, hitK(t, B[5], .2) * .6);
} });

// ===== 5. kitchen: Sanne holds the bag up; Tim looks like he got scammed =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.13, B[7] - B[6], 540, 1250);
  kitchenK(ctx, t);
  const sh = drawGuy(ctx, Object.assign({ x: 330, y: 1800, s: 820, arms: { L: [-.125, -.375], R: [.26, -.86, 1] }, face: { eyes: 'half', mouth: talk(t, 77, 85) ? 'open' : 'flat', turn: .3, look: [1, -.2], browOne: 1 } }, SANNE));
  kaleBag(ctx, 330 + sh.R[0] * 820 + 10, 1800 + sh.R[1] * 820 + 150, .5, .08);
  circle(ctx, 330 + sh.R[0] * 820, 1800 + sh.R[1] * 820, .029 * 820); fillStroke(ctx, '#ffffff', 10);
  drawGuy(ctx, { x: 740, y: 1800, s: 860, arms: { L: [-.1, -.43, 'hip'], R: [.1, -.43, 'hip'] }, face: { eyes: 'wide', mouth: 'frown', turn: -.4, look: [-1, -.5], browAng: .35 } });
  if (t > wd(82) - .1) label(ctx, 'GEEN SUIKERTRUCJE', 540, 300, 60, clamp((t - wd(82) + .1) / .25), '#fff', '#d8303a');
  grade3(ctx, 'warm');
} });

// ===== 6. Tim marches in with a real kale plant in a pot, shoves it into the freezer, door slams; close-up: -18°C =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  const tIn = wd(91) - .25, tSl = wd(94) + .05, tCU = tSl + .25;
  if (t < tCU) {
    const open = t < tIn ? 0 : t < tSl ? ease(clamp((t - tIn) / .2)) : 1 - easeIn(clamp((t - tSl) / .12));
    const push = ease(clamp((t - tIn - .15) / .35));
    ctx.save(); const [sx, sy] = shake(t, 22 * hitK(t, tSl + .12, .25), 3); ctx.translate(sx, sy); cam(ctx, lt, 1.05, 1.08, 2, 600, 1200);
    kitchenK(ctx, t, { freezer: { open, content: c => { if (push > .8) kalePlant(c, 0, -60, .55, t, { pot: true, face: 'happy' }); } } });
    const walk = easeOut(clamp(lt / .5)), tx = lerp(-150, 560, walk) + push * 40;
    const hands = drawGuy(ctx, { x: tx, y: 1800, s: 860, lean: push * .12, arms: push > 0 ? { L: [-.125, -.375], R: [.3, -.62, 1] } : { L: [-.125, -.375], R: [.2, -.5, 1] }, face: { eyes: 'happy', mouth: talk(t, 86, 95) ? 'open' : 'grin', turn: .4, look: [1, -.2] } });
    if (push < .85) { const px = lerp(tx + hands.R[0] * 860 + 40, 830, push), py = lerp(1800 + hands.R[1] * 860 + 210, 1160, push); kalePlant(ctx, px, py, lerp(.55, .5, push), t, { pot: true, face: 'happy' }); }
    ctx.restore(); grade3(ctx, 'warm');
    if (t > wd(94) - .1) stampBig(ctx, 540, 320, 1.4, clamp((t - wd(94) + .1) / .12), 'MIN 15!', '#2f63c9');
    flash(ctx, hitK(t, tSl + .12, .15) * .3);
  } else { ctx.fillStyle = '#e8edf2'; ctx.fillRect(0, 0, W, H); displayBig(ctx, 540, 900, 1.25 + .05 * (t - tCU), t); }
} });

// ===== 7. NEXT MORNING, grey light. Freezer opens: the plant is slumped and glassy. Sanne taps the display (big) — "Tim. Min achttien." — silence — Tim looks at the plant: "…Hij heeft het bijna gehaald." =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const tOpen = B[8] + .55, tTap = wd(97) - .25, tBack = we(98) + .1;
  if (t >= tTap && t < tBack) { ctx.fillStyle = '#d8dde4'; ctx.fillRect(0, 0, W, H); displayBig(ctx, 540, 900, 1.35, t); const tk = (t - tTap); const tap = tk < .25 ? easeOut(tk / .25) : 1; ctx.save(); ctx.translate(lerp(1250, 830, tap), lerp(1300, 1010, tap) + (tk > .3 && tk < .5 ? 14 : 0)); ctx.rotate(-.7); rrect(ctx, -40, -20, 360, 90, 40); fillStroke(ctx, '#d65a8a', 8); circle(ctx, -40, 25, 60); fillStroke(ctx, '#ffffff', 8); rrect(ctx, -150, 10, 120, 34, 17); fillStroke(ctx, '#ffffff', 8); ctx.restore();
    if (tk > .3 && tk < .55) text(ctx, 'TIK', 700, 700, 70, '#fff', INK, 12); return; }
  const open = ease(clamp((t - tOpen) / .3)), after = t >= tBack;
  ctx.save(); if (after) { ctx.translate(540, 1150); ctx.scale(1.35, 1.35); ctx.translate(-700, -1150); } else cam(ctx, lt, 1.0, 1.04, 2, 600, 1200);
  kitchenK(ctx, t, { grey: true, pan: false, freezer: { open, content: c => kalePlant(c, 0, -60, .58, t, { pot: true, face: 'sad', droop: 1 }) } });
  if (open > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(830, 1100, 60, 830, 1100, 700); g.addColorStop(0, `rgba(200,230,255,${.55 * open})`); g.addColorStop(1, 'rgba(200,230,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W + 400, H); ctx.restore(); }
  drawGuy(ctx, Object.assign({ x: 380, y: 1800, s: 800, arms: FOLD, face: { eyes: 'half', mouth: talk(t, 96, 98) ? 'open' : 'flat', turn: .3, look: [1, -.2], browOne: 1 } }, SANNE));
  const timFace = after ? { eyes: 'normal', mouth: talk(t, 99, 103) ? 'open' : 'wavy', turn: .45, look: [1, .2], browAng: -.35 } : { eyes: 'wide', mouth: 'o', turn: .45, look: [1, 0], browUp: 1 };
  drawGuy(ctx, { x: 600, y: 1810, s: 840, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: timFace });
  if (open > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(640, 1080, 30, 640, 1080, 260); g.addColorStop(0, `rgba(160,200,255,${.45 * open})`); g.addColorStop(1, 'rgba(160,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(300, 800, 700, 600); ctx.restore(); }
  ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'color'; ctx.globalAlpha = .35; ctx.fillStyle = '#8a9098'; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (lt < .9) label(ctx, 'VOLGENDE OCHTEND', 540, 300, 70, clamp(lt / .2), '#fff', INK);
} });
