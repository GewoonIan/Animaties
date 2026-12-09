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

// ---------- props for the kerstcadeau reel (no Sint, no Pieten, no Santa; no brands or logos) ----------
const FLR = 1450;
function gift(ctx, x, y, w, h, col, rib = '#ffd23a') {
  const d = w * .2, dx = w * .14, lw = Math.max(4, w * .028), top = mixHex(col, '#ffffff', .2), side = mixHex(col, '#000000', .28), rb = w * .1;
  const L = x - w / 2, Rr = x + w / 2, T = y - h;
  path(ctx, [[L, T], [L + dx, T - d], [Rr + dx, T - d], [Rr, T]]); fillStroke(ctx, top, lw);
  path(ctx, [[Rr, T], [Rr + dx, T - d], [Rr + dx, y - d], [Rr, y]]); fillStroke(ctx, side, lw);
  ctx.beginPath(); ctx.rect(L, T, w, h); fillStroke(ctx, col, lw);
  // ribbon: front vertical, top cross, side horizontal
  ctx.fillStyle = rib; ctx.fillRect(x - rb / 2, T + lw / 2, rb, h - lw);
  path(ctx, [[x - rb / 2, T], [x - rb / 2 + dx, T - d], [x + rb / 2 + dx, T - d], [x + rb / 2, T]]); ctx.fill();
  path(ctx, [[L + dx / 2, T - d / 2 - rb * .3], [Rr + dx / 2, T - d / 2 - rb * .3], [Rr + dx / 2, T - d / 2 + rb * .3], [L + dx / 2, T - d / 2 + rb * .3]]); ctx.fill();
  path(ctx, [[Rr, T + h * .45], [Rr + dx, T + h * .45 - d], [Rr + dx, T + h * .45 - d + rb], [Rr, T + h * .45 + rb]]); ctx.fillStyle = mixHex(rib, '#000000', .2); ctx.fill();
  ctx.lineWidth = lw * .6; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.strokeRect(x - rb / 2, T, rb, h);
  // bow: two loops, knot, two tails
  const bx = x + dx / 2, by = T - d / 2, bs = Math.min(w * .26, 70);
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.bezierCurveTo(bx + sd * bs * .4, by - bs * 1.1, bx + sd * bs * 1.3, by - bs * .9, bx + sd * bs * .9, by - bs * .1); ctx.closePath(); fillStroke(ctx, rib, lw);
    line(ctx, bx + sd * bs * .15, by - bs * .15, bx + sd * bs * .6, by - bs * .55, lw * .6, 'rgba(0,0,0,.25)');
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + sd * bs * .55, by + bs * .55); ctx.lineTo(bx + sd * bs * .3, by + bs * .62); ctx.closePath(); fillStroke(ctx, rib, lw * .8);
  }
  ellipse(ctx, bx, by - bs * .05, bs * .2, bs * .17); fillStroke(ctx, mixHex(rib, '#000000', .12), lw);
}
// giant present with a hanging tag: labelK 0 = scribble (unreadable), 1 = "VOOR TIM" + heart
function giantBox(ctx, x, y, w, h, labelK = 0, tagS = 1) {
  gift(ctx, x, y, w, h, '#d8303a', '#ffd23a');
  ctx.save(); ctx.translate(x + w * .3, y - h + 40); ctx.rotate(.12); ctx.scale(tagS, tagS); line(ctx, 0, -30, -10, 0, 5, '#ffd23a');
  rrect(ctx, -95, 0, 190, 100, 12); fillStroke(ctx, '#fff6dc', 6); circle(ctx, -72, 50, 8); fillStroke(ctx, '#fff', 3);
  if (labelK < .5) scribbleLines(ctx, -50, 30, 120, 3, 22, 4, 'rgba(60,40,20,.7)', 5);
  else { text(ctx, 'VOOR TIM', 12, 38, 34, '#c8202f', INK, 0); heart(ctx, 12, 78, 22, '#e8304a'); }
  ctx.restore();
}
// crumpled wrapping paper blob (red with gold stars / green with white dots / blue with stripes)
const PAPERS = [['#d8303a', '#ffd23a'], ['#2f8048', '#ffffff'], ['#2f63c9', '#ffd23a'], ['#f2c94c', '#d8303a']];
function crumple(ctx, x, y, r, kind, seed, rot = 0) {
  const R = rng(seed), [c, d] = PAPERS[kind % 4], n = 9; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * TAU, rr = r * (.7 + R() * .4); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * .8); } ctx.closePath(); fillStroke(ctx, c, Math.max(3, r * .07));
  ctx.fillStyle = d; for (let i = 0; i < 4; i++) { const a = R() * TAU, dd = R() * r * .55; circle(ctx, Math.cos(a) * dd, Math.sin(a) * dd * .8, r * .09); ctx.fill(); }
  ctx.lineWidth = Math.max(2, r * .04); ctx.strokeStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 3; i++) { const a = R() * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * .6, Math.sin(a) * r * .5); ctx.stroke(); }
  ctx.restore();
}
// a torn sheet of wrapping paper: jagged edges, pattern, a folded corner showing the white back
function tornSheet(ctx, x, y, w, h, rot, kind, seed) {
  const R = rng(seed), [c, dcol] = PAPERS[kind % 4]; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const pts = [], jag = (x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) { const u = i / n; pts.push([lerp(x0, x1, u) + (R() - .5) * 14, lerp(y0, y1, u) + (R() - .5) * 14 + (i % 2 ? 9 : -9) * (Math.abs(y1 - y0) < 1 ? 1 : 0)]); } };
  jag(-w / 2, -h / 2, w / 2, -h / 2, 9); pts.push([w / 2, -h / 2]); jag(w / 2, -h / 2 + 8, w / 2 - 10, h / 2, 3); jag(w / 2 - 10, h / 2, -w / 2, h / 2, 9); jag(-w / 2, h / 2, -w / 2 + 6, -h / 2, 3);
  path(ctx, pts); ctx.fillStyle = c; ctx.fill();
  ctx.save(); path(ctx, pts); ctx.clip(); ctx.fillStyle = dcol;
  if (kind % 4 === 1) for (let i = -w; i < w; i += 46) { ctx.save(); ctx.translate(i, 0); ctx.rotate(.6); ctx.fillRect(-7, -h, 14, h * 2); ctx.restore(); }
  else if (kind % 4 === 2) for (let gx = -w / 2; gx < w / 2; gx += 44) for (let gy = -h / 2; gy < h / 2; gy += 44) { circle(ctx, gx + 20, gy + 20, 6); ctx.fill(); }
  else for (let gx = -w / 2; gx < w / 2; gx += 58) for (let gy = -h / 2; gy < h / 2; gy += 52) star5(ctx, gx + 28 + (gy / 52 % 2) * 20, gy + 26, 11, 0, dcol);
  ctx.restore(); path(ctx, pts); fillStroke(ctx, null, 5);
  // folded-over corner (white back of the paper)
  path(ctx, [[w / 2 - 50, h / 2], [w / 2 - 10, h / 2], [w / 2 - 6, h / 2 - 44]]); fillStroke(ctx, '#f6f2ea', 4);
  ctx.restore();
}
function ribbonCurl(ctx, x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; ctx.lineTo(u * 140 * s, Math.sin(u * 14) * 18 * s * (1 - u * .4)); } ctx.lineWidth = 16 * s; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9 * s; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
// the pile of torn paper Tim sits in (k: 1 = up to his neck, 0 = scattered on the floor)
function paperPile(ctx, t, k = 1, cx = 720) {
  const R = rng(21), items = [];
  for (let i = 0; i < 30; i++) { const a = R() * Math.PI, d = Math.sqrt(R()), px = cx + Math.cos(a) * 380 * d, pyTop = 1680 + (1 - Math.sin(a)) * 130, py = lerp(1890, pyTop + d * 220, k); items.push([py, px, i, R()]); }
  items.sort((a, b) => a[0] - b[0]).forEach(([py, px, i, r]) => {
    const sc = lerp(.7, 1, k);
    if (i % 7 === 3) ribbonCurl(ctx, px - 60, py, sc, ['#ffd23a', '#d8303a', '#ffffff'][i % 3], r * 3);
    else tornSheet(ctx, px + Math.sin(t * 2 + i) * 2 * k, py, (190 + r * 90) * sc, (120 + r * 60) * sc, (r - .5) * 1.6, i, 100 + i);
    if (i === 11 || i === 22) { const bx = px, by = py - 20; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx, by); ctx.bezierCurveTo(bx + sd * 20, by - 55, bx + sd * 65, by - 45, bx + sd * 45, by - 5); ctx.closePath(); fillStroke(ctx, '#ffd23a', 5); } circle(ctx, bx, by - 4, 10); fillStroke(ctx, '#e8b020', 5); }
  });
}
function paperWad(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); crumple(ctx, 0, 0, 70, 0, 7);
  ctx.fillStyle = 'rgba(240,232,200,.75)'; ctx.strokeStyle = 'rgba(120,110,80,.6)'; ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { ctx.save(); ctx.rotate(i * .7 + .3); ctx.fillRect(-85, -9, 170, 18); ctx.strokeRect(-85, -9, 170, 18); ctx.restore(); } ctx.restore(); }
