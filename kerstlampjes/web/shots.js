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
// ---------- props for the kerstlampjes reel (no brands; Tim only cuts with the plug visibly out; nameless researchers) ----------
const BULBC = ['#ffd84a', '#ff5a5a', '#7cc8f5', '#8be07a', '#ff9a3a'];
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
const _tg = {};
// a big tangle of wire. o: rope (beige, no bulbs), dark (bulbs off), blink (index of the one sad blinking bulb), lit 0..1, seed, sq (squash)
function tangle(ctx, x, y, r, t, o = {}) {
  const seed = o.seed || 3, key = seed + (o.rope ? 'r' : 'l');
  if (!_tg[key]) { const R = rng(seed), loops = [];
    for (let j = 0; j < (o.rope ? 6 : 8); j++) { const a = R() * TAU, b = R() * TAU, c = R() * TAU, k1 = 1 + Math.floor(R() * 3), k2 = 1 + Math.floor(R() * 3), cx = (R() - .5) * .35, cy = (R() - .5) * .3, pts = [];
      for (let i = 0; i <= 90; i++) { const u = i / 90 * TAU; pts.push([cx + (.55 + .25 * Math.sin(3 * u + a)) * Math.cos(k1 * u + b), cy + (.5 + .25 * Math.cos(2 * u + c)) * Math.sin(k2 * u + a) * .85]); }
      loops.push(pts); }
    _tg[key] = loops; }
  ctx.save(); ctx.translate(x, y); ctx.scale(r, r * (o.sq || 1)); ctx.rotate(o.rot || 0);
  const wire = o.rope ? '#d8b878' : '#1f4a2a', lw = o.rope ? .05 : .03;
  _tg[key].forEach(pts => { ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = lw + .022; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = lw; ctx.strokeStyle = wire; ctx.stroke(); });
  if (!o.rope) { let n = 0;
    _tg[key].forEach((pts, j) => { for (let i = 4 + j; i < pts.length; i += 11) { const [px, py] = pts[i], col = BULBC[n % 5];
      let on = o.dark ? 0 : (o.lit == null ? .85 + .15 * Math.sin(t * 6 + n) : o.lit);
      if (o.blink === n) on = (Math.sin(t * 9) > .2 && Math.sin(t * 2.3) > -.3) ? .9 : 0;
      if (on > 0) { ctx.save(); ctx.globalAlpha = on * .45; circle(ctx, px, py, .075); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.translate(px, py); ctx.rotate(i * .7); ellipse(ctx, 0, 0, .028, .04); ctx.fillStyle = on > 0 ? col : '#6a6a6a'; ctx.fill(); ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); n++; } }); }
  ctx.restore();
}
// a plug with two pins, lying loose. x,y = cord end
function plug(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, 0, -30, 70, 60, 14); fillStroke(ctx, '#f2f2f2', 6); line(ctx, 70, -14, 104, -14, 9, '#c8ccd2'); line(ctx, 70, 14, 104, 14, 9, '#c8ccd2'); ctx.restore(); }
function socket(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -60, -60, 120, 120, 18); fillStroke(ctx, '#f4f4f4', 6); circle(ctx, 0, 0, 40); fillStroke(ctx, '#e4e4e8', 5); circle(ctx, -15, 0, 7); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 15, 0, 7); ctx.fill(); ctx.restore(); }
function wireTo(ctx, pts, col = '#1f4a2a', lw = 9) { ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = lw + 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.stroke(); }
// a straight piece of light string from (x1,y1) to (x2,y2), sagging; n bulbs; dark = off
function cordPiece(ctx, x1, y1, x2, y2, n, dark, sag = 14, off = 0) {
  const P = u => [lerp(x1, x2, u), lerp(y1, y2, u) + sag * 4 * u * (1 - u)]; const pts = []; for (let i = 0; i <= 16; i++) pts.push(P(i / 16)); wireTo(ctx, pts, '#3a3f48', 6);
  for (let i = 0; i < n; i++) { const [px, py] = P((i + .5) / n), col = BULBC[(i + off) % 5]; if (!dark) { ctx.save(); ctx.globalAlpha = .4; circle(ctx, px, py + 14, 24); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
    ellipse(ctx, px, py + 14, 10, 14); fillStroke(ctx, dark ? '#b8bcc4' : col, 4); }
}
// cardboard box with KERST on it; lid 0..1 opens (hinged at the back)
function kerstBox(ctx, x, y, s, lid, shakeA = 0, label = 'KERST') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(shakeA); ctx.scale(s, s);
  if (lid > .05) { const lh = lid * 170; ctx.beginPath(); ctx.moveTo(-190, -226); ctx.lineTo(-175, -226 - lh); ctx.lineTo(175, -226 - lh); ctx.lineTo(190, -226); ctx.closePath(); fillStroke(ctx, '#a8743e', 8); }
  rrect(ctx, -190, -230, 380, 230, 8); fillStroke(ctx, '#c8945a', 8); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(60, -226, 126, 222);
  line(ctx, -190, -150, 190, -150, 4, 'rgba(90,60,30,.5)');
  if (label) { ctx.save(); ctx.rotate(-.04); text(ctx, label, -10, -90, 78, '#c8202f', INK, 0); ctx.restore(); }
  if (lid <= .05) { rrect(ctx, -200, -252, 400, 30, 6); fillStroke(ctx, '#d8a46a', 8); }
  ctx.restore();
}
// bare attic: slanted roof beams, planks, a swinging bare bulb with a hard light cone
function attic(ctx, t, swing = 1) {
  ctx.fillStyle = '#e8c27a'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = '#a8743e'; ctx.beginPath(); ctx.moveTo(-300, -300); ctx.lineTo(-300, 900); ctx.lineTo(260, -300); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(W + 300, -300); ctx.lineTo(W + 300, 900); ctx.lineTo(820, -300); ctx.closePath(); ctx.fill();
  for (const [a, b, c, d] of [[-300, 900, 260, -300], [W + 300, 900, 820, -300]]) line(ctx, a, b, c, d, 30, '#7a4e26');
  for (let i = 0; i < 5; i++) line(ctx, -300, 300 + i * 90, 900, 300 + i * 90 - 20, 0, 'rgba(0,0,0,0)');
  ctx.fillStyle = '#9a6a3a'; ctx.fillRect(-300, 1480, W + 600, 900); for (let x = -300; x < W + 300; x += 150) line(ctx, x, 1480, x - 60, 2200, 4, 'rgba(60,30,10,.35)'); line(ctx, -300, 1480, W + 300, 1480, 7);
  // bulb on a cord, pivot at the top
  const a = Math.sin(t * 3.2) * .22 * swing, bx = 540 + Math.sin(a) * 430, by = Math.cos(a) * 430 - 20;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(bx, by, 30, bx, by + 400, 1200); g.addColorStop(0, 'rgba(255,250,200,.9)'); g.addColorStop(.5, 'rgba(255,230,150,.25)'); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  line(ctx, 540, -20, bx, by - 40, 6); rrect(ctx, bx - 22, by - 50, 44, 34, 6); fillStroke(ctx, '#9aa4b2', 5); circle(ctx, bx, by + 10, 40); fillStroke(ctx, '#fffbe0', 6);
  // vignette for contrast
  const v = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(40,20,0,.55)'); ctx.fillStyle = v; ctx.fillRect(-300, -300, W + 600, H + 600);
}
// warm living room with a bare tree
function lampRoom(ctx, t) { room2(ctx, t); }
// sepia lab: tiles, a bench
function lab(ctx, t, cy = 1100) {
  ctx.fillStyle = '#e8e2d4'; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let x = -300; x < W + 300; x += 90) line(ctx, x, -300, x, 1100, 3, 'rgba(0,0,0,.1)'); for (let y = 0; y < 1100; y += 90) line(ctx, -300, y, W + 300, y, 3, 'rgba(0,0,0,.1)');
  rrect(ctx, 60, 150, 300, 200, 10); fillStroke(ctx, '#f6f2e6', 6); text(ctx, '2007', 210, 250, 90, INK, INK, 0);
  if (cy !== false) labCounter(ctx, cy);
}
function labCounter(ctx, cy) { rrect(ctx, -300, cy, W + 600, 70, 6); fillStroke(ctx, '#8a8f98', 8); ctx.fillStyle = '#b8bcc4'; ctx.fillRect(-300, cy + 70, W + 600, 900); line(ctx, -300, cy + 70, W + 300, cy + 70, 6);
}
// box on a motor, spinning like a dryer. ang = rotation, x,y = axle centre
function spinBox(ctx, x, y, s, ang, lid = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -40, 60, 80, 220, 8); fillStroke(ctx, '#6a707a', 7); rrect(ctx, -170, 260, 340, 70, 12); fillStroke(ctx, '#4a505a', 8); rrect(ctx, 60, 200, 110, 80, 10); fillStroke(ctx, '#3a3f48', 7); circle(ctx, 115, 240, 14); ctx.fillStyle = '#ffd84a'; ctx.fill();
  ctx.save(); ctx.rotate(ang); rrect(ctx, -150, -150, 300, 300, 12); fillStroke(ctx, '#d8b080', 8); line(ctx, -150, -70, 150, -70, 4, 'rgba(90,60,30,.4)'); text(ctx, 'TOUW', 0, 40, 64, '#7a4a2a', INK, 0); ctx.restore();
  circle(ctx, 0, 0, 22); fillStroke(ctx, '#9aa4b2', 6);
  if (lid > 0) { ctx.save(); ctx.translate(-150, -150); ctx.rotate(-lid * 1.9); rrect(ctx, 0, -28, 300, 30, 6); fillStroke(ctx, '#e0c090', 7); ctx.restore(); }
  ctx.restore();
}
function counterBox(ctx, x, y, s, n) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -230, -90, 460, 180, 20); fillStroke(ctx, '#2a2e38', 8); rrect(ctx, -200, -62, 400, 124, 10); fillStroke(ctx, '#0b0e14', 4);
  text(ctx, Math.floor(n).toLocaleString('nl-NL'), 0, 6, 100, '#9ff07a', INK, 0); text(ctx, 'RONDJES', 0, 120, 40, INK, INK, 0); ctx.restore(); }
