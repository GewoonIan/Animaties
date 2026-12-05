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

// ---------- props for the kniepertjes reel (no brands, no alcohol, fireworks only as flashes through a window) ----------
const GOLD = '#e8b45a', GOLD_DK = '#b8822e';
function ledClock(ctx, x, y, s, str, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = o.col || '#ff5a4a';
  if (o.glow !== false) { const g = ctx.createRadialGradient(0, 0, 60, 0, 0, 520); g.addColorStop(0, hexA(col, .45)); g.addColorStop(1, hexA(col, 0)); ctx.fillStyle = g; ctx.fillRect(-560, -560, 1120, 1120); }
  ctx.font = '700 140px Poppins'; const w = Math.max(440, ctx.measureText(str).width + 80);
  rrect(ctx, -w / 2 - 40, -125, w + 80, 250, 34); fillStroke(ctx, '#232838', 10); rrect(ctx, -w / 2, -88, w, 176, 16); fillStroke(ctx, '#0b0e14', 5);
  ctx.shadowColor = col; ctx.shadowBlur = 30; text(ctx, str, 0, 6, 140, col, INK, 0); ctx.shadowBlur = 0; ctx.restore();
}
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
// a kniepertje: thin round waffle cookie with diamond grid. roll 0..1 rolls it up into a tube (front edge rolls to the back).
// o: tilt (ry/rx for the flat disc), roll, steam (0..1), cream (0..1), rot, crack (hide = broken)
function kniep(ctx, x, y, r, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  const tilt = o.tilt == null ? .55 : o.tilt, ry = r * tilt, k = clamp(o.roll || 0);
  const grid = (w, h) => { ctx.save(); ctx.globalAlpha = .55; for (let i = -14; i <= 14; i++) { line(ctx, i * r * .16 - h, -h, i * r * .16 + h, h, Math.max(2, r * .022), GOLD_DK); line(ctx, i * r * .16 + h, -h, i * r * .16 - h, h, Math.max(2, r * .022), GOLD_DK); } ctx.restore(); };
  if (k < 1) {
    const yEdge = lerp(ry, -ry, k);
    ctx.save(); ctx.beginPath(); ctx.rect(-r * 1.2, -ry * 1.3, r * 2.4, yEdge + ry * 1.3); ctx.clip();
    ellipse(ctx, 0, 0, r, ry); ctx.fillStyle = GOLD; ctx.fill(); ctx.save(); ellipse(ctx, 0, 0, r, ry); ctx.clip(); ctx.save(); ctx.scale(1, tilt); grid(r, r * 1.2); ctx.restore(); ctx.restore();
    ellipse(ctx, 0, 0, r, ry); ctx.lineWidth = Math.max(4, r * .05); ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
    if (k > 0) tube(ctx, 0, yEdge, r * .95 * Math.sqrt(Math.max(.15, 1 - (yEdge / ry) ** 2 * .7)), r * lerp(.06, .26, k));
  } else tube(ctx, 0, -ry * .2, r * .95, r * .26);
  function tube(c, cx, cy, hl, tr) {
    rrect(c, cx - hl, cy - tr, hl * 2, tr * 2, tr * .5); c.fillStyle = GOLD; c.fill();
    c.save(); rrect(c, cx - hl, cy - tr, hl * 2, tr * 2, tr * .5); c.clip(); c.translate(cx, cy); grid(hl, tr * 1.5); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(-hl, -tr * .7, hl * 2, tr * .35); c.restore();
    rrect(c, cx - hl, cy - tr, hl * 2, tr * 2, tr * .5); c.lineWidth = Math.max(4, r * .05); c.strokeStyle = INK; c.stroke();
    ellipse(c, cx - hl, cy, tr * .45, tr); fillStroke(c, '#f2c878', Math.max(3, r * .04));
    c.beginPath(); for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU * 1.6, rr = tr * (.85 - i / 30 * .7); c.lineTo(cx - hl + Math.cos(a) * rr * .45, cy + Math.sin(a) * rr); } c.lineWidth = Math.max(2, r * .025); c.strokeStyle = GOLD_DK; c.stroke();
    if (o.cream > 0) { const ck = clamp(o.cream); for (const [dx, dy, cr] of [[-.4, 0, .5], [-.1, -.15, .55], [.25, -.05, .5], [.55, .02, .4]]) { circle(c, cx + dx * hl, cy - tr - tr * .25 * ck + dy * tr, tr * cr * ck); fillStroke(c, '#fffaf0', Math.max(3, r * .035)); } }
    if (o.paper) { const pk = clamp(o.paper); c.save(); c.translate(cx + hl - 6, cy); rrect(c, 0, -tr * .8, pk * r * .9, tr * 1.6, 8); fillStroke(c, '#fff6e0', 6); if (pk > .3) { c.globalAlpha = clamp((pk - .3) / .3); text(c, '2027', pk * r * .45, 4, tr * 1.05, '#d8303a', INK, 0); } c.restore(); }
  }
  if (o.steam > 0) for (let i = 0; i < 3; i++) { const f = (t * .9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - f) * .55 * o.steam; ctx.beginPath(); for (let j = 0; j <= 12; j++) ctx.lineTo((i - 1) * r * .45 + Math.sin(j * .9 + t * 4 + i) * r * .1, -ry - f * r * .9 - j * r * .06); ctx.lineWidth = r * .08; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// electric round waffle iron (no brand). open 0..1 lifts the lid. x,y = bottom centre
function iron(ctx, x, y, s, t, open = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -70, 340, 70, 20); fillStroke(ctx, '#3a3f4c', 7); circle(ctx, 120, -35, 10); ctx.fillStyle = o.on === false ? '#555' : '#ff4a3a'; ctx.fill();
  ellipse(ctx, 0, -70, 170, 52); fillStroke(ctx, '#2a2e38', 7); ellipse(ctx, 0, -74, 130, 38); fillStroke(ctx, '#4a4f5c', 5);
  ctx.save(); ellipse(ctx, 0, -74, 130, 38); ctx.clip(); for (let i = -10; i <= 10; i++) { line(ctx, i * 22 - 40, -110, i * 22 + 40, -40, 3, '#2a2e38'); line(ctx, i * 22 + 40, -110, i * 22 - 40, -40, 3, '#2a2e38'); } ctx.restore();
  if (o.batter) { ellipse(ctx, 0, -76, 110 * o.batter, 30 * o.batter); fillStroke(ctx, GOLD, 4); }
  // lid hinged at the back
  ctx.save(); ctx.translate(0, -100); const a = -open * 1.25; ctx.scale(1, Math.cos(-a) * .9 + .1);
  ctx.translate(0, -open * 40); ellipse(ctx, 0, 0, 170, 52); fillStroke(ctx, open > .4 ? '#2a2e38' : '#4a5060', 7); if (open < .4) { ellipse(ctx, -10, -12, 120, 26); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill(); }
  ctx.restore();
  rrect(ctx, 160, -112, 130, 26, 12); fillStroke(ctx, '#a8744a', 6);
  if (o.steam) for (let i = 0; i < 4; i++) { const f = (t * .8 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - f) * .6 * o.steam; circle(ctx, -90 + i * 60 + Math.sin(t * 3 + i) * 12, -130 - f * 260, 22 + f * 30); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// milk churn full of flat kniepertjes (no brand)
function churn(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(-50 + i * 20, -330 - (i % 3) * 18); ctx.rotate(-.5 + i * .2); kniep(ctx, 0, 0, 70, t, { tilt: .22 }); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-120, -190); ctx.quadraticCurveTo(-120, -240, -80, -260); ctx.lineTo(-80, -320); ctx.lineTo(80, -320); ctx.lineTo(80, -260); ctx.quadraticCurveTo(120, -240, 120, -190); ctx.lineTo(110, 0); ctx.closePath(); fillStroke(ctx, '#b8c4d0', 8);
  line(ctx, -116, -150, 116, -150, 7); line(ctx, -112, -40, 112, -40, 7); ellipse(ctx, 0, -320, 82, 16); fillStroke(ctx, '#8a96a4', 6);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 120, -205, 26, sd > 0 ? -1.4 : 1.7, sd > 0 ? 1.4 : 4.6); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); }
  line(ctx, -80, -230, -84, -40, 10, 'rgba(255,255,255,.5)');
  ctx.restore();
}
function spoon(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); line(ctx, -220, 0, 120, 0, 22, INK); line(ctx, -220, 0, 120, 0, 12, '#c8925a'); ellipse(ctx, 170, 0, 62, 36); fillStroke(ctx, '#c8925a', 7); ctx.restore(); }
function wallClockLED(ctx, x, y, s, str, t) { ledClock(ctx, x, y, s, str, { col: '#ff5a4a', glow: true }); }
// living room at New Year's Eve: wall, a window with night sky (+fireworks flashes), wall LED clock, floor
function roomNYE(ctx, t, o = {}) {
  ctx.fillStyle = o.wall || '#f0d6a8'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = 'rgba(0,0,0,.05)'; for (let x = -40; x < W; x += 90) ctx.fillRect(x, 0, 40, 1560);
  ctx.fillStyle = '#9a6a44'; ctx.fillRect(-300, 1560, W + 600, 700); line(ctx, -300, 1560, W + 300, 1560, 7);
  const wx = o.winX == null ? 760 : o.winX, wy = 330, ww = 300, wh = 420;
  rrect(ctx, wx - ww / 2 - 18, wy - 18, ww + 36, wh + 36, 10); fillStroke(ctx, '#ffffff', 9);
  ctx.save(); rrect(ctx, wx - ww / 2, wy, ww, wh, 4); ctx.clip(); const g = ctx.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#141c44'); g.addColorStop(1, '#2c3a78'); ctx.fillStyle = g; ctx.fillRect(wx - ww / 2, wy, ww, wh);
  const R = rng(9); for (let i = 0; i < 14; i++) { circle(ctx, wx - ww / 2 + R() * ww, wy + R() * wh * .7, 2.5); ctx.fillStyle = '#fff'; ctx.fill(); }
  for (const fw of (o.fw || [])) fwBurst(ctx, wx - ww / 2 + fw[1] * ww, wy + fw[2] * wh, fw[3] || 110, t - fw[0], fw[4]);
  ctx.fillStyle = '#1a2040'; for (let i = 0; i < 5; i++) ctx.fillRect(wx - ww / 2 + i * 64, wy + wh - 60 - (i % 2) * 40, 56, 100);
  ctx.restore(); line(ctx, wx, wy, wx, wy + wh, 8, '#fff'); line(ctx, wx - ww / 2, wy + wh * .45, wx + ww / 2, wy + wh * .45, 8, '#fff');
  if (o.clock) ledClock(ctx, o.clockX || 300, o.clockY || 470, o.clockS || .55, o.clock, { glow: o.clockGlow !== false });
  // string of party garland
  if (o.garland !== false) { for (let i = 0; i < 11; i++) { const gx = -20 + i * 110, gy = 130 + Math.sin(i * .6) * 10; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 110, gy); ctx.lineTo(gx + 55, gy + 70); ctx.closePath(); fillStroke(ctx, ['#ffd23a', '#2f63c9', '#e8303a', '#3aa84a'][i % 4], 5); } }
}
// a firework burst seen through the window: dt = time since launch
function fwBurst(ctx, x, y, r, dt, col) {
  if (dt < 0 || dt > 1.3) return; const k = easeOut(clamp(dt / .45)), a = 1 - clamp((dt - .5) / .8), cols = col ? [col] : ['#ff5a8a', '#ffd23a', '#5ad0ff', '#7aff8a'];
  ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 16; i++) { const an = i / 16 * TAU, c = cols[i % cols.length]; line(ctx, x + Math.cos(an) * r * k * .45, y + Math.sin(an) * r * k * .45 + dt * 20, x + Math.cos(an) * r * k, y + Math.sin(an) * r * k + dt * 30, 6, c); circle(ctx, x + Math.cos(an) * r * k, y + Math.sin(an) * r * k + dt * 30, 6); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore();
}
// coloured flash light spilling into the room from the window
function fwLight(ctx, t, t0, col, x = 760, y = 540) { const dt = t - t0; if (dt < 0 || dt > .9) return; const a = (dt < .08 ? dt / .08 : 1 - (dt - .08) / .82) * .45; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 50, x, y, 1500); g.addColorStop(0, hexA(col, a)); g.addColorStop(1, hexA(col, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
// crumbs explosion (big), then settling. tk = time since crack. Returns nothing.
function crumbs(ctx, x, y, tk, floorY, n = 90, scale = 1) {
  if (tk < 0) return; const R = rng(21);
  for (let i = 0; i < n; i++) { const an = R() * TAU, sp = (300 + R() * 1400) * scale, vx = Math.cos(an) * sp, vy = Math.sin(an) * sp - 600 * scale, sz = (8 + R() * 22) * scale, rot = R() * 6;
    let px = x + vx * tk * .9, py = y + vy * tk + 1800 * tk * tk; if (py > floorY - sz * .4) { py = floorY - sz * .4 + (i % 7) * 4; } if (px < -40 || px > W + 40) continue;
    ctx.save(); ctx.translate(px, py); ctx.rotate(rot + tk * 8 * (py < floorY - 10 ? 1 : 0)); ctx.beginPath(); ctx.moveTo(-sz, -sz * .5); ctx.lineTo(sz * .6, -sz * .8); ctx.lineTo(sz, sz * .4); ctx.lineTo(-sz * .3, sz * .7); ctx.closePath(); fillStroke(ctx, i % 3 ? GOLD : '#f2c878', Math.max(2, sz * .18)); ctx.restore(); }
}
function crumbHat(ctx, x, y, s, k) { if (k <= 0) return; const R = rng(33); for (let i = 0; i < 26; i++) { const a = -Math.PI * (.05 + .9 * R()), rr = .17 * s * (1 + R() * .15), sz = (10 + R() * 14) * k; ctx.save(); ctx.translate(x + Math.cos(a) * rr, y + Math.sin(a) * rr); ctx.rotate(R() * 6); ctx.beginPath(); ctx.moveTo(-sz, -sz * .5); ctx.lineTo(sz * .6, -sz * .8); ctx.lineTo(sz, sz * .4); ctx.lineTo(-sz * .3, sz * .7); ctx.closePath(); fillStroke(ctx, i % 3 ? GOLD : '#f2c878', 3); ctx.restore(); } }
function hookPanel(ctx, cx, w, side, t, pulse = 0) {
  const right = side > 0; ctx.save(); ctx.beginPath(); ctx.rect(cx - w / 2, -50, w, H + 100); ctx.clip();
  const g = ctx.createLinearGradient(0, 0, 0, H); if (right) { g.addColorStop(0, '#2a2468'); g.addColorStop(1, '#4a3a8a'); } else { g.addColorStop(0, '#2a2a5a'); g.addColorStop(1, '#5a3e3a'); } ctx.fillStyle = g; ctx.fillRect(cx - w / 2, -50, w, H + 100);
  const sc = w / 540, p = 1 + .08 * pulse;
  if (right) { fwBurst(ctx, cx + 120 * sc, 330, 150 * sc, ((t + .2) % 1.6), null); fwBurst(ctx, cx - 140 * sc, 260, 100 * sc, ((t + 1.0) % 1.6), '#ffd23a'); }
  ctx.save(); ctx.translate(cx, 640); ctx.scale(p, p); ledClock(ctx, 0, 0, .86 * Math.min(1.2, sc), right ? '00:00' : '23:59', { col: right ? '#7affc8' : '#ffb84a' }); ctx.restore();
  const spot = ctx.createRadialGradient(cx, 1040, 30, cx, 1040, 330 * sc); spot.addColorStop(0, 'rgba(255,220,150,.45)'); spot.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = spot; ctx.fillRect(cx - w / 2, 700, w, 700);
  ellipse(ctx, cx, 1130, 200 * sc, 42 * sc); fillStroke(ctx, '#f4f1ea', 7);
  ctx.save(); ctx.translate(cx, 1080); ctx.scale(p, p); kniep(ctx, 0, 0, 175 * Math.min(1.25, sc), t, right ? { roll: 1, tilt: .5 } : { roll: 0, tilt: .5 }); ctx.restore();
  ctx.restore();
}

const B = [0, wd(12) - .1, wd(29) - .1, wd(42) - .1, wd(56) - .1, wd(66) - .1, wd(81) - .1, wd(84) - .1, we(88) - .12, VO_DUR + .6];

// hero hook (schoen-style): one big kniepertje on a sunburst, a clock above it. roll 0..1, eyes 0..1, purple 0..1
function hookHero(ctx, t, o = {}) {
  const pu = o.purple || 0;
  burstBg(ctx, t, pu ? '#7a4ad8' : '#ffc23a', pu ? '#6a3ac8' : '#ffb01a', 540, 1000, .25);
  const pk = o.punch || 0, ck = o.clockPunch || 0;
  ctx.save(); ctx.translate(540, 560); ctx.scale(1 + .12 * ck, 1 + .12 * ck); ledClock(ctx, 0, 0, .8, o.clock || '23:59', { col: o.clock === '00:00' ? '#7affc8' : '#ff5a4a', glow: false }); ctx.restore();
  ellipse(ctx, 540, 1215, 300, 55); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  ctx.save(); ctx.translate(540, 1080); ctx.scale(1 + .1 * pk, 1 - .06 * pk); kniep(ctx, 0, 0, 280, t, { roll: o.roll || 0, tilt: .5 }); ctx.restore();
  if (o.eyes > 0) { const e = backOut(clamp(o.eyes)); for (const dx of [130, 205]) { ctx.save(); ctx.translate(540 + dx, 1000); ctx.scale(e, e); circle(ctx, 0, 0, 40); fillStroke(ctx, '#fff', 7); circle(ctx, -6 + Math.sin(t * 9) * 8, 4, 16); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); } }
  if (o.fw) { fwBurst(ctx, 230, 330, 140, ((t + .3) % 1.4)); fwBurst(ctx, 860, 300, 120, ((t + 1.0) % 1.4), '#ffffff'); }
}

// ===== 0. HOOK: one big flat cookie, clock 23:59 → 00:00, it rolls up with a POP; purple flip: googly eyes, question marks, WAAROM EIGENLIJK? =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const tC = wd(5) - .05, tR = wd(8) - .15, tQ = wd(9) - .05;
  const roll = ease(clamp((t - tR) / .3)), q = t > tQ;
  hookHero(ctx, t, { clock: t < tC ? '23:59' : '00:00', clockPunch: hitK(t, tC, .3), roll, punch: hitK(t, tR + .3, .3), eyes: q ? (t - tQ) / .2 : 0, purple: q ? 1 : 0, fw: t > tC });
  if (t > tR + .25 && t < tR + .8) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, f = (t - tR - .25) / .55; sparkle(ctx, 540 + Math.cos(a) * (200 + 200 * f), 1080 + Math.sin(a) * (120 + 140 * f), 30, 1 - f); }
  if (!q) { if (t < tC) label(ctx, '23:59 → PLAT', 540, 260, 70, 1, '#fff', '#c8782e'); else label(ctx, '00:00 → OPGEROLD', 540, 260, 66, 1, '#fff', '#2f63c9'); }
  else { questionMark(ctx, 220, 900, 1.3, clamp((t - tQ) / .2), t); questionMark(ctx, 870, 760, 1.1, clamp((t - tQ - .1) / .2), t); stampBig(ctx, 540, 270, 1.5, clamp((t - tQ) / .12), 'WAAROM EIGENLIJK?', '#7a4ad8'); }
  flash(ctx, hitK(t, tC, .12) * .35);
} });