// blue ice scraper with a readable price sticker
function iceScraper(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -22, 0, 44, 170, 18); fillStroke(ctx, '#2f63c9', 6);
  ctx.beginPath(); ctx.moveTo(-26, 4); ctx.lineTo(-95, -120); ctx.lineTo(95, -120); ctx.lineTo(26, 4); ctx.closePath(); fillStroke(ctx, '#4a8cff', 6); line(ctx, -92, -116, 92, -116, 10, '#bfe2ff');
  ctx.save(); ctx.rotate(-.08); rrect(ctx, -72, -92, 144, 66, 10); fillStroke(ctx, '#ffffff', 5); text(ctx, '€3,99', 0, -58, 46, '#d8202f', INK, 0); ctx.restore();
  ctx.restore(); }
// street view through the window: night, the 24/7 pump with a neon sign across the road (no brand)
function pumpNeon(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -180, -70, 360, 140, 16); fillStroke(ctx, '#141a2a', 6);
  ctx.shadowColor = '#3af0ff'; ctx.shadowBlur = 24; text(ctx, '24/7', 0, -24, 60, '#7ff6ff', INK, 0); ctx.shadowColor = '#ff6ad0'; text(ctx, 'TANKSTATION', 0, 36, 40, '#ffd0f0', INK, 0); ctx.shadowBlur = 0;
  ctx.restore(); }
