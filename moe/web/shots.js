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
// ---------- props for the "moe in december" reel (no brands; 1940 only as a clock + calendar sheet) ----------
const TIM_PJ = { noZip: true, cols: { jacket: '#7fa6d6', jacketDk: '#6a8fc0', leg: '#7fa6d6' } };
const SANNE_COAT = Object.assign({}, SANNE, { cols: Object.assign({}, SANNE.cols, { jacket: '#c8823a', jacketDk: '#a86a2a' }) });
const DOUGH = '#c27a3a';
function oliebol(ctx, x, y, r, bite = 0, side = 1) {
  circle(ctx, x, y, r); fillStroke(ctx, DOUGH, Math.max(3, r * .09));
  ctx.save(); circle(ctx, x, y, r); ctx.clip();
  circle(ctx, x + r * .35, y + r * .35, r * .8); ctx.fillStyle = 'rgba(120,60,20,.25)'; ctx.fill();
  for (const [dx, dy, k] of [[-.35, -.4, .5], [.1, -.55, .4], [.4, -.25, .35], [-.1, -.1, .3]]) { ellipse(ctx, x + dx * r, y + dy * r, r * .22 * k + r * .08, r * .12 * k + r * .05); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  if (bite > 0) { circle(ctx, x + side * r * .75, y - r * .6, r * .55 * bite); ctx.fillStyle = '#f4dca0'; ctx.fill(); ctx.lineWidth = r * .08; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
// bowl of oliebollen: x,y = bottom centre of the bowl
function bowlOB(ctx, x, y, s, n = 5, missing = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const P = [[-80, -95], [0, -105], [80, -95], [-40, -150], [40, -150]];
  P.slice(0, n - missing).forEach(([px, py]) => oliebol(ctx, px, py, 52));
  ctx.beginPath(); ctx.moveTo(-160, -95); ctx.quadraticCurveTo(-150, 0, 0, 0); ctx.quadraticCurveTo(150, 0, 160, -95); ctx.closePath(); fillStroke(ctx, '#f2f4f8', 8);
  line(ctx, -150, -70, 150, -70, 6, '#7fa6d6');
  ctx.restore();
}
// twin-bell alarm clock; ring 0..1 makes it shake; h:m on the face
function alarmClock(ctx, x, y, s, t, ring = 0, h = 7, m = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (ring > 0) ctx.rotate(Math.sin(t * 70) * .12 * ring);
  line(ctx, -60, 80, -90, 120, 12); line(ctx, 60, 80, 90, 120, 12);
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 70, -95); ctx.rotate(sx * .5); ctx.beginPath(); ctx.arc(0, 10, 44, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#f2c230', 8); ctx.restore(); }
  line(ctx, -30, -125, 30, -125, 10);
  circle(ctx, 0, 0, 110); fillStroke(ctx, '#d8303a', 9); circle(ctx, 0, 0, 86); fillStroke(ctx, '#fffbe8', 6);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.sin(a) * 70, -Math.cos(a) * 70, Math.sin(a) * 80, -Math.cos(a) * 80, 5); }
  const ma = m / 60 * TAU, ha = (h % 12 + m / 60) / 12 * TAU;
  line(ctx, 0, 0, Math.sin(ha) * 44, -Math.cos(ha) * 44, 11); line(ctx, 0, 0, Math.sin(ma) * 66, -Math.cos(ma) * 66, 7); circle(ctx, 0, 0, 10); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
  if (ring > 0) for (let i = 0; i < 3; i++) { const a = -.9 + i * .9; ctx.save(); ctx.globalAlpha = ring * (.5 + .5 * Math.sin(t * 30 + i)); ctx.translate(x, y - 40 * s); line(ctx, Math.sin(a) * 180 * s, -Math.cos(a) * 180 * s, Math.sin(a) * 240 * s, -Math.cos(a) * 240 * s, 9, '#ffd84a'); ctx.restore(); }
}
function zzz(ctx, x, y, t, k = 1, s = 1) { if (k <= 0) return; for (let i = 0; i < 3; i++) { const p = (t * .7 + i / 3) % 1; ctx.save(); ctx.globalAlpha = k * Math.sin(p * Math.PI); text(ctx, 'Z', x + p * 120 * s + Math.sin(p * 6) * 15, y - p * 260 * s, (50 + p * 50) * s, '#ffffff', INK, 8); ctx.restore(); } }
// duvet worn as a cape: drawn BEHIND the guy; x,y = feet, s = guy size
function duvetCape(ctx, x, y, s, t, swing = 0) {
  const sh = y - .66 * s, w0 = .13 * s, w1 = .36 * s, bot = y - .02 * s, sw = Math.sin(t * 5) * .03 * s + swing;
  ctx.beginPath(); ctx.moveTo(x - w0, sh); ctx.quadraticCurveTo(x - w1 - .05 * s, y - .3 * s, x - w1 - sw, bot); ctx.lineTo(x + w1 - sw, bot); ctx.quadraticCurveTo(x + w1 + .05 * s, y - .3 * s, x + w0, sh); ctx.closePath(); fillStroke(ctx, '#f4f0e8', 8);
  ctx.save(); ctx.clip(); for (let i = -3; i <= 3; i++) line(ctx, x + i * .1 * s, sh, x + i * .12 * s - sw, bot, 5, 'rgba(120,150,200,.35)'); ctx.restore();
}
// loose duvet (bundle) held in a hand
function duvetBundle(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, -20); ctx.quadraticCurveTo(-180, 60, -150, 300); ctx.quadraticCurveTo(0, 340, 150, 300); ctx.quadraticCurveTo(170, 60, 40, -20); ctx.closePath(); fillStroke(ctx, '#f4f0e8', 8);
  for (let i = -2; i <= 2; i++) line(ctx, i * 20, 0, i * 55, 300, 5, 'rgba(120,150,200,.35)'); ctx.restore(); }