function stopwatch(ctx, x, y, s, sec) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -26, -200, 52, 40, 8); fillStroke(ctx, '#9aa4b2', 6); circle(ctx, 0, 0, 170); fillStroke(ctx, '#f6f6f6', 10);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.sin(a) * 140, -Math.cos(a) * 140, Math.sin(a) * 158, -Math.cos(a) * 158, 6); }
  const a = sec / 60 * TAU * 6; ctx.fillStyle = 'rgba(216,48,58,.2)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 130, -Math.PI / 2, -Math.PI / 2 + Math.min(a, TAU)); ctx.closePath(); ctx.fill();
  line(ctx, 0, 0, Math.sin(a) * 128, -Math.cos(a) * 128, 9, '#d8303a'); circle(ctx, 0, 0, 14); ctx.fillStyle = INK; ctx.fill();
  text(ctx, Math.min(10, Math.floor(sec)) + ' s', 0, 70, 54, INK, INK, 0); ctx.restore(); }
const RES1 = { noZip: true, glasses: true, cols: { jacket: '#f6f6f2', jacketDk: '#d8d8d2', hair: '#6a4a2a', hairDk: '#4a3018' } };
const RES2 = { noZip: true, cols: { jacket: '#f6f6f2', jacketDk: '#d8d8d2', hair: '#3a3a40', hairDk: '#1a1a20' } };
function checkMark(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)) * s; ctx.scale(sc, sc); circle(ctx, 0, 0, 110); fillStroke(ctx, '#3aa84a', 10);
  ctx.beginPath(); ctx.moveTo(-55, 0); ctx.lineTo(-15, 45); ctx.lineTo(60, -45); ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); }
