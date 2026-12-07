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
const NLO = [[3.37, 51.37], [3.8, 51.22], [4.25, 51.37], [4.53, 51.45], [4.79, 51.5], [5.04, 51.48], [5.1, 51.43], [5.55, 51.27], [5.84, 51.16], [5.64, 51.04], [5.77, 50.78], [6.0, 50.76], [6.02, 50.94], [5.9, 51.04], [6.17, 51.16], [6.07, 51.25], [6.22, 51.38], [6.0, 51.73], [5.95, 51.81], [6.4, 51.83], [6.72, 51.9], [6.83, 51.98], [6.69, 52.04], [7.06, 52.23], [7.03, 52.4], [6.7, 52.49], [6.76, 52.65], [7.07, 52.65], [7.21, 53.0], [7.2, 53.24], [6.9, 53.35], [6.4, 53.42], [5.95, 53.38], [5.55, 53.3], [5.35, 53.08], [5.4, 52.88], [5.05, 52.95], [4.75, 52.96], [4.62, 52.6], [4.45, 52.25], [4.12, 52.0], [3.98, 51.96], [4.05, 51.82], [3.7, 51.7], [3.5, 51.55]];
const NLP = (lon, lat) => [110 + (lon - 3.3) * 200, 400 + (53.6 - lat) * 324];
// ---------- props for the gordijnen reel (anonymous neighbours, no church/religious symbols, no brands, self-made "laaa") ----------
const CALV = (i) => ({ noZip: true, longHair: i % 2 === 1, cols: { jacket: '#2a2a30', jacketDk: '#1a1a20', hair: ['#6a4a2a', '#3a2a1a', '#8a6a3a'][i % 3], hairDk: '#2a1a0a' } });
const BUUR = { longHair: true, noZip: true, cols: { jacket: '#5aa86a', jacketDk: '#3f8a50', hair: '#c8a050', hairDk: '#a07a30' } };
function collar(ctx, x, y, s) { ellipse(ctx, x, y - .655 * s, .085 * s, .03 * s); fillStroke(ctx, '#ffffff', Math.max(3, s * .008)); }
// window with two curtains; open 1 = fully open (bunched at the sides), 0 = closed. o.lit 0..1 warm glow, o.inside(ctx) drawn clipped, o.night outside tint, o.curt colour
function curtainWin(ctx, x, y, w, h, o = {}) {
  const open = o.open == null ? 1 : o.open, lit = o.lit == null ? 1 : o.lit, cc = o.curt || '#c84a4a';
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (!o.clear) { ctx.fillStyle = lit > 0 ? mixHex('#2a3048', '#ffd88a', lit) : '#2a3048'; ctx.fillRect(x, y, w, h); }
  if (o.inside) o.inside(ctx);
  if (lit > 0 && !o.clear) { const g = ctx.createRadialGradient(x + w / 2, y + h * .3, 10, x + w / 2, y + h * .5, Math.max(w, h)); g.addColorStop(0, `rgba(255,230,160,${.35 * lit})`); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }
  const cw = w / 2 * (1 - open * .82) + w * .04;
  for (const sd of [0, 1]) { const cx0 = sd ? x + w - cw : x; ctx.fillStyle = cc; ctx.fillRect(cx0, y, cw, h); ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let f = 0; f < cw; f += Math.max(10, w * .06)) ctx.fillRect(cx0 + f, y, Math.max(3, w * .015), h); ctx.lineWidth = Math.max(3, w * .012); ctx.strokeStyle = INK; ctx.strokeRect(cx0, y, cw, h); }
  if (o.dark) { ctx.fillStyle = `rgba(10,14,30,${o.dark})`; ctx.fillRect(x, y, w, h); }
  ctx.restore();
  ctx.lineWidth = Math.max(5, w * .03); ctx.strokeStyle = INK; ctx.strokeRect(x, y, w, h); line(ctx, x - w * .05, y, x + w * 1.05, y, Math.max(5, w * .03), '#7a5a3a');
  if (o.mull !== false) { line(ctx, x + w / 2, y, x + w / 2, y + h, Math.max(3, w * .02), '#f4efe6'); }
}
// small person bust inside a window (head + shoulders), facing; turn -1..1
function bust(ctx, x, y, s, o = {}) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + s * .55, s * .55, s * .4, 0, Math.PI, 0); ctx.closePath(); fillStroke(ctx, o.col || '#2f4f86', s * .06);
  if (o.collar) { ellipse(ctx, x, y + s * .2, s * .32, s * .1); fillStroke(ctx, '#fff', s * .04); }
  if (o.hair === 'long') { ellipse(ctx, x, y - s * .05, s * .38, s * .42); fillStroke(ctx, o.hc || '#6a4a2a', s * .05); }
  circle(ctx, x, y - s * .1, s * .3); fillStroke(ctx, '#fff', s * .06);
  const tx = (o.turn || 0) * s * .12; circle(ctx, x - s * .1 + tx, y - s * .12, s * .045); ctx.fillStyle = INK; ctx.fill(); circle(ctx, x + s * .1 + tx, y - s * .12, s * .045); ctx.fill();
  if (o.hair !== 'long') { ctx.beginPath(); ctx.arc(x, y - s * .14, s * .31, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = s * .12; ctx.strokeStyle = o.hc || '#6a4a2a'; ctx.stroke(); }
  ctx.restore(); }