// door frame (front view) with an opening; returns nothing. opening between x0..x1, top y0 to floor F
function doorFrame(ctx, x0, x1, y0, F, inside = '#2a2238') { rrect(ctx, x0 - 26, y0 - 26, x1 - x0 + 52, F - y0 + 26, 6); fillStroke(ctx, '#e8dcc8', 8); ctx.fillStyle = inside; ctx.fillRect(x0, y0, x1 - x0, F - y0); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.strokeRect(x0, y0, x1 - x0, F - y0); }
function hallway(ctx, t) { ctx.fillStyle = '#d89a6a'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = 'rgba(255,230,180,.12)'; for (let x = -40; x < W + 80; x += 120) ctx.fillRect(x, -100, 50, H + 200);
  ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-300, 1560, W + 600, 900); line(ctx, -300, 1560, W + 300, 1560, 6);
  floorLamp(ctx, 120, 1560, .9, true); const g = ctx.createRadialGradient(150, 700, 40, 150, 700, 900); g.addColorStop(0, 'rgba(255,220,150,.35)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3); }
function bedroom(ctx, t, o = {}) { ctx.fillStyle = '#b8806a'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = 'rgba(255,220,170,.1)'; for (let x = -40; x < W + 80; x += 120) ctx.fillRect(x, -100, 50, H + 200);
  // window with dusk sky
  rrect(ctx, 560, 330, 380, 420, 10); ctx.save(); ctx.clip(); const g = ctx.createLinearGradient(0, 330, 0, 750); g.addColorStop(0, '#3a3a6a'); g.addColorStop(1, '#e8906a'); ctx.fillStyle = g; ctx.fillRect(560, 330, 380, 420); ctx.restore(); ctx.lineWidth = 9; ctx.strokeStyle = INK; rrect(ctx, 560, 330, 380, 420, 10); ctx.stroke(); line(ctx, 750, 330, 750, 750, 7); line(ctx, 560, 540, 940, 540, 7);
  ctx.fillStyle = '#6a4a3a'; ctx.fillRect(-300, 1560, W + 600, 900); line(ctx, -300, 1560, W + 300, 1560, 6);
  // warm bedside lamp glow
  const l = ctx.createRadialGradient(980, 1100, 30, 980, 1100, 800); l.addColorStop(0, 'rgba(255,200,120,.45)'); l.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = l; ctx.fillRect(-W, -H, W * 3, H * 3);
}
// bed seen from the foot end: headboard + pillow; Tim (if any) is drawn between bedBack and bedFront
function bedBack(ctx, x, F) { rrect(ctx, x - 300, F - 640, 600, 420, 30); fillStroke(ctx, '#8a5a3a', 9); rrect(ctx, x - 220, F - 470, 440, 110, 50); fillStroke(ctx, '#ffffff', 7); }
function bedFront(ctx, x, F, duvetTop, t, flap = 0) {
  rrect(ctx, x - 330, F - 260, 660, 200, 20); fillStroke(ctx, '#6a4a3a', 9); line(ctx, x - 300, F - 60, x - 300, F, 16); line(ctx, x + 300, F - 60, x + 300, F, 16);
  ctx.beginPath(); ctx.moveTo(x - 320, duvetTop + 40 - flap * 60); ctx.quadraticCurveTo(x, duvetTop - 30 - flap * 200, x + 320, duvetTop + 40 - flap * 60); ctx.lineTo(x + 340, F - 120); ctx.lineTo(x - 340, F - 120); ctx.closePath(); fillStroke(ctx, '#f4f0e8', 8);
  ctx.save(); ctx.clip(); for (let i = -4; i <= 4; i++) line(ctx, x + i * 70, duvetTop - 100, x + i * 80, F - 120, 5, 'rgba(120,150,200,.35)'); ctx.restore();
}
function sleepMask(ctx, x, y, w, down = 1) { // x,y = centre of the eyes (world), w = head radius
  const my = lerp(y - w * .55, y, down); line(ctx, x - w * .95, my, x + w * .95, my, w * .08, INK);
  rrect(ctx, x - w * .72, my - w * .2, w * 1.44, w * .42, w * .2); fillStroke(ctx, '#5a3a8a', w * .05);
  ctx.beginPath(); ctx.arc(x - w * .32, my, w * .12, .2, Math.PI - .2); ctx.arc(x + w * .32, my, w * .12, .2, Math.PI - .2); ctx.lineWidth = w * .04; ctx.strokeStyle = '#ffd84a'; ctx.stroke(); }
function nightcapMoon(ctx, x, y, r, t) { moon(ctx, x, y, r); ctx.save(); ctx.translate(x - r * .2, y - r * .75); ctx.rotate(-.5); ctx.beginPath(); ctx.moveTo(-r * .5, 0); ctx.quadraticCurveTo(0, -r * 1.2, r * .9, -r * .7 + Math.sin(t * 3) * 8); ctx.lineTo(r * .5, 0); ctx.closePath(); fillStroke(ctx, '#3a6ac8', r * .06); rrect(ctx, -r * .58, -r * .08, r * 1.16, r * .22, r * .1); fillStroke(ctx, '#ffffff', r * .05); circle(ctx, r * .92, -r * .7 + Math.sin(t * 3) * 8, r * .14); fillStroke(ctx, '#ffffff', r * .05); ctx.restore();
  circle(ctx, x - r * .15, y - r * .05, r * .07); ctx.fillStyle = INK; ctx.fill(); ctx.beginPath(); ctx.arc(x - r * .1, y + r * .25, r * .18, .3, Math.PI - .3); ctx.lineWidth = r * .05; ctx.strokeStyle = INK; ctx.stroke(); }
function melaDrop(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, -r * 1.6); ctx.quadraticCurveTo(r, -r * .2, r, r * .2); ctx.arc(0, r * .2, r, 0, Math.PI); ctx.quadraticCurveTo(-r, -r * .2, 0, -r * 1.6); ctx.closePath(); fillStroke(ctx, '#9a7ad8', r * .14); text(ctx, 'M', 0, r * .3, r * 1.1, '#fff', INK, 0); ctx.restore(); }
function wallClock(ctx, x, y, r, mins) { // old pendulum clock; mins = minutes past 12
  rrect(ctx, x - r * 1.15, y - r * 1.2, r * 2.3, r * 3.4, r * .2); fillStroke(ctx, '#7a4a2a', 10);
  rrect(ctx, x - r * .5, y + r * 1.25, r, r * 1.6, r * .1); fillStroke(ctx, '#5a3418', 7);
  circle(ctx, x, y, r); fillStroke(ctx, '#f6ecd4', 9);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78, x + Math.sin(a) * r * .9, y - Math.cos(a) * r * .9, i % 3 ? 5 : 10); }
  const ma = mins / 60 * TAU, ha = (12 + mins / 60) / 12 * TAU;
  line(ctx, x, y, x + Math.sin(ha) * r * .45, y - Math.cos(ha) * r * .45, 14); line(ctx, x, y, x + Math.sin(ma) * r * .72, y - Math.cos(ma) * r * .72, 9, '#d8303a'); circle(ctx, x, y, 14); ctx.fillStyle = INK; ctx.fill(); }