function tapeMeasure(ctx, x, y, len, s = 1) { // case at x, tape running to the right for len px
  ctx.save(); rrect(ctx, x, y - 22, len, 44, 4); fillStroke(ctx, '#ffd23a', 6);
  for (let i = 0; i * 40 < len; i++) line(ctx, x + len - i * 40, y - 22, x + len - i * 40, y - (i % 5 ? 8 : 0), 4);
  for (let m = 1; m * 300 < len; m++) text(ctx, m + ' m', x + len - m * 300 + 40, y + 6, 26, INK, INK, 0);
  ctx.translate(x + len, y); ctx.scale(s, s); circle(ctx, 0, 0, 95); fillStroke(ctx, '#e8402f', 9); circle(ctx, 0, 0, 40); fillStroke(ctx, '#c8ccd2', 6); ctx.restore(); }

// ---------- shots ----------
const B = [0, wd(12) - .1, wd(25) - .1, wd(34) - .1, wd(36) - .1, wd(58) - .1, wd(65) - .1, wd(72) - .1, wd(82) - .1, VO_DUR + .5];
const TIMH = (x, y, s, h, k) => [x + h[k][0] * s, y + h[k][1] * s];

// ===== 0. HOOK: attic, Tim lifts the lid, a huge tangle springs out like a jack-in-the-box, Tim falls back =====
SHOTS.push({ start: B[0], end: B[1], tr: 'whip', draw(ctx, lt, t) {
  const tPop = .15, pk = t - tPop, spr = pk > 0 ? 1 - Math.exp(-pk * 5.5) * Math.cos(pk * 16) : 0, tKn = wd(6) - .05, zk = ease(clamp((t - tKn) / .35)), bk = ease(clamp(pk / .25));
  const [shx, shy] = pk > 0 && pk < .5 ? [Math.sin(pk * 90) * 14 * (1 - pk * 2), Math.cos(pk * 70) * 10 * (1 - pk * 2)] : [0, 0];
  ctx.save(); const punch = hitK(t, tPop + .05, .35) * .1, z = 1.0 + lt * .02 + zk * .06 + punch; ctx.translate(540 + shx, 900 + shy); ctx.scale(z, z); ctx.translate(-540, -900 + zk * -40);
  attic(ctx, t);
  if (bk > 0) { ctx.save(); ctx.globalAlpha = bk; burstBg(ctx, t, '#ffcf3a', '#ff8a2a', 640, 760, 0); ctx.restore(); }
  if (bk > 0) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .3, f = clamp(pk / .6); if (f < 1) sparkle(ctx, 640 + Math.cos(a) * (200 + f * 520), 760 + Math.sin(a) * (200 + f * 520), 26 * (1 - f) + 6, 1 - f); }
  // Tim on the left: lifts the lid, then falls backwards
  const fall = ease(clamp(pk / .4)), timX = 330;
  ctx.save(); ctx.translate(timX - 60, 1530 + fall * 60); ctx.rotate(-fall * .18); ctx.translate(-(timX - 60), -1530);
  const arms = pk < 0 ? { L: [-.125, -.375], R: [.33, -.7] } : { L: [-.3, -.92, 1], R: [.3, -.95, 1] };
  drawGuy(ctx, { x: timX, y: 1530, s: 640, arms, face: pk < 0 ? { eyes: 'normal', mouth: 'smile', turn: .4, look: [1, 0] } : { eyes: 'wide', mouth: 'o', turn: .3, look: [1, -1], browUp: 1 } });
  ctx.restore();
  const sh = pk < 0 ? Math.sin(t * 70) * .04 : 0;
  kerstBox(ctx, 700, 1530, 1.1, pk < 0 ? .3 : Math.min(1, .3 + pk * 5), sh);
  if (pk > 0) { const top = 1270 - spr * 560; ctx.save(); ctx.beginPath(); for (let i = 0; i <= 60; i++) { const yy = lerp(1300, top + 140, i / 60); ctx.lineTo(700 + Math.sin(i * 1.1) * 60, yy); } ctx.lineWidth = 12; ctx.strokeStyle = '#9aa4b2'; ctx.stroke(); ctx.restore();
    const wob = Math.exp(-pk * 3) * Math.sin(pk * 20) * .08, gr = 300 * (.4 + .6 * clamp(pk / .25));
    // the ONE end of the string: from inside the tangle, over the front edge of the box, down to a loose plug on the floor
    { const ex = 920, pts = []; for (let j = 0; j <= 20; j++) { const u = j / 20; pts.push(u < .5 ? [lerp(700, 905, u * 2) + Math.sin(u * 9 + t * 3) * 10, lerp(top, 1270, u * 2)] : [ex + (u - .5) * 30, lerp(1270, 1545, (u - .5) * 2)]); }
      wireTo(ctx, pts, '#1f4a2a', 7); [.3, .6, .85].forEach((u, i) => { const [bx, by] = pts[Math.round(u * 20)]; ellipse(ctx, bx + 12, by, 10, 14); fillStroke(ctx, BULBC[i + 1], 4); }); plug(ctx, ex + 15, 1545, .7, 0); }
    tangle(ctx, 700, top, gr, t, { sq: 1 + wob, rot: wob }); }
  ctx.restore();
  slam(ctx, 'WAAROM ALTIJD IN DE KNOOP?', 540, 250, 66, t, -.11, '#d8303a', -.04);
  if (t > wd(9) - .1) { questionMark(ctx, 170, 560, .8, clamp((t - wd(9) + .1) / .2), t); questionMark(ctx, 930, 520, .7, clamp((t - wd(9)) / .2), t); }
  flash(ctx, hitK(t, tPop, .2) * .7 + hitK(t, tKn, .15) * .35);
} });
function burstBg2(ctx, cx, cy, k) { ctx.save(); ctx.globalAlpha = k * .55; ctx.translate(cx, cy); ctx.fillStyle = '#fff6b0'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2000, i * TAU / 18, (i + .5) * TAU / 18); ctx.closePath(); ctx.fill(); } ctx.restore(); }