// a house front: modern (flat brick, pitched roof) or old (stepped gable). wins = [{open, lit, inside, dark}] for ground + upper window
function facade(ctx, x, baseY, w, h, o = {}) {
  ctx.save(); const top = baseY - h, col = o.col || '#b8563a';
  if (o.old) { ctx.beginPath(); ctx.moveTo(x, baseY); ctx.lineTo(x, top); const st = 4, sw = w / (2 * st + 1); for (let i = 0; i < st; i++) { ctx.lineTo(x + i * sw, top - i * sw * .9); ctx.lineTo(x + (i + 1) * sw, top - i * sw * .9); } ctx.lineTo(x + st * sw, top - st * sw * .9); ctx.lineTo(x + w - st * sw, top - st * sw * .9);
    for (let i = st - 1; i >= 0; i--) { ctx.lineTo(x + w - (i + 1) * sw, top - i * sw * .9); ctx.lineTo(x + w - i * sw, top - i * sw * .9); } ctx.lineTo(x + w, baseY); ctx.closePath(); fillStroke(ctx, col, 7); }
  else { ctx.beginPath(); ctx.moveTo(x - 10, top); ctx.lineTo(x + w / 2, top - w * .45); ctx.lineTo(x + w + 10, top); ctx.closePath(); fillStroke(ctx, o.roof || '#5a3a3a', 7); rrect(ctx, x, top, w, h, 2); fillStroke(ctx, col, 7); }
  ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let yy = top + 14; yy < baseY; yy += 28) ctx.fillRect(x + 4, yy, w - 8, 3);
  const ws = o.wins || [];
  if (ws[1]) curtainWin(ctx, x + w * .22, top + h * .1, w * .56, h * .26, Object.assign({ curt: o.curt }, ws[1]));
  if (ws[0]) curtainWin(ctx, x + w * .12, top + h * .5, w * .76, h * .38, Object.assign({ curt: o.curt }, ws[0]));
  ctx.restore(); }