// ===== 1. New Year's Eve, 22:14: Tim (standing at the table) wants to roll them all now — "Scheelt tijd." Sanne: NEE, tot middernacht plat. "Waarom dan?" "Goeie vraag." =====
function nyeTable(ctx, t, o = {}) {
  roomNYE(ctx, t, { clock: o.clock || '22:14', clockX: 290, clockY: 520, clockS: .5, fw: o.fw });
  if (o.sanne) drawGuy(ctx, Object.assign({ x: 210, y: 1800, s: 800, arms: o.sanneArms || { L: [-.125, -.375], R: [.3, -.7] }, face: o.sanne }, SANNE));
  const h = drawGuy(ctx, { x: o.timX || 600, y: 1800, s: 820, arms: o.timArms || { L: [-.125, -.375], R: [.125, -.375] }, face: o.timFace || { eyes: 'normal', mouth: 'flat' } });
  table(ctx, 560, 1330, t, { candle: false });
  churn(ctx, 975, 1325, .62, t); iron(ctx, 800, 1325, .6, t, 0, { steam: .5 });
  return h;
}
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  const tNee = wd(21) - .1, tGQ = wd(27) - .1, zq = ease(clamp((t - tGQ) / .3));
  ctx.save(); const z = 1.04 + lt * .02 + zq * .4; ctx.translate(540, lerp(1100, 1000, zq)); ctx.scale(z, z); ctx.translate(-lerp(560, 620, zq), -lerp(1100, 1080, zq));
  const stopped = t > tNee, rollK = stopped ? 0 : ease(clamp((t - wd(13)) / .5)) * .45;
  const timArms = stopped ? { L: [-.125, -.375], R: [.125, -.375] } : { L: [-.1, -.43, 'hip'], R: [.36, -.86] };
  const h = nyeTable(ctx, t, { timX: 620, timArms, sanne: { eyes: stopped ? 'normal' : 'half', mouth: talk(t, 21, 24) ? 'open' : 'flat', turn: .4, look: [1, 0], browAng: stopped ? .3 : 0 },
    sanneArms: stopped ? { L: [-.125, -.375], R: [.28, -.88] } : { L: [-.125, -.375], R: [.125, -.375] },
    timFace: t > tGQ ? { eyes: 'wide', mouth: 'o', turn: 0, look: [0, 0], browUp: 1 } : { eyes: stopped ? 'normal' : 'happy', mouth: talk(t, 12, 20) || talk(t, 25, 26) ? 'open' : stopped ? 'frown' : 'grin', turn: -.3, look: [-1, 0], browAng: stopped ? .3 : 0 } });
  if (!stopped) { kniep(ctx, 620 + h.R[0] * 820 + 20, 1800 + h.R[1] * 820 - 60, 100, t, { tilt: .6, roll: rollK }); for (const k of ['R']) { circle(ctx, 620 + h[k][0] * 820, 1800 + h[k][1] * 820, .029 * 820); fillStroke(ctx, '#ffffff', 10); } }
  ctx.restore(); grade3(ctx, 'warm');
  if (t > wd(19) - .1 && t < tNee) label(ctx, 'SCHEELT TIJD 😎', 540, 300, 56, clamp((t - wd(19) + .1) / .2), '#fff', '#2f63c9');
  if (stopped && t < tGQ) { stampBig(ctx, 540, 280, 1.6, clamp((t - tNee) / .12), 'NEE!', '#d8303a'); if (t > wd(22) - .1) label(ctx, 'TOT MIDDERNACHT PLAT', 540, 660, 52, clamp((t - wd(22) + .1) / .2), '#fff', '#c8782e'); }
  if (t > tGQ) { questionMark(ctx, 300, 700, 1.2, clamp((t - tGQ) / .2), t); questionMark(ctx, 800, 640, 1, clamp((t - tGQ - .1) / .2), t); stampBig(ctx, 540, 280, 1.4, clamp((t - tGQ) / .12), 'GOEIE VRAAG.', '#7a4ad8'); }
} });