// ===== 1. SETTING: living room, bare tree, Tim with big scissors over the tangle, plug loose on the floor; Sanne steps in =====
function settingRoom(ctx, t, o = {}) {
  room2(ctx, t); socket(ctx, 120, 1300, .8);
  tree(ctx, 860, 1500, 1.25, {});
  tangle(ctx, 480, 1430, 170, t, { seed: 3, sq: .6, blink: o.blink });
  wireTo(ctx, [[600, 1470], [700, 1560], [760, 1600]]); plug(ctx, 760, 1600, .9, .2);
}
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  const tS = wd(17) - .25, sk = ease(clamp((t - tS) / .3));
  ctx.save(); cam(ctx, lt, 1.08, 1.0, 1.5, 540, 1100);
  settingRoom(ctx, t);
  const snip = t < tS ? .2 + Math.max(0, Math.sin(t * 14)) * .5 : .55;
  const h = drawGuy(ctx, { x: 300, y: 1560, s: 760, arms: { L: [-.125, -.375], R: [.3, -.45] }, face: t < tS ? { eyes: 'happy', mouth: talk(t, 12, 16) ? 'open' : 'grin', turn: .3, look: [1, 1] } : { eyes: 'wide', mouth: 'o', turn: .3, look: [1, 0], browUp: 1 } });
  const [hx, hy] = TIMH(300, 1560, 760, h, 'R'); scissors(ctx, hx + 10, hy + 10, 240, 1.15, snip);
  if (sk > 0) { const sx = lerp(1250, 640, sk); drawGuy(ctx, Object.assign({ x: sx, y: 1560, s: 740, arms: { L: [-.3, -.58], R: [.125, -.375] }, face: { eyes: 'normal', mouth: talk(t, 17, 24) ? 'open' : 'frown', turn: -.4, look: [-1, 0], browAng: .3 } }, SANNE)); }
  ctx.restore(); grade3(ctx, 'warm');
} });