function nightSky(ctx, t, glow = 1) { const g = ctx.createLinearGradient(0, -300, 0, 1500); g.addColorStop(0, '#1a2a6a'); g.addColorStop(1, '#4a5aa8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2400);
  const R = rng(9); for (let i = 0; i < 40; i++) { const sx = R() * W, sy = R() * 700; sparkle(ctx, sx, sy, 6 + R() * 6, .5 + .5 * Math.sin(t * 3 + i)); }
  circle(ctx, 880, 200, 70); fillStroke(ctx, '#fff6d0', 6); }
function streetGround(ctx, y, col = '#3a3a48') { ctx.fillStyle = col; ctx.fillRect(-300, y, W + 600, 900); line(ctx, -300, y, W + 300, y, 6); ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let x = -300; x < W + 300; x += 120) ctx.fillRect(x, y + 6, 4, 60); }
// microphone held at (x,y)
function mic(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -14, -10, 28, 110, 10); fillStroke(ctx, '#2a2e38', 6); circle(ctx, 0, -32, 34); fillStroke(ctx, '#b8bcc4', 6); for (let i = -2; i <= 2; i++) line(ctx, i * 12, -58, i * 12, -6, 3, 'rgba(0,0,0,.35)'); ctx.restore(); }
function karaokeBox(ctx, x, y, s, t, on) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -150, -220, 300, 220, 22); fillStroke(ctx, '#5a3ac8', 8); const pulse = on ? 1 + Math.max(0, Math.sin(t * 20)) * .08 : 1; circle(ctx, -55, -110, 62 * pulse); fillStroke(ctx, '#2a2a34', 6); circle(ctx, -55, -110, 20); ctx.fillStyle = '#8a8a94'; ctx.fill();
  rrect(ctx, 30, -180, 95, 70, 8); fillStroke(ctx, '#0b0e14', 5); if (on) text(ctx, '♪', 77, -144, 44, '#ffd84a', INK, 0); for (let i = 0; i < 3; i++) { circle(ctx, 45 + i * 32, -60, 12); fillStroke(ctx, ['#ff5a5a', '#ffd84a', '#7cd67c'][i], 4); } ctx.restore(); }
function bowl(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 7; i++) { ellipse(ctx, -60 + i * 20, -18 - (i % 3) * 8, 26, 14, (i - 3) * .3); fillStroke(ctx, '#ffcc4a', 4); } ctx.beginPath(); ctx.moveTo(-95, -15); ctx.quadraticCurveTo(0, 90, 95, -15); ctx.closePath(); fillStroke(ctx, '#e8603a', 7); ctx.restore(); }
function notes(ctx, x, y, t, k = 1) { for (let i = 0; i < 4; i++) { const ph = (t * 1.1 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * k; ctx.translate(x + Math.sin(ph * 6 + i) * 60 + i * 30, y - ph * 380); ctx.rotate(Math.sin(t * 5 + i) * .3); note8(ctx, 0, 0, 1.1); ctx.restore(); } }
function homeWall(ctx) { ctx.fillStyle = '#e8b878'; ctx.fillRect(-300, -300, W + 600, 2400); ctx.fillStyle = 'rgba(255,255,255,.07)'; for (let x = -40; x < W + 80; x += 110) ctx.fillRect(x, -300, 46, 1800); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7); }
// what you see through Tim's living-room window: the houses across the street. st[i] = {open, lit, dark}
function acrossStreet(ctx, x, y, w, h, t, st, o = {}) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); ctx.scale(w / 1080, h / 900);
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#1a2a6a'); g.addColorStop(1, '#3a4a98'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 900);
  ['#b8563a', '#8a6a9a', '#c8904a', '#5a7aa8'].forEach((c, i) => facade(ctx, 30 + i * 262, 760, 240, 420, { col: c, curt: ['#4a8a5a', '#c84a4a', '#3a6ac8', '#d8a03a'][i], wins: [st[i], { open: st[i].open, lit: st[i].lit * .8, dark: st[i].dark }] }));
  streetGround(ctx, 760); if (o.walker) o.walker(ctx);
  ctx.restore(); }
function karaokeRoom(ctx, t, st, o = {}) { homeWall(ctx); acrossStreet(ctx, 160, 280, 760, 640, t, st, o); curtainWin(ctx, 160, 280, 760, 640, { open: o.open == null ? 1 : o.open, clear: true, curt: '#c84a4a' });
  rrect(ctx, 130, 920, 820, 40, 8); fillStroke(ctx, '#f4efe6', 7); }

// ---------- shots ----------
const B = [0, wd(9) - .1, wd(22) - .1, wd(29) - .1, wd(31) - .1, wd(41) - .1, wd(45) - .1, wd(63) - .1, wd(74) - .1, VO_DUR + .5];
const OPEN4 = [{ open: 1, lit: 1 }, { open: 1, lit: 1 }, { open: 1, lit: 1 }, { open: 1, lit: 1 }];
// Tim on the sofa with a bowl of chips (seen through the window in the hook)
function sofaScene(ctx, t) { homeWall(ctx); floorLamp(ctx, 140, 1500, .9); sofa(ctx, 540, 1500, 1.05);
  drawGuy(ctx, sitFront(540, 640, { face: { eyes: 'happy', mouth: Math.sin(t * 9) > 0 ? 'open' : 'grin', turn: 0 } })); bowl(ctx, 540, 1290, 1.1); }