function yearSheet(ctx, x, y, s, year) { ctx.save(); ctx.translate(x, y); ctx.rotate(.05); ctx.scale(s, s); rrect(ctx, -150, -180, 300, 340, 14); fillStroke(ctx, '#fffaf0', 8); rrect(ctx, -150, -180, 300, 80, [14, 14, 0, 0]); fillStroke(ctx, '#c8302f', 8); text(ctx, 'KALENDER', 0, -138, 36, '#fff', INK, 0); text(ctx, year, 0, 20, 104, INK, INK, 0); for (let i = 0; i < 3; i++) circle(ctx, -90 + i * 90, -180, 12), fillStroke(ctx, '#9aa4b2', 4); ctx.restore(); }
function modeSwitch(ctx, x, y, s, k) { // k: 0 = NACHT (left), 1 = DAG (right)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -90, 520, 180, 90); fillStroke(ctx, mixHex('#2a3060', '#ffd84a', k), 10);
  moon(ctx, -150, 0, 48); sunDisc(ctx, 150, 0, 36, 0, false); circle(ctx, lerp(-130, 130, k), 0, 78); fillStroke(ctx, '#ffffff', 9); moon(ctx, lerp(-130, 130, k), 0, 44); ctx.restore(); }


// ---------- life: every character breathes, blinks, sways and nods while talking ----------
const _drawGuy = drawGuy; let CUR_T = 0;
function hashS(str) { let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) % 997; return h; }
drawGuy = function (ctx, o) {
  if (o.still) return _drawGuy(ctx, o);
  const t = CUR_T, sd = hashS((o.cols && o.cols.jacket) || 'x') * .37, f = Object.assign({}, o.face || {});
  if (!f.blink && (!f.eyes || f.eyes === 'normal' || f.eyes === 'wide' || f.eyes === 'half')) { const p = (t + sd) % 2.9; f.blink = p < .14 ? Math.sin(p / .14 * Math.PI) : 0; }
  const talking = f.mouth === 'open';
  return _drawGuy(ctx, Object.assign({}, o, { face: f,
    bob: (o.bob || 0) + Math.sin(t * 2.6 + sd) * .007,
    headTilt: (o.headTilt || 0) + Math.sin(t * 1.4 + sd) * .03 + (talking ? Math.sin(t * 11) * .04 : 0),
    lean: (o.lean || 0) + Math.sin(t * 1.1 + sd * 2) * .01 }));
};
// walking: feet lift in turn, body bobs, arms swing
function walkO(ph, amt = 1) { const st = Math.sin(ph) * .06 * amt, c = Math.cos(ph);
  return { legs: { L: [-.045 + st, -Math.max(0, c) * .045 * amt], R: [.045 - st, -Math.max(0, -c) * .045 * amt] }, bob: -Math.abs(c) * .014 * amt, arms: { L: [-.12 - st * .9, -.37], R: [.12 - st * .9, -.37] } }; }