// ===== 2. KIJK: Sanne joins → circle-zoom to a map of NL: the north and east light up with little cookies =====
const NLO = [[3.37, 51.37], [3.8, 51.22], [4.25, 51.37], [4.53, 51.45], [4.79, 51.5], [5.04, 51.48], [5.1, 51.43], [5.55, 51.27], [5.84, 51.16], [5.64, 51.04], [5.77, 50.78], [6.0, 50.76], [6.02, 50.94], [5.9, 51.04], [6.17, 51.16], [6.07, 51.25], [6.22, 51.38], [6.0, 51.73], [5.95, 51.81], [6.4, 51.83], [6.72, 51.9], [6.83, 51.98], [6.69, 52.04], [7.06, 52.23], [7.03, 52.4], [6.7, 52.49], [6.76, 52.65], [7.07, 52.65], [7.21, 53.0], [7.2, 53.24], [6.9, 53.35], [6.4, 53.42], [5.95, 53.38], [5.55, 53.3], [5.35, 53.08], [5.4, 52.88], [5.05, 52.95], [4.75, 52.96], [4.62, 52.6], [4.45, 52.25], [4.12, 52.0], [3.98, 51.96], [4.05, 51.82], [3.7, 51.7], [3.5, 51.55]];
const NLP = (lon, lat) => [110 + (lon - 3.3) * 200, 400 + (53.6 - lat) * 324];
const REG = [['Groningen', 6.72, 53.22, 820, 490], ['Drenthe', 6.58, 52.86, 740, 650], ['Salland', 6.22, 52.38, 560, 760], ['Twente', 6.78, 52.3, 880, 850], ['Achterhoek', 6.45, 52.0, 740, 990]];
function nlMap(ctx, t, tOn) {
  ctx.fillStyle = '#dceaf6'; ctx.fillRect(-300, -300, W + 600, H + 600); for (let x = 0; x < W; x += 60) line(ctx, x, 0, x, H, 2, 'rgba(47,99,201,.08)'); for (let y = 0; y < H; y += 60) line(ctx, 0, y, W, y, 2, 'rgba(47,99,201,.08)');
  ctx.beginPath(); NLO.forEach(([a, b], i) => { const [x, y] = NLP(a, b); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); fillStroke(ctx, '#bfe0a8', 9);
  ctx.beginPath(); [[5.1, 52.92], [5.38, 52.86], [5.6, 52.62], [5.4, 52.5], [5.1, 52.6]].forEach(([a, b], i) => { const [x, y] = NLP(a, b); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); fillStroke(ctx, '#dceaf6', 6);
  for (const [a, b, w] of [[4.8, 53.08, 26], [4.95, 53.27, 40], [5.25, 53.38, 46], [5.65, 53.45, 40], [6.05, 53.48, 30], [6.35, 53.5, 20]]) { const [x, y] = NLP(a, b); ellipse(ctx, x, y, w, 9, -.1); fillStroke(ctx, '#bfe0a8', 5); }
  REG.forEach(([nm, lon, lat, lx, ly], i) => { const k = clamp((t - tOn[i]) / .25); if (k <= 0) return; const [x, y] = NLP(lon, lat);
    ctx.save(); ctx.globalAlpha = .75 * k; const g = ctx.createRadialGradient(x, y, 10, x, y, 110); g.addColorStop(0, 'rgba(255,190,60,.95)'); g.addColorStop(1, 'rgba(255,190,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - 120, y - 120, 240, 240); ctx.restore();
    ctx.save(); ctx.translate(x, y - 10); ctx.scale(backOut(k), backOut(k)); kniep(ctx, 0, 0, 34, t, { roll: i % 2, tilt: .5 }); ctx.restore();
    line(ctx, x, y, lx, ly, 4, 'rgba(26,29,38,.5)'); label(ctx, nm, lx, ly, 34, k, '#fff', INK); });
}
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  const tZ = wd(30) - .2, zk = ease(clamp((t - tZ) / .4));
  if (zk < 1) { ctx.save(); ctx.translate(540, 1000); const z = 1.05 + zk * 2; ctx.scale(z, z); ctx.translate(-540, -1000);
    nyeTable(ctx, t, { timX: 640, sanne: { eyes: 'normal', mouth: talk(t, 29, 29) ? 'open' : 'smile', turn: .4, look: [1, 0] }, timFace: { eyes: 'normal', mouth: 'flat', turn: -.4, look: [-1, 0] } }); ctx.restore(); grade3(ctx, 'warm'); }
  if (zk > 0) { ctx.save(); ctx.beginPath(); ctx.arc(540, 900, 1400 * zk, 0, TAU); ctx.clip();
    nlMap(ctx, t, [wd(32), wd(32) + .12, wd(34) - .05, wd(34) + .1, wd(34) + .25]);
    ctx.restore();
    if (t > wd(32) - .1) { const k = clamp((t - wd(32) + .1) / .25); label(ctx, 'NOORDEN', 330, 520, 50, k, '#fff', '#2f63c9'); }
    if (t > wd(34) - .1) { const k = clamp((t - wd(34) + .1) / .25); label(ctx, 'OOSTEN', 330, 900, 50, k, '#fff', '#2f63c9'); }
    if (t > wd(41) - .15) { const k = clamp((t - wd(41) + .15) / .25); label(ctx, 'knieperties · kniepertjes · knieperkes', 540, 250, 44, k, INK, '#ffd23a'); }
  }
} });

