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

// ---------- props for the snert reel (no brands, no logos, no labels on the food) ----------
// smoked sausage: thick red-brown arc with a twine loop — always recognisable
function rookworst(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  const a0 = -Math.PI * .86, a1 = -Math.PI * .14, arc = (r, b0 = a0, b1 = a1) => { ctx.beginPath(); ctx.arc(0, 70, r, b0, b1); };
  arc(100); ctx.lineWidth = 54; ctx.strokeStyle = INK; ctx.stroke();
  arc(100); ctx.lineWidth = 40; ctx.strokeStyle = '#a5402a'; ctx.stroke();
  arc(88); ctx.lineWidth = 12; ctx.strokeStyle = '#7c2a1a'; ctx.stroke();
  arc(110, -Math.PI * .74, -Math.PI * .42); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,205,170,.7)'; ctx.stroke();
  // tied end + twine loop
  const ex = Math.cos(a1) * 100, ey = 70 + Math.sin(a1) * 100;
  line(ctx, ex + 8, ey + 6, ex + 34, ey + 30, 6, '#e8d8b0'); ctx.beginPath(); ctx.ellipse(ex + 44, ey + 42, 16, 11, .7, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = '#e8d8b0'; ctx.stroke();
  const sx = Math.cos(a0) * 100, sy = 70 + Math.sin(a0) * 100; circle(ctx, sx - 6, sy + 10, 9); fillStroke(ctx, '#6a2414', 4);
  ctx.restore();
}
// the dog: side view (or head turned to camera), options: flip, trot, tiptoe, sniff, front, worst, happy, wag, sneaky
function dog(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
  const C = '#c98d4e', Cd = '#8f5a2a', lw = 6, tr = o.trot || 0, tip = o.tiptoe || 0, ph = t * (tr ? 15 : 8);
  const bodyY = -100 - tip * 30 - Math.abs(Math.sin(ph)) * 8 * tr;
  ellipse(ctx, 0, 0, 150, 16); ctx.fillStyle = 'rgba(20,20,40,.2)'; ctx.fill();
  // tail
  const wag = Math.sin(t * (o.wag ? 24 : 5)) * (o.wag ? .45 : .12);
  ctx.save(); ctx.translate(-105, bodyY - 12); ctx.rotate(-.8 + wag); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(28, -50, 8, -95); ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = C; ctx.stroke(); ctx.restore();
  const leg = (lx, phase, col) => {
    const sw = Math.sin(ph + phase), lift = Math.max(0, Math.cos(ph + phase));
    const fx = lx + sw * (20 * tr + 16 * tip), fy = -lift * (16 * tr + 46 * tip);
    line(ctx, lx, bodyY + 25, fx, fy - 10, 28, INK); line(ctx, lx, bodyY + 25, fx, fy - 10, 16, col);
    ellipse(ctx, fx + 8, fy - 8, 19, 10); fillStroke(ctx, col, 5);
  };
  leg(-50, Math.PI, Cd); leg(90, 0, Cd);
  // head position
  const hx = o.sniff ? 160 : 130, hy = o.sniff ? bodyY + 45 : bodyY - 80, hr = o.sniff ? .55 : 0;
  line(ctx, 70, bodyY - 10, hx - 15, hy + 12, 70, INK); line(ctx, 70, bodyY - 10, hx - 15, hy + 12, 56, C);
  ellipse(ctx, 0, bodyY, 120, 55); fillStroke(ctx, C, lw);
  ellipse(ctx, 10, bodyY + 22, 80, 22); ctx.fillStyle = 'rgba(255,235,200,.55)'; ctx.fill();
  ellipse(ctx, -40, bodyY - 20, 32, 20, -.3); ctx.fillStyle = 'rgba(120,70,30,.35)'; ctx.fill(); // patch
  leg(-80, 0, C); leg(60, Math.PI, C);
  line(ctx, hx - 50, hy + 30, hx - 30, hy + 56, 16, '#d8202f'); // collar
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(hr);
  if (o.front) { // looks straight into the camera
    ctx.scale(o.flip || 1, 1);
    for (const sd of [-1, 1]) { ellipse(ctx, sd * 52, 8, 20, 44, sd * -.25); fillStroke(ctx, Cd, lw); }
    circle(ctx, 0, 0, 58); fillStroke(ctx, C, lw);
    for (const sd of [-1, 1]) { circle(ctx, sd * 22, -10, 13); fillStroke(ctx, '#fff', 4); circle(ctx, sd * 22, -8, 7); ctx.fillStyle = INK; ctx.fill(); circle(ctx, sd * 20, -11, 2.5); ctx.fillStyle = '#fff'; ctx.fill(); line(ctx, sd * 12, -32, sd * 32, -36, 5); }
    ellipse(ctx, 0, 26, 30, 22); fillStroke(ctx, '#f0d2a8', 5); ellipse(ctx, 0, 15, 13, 9); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-10, 34); ctx.quadraticCurveTo(0, 42, 10, 34); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  } else {
    ellipse(ctx, 0, 0, 52, 47); fillStroke(ctx, C, lw);
    const tw = o.sniff ? Math.sin(t * 40) * 3 : 0;
    ellipse(ctx, 50 + tw, 16, 42, 26); fillStroke(ctx, '#e0b07a', lw);
    ellipse(ctx, 90 + tw, 8, 13, 10); ctx.fillStyle = INK; ctx.fill();
    line(ctx, 60, 34, 84, 30, 5);
    if (o.happy) { ctx.beginPath(); ctx.arc(18, -8, 10, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
    else if (o.sneaky) { line(ctx, 8, -10, 30, -12, 7); line(ctx, 6, -22, 32, -18, 5); }
    else { circle(ctx, 20, -10, 9); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 22, -13, 3); ctx.fillStyle = '#fff'; ctx.fill(); }
    ellipse(ctx, -20, 6, 18, 42, .35); fillStroke(ctx, Cd, lw); // floppy ear
    if (o.sniff) { for (let i = 0; i < 3; i++) { const f = (t * 3 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - f; ctx.beginPath(); ctx.arc(110 + f * 40, 8, 10 + f * 14, -.7, .7); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); } }
    if (o.worst) rookworst(ctx, 66, 58, .85, .08);
  }
  ctx.restore(); ctx.restore();
}
// big pot; returns the soup-surface centre [x, y]
function pot(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const col = o.col || '#8b96a6';
  for (const sd of [-1, 1]) { rrect(ctx, sd > 0 ? 160 : -205, -215, 45, 26, 12); fillStroke(ctx, '#3a3a44', 7); }
  const body = () => { ctx.beginPath(); ctx.moveTo(-170, -250); ctx.lineTo(170, -250); ctx.lineTo(160, -12); ctx.quadraticCurveTo(160, 0, 146, 0); ctx.lineTo(-146, 0); ctx.quadraticCurveTo(-160, 0, -160, -12); ctx.closePath(); };
  body(); ctx.fillStyle = col; ctx.fill();
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(95, -260, 90, 270); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-135, -230, 24, 210); ctx.restore();
  body(); fillStroke(ctx, null, 8);
  ellipse(ctx, 0, -250, 180, 40); fillStroke(ctx, '#5f6a7a', 8);
  ellipse(ctx, 0, -248, 160, 30); fillStroke(ctx, o.soup || '#8f9e3c', 5);
  const R = rng(7); ctx.fillStyle = 'rgba(70,80,20,.6)'; for (let i = 0; i < 14; i++) { const a = R() * TAU, d = Math.sqrt(R()); circle(ctx, Math.cos(a) * d * 135, -248 + Math.sin(a) * d * 22, 4 + R() * 4); ctx.fill(); }
  ctx.fillStyle = 'rgba(230,120,40,.8)'; for (let i = 0; i < 6; i++) { const a = R() * TAU, d = Math.sqrt(R()); circle(ctx, Math.cos(a) * d * 130, -248 + Math.sin(a) * d * 20, 5); ctx.fill(); }
  if (o.bubbles) for (let i = 0; i < 6; i++) { const f = (t * 1.6 + i * .37) % 1, bx = (R() - .5) * 230, r = 6 + 12 * Math.sin(f * Math.PI); ctx.save(); ctx.globalAlpha = o.bubbles; circle(ctx, bx, -250 + (R() - .5) * 20, r); fillStroke(ctx, '#a8b850', 3); ctx.restore(); }
  ctx.restore();
  return [x, y - 248 * s];
}
// wooden spoon standing in the soup: pivot on the surface, ang 0 = upright, + = tilted right
function spoon(ctx, x, y, len, ang, w = 26) {
  const ex = x + Math.sin(ang) * len, ey = y - Math.cos(ang) * len;
  line(ctx, x, y, ex, ey, w + 14, INK); line(ctx, x, y, ex, ey, w, '#d8a060');
  line(ctx, x - Math.cos(ang) * w * .2, y - Math.sin(ang) * w * .2, ex - Math.cos(ang) * w * .2, ey - Math.sin(ang) * w * .2, w * .25, 'rgba(255,240,200,.6)');
  ellipse(ctx, x, y + 3, w * 1.7, w * .55); fillStroke(ctx, '#7c8c32', 4);
}
// spoon held in a hand: handle from (x,y) towards ang, bowl at the far end with dripping soup
function spoonHeld(ctx, x, y, len, ang, t, w = 26) {
  const ex = x + Math.sin(ang) * len, ey = y - Math.cos(ang) * len;
  line(ctx, x + Math.sin(ang) * -40, y + Math.cos(ang) * 40, ex, ey, w + 14, INK); line(ctx, x + Math.sin(ang) * -40, y + Math.cos(ang) * 40, ex, ey, w, '#d8a060');
  ellipse(ctx, ex + Math.sin(ang) * 50, ey - Math.cos(ang) * 50, 58, 70, ang); fillStroke(ctx, '#d8a060', 8);
  ellipse(ctx, ex + Math.sin(ang) * 54, ey - Math.cos(ang) * 54, 46, 56, ang); fillStroke(ctx, '#8f9e3c', 4);
  for (let i = 0; i < 3; i++) { const f = (t * 1.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - f * .6; ellipse(ctx, ex - 40 + i * 30, ey + 10 + f * 420, 12, 18); fillStroke(ctx, '#8f9e3c', 4); ctx.restore(); }
}
function steam(ctx, x, y, w, h, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a * .7; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const f = (t * .5 + i / 4) % 1; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const v = k / 20, px = x + (i - 1.5) * w / 4 + Math.sin(v * 7 + t * 3 + i * 2) * 26 * v, py = y - v * h * (.6 + f * .6); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 22 * (1 - f * .5); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke(); }
  ctx.restore();
}
function certificate(ctx, x, y, s, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)) * s; ctx.scale(sc, sc); ctx.rotate(.03);
  rrect(ctx, -170, -125, 340, 250, 8); fillStroke(ctx, '#c8962a', 8); rrect(ctx, -148, -103, 296, 206, 4); fillStroke(ctx, '#fbf3dc', 5);
  text(ctx, 'IMMATERIEEL', 0, -55, 38, '#7a3a1a', INK, 0); text(ctx, 'ERFGOED', 0, -8, 50, '#c8202f', INK, 0);
  line(ctx, -100, 30, 100, 30, 3, 'rgba(0,0,0,.35)'); line(ctx, -80, 50, 80, 50, 3, 'rgba(0,0,0,.25)');
  line(ctx, 80, 60, 70, 115, 12, '#c8202f'); line(ctx, 100, 60, 112, 115, 12, '#c8202f'); circle(ctx, 90, 62, 26); fillStroke(ctx, '#ffd23a', 5); star5(ctx, 90, 62, 14, 0, '#ffb000');
  ctx.restore();
}
// paper grocery bag with a leek and the big sausage sticking out (no brand); tipped = lying on its side, sausage gone
function bag(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.tipped) { leek(ctx, -470, -40, .9, -1.45); circle(ctx, -430, -18, 18); fillStroke(ctx, '#f08a2a', 5); ctx.translate(-125, 0); ctx.rotate(-Math.PI / 2); ctx.translate(125, 0); }
  else { leek(ctx, -40, -250, 1, -.25); rookworst(ctx, 30, -270, 1.05, .25); }
  ctx.beginPath(); ctx.moveTo(-115, -230); ctx.lineTo(115, -230); ctx.lineTo(125, 0); ctx.lineTo(-125, 0); ctx.closePath(); fillStroke(ctx, '#c89c62', 7);
  ctx.beginPath(); for (let i = 0; i <= 12; i++) ctx.lineTo(-115 + i * 230 / 12, -230 + (i % 2 ? 14 : 0)); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, -60, -200, -70, -20, 4, 'rgba(0,0,0,.15)'); line(ctx, 60, -200, 70, -20, 4, 'rgba(0,0,0,.15)');
  ctx.restore();
}
function leek(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -18, -60, 36, 200, 16); fillStroke(ctx, '#f4f2e0', 6); ctx.beginPath(); ctx.moveTo(-18, -40); ctx.lineTo(-40, -170); ctx.lineTo(-5, -60); ctx.lineTo(10, -190); ctx.lineTo(18, -40); ctx.closePath(); fillStroke(ctx, '#4f9a3a', 6); ctx.restore(); }
function trotter(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -40, -110, 80, 150, 36); fillStroke(ctx, '#f2a8a0', 7); line(ctx, -20, -60, -10, -20, 5, 'rgba(200,100,100,.5)');
  for (const sd of [-1, 1]) { ellipse(ctx, sd * 20, 52, 20, 26); fillStroke(ctx, '#6a4a4a', 6); }
  ellipse(ctx, 0, -110, 40, 18); fillStroke(ctx, '#f8d0c8', 6); circle(ctx, 0, -110, 9); fillStroke(ctx, '#fff', 4); ctx.restore(); }