function windowView(ctx, t, wx, wy, ww, wh) {
  rrect(ctx, wx - 20, wy - 20, ww + 40, wh + 40, 10); fillStroke(ctx, '#ffffff', 10);
  ctx.save(); rrect(ctx, wx, wy, ww, wh, 4); ctx.clip();
  const g = ctx.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#0e1430'); g.addColorStop(1, '#2a2f58'); ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
  const R = rng(8); for (let i = 0; i < 10; i++) { circle(ctx, wx + R() * ww, wy + R() * wh * .3, 2); ctx.fillStyle = '#fff'; ctx.fill(); }
  // canopy, pillars, pump, shop
  const cx = wx + ww / 2, gy = wy + wh * .82;
  ctx.fillStyle = '#2a2a34'; ctx.fillRect(wx, gy, ww, wh); line(ctx, wx, gy, wx + ww, gy, 4, '#4a4a58');
  rrect(ctx, cx - 160, gy - 150, 320, 34, 4); fillStroke(ctx, '#e8eef8', 4); ctx.fillStyle = 'rgba(230,245,255,.35)'; ctx.beginPath(); ctx.moveTo(cx - 150, gy - 116); ctx.lineTo(cx + 150, gy - 116); ctx.lineTo(cx + 190, gy); ctx.lineTo(cx - 190, gy); ctx.closePath(); ctx.fill();
  line(ctx, cx - 120, gy - 116, cx - 120, gy, 8, '#c8ccd8'); line(ctx, cx + 120, gy - 116, cx + 120, gy, 8, '#c8ccd8'); rrect(ctx, cx - 18, gy - 70, 36, 70, 5); fillStroke(ctx, '#c8ccd8', 4);
  pumpNeon(ctx, cx, wy + wh * .3, ww / 420, t);
  ctx.restore(); rrect(ctx, wx, wy, ww, wh, 4); fillStroke(ctx, null, 7);
  // curtains
  for (const sd of [-1, 1]) { const px = sd < 0 ? wx - 40 : wx + ww + 40; ctx.beginPath(); ctx.moveTo(px - 45, wy - 40); ctx.quadraticCurveTo(px + sd * 20, wy + wh / 2, px - 30 * sd, wy + wh + 60); ctx.lineTo(px + 45 * sd, wy + wh + 60); ctx.lineTo(px + 45, wy - 40); ctx.closePath(); fillStroke(ctx, '#b8303a', 7); }
}
// the living room (same frame in the first and last shot)
function livingBg(ctx, t, o = {}) {
  ctx.fillStyle = '#e9c79a'; ctx.fillRect(-W, -H, W * 3, H * 3); for (let x = 0; x < W; x += 80) ctx.fillRect(x, 0, 0, 0);
  ctx.fillStyle = 'rgba(180,120,70,.12)'; for (let x = 20; x < W + 80; x += 90) ctx.fillRect(x, -200, 30, FLR + 200);
  ctx.fillStyle = '#9a6a42'; ctx.fillRect(-W, FLR, W * 3, H); for (let y = FLR + 70; y < H + 300; y += 100) line(ctx, -W, y, W * 2, y, 4, 'rgba(0,0,0,.14)'); line(ctx, -W, FLR, W * 2, FLR, 6);
  windowView(ctx, t, 640, 380, 360, 470);
  xmasLights(ctx, t, 150);
  tree(ctx, 235, FLR, 1.2, { lights: o.lights !== false, lightsOff: o.lights === false, twinkle: t });
  star5(ctx, 235, FLR - 1.2 * 600 - 20, 46, Math.sin(t * 2) * .1, '#ffd84a');
  gift(ctx, 90, FLR + 10, 130, 95, '#2f63c9'); gift(ctx, 215, FLR + 20, 150, 120, '#2f8048', '#ffffff'); gift(ctx, 345, FLR + 14, 110, 80, '#f2c94c', '#d8303a'); gift(ctx, 140, FLR + 40, 90, 70, '#e86ab0');
  giantBox(ctx, 615, FLR + 10, 300, 430, o.label || 0, o.tagS || 1);
}
function roomDark(ctx, k) { if (k <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(70,70,130)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = k; const g = ctx.createRadialGradient(240, 1050, 50, 240, 1050, 700); g.addColorStop(0, 'rgba(255,200,90,.8)'); g.addColorStop(1, 'rgba(255,200,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function coldShadow(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.globalCompositeOperation = 'multiply'; const g = ctx.createRadialGradient(x, y, r * .2, x, y, r); g.addColorStop(0, 'rgba(90,120,200,1)'); g.addColorStop(1, 'rgba(255,255,255,1)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function infoBg(ctx, t, c1 = '#f4f6fa', c2 = '#dfe5ef') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.fillStyle = 'rgba(40,60,100,.07)'; for (let y = 0; y < H; y += 60) for (let x = (y / 60 % 2) * 30; x < W; x += 60) { circle(ctx, x, y, 4); ctx.fill(); } }
function bokehBg(ctx, t) { ctx.fillStyle = '#3a1e1a'; ctx.fillRect(-300, -300, W + 600, H + 600); const R = rng(4); const cols = ['255,210,90', '255,90,90', '120,200,255', '140,230,120'];
  for (let i = 0; i < 30; i++) { const x = R() * W, y = R() * H, r = 40 + R() * 90, a = .15 + .15 * Math.sin(t * 2 + i); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${cols[i % 4]},${a + .15})`); g.addColorStop(1, `rgba(${cols[i % 4]},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); } }
function stack(ctx, x, base, n, seed, t, tNew, sc = 1) { const R = rng(seed); let y = base; const cols = ['#d8303a', '#2f8048', '#2f63c9', '#f2c94c', '#e86ab0', '#8a5ad8'];
  for (let i = 0; i < Math.floor(n); i++) { const w = (200 + R() * 80) * sc, h = (90 + R() * 30) * sc, dx = (R() - .5) * 40 * sc; let yy = y; if (i === Math.floor(n) - 1 && tNew != null) yy = y - 120 * (1 - easeOut(clamp(tNew / .15))); gift(ctx, x + dx, yy, w, h, cols[(i + seed) % 6], i % 2 ? '#ffffff' : '#ffd23a'); y -= h + 16; } return y; }
// 80s passer-by: perm / mullet, headband, shades, neon jacket, carrying a present
function guy80(ctx, x, y, s, t, i) { const cols = [['#ff4fa8', '#d83a88'], ['#3ad0ff', '#2aa8d8'], ['#b84aff', '#9032d8']][i % 3], hy = y - .835 * s - Math.abs(Math.sin(t * 7 + i)) * 10;
  if (i % 3 !== 1) { ctx.fillStyle = i % 3 ? '#e8c060' : '#5a3a1a'; for (let k = 0; k < 11; k++) { const a = Math.PI * (.85 + k * .13); circle(ctx, x + Math.cos(a) * .17 * s, hy + Math.sin(a) * .15 * s, .075 * s); ctx.fill(); ctx.lineWidth = .012 * s; ctx.strokeStyle = INK; ctx.stroke(); } }
  drawGuy(ctx, { x, y: y - Math.abs(Math.sin(t * 7 + i)) * 10, s, noZip: true, shades: i % 3 === 1, hair: i % 3 === 1 ? 'blond' : 'none', cols: { jacket: cols[0], jacketDk: cols[1] }, arms: { L: [-.16, -.5, 1], R: [.16, -.5, 1] }, face: { eyes: 'happy', mouth: 'grin' } });
  if (i % 3 !== 1) line(ctx, x - .16 * s, hy - .08 * s, x + .16 * s, hy - .08 * s, .03 * s, '#3af0ff');
  gift(ctx, x, y - .38 * s, .32 * s, .22 * s, ['#ffd23a', '#d8303a', '#2f8048'][i % 3], '#ffffff'); }
function shopFront(ctx, x, y, w, h, word, t, banners) { rrect(ctx, x, y, w, h, 6); fillStroke(ctx, '#3a2a4a', 8);
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#ff4fa8' : '#ffffff'; ctx.fillRect(x + i * w / 8, y - 60, w / 8, 60); } rrect(ctx, x, y - 60, w, 60, 4); fillStroke(ctx, null, 6);
  rrect(ctx, x + 30, y + 90, w - 60, h - 220, 8); fillStroke(ctx, '#ffe8b0', 6); gift(ctx, x + w * .35, y + h - 140, 90, 80, '#d8303a'); gift(ctx, x + w * .65, y + h - 140, 110, 120, '#2f8048', '#fff');
  text(ctx, word, x + w / 2, y + 45, 40, '#7ff6ff', INK, 0);
  for (let b = 0; b < banners; b++) { const k = clamp(banners - b); ctx.save(); ctx.translate(x + w / 2, y + 190 + b * 110); ctx.rotate((b % 2 ? .06 : -.08)); const sc = backOut(k); ctx.scale(sc, sc); rrect(ctx, -w * .44, -38, w * .88, 76, 8); fillStroke(ctx, '#ffd23a', 6); text(ctx, 'KERSTCADEAUS!', 0, 3, Math.min(46, w * .1), '#d8202f', INK, 0); ctx.restore(); } }
function vhs(ctx, t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,60,200,.7)'); g.addColorStop(1, 'rgba(60,180,255,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2); const yb = (t * 400) % H; ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, yb, W, 30); ctx.restore(); }
function wallet(ctx, x, y, s, sq, empty) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 - .35 * sq), s * (1 + .12 * sq)); rrect(ctx, -170, -110, 340, 220, 30); fillStroke(ctx, '#7a4a2a', 9); rrect(ctx, -170, -110, 340, 90, [30, 30, 10, 10]); fillStroke(ctx, '#8f5a34', 7); circle(ctx, 120, -40, 16); fillStroke(ctx, '#e8c060', 5);
  if (empty) { line(ctx, -60, 40, 60, 40, 6, 'rgba(0,0,0,.3)'); } ctx.restore(); }