// ===== 2. ESCALATIE: Tim holds the tangle up in despair, one bulb blinks sadly =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const tW = wd(32) - .1, zk = ease(clamp((t - tW) / .3)), tC = wd(28) - .15, ck = clamp((t - tC) / .25) * (1 - clamp((t - tW) / .15)), rk = ease(clamp((t - (wd(31) - .1)) / .3));
  ctx.save(); cam(ctx, lt, 1.0, 1.05, 2, 540, 1000); ctx.translate(540, 900); ctx.scale(1 + zk * .12, 1 + zk * .12); ctx.translate(-540, -900);
  room2(ctx, t); tree(ctx, 920, 1500, 1.05, {});
  const sag = Math.sin(t * 3) * 6;
  // limp strands hanging down from the tangle
  drawGuy(ctx, { x: 400, y: 1760, s: 860, arms: { L: [-.125, -.375], R: [.36, -.76] }, face: { eyes: t > tW ? 'wide' : 'normal', mouth: talk(t, 25, 33) ? 'open' : 'wavy', turn: .25, look: [1, -1], browAng: -.4 } });
  socket(ctx, 1000, 1420, .8);
  { const pts = []; for (let j = 0; j <= 18; j++) { const u = j / 18; pts.push([lerp(760, 916, u) + Math.sin(j * .6 + t * 2) * 12 * Math.sin(u * Math.PI), lerp(1040 + sag, 1420, u) + Math.sin(u * Math.PI) * 120]); } wireTo(ctx, pts, '#1f4a2a', 7);
    [7, 12].forEach((j, i) => { const [bx, by] = pts[j]; ellipse(ctx, bx, by + 14, 10, 14); fillStroke(ctx, '#6a6a6a', 4); });
    plug(ctx, 916, 1420, .8, 0); }
  tangle(ctx, 740, 1010 + sag, 200, t, { seed: 3, blink: 5, dark: true });
  ctx.restore(); grade3(ctx, 'warm');
  // thought: last year it was neatly rolled up
  thoughtCloud(ctx, 370, 440, 560, 440, ck, c => { c.save(); c.translate(0, -30); c.rotate(rk * TAU * .5 - TAU * .5);
    for (let r = 0; r < 4; r++) { ellipse(c, 0, 0, 120 - r * 22, 120 - r * 22); c.lineWidth = 13; c.strokeStyle = INK; c.stroke(); c.lineWidth = 7; c.strokeStyle = '#2f8048'; c.stroke(); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, rr = 120 - (i % 4) * 22; ellipse(c, Math.cos(a) * rr, Math.sin(a) * rr, 9, 12); fillStroke(c, BULBC[i % 5], 3); } c.restore();
    text(c, 'VORIG JAAR', 0, 160, 50, INK, INK, 0); });
  if (ck > 0) { for (const [bx, by, br] of [[380, 720, 24], [410, 790, 15]]) { ctx.save(); ctx.globalAlpha = Math.min(1, ck * 2); circle(ctx, bx, by, br); fillStroke(ctx, '#fff', 5); ctx.restore(); } }
  if (t > tW) { questionMark(ctx, 160, 600, .9, clamp((t - tW) / .2), t); questionMark(ctx, 930, 560, .8, clamp((t - tW - .1) / .2), t); }
} });

// ===== 3. MYSTERIE: Sanne taps her chin. "Goeie vraag." =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.12, .9, 540, 900);
  room2(ctx, t); tree(ctx, 200, 1500, 1.1, {});
  const tap = Math.abs(Math.sin(lt * 9)) * .025;
  drawGuy(ctx, Object.assign({ x: 560, y: 1720, s: 940, arms: { L: [-.125, -.375], R: [.07, -.655 + tap] }, face: { eyes: 'normal', mouth: talk(t, 34, 35) ? 'open' : 'flat', turn: .3, look: [1, -1], browAng: .15 } }, SANNE));
  ctx.restore(); grade3(ctx, 'warm');
  questionMark(ctx, 220, 520, 1, clamp(lt / .2), t); questionMark(ctx, 880, 470, .85, clamp((lt - .1) / .2), t);
} });

// ===== 4. UITLEG (sepia): lab 2007, rope in a box on a motor, spins like a dryer, counter → 3.415, stopwatch → 10, lid open: knot =====
function drumBox(ctx, x, y, s, ang, t, o = {}) { // box with a round window on a motor rig; rope tumbles inside
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // rig: two uprights, axle, motor with blinking lamp and cable
  rrect(ctx, -250, -40, 40, 330, 10); fillStroke(ctx, '#8a8f98', 7); rrect(ctx, 210, -40, 40, 330, 10); fillStroke(ctx, '#8a8f98', 7);
  rrect(ctx, -290, 270, 580, 60, 14); fillStroke(ctx, '#5a606a', 8); line(ctx, -230, 0, 230, 0, 18, '#c8ccd2'); line(ctx, -230, 0, 230, 0, 5, INK);
  rrect(ctx, 250, -60, 140, 120, 16); fillStroke(ctx, '#3a3f48', 8); circle(ctx, 320, -80, 16); ctx.fillStyle = (o.on && Math.sin(t * 14) > 0) ? '#ff5a4a' : '#6a3030'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); ctx.translate(320, 0); ctx.rotate(ang * 3); for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); line(ctx, 0, 0, 0, 40, 8, '#c8ccd2'); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(390, 20); ctx.bezierCurveTo(470, 60, 430, 260, 520, 300); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  // the box
  ctx.save(); ctx.rotate(ang);
  if (o.lid != null && o.lid > .05) { const lh = o.lid * 150; ctx.beginPath(); ctx.moveTo(-168, -166); ctx.lineTo(-155, -166 - lh); ctx.lineTo(155, -166 - lh); ctx.lineTo(168, -166); ctx.closePath(); fillStroke(ctx, '#b8905e', 7); }
  rrect(ctx, -170, -170, 340, 340, 16); fillStroke(ctx, '#d8b080', 8); ctx.fillStyle = 'rgba(0,0,0,.1)'; ctx.fillRect(60, -166, 106, 332);
  circle(ctx, 0, 0, 112); fillStroke(ctx, '#3a3530', 10); ctx.save(); circle(ctx, 0, 0, 102); ctx.clip(); ctx.fillStyle = '#f4ead4'; ctx.fillRect(-110, -110, 220, 220);
  if (o.rope) { ctx.rotate(-ang * 1.4); tangle(ctx, 0, 30, 70 + (o.knot || 0) * 10, t, { rope: true, seed: 5 }); }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-35, -45, 50, 22, -.6, 0, TAU); ctx.fill(); ctx.restore();
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; circle(ctx, Math.cos(a) * 125, Math.sin(a) * 125, 7); ctx.fillStyle = '#9aa4b2'; ctx.fill(); }
  ctx.restore(); circle(ctx, 0, 0, 24); fillStroke(ctx, '#9aa4b2', 6);
  ctx.restore(); }