function sepia2(ctx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(190,130,70,.6)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createRadialGradient(540, 960, 700, 540, 960, 1350); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(70,40,15,.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function dizzy(ctx, x, y, r, t, k) { if (k <= 0) return; for (let i = 0; i < 3; i++) { const a = t * 7 + i * TAU / 3; ctx.save(); ctx.globalAlpha = k; ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * .35); ctx.rotate(a); ctx.beginPath();
  for (let j = 0; j < 10; j++) { const rr = j % 2 ? 12 : 28, aa = j / 10 * TAU - Math.PI / 2; ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } ctx.closePath(); fillStroke(ctx, '#ffd84a', 5); ctx.restore(); } }
function pendulum(ctx, x, y, r, t) { ctx.save(); rrect(ctx, x - r * .5, y + r * 1.25, r, r * 1.6, r * .1); ctx.clip(); const a = Math.sin(t * 4.2) * .32, px = x, py = y + r * 1.2, L = r * 1.2;
  line(ctx, px, py, px + Math.sin(a) * L, py + Math.cos(a) * L, 8, '#c8a040'); circle(ctx, px + Math.sin(a) * L, py + Math.cos(a) * L, r * .2); fillStroke(ctx, '#e8c050', 6); ctx.restore(); }
function office(ctx, t) { ctx.fillStyle = '#c8d4e0'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = 'rgba(255,255,255,.25)'; for (let y = 0; y < H; y += 90) ctx.fillRect(-100, y, W + 200, 4);
  rrect(ctx, 760, 640, 260, 280, 10); fillStroke(ctx, '#202848', 8); circle(ctx, 960, 700, 28); ctx.fillStyle = '#fff3c4'; ctx.fill(); line(ctx, 890, 640, 890, 920, 6);
  rrect(ctx, 50, 700, 220, 170, 8); fillStroke(ctx, '#fff', 6); for (let i = 0; i < 3; i++) line(ctx, 80, 740 + i * 40, 240 - (i % 2) * 50, 740 + i * 40, 6, '#9aa4b2'); }
function desk(ctx, y, t, typing = '') { rrect(ctx, 60, y, 960, 60, 10); fillStroke(ctx, '#a8784a', 8); ctx.fillStyle = '#8a5f38'; ctx.fillRect(100, y + 60, 880, 900); line(ctx, 100, y + 60, 980, y + 60, 6);
  // laptop seen from the side of the screen (screen faces us), keyboard towards Tim
  rrect(ctx, 650, y - 300, 330, 230, 14); fillStroke(ctx, '#3a3f4a', 8); rrect(ctx, 670, y - 282, 290, 194, 6); fillStroke(ctx, '#eaf2ff', 4);
  if (typing) text(ctx, typing, 815, y - 180, 46, '#2f63c9', INK, 0); rrect(ctx, 620, y - 70, 390, 34, 8); fillStroke(ctx, '#5a5f6a', 7);
  rrect(ctx, 150, y - 130, 120, 130, 14); fillStroke(ctx, '#ffffff', 7); ctx.beginPath(); ctx.arc(282, y - 66, 30, -1.2, 1.2); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = '#6a3a1a'; ctx.fillRect(160, y - 118, 100, 18); }

// ---------- shots ----------
const B = [0, wd(9) - .1, wd(22) - .1, wd(32) - .1, wd(34) - .1, wd(44) - .1, wd(56) - .1, wd(73) - .1, wd(80) - .1, wd(91) - .1, wd(97) - .1, VO_DUR + .5];
const KF = KITCHEN.floor, KT = KITCHEN.top;

// ===== 0. HOOK: extreme close-up of the ringing alarm (07:00) → zoom out: Tim asleep standing against the open fridge, light from the fridge; the alarm startles him, then he stands there groggy. ALTIJD MOE?! from frame 1 =====
function darkKitchen(ctx, t, fx = 300) {
  kitchen2(ctx, t, { fridge: fx, fridgeOpen: true });
  const g = ctx.createRadialGradient(fx + 60, KF - 420, 140, fx + 60, KF - 420, 950); g.addColorStop(0, 'rgba(20,30,70,0)'); g.addColorStop(.5, 'rgba(20,30,70,.45)'); g.addColorStop(1, 'rgba(20,30,70,.78)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .4; for (let i = 0; i < 9; i++) { const a = -.9 + i * .22; ctx.beginPath(); ctx.moveTo(fx, KF - 420); ctx.lineTo(fx + Math.cos(a) * 1400, KF - 420 + Math.sin(a) * 1400); ctx.lineTo(fx + Math.cos(a + .09) * 1400, KF - 420 + Math.sin(a + .09) * 1400); ctx.closePath(); ctx.fillStyle = 'rgba(255,245,190,.5)'; ctx.fill(); } ctx.restore();
}
SHOTS.push({ start: B[0], end: B[1], draw(ctx, lt, t) {
  const tZ = .32, zk = ease(clamp((t - tZ) / .38)), tS = .8, sk = ease(clamp((t - tS) / .22)), tI = tS + .22;
  ctx.save(); const [sx, sy] = shake(t, 14 * (1 - zk) + 30 * hitK(t, tI, .35), 3); ctx.translate(sx, sy);
  const fx = lerp(940, 540, zk), fy = lerp(KT - 100, 1100, zk), z = lerp(3.4, 1.05, zk) + lt * .025 + hitK(t, tI, .3) * .09;
  ctx.translate(540, 960 + (1 - zk) * 40); ctx.scale(z, z); ctx.translate(-fx, -fy);
  darkKitchen(ctx, t, 300);
  alarmClock(ctx, 940, KT - 100, .55, t, t < 2.4 ? 1 : 0, 7, 0);
  // Tim: shoulder against the fridge door, asleep, head nodding; slides down to the floor on the BAM
  const s0 = 680, tx = 540, hop = t > tS && t < tS + .35 ? Math.sin((t - tS) / .35 * Math.PI) * 90 : 0, nod = t < tS ? Math.sin(t * 4) * .09 : 0, after = t > tI + .35;
  drawGuy(ctx, Object.assign({ x: tx + (t > tS ? 40 : 0), y: KF - hop, s: s0, lean: t < tS ? -.2 : after ? .04 + Math.sin(t * 1.8) * .05 : 0, headTilt: t < tS ? -.12 + nod : after ? .16 + Math.sin(t * 1.8) * .05 : 0,
    legs: hop > 0 ? { L: [-.08, -.04, 1], R: [.08, -.04, -1] } : undefined, arms: t < tS ? { L: [-.16, -.5], R: [.125, -.36] } : !after ? { L: [-.3, -.86], R: [.3, -.86] } : { L: [-.1, -.3], R: [.1, -.3] },
    face: t < tS + .05 ? { eyes: 'closed', mouth: 'o', turn: -.2, mouthS: .7 + Math.sin(t * 4) * .2 } : t < tI + .35 ? { eyes: 'wide', mouth: 'o', mouthS: 1.4, turn: 0, browUp: 1 } : { eyes: 'half', mouth: 'wavy', turn: .1, look: [1, -.3], browUp: .5 } }, TIM_PJ));
  ctx.restore();
  if (zk > 0 && zk < 1) speedLines(ctx, t, 540, 960, Math.sin(zk * Math.PI), 'rgba(255,255,255,.6)');
  if (t < tS && zk > .6) zzz(ctx, 500, 720, t, 1, 1);
  if (t > tS && t < tS + .6) { const k = 1 - clamp((t - tS - .4) / .2); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .32; line(ctx, 580 + Math.cos(a) * 190, 700 + Math.sin(a) * 190, 580 + Math.cos(a) * 270, 700 + Math.sin(a) * 270, 10, `rgba(255,216,74,${k})`); } }
  if (t > wd(6) - .1) { questionMark(ctx, 840, 640, .9, clamp((t - wd(6) + .1) / .2), t); questionMark(ctx, 220, 600, .7, clamp((t - wd(6)) / .2), t); }
  stampBig(ctx, 540, 280, 1.5, clamp((t + .04) / .12), 'ALTIJD MOE?!', '#d8303a');
  flash(ctx, hitK(t, tI, .15) * .55);
} });

// ===== 1. SETTING: Tim shuffles (camera follows) sleepy, arms dangling; Sanne (coat, keys) steps into the doorway =====
const DX0 = 640, DX1 = 1000, DY0 = 700, DF = 1560;
SHOTS.push({ start: B[1], end: B[2], draw(ctx, lt, t) {
  const tSn = wd(15) - .45, snk = ease(clamp((t - tSn) / .3)), walkK = clamp(lt / (tSn - B[1] + .2));
  const tx = lerp(160, 470, ease(walkK)), s0 = 760, w = walkO(lt * 7, walkK < 1 ? 1 : 0);
  ctx.save(); cam(ctx, lt, 1.25, 1.08, B[2] - B[1], lerp(330, 640, ease(walkK)), 1150);
  hallway(ctx, t); doorFrame(ctx, DX0, DX1, DY0, DF);
  drawGuy(ctx, Object.assign({ x: tx, y: DF, s: s0, lean: .06, headTilt: .14, bob: w.bob, legs: w.legs, arms: w.arms, face: { eyes: 'half', mouth: talk(t, 9, 14) ? 'open' : 'flat', turn: .35, look: [1, .3], browAng: -.2 } }, TIM_PJ));
  if (snk > 0) { const sx = 830, ss = lerp(560, 760, snk); ctx.save(); if (snk < 1) { ctx.beginPath(); ctx.rect(DX0, -H, DX1 - DX0, DF + H + 400 * snk); ctx.clip(); } const h = drawGuy(ctx, Object.assign({ x: sx, y: lerp(DF - 90, DF, snk), s: ss, arms: { L: [(DX0 - sx) / 760 * snk - .125 * (1 - snk), lerp(-.375, -.62, snk)], R: [.125, -.375] }, face: { eyes: 'normal', mouth: talk(t, 15, 21) ? 'open' : 'flat', turn: -.35, look: [-1, 0], browAng: .3 } }, SANNE_COAT));
    const [kx, ky] = [sx + h.R[0] * ss, lerp(DF - 90, DF, snk) + h.R[1] * ss], kr = Math.sin(t * 6) * .2; ctx.save(); ctx.translate(kx, ky); ctx.rotate(kr); circle(ctx, 6, 30, 16); ctx.lineWidth = 5; ctx.strokeStyle = '#9aa4b2'; ctx.stroke(); rrect(ctx, 10, 40, 14, 44, 4); fillStroke(ctx, '#e8c050', 4); rrect(ctx, -14, 42, 12, 36, 4); fillStroke(ctx, '#c8ccd2', 4); ctx.restore(); ctx.restore(); }
  ctx.restore(); grade3(ctx, 'warm');
  if (t > wd(13) - .1) label(ctx, 'TOT MAART', 300, 560, 64, clamp((t - wd(13) + .1) / .2), '#fff', '#2f63c9');
} });

// ===== 2. ESCALATIE (tighter, punchier): Tim tries to shuffle past her, Sanne drops her arm and blocks, Tim clings to the doorpost and yawns in her face =====
SHOTS.push({ start: B[2], end: B[3], draw(ctx, lt, t) {
  const tY = wd(24) - .1, tC = wd(26) - .05, s0 = 760, sx = 830;
  const yank = ease(clamp((t - tY) / .2)), duck = 0; // no crouching: he just tries to walk past her, sleepy and upright
  ctx.save(); const [shx, shy] = shake(t, 18 * hitK(t, tY + .1, .3), 5); ctx.translate(shx, shy);
  const zp = hitK(t, tY + .1, .35) * .08 + (t > tC + .15 ? ease(clamp((t - tC - .15) / .5)) * .18 : 0);
  cam(ctx, lt, 1.3 + zp, 1.36 + zp, B[3] - B[2], 700, 1120);
  hallway(ctx, t); doorFrame(ctx, DX0, DX1, DY0, DF);
  const tx = t < tC ? lerp(470, 560, ease(clamp(lt / .9))) : 520, d = duck * .25 * s0;
  const cling = t >= tC, yawn = cling && t > tC + .15;
  const w = walkO(lt * 9, t < tC && lt < .9 ? .6 : 0);
  const drawTim = () => drawGuy(ctx, Object.assign({ x: tx, y: DF + d, s: s0, lean: duck * .25 + (cling ? .1 : 0), bob: w.bob, legs: duck > 0 ? { L: [-.13 * duck - .04, -d / s0, 1], R: [.13 * duck + .04, -d / s0, -1] } : w.legs,
    arms: cling ? { L: [-.125, -.375], R: [(DX0 - tx) / s0, -.66] } : duck > 0 ? { L: [-.2, -.3], R: [.2, -.3] } : w.arms, headTilt: yawn ? -.15 : 0,
    face: yawn ? { eyes: 'closed', mouth: 'o', mouthS: 2.8, turn: .4, look: [1, 0] } : t > tY && t < tY + .5 ? { eyes: 'wide', mouth: 'o', turn: .4, look: [1, 0], browUp: 1 } : { eyes: 'half', mouth: talk(t, 22, 31) ? 'open' : 'wavy', turn: .4, look: [1, -.2] } }, TIM_PJ));
  if (!cling) drawTim();
  const yawnLines = () => { if (yawn) for (let i = 0; i < 4; i++) { const p = ((t - tC) * 1.5 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.arc(tx + 130 + p * 140, DF - .78 * s0 + (i - 1.5) * 36, 30 + p * 34, -.8, .8); ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); } };
  const h = drawGuy(ctx, Object.assign({ x: sx, y: DF, s: 760, lean: yawn ? -.1 : yank > 0 && yank < 1 ? -.06 : 0, headTilt: yawn ? .12 : 0, arms: { L: yank > 0 ? [lerp((DX0 - sx) / 760, -.3, yank), lerp(-.62, -.4, yank)] : [(DX0 - sx) / 760, -.62], R: [.125, -.375] }, face: yawn ? { eyes: 'squint', mouth: 'frown', turn: -.3, look: [-1, 0] } : { eyes: 'normal', mouth: 'flat', turn: -.35, look: [-1, .3], browAng: .3 } }, SANNE_COAT));
  if (cling) drawTim(); yawnLines();
  ctx.restore(); grade3(ctx, 'warm');
  if (t > wd(30) - .1) { questionMark(ctx, 230, 560, .9, clamp((t - wd(30) + .1) / .2), t); questionMark(ctx, 420, 480, .7, clamp((t - wd(30)) / .2), t); }
} });

// ===== 3. MYSTERIE: close-up of Sanne on a warm sunburst thinking. "Goeie vraag." =====
SHOTS.push({ start: B[3], end: B[4], draw(ctx, lt, t) {
  burstBg(ctx, t, '#ffb347', '#ffc970', 540, 760, 0);
  ctx.save(); cam(ctx, lt, 1.0, 1.12, .9, 540, 900);
  const tap = Math.abs(Math.sin(lt * 9)) * .025;
  const h = drawGuy(ctx, Object.assign({ x: 560, y: 1820, s: 1050, headTilt: -.1, arms: { L: [-.07, -.655 + tap], R: [.1, -.43, 'hip'] }, face: { eyes: 'normal', mouth: talk(t, 32, 33) ? 'open' : 'flat', turn: .2, look: [1, -1], browAng: .15, browOne: 1 } }, SANNE_COAT));
  ctx.restore();
  questionMark(ctx, 210, 470, 1.1, clamp(lt / .15), t); questionMark(ctx, 330, 330, .75, clamp((lt - .1) / .15), t);
} });

// ===== 4. UITLEG (sepia): close-up of Tim's head under a starry sky; the moon with a nightcap drips melatonin into it; eyelids go heavy =====
SHOTS.push({ start: B[4], end: B[5], draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900);
  ctx.fillStyle = '#20284a'; ctx.fillRect(-W, -H, W * 3, H * 3); const R = rng(4); for (let i = 0; i < 50; i++) { circle(ctx, R() * W, R() * 1000, 3 + R() * 3); ctx.fillStyle = `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(t * 3 + i))})`; ctx.fill(); }
  const mx = 800, my = 330, hx = 520, s = 1700, y = 2330, hy = y - .835 * s, hr = .158 * s;
  nightcapMoon(ctx, mx, my, 130, t);
  const tD = wd(37) - .1;
  for (let i = 0; i < 5; i++) { const p = clamp((t - tD - i * .4) / .7); if (p <= 0 || p >= 1) continue; const x = lerp(mx - 80, hx + 30, p), yy = lerp(my + 110, hy - hr + 10, p) - Math.sin(p * Math.PI) * 80; melaDrop(ctx, x, yy, 36); }
  const sleepy = clamp((t - tD - .5) / 1.8);
  for (let i = 0; i < 5; i++) { const p = clamp((t - tD - i * .4 - .7) / .3); if (p > 0 && p < 1) { ctx.save(); ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.ellipse(hx + 30, hy - hr + 10, 40 + p * 70, 12 + p * 20, 0, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = '#c8b0ff'; ctx.stroke(); ctx.restore(); } }
  drawGuy(ctx, Object.assign({ x: hx, y, s, headTilt: sleepy * .18, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: sleepy < .35 ? 'normal' : sleepy < .8 ? 'half' : 'closed', mouth: sleepy > .8 ? 'o' : 'flat', mouthS: .6, turn: .2, look: [1, -1] } }, TIM_PJ));
  if (sleepy > .8) zzz(ctx, hx + 260, hy - 200, t, 1, 1);
  ctx.restore(); sepia2(ctx);
  if (t > wd(41) - .1) label(ctx, 'MELATONINE = SLAAPHORMOON', 540, 1220, 56, clamp((t - wd(41) + .1) / .2), '#fff', '#7a4ac8');
} });