function ribs(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -120, -50, 240, 100, 30); fillStroke(ctx, '#c87a5a', 7); for (let i = 0; i < 4; i++) { const bx = -84 + i * 56; rrect(ctx, bx - 11, -70, 22, 140, 11); fillStroke(ctx, '#fbf3dc', 6); }
  ctx.fillStyle = 'rgba(150,60,40,.45)'; ctx.fillRect(-110, -10, 220, 14); ctx.restore(); }
// golden glittering gelatine strands rising from (x, y)
function gelThreads(ctx, x, y, w, h, t, a = 1, seed = 3) {
  if (a <= 0) return; const R = rng(seed); ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const ox = x + (i - 2.5) * w / 6, ph = R() * 6, sp = .7 + R() * .6; ctx.beginPath();
    for (let k = 0; k <= 24; k++) { const v = k / 24, px = ox + Math.sin(v * 8 + t * 4 * sp + ph) * 30 * (.4 + v), py = y - v * h; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(255,200,40,.35)'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#ffe680'; ctx.stroke();
    for (let j = 0; j < 3; j++) { const v = (t * .6 * sp + j / 3 + ph) % 1, px = ox + Math.sin(v * 8 + t * 4 * sp + ph) * 30 * (.4 + v), py = y - v * h; sparkle(ctx, px, py, 18 + 10 * Math.sin(t * 10 + i + j), 1 - v * .5); } }
  ctx.restore();
}
function gummyBear(ctx, x, y, s, col, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  for (const [bx, by, r] of [[-14, -40, 9], [14, -40, 9], [-24, 0, 11], [24, 0, 11], [-14, 30, 12], [14, 30, 12]]) { circle(ctx, bx, by, r); ctx.fill(); ctx.stroke(); }
  ellipse(ctx, 0, 8, 24, 30); ctx.fill(); ctx.stroke(); circle(ctx, 0, -26, 20); ctx.fill(); ctx.stroke();
  circle(ctx, -7, -28, 3); circle(ctx, 7, -28, 3); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill(); ellipse(ctx, -8, 0, 6, 12, .3); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); ctx.restore(); }