function spinArcs(ctx, x, y, r, a, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a0 = a + i * TAU / 3; ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + 1.1); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(90,60,30,.6)'; ctx.stroke(); } ctx.restore(); }
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  const tDrop = wd(42) - .2, tLid = wd(44) - .05, tSpin = wd(46) - .2, tSW = wd(54) - .1, tOpen = wd(57) - .1;
  // speed: spins up (.6 s), runs, then brakes over the last .5 s; the box stops upright (multiple of 90°) so the lid is on top again
  const V = 12, tDec = tOpen - .5;
  const raw = tt => { if (tt < tSpin) return 0; const d = Math.min(tt, tDec) - tSpin; let a = d < .6 ? V * d * d / 1.2 : V * .3 + V * (d - .6);
    if (tt > tDec) { const e = Math.min(tt, tOpen) - tDec; a += V * e - V * e * e / (2 * .5); } return a; };
  const full = raw(tOpen), target = Math.ceil(full / (Math.PI / 2)) * (Math.PI / 2);
  const ang = raw(t) * target / full, spinning = t > tSpin && t < tOpen, open = ease(clamp((t - tOpen) / .25)), zk = ease(clamp((t - tSW) / .4));
  const lid = t < tLid ? .55 : t < tOpen ? .55 * (1 - ease(clamp((t - tLid) / .2))) : open * .55;
  const CY = 1200, BX = 520, BY = 900, BS = .9, boxTop = BY - 170 * BS;
  ctx.save(); cam(ctx, lt, 1.0, 1.04, 6, 540, 900); ctx.translate(540, 820); ctx.scale(1 + zk * .2, 1 + zk * .2); ctx.translate(-540, -820);
  lab(ctx, t, false);
  // researchers stand BEHIND the bench; the right one holds the rope above the open box and lets go
  const dropK = clamp((t - tDrop) / .45), hold = [-.25, -.9];
  drawGuy(ctx, Object.assign({ x: 860, y: 1500, s: 1000, arms: dropK < 1 ? { L: hold, R: [.125, -.375] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'normal', mouth: 'smile', turn: -.4, look: [-1, .5] } }, RES1));
  drawGuy(ctx, Object.assign({ x: 140, y: 1500, s: 820, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: t > tOpen ? 'wide' : 'normal', mouth: t > tOpen ? 'o' : 'flat', turn: .4, look: [1, -.3] } }, RES2));
  labCounter(ctx, CY);
  drumBox(ctx, BX, BY, BS, ang, t, { lid, rope: t > tDrop + .35, on: spinning, knot: clamp((t - tSpin) / 2) });
  if (dropK < 1) { const hx = 860 + hold[0] * 1000, hy = 1500 + hold[1] * 1000, fy = hy + 10 + easeIn(clamp((dropK - .15) / .85)) * 330;
    const pts = []; for (let j = 0; j <= 14; j++) pts.push([hx + Math.sin(j * 1.3 + t * 6) * 10, fy + j * 22]);
    ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2100, boxTop + 520); ctx.clip(); wireTo(ctx, pts, '#d8b878', 10); ctx.restore(); if (dropK < .15) { circle(ctx, hx, hy, 29); fillStroke(ctx, '#ffffff', 8); } }
  spinArcs(ctx, BX, BY, 270, ang, spinning ? clamp((t - tSpin) / .4) * clamp((tOpen - t) / .3) : 0);
  if (open > 0) { const pk = t - tOpen, spr = 1 - Math.exp(-pk * 6) * Math.cos(pk * 15); tangle(ctx, BX, boxTop - 60 - spr * 150, 190, t, { rope: true, seed: 5 }); }
  ctx.restore();
  if (t > wd(45) - .2) { const ck = clamp((t - wd(45) + .2) / .2); const n = 3415 * ease(clamp((t - wd(46)) / (tSW - wd(46) - .2))); ctx.save(); ctx.globalAlpha = Math.min(ck, zk > .5 ? 1 - (zk - .5) * 2 : 1); counterBox(ctx, 540, 1180, 1, n); ctx.restore(); }
  if (t > tSW) { const k = clamp((t - tSW) / .2), fo = 1 - clamp((t - tOpen) / .2); if (fo > 0) { ctx.save(); ctx.globalAlpha = fo; ctx.translate(870, 1170); ctx.scale(backOut(k), backOut(k)); stopwatch(ctx, 0, 0, .8, 10 * clamp((t - tSW) / (tOpen - tSW))); ctx.restore(); } }
  if (t > tOpen) stampBig(ctx, 540, 1180, 1.2, clamp((t - tOpen) / .12), 'KNOOP!', '#d8303a');
  grade3(ctx, 'sepia'); flash(ctx, hitK(t, tOpen, .15) * .4);
} });