function coin(ctx, x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.scale(Math.cos(rot), 1); circle(ctx, 0, 0, r); fillStroke(ctx, '#ffd23a', 5); text(ctx, '€', 0, 2, r * 1.1, '#b8860b', INK, 0); ctx.restore(); }
function register(ctx, x, y, s, t, beep) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -230, 0, 460, 200, 10); fillStroke(ctx, '#8a909a', 8); rrect(ctx, -90, -150, 180, 150, 12); fillStroke(ctx, '#3a3f4a', 8); rrect(ctx, -70, -130, 140, 70, 6); fillStroke(ctx, beep ? '#7cf07c' : '#2a5a3a', 5);
  if (beep) text(ctx, 'OK', 0, -95, 40, '#1a3a1a', INK, 0); rrect(ctx, 120, -30, 90, 30, 6); fillStroke(ctx, '#2a2a34', 5); if (beep) { ctx.save(); ctx.globalAlpha = .7; line(ctx, 130, -32, 200, -32, 6, '#ff3a3a'); ctx.restore(); } ctx.restore(); }
function rain(ctx, t, a = 1, n = 90) { const R = rng(9); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(200,220,255,.6)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = R() * (W + 300) - 150, sp = 1400 + R() * 600, y = ((R() * H + t * sp) % (H + 200)) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 18, y + 60); ctx.stroke(); } ctx.restore(); }

const B = [0, wd(8) - .1, wd(15) - .1, wd(45) - .1, wd(53) - .1, wd(67) - .1, wd(78) - .1, wd(84) - .1, we(98) + .2, wd(99) - .12, VO_DUR + .7];
// Tim seated on the sofa (sofa at 720,1880): shift the SEAT-based pose down
const SOFA_DY = 355;
function timOnSofa(ctx, extra) { ctx.save(); ctx.translate(0, SOFA_DY); const h = drawGuy(ctx, sitFront(720, 700, extra)); ctx.restore(); return h; }

function xmasPile(ctx) { [[1000, 0, 150, 120, '#d8303a'], [960, -120, 120, 100, '#2f8048'], [1040, -110, 100, 85, '#f2c94c'], [990, -215, 110, 90, '#2f63c9'], [880, 10, 120, 95, '#8a4fc0'], [60, 70, 140, 110, '#d8303a'], [180, 80, 120, 90, '#f2c94c'], [110, -30, 110, 90, '#2f8048']]
    .forEach(([x, dy, w, h, c], i) => gift(ctx, x, FLR + 60 + dy, w, h, c, i % 2 ? '#ffffff' : '#ffd23a')); }
// ===== 0. HOOK: extreme close-up, Tim sinks back in the torn Sint paper, eyes closed, PFFF... paper shreds still drifting down.
//          "en nu": whip zoom-out + the tree lights BAM on: behind him the room is full of CHRISTMAS presents. NU WÉÉR?! =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const tR = wd(4) - .12, rk = ease(clamp((t - tR) / .3)), rev = t > tR, hx = 720, hy = 1434;
  const z = lerp(2.3, 1.0, rk) + hitK(t, tR + .3, .3) * .05, fx = lerp(hx, 540, rk), fy = lerp(hy + 20, 880, rk);
  ctx.save(); const [sx, sy] = shake(t, 28 * hitK(t, tR + .25, .35), 3); ctx.translate(540 + sx, 900 + sy); ctx.scale(z, z); ctx.translate(-fx, -fy - (1 - rk) * lt * 18);
  livingBg(ctx, t, {});
  // the room is FULL of Christmas presents: a pile against the right wall and one in front of the tree
  xmasPile(ctx);
  sofa(ctx, 720, 1880, 1.0);
  const breathe = rev ? 0 : Math.sin(t * 3) * .012;
  timOnSofa(ctx, { headTilt: rev ? 0 : -.18 + breathe, face: rev ? { eyes: 'wide', mouth: talk(t, 0, 7) ? 'open' : 'o', turn: -.35, look: [-1, -.3], browUp: 1 } : { eyes: 'closed', mouth: talk(t, 0, 7) ? 'open' : 'smile', turn: .1 } });
  paperPile(ctx, t, 1);
  ctx.restore();
  // still dim and cosy during the sigh; the lights BAM on at the reveal
  roomDark(ctx, rev ? lerp(.45, 0, clamp((t - tR - .2) / .2)) : .45);
  // torn paper shreds drifting down from frame 1
  if (!rev || rk < 1) for (let i = 0; i < 14; i++) { const R = rng(i + 7), px = R() * W, py = ((R() * H + t * (120 + R() * 80)) % (H + 200)) - 100, cols = ['#d8303a', '#2f8048', '#2f63c9', '#f2c230'];
    ctx.save(); ctx.globalAlpha = 1 - rk; ctx.translate(px + Math.sin(t * 2 + i) * 30, py); ctx.rotate(t * 2 + i); ctx.fillStyle = cols[i % 4]; ctx.fillRect(-26, -16, 52, 32); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(-26, -16, 52, 32); ctx.restore(); }
  if (!rev) { const k = clamp((t + .05) / .15); ctx.save(); ctx.globalAlpha = k; text(ctx, 'PFFF…', 760, 420 - lt * 30, 110, '#fff', INK, 12); ctx.restore(); }
  if (rev) { ctx.save(); ctx.globalAlpha = .55 * hitK(t, tR + .25, .25); ctx.fillStyle = '#fff6c0'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (t > wd(6) - .08) { const k = clamp((t - wd(6) + .08) / .12); ctx.save(); ctx.translate(540, 300); const sc = 1 + .5 * (1 - easeOut(k)); ctx.scale(sc, sc); stampBig(ctx, 0, 0, 1.7, k, 'NU WÉÉR?!', '#d8202f'); ctx.restore(); }
} });