// ===== 5. 1940: old pendulum clock + calendar sheet; the hands JUMP 40 minutes ahead of the sun =====
SHOTS.push({ start: B[5], end: B[6], draw(ctx, lt, t) {
  const tJ = wd(50) - .05, jk = clamp((t - tJ) / .35), mins = 40 * (jk <= 0 ? 0 : jk >= 1 ? 1 : backOut(jk));
  ctx.save(); const [shx, shy] = shake(t, 16 * hitK(t, tJ + .3, .3), 7); ctx.translate(shx, shy); cam(ctx, lt, 1.12, 1.0, B[6] - B[5], 540, 900);
  oldPaperBg(ctx, t);
  wallClock(ctx, 400, 640, 200, mins); pendulum(ctx, 400, 640, 200, t);
  const sh = clamp((lt - .3) / .25); yearSheet(ctx, 830, 560 - (1 - backOut(sh)) * 600, .9, '1940');
  sunDisc(ctx, 830, 1000, 70, t, true); text(ctx, 'ZON: 12:00', 830, 1130, 40, INK, INK, 0);
  if (jk > 0) { ctx.save(); ctx.globalAlpha = clamp(jk * 2); ctx.translate(400, 330); ctx.scale(.6 + .4 * backOut(clamp(jk * 1.5)), .6 + .4 * backOut(clamp(jk * 1.5))); text(ctx, '+40 MIN', 0, 0, 80, '#c8302f', INK, 8); ctx.restore(); }
  ctx.restore(); sepia2(ctx);
  if (t > wd(52) - .1) label(ctx, 'KLOK 40 MIN VÓÓR OP DE ZON', 540, 1220, 54, clamp((t - wd(52) + .1) / .2), '#fff', '#c8302f');
} });