// ===== 5. a 40 cm string next to a ruler comes out smooth: green check =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  const tOut = wd(58) + .1, ok = wd(62) - .1, sl = ease(clamp((t - tOut) / .5)), gk = clamp((t - (wd(58) - .05)) / .25);
  ctx.save(); cam(ctx, lt, 1.05, 1.0, 1.5, 540, 900);
  lab(ctx, t);
  // ruler 0..50 cm: 12 px per cm, starting at x0
  const x0 = 120, cm = 16.5, ry = 760;
  rrect(ctx, x0 - 20, ry - 50, 50 * cm + 40, 100, 8); fillStroke(ctx, '#ffe066', 6);
  for (let c = 0; c <= 50; c++) line(ctx, x0 + c * cm, ry - 50, x0 + c * cm, ry - 50 + (c % 10 === 0 ? 40 : c % 5 === 0 ? 28 : 16), c % 10 === 0 ? 4 : 2.5);
  for (let c = 0; c <= 50; c += 10) text(ctx, String(c), x0 + c * cm, ry + 16, 36, INK, INK, 0);
  // the 46 cm limit
  ctx.restore(); grade3(ctx, 'sepia');
  if (gk > 0) { ctx.save(); cam(ctx, lt, 1.05, 1.0, 1.5, 540, 900); ctx.globalAlpha = gk; line(ctx, x0 + 46 * cm, ry - 150, x0 + 46 * cm, ry + 360, 10, '#e8202f'); ctx.globalAlpha = 1; label(ctx, 'GRENS 46 CM', x0 + 46 * cm - 60, ry - 200, 50, gk, '#fff', '#e8202f'); ctx.restore(); }
  checkMark(ctx, 420, 1050, 1.2, clamp((t - ok) / .25));
} });