// ===== 1. Tim climbs out of the paper and points at the tree: SINDS WANNEER? =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.12, 1.16, B[2] - B[1], 520, 1300);
  livingBg(ctx, t, {});
  xmasPile(ctx);
  sofa(ctx, 720, 1880, 1.0);
  const up = backOut(clamp(lt / .35));
  drawGuy(ctx, { x: 780, y: lerp(2150, 1860, up), s: 820, lean: -.06, arms: { L: [-.34, -.88, 1], R: [.1, -.43, 'hip'] }, face: { eyes: 'normal', mouth: talk(t, 8, 14) ? 'open' : 'frown', turn: -.4, look: [-1, -.2], browAng: .35 } });
  paperPile(ctx, t, lerp(1, .25, clamp(lt / .4)));
  ctx.restore();
  grade3(ctx, 'warm');
  if (t > wd(8) - .05) stampBig(ctx, 540, 300, 1.4, clamp((t - wd(8) + .05) / .12), 'SINDS WANNEER?', '#d8202f');
} });

// ===== 2. infographic, slide by slide: Christmas-only stack grows (36%) → Sint stack slides in beside it (13%) → both slide apart, the "allebei" stack rises in the middle to the ceiling (51%) =====
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  infoBg(ctx, t);
  const crowdK = clamp(1 - (t - wd(20) + .1) / .3);
  if (crowdK > 0) for (let i = 0; i < 5; i++) { const k = backOut(clamp((t - wd(15) - i * .1) / .25)) * crowdK; if (k <= 0) continue; ctx.save(); ctx.translate(140 + i * 200, 1150); ctx.scale(k, k); drawGuy(ctx, { x: 0, y: 0, s: 380, arms: { L: [-.16, -.5, 1], R: [.16, -.5, 1] }, face: { eyes: 'happy', mouth: 'grin' } }); gift(ctx, 0, -.38 * 380, 120, 85, ['#d8303a', '#2f8048', '#2f63c9'][i % 3]); ctx.restore(); }
  const g0 = wd(20) - .05, g1 = wd(30) + .2, kk = clamp((t - g0) / (g1 - g0)), n = lerp(2, 9, easeIn(kk));
  const tS = wd(31) - .15, tA = wd(36) - .1, gb0 = wd(39) - .05, gb1 = wd(43) + .05;
  const s1 = ease(clamp((t - tS) / .4)), s2 = ease(clamp((t - tA) / .4));
  const kx = lerp(lerp(540, 330, s1), 190, s2), sx = lerp(lerp(1300, 760, s1), 890, s2), bY = lerp(900, 0, backOut(clamp((t - tA - .15) / .4)));
  const kb = clamp((t - gb0) / (gb1 - gb0)), nb = lerp(2, 13, kb), ns = t > wd(34) - .1 ? 3 : 2;
  if (t > g0 - .3) {
    const app = backOut(clamp((t - g0 + .3) / .3));
    ctx.save(); ctx.translate(0, (1 - app) * 600);
    const nI = Math.floor(n), tNew = (t - g0) - ((nI - 2) / 7) ** (1 / 3) * (g1 - g0), nbI = Math.floor(nb), tNewB = (t - gb0) - ((nbI - 2) / 11) * (gb1 - gb0);
    stack(ctx, kx, 1600, n, 1, t, tNew, .8); calPage(ctx, kx, 1760, .5, '25', 'DEC');
    if (s1 > 0) { stack(ctx, sx, 1600, ns, 4, t, ns === 3 ? t - wd(34) + .1 : null, .8); calPage(ctx, sx, 1760, .5, '5', 'DEC'); }
    if (t > tA) { ctx.save(); ctx.translate(0, bY); stack(ctx, 540, 1600, nb, 3, t, t > gb0 ? tNewB : null, .8);
      ctx.translate(540, 1760); ctx.scale(.5, .5); rrect(ctx, -170, -190, 340, 380, 18); fillStroke(ctx, '#ffffff', 9); rrect(ctx, -170, -190, 340, 100, [18, 18, 0, 0]); fillStroke(ctx, '#7a3ac8', 9); text(ctx, 'DEC', 0, -138, 52, '#fff', INK, 0); text(ctx, '5+25', 0, 50, 120, INK, INK, 0); ctx.restore(); }
    if (nb >= 12.9) { ctx.save(); ctx.globalAlpha = clamp((t - gb1) / .1); burst(ctx, 540, 170, 90 * hitK(t, gb1, .4) + 1, 10, '#ffd23a', 2); ctx.restore(); }
    ctx.restore();
  }
  if (t > wd(25) - .1) label(ctx, 'van de cadeaukopers', 540, 210, 44, clamp((t - wd(25) + .1) / .25), '#fff', '#5a6478');
  if (t > wd(27) - .1) { const k = clamp((t - wd(27) + .1) / .25); label(ctx, Math.round(36 * easeOut(clamp((t - wd(27) + .1) / .5))) + '%', kx + 10 * s2, 600, 110, k, '#fff', '#d8303a'); label(ctx, 'ALLÉÉN KERST', kx + 10 * s2, 725, 42, k, '#fff', '#d8303a'); }
  if (t > wd(34) - .1) { const k = clamp((t - wd(34) + .1) / .25); label(ctx, Math.round(13 * easeOut(clamp((t - wd(34) + .1) / .5))) + '%', sx - 5 * s2, 1060, 100, k, '#fff', '#2f63c9'); label(ctx, 'ALLÉÉN SINT', sx - 5 * s2, 1175, 40, k, '#fff', '#2f63c9'); }
  if (t > wd(41) - .1) { const k = clamp((t - wd(41) + .1) / .25); label(ctx, Math.round(51 * easeOut(clamp((t - wd(41) + .1) / .5))) + '%', 545, 960, 110, k, '#fff', '#7a3ac8'); label(ctx, 'ALLEBEI', 545, 1085, 44, k, '#fff', '#7a3ac8'); }
} });