// ===== 3. a flat kniepertje opens like a book: pictures of the past year flash by. PLAT = HET OUDE JAAR =====
function pageIcon(ctx, i, x, y, s) {
  rrect(ctx, x - 80 * s, y - 70 * s, 160 * s, 140 * s, 12 * s); fillStroke(ctx, '#ffffff', 6);
  ctx.save(); rrect(ctx, x - 66 * s, y - 56 * s, 132 * s, 112 * s, 8 * s); ctx.clip(); const bg = ['#9ad0ff', '#ffd0e0', '#c8f0b8', '#ffe8a8', '#d8d0ff', '#ffd8b0'][i % 6]; ctx.fillStyle = bg; ctx.fillRect(x - 80 * s, y - 70 * s, 160 * s, 140 * s);
  if (i % 6 === 0) { circle(ctx, x, y, 34 * s); fillStroke(ctx, '#ffd23a', 5); } else if (i % 6 === 1) heart(ctx, x, y + 10 * s, 44 * s, '#e8306a'); else if (i % 6 === 2) { ctx.beginPath(); ctx.moveTo(x - 44 * s, y + 40 * s); ctx.lineTo(x - 44 * s, y - 4 * s); ctx.lineTo(x, y - 40 * s); ctx.lineTo(x + 44 * s, y - 4 * s); ctx.lineTo(x + 44 * s, y + 40 * s); ctx.closePath(); fillStroke(ctx, '#e8743a', 5); }
  else if (i % 6 === 3) { rrect(ctx, x - 44 * s, y - 6 * s, 88 * s, 46 * s, 8 * s); fillStroke(ctx, '#ff9ac0', 5); line(ctx, x, y - 6 * s, x, y - 34 * s, 6 * s); circle(ctx, x, y - 40 * s, 7 * s); ctx.fillStyle = '#ff8a2a'; ctx.fill(); } else if (i % 6 === 4) star5(ctx, x, y, 44 * s); else note8(ctx, x - 10 * s, y + 25 * s, .7 * s);
  ctx.restore();
}
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1200); g.addColorStop(0, '#ffe6a8'); g.addColorStop(1, '#d8963a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 10; i++) sparkle(ctx, 120 + (i * 137) % 860, 380 + (i * 211) % 1100, 14 + 6 * Math.sin(t * 4 + i), .6);
  cam(ctx, lt, 1.0, 1.06, B[4] - B[3], 540, 960);
  const ok = ease(clamp((t - wd(44) + .25) / .45)), R = 330, cx = 540, cy = 900;
  // right half (stays), left half swings open like a book cover
  const half = (sd, sx) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(sx, 1); ctx.beginPath(); ctx.arc(0, 0, R, -Math.PI / 2, Math.PI / 2, sd < 0); ctx.closePath(); ctx.fillStyle = GOLD; ctx.fill(); ctx.save(); ctx.clip(); for (let i = -12; i <= 12; i++) { line(ctx, i * 52 - R, -R, i * 52 + R, R, 6, GOLD_DK); line(ctx, i * 52 + R, -R, i * 52 - R, R, 6, GOLD_DK); } ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, R, -Math.PI / 2, Math.PI / 2, sd < 0); ctx.closePath(); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); };
  const page = (sd) => { ctx.save(); ctx.translate(cx, cy); ctx.beginPath(); ctx.arc(0, 0, R - 18, -Math.PI / 2, Math.PI / 2, sd < 0); ctx.closePath(); fillStroke(ctx, '#fff3d6', 8); ctx.restore(); };
  if (ok < .5) { half(1, 1); half(-1, 1 - ok * 2); } else { ctx.save(); ctx.translate(cx, cy); ctx.scale(1.0, 1); ctx.restore(); half(1, 1); ctx.save(); ctx.translate(cx, cy); ctx.scale(-(ok * 2 - 1), 1); ctx.translate(-cx, -cy); half(1, 1); ctx.restore(); }
  if (ok >= .99) { page(1); page(-1); const n = Math.floor(Math.max(0, t - wd(45)) / .3); pageIcon(ctx, n, cx - 150, cy - 60, .9); pageIcon(ctx, n + 3, cx + 150, cy - 60, .9); pageIcon(ctx, n + 1, cx - 150, cy + 120, .7); pageIcon(ctx, n + 4, cx + 150, cy + 120, .7); line(ctx, cx, cy - R + 10, cx, cy + R - 10, 8, GOLD_DK);
    if (t > wd(49) - .1) label(ctx, '2026', cx, cy - R - 10, 54, clamp((t - wd(49) + .1) / .2), '#fff', '#c8782e'); }
  if (false) { const k = clamp((t - wd(50) + .1) / .25); ctx.save(); ctx.globalAlpha = k * .9; for (let i = 0; i < 2; i++) { ellipse(ctx, cx + (i ? 160 : -160), cy + 420, 70, 46); fillStroke(ctx, '#fff', 7); circle(ctx, cx + (i ? 160 : -160), cy + 420, 26); ctx.fillStyle = '#2a4a8a'; ctx.fill(); } ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (t > wd(42) - .05) stampBig(ctx, 540, 280, 1.3, clamp((t - wd(42) + .05) / .12), 'PLAT = HET OUDE JAAR', '#c8782e');
  if (t > wd(43) - .1) label(ctx, 'DECEMBER', 540, 420, 50, clamp((t - wd(43) + .1) / .2), '#fff', INK);
} });