// clear candy bag full of gummy bears — no brand, no label
function candyBag(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-170, -230); ctx.lineTo(170, -230); ctx.quadraticCurveTo(190, 0, 170, 230); ctx.lineTo(-170, 230); ctx.quadraticCurveTo(-190, 0, -170, -230); ctx.closePath(); };
  body(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  const cols = ['#e83a3a', '#ffb020', '#4fc84a', '#ffe040', '#f07ac0', '#e83a3a', '#ff8a2a', '#4fc84a', '#ffe040', '#f07ac0', '#e83a3a', '#ffb020'];
  ctx.save(); body(); ctx.clip(); const R = rng(11); cols.forEach((c, i) => gummyBear(ctx, -110 + (i % 4) * 74 + (R() - .5) * 20, -140 + Math.floor(i / 4) * 120 + (R() - .5) * 20, 1.15, c, (R() - .5) * 1.2)); ctx.restore();
  body(); fillStroke(ctx, 'rgba(200,230,255,.25)', 8); line(ctx, -120, -190, -130, 160, 10, 'rgba(255,255,255,.7)');
  for (const yy of [-230, 230]) { rrect(ctx, -180, yy - 22, 360, 44, 6); fillStroke(ctx, '#e8f0f8', 6); for (let i = -160; i <= 160; i += 22) line(ctx, i, yy - 18, i, yy + 18, 3, 'rgba(0,0,0,.2)'); }
  ctx.restore(); }
function thermo(ctx, x, y, s, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -34, -300, 68, 560, 34); fillStroke(ctx, '#ffffff', 8); circle(ctx, 0, 290, 58); fillStroke(ctx, '#ff4a4a', 8);
  const top = lerp(-260, 200, k); rrect(ctx, -16, top, 32, 300 - top, 16); ctx.fillStyle = mixHex('#ff4a4a', '#4aa8ff', k); ctx.fill(); circle(ctx, 0, 290, 46); ctx.fill();
  for (let i = 0; i < 6; i++) line(ctx, 18, -240 + i * 80, 34, -240 + i * 80, 5);
  text(ctx, Math.round(lerp(90, 8, k)) + '°', 0, -360, 64, '#fff', INK, 12); ctx.restore(); }