// ===== 3. "5 DEC" glows gold... dims; "25 DEC" lights up: WAT IS ER GEBEURD? =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  infoBg(ctx, t, '#f6f1e6', '#e6dccb');
  const tD = wd(52) - .1, dk = ease(clamp((t - tD) / .35));
  const glow = clamp((t - wd(46) + .1) / .3) * (1 - dk);
  const x5 = lerp(540, 290, dk), s5 = lerp(1.6, .95, dk);
  if (glow > 0) { const g = ctx.createRadialGradient(x5, 900, 50, x5, 900, 520); g.addColorStop(0, `rgba(255,210,60,${.85 * glow})`); g.addColorStop(1, 'rgba(255,210,60,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1200); for (let i = 0; i < 6; i++) sparkle(ctx, x5 + Math.cos(t * 2 + i) * 300, 900 + Math.sin(t * 2 + i) * 280, 30, glow); }
  ctx.save(); if (dk > 0) ctx.filter = `grayscale(${dk}) brightness(${1 - .3 * dk})`; calPage(ctx, x5, 900, s5, '5', 'DEC'); ctx.restore();
  if (glow > .3) { ctx.save(); ctx.globalAlpha = glow; text(ctx, 'HÉT CADEAUMOMENT', x5, 520, 60, '#b8860b', INK, 10); ctx.restore(); }
  if (dk > 0) { const k = backOut(clamp((t - tD) / .3)); ctx.save(); ctx.translate(800, 900); ctx.scale(k, k); const g = ctx.createRadialGradient(0, 0, 50, 0, 0, 420); g.addColorStop(0, 'rgba(255,90,90,.6)'); g.addColorStop(1, 'rgba(255,90,90,0)'); ctx.fillStyle = g; ctx.fillRect(-420, -420, 840, 840); calPage(ctx, 0, 0, 1.15, '25', 'DEC'); ctx.restore(); }
  if (t > tD + .1) stampBig(ctx, 540, 380, 1.3, clamp((t - tD - .1) / .12), 'WAT IS ER GEBEURD?', '#d8202f');
} });

// ===== 4. Sanne steps in: "Kijk." → 80s flashback: neon shop windows full of KERSTCADEAUS! banners =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  const tF = wd(54) - .15, fk = ease(clamp((t - tF) / .3));
  infoBg(ctx, t, '#f6f1e6', '#e6dccb');
  if (fk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * fk, H); ctx.clip();
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1450'); g.addColorStop(1, '#14204a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#3a3050'; ctx.fillRect(0, 1450, W, 500); line(ctx, 0, 1450, W, 1450, 6, '#ff4fa8');
    const nb = t < wd(63) - .1 ? 1 : 1 + clamp((t - wd(63) + .1) / .5) * 2;
    shopFront(ctx, 20, 380, 500, 1070, 'SPEELGOED', t, Math.min(nb, 3)); shopFront(ctx, 560, 380, 500, 1070, 'MODE', t, Math.min(Math.max(nb - .3, 1), 3));
    for (let i = 0; i < 3; i++) guy80(ctx, ((lt * 160 + i * 380) % 1300) - 120, 1560, 520, t, i);
    ctx.restore(); vhs(ctx, t);
    if (t > wd(55) - .1) stampBig(ctx, 540, 250, 1.4, clamp((t - wd(55) + .1) / .12), 'EIND JAREN 80', '#d8208f');
    if (fk < 1) line(ctx, W * fk, 0, W * fk, H, 10, '#fff'); }
  const inK = easeOut(clamp(lt / .3));
  drawGuy(ctx, Object.assign({ x: lerp(1250, 860, inK), y: 2000, s: 950, arms: { L: [-.3, -.75, 1], R: [.1, -.43, 'hip'] }, face: { eyes: 'normal', mouth: talk(t, 53, 66) ? 'open' : 'smile', turn: -.3, look: [-1, -.1], browUp: t < wd(54) } }, SANNE));
} });

// ===== 5. split screen: left Tim sweats over half a poem + a cardboard-and-glue surprise; right: beep, done, thumbs up =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  // left
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip();
  ctx.fillStyle = '#4a3a5a'; ctx.fillRect(0, 0, 540, H); const g = ctx.createRadialGradient(270, 900, 50, 270, 900, 600); g.addColorStop(0, 'rgba(255,220,150,.6)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 540, H);
  drawGuy(ctx, { x: 270, y: 1620, s: 720, arms: { L: [-.2, -.5, 1], R: [.2, -.5, 1] }, face: { eyes: 'wide', mouth: 'wavy', look: [0, 1], browAng: -.3 }, wet: 1 });
  rrect(ctx, -20, 1300, 580, 40, 6); fillStroke(ctx, '#a8744a', 7); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(-20, 1340, 580, 600);
  ctx.save(); ctx.translate(150, 1240); ctx.rotate(-.12); rrect(ctx, -90, -70, 180, 130, 6); fillStroke(ctx, '#fffdf2', 5); scribbleLines(ctx, -70, -45, 120, 3, 26, 3, 'rgba(40,40,80,.7)', 4); line(ctx, -70, 30, 40, 22, 4, '#d8202f'); ctx.restore();
  ctx.save(); ctx.translate(390, 1230); ctx.rotate(.08); ctx.beginPath(); ctx.moveTo(-80, 60); ctx.lineTo(-60, -60); ctx.lineTo(70, -70); ctx.lineTo(85, 60); ctx.closePath(); fillStroke(ctx, '#c89c62', 6); line(ctx, -40, -40, 40, 30, 14, 'rgba(240,232,200,.85)'); line(ctx, 50, -50, -20, 40, 14, 'rgba(240,232,200,.85)'); ctx.restore();
  rrect(ctx, 470, 1170, 44, 110, 10); fillStroke(ctx, '#ffffff', 5); rrect(ctx, 480, 1145, 24, 30, 6); fillStroke(ctx, '#ff8a2a', 4);
  for (let i = 0; i < 3; i++) { const f = (t * 1.5 + i / 3) % 1; sweat(ctx, 270 + (i - 1) * 120, 940 + f * 120, 22, 1 - f); }
  const x1 = clamp((t - wd(71) + .05) / .15), x2 = clamp((t - wd(73) + .05) / .15);
  if (x1 > 0) { ctx.save(); ctx.globalAlpha = x1; line(ctx, 320, 1150, 460, 1310, 22, '#d8202f'); line(ctx, 460, 1150, 320, 1310, 22, '#d8202f'); ctx.restore(); }
  if (x2 > 0) { ctx.save(); ctx.globalAlpha = x2; line(ctx, 80, 1160, 220, 1320, 22, '#d8202f'); line(ctx, 220, 1160, 80, 1320, 22, '#d8202f'); ctx.restore(); }
  ctx.restore();
  // right
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip();
  ctx.fillStyle = '#e8f4ff'; ctx.fillRect(540, 0, 540, H); for (let x = 560; x < W; x += 90) line(ctx, x, 0, x, 1300, 4, 'rgba(60,120,200,.12)');
  const beep = t > wd(75) - .05, thumbs = t > wd(76);
  const hands = drawGuy(ctx, { x: 810, y: 1640, s: 720, arms: thumbs ? { L: [-.125, -.375], R: [.24, -.85, 1] } : { L: [-.125, -.375], R: [.2, -.5, 1] }, face: { eyes: beep ? 'happy' : 'normal', mouth: beep ? 'grin' : 'smile', turn: .2 } });
  register(ctx, 830, 1310, .9, t, beep);
  if (thumbs) { ctx.save(); ctx.translate(810 + hands.R[0] * 720, 1640 + hands.R[1] * 720 - 20); const k = backOut(clamp((t - wd(76)) / .25)); thumbIcon(ctx, 110 * k, '#ffd23a'); ctx.restore(); }
  if (beep) { const k = clamp((t - wd(75) + .05) / .15); ctx.save(); ctx.globalAlpha = clamp(1.6 - (t - wd(75)) * 1.2); text(ctx, 'PIEP!', 760, 1000 - k * 30, 80, '#2fb04a', INK, 14); ctx.restore(); }
  ctx.restore();
  line(ctx, 540, 0, 540, H, 14, INK); line(ctx, 540, 0, 540, H, 6, '#fff');
  if (t > wd(71) - .1) label(ctx, 'NIKS KNUTSELEN', 540, 260, 64, clamp((t - wd(71) + .1) / .25), '#fff', '#d8202f');
  if (t > wd(73) - .1) label(ctx, 'GEEN GEDICHT', 540, 400, 64, clamp((t - wd(73) + .1) / .25), '#fff', '#d8202f');
} });