// ===== 4. a cookie rolls itself up; "2027" peeks out, with a swirl of cream. OPGEROLD = HET NIEUWE JAAR =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffe8f0'); g.addColorStop(1, '#e8dcff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 14; i++) { const R = rng(i + 40); ctx.save(); ctx.globalAlpha = .35; circle(ctx, R() * W, R() * H, 30 + R() * 60); ctx.fillStyle = ['#ffd0e0', '#d8d0ff', '#fff0b0'][i % 3]; ctx.fill(); ctx.restore(); }
  cam(ctx, lt, 1.0, 1.08, B[5] - B[4], 540, 960);
  const rk = ease(clamp((t - wd(58) + .35) / .55)), pk = clamp((t - wd(59)) / .4), ck = clamp((t - wd(65) + .3) / .35);
  ellipse(ctx, 470, 1110, 320, 64); fillStroke(ctx, '#ffffff', 8);
  kniep(ctx, 440, 1000, 270, t, { roll: rk, tilt: .5, paper: pk, cream: ck });
  if (rk > .2 && rk < .95) for (let i = 0; i < 3; i++) sparkle(ctx, 300 + i * 240, 820 - i * 30, 22, 1 - Math.abs(rk - .55) * 2);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (t > wd(56) - .05) label(ctx, 'NIEUWJAARSDAG', 540, 420, 52, clamp((t - wd(56) + .05) / .2), '#fff', INK);
  if (t > wd(58) - .1) stampBig(ctx, 540, 280, .95, clamp((t - wd(58) + .1) / .12), 'OPGEROLD = HET NIEUWE JAAR', '#2f63c9');
  if (t > wd(65) - .1) label(ctx, 'NOG ONTROLLEN…', 540, 1560, 54, clamp((t - wd(65) + .1) / .2), '#fff', '#8a5ad8');
} });