// ===== 0. HOOK: night street, every window a lit shop window; whoosh-zoom into one: Tim on the sofa with chips =====
SHOTS.push({ start: B[0], end: B[1], tr: 'whip', draw(ctx, lt, t) {
  const tIn = .95, zk = easeIn(clamp(t / tIn));
  if (t < tIn) {
    ctx.save(); const z = 1.3 + zk * 3.6, fx = 520, fy = 1326; ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy);
    nightSky(ctx, t); 
    const cols = ['#b8563a', '#8a6a9a', '#c8904a', '#5a7aa8', '#a85a4a'];
    for (let i = 0; i < 5; i++) { const hx = -170 + i * 280; facade(ctx, hx, 1500, 260, 560, { col: cols[i], curt: '#c84a4a', wins: [{ open: 1, lit: 1, mull: i !== 2, inside: c => { if (i === 2) { c.save(); c.translate(520 - 540 * .2, 1340 - 1300 * .2); c.scale(.2, .2); sofaScene(c, t); c.restore(); } else bust(c, hx + 130 + (i % 2 ? -30 : 30), 1260, 70, { col: ['#3a8a5a', '#c84a7a', '#2f4f86', '#d8903a', '#6a4ac8'][i], hair: i % 2 ? 'long' : 'short' }); } }, { open: 1, lit: .9 }] }); }
    streetGround(ctx, 1500);
    ctx.restore();
    speedLines(ctx, t, 540, 1000, zk * .8, 'rgba(255,255,255,.6)');
  } else {
    ctx.save(); cam(ctx, t - tIn, 1.45, 1.3, .6, 540, 1250); sofaScene(ctx, t); ctx.restore();
    // window frame in the foreground: we look in from outside
    ctx.save(); ctx.fillStyle = '#b8563a'; ctx.beginPath(); ctx.rect(-50, -50, W + 100, H + 100); ctx.rect(60, 160, 960, 1500); ctx.fill('evenodd'); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.strokeRect(60, 160, 960, 1500); ctx.restore();
    curtainWin(ctx, 60, 160, 960, 1500, { open: 1, clear: true, mull: false, curt: '#c84a4a' });
    grade3(ctx, 'warm');
  }
  if (t > wd(6) - .1) { questionMark(ctx, 170, 420, .9, clamp((t - wd(6) + .1) / .2), t); questionMark(ctx, 910, 380, .8, clamp((t - wd(6)) / .2), t); }
  flash(ctx, hitK(t, tIn, .2) * .7);
} });

// ===== 1. SETTING: Tim grabs a karaoke mic, walks to the window, grabs the curtains; Sanne jumps up from the sofa =====
const TIMH = (x, y, s, h, k) => [x + h[k][0] * s, y + h[k][1] * s];
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  const tJ = wd(15) - .3, jk = ease(clamp((t - tJ) / .25)), walk = ease(clamp(lt / .8)), pull = t < tJ ? ease(clamp((t - wd(10)) / .5)) * .3 : .3;
  ctx.save(); cam(ctx, lt, 1.06, 1.0, 1.5, 540, 1000);
  karaokeRoom(ctx, t, OPEN4, { open: 1 - pull });
  sofa(ctx, 830, 1560, .75);
  if (jk < 1 && t < tJ + .05) drawGuy(ctx, Object.assign(sitFront(830, 540, { face: { eyes: 'normal', mouth: 'smile', turn: -.4, look: [-1, 0] } }), SANNE));
  else drawGuy(ctx, Object.assign({ x: 800, y: 1640, s: 700, bob: -Math.sin(clamp((t - tJ) / .3) * Math.PI) * .09, arms: { L: [-.33, -.85], R: [.125, -.375] }, face: { eyes: 'wide', mouth: talk(t, 15, 21) ? 'open' : 'o', turn: -.4, look: [-1, 0], browUp: 1 } }, SANNE));
  const tx = lerp(560, 330, walk), grab = t > wd(9) - .2;
  const h = drawGuy(ctx, { x: tx, y: 1660, s: 760, arms: { L: grab ? [-.3, -.82] : [-.125, -.375], R: [.22, -.7] }, face: { eyes: t > tJ ? 'wide' : 'happy', mouth: talk(t, 9, 14) ? 'open' : t > tJ ? 'o' : 'grin', turn: t > tJ ? .4 : -.2, look: t > tJ ? [1, 0] : [-1, 0] } });
  const [mx, my] = TIMH(tx, 1660, 760, h, 'R'); mic(ctx, mx, my - 10, .9, .3);
  ctx.restore(); grade3(ctx, 'warm');
} });