function moon(ctx, x, y, r) { ctx.save(); const g = ctx.createRadialGradient(x, y, r * .8, x, y, r * 3); g.addColorStop(0, 'rgba(220,235,255,.55)'); g.addColorStop(1, 'rgba(220,235,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  circle(ctx, x, y, r); fillStroke(ctx, '#f6f2d8', r * .08); circle(ctx, x - r * .3, y - r * .2, r * .2); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fill(); circle(ctx, x + r * .35, y + r * .3, r * .14); ctx.fill(); ctx.restore(); }
function sun(ctx, x, y, r, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * .5); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); line(ctx, 0, r * 1.2, 0, r * 1.6, r * .14, '#ffb000'); } ctx.restore(); circle(ctx, x, y, r); fillStroke(ctx, '#ffd23a', r * .08); }
// kitchen: door left, certificate spot, window above the stove, counter + stove right.  mode: 'night' | 'warm' | 'morning'
const FL = 1560, CT = 1240, PX = 680; // floor line, counter top
function kitchenBg(ctx, t, o = {}) {
  const mode = o.mode || 'warm';
  ctx.fillStyle = '#f2e2bc'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let y = 780; y < CT; y += 66) for (let x = 440 + ((y / 66) % 2) * 33; x < 1200; x += 66) ctx.fillRect(x, y, 62, 62);
  ctx.fillStyle = '#a8744a'; ctx.fillRect(-W, FL, W * 3, H); for (let y = FL + 60; y < H + 400; y += 90) line(ctx, -W, y, W * 2, y, 4, 'rgba(0,0,0,.15)'); line(ctx, -W, FL, W * 2, FL, 6);
  // window with sky
  const wx = PX, wy = 560;
  rrect(ctx, wx - 170, wy - 190, 340, 360, 10); fillStroke(ctx, '#ffffff', 10);
  ctx.save(); rrect(ctx, wx - 150, wy - 170, 300, 320, 4); ctx.clip();
  const g = ctx.createLinearGradient(0, wy - 170, 0, wy + 150);
  if (mode === 'morning') { g.addColorStop(0, '#8ac8ff'); g.addColorStop(1, '#ffc890'); } else if (mode === 'warm') { g.addColorStop(0, '#7ab0e8'); g.addColorStop(1, '#c8e0f8'); } else { g.addColorStop(0, '#0e1838'); g.addColorStop(1, '#2a3a70'); }
  ctx.fillStyle = g; ctx.fillRect(wx - 150, wy - 170, 300, 320);
  if (mode === 'night') { const R = rng(5); for (let i = 0; i < 14; i++) { circle(ctx, wx - 150 + R() * 300, wy - 170 + R() * 300, 2 + R() * 2); ctx.fillStyle = '#fff'; ctx.fill(); } moon(ctx, o.moonX || wx - 40, o.moonY || wy - 60, 55); }
  if (mode === 'morning') sun(ctx, wx + 40, wy + 80, 60, t);
  ctx.restore(); rrect(ctx, wx - 150, wy - 170, 300, 320, 4); fillStroke(ctx, null, 7); line(ctx, wx, wy - 170, wx, wy + 150, 8, '#ffffff'); line(ctx, wx, wy - 170, wx, wy + 150, 2, 'rgba(0,0,0,.2)');
  // shelf with jars
  line(ctx, 880, 470, 1200, 470, 14, '#8a5a3a'); [[930, '#e8b040'], [1010, '#c84a3a'], [1100, '#6aa84a'], [1180, '#e8e0c8']].forEach(([jx, c]) => { rrect(ctx, jx - 30, 380, 60, 84, 10); fillStroke(ctx, c, 6); rrect(ctx, jx - 34, 370, 68, 20, 5); fillStroke(ctx, '#5a5a64', 5); });
  // door (left)
  if (o.door !== false) { rrect(ctx, 60, 740, 320, FL - 740, 6); fillStroke(ctx, '#7a5236', 10); ctx.fillStyle = mode === 'night' ? '#141a30' : '#5a4a3a'; ctx.fillRect(80, 760, 280, FL - 760); ctx.fillStyle = 'rgba(255,230,180,.12)'; ctx.fillRect(80, 760, 120, FL - 760); }
  certificate(ctx, 230, 590, .62, o.cert == null ? 1 : o.cert);
  // counter + stove
  rrect(ctx, 440, CT, 760, FL - CT, 4); fillStroke(ctx, '#b8784a', 8);
  for (const dx of [480, 900]) { rrect(ctx, dx, CT + 50, 160, FL - CT - 80, 8); fillStroke(ctx, '#c88a5a', 6); circle(ctx, dx + 80, CT + 90, 9); fillStroke(ctx, '#e8d8b0', 4); }
  rrect(ctx, 430, CT - 24, 780, 30, 6); fillStroke(ctx, '#e8e2d4', 8);
  rrect(ctx, PX - 165, CT - 14, 330, 16, 4); ctx.fillStyle = '#2a2a34'; ctx.fill();
  if (o.flame) for (let i = 0; i < 7; i++) { const fx = PX - 125 + i * 42, fh = 20 + Math.sin(t * 30 + i * 2) * 6; ctx.beginPath(); ctx.moveTo(fx - 9, CT - 12); ctx.quadraticCurveTo(fx, CT - 12 - fh * 2, fx + 9, CT - 12); ctx.fillStyle = '#4a8cff'; ctx.fill(); }
}
function nightGrade(ctx, k = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(95,115,190)'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; const g = ctx.createRadialGradient(540, 960, 400, 540, 960, 1200); g.addColorStop(0, 'rgba(0,0,20,0)'); g.addColorStop(1, 'rgba(0,0,30,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function moonBeam(ctx, x0, y0, x1, y1, w, a = .25) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = a; const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(200,220,255,1)'); g.addColorStop(1, 'rgba(200,220,255,0)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(x0 - 60, y0); ctx.lineTo(x0 + 60, y0); ctx.lineTo(x1 + w, y1); ctx.lineTo(x1 - w, y1); ctx.closePath(); ctx.fill(); ctx.restore(); }
function morningGrade(ctx, k = 1) { if (k <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,90,.7)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function labBg(ctx, t, c1 = '#e8f8ff', c2 = '#bfe6ff') { const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1300); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let x = -300; x < W + 300; x += 90) line(ctx, x, -300, x, H + 300, 3, 'rgba(60,140,200,.15)'); for (let y = -300; y < H + 300; y += 90) line(ctx, -300, y, W + 300, y, 3, 'rgba(60,140,200,.15)'); }
function stool2(ctx, x, top, bot) { rrect(ctx, x - 120, top, 240, 34, 10); fillStroke(ctx, '#c8945a', 7); line(ctx, x - 85, top + 34, x - 105, bot, 14); line(ctx, x + 85, top + 34, x + 105, bot, 14); line(ctx, x - 95, top + 150, x + 95, top + 150, 9); }
function hallwayBg(ctx, t) {
  ctx.fillStyle = '#dfe6c8'; ctx.fillRect(-W, -H, W * 3, H * 3); for (let x = -40; x < W + 80; x += 70) line(ctx, x, -100, x, FL, 10, 'rgba(120,150,90,.18)');
  ctx.fillStyle = '#b88a5a'; ctx.fillRect(-W, FL, W * 3, H); for (let x = -200; x < W + 200; x += 130) line(ctx, x, FL, x - 200 + (x - 540) * .4, H, 4, 'rgba(0,0,0,.15)'); line(ctx, -W, FL, W * 2, FL, 6);
  // front door with glass and mail slot
  rrect(ctx, 600, 560, 380, FL - 560, 6); fillStroke(ctx, '#2f5a8a', 10); rrect(ctx, 650, 620, 280, 300, 10); fillStroke(ctx, '#bfe2ff', 7); rrect(ctx, 700, 1060, 180, 34, 6); fillStroke(ctx, '#d8b84a', 6); circle(ctx, 640, 1140, 16); fillStroke(ctx, '#d8b84a', 5);
  rrect(ctx, 560, FL - 20, 460, 40, 10); fillStroke(ctx, '#8a6a3a', 6); // doormat
  // coat rack
  line(ctx, 120, 560, 440, 560, 18, '#7a5236'); for (const cx of [170, 280, 390]) circle(ctx, cx, 590, 12), fillStroke(ctx, '#7a5236', 5);
  ctx.beginPath(); ctx.moveTo(250, 590); ctx.lineTo(190, 900); ctx.lineTo(330, 900); ctx.closePath(); fillStroke(ctx, '#c84a3a', 8);
}