// ===== 6. Now: alarm 07:00 in the dark; Tim sleepwalks like a zombie; the clock races to 09:00 and only then the sun peeps over the horizon =====
SHOTS.push({ start: B[6], end: B[7], draw(ctx, lt, t) {
  const t9 = wd(65) - .1, run = clamp((t - t9) / 1.1), hh = 7 + 2 * ease(run), mm = Math.round((hh % 1) * 60) % 60, H_ = Math.floor(hh), light = clamp((run - .75) / .25);
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[7] - B[6], 540, 900);
  ctx.fillStyle = mixHex('#2a2840', '#b8806a', light * .7); ctx.fillRect(-W, -H, W * 3, H * 3);
  const wx = 160, wy = 300, ww = 520, wh = 520;
  rrect(ctx, wx, wy, ww, wh, 10); ctx.save(); ctx.clip(); ctx.fillStyle = mixHex('#141a34', '#ffd8a0', light); ctx.fillRect(wx, wy, ww, wh);
  if (light > 0) sunDisc(ctx, wx + ww / 2, wy + wh - 40 + (1 - light) * 120, 90, t, true);
  ctx.fillStyle = '#2a3a2a'; ctx.fillRect(wx, wy + wh - 90, ww, 90); if (light <= 0) { circle(ctx, wx + 400, wy + 120, 40); ctx.fillStyle = '#fff3c4'; ctx.fill(); }
  ctx.restore(); ctx.lineWidth = 9; ctx.strokeStyle = INK; rrect(ctx, wx, wy, ww, wh, 10); ctx.stroke(); line(ctx, wx + ww / 2, wy, wx + ww / 2, wy + wh, 7);
  ctx.fillStyle = '#4a3a3a'; ctx.fillRect(-300, 1560, W + 600, 900); line(ctx, -300, 1560, W + 300, 1560, 6);
  rrect(ctx, 760, 1260, 260, 300, 10); fillStroke(ctx, '#8a5a3a', 8); alarmClock(ctx, 890, 1150, .7, t, lt < 1.3 ? 1 : 0, H_, mm);
  ctx.save(); ctx.translate(890, 880); const dk = hitK(t, t9 + 1.1, .3); ctx.scale(1 + dk * .15, 1 + dk * .15); digiClock(ctx, 0, 0, .55, String(H_).padStart(2, '0') + ':' + String(mm).padStart(2, '0')); ctx.restore();
  // sleepwalking zombie: arms forward, eyes half shut, slow steps, sway
  const w = walkO(lt * 4.5, .8);
  drawGuy(ctx, Object.assign({ x: 380 + lt * 45, y: 1640, s: 760, lean: .05 + Math.sin(lt * 2.2) * .04, headTilt: .15, bob: w.bob, legs: w.legs, arms: { L: [-.1 + Math.sin(lt * 4.5) * .04, -.3], R: [.1 + Math.sin(lt * 4.5) * .04, -.3] }, face: { eyes: 'half', mouth: 'o', mouthS: .7, turn: .3, look: [1, .3] } }, TIM_PJ));
  ctx.restore(); sepia2(ctx);
  if (t > wd(62) - .1 && t < t9 + .2) label(ctx, '07:00 OPSTAAN', 540, 1230, 56, clamp((t - wd(62) + .1) / .2), '#fff', INK);
  if (t > wd(69) - .1) label(ctx, '09:00 PAS LICHT', 540, 1230, 56, clamp((t - wd(69) + .1) / .2), INK, '#ffd84a');
} });