// ===== 2. ESCALATIE: Tim holds the curtain half shut; outside the neighbour walks by and waves =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const tW = wd(27) - .1, zk = ease(clamp((t - tW) / .3));
  ctx.save(); cam(ctx, lt, 1.0, 1.05, 2, 540, 900); ctx.translate(540, 800); ctx.scale(1 + zk * .12, 1 + zk * .12); ctx.translate(-540, -800);
  const wx = lerp(-150, 1250, clamp(lt / 1.8));
  karaokeRoom(ctx, t, OPEN4, { open: .55, walker: c => { const wv = Math.sin(t * 12) * .1; drawGuy(c, Object.assign({ x: wx, y: 900, s: 520, arms: { L: [-.125, -.375], R: [.3 + wv, -.95, 1] }, face: { eyes: 'happy', mouth: 'smile', turn: .5, look: [1, .3] } }, BUUR)); } });
  const h = drawGuy(ctx, { x: 560, y: 1700, s: 880, arms: { L: [-.3, -.9], R: [.3, -.5] }, face: { eyes: t > tW ? 'wide' : 'normal', mouth: talk(t, 22, 28) ? 'open' : 'frown', turn: 0, browAng: -.3 } });
  const [mx, my] = TIMH(560, 1700, 880, h, 'R'); mic(ctx, mx, my - 10, 1, .2);
  ctx.restore(); grade3(ctx, 'warm');
  if (t > tW) { questionMark(ctx, 160, 600, .9, clamp((t - tW) / .2), t); questionMark(ctx, 930, 560, .8, clamp((t - tW - .1) / .2), t); }
} });

// ===== 3. MYSTERIE: Sanne taps her chin. "Goeie vraag." =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.12, .9, 540, 900);
  karaokeRoom(ctx, t, OPEN4, { open: .55 });
  const tap = Math.abs(Math.sin(lt * 9)) * .03;
  drawGuy(ctx, Object.assign({ x: 560, y: 1720, s: 940, arms: { L: [-.125, -.375], R: [.03, -.74 + tap] }, face: { eyes: 'normal', mouth: talk(t, 29, 30) ? 'open' : 'flat', turn: .3, look: [1, -1], browAng: .15 } }, SANNE));
  ctx.restore(); grade3(ctx, 'warm');
  questionMark(ctx, 220, 520, 1, clamp(lt / .2), t); questionMark(ctx, 880, 470, .85, clamp((lt - .1) / .2), t);
} });

// ===== 4a. sepia: 17th-century street, stepped gables, people in black with white collars at tables behind open windows =====
function oldStreet(ctx, t, o = {}) {
  oldPaperBg(ctx, t); ctx.fillStyle = '#9a8a6a'; ctx.fillRect(-300, 1380, W + 600, 900); line(ctx, -300, 1380, W + 300, 1380, 6);
  const cols = ['#a8603a', '#8a5a3a', '#b8703a', '#9a5040'];
  for (let i = 0; i < 4; i++) { const hx = -120 + i * 330, closed = o.closeIdx === i ? o.close : 0;
    facade(ctx, hx, 1380, 310, 640, { old: true, col: cols[i], curt: '#6a5a4a', wins: [{ open: 1 - closed, lit: .6, inside: c => { const turn = o.turnK && o.closeIdx !== i ? clamp(o.turnK) * (o.closeIdx > i ? 1 : -1) : 0;
      rrect(c, hx + 60, 1220, 190, 20, 4); fillStroke(c, '#7a4a2a', 5); bust(c, hx + 115, 1155, 62, { col: '#2a2a30', collar: true, hair: i % 2 ? 'long' : 'short', turn }); bust(c, hx + 200, 1160, 58, { col: '#2a2a30', collar: true, hair: i % 2 ? 'short' : 'long', turn });
      if (o.turnK > 0 && o.closeIdx !== i) questionMark(c, hx + 160, 1040, .35, clamp(o.turnK), t); } }, { open: 1, lit: .4 }] }); }
}
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.12, 1.0, 2.6, 540, 1100); oldStreet(ctx, t); ctx.restore(); grade3(ctx, 'sepia');
} });