const B = [0, wd(7) - .1, wd(18) - .1, wd(22) - .1, wd(29) - .1, wd(38) - .1, wd(47) - .1, wd(57) - .1, wd(66) - .1, wd(75) - .1, wd(80) - .1, VO_DUR + .7];
const TIMCHEF = { hat: 'chef', apron: true };
const LABCOAT = { glasses: true, noZip: true, cols: { jacket: '#f4f6fa', jacketDk: '#d4d8e2' } };
const SANNEPJ = Object.assign({}, SANNE, { cols: Object.assign({}, SANNE.cols, { jacket: '#c8a0e0', jacketDk: '#a880c8', leg: '#c8a0e0' }) });
const T_BAM = wd(5) - .05;
// spoon angle in the hook / cooling: slow creaky rise in little steps, then a hard snap to upright
function creakAng(t, t0, t1, a0 = 1.05, a1 = .4) { const p = clamp((t - t0) / (t1 - t0)), st = p - Math.sin(p * TAU * 4) / (TAU * 4) * .9; return lerp(a0, a1, st) + Math.sin(t * 70) * .012 * (p > 0 && p < 1); }
const snapAng = (t, tb) => -.16 * Math.sin((t - tb) * 32) * Math.exp(-(t - tb) * 7);

// ===== 0. HOOK: dark kitchen, blue moonlight. A slanted spoon creaks upright... BAM! snaps straight. Zoom in: VANZELF?! =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const hit = hitK(t, T_BAM, .35);
  ctx.save(); const [sx, sy] = shake(t, 34 * hit, 3); ctx.translate(sx, sy);
  const zk = easeOut(clamp((t - T_BAM - .02) / .22)), z = lerp(1.75, 2.6, zk) + .03 * Math.sin(t * 2), fx = lerp(PX, PX + 15, zk), fy = lerp(920, 820, zk);
  ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-fx, -fy);
  kitchenBg(ctx, t, { mode: 'night', moonX: PX + 40, moonY: 470 });
  const [px, py] = pot(ctx, PX, CT, 1.0, t, { soup: '#7a8a34' });
  const ang = t < T_BAM ? creakAng(t, 0, T_BAM) : snapAng(t, T_BAM);
  spoon(ctx, px + 20, py, 300, ang, 26);
  ctx.restore();
  nightGrade(ctx, .45); moonBeam(ctx, 640, 0, 560, 1500, 380, .3);
  { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(560, 900, 60, 560, 900, 620); g.addColorStop(0, 'rgba(255,210,120,.55)'); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  // creak marks
  if (t < T_BAM) { const R = rng(Math.floor(t * 10)); ctx.save(); ctx.globalAlpha = .9; ctx.translate(330 + R() * 16, 700 + R() * 16); ctx.rotate(-.12 + (R() - .5) * .08); text(ctx, 'KRRR...', 0, 0, 96, '#ffd23a', INK, 16); ctx.restore(); }
  if (t > T_BAM && t < T_BAM + .35) { burst(ctx, 590, 980, 260 * easeOut(clamp((t - T_BAM) / .12)), 12, '#ffd23a', 4); text(ctx, 'BAM!', 590, 990, 120, '#d8202f', INK, 18); }
  if (t > wd(6) - .12) stampBig(ctx, 540, 430, 1.7, clamp((t - wd(6) + .12) / .12), 'VANZELF?!', '#d8202f');
  flash(ctx, hit * .6);
} });

// shared setting scene (shots 1–2): door left with Sanne, bag + sausage + dog bottom-left, Tim at the huge pot right
function settingScene(ctx, lt, t, o) {
  kitchenBg(ctx, t, { mode: 'warm', flame: 1, cert: o.cert });
  const [px, py] = pot(ctx, PX, CT, 1.12, t, { bubbles: 1 });
  steam(ctx, px, py - 20, 300, 420, t, .9);
  // Sanne watches from the doorway
  drawGuy(ctx, Object.assign({ x: 225, y: FL - 10, s: 600, arms: FOLD, face: o.sanneFace || { eyes: 'half', mouth: 'flat', turn: .4, look: [1, .2], browOne: 1 } }, SANNE));
  // spoon in the pot
  if (o.spoon != null) spoon(ctx, px + 10, py, 300, o.spoon, 26);
  // bag + dog
  bag(ctx, 270, 1830, 1.1, {});
  if (o.dogX != null) dog(ctx, o.dogX, 1850, 1.15, t, Object.assign({ flip: -1 }, o.dog));
  // Tim
  drawGuy(ctx, Object.assign({ x: o.timX, y: 1800, s: 860, arms: o.timArms, face: o.timFace }, TIMCHEF));
}
// ===== 1. SETTING: warm kitchen with steam. Tim drops the bag (sausage!), the dog sniffs it and stares into the camera, the spoon tips over =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.18, 1.23, B[2] - B[1], 540, 1750);
  const walk = ease(clamp((lt - .1) / .55)), timX = lerp(540, 840, walk), step = walk > 0 && walk < 1;
  const tSp = wd(15) - .05, spOn = t > tSp, fall = easeIn(clamp((t - tSp - .3) / .55));
  const dogIn = easeOut(clamp((lt - .15) / .6)), dogX = lerp(-200, 540, dogIn), look = t > wd(12) - .1 && t < wd(14) + .45;
  settingScene(ctx, lt, t, {
    cert: clamp((t - wd(10) + .1) / .3),
    spoon: spOn ? lerp(0, 1.12, fall) + (fall >= 1 ? Math.sin((t - tSp - .85) * 30) * .04 * Math.exp(-(t - tSp - .85) * 6) : 0) : null,
    dogX, dog: { trot: dogIn < 1 ? 1 : 0, sniff: dogIn >= 1 && !look, front: look, wag: look },
    timX: timX, timArms: spOn && fall < .2 ? { L: [-.3, -.85, 1], R: [.1, -.43, 'hip'] } : (step ? { L: [-.14, -.4], R: [.14, -.4] } : { L: [-.1, -.43, 'hip'], R: [.1, -.43, 'hip'] }),
    timFace: { eyes: fall > .6 ? 'wide' : 'happy', mouth: fall > .6 ? 'o' : 'grin', turn: -.45, look: [-1, -.3], browUp: fall > .6 },
  });
  ctx.restore();
  if (t > wd(10) - .1) label(ctx, 'NEDERLANDS ERFGOED', 540, 260, 58, clamp((t - wd(10) + .1) / .25), '#fff', '#c8202f');
  if (look) { const k = clamp((t - wd(12) + .1) / .15); ctx.save(); ctx.globalAlpha = k; text(ctx, '!', 400, 1500, 110, '#ffd23a', INK, 14); ctx.restore(); }
  if (spOn && fall > 0 && fall < 1) text(ctx, 'plof...', 380, 760, 60, '#fff', INK, 10);
  grade3(ctx, 'warm');
} });