// ===== 6. calendar jumps 5 → 25 DEC; Tim's wallet squeezes empty twice: 57% spends more at Christmas =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  bokehBg(ctx, t);
  const tJ = wd(79) - .1, jk = clamp((t - tJ) / .2);
  ctx.save(); ctx.translate(540, 540); const sc = 1 + .25 * Math.sin(jk * Math.PI); ctx.scale(sc, sc); calPage(ctx, 0, 0, 1.1, jk < .5 ? '5' : '25', 'DEC'); ctx.restore();
  if (t > tJ && t < tJ + .3) { ctx.save(); ctx.globalAlpha = 1 - (t - tJ) / .3; for (let i = 0; i < 5; i++) line(ctx, 280 - i * 30, 420 + i * 60, 160 - i * 30, 420 + i * 60, 10, '#fff'); ctx.restore(); }
  const s1 = hitK(t, wd(82) - .05, .3), s2 = hitK(t, wd(83) - .05, .3), sq = Math.max(Math.sin(s1 * Math.PI), Math.sin(s2 * Math.PI));
  wallet(ctx, 540, 1040, 1.25, sq, t > wd(83) + .2);
  for (const [t0, seed] of [[wd(82) - .05, 1], [wd(83) - .05, 2]]) { const f = t - t0; if (f > 0 && f < 1) { const R = rng(seed); for (let i = 0; i < 7; i++) { const vx = (R() - .5) * 900, vy = -500 - R() * 400; coin(ctx, 540 + vx * f, 980 + vy * f + 1400 * f * f, 34, t * 12 + i); } } }
  if (t > wd(83) + .25) { const f = t - wd(83) - .25; ctx.save(); ctx.translate(560 + Math.sin(f * 14) * 40, 930 - f * 260); for (const sd of [-1, 1]) { ellipse(ctx, sd * 18, 0, 20, 12, sd * .5 + Math.sin(f * 40) * .4); fillStroke(ctx, '#d8d0c0', 4); } ctx.restore(); }
  label(ctx, '57% GEEFT NU', 540, 1580, 64, clamp((lt - .2) / .25), '#fff', '#d8303a'); label(ctx, 'MÉÉR UIT AAN KERST', 540, 1700, 56, clamp((lt - .3) / .25), '#fff', '#d8303a');
} });

// ===== 7. Tim leans back, arms folded: "kerst is een winkelding, ik sla over". Pan to the giant box: VOOR TIM ♥. Sanne looks at him. Tim freezes, cold shadow: "…oei." =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  const tP = wd(95) - .05, tB = wd(98) - .45;
  const [fx, fy, z] = kf(t, [[B[7], [720, 1450, 1.3]], [tP, [720, 1450, 1.34]], [tP + .35, [690, 1150, 1.7]], [tB, [690, 1150, 1.74]], [tB + .2, [720, 1440, 1.6]], [B[8], [720, 1440, 1.65]]]);
  ctx.save(); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy + (960 - 960));
  const read = t > tP + .2;
  livingBg(ctx, t, { label: read ? 1 : 0, tagS: read ? 1.25 : 1 });
  drawGuy(ctx, Object.assign({ x: 975, y: FLR + 10, s: 640, arms: FOLD, face: { eyes: 'half', mouth: 'flat', turn: -.4, look: [-1, .4], browOne: 1 } }, SANNE));
  sofa(ctx, 720, 1880, 1.0);
  const froze = t > tB;
  timOnSofa(ctx, { lean: froze ? 0 : -.1, arms: FOLD, face: froze ? { eyes: 'wide', mouth: talk(t, 98, 98) ? 'o' : 'wavy', turn: .3, look: [.6, -.6], browUp: 1 } : { eyes: 'half', mouth: talk(t, 84, 97) ? 'open' : 'smile', turn: -.2, look: [0, -.2], browOne: 1 } });
  paperPile(ctx, t, .2);
  if (froze) { coldShadow(ctx, 720, 1430, 260, clamp((t - tB) / .25)); sweat(ctx, 820, 1360, 24, 1); }
  ctx.restore();
  grade3(ctx, 'warm');
} });