// ===== 4b. map of the Netherlands: everything above the big rivers lights up =====
const RIVER = [[3.9, 51.95], [4.3, 51.88], [4.8, 51.83], [5.3, 51.86], [5.8, 51.86], [6.15, 51.86], [6.3, 51.86]];
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  const k = ease(clamp((t - wd(42)) / .45));
  ctx.save(); cam(ctx, lt, 1.0, 1.06, 1.4, 540, 900);
  oldPaperBg(ctx, t);
  ctx.save(); ctx.translate(540, 900); ctx.scale(1.25, 1.25); ctx.translate(-540, -850);
  const outline = () => { ctx.beginPath(); NLO.forEach(([a, b], i) => { const [x, y] = NLP(a, b); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); };
  outline(); fillStroke(ctx, '#e8d8b0', 9);
  ctx.restore(); ctx.restore(); grade3(ctx, 'sepia');
  ctx.save(); cam(ctx, lt, 1.0, 1.06, 1.4, 540, 900); ctx.translate(540, 900); ctx.scale(1.25, 1.25); ctx.translate(-540, -850);
  if (k > 0) { ctx.save(); outline(); ctx.clip(); const ys = RIVER.map(([a, b]) => NLP(a, b)); ctx.beginPath(); ctx.moveTo(-200, -200); ctx.lineTo(1300, -200); ctx.lineTo(1300, ys[ys.length - 1][1]); for (let i = ys.length - 1; i >= 0; i--) ctx.lineTo(ys[i][0], ys[i][1]); ctx.lineTo(-200, ys[0][1]); ctx.closePath();
    ctx.globalAlpha = k * .8; ctx.fillStyle = '#ffc83a'; ctx.fill(); ctx.restore(); outline(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.beginPath(); RIVER.forEach(([a, b], i) => { const [x, y] = NLP(a, b); i ? ctx.lineTo(x, y + Math.sin(i * 2) * 6) : ctx.moveTo(x, y); }); ctx.lineWidth = 16; ctx.strokeStyle = '#4a7ac8'; ctx.stroke();
  ctx.restore();
  // keep the yellow readable through the sepia
} });

// ===== 4c. one house closes its curtains: all neighbours turn their heads, question marks =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  const tC = wd(48) - .1, ck = ease(clamp((t - tC) / .4)), turnK = clamp((t - wd(49)) / .2);
  ctx.save(); cam(ctx, lt, 1.0, 1.08, 4, 540, 1100);
  oldStreet(ctx, t, { closeIdx: 2, close: ck, turnK });
  // two passers-by in the street turn too
  for (const [i, x] of [[0, 160], [1, 420]]) { const p = CALV(i); drawGuy(ctx, Object.assign({ x, y: 1700, s: 560, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: turnK > 0 ? 'wide' : 'normal', mouth: turnK > 0 ? 'o' : 'flat', turn: turnK > 0 ? .5 : -.2, look: turnK > 0 ? [1, -.5] : [0, 0] } }, p)); collar(ctx, x, 1700, 560); }
  ctx.restore(); grade3(ctx, 'sepia');
  if (turnK > 0) { questionMark(ctx, 160, 1000, .6, turnK, t); questionMark(ctx, 420, 980, .6, clamp(turnK * 1.2 - .1), t); }
} });