// ===== 2. Sanne, deadpan from the doorway: "Dat is soep, Tim." =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.translate(480, 1450); ctx.scale(1.28, 1.28); ctx.translate(-480, -1450);
  settingScene(ctx, lt, t, {
    spoon: 1.12, dogX: 540, dog: { sniff: true },
    sanneFace: { eyes: 'half', mouth: talk(t, 18, 21) ? 'open' : 'flat', turn: .4, look: [1, .1], browOne: 1 },
    timX: 840, timArms: { L: [-.125, -.375], R: [.125, -.375] }, timFace: { eyes: 'normal', mouth: 'wavy', turn: -.4, look: [-1, 0], browAng: -.2 },
  });
  grade3(ctx, 'warm');
} });

// ===== 3. Tim fishes out the dripping spoon and holds it up: how do they get it upright? =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(540, 1100); ctx.scale(1.6, 1.6); ctx.translate(-700, -900); kitchenBg(ctx, t, { mode: 'warm', door: false }); ctx.restore();
  steam(ctx, 950, 1500, 300, 600, t, .6);
  const up = backOut(clamp(lt / .35)), s = 1500, X = 470, Y = 2120;
  const hands = drawGuy(ctx, Object.assign({ x: X, y: Y, s, arms: { L: [-.125, -.375], R: [lerp(.2, .24, up), lerp(-.45, -.95, up), 1] }, face: { eyes: 'normal', mouth: talk(t, 22, 28) ? 'open' : 'wavy', turn: .3, look: [1, -1], browUp: 1 } }, TIMCHEF));
  const hx = X + hands.R[0] * s, hy = Y + hands.R[1] * s;
  spoonHeld(ctx, hx, hy, 300, .18 + Math.sin(t * 3) * .04, t);
  circle(ctx, hx, hy, .029 * s); fillStroke(ctx, '#ffffff', .013 * s);
  questionMark(ctx, 150, 760, 1.0, clamp((t - wd(22)) / .25), t);
  if (t > wd(28) - .05) stampBig(ctx, 760, 330, 1.2, clamp((t - wd(28) + .05) / .12), 'RECHTOP?', '#2f63c9');
  grade3(ctx, 'warm');
} });

// ===== 4. LAB LIGHT: trotters and ribs plop into the pot =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 600, 1300);
  labBg(ctx, t);
  const [px, py] = pot(ctx, 660, 1720, 1.65, t, { bubbles: 1 });
  steam(ctx, px, py - 20, 360, 300, t, .5);
  drawGuy(ctx, Object.assign({ x: 170, y: 1880, s: 900, arms: { L: [-.125, -.375], R: [.22, -.8] }, face: { eyes: 'happy', mouth: talk(t, 29, 37) ? 'open' : 'smile', turn: .5, look: [1, .3] } }, LABCOAT));
  const drop = (t0, draw) => { const k = (t - t0) / .28; if (k < 0) return; const y = k < 1 ? lerp(-200, py + 20, easeIn(k)) : py + 30 + Math.sin((t - t0) * 9) * 8; ctx.save(); if (k >= 1) { ctx.beginPath(); ctx.rect(-300, -300, W + 600, py + 40 + 300); ctx.clip(); } draw(y, k); ctx.restore();
    const sk = (t - t0 - .28) / .45; if (sk > 0 && sk < 1) { for (let i = 0; i < 9; i++) { const a = -Math.PI * (.1 + .8 * i / 8), d = 260 * easeOut(sk); circle(ctx, px + Math.cos(a) * d * 1.3, py + Math.sin(a) * d + sk * sk * 300, 20 * (1 - sk)); fillStroke(ctx, '#8f9e3c', 4); } } };
  const t1 = wd(35) - .2, t2 = wd(37) - .2;
  drop(t1, y => { trotter(ctx, px - 140, y, 1.4, -.3); trotter(ctx, px - 20, y - 50, 1.4, .2); });
  drop(t2, y => { ribs(ctx, px + 150, y, 1.35, .35); });
  if (t > t1 + .25) label(ctx, 'VARKENSPOOTJES', 540, 330, 66, clamp((t - t1 - .25) / .25), '#fff', '#e0607a');
  if (t > t2 + .25) label(ctx, 'KRABBETJES', 540, 480, 66, clamp((t - t2 - .25) / .25), '#fff', '#c8783a');
  if (t < wd(35) - .2) label(ctx, 'HET GEHEIM', 540, 330, 70, clamp((lt - .1) / .25), '#ffd23a', INK);
  flash(ctx, Math.max(hitK(t, t1 + .28, .15), hitK(t, t2 + .28, .15)) * .35);
} });