// ===== 6. strings of 1,5 m: every second box opens with a knot =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, 2, 540, 900);
  lab(ctx, t);
  const S6 = .6, y = 1100, top = y - 230 * S6;
  [150, 410, 670, 930].forEach((x, i) => { const tO = wd(65) + .2 + i * .38, ok = clamp((t - tO) / .2), knot = i % 2 === 0;
    kerstBox(ctx, x, y, S6, ease(ok), 0, '1,5 M');
    if (ok > 0) { const pk = t - tO, spr = 1 - Math.exp(-pk * 6) * Math.cos(pk * 15), cy = top - 90 - spr * 90;
      // the rope hangs out of the box to the lifted bundle
      line(ctx, x - 20, top + 6, x - 10, cy + 40, 16, INK); line(ctx, x - 20, top + 6, x - 10, cy + 40, 9, '#d8b878');
      if (knot) tangle(ctx, x, cy, 95, t, { rope: true, seed: 7 + i }); else { ctx.save(); ctx.translate(x, cy); for (let r = 0; r < 3; r++) { ellipse(ctx, 0, 0, 80 - r * 18, 34 - r * 6); ctx.lineWidth = 20; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#d8b878'; ctx.stroke(); } ctx.restore(); checkMark(ctx, x, cy - 110, .35, clamp((t - tO - .3) / .2)); }
      if (knot && t > wd(69) - .1) { ctx.save(); ctx.globalAlpha = clamp((t - wd(69) + .1) / .2); ctx.beginPath(); ctx.arc(x, cy, 120, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#d8303a'; ctx.stroke(); ctx.restore(); } } });
  ctx.restore(); grade3(ctx, 'sepia');
  if (t > wd(69) - .1) label(ctx, '1 OP DE 2 = KNOOP', 540, 420, 58, clamp((t - wd(69) + .1) / .2), '#fff', '#d8303a');
} });

// ===== 7. dissolve back to Tim's tangle: a tape measure rolls along the lights and never stops =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const dur = B[8] - B[7], k = clamp(lt / dur);
  ctx.save(); ctx.translate(-k * 500, 0);
  room2(ctx, t); ctx.fillStyle = '#5a3a2a'; ctx.fillRect(1100, 1500, 900, 900);
  // the light string snakes across the floor in a long knotted chain
  const tx = 330 + k * 500, ph = lt * 9, st = Math.sin(ph) * .07, by = -Math.abs(Math.cos(ph)) * 12;
  const th = drawGuy(ctx, { x: tx, y: 1500 + by, s: 620, legs: { L: [-.045 + st, 0], R: [.045 - st, 0] }, arms: { L: [-.1, -.43, 'hip'], R: [.26, -.42] }, face: { eyes: 'wide', mouth: 'o', turn: .4, look: [1, 1] } });
  const [cx, cy] = TIMH(tx, 1500 + by, 620, th, 'R');
  { const pts = []; for (let x = 60; x <= 2200; x += 20) pts.push([x, 1600 + Math.sin(x * .012) * 28]); wireTo(ctx, pts, '#1f4a2a', 7); plug(ctx, 60, 1600, .9, Math.PI);
    for (let x = 120, n = 0; x <= 2200; x += 62, n++) { const y = 1600 + Math.sin(x * .012) * 28, col = BULBC[n % 5]; ctx.save(); ctx.globalAlpha = .35; circle(ctx, x, y + 16, 24); ctx.fillStyle = col; ctx.fill(); ctx.restore(); ellipse(ctx, x, y + 16, 10, 14); fillStroke(ctx, col, 4); } }
  // tape: hook at the plug end, along the floor, up into the case in Tim's hand
  { const fy = 1690, ex = cx + 40; rrect(ctx, 60, fy - 16, ex - 60, 32, 4); fillStroke(ctx, '#ffd23a', 5);
    for (let m = 1; 60 + m * 300 < ex; m++) { line(ctx, 60 + m * 300, fy - 16, 60 + m * 300, fy + 4, 4); text(ctx, m + ' m', 60 + m * 300 - 40, fy + 4, 24, INK, INK, 0); }
    line(ctx, ex, fy, cx + 10, cy + 30, 20, INK); line(ctx, ex, fy, cx + 10, cy + 30, 13, '#ffd23a');
    ctx.save(); ctx.translate(cx + 10, cy + 10); circle(ctx, 0, 0, 52); fillStroke(ctx, '#e8402f', 8); circle(ctx, 0, 0, 20); fillStroke(ctx, '#c8ccd2', 5); ctx.restore(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 1 - ease(clamp(lt / .9)); grade3(ctx, 'sepia'); ctx.restore(); ctx.save(); ctx.globalAlpha = ease(clamp(lt / .9)); grade3(ctx, 'warm'); ctx.restore();
  if (t > wd(76) - .1) label(ctx, '… METERS …', 540, 330, 60, clamp((t - wd(76) + .1) / .2), INK, '#ffd23a');
} });

// ===== 8. PAYOFF: a bulb pops on above Tim's head; he measures and cuts (plug out) 45 cm pieces, hangs them in the tree: no knots, all dark =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const tB = B[8] + .1, snips = [wd(85), wd(86), wd(87)], tTree = wd(88) - .05;
  if (t < tTree) {
    ctx.save(); cam(ctx, lt, 1.0, 1.04, 2, 540, 1000);
    room2(ctx, t); socket(ctx, 110, 1300, .8);
    // the cord laid out straight across the floor, plug lying loose at the left, away from the socket
    const cutsDone = snips.filter(s => t > s).length, xs = [170, 400, 630, 860, 1040];
    const redraw = () => { plug(ctx, 60, 1600, .9, Math.PI);
      for (let i = 0; i < 4; i++) { const sep = (i <= cutsDone ? i : cutsDone) * 18; cordPiece(ctx, xs[i] + sep + 6, 1600, xs[i + 1] + sep - 6, 1600, 4, true, 6, i * 4); }
      const rk = ease(clamp((t - (tB + .3)) / .4)); rulerProp(ctx, lerp(-300, 400, rk), 1680, 230 * 2, 0); };
    // Tim kneels behind the cord with scissors
    const nx = cutsDone < 3 ? xs[cutsDone + 1] : xs[3], px = cutsDone > 0 ? xs[cutsDone] : xs[1] - 120, mk = clamp((t - (cutsDone ? snips[cutsDone - 1] : tB + .3)) / .25), sx = lerp(px, nx, ease(mk)) + cutsDone * 18; const sn = snips.some(s => t > s - .12 && t < s + .05) ? .05 : .5;
    const tx = Math.max(sx - 150, 190), s0 = 700, hy = 1450, sq = .2;
    drawGuy(ctx, { x: tx, y: 1640 + sq * s0, s: s0, legs: { L: [-.13, -sq, 1], R: [.13, -sq, -1] }, arms: { L: [-.1, -.43, 'hip'], R: [(sx - tx) / s0, (hy - 1640 - sq * s0) / s0] }, face: { eyes: t < tB + .2 ? 'wide' : 'happy', mouth: talk(t, 82, 88) ? 'open' : 'grin', turn: .3, look: [1, 1] } });
    redraw(); scissors(ctx, sx, hy + 10, 240, Math.PI / 2, sn);
    bulb(ctx, tx, 960, .9, clamp((t - tB) / .25));
    ctx.restore(); grade3(ctx, 'warm'); flash(ctx, hitK(t, tB, .15) * .4);
  } else {
    const lk = t - tTree;
    ctx.save(); cam(ctx, lk, 1.06, 1.0, 1.2, 540, 1000);
    room2(ctx, t); sofa(ctx, 900, 1500, .62);
    drawGuy(ctx, Object.assign(sitFront(900, 460, { face: { eyes: 'half', mouth: talk(t, 89, 91) ? 'open' : 'flat', turn: -.4, look: [-1, 0] } }), SANNE));
    tree(ctx, 330, 1500, 1.4, {});
    // loose straight pieces hanging in the tree, all dark
    [[160, 1330, 500, 1330], [190, 1130, 470, 1130], [230, 930, 430, 930], [260, 760, 400, 760]].forEach(([a, b, c, d], i) => { if (lk > i * .12) { cordPiece(ctx, a, b, c, d, 4, true, 12, i * 3); if (i === 0) { wireTo(ctx, [[a, b], [a - 20, b + 60], [a - 10, b + 110]], '#3a3f48', 6); plug(ctx, a - 10, b + 110, .7, Math.PI / 2); } } });
    drawGuy(ctx, { x: 640, y: 1600, s: 640, arms: { L: [-.33, -.75], R: [.1, -.43, 'hip'] }, face: { eyes: 'happy', mouth: talk(t, 82, 88) ? 'open' : 'grin', turn: -.2, look: [-1, -.5] } });
    ctx.restore(); grade3(ctx, 'warm');
    if (t > wd(91) - .1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .25 * clamp((t - wd(91) + .1) / .3); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }
} });