// ===== 5. kitchen: Sanne takes a steaming cookie from the iron and rolls it round a spoon handle; Tim holds a cold flat one, staring at the clock =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  cam(ctx, lt, 1.05, 1.1, B[6] - B[5], 540, 1150);
  roomNYE(ctx, t, { wall: '#f6e2b8', clock: '23:5' + Math.min(8, 5 + Math.floor(lt / 1.4)), clockX: 820, clockY: 470, clockS: .5, winX: 260, garland: false });
  // counter
  rrect(ctx, -60, 1300, 640, 260, 6); fillStroke(ctx, '#b8784a', 8); rrect(ctx, -70, 1276, 660, 30, 6); fillStroke(ctx, '#e8e2d4', 8);
  const tLift = wd(72) - .2, tRoll = wd(73) - .05, rollK = ease(clamp((t - tRoll) / .7));
  iron(ctx, 180, 1282, .62, t, t < tLift ? 0 : clamp((t - tLift) / .25), { steam: 1, batter: t < tLift ? 0 : 0 });
  const sh = drawGuy(ctx, Object.assign({ x: 380, y: 1800, s: 800, arms: { L: [-.08, -.62], R: [.25, -.62] }, face: { eyes: 'normal', mouth: talk(t, 66, 80) ? 'open' : 'smile', turn: .25, look: [1, .3] } }, SANNE));
  const hl = [380 + sh.L[0] * 800, 1800 + sh.L[1] * 800], hr = [380 + sh.R[0] * 800, 1800 + sh.R[1] * 800];
  spoon(ctx, (hl[0] + hr[0]) / 2 + 30, hl[1] - 4, .62, 0);
  if (t >= tLift) kniep(ctx, (hl[0] + hr[0]) / 2 + 10, hl[1] - 4 - (1 - rollK) * 30, 120, t, { roll: rollK, tilt: .5, steam: 1 });
  for (const h of [hl, hr]) { circle(ctx, h[0], h[1], .029 * 800); fillStroke(ctx, '#ffffff', 10); }
  // Tim, not listening: cold flat cookie in both hands, staring at the clock
  const th = drawGuy(ctx, { x: 790, y: 1800, s: 830, arms: { L: [-.1, -.56], R: [.1, -.56] }, face: { eyes: 'normal', mouth: 'flat', turn: .1, look: [.3, -1], browAng: -.2 } });
  kniep(ctx, 790, 1800 + th.L[1] * 830 - 20, 95, t, { tilt: .7 });
  for (const h of [th.L, th.R]) { circle(ctx, 790 + h[0] * 830, 1800 + h[1] * 830, .029 * 830); fillStroke(ctx, '#ffffff', 10); }
  if (t > wd(67) - .1) sparkle(ctx, 820, 600, 30, .6);
  grade3(ctx, 'warm');
  if (t > wd(66) - .05) label(ctx, 'PLAT TOT MIDDERNACHT', 540, 250, 52, clamp((t - wd(66) + .05) / .2), '#fff', '#c8782e');
  if (t > wd(76) - .1) stampBig(ctx, 540, 400, 1.4, clamp((t - wd(76) + .1) / .12), 'HEET OPROLLEN', '#d8303a');
  if (t > wd(72)) label(ctx, 'HEET!', hl[0] - 150, hl[1] - 40, 44, clamp((t - wd(72)) / .2), '#fff', '#e8743a');
  if (t > wd(73)) label(ctx, 'KOUD', 935, 1800 + th.L[1] * 830 - 40, 44, clamp((t - wd(73)) / .2), '#fff', '#5a8ad8');
} });