// ===== 7. "En je lijf staat nog in nachtstand": Tim at his desk at work, head keeps dropping and jerking up; the switch above him stays on NACHT =====
SHOTS.push({ start: B[7], end: B[8], draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[8] - B[7], 540, 1000);
  office(ctx, t);
  const cyc = (lt % .8) / .8, drop = cyc < .75 ? ease(cyc / .75) : 1 - ease((cyc - .75) / .25), jerk = cyc > .75;
  drawGuy(ctx, Object.assign({ x: 470, y: 1720, s: 900, headTilt: drop * .42, lean: drop * .05, arms: { L: [-.24, -.47], R: [.24, -.47] }, face: jerk ? { eyes: 'wide', mouth: 'o', turn: .1, browUp: 1 } : { eyes: drop > .5 ? 'closed' : 'half', mouth: 'wavy', turn: .1 } }, TIM_PJ));
  desk(ctx, 1290, t, 'zzzzzz'.slice(0, 1 + Math.floor(lt * 8) % 6));
  zzz(ctx, 620, 760, t, drop, .9);
  const tries = Math.max(0, Math.sin(lt * 5)) ** 3 * .35;
  modeSwitch(ctx, 540, 400, .9, tries); text(ctx, 'NACHT', 400, 560, 46, '#fff', INK, 8); text(ctx, 'DAG', 680, 560, 46, '#fff', INK, 8);
  ctx.restore(); sepia2(ctx);
  if (t > wd(79) - .1) label(ctx, 'NACHTSTAND', 540, 1230, 66, clamp((t - wd(79) + .1) / .2), '#fff', '#2a3060');
} });

// ===== 8. PIEK: Tim slaps NIET STOREN TOT MAART on the door (it swings), skips to the bed, JUMPS in, mask down, grins. Sanne opens the door: "Prima." =====
const BEDX = 760;
SHOTS.push({ start: B[8], end: B[9], draw(ctx, lt, t) {
  const tBed = wd(82) - .05, tJ = tBed - .3, inBed = t > tBed, tMask = wd(88) - .2, mk = ease(clamp((t - tMask) / .3)), tSan = wd(90) - .45, sk = ease(clamp((t - tSan) / .3));
  ctx.save(); const [shx, shy] = shake(t, 12 * hitK(t, tBed, .25), 9); ctx.translate(shx, shy); cam(ctx, lt, 1.0, 1.06, B[9] - B[8], 560, 1000);
  bedroom(ctx, t);
  const dOpen = sk; doorFrame(ctx, 40, 300, 760, 1560, '#3a2a28');
  const dw = lerp(260, 70, dOpen); rrect(ctx, 40, 760, dw, 800, 6); fillStroke(ctx, '#e8dcc8', 8); circle(ctx, 40 + dw - 28, 1180, 12); fillStroke(ctx, '#c8a040', 4);
  const hung = B[8] + .3, signK = t > hung ? 1 : 0;
  if (signK) { ctx.save(); ctx.translate(40 + dw / 2, 900); ctx.rotate(Math.sin((t - hung) * 12) * .2 * Math.exp(-(t - hung) * 2.5)); ctx.scale(dw / 260, 1); line(ctx, -60, 0, 0, -40, 4); line(ctx, 60, 0, 0, -40, 4); rrect(ctx, -115, 0, 230, 140, 10); fillStroke(ctx, '#fff6c8', 6); text(ctx, 'NIET STOREN', 0, 44, 32, INK, INK, 0); text(ctx, 'TOT MAART', 0, 96, 38, '#c8302f', INK, 0); ctx.restore(); }
  if (sk > 0) drawGuy(ctx, Object.assign({ x: 170, y: 1560, s: 700, arms: FOLD, face: { eyes: 'half', mouth: talk(t, 90, 90) ? 'open' : 'flat', turn: .35, look: [1, 0], browAng: .2 } }, SANNE_COAT));
  bedBack(ctx, BEDX, 1560);
  const ts = 620, tyB = 1560 - 260 + .3 * ts;
  if (!inBed) {
    bedFront(ctx, BEDX, 1560, 1180, t);
    const wk = ease(clamp((t - hung - .25) / (tJ - hung - .25))), jk = clamp((t - tJ) / .3), w = walkO(t * 12, wk > 0 && wk < 1 ? 1 : 0);
    const x = jk > 0 ? lerp(620, BEDX, jk) : lerp(400, 620, wk), y = jk > 0 ? lerp(1640, tyB, jk) - Math.sin(jk * Math.PI) * 260 : 1640;
    drawGuy(ctx, Object.assign({ x, y, s: lerp(740, ts, jk), lean: jk * .2, bob: w.bob, legs: jk > 0 ? { L: [-.12, -.12, 1], R: [.12, -.12, -1] } : w.legs, arms: jk > 0 ? { L: [-.3, -.88], R: [.3, -.88] } : t < hung + .1 ? { L: [-.3, -.62], R: [.125, -.375] } : w.arms, face: { eyes: 'happy', mouth: talk(t, 80, 81) ? 'open' : 'grin', turn: t > hung + .1 ? .35 : -.35, look: [t > hung + .1 ? 1 : -1, 0] } }, TIM_PJ));
  } else {
    const ty = tyB + hitK(t, tBed, .25) * 30;
    drawGuy(ctx, Object.assign({ x: BEDX, y: ty, s: ts, shadow: false, arms: { L: [-.2, -.42], R: mk < 1 && t > tMask - .3 ? [.14, -.8] : [.2, -.42] }, face: { eyes: mk > .9 ? 'closed' : 'happy', mouth: talk(t, 82, 89) ? 'open' : 'grin', turn: 0 } }, TIM_PJ));
    sleepMask(ctx, BEDX, ty - .835 * ts - .02 * ts, .158 * ts, mk);
    bedFront(ctx, BEDX, 1560, ty - .45 * ts, t, hitK(t, tBed, .3) * .6);
    if (mk > .9) zzz(ctx, BEDX + 120, ty - ts, t, 1, .8);
  }
  ctx.restore(); grade3(ctx, 'warm');
  if (t > wd(89) - .1) { const k = clamp((t - wd(89) + .1) / .2); ctx.save(); ctx.translate(700, 300); ctx.scale(.7 + .3 * backOut(k), .7 + .3 * backOut(k)); label(ctx, 'WINTERSLAAP!', 0, 0, 70, k, '#fff', '#3a6ac8'); ctx.restore(); }
} });