// ===== 8. SMASH CUT outside: rain, cold white light of the pump; Tim sprints across the street. 24 DEC · 17:58 =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0e1e'); g.addColorStop(1, '#1e2436'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // pump: canopy with neon sign, TL light, shop with door
  rrect(ctx, 520, 700, 600, 90, 6); fillStroke(ctx, '#e8eef8', 8); pumpNeon(ctx, 820, 600, .9, t);
  const tl = ctx.createLinearGradient(0, 790, 0, 1700); tl.addColorStop(0, 'rgba(230,245,255,.55)'); tl.addColorStop(1, 'rgba(230,245,255,0)'); ctx.fillStyle = tl; ctx.beginPath(); ctx.moveTo(540, 790); ctx.lineTo(1100, 790); ctx.lineTo(1200, 1700); ctx.lineTo(420, 1700); ctx.closePath(); ctx.fill();
  line(ctx, 600, 790, 600, 1500, 18, '#c8ccd8'); rrect(ctx, 700, 1220, 120, 280, 10); fillStroke(ctx, '#d8dce8', 7); rrect(ctx, 720, 1250, 80, 70, 6); fillStroke(ctx, '#2a2f40', 5);
  rrect(ctx, 880, 1000, 220, 500, 6); fillStroke(ctx, '#bfe2ff', 7);
  ctx.fillStyle = '#20242e'; ctx.fillRect(0, 1500, W, 500); line(ctx, 0, 1500, W, 1500, 6, '#3a3f4e'); for (let x = 0; x < W; x += 200) line(ctx, x + 40, 1720, x + 140, 1720, 12, 'rgba(255,255,255,.5)');
  ctx.fillStyle = 'rgba(200,230,255,.12)'; ctx.fillRect(400, 1500, 700, 120); // wet reflection
  const k = clamp(lt / (B[9] - B[8])), x = lerp(-80, 820, k), ph = t * 22;
  drawGuy(ctx, { x, y: 1640, s: 640, lean: .28, wet: 1, arms: { L: [-.1 - .18 * Math.sin(ph), -.45, 1], R: [.1 + .18 * Math.sin(ph), -.45, 1] }, legs: { L: [-.05 + .2 * Math.sin(ph), -Math.max(0, Math.cos(ph)) * .14], R: [.05 - .2 * Math.sin(ph), -Math.max(0, -Math.cos(ph)) * .14] }, face: { eyes: 'wide', mouth: 'o', turn: .5, look: [1, 0], browUp: 1 } });
  for (let i = 0; i < 3; i++) { const f = (t * 4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - f; ellipse(ctx, x - 60 - f * 120, 1645, 30 + f * 40, 8); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(200,230,255,.8)'; ctx.stroke(); ctx.restore(); }
  rain(ctx, t, 1, 120);
  if (lt > (B[9] - B[8]) - .25) { ctx.save(); ctx.globalAlpha = .95; text(ctx, 'TING!', 990, 950, 70, '#fff', INK, 12); ctx.restore(); }
  label(ctx, '24 DEC · 17:58', 540, 260, 70, clamp(lt / .15), '#fff', '#2f63c9');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(200,215,240)'; ctx.fillRect(0, 0, W, H); ctx.restore();
} });

// ===== 9. back home, same frame as the hook: soaked Tim hands Sanne a wad of the old paper with far too much tape → ice scraper, €3,99 sticker (held 1 s) → "…Praktisch." → back to the opening frame =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  const tGive = wd(105), tOpen = we(106) + .05, tZ = tOpen + .15, tOut = wd(107) + .55;
  const zIn = ease(clamp((t - tZ) / .3)) * (1 - ease(clamp((t - tOut) / .45)));
  const sx = 380, hx0 = sx + .2 * 760, hy0 = 1720 - .82 * 760;
  ctx.save(); ctx.translate(lerp(540, 540, zIn), lerp(960, 960, zIn)); ctx.scale(1 + zIn, 1 + zIn); ctx.translate(-lerp(540, hx0 - 30, zIn), -lerp(960, hy0 - 10, zIn));
  livingBg(ctx, t, { label: 1 });
  const opened = t > tOpen;
  const sHands = drawGuy(ctx, Object.assign({ x: sx, y: 1720, s: 760, arms: opened ? { L: [-.125, -.375], R: [.2, -.82, 1] } : { L: [-.05, -.5, 1], R: [.12, -.55, 1] }, face: { eyes: 'normal', mouth: talk(t, 107, 107) ? 'open' : 'flat', turn: .3, look: opened ? (t > wd(107) - .15 ? [.4, 0] : [.5, -.6]) : [1, 0], browOne: opened ? 1 : 0 } }, SANNE));
  const tHands = drawGuy(ctx, { x: 820, y: 1760, s: 800, wet: 1, arms: t < tGive + .9 ? { L: [lerp(-.15, -.33, clamp((t - tGive) / .4)), -.55, 1], R: [.1, -.43, 'hip'] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'happy', mouth: talk(t, 99, 106) ? 'open' : 'grin', turn: -.4, look: [-1, 0] } });
  for (let i = 0; i < 4; i++) { const f = (t * 1.3 + i / 4) % 1; ellipse(ctx, 740 + i * 50, 1240 + f * 500, 8, 12); ctx.save(); ctx.globalAlpha = 1 - f; ctx.fillStyle = '#8fd8ff'; ctx.fill(); ctx.restore(); }
  // the wad travels from Tim's hand to Sanne's hands, then bursts open into the scraper
  if (!opened) { const pass = clamp((t - tGive - .5) / .45); const wx = lerp(820 + tHands.L[0] * 800, sx + (sHands.R[0] + sHands.L[0]) / 2 * 760, ease(pass)), wy = lerp(1760 + tHands.L[1] * 800, 1720 + sHands.R[1] * 760, ease(pass)) - Math.sin(pass * Math.PI) * 60; paperWad(ctx, wx, wy - 10, 1, t * .5); }
  else { const ok = clamp((t - tOpen) / .25); if (ok < 1) for (let i = 0; i < 8; i++) crumple(ctx, hx0 + Math.cos(i) * 200 * ok, hy0 + Math.sin(i * 1.7) * 150 * ok + ok * ok * 200, 40, 0, 300 + i, i); iceScraper(ctx, sx + sHands.R[0] * 760, 1720 + sHands.R[1] * 760 - 10, 1.15, -.15); }
  sofa(ctx, 720, 1880, 1.0);
  paperPile(ctx, t, .2);
  ctx.restore();
  grade3(ctx, 'warm');
} });