// ===== 5. gelatine glitter rises; split screen: snert = gummy bears (same stuff) =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const tS = wd(42) - .12, sk = ease(clamp((t - tS) / .3)), split = lerp(W, 540, sk);
  // left: the pot with glitter
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, split, H); ctx.clip();
  const cx = lerp(540, 270, sk), sc = lerp(1.3, .8, sk);
  labBg(ctx, t); const [px, py] = pot(ctx, cx, 1800, sc, t, { bubbles: 1 });
  gelThreads(ctx, px, py - 10, 300 * sc / 1.3, lerp(900, 800, sk), t, clamp((t - wd(40) + .3) / .3));
  ctx.restore();
  // right: candy bag with the same glitter
  if (sk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(split, 0, W - split, H); ctx.clip(); labBg(ctx, t, '#fff0f6', '#ffc8e0');
    const bx = split + 270; candyBag(ctx, bx, 1500, .95, t); gelThreads(ctx, bx, 1270, 260, 700, t + 1, clamp((t - wd(43)) / .3), 9); ctx.restore();
    line(ctx, split, 0, split, H, 14, INK); line(ctx, split, 0, split, H, 6, '#fff');
    if (t > wd(43) - .05) { const k = backOut(clamp((t - wd(43) + .05) / .2)); ctx.save(); ctx.translate(split, 980); ctx.scale(k, k); circle(ctx, 0, 0, 90); fillStroke(ctx, '#ffd23a', 10); text(ctx, '=', 0, -6, 150, INK, INK, 0); ctx.restore(); }
    label(ctx, 'SNERT', 270, 1520, 56, sk, '#fff', '#5a8a2a'); label(ctx, 'SNOEP', 810, 1780, 56, sk, '#fff', '#e0607a'); }
  if (t > wd(40) - .1) label(ctx, 'GELATINE', sk > 0 ? 540 : 540, 330, 80, clamp((t - wd(40) + .1) / .25), '#7a4a00', '#ffd84a');
  if (t > wd(43) - .05) stampBig(ctx, 540, 520, 1.15, clamp((t - wd(43) + .05) / .12), 'HETZELFDE SPUL', '#d8202f');
} });

// ===== 6. cooling timelapse under the moon: thermometer drops, soup stiffens, the spoon rises like in the hook =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  const dur = B[7] - B[6], p = clamp(lt / dur);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1838'); g.addColorStop(1, '#3a4a8a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = rng(3); for (let i = 0; i < 40; i++) { circle(ctx, R() * W, R() * 1100, 2 + R() * 3); ctx.fillStyle = `rgba(255,255,255,${.4 + .6 * Math.abs(Math.sin(t * 3 + i))})`; ctx.fill(); }
  moon(ctx, lerp(880, 220, p), 330 - Math.sin(p * Math.PI) * 120, 90);
  ctx.fillStyle = '#2a3260'; ctx.fillRect(0, 1700, W, 300); line(ctx, 0, 1700, W, 1700, 8);
  const stiff = clamp((t - wd(48)) / (wd(56) - wd(48)));
  const [px, py] = pot(ctx, 600, 1780, 1.35, t, { soup: mixHex('#8f9e3c', '#6a7a26', stiff), bubbles: 1 - stiff });
  steam(ctx, px, py - 20, 320, 400, t, .8 * (1 - p * 1.4));
  const tUp = wd(50) - .1, tSnap = wd(53) + .1;
  const ang = t < tUp ? 1.08 + Math.sin(t * 2) * .01 : t < tSnap ? creakAng(t, tUp, tSnap, 1.08, .35) : snapAng(t, tSnap);
  spoon(ctx, px + 20, py, 360, ang, 30);
  thermo(ctx, 150, 1050, .95, ease(p));
  if (t > wd(50) - .1) label(ctx, 'STIJF!', 760, 620, 80, clamp((t - wd(50) + .1) / .25), '#fff', '#2f63c9');
  if (t > tSnap) { burst(ctx, px + 20, py - 380, 90 * hitK(t, tSnap, .4), 10, '#ffd23a', 2); for (let i = 0; i < 4; i++) sparkle(ctx, px + 20 + Math.cos(t * 3 + i * 1.6) * 120, py - 300 + Math.sin(t * 3 + i * 1.6) * 80, 24, .9); }
  text(ctx, 'AFKOELEN', 540, 1840, 60, '#bfe2ff', INK, 12);
  flash(ctx, hitK(t, tSnap, .2) * .4);
} });

// ===== 7. "pas echt snert na een nacht": fresh pot (spoon tips) vs. after one night (spoon stands, crown) =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  burstBg(ctx, t, '#ffd23a', '#ffb000', 540, 1100, .5);
  const [p1x, p1y] = pot(ctx, 280, 1720, 1.0, t, { bubbles: 1 });
  steam(ctx, p1x, p1y - 10, 200, 260, t, .7);
  spoon(ctx, p1x, p1y, 290, easeIn(clamp((t - B[7] - .35) / .5)) * 1.1, 22);
  const tUp = wd(62) - .1;
  const [p2x, p2y] = pot(ctx, 800, 1720, 1.0, t, { soup: '#6a7a26' });
  spoon(ctx, p2x, p2y, 290, t < tUp ? 1.1 : snapAng(t, tUp), 22);
  if (t > tUp) { const k = backOut(clamp((t - tUp) / .25)); ctx.save(); ctx.translate(p2x, p2y - 360); ctx.scale(k, k); ctx.beginPath(); ctx.moveTo(-60, 30); ctx.lineTo(-70, -40); ctx.lineTo(-30, -5); ctx.lineTo(0, -55); ctx.lineTo(30, -5); ctx.lineTo(70, -40); ctx.lineTo(60, 30); ctx.closePath(); fillStroke(ctx, '#ffd84a', 8); ctx.restore();
    for (let i = 0; i < 5; i++) sparkle(ctx, p2x + Math.cos(t * 2 + i * 1.3) * 170, p2y - 160 + Math.sin(t * 2 + i * 1.3) * 120, 26, .9); }
  label(ctx, 'VERS', 280, 840, 64, clamp((lt - .05) / .25), '#fff', '#5a8a2a');
  if (t > wd(63) - .1) label(ctx, 'NA 1 NACHT', 800, 840, 64, clamp((t - wd(63) + .1) / .25), '#fff', '#2f63c9');
  // red X and green check
  const xk = clamp((t - B[7] - .9) / .2); if (xk > 0) { ctx.save(); ctx.globalAlpha = xk; line(ctx, 210, 1080, 370, 1240, 26, '#d8202f'); line(ctx, 370, 1080, 210, 1240, 26, '#d8202f'); ctx.restore(); }
  const ck = clamp((t - wd(65)) / .2); if (ck > 0) { ctx.save(); ctx.globalAlpha = ck; ctx.beginPath(); ctx.moveTo(700, 1150); ctx.lineTo(770, 1220); ctx.lineTo(900, 1060); ctx.lineWidth = 46; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 28; ctx.strokeStyle = '#2fb04a'; ctx.stroke(); ctx.restore(); }
  if (t > tUp) stampBig(ctx, 540, 420, 1.4, clamp((t - tUp) / .12), 'ECHTE SNERT', '#2f8048');
  flash(ctx, hitK(t, tUp, .18) * .4);
} });