// ===== 6. dark: clock 23:59:57 → 00:00. Tim solemnly holds the cold cookie; flash; he rolls: KRAK — crumbs everywhere; Tim under the crumbs =====
const T0 = we(83) + .12, TK = T0 + .28;
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const sec = t < wd(82) - .05 ? '23:59:57' : t < wd(83) - .05 ? '23:59:58' : t < T0 ? '23:59:59' : '00:00:00';
  const [sx, sy] = shake(t, 26 * hitK(t, TK, .35), 3); ctx.save(); ctx.translate(sx, sy);
  cam(ctx, lt, 1.08, 1.16, 1.8, 540, 1100);
  roomNYE(ctx, t, { wall: '#5a4a6a', fw: [[T0, .5, .4, 140], [T0 + .35, .3, .3, 90, '#ffd23a'], [T0 + .6, .7, .25, 110, '#5ad0ff']], garland: false });
  ctx.fillStyle = 'rgba(20,16,40,.35)'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ledClock(ctx, 330, 600, .62, sec, { col: t < T0 ? '#ff5a4a' : '#7affc8' });
  const after = t > TK, under = t > TK + .55;
  const th = drawGuy(ctx, { x: 560, y: 1800, s: 860, lean: 0, arms: { L: [-.1, -.56], R: [.1, -.56] }, face: under ? { eyes: 'half', mouth: 'wavy', look: [0, 0], browAng: -.3 } : after ? { eyes: 'wide', mouth: 'o', look: [0, 0], browUp: 1 } : { eyes: 'squint', mouth: talk(t, 81, 83) ? 'open' : 'flat', look: [-.6, -1], browAng: .2 } });
  const cy = 1800 + th.L[1] * 860 - 20;
  if (!after) kniep(ctx, 560, cy, 100, t, { tilt: .7, roll: ease(clamp((t - T0) / .25)) * .55 });
  for (const h of [th.L, th.R]) { circle(ctx, 560 + h[0] * 860, 1800 + h[1] * 860, .029 * 860); fillStroke(ctx, '#ffffff', 10); }
  crumbHat(ctx, 560, 1800 - .835 * 860 - 40, 860, clamp((t - TK - .5) / .3));
  crumbs(ctx, 560, cy, t - TK, 1760, 110, 1.1);
  ctx.restore();
  fwLight(ctx, t, T0, '#ff7ad0'); fwLight(ctx, t, T0 + .35, '#ffd23a'); fwLight(ctx, t, T0 + .6, '#5ad0ff');
  if (t > TK && t < TK + .6) { const k = clamp((t - TK) / .12); ctx.save(); ctx.translate(540, 900); ctx.rotate(-.12); ctx.scale(.6 + .6 * k, .6 + .6 * k); burst(ctx, 0, 0, 220, 12, '#ffd23a'); text(ctx, 'KRAK!', 0, 10, 120, '#fff', INK, 16); ctx.restore(); }
  if (t > T0) stampBig(ctx, 540, 260, 1.5, clamp((t - T0) / .1), '00:00', '#2f63c9');
  flash(ctx, hitK(t, T0, .15) * .5);
} });