// ===== 4d. dissolve to now: same street, modern houses, open curtains; a passer-by looks in at Tim's =====
function modernStreet(ctx, t, o = {}) {
  nightSky(ctx, t); ctx.fillStyle = '#3a3a48'; ctx.fillRect(-300, 1380, W + 600, 900); line(ctx, -300, 1380, W + 300, 1380, 6);
  const cols = ['#b8563a', '#8a6a9a', '#c8904a', '#5a7aa8'];
  for (let i = 0; i < 4; i++) { const hx = -120 + i * 330;
    facade(ctx, hx, 1380, 310, 640, { col: cols[i], curt: ['#4a8a5a', '#c84a4a', '#3a6ac8', '#d8a03a'][i], wins: [{ open: 1, lit: 1, mull: i !== 2, inside: c => { if (i === 2) { drawGuy(c, { x: hx + 155, y: 1420, s: 380, arms: { L: [-.125, -.375], R: [.25, -.85] }, face: { eyes: 'happy', mouth: 'open', turn: .2 } }); mic(c, hx + 155 + .25 * 380, 1420 - .85 * 380 - 8, .5, .3); }
      else bust(c, hx + 155, 1190, 62, { col: ['#3a8a5a', '#c84a7a', '#2f4f86', '#d8903a'][i], hair: i % 2 ? 'long' : 'short' }); } }, { open: 1, lit: .9 }] }); }
}
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const dk = ease(clamp(lt / .9)), wx = lerp(-100, 820, ease(clamp((t - wd(68)) / 1.0)));
  ctx.save(); cam(ctx, lt, 1.0, 1.06, 2.8, 540, 1100);
  oldStreet(ctx, t); grade3(ctx, 'sepia');
  ctx.globalAlpha = dk; modernStreet(ctx, t);
  if (dk >= 1) { const peek = t > wd(70) - .1; drawGuy(ctx, Object.assign({ x: wx, y: 1720, s: 560, lean: peek ? .2 : 0, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: peek ? 'wide' : 'normal', mouth: peek ? 'smile' : 'flat', turn: .6, look: peek ? [1, -1] : [1, 0] } }, { noZip: true, cols: { jacket: '#c87a3a', jacketDk: '#a85a2a', hair: '#3a2a1a', hairDk: '#1a1008' } })); }
  ctx.globalAlpha = 1; ctx.restore();
} });

// ===== 5. PAYOFF: Tim flings the curtains open, karaoke set on the sill, sings; across the street curtains close one by one, the last house turns its light off =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const tO = B[8] + .05, ok = ease(clamp((t - tO) / .35)), sing = t > wd(84) - .1;
  const cl = [wd(84), wd(84) + .35, wd(84) + .7, we(84) + .05].map(c => ease(clamp((t - c) / .15)));
  const off = clamp((t - (wd(85) + .1)) / .12);
  const st = cl.map((c, i) => ({ open: 1 - c, lit: i === 3 ? 1 - off : 1, dark: i === 3 ? off * .7 : 0 }));
  ctx.save(); cam(ctx, lt, 1.08, 1.0, 1.2, 540, 1000);
  karaokeRoom(ctx, t, st, { open: lerp(.55, 1, ok) });
  karaokeBox(ctx, 760, 930, .8, t, sing || t > wd(77));
  drawGuy(ctx, Object.assign({ x: 920, y: 1720, s: 640, arms: { L: [-.075, -.53], R: [.075, -.5] }, face: { eyes: t > wd(85) - .1 ? 'half' : 'normal', mouth: talk(t, 85, 90) ? 'open' : 'flat', turn: -.4, look: [-1, -.3] } }, SANNE));
  const bob = sing ? Math.sin(t * 16) * .015 : 0;
  const h = drawGuy(ctx, { x: 420, y: 1720, s: 860, bob, headTilt: sing ? Math.sin(t * 8) * .12 : 0, arms: t < tO + .4 ? { L: [-.36, -.85], R: [.36, -.85] } : { L: [-.32, -.95, 1], R: [.16, -.8] }, face: { eyes: sing ? 'closed' : 'happy', mouth: talk(t, 74, 84) || sing ? 'open' : 'grin', turn: .35, look: [1, -.5] } });
  const [mx, my] = TIMH(420, 1720, 860, h, 'R'); mic(ctx, mx, my - 10, 1, -.4);
  ctx.restore(); grade3(ctx, 'warm');
  if (sing) notes(ctx, 520, 700, t, 1);
} });