// ===== 9. TWIST: warm kitchen. Sanne takes the bowl of oliebollen off the counter and BITES one (punch-in on the bite) =====
SHOTS.push({ start: B[9], end: B[10], draw(ctx, lt, t) {
  const tP = B[9] + .25, pk = ease(clamp((t - tP) / .3)), tB = wd(95) - .05, bite = clamp((t - tB) / .15);
  ctx.save(); const zb = ease(clamp((t - tB + .4) / .4)) * .35; cam(ctx, lt, 1.05 + zb, 1.1 + zb, B[10] - B[9], lerp(600, 640, zb * 3), lerp(1050, 780, zb * 3));
  kitchen2(ctx, t, { fridge: 300, fridgeOpen: false });
  const g = ctx.createRadialGradient(600, 600, 50, 600, 600, 1200); g.addColorStop(0, 'rgba(255,210,140,.35)'); g.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  alarmClock(ctx, 940, KT - 90, .55, t, 0, 7, 30);
  const s0 = 800, sx = 620;
  const h = drawGuy(ctx, Object.assign({ x: sx, y: KF + 160, s: s0, headTilt: bite > 0 ? -.06 : 0, arms: { L: [lerp(.1, -.2, pk), lerp(-.5, -.45, pk)], R: bite > 0 || t > tB - .3 ? [.2, -.74] : [.2, -.45] }, face: { eyes: bite >= 1 ? 'happy' : 'normal', mouth: bite > 0 && bite < 1 ? 'o' : talk(t, 91, 96) ? 'open' : 'smile', turn: -.15, look: [-1, 0], browAng: .3 } }, SANNE_COAT));
  const [lx, ly] = [sx + h.L[0] * s0, KF + 160 + h.L[1] * s0];
  if (pk <= 0) bowlOB(ctx, 720, KT - 20, .7); else bowlOB(ctx, lx, ly + 40, .7, 5, 1);
  if (t > tB - .3) oliebol(ctx, sx + .1 * s0, KF + 160 - .77 * s0, 40, bite, -1);
  if (bite > 0) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, p = clamp((t - tB) / .5); circle(ctx, sx + .05 * s0 + Math.cos(a) * 90 * p, KF + 160 - .8 * s0 + Math.sin(a) * 90 * p + p * p * 60, 6 * (1 - p) + 2); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore(); grade3(ctx, 'warm');
} });

// ===== 10. Tim ROCKETS out of bed (camera follows), mask on his forehead, wide awake; lands with a thump. Sanne in the doorway, chewing. Hard cut on "wakker." =====
SHOTS.push({ start: B[10], end: B[11], draw(ctx, lt, t) {
  const tL = B[10] + .08, lk = clamp((t - tL) / .5), up = lk < 1 ? Math.sin(lk * Math.PI) : 0, land = lk >= 1;
  ctx.save(); const [shx, shy] = shake(t, 22 * hitK(t, tL, .25) + 26 * hitK(t, tL + .5, .3), 3); ctx.translate(shx, shy);
  cam(ctx, lt, 1.08, 1.02, B[11] - B[10], 560, 1000 - up * 300);
  bedroom(ctx, t); doorFrame(ctx, 40, 300, 760, 1560, '#3a2a28'); rrect(ctx, 40, 760, 70, 800, 6); fillStroke(ctx, '#e8dcc8', 8);
  const chew = Math.sin(t * 14) > 0;
  const h = drawGuy(ctx, Object.assign({ x: 170, y: 1560, s: 700, arms: { L: [-.2, -.45], R: [.16, -.69] }, face: { eyes: 'happy', mouth: talk(t, 97, 102) ? 'open' : chew ? 'smile' : 'flat', turn: .35, look: [1, 0], browAng: .2 } }, SANNE_COAT));
  bowlOB(ctx, 170 + h.L[0] * 700, 1560 + h.L[1] * 700 + 40, .6, 5, 2); oliebol(ctx, 170 + h.R[0] * 700 + 10, 1560 + h.R[1] * 700 - 20, 34, 1);
  bedBack(ctx, BEDX, 1560);
  const ts = 700, tyBed = 1560 - 260 + .3 * 620;
  const ty = land ? 1640 : lerp(tyBed, 1640, lk) - up * 820, tx = land ? 720 : lerp(BEDX, 720, lk);
  if (!land) for (let i = 0; i < 7; i++) line(ctx, tx - 190 + i * 64, ty + 60, tx - 190 + i * 64, ty + 300 + up * 300, 11, 'rgba(255,255,255,.75)');
  bedFront(ctx, BEDX, 1560, tyBed - .45 * 620, t, up * 1.4);
  drawGuy(ctx, Object.assign({ x: tx, y: ty, s: ts, shadow: land, lean: land ? 0 : Math.sin(lk * TAU) * .08, legs: land ? { L: [-.09, -.06 * hitK(t, tL + .5, .3) / .3 * .3, 1], R: [.09, 0, -1] } : undefined, arms: land ? { L: [-.34, -.6], R: [.12, -.4] } : { L: [-.3, -.92], R: [.3, -.92] }, face: { eyes: 'wide', mouth: land ? 'o' : 'open', mouthS: 1.3, turn: land ? -.3 : 0, look: [-1, 0], browUp: 1 } }, TIM_PJ));
  sleepMask(ctx, tx, ty - .835 * ts - .02 * ts, .158 * ts, 0);
  ctx.restore(); grade3(ctx, 'warm'); flash(ctx, hitK(t, tL, .12) * .4);
} });

// all hard cuts (no blurry whips) with a short punch-in at every cut; feed the clock to the life wrapper
SHOTS.forEach((s, i) => { const d = s.draw; s.tr = 'cut'; s.draw = function (ctx, lt, t) { CUR_T = t;
  if (i > 0 && lt < .18) { const k = 1 + .07 * (1 - easeOut(lt / .18)); ctx.save(); ctx.translate(540, 960); ctx.scale(k, k); ctx.translate(-540, -960); d.call(this, ctx, lt, t); ctx.restore(); } else d.call(this, ctx, lt, t); }; });