// ===== 8. the night watch: Tim in pyjamas on a stool with coffee; clock 23:00 → 03:00 → 07:00, eye bags grow; at 03:00 the dog sneaks off to the hall =====
const T3 = wd(71) - .05, T7 = we(74) + .35;
SHOTS.push({ start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
  const ph = t < T3 ? 0 : t < T7 ? 1 : 2;
  cam(ctx, lt, 1.08, 1.12, B[9] - B[8], 540, 1600);
  kitchenBg(ctx, t, { mode: ph < 2 ? 'night' : 'morning', moonX: ph ? PX - 60 : PX + 80, moonY: ph ? 470 : 600 });
  const [px, py] = pot(ctx, PX, CT, 1.0, t, {});
  spoon(ctx, px + 10, py, 280, 1.08 - ph * .12, 26);
  // the dog sneaks to the hallway behind Tim at 03:00
  if (ph === 1) { const k = clamp((t - T3) / (T7 - T3)); dog(ctx, lerp(560, 140, k), 1720, 1.05, t, { flip: -1, tiptoe: 1, sneaky: true }); }
  const DY = 230;
  ctx.save(); ctx.translate(0, DY); stool2(ctx, 880, SEAT - 110, SEAT + 20);
  const hands = drawGuy(ctx, Object.assign(sitFront(880, 700, { arms: { L: [-.15, -.58, -1], R: [.04, -.39, -1] }, bags: [.15, .6, 1][ph], face: { eyes: ['wide', 'half', 'half'][ph], mouth: ph === 1 ? 'flat' : 'wavy', turn: -.4, look: [-1, -.8], browAng: ph === 1 ? .1 : -.1 }, headTilt: ph === 1 ? -.1 : 0 }), PJ));
  const s = 700, oy = SEAT - 110 + .39 * s; mug(ctx, 880 + hands.L[0] * s - 10, oy + hands.L[1] * s - 10, 1.6);
  ctx.restore();
  const flipK = Math.max(hitK(t, T3, .25), hitK(t, T7, .25));
  ctx.save(); ctx.translate(250, 330); const sc = 1 + flipK * .3; ctx.scale(sc, sc); digiClock(ctx, 0, 0, .75, ['23:00', '03:00', '07:00'][ph]); ctx.restore();
  if (ph < 2) { nightGrade(ctx, .85); moonBeam(ctx, PX, 380, 560, 1700, 300, .18); } else morningGrade(ctx, 1);
  if (ph === 1) { ctx.save(); ctx.globalAlpha = .9; text(ctx, 'sluip...', 330, 1500, 56, '#cfe0ff', INK, 9); ctx.restore(); }
  flash(ctx, flipK * .35);
} });

// ===== 9. 07:00 — the spoon stands! Tim jumps and cheers; sleepy Sanne shuffles in and looks into the pot =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.12, B[10] - B[9], 600, 1600);
  kitchenBg(ctx, t, { mode: 'morning' });
  const [px, py] = pot(ctx, PX, CT, 1.0, t, { soup: '#6a7a26' });
  spoon(ctx, px + 10, py, 280, snapAng(t, B[9] - .05), 26);
  for (let i = 0; i < 5; i++) sparkle(ctx, px + 10 + Math.cos(t * 2.5 + i * 1.25) * 150, py - 170 + Math.sin(t * 2.5 + i * 1.25) * 110, 26, .9);
  const tS = wd(77) - .45, sIn = ease(clamp((t - tS) / .45));
  if (sIn > 0) drawGuy(ctx, Object.assign({ x: lerp(-120, 360, sIn), y: 1720, s: 760, headTilt: .12, arms: FOLD, face: { eyes: t > wd(78) - .05 ? 'half' : 'closed', mouth: talk(t, 77, 80) ? 'open' : (t < wd(77) ? 'o' : 'flat'), turn: t > wd(78) - .05 ? -.3 : .5, look: t > wd(78) - .05 ? [-1, 0] : [1, -.3] } }, SANNEPJ));
  const j = Math.abs(Math.sin((t - B[9]) * 9)) * 120 * clamp(1 - (t - wd(76)) / 1.4);
  drawGuy(ctx, Object.assign({ x: 860, y: 1800 - j, s: 820, bags: 1, arms: GP.cheer, face: { eyes: 'happy', mouth: talk(t, 75, 76) ? 'open' : 'grin', turn: -.3, look: [-1, -.5] } }, PJ));
  for (let i = 0; i < 18; i++) { const R = rng(i + 1), f = (t - B[9]) * (.6 + R() * .5), cx = 640 + (R() - .5) * 900, cy = 300 + f * 700 + R() * 300; if (cy < 1900) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 5 + i); ctx.fillStyle = ['#ffd23a', '#ff5a7a', '#4ac8ff', '#6ad85a'][i % 4]; ctx.fillRect(-12, -7, 24, 14); ctx.restore(); } }
  if (t > wd(75) - .05) stampBig(ctx, 540, 420, 1.5, clamp((t - wd(75) + .05) / .12), 'HIJ STAAT!', '#2f8048');
  morningGrade(ctx, .8);
  flash(ctx, hitK(t, wd(75) - .05, .2) * .4);
} });

// ===== 10. HARD CUT to the hallway: the bag lies tipped over, the dog trots off with the sausage =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.0, .6, 540, 1500);
  hallwayBg(ctx, t);
  bag(ctx, 1000, 1700, 1.0, { tipped: true });
  const k = clamp(lt / 1.1), x = lerp(780, 400, easeOut(k)), stop = k >= 1;
  dog(ctx, x, 1730, 1.45, t, { flip: -1, trot: stop ? 0 : 1, happy: true, wag: true, worst: true });
  ctx.save(); ctx.globalAlpha = clamp((lt - .3) / .2); note8(ctx, x - 60 + Math.sin(t * 6) * 10, 1250, 1.3); note8(ctx, x + 60, 1170 + Math.sin(t * 6 + 1) * 10, 1.0); ctx.restore();
  morningGrade(ctx, .7);
} });