// ===== 7. warm ending: Sanne hands Tim a hot rolled one with cream; they clink their rolls like glasses; colourful fireworks; cream on Tim's nose =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.14, B[8] - B[7], 540, 1150);
  roomNYE(ctx, t, { clock: '00:01', clockX: 290, clockY: 520, clockS: .5, fw: [[B[7] + .1, .4, .4, 120], [B[7] + .7, .7, .3, 90, '#ffd23a'], [B[7] + 1.2, .3, .35, 110, '#7aff8a'], [B[7] + 1.7, .6, .45, 120, '#ff5a8a']] });
  const tGive = wd(86) - .1, tClink = wd(87) - .15, give = ease(clamp((t - tGive) / .35)), clink = ease(clamp((t - tClink) / .25)) * (1 - ease(clamp((t - tClink - .5) / .3)));
  const sh = drawGuy(ctx, Object.assign({ x: 340, y: 1800, s: 800, arms: { L: [-.125, -.375], R: [lerp(.3, .38, give) - clink * .05, lerp(-.62, -.7, clink)] }, face: { eyes: 'happy', mouth: talk(t, 84, 86) ? 'open' : 'smile', turn: .35, look: [1, 0] } }, SANNE));
  const th = drawGuy(ctx, { x: 760, y: 1800, s: 840, arms: { L: [lerp(-.125, -.3, give) + clink * .05, lerp(-.375, -.7, Math.max(give * .9, clink))], R: [.125, -.375] }, face: { eyes: 'happy', mouth: talk(t, 87, 88) ? 'open' : 'grin', turn: -.35, look: [-1, 0] } });
  const sH = [340 + sh.R[0] * 800, 1800 + sh.R[1] * 800], tH = [760 + th.L[0] * 840, 1800 + th.L[1] * 840];
  kniep(ctx, sH[0] + 10, sH[1] - 30, 80, t, { roll: 1, tilt: .5, cream: 1, steam: .6, rot: -.2 });
  if (give > .5) kniep(ctx, tH[0] - 10, tH[1] - 30, 80, t, { roll: 1, tilt: .5, cream: 1, steam: .6, rot: .2 });
  for (const h of [sH, tH]) { circle(ctx, h[0], h[1], .029 * 820); fillStroke(ctx, '#ffffff', 10); }
  if (t > tClink + .2 && t < tClink + .7) { sparkle(ctx, (sH[0] + tH[0]) / 2, sH[1] - 80, 40, 1); text(ctx, 'TING!', (sH[0] + tH[0]) / 2, sH[1] - 170, 60, '#ffd23a', INK, 10); }
  if (t > wd(88)) { circle(ctx, 760 - .05 * 840, 1800 - .8 * 840, 18); fillStroke(ctx, '#fffaf0', 5); }
  grade3(ctx, 'warm');
  fwLight(ctx, t, B[7] + .1, '#ff7ad0'); fwLight(ctx, t, B[7] + .7, '#ffd23a'); fwLight(ctx, t, B[7] + 1.2, '#7aff8a'); fwLight(ctx, t, B[7] + 1.7, '#ff5a8a');
  if (t > wd(87) - .15) stampBig(ctx, 540, 270, 1.0, clamp((t - wd(87) + .15) / .12), 'ALVAST EEN GOED 2027 🎆', '#d8303a');
} });

// ===== 8. loop frame: the 00:00 clock with a rolled cookie, as the right half of the hook =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  hookHero(ctx, t, { clock: '00:00', roll: 1, fw: true });
  label(ctx, '00:00 → OPGEROLD', 540, 260, 66, 1, '#fff', '#2f63c9');
} });
