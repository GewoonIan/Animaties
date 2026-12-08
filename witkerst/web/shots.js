// ---------- shot list: "Waarom krijgen we nooit meer een witte kerst?" (Tim + Sanne; one voice, speaker-coloured captions) ----------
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


// ---------- props for the witte-kerst reel (no KNMI logo: just a plain sign) ----------
const METEO = { glasses: true, noZip: true, hat: 'beanie', capCol: '#2f63c9', cols: { jacket: '#f2c230', jacketDk: '#d0a21a', hair: '#6a4a2a', hairDk: '#4a3018' } };
function snowFall(ctx, t, n, area, seed = 3, size = 1, speed = 120) { const [x0, y0, x1, y1] = area, R = rng(seed), h = y1 - y0; ctx.save(); ctx.fillStyle = '#ffffff';
  for (let i = 0; i < n; i++) { const bx = x0 + R() * (x1 - x0), ph = R(), r = (3 + R() * 5) * size, y = y0 + ((ph * h + t * speed * (.7 + R() * .6)) % h), x = bx + Math.sin(t * 2 + i) * 12; circle(ctx, x, y, r); ctx.fill(); } ctx.restore(); }
function snowVillage(ctx, x, y, w, h, t) { // the scene printed on the christmas card
  ctx.save(); rrect(ctx, x, y, w, h, 10); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#24345e'); g.addColorStop(1, '#5a6fa8'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  circle(ctx, x + w * .8, y + h * .18, h * .07); ctx.fillStyle = '#fff6d0'; ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(x, y + h * .7); ctx.quadraticCurveTo(x + w * .3, y + h * .55, x + w * .6, y + h * .68); ctx.quadraticCurveTo(x + w * .85, y + h * .78, x + w, y + h * .62); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  [[.22, .66, 1], [.45, .7, .8], [.7, .72, 1.1]].forEach(([u, v, s]) => { const hx = x + w * u, hy = y + h * v, hw = w * .12 * s; ctx.fillStyle = '#c8705a'; ctx.fillRect(hx - hw / 2, hy - hw * .8, hw, hw * .8); ctx.beginPath(); ctx.moveTo(hx - hw * .65, hy - hw * .75); ctx.lineTo(hx, hy - hw * 1.35); ctx.lineTo(hx + hw * .65, hy - hw * .75); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.fillStyle = '#ffd84a'; ctx.fillRect(hx - hw * .15, hy - hw * .5, hw * .3, hw * .3); });
  for (const [u, v] of [[.08, .62], [.92, .58], [.35, .62]]) { ctx.fillStyle = '#2f6a4a'; ctx.beginPath(); ctx.moveTo(x + w * u - 22, y + h * v); ctx.lineTo(x + w * u, y + h * v - 70); ctx.lineTo(x + w * u + 22, y + h * v); ctx.fill(); }
  snowFall(ctx, t, 60, [x, y, x + w, y + h], 7, 1, 90); ctx.restore(); rrect(ctx, x, y, w, h, 10); fillStroke(ctx, null, 7);
}
function xmasCard(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -340, 520, 680, 16); fillStroke(ctx, '#c8202f', 9); snowVillage(ctx, -225, -305, 450, 500, t); text(ctx, 'Witte Kerst!', 0, 268, 58, '#fff6d0', INK, 8, 'Poppins', 700); ctx.restore(); }
// window: the outside is drawn by `outside` (clipped)
function windowPane(ctx, x, y, w, h, outside) { ctx.save(); rrect(ctx, x, y, w, h, 8); ctx.clip(); outside(); ctx.restore(); rrect(ctx, x, y, w, h, 8); fillStroke(ctx, null, 22, '#f4f1ea'); rrect(ctx, x, y, w, h, 8); fillStroke(ctx, null, 6); line(ctx, x + w / 2, y, x + w / 2, y + h, 16, '#f4f1ea'); line(ctx, x, y + h / 2, x + w, y + h / 2, 16, '#f4f1ea'); rrect(ctx, x - 40, y + h, w + 80, 36, 6); fillStroke(ctx, '#f4f1ea', 7); }
function rainyOutside(ctx, t, x, y, w, h, heavy = 1) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#6a7480'); g.addColorStop(1, '#8a949e'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#5a7050'; ctx.fillRect(x, y + h * .78, w, h * .22); roofsMini(ctx, x, y + h * .78, w); rain(ctx, t, { n: 70 * heavy, area: [x - 50, y - 50, x + w + 100, y + h + 50], col: 'rgba(220,232,245,.8)', width: 4, len: 50 });
  for (let i = 0; i < 6; i++) { const R = rng(i + 3); const dx = x + R() * w, dy = y + ((R() * h + t * 140) % h); line(ctx, dx, dy - 40, dx, dy, 5, 'rgba(230,240,255,.55)'); circle(ctx, dx, dy, 8); ctx.fillStyle = 'rgba(230,240,255,.6)'; ctx.fill(); } }
function roofsMini(ctx, x, by, w) { ctx.fillStyle = '#5e6670'; for (let i = 0; i < 5; i++) { const hx = x + i * w / 4.5, hw = w / 5; ctx.fillRect(hx, by - 90, hw, 90); ctx.beginPath(); ctx.moveTo(hx - 8, by - 90); ctx.lineTo(hx + hw / 2, by - 150); ctx.lineTo(hx + hw + 8, by - 90); ctx.fill(); } }
function curtain(ctx, x, y, w, h, open, side) { // side -1 left curtain, 1 right; open 0..1
  const cw = lerp(w / 2 + 40, 90, ease(open)); ctx.save(); const x0 = side < 0 ? x - 40 : x + w + 40 - cw;
  ctx.beginPath(); ctx.moveTo(x0, y - 60); ctx.lineTo(x0 + cw, y - 60); for (let i = 0; i <= 6; i++) { const yy = y - 60 + i * (h + 120) / 6; ctx.lineTo(x0 + (side < 0 ? cw : 0) + Math.sin(i * 1.7) * 10 * open, yy); } ctx.lineTo(x0 + (side < 0 ? 0 : cw), y + h + 60); ctx.closePath(); fillStroke(ctx, '#b8282f', 7);
  for (let i = 1; i < 4; i++) line(ctx, x0 + cw * i / 4, y - 50, x0 + cw * i / 4, y + h + 50, 4, 'rgba(0,0,0,.2)'); ctx.restore(); line(ctx, x - 80, y - 62, x + w + 80, y - 62, 12, '#7a5a3a'); }
function sled(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-170, 30); ctx.lineTo(150, 30); ctx.quadraticCurveTo(205, 30, 200, -20); ctx.lineWidth = 12; ctx.strokeStyle = '#c8202f'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  for (const sx of [-110, 0, 100]) line(ctx, sx, -14, sx, 30, 8, '#8a5a3a');
  for (let i = 0; i < 4; i++) { rrect(ctx, -160, -34 + i * 0, 330, 22, 6); } rrect(ctx, -160, -36, 320, 26, 7); fillStroke(ctx, '#c8945a', 6); line(ctx, -50, -36, -50, -10, 3, 'rgba(0,0,0,.25)'); line(ctx, 60, -36, 60, -10, 3, 'rgba(0,0,0,.25)'); ctx.restore(); }
function thermometer(ctx, x, y, s, deg, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -36, -300, 72, 300, 36); fillStroke(ctx, '#ffffff', 7); circle(ctx, 0, 20, 52); fillStroke(ctx, '#e8202f', 7);
  const lv = clamp((deg + 10) / 40) * 260 * k; ctx.fillStyle = '#e8202f'; ctx.fillRect(-14, -lv, 28, lv + 10); for (let i = 0; i < 6; i++) line(ctx, 14, -40 - i * 44, 30, -40 - i * 44, 4); ctx.restore(); }
function sofa(ctx, x, y) { rrect(ctx, x - 240, y - 210, 480, 150, 40); fillStroke(ctx, '#5a8ab0', 8); rrect(ctx, x - 270, y - 110, 540, 110, 30); fillStroke(ctx, '#6a9ac0', 8); rrect(ctx, x - 300, y - 170, 80, 170, 30); fillStroke(ctx, '#5a8ab0', 8); rrect(ctx, x + 220, y - 170, 80, 170, 30); fillStroke(ctx, '#5a8ab0', 8); }
function coolGrade(ctx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(90,150,255,.5)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function nightGrade(ctx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,90,170,.75)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function greyGrade(ctx) { grade5(ctx, 'grey'); }
// the measuring field: grass, fence, plain sign, white louvred thermometer hut, rain gauge, a ruler. snow 0..1 whitens it
function field(ctx, t, snow = 0, o = {}) {
  const sky = o.night ? ['#141c3a', '#2a3a6a'] : o.grey ? ['#a8b0b8', '#c8ccd0'] : ['#8ac8f0', '#d8ecf8'];
  const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1500);
  ctx.fillStyle = '#4a9a4a'; ctx.fillRect(-300, 1050, W + 600, 1300); ctx.fillStyle = '#3e8a40'; for (let i = 0; i < 160; i++) { const R = rng(i); const gx = -200 + R() * 1500, gy = 1070 + R() * 900; ctx.beginPath(); ctx.moveTo(gx - 6, gy); ctx.lineTo(gx, gy - 24); ctx.lineTo(gx + 6, gy); ctx.fill(); }
  if (snow > 0) { ctx.save(); ctx.globalAlpha = snow; ctx.fillStyle = '#f6f9ff'; ctx.fillRect(-300, 1050, W + 600, 1300); ctx.fillStyle = 'rgba(180,200,230,.5)'; for (let i = 0; i < 12; i++) { ellipse(ctx, (i * 173) % 1200, 1150 + (i * 97) % 700, 120, 18); ctx.fill(); } ctx.restore(); }
  for (let x = -40; x < W + 60; x += 120) { line(ctx, x, 1060, x, 960, 10, '#d8c8a8'); } line(ctx, -60, 985, W + 60, 985, 6, '#d8c8a8'); line(ctx, -60, 1030, W + 60, 1030, 6, '#d8c8a8');
  // thermometer hut
  ctx.save(); ctx.translate(o.hutX || 720, 1180); line(ctx, -70, 0, -70, -210, 10); line(ctx, 70, 0, 70, -210, 10); rrect(ctx, -110, -420, 220, 220, 6); fillStroke(ctx, '#ffffff', 7); for (let i = 0; i < 7; i++) line(ctx, -95, -395 + i * 28, 95, -395 + i * 28, 4, 'rgba(0,0,0,.25)'); ctx.beginPath(); ctx.moveTo(-130, -420); ctx.lineTo(0, -480); ctx.lineTo(130, -420); ctx.closePath(); fillStroke(ctx, '#ffffff', 7); ctx.restore();
  // rain gauge + ruler
  ctx.save(); ctx.translate(o.gaugeX || 420, 1250); rrect(ctx, -34, -120, 68, 120, 10); fillStroke(ctx, '#c8d0d8', 6); ellipse(ctx, 0, -120, 34, 10); fillStroke(ctx, '#8a949e', 5); ctx.restore();
  ctx.save(); ctx.translate(o.rulerX || 560, 1330); rrect(ctx, -14, -170, 28, 170, 4); fillStroke(ctx, '#ffd84a', 5); for (let i = 1; i < 7; i++) line(ctx, -14, -i * 24, 0, -i * 24, 3); ctx.restore();
  if (o.sign !== false) { ctx.save(); ctx.translate(o.signX || 230, 1120); line(ctx, -80, 0, -80, -150, 12, '#7a5a3a'); line(ctx, 80, 0, 80, -150, 12, '#7a5a3a'); rrect(ctx, -170, -290, 340, 160, 10); fillStroke(ctx, '#ffffff', 8); text(ctx, 'WEERSTATION', 0, -238, 40, INK, INK, 0); text(ctx, 'DE BILT', 0, -180, 50, '#2f63c9', INK, 0); ctx.restore(); }
}
function sprout(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const h = 160 * ease(clamp(k)); ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-20, -h * .6, 6 + Math.sin(k * 3) * 10, -h); ctx.quadraticCurveTo(2, -h * .5, 14, 0); ctx.closePath(); fillStroke(ctx, '#4aba4a', 6); ctx.restore(); }
function clipboard(ctx, x, y, s, stamp, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -150, -200, 300, 400, 14); fillStroke(ctx, '#c98b4a', 8); rrect(ctx, -125, -165, 250, 350, 6); fillStroke(ctx, '#ffffff', 5); rrect(ctx, -50, -220, 100, 44, 10); fillStroke(ctx, '#9aa6b8', 5);
  text(ctx, 'WITTE KERST?', 0, -120, 30, INK, INK, 0); for (let i = 0; i < 4; i++) line(ctx, -100, -60 + i * 44, 100, -60 + i * 44, 4, 'rgba(0,0,0,.25)');
  if (stamp > 0) { ctx.save(); ctx.rotate(-.25); const sc = lerp(2.5, 1, easeIn(clamp(stamp))); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, stamp * 2); rrect(ctx, -140, -60, 280, 120, 14); ctx.lineWidth = 14; ctx.strokeStyle = '#d8202f'; ctx.stroke(); text(ctx, 'TELT NIET', 0, 4, 54, '#d8202f', INK, 0); ctx.restore(); } ctx.restore(); }
function car(ctx, x, y, s, t, lights = true, glass = '#bfe0f8') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lights) { const g = ctx.createRadialGradient(240, -70, 10, 420, -40, 320); g.addColorStop(0, 'rgba(255,240,170,.7)'); g.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(240, -80); ctx.lineTo(700, -200); ctx.lineTo(700, 80); ctx.closePath(); ctx.fill(); }
  rrect(ctx, -230, -130, 470, 100, 26); fillStroke(ctx, '#2f63c9', 8); ctx.beginPath(); ctx.moveTo(-140, -130); ctx.lineTo(-90, -210); ctx.lineTo(110, -210); ctx.lineTo(170, -130); ctx.closePath(); fillStroke(ctx, '#2f63c9', 8);
  ctx.beginPath(); ctx.moveTo(-110, -135); ctx.lineTo(-75, -190); ctx.lineTo(5, -190); ctx.lineTo(5, -135); ctx.closePath(); fillStroke(ctx, glass, 5); ctx.beginPath(); ctx.moveTo(25, -135); ctx.lineTo(25, -190); ctx.lineTo(100, -190); ctx.lineTo(140, -135); ctx.closePath(); fillStroke(ctx, glass, 5);
  circle(ctx, 225, -95, 14); fillStroke(ctx, '#fff6c0', 4);
  for (const wx of [-140, 140]) { circle(ctx, wx, -30, 50); fillStroke(ctx, '#2a2a34', 7); circle(ctx, wx, -30, 20); fillStroke(ctx, '#c8ccd0', 4); ctx.save(); ctx.translate(wx, -30); ctx.rotate(t * 12); line(ctx, -18, 0, 18, 0, 4); ctx.restore(); }
  line(ctx, -230, -60, -300, -60, 8); ctx.restore(); }
function snowCannon(ctx, x, y, s, t, rot = -.5) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 160, -60, 230, -60, 8);
  rrect(ctx, -170, -120, 330, 90, 14); fillStroke(ctx, '#e8e8ee', 7); for (const wx of [-100, 90]) { circle(ctx, wx, -26, 34); fillStroke(ctx, '#2a2a34', 6); }
  ctx.save(); ctx.translate(-20, -130); ctx.rotate(rot); rrect(ctx, -60, -60, 120, 120, 50); fillStroke(ctx, '#f2c230', 7); rrect(ctx, 40, -34, 140, 68, 16); fillStroke(ctx, '#d0a21a', 7); ctx.restore(); text(ctx, 'HUUR', -10, -75, 34, INK, INK, 0); ctx.restore(); }
function snowSpray(ctx, x, y, t, dir = -1, k = 1, n = 80) { if (k <= 0) return; const R = rng(3); ctx.save(); ctx.fillStyle = '#ffffff'; for (let i = 0; i < n; i++) { const ph = (R() + t * 1.6) % 1, a = -.9 + R() * .5, v = 900 + R() * 500; const px = x + dir * Math.cos(a) * v * ph, py = y + Math.sin(a) * v * ph + 700 * ph * ph; ctx.globalAlpha = k * (1 - ph * .6); circle(ctx, px, py, 6 + R() * 10 + ph * 10); ctx.fill(); } ctx.restore(); }
function lyingTim(ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot != null ? o.rot : -Math.PI / 2); drawGuy(ctx, Object.assign({ x: 0, y: 0, s, shadow: false, arms: { L: [-.2, -1.05, 1], R: [.2, -1.05, 1] }, face: { eyes: 'closed', mouth: 'wavy', turn: 0 } }, o.guy || {})); ctx.restore(); }

// ---------- shots ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(14) - .1, wd(21) - .1, wd(22) - .1, wd(29) - .1, wd(30) - .1, wd(35) - .1, wd(37) - .1, wd(46) - .1, wd(59) - .1, wd(74) - .1, wd(84) - .1, wd(89) - .1, wd(95) - .1, wd(102) - .1, wd(106) - .3, VO_DUR + .6];
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const punchZ = (ctx, t, times, cx = 540, cy = 900, amt = .07) => { const k = Math.max(0, ...times.map(x => hitK(t, x, .25))); ctx.translate(cx, cy); ctx.scale(1 + k * amt, 1 + k * amt); ctx.translate(-cx, -cy); };
const WIN = [190, 300, 700, 820];
const TIMX = 10, TIMY = -40, TIMS = 460; // the living-room window

function mixHex(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B2 = p(b); return '#' + A.map((v, i) => Math.round(v + (B2[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
function googlyEye(ctx, x, y, r, lx, ly) { circle(ctx, x, y, r); fillStroke(ctx, '#fff', r * .16); circle(ctx, x + lx * r * .4, y + ly * r * .4, r * .45); ctx.fillStyle = INK; ctx.fill(); circle(ctx, x + lx * r * .4 - r * .15, y + ly * r * .4 - r * .15, r * .13); ctx.fillStyle = '#fff'; ctx.fill(); }
// the christmas card as a character: googly eyes + mouth on the red frame
function cardFace(ctx, x, y, s, t, mood) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sad = mood === 'sad', lx = sad ? Math.sin(t * 9) * .3 : Math.sin(t * 3) * .4, ly = sad ? .6 : -.2;
  googlyEye(ctx, -95, -250, 62, lx, ly); googlyEye(ctx, 95, -250, 62, lx, ly);
  if (sad) { line(ctx, -165, -300, -50, -335, 14); line(ctx, 165, -300, 50, -335, 14); ctx.beginPath(); ctx.arc(0, -90, 60, 1.15 * Math.PI, 1.85 * Math.PI); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(0, -170, 70, .15 * Math.PI, .85 * Math.PI); ctx.closePath(); fillStroke(ctx, '#7a1f2a', 10); }
  ctx.restore(); }

// ===== 0. Hook: extreme close-up of Tim, tongue out, eyes up. ONE giant snowflake twirls down towards his tongue...
//          just before it lands it melts into a raindrop: SPLASH in his face. Then Tim soaked in the pouring rain, NOOIT?! =====
function snowflakeShape(ctx, x, y, r, rot, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); const k = r / 80;
  for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); for (const [c, w] of [[INK, 9], ['#ffffff', 0]]) { const lw = (w ? 14 + w : 14) * k, st = c; line(ctx, -80 * k, 0, 80 * k, 0, lw, st); line(ctx, 50 * k, 0, 75 * k, -22 * k, lw * .75, st); line(ctx, 50 * k, 0, 75 * k, 22 * k, lw * .75, st); line(ctx, -50 * k, 0, -75 * k, -22 * k, lw * .75, st); line(ctx, -50 * k, 0, -75 * k, 22 * k, lw * .75, st); } }
  ctx.restore(); }
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const tw = wd(8) - .05, wet = t > tw, hitW = hitK(t, tw, .4), hitN = hitK(t, wd(13), .35);
  const HX = 540, HY = 860, TS = 2100, mouthY = HY + .072 * TS;
  ctx.save(); const [sx, sy] = shake(t, 30 * Math.max(hitW, hitN * .7), 3); ctx.translate(sx, sy);
  if (!wet) {
    const z = 1.0 + ease(clamp(lt / tw)) * .12; ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
    burstBg(ctx, t, '#2f63c9', '#4f86e8', 540, 700, 0);
    snowFall(ctx, t, 50, [-60, -60, W + 60, H + 60], 21, 1.4, 200);
    const eager = Math.sin(t * 7) * 8;
    drawGuy(ctx, { x: HX, y: HY + .835 * TS + eager, s: TS, shadow: false, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'wide', mouth: 'open', turn: 0, look: [0, -1], browUp: 1 } });
    // tongue out, waiting
    { const ty = mouthY + eager + 34, tl = 40 + Math.sin(t * 9) * 4; ctx.save(); ctx.beginPath(); ctx.moveTo(HX - 30, ty - 10); ctx.lineTo(HX - 30, ty + tl - 26); ctx.arc(HX, ty + tl - 26, 30, Math.PI, 0, true); ctx.lineTo(HX + 30, ty - 10); fillStroke(ctx, '#ff7a8a', 7); line(ctx, HX, ty, HX, ty + tl - 12, 4, 'rgba(160,40,60,.6)'); ctx.restore(); }
    // the ONE giant flake twirls down towards the tongue; just before it lands it melts into a raindrop
    const f = clamp(lt / tw), fx = lerp(760, HX, ease(f)) + Math.sin(lt * 4.5) * 120 * (1 - f), fy = lerp(380, mouthY + 60, easeIn(f) * .25 + f * .75);
    const melt = clamp((t - (tw - .4)) / .25);
    if (melt < 1) { snowflakeShape(ctx, fx, fy, lerp(170, 90, f), lt * 2.5, 1 - melt); if (melt <= 0) for (let i = 0; i < 3; i++) sparkle(ctx, fx + Math.cos(t * 5 + i * 2) * 130, fy + Math.sin(t * 5 + i * 2) * 130, 26, 1); }
    if (melt > 0) { ctx.save(); ctx.globalAlpha = melt; ctx.translate(fx, fy); const r = 55; ctx.beginPath(); ctx.moveTo(0, -r * 1.7); ctx.quadraticCurveTo(r * 1.05, -r * .2, r, r * .25); ctx.arc(0, r * .25, r, 0, Math.PI); ctx.quadraticCurveTo(-r * 1.05, -r * .2, 0, -r * 1.7); fillStroke(ctx, '#7cc8f5', 9); ellipse(ctx, -18, 0, 12, 20); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); ctx.restore(); }
    if (melt > .3) { ctx.save(); ctx.globalAlpha = clamp((melt - .3) / .3); ctx.font = '800 90px Poppins'; text(ctx, '?!', HX + 330, HY - 330, 110, '#ffd84a', INK, 10, 'Poppins', 800); ctx.restore(); }
    { const k = clamp((lt + .06) / .15); if (k > 0) { ctx.save(); ctx.translate(540, 250); ctx.rotate(-.06); const sc = 1 + (1 - easeOut(k)) * .8; ctx.scale(sc, sc); label(ctx, 'WITTE KERST?', 0, 0, 92, clamp(k * 2), '#fff', '#2f63c9'); ctx.restore(); } }
  } else {
    // soaked: same close-up, rain pouring, deadpan; camera slowly pulls back
    const z = lerp(1.18, 1.0, ease(clamp((t - tw) / 1.0))); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a6478'); g.addColorStop(1, '#3a4252'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
    rain(ctx, t, { n: 90, col: 'rgba(200,215,235,.55)', width: 5, len: 70 });
    drawGuy(ctx, { x: HX, y: HY + .835 * TS, s: TS, shadow: false, wet: 2.5, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'half', mouth: 'flat', turn: 0, look: [0, 0] } });
    for (let i = 0; i < 7; i++) { const R = rng(i + 90), dx = HX - 230 + R() * 460, d = (R() + t * 1.3) % 1; ctx.save(); ctx.globalAlpha = 1 - d; ctx.translate(dx, HY - 120 + d * 520); ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(15, 0, 0, 14); ctx.quadraticCurveTo(-15, 0, 0, -24); fillStroke(ctx, '#7cc8f5', 5); ctx.restore(); }
    rain(ctx, t + 3, { n: 50, col: 'rgba(220,232,245,.7)', width: 6, len: 90 });
  }
  ctx.restore();
  if (wet) {
    const k = clamp((t - tw) / .35); if (k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; ctx.fillStyle = '#7cc8f5'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .3, r = 120 + k * 800, px = HX + Math.cos(a) * r, py = mouthY - 80 + Math.sin(a) * r; ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI / 2); ellipse(ctx, 0, 0, 22, 44); ctx.fill(); ctx.restore(); } ctx.restore(); }
    if (t < wd(13) - .05) slam(ctx, 'SPLASH!', 540, 300, 96, t, tw, '#2f63c9');
    if (t > wd(13) - .05) { questionMark(ctx, 870, 560, 1.0, clamp((t - wd(13)) / .2), t); const k = clamp((t - wd(13) + .05) / .12); ctx.save(); ctx.translate(540, 300); ctx.rotate(-.18); const sc = 1.9 * (1 + (1 - easeOut(k)) * .6); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.5); rrect(ctx, -150, -58, 300, 116, 16); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); ctx.restore(); stampMark(ctx, 540, 300, 1.9, k, 'NOOIT?!', '#d8202f'); }
    coolGrade(ctx);
  }
  const fl = hitW * .5; if (fl > 0) { ctx.save(); ctx.globalAlpha = fl; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
} });

// ===== 1. Christmas eve: Tim yanks the curtains open, sled under his arm. It pours. =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 900);
  homeRoom(ctx, t);
  const open = clamp((lt - .25) / .3);
  windowPane(ctx, WIN[0], WIN[1], WIN[2], WIN[3], () => rainyOutside(ctx, t, WIN[0], WIN[1], WIN[2], WIN[3], 1.6));
  curtain(ctx, WIN[0], WIN[1], WIN[2], WIN[3], open, -1); curtain(ctx, WIN[0], WIN[1], WIN[2], WIN[3], open, 1);
  thermometer(ctx, 990, 900, .8, 10, 1); text(ctx, '10°', 990, 600, 54, '#fff', INK, 8);
  const pulled = open > 0 && open < 1;
  drawGuy(ctx, { x: 520, y: 1640, s: 760, arms: pulled ? { L: [-.36, -.85, 1], R: [.36, -.85, 1] } : { L: [-.2, -.5, 1], R: [.125, -.375] }, propBehind: (c, k, p) => { if (k === 'L' && !pulled) { c.save(); c.scale(1 / 760, 1 / 760); sled(c, p[0] * 760 + 20, p[1] * 760 + 40, .8, -.1); c.restore(); } },
    face: open >= 1 ? { eyes: 'wide', mouth: 'o', turn: 0, look: [0, -1] } : { eyes: 'happy', mouth: 'grin', turn: 0, look: [0, -1] } });
  if (pulled) sled(ctx, 300, 1380, .9, -.2);
  slam(ctx, 'KERSTAVOND', 540, 180, 76, lt, .05, '#2f8048');
  grade3(ctx, 'warm');
} });

// ===== 2. "Regen?!" smash zoom on Tim's face, rain reflected =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const [sx, sy] = shake(t, 16 * hitK(lt, .03, .3), 3); ctx.translate(sx, sy);
  ctx.translate(540, 800); const z = lerp(1.25, 1.0, ease(clamp(lt / .12))); ctx.scale(z, z); ctx.translate(-540, -800);
  burstBg(ctx, t, '#4a5a70', '#5e6e86', 540, 700, .5);
  rain(ctx, t, { n: 90, col: 'rgba(220,232,245,.7)', width: 5, len: 70 });
  drawGuy(ctx, { x: 540, y: 1760, s: 1050, arms: { L: [-.3, -.95, 1], R: [.3, -.95, 1] }, face: { eyes: 'wide', mouth: 'open', mouthS: 1.4, browUp: 1 } });
  slam(ctx, 'REGEN?!', 540, 240, 110, lt, .03, '#2f63c9');
} });

// ===== 3. Seen from outside: Tim's face squashed against the wet window, sled under his arm. Thought bubble: the snowy "vroeger" =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.06, B[4] - B[3], 540, 1000);
  ctx.fillStyle = '#7a8490'; ctx.fillRect(-300, -300, W + 600, 2400); ctx.fillStyle = '#b8a890'; for (let r = 0; r < 30; r++) for (let c = 0; c < 10; c++) { rrect(ctx, c * 130 - 60 + (r % 2) * 65, r * 66 - 40, 124, 60, 4); ctx.fill(); }
  const wx = 140, wy = 820, ww = 800, wh = 900;
  windowPane(ctx, wx, wy, ww, wh, () => { ctx.fillStyle = '#e8b878'; ctx.fillRect(wx, wy, ww, wh); const g = ctx.createRadialGradient(540, 1100, 40, 540, 1100, 700); g.addColorStop(0, 'rgba(255,220,150,.8)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
    drawGuy(ctx, { x: 540, y: 2050, s: 1150, squash: 1, arms: { L: [-.3, -.85, 1], R: [.3, -.85, 1] }, face: { eyes: 'half', mouth: talk(t, 22, 28) ? 'open' : 'frown', look: [0, 0], blush: 1 } });
    ctx.save(); ctx.globalAlpha = .35; ellipse(ctx, 540, 1150, 70, 40); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); });
  rain(ctx, t, { n: 90, col: 'rgba(225,238,255,.75)', width: 5, len: 60 });
  for (let i = 0; i < 9; i++) { const R = rng(i + 20); const dx = wx + R() * ww, dy = wy + ((R() * wh + t * 160) % wh); line(ctx, dx, dy - 50, dx, dy, 6, 'rgba(230,240,255,.6)'); circle(ctx, dx, dy, 9); ctx.fillStyle = 'rgba(230,240,255,.7)'; ctx.fill(); }
  // thought cloud: snowy christmas of "vroeger" in sepia
  thoughtCloud(ctx, 560, 420, 760, 480, clamp((t - wd(22)) / .25), (c) => { c.save(); ellipse(c, 0, 0, 330, 200); c.clip(); c.fillStyle = '#d8c8a8'; c.fillRect(-380, -240, 760, 480); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-380, 60); c.quadraticCurveTo(0, 0, 380, 50); c.lineTo(380, 240); c.lineTo(-380, 240); c.fill(); [[-150, 70], [40, 50], [200, 80]].forEach(([hx, hy]) => { c.fillStyle = '#b8805a'; c.fillRect(hx - 50, hy - 70, 100, 70); c.beginPath(); c.moveTo(hx - 65, hy - 65); c.lineTo(hx, hy - 125); c.lineTo(hx + 65, hy - 65); c.fillStyle = '#fff'; c.fill(); }); snowFall(c, t, 50, [-380, -240, 380, 240], 4, 1.2, 140); c.restore(); text(c, 'VROEGER', 0, -130, 64, '#7a4a2a', '#fff', 8); });
} });

// ===== 4. Sanne on the sofa, one eyebrow up: "Echt?" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  ctx.translate(540, 900); const z = lerp(1.15, 1.0, ease(clamp(lt / .12))); ctx.scale(z, z); ctx.translate(-540, -900);
  homeRoom(ctx, t); sofa(ctx, 540, 1500);
  const oy = 1370 + .39 * 900; drawGuy(ctx, Object.assign({ x: 540, y: oy, s: 900, shadow: false, legs: { L: [-.1, (1500 - oy) / 900, 1], R: [.1, (1500 - oy) / 900, -1] }, arms: { L: [-.04, -.39, -1], R: [.04, -.39, -1] }, face: { eyes: 'half', mouth: talk(t, 29, 29) ? 'open' : 'flat', look: [0, 0], browOne: 1 } }, SANNE));
  grade3(ctx, 'warm');
} });

// ===== 5. Tim: "Waarom dan nu nooit meer?" blue burst + question marks =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.translate(540, 800); const z = lerp(1.15, 1.04, ease(clamp(lt / .15))); ctx.scale(z, z); ctx.translate(-540, -800);
  burstBg(ctx, t, '#2f63c9', '#4a7ee0', 540, 700, -.3);
  drawGuy(ctx, { x: 540, y: 1740, s: 1000, arms: { L: [-.3, -.52, 1], R: [.3, -.52, 1] }, face: { eyes: 'wide', mouth: talk(t, 30, 34) ? 'open' : 'o', browUp: 1 } });
  [[200, 520, .8], [880, 450, .9], [820, 900, .6]].forEach(([x, y, s], i) => questionMark(ctx, x, y, s, clamp((t - wd(30 + i * 2)) / .18), t + i));
} });

// ===== 6. Sanne opens her mouth, then into the camera: "Goeie vraag." =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  ctx.translate(540, 800); const z = lerp(1.0, 1.1, ease(clamp(lt / (B[7] - B[6])))); ctx.scale(z, z); ctx.translate(-540, -800);
  homeRoom(ctx, t);
  drawGuy(ctx, Object.assign({ x: 540, y: 1760, s: 1050, face: { eyes: 'normal', mouth: talk(t, 35, 36) ? 'open' : 'o', look: [0, 0], browOne: 1 } }, SANNE));
  questionMark(ctx, 540, 330, 1.0, clamp(lt / .2), t);
  grade3(ctx, 'warm');
} });

// ===== 7. Cool blue: map of NL, a pin drops on De Bilt, zoom in =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const pinT = wd(43), zk = ease(clamp((t - wd(44)) / .7));
  const px = 540 + ((5.18 - 3.3) * .616 / 2.43 - .5) * 1050, py = 980 + ((53.55 - 52.11) / 2.43 - .58) * 1050;
  ctx.fillStyle = '#cfe4f6'; ctx.fillRect(-300, -300, W + 600, 2400); for (let i = 0; i < 20; i++) line(ctx, -300, i * 110, W + 300, i * 110, 3, 'rgba(255,255,255,.5)');
  ctx.save(); const z = lerp(1, 3.2, zk); ctx.translate(px, py); ctx.scale(z, z); ctx.translate(-px, -py);
  nlPath(ctx, 540, 980, 1050); fillStroke(ctx, '#8cc88c', 9 / z);
  ctx.restore();
  pin(ctx, lerp(px, 540, zk), lerp(py, 980, zk), 1.4, clamp((t - pinT) / .25));
  label(ctx, 'DE BILT', 540 + (lerp(px, 540, zk) - 540), lerp(py, 980, zk) + 80, 56, clamp((t - pinT - .2) / .2), '#fff', '#2f63c9');
  label(ctx, 'OFFICIËLE REGEL', 540, 200, 66, clamp(lt / .15), '#fff', '#2a2a34');
  if (zk > .7) { ctx.save(); ctx.globalAlpha = (zk - .7) / .3; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  coolGrade(ctx);
} });

// ===== 8. The measuring field. The rule: 25 + 26 Dec, completely white. It snows, the field turns white, two checks =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.06, 1.0, .6, 540, 1000);
  const wk = ease(clamp((t - wd(55)) / .6));
  field(ctx, t, wk);
  snowFall(ctx, t, 70 * wk + 10, [-50, -50, W + 50, 1500], 5, 1.4, 260);
  [[wd(54), '25 DEC'], [wd(55), '26 DEC']].forEach(([t0, s], i) => { const k = clamp((t - t0 - .15) / .2); if (k <= 0) return; ctx.save(); ctx.translate(290 + i * 500, 520); ctx.scale(backOut(k), backOut(k)); rrect(ctx, -200, -70, 400, 140, 20); fillStroke(ctx, '#ffffff', 8); text(ctx, s, -40, 4, 56, INK, INK, 0); ctx.beginPath(); ctx.moveTo(110, 0); ctx.lineTo(140, 32); ctx.lineTo(185, -36); ctx.lineWidth = 14; ctx.strokeStyle = '#2f8048'; ctx.stroke(); ctx.restore(); });
  label(ctx, '100% WIT', 540, 320, 66, clamp((t - wd(57)) / .2), '#2f63c9', '#ffffff');
  label(ctx, 'WITTE KERST = ', 540, 200, 60, clamp(lt / .15), '#fff', '#2a2a34');
  coolGrade(ctx);
} });

// ===== 9. 1901 → now: 125 years tick by; only 8 light up white. "ZELDZAAM" =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  ctx.fillStyle = '#1e3050'; ctx.fillRect(-300, -300, W + 600, 2400);
  const N = 125, cols = 11, cw = 84, x0 = 540 - cols * cw / 2 + cw / 2, y0 = 420, LIT = [5, 16, 37, 49, 63, 80, 108, 109];
  const sweep = clamp(lt / 1.6) * N;
  for (let i = 0; i < N; i++) { const x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * 68; const on = i < sweep, lit = LIT.includes(i) && on;
    const pop = lit ? hitK(lt, i / N * 1.6, .3) : 0;
    rrect(ctx, x - 36 - pop * 8, y - 26 - pop * 8, 72 + pop * 16, 52 + pop * 16, 8); fillStroke(ctx, lit ? '#ffffff' : on ? '#3a5478' : '#2a4060', 4, lit ? '#9fe0ff' : INK);
    if (lit) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#7ab8e8'; ctx.lineWidth = 4; for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); line(ctx, -16, 0, 16, 0, 4, '#7ab8e8'); } ctx.restore(); } }
  text(ctx, '1901', x0 - 10, y0 - 70, 46, '#9fe0ff', INK, 0); text(ctx, 'NU', x0 + (cols - 1) * cw, y0 + 12 * 68 - 10, 46, '#9fe0ff', INK, 0);
  const cnt = LIT.filter(i => i < sweep).length;
  label(ctx, cnt + '× WIT', 540, 200, 80, 1, '#1e3050', '#ffffff');
  slam(ctx, 'ALTIJD AL ZELDZAAM', 540, 1180, 64, t, wd(71), '#d8443a');
} });

// ===== 10. Warmer winters: a snowflake falls, the thermometer rises, halfway it melts into a raindrop. Then the counter 23 → 3 =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  const split = wd(80) - .1, two = t > split;
  ctx.fillStyle = '#2a4a70'; ctx.fillRect(-300, -300, W + 600, 2400);
  if (!two) {
    const f = clamp(lt / (split - B[10])), y = lerp(250, 1180, f), melt = clamp((f - .45) / .2);
    thermometer(ctx, 900, 1200, 1.2, lerp(-6, 10, f)); text(ctx, Math.round(lerp(-6, 10, f)) + '°', 900, 780, 60, '#fff', INK, 8);
    ctx.save(); ctx.translate(480 + Math.sin(lt * 5) * 30, y); ctx.rotate(lt * 2 * (1 - melt));
    if (melt < 1) { ctx.globalAlpha = 1 - melt; ctx.strokeStyle = '#ffffff'; for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); line(ctx, -80, 0, 80, 0, 14, '#ffffff'); line(ctx, 50, 0, 75, -22, 10, '#ffffff'); line(ctx, 50, 0, 75, 22, 10, '#ffffff'); line(ctx, -50, 0, -75, -22, 10, '#ffffff'); line(ctx, -50, 0, -75, 22, 10, '#ffffff'); } }
    if (melt > 0) { ctx.globalAlpha = melt; ctx.rotate(0); ctx.beginPath(); ctx.moveTo(0, -80); ctx.quadraticCurveTo(55, 0, 0, 50); ctx.quadraticCurveTo(-55, 0, 0, -80); fillStroke(ctx, '#7cc8f5', 8); }
    ctx.restore();
    label(ctx, 'WARMERE WINTERS', 540, 200, 66, clamp(lt / .15), '#fff', '#d8443a');
    if (y > 1150) { puff(ctx, 480, 1200, 40, t, '#9fd8ff', 3, 1); }
    ctx.fillStyle = '#4a9a4a'; ctx.fillRect(-300, 1230, W + 600, 900);
  } else {
    const k = ease(clamp((t - split - .3) / 1.2));
    text(ctx, 'SNEEUWDAGEN PER JAAR', 540, 260, 58, '#ffffff', INK, 8);
    const base = 1250;
    [[310, '1961', 23], [770, 'NU', 3]].forEach(([x, lab, n], i) => { const h = (i === 0 ? 1 : k) * n * 30 * (i === 0 ? 1 : 1) + (i === 1 ? (1 - k) * 23 * 30 : 0);
      rrect(ctx, x - 130, base - h, 260, h, 14); fillStroke(ctx, '#ffffff', 8);
      text(ctx, String(i === 1 ? Math.round(lerp(23, 3, k)) : 23), x, base - h - 70, 110, i === 1 ? '#ffd84a' : '#ffffff', INK, 10);
      text(ctx, lab, x, base + 80, 64, '#9fe0ff', INK, 0); });
    if (k >= 1) { const a = clamp((t - split - 1.5) / .2); ctx.save(); ctx.globalAlpha = a; text(ctx, '→', 540, 1000, 120, '#ffd84a', INK, 10); ctx.restore(); }
  }
  coolGrade(ctx);
} });

// ===== 11. 2010: a snow globe "2010", stamped LAATSTE KEER =====
SHOTS.push({ start: B[11], end: B[12], tr: 'cut', draw(ctx, lt, t) {
  burstBg(ctx, t, '#2a4a80', '#3a5c96', 540, 900, .3);
  const shk = Math.sin(lt * 20) * hitK(lt, 0, .6) * .15;
  ctx.save(); ctx.translate(540, 1000); ctx.rotate(shk); rrect(ctx, -260, 200, 520, 140, 30); fillStroke(ctx, '#8a5a3a', 8);
  circle(ctx, 0, 0, 300); ctx.fillStyle = 'rgba(200,230,255,.35)'; ctx.fill(); ctx.save(); circle(ctx, 0, 0, 300); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(-300, 120, 600, 200); snowFall(ctx, t, 70, [-300, -300, 300, 300], 9, 1.3, 200); text(ctx, '2010', 0, 30, 170, '#2f63c9', INK, 12); ctx.restore();
  circle(ctx, 0, 0, 300); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(-90, -120, 170, 3.6, 4.4); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke(); ctx.restore();
  ctx.save(); const k = clamp((t - wd(88) - .1) / .15); if (k > 0) { ctx.translate(540, 520); ctx.rotate(-.12); const sc = lerp(2.4, 1, easeIn(k)); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, k * 2); rrect(ctx, -300, -80, 600, 160, 20); ctx.lineWidth = 16; ctx.strokeStyle = '#d8202f'; ctx.stroke(); text(ctx, 'LAATSTE KEER', 0, 6, 76, '#d8202f', INK, 0); } ctx.restore();
  coolGrade(ctx);
} });

// ===== 12. Since then: a row of houses, at every window someone stares hopefully at the rain =====
SHOTS.push({ start: B[12], end: B[13], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.0, B[13] - B[12], 540, 1000);
  ctx.fillStyle = '#7a8490'; ctx.fillRect(-300, -300, W + 600, 2400);
  [[0, '#c8705a'], [1, '#d8b06a'], [2, '#8a9aa8']].forEach(([i, col]) => { const hx = 40 + i * 340, hw = 320; ctx.fillStyle = col; rrect(ctx, hx, 560, hw, 900, 4); fillStroke(ctx, col, 7); ctx.beginPath(); ctx.moveTo(hx - 10, 560); ctx.lineTo(hx + hw / 2, 330); ctx.lineTo(hx + hw + 10, 560); ctx.closePath(); fillStroke(ctx, '#6a4a3a', 7);
    windowPane(ctx, hx + 50, 800, 220, 260, () => { ctx.fillStyle = '#e8b878'; ctx.fillRect(hx + 50, 800, 220, 260); drawGuy(ctx, Object.assign({ x: hx + 160, y: 1320, s: 420, shadow: false, arms: { L: [-.2, -.85, 1], R: [.2, -.85, 1] }, face: { eyes: 'normal', mouth: 'flat', look: [0, -1], browAng: -.25 } }, i === 1 ? { longHair: true, noZip: true, cols: { jacket: '#7cc87c', jacketDk: '#5aa85a', hair: '#3a2a1a', hairDk: '#1a1008' } } : i === 2 ? { noZip: true, glasses: true, cols: { jacket: '#c8705a', jacketDk: '#a85a48', hair: '#c8c8d0', hairDk: '#9a9aa6' } } : {})); });
    rrect(ctx, hx + 110, 1180, 100, 280, 6); fillStroke(ctx, '#4a3a2a', 6); });
  ctx.fillStyle = '#5a6068'; ctx.fillRect(-300, 1460, W + 600, 900); line(ctx, -300, 1460, W + 300, 1460, 7);
  rain(ctx, t, { n: 110, col: 'rgba(220,232,245,.75)', width: 5, len: 60 });
  label(ctx, 'ELK JAAR WEER HOPEN…', 540, 200, 60, clamp(lt / .15), '#fff', '#2f63c9');
  coolGrade(ctx);
} });

// ===== 13. Christmas night: Tim drives to De Bilt, a rented snow cannon behind his car =====
SHOTS.push({ start: B[13], end: B[14], tr: 'whip', draw(ctx, lt, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#0e1430'); g.addColorStop(1, '#2a3a6a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2400);
  const R = rng(2); for (let i = 0; i < 50; i++) { circle(ctx, R() * W, R() * 900, 2 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,' + (.4 + .4 * Math.sin(t * 3 + i)) + ')'; ctx.fill(); }
  circle(ctx, 850, 260, 80); ctx.fillStyle = '#fff6d0'; ctx.fill();
  ctx.fillStyle = '#1a2440'; ctx.fillRect(-300, 1200, W + 600, 900); ctx.fillStyle = '#2a2a34'; ctx.fillRect(-300, 1250, W + 600, 220);
  for (let i = 0; i < 8; i++) { const x = ((i * 220 - lt * 900) % 1760 + 1760) % 1760 - 300; ctx.fillRect(x, 1355, 100, 14); ctx.fillStyle = '#e8e8ee'; ctx.fillRect(x, 1355, 100, 12); ctx.fillStyle = '#2a2a34'; }
  const x = lerp(-200, 560, ease(clamp(lt / .9))), bob = Math.sin(lt * 30) * 3;
  snowCannon(ctx, x - 640, 1450 + bob, 1.15, t);
  car(ctx, x, 1440 + bob, 1.3, t, true);
  // Tim DRIVES: seated behind the wheel, head and one waving arm out of the open driver's window
  const roof = 1440 + bob - 210 * 1.3, cy = 1440 + bob, DS = 400;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x + 25 * 1.3, cy - 135 * 1.3); ctx.lineTo(x + 25 * 1.3, roof - 200); ctx.lineTo(x + 400, roof - 200); ctx.lineTo(x + 140 * 1.3, cy - 135 * 1.3); ctx.closePath(); ctx.clip();
  drawGuy(ctx, { x: x + 95, y: cy - 135 * 1.3 + .5 * DS, s: DS, shadow: false, arms: { L: [.16, -.5], R: [.42, -.95] }, face: { eyes: 'happy', mouth: 'grin', turn: .35, look: [1, 0] } });
  ctx.restore();
  line(ctx, x + 25 * 1.3, cy - 136 * 1.3, x + 140 * 1.3, cy - 136 * 1.3, 8, INK);
  for (let i = 0; i < 3; i++) line(ctx, x - 200 - i * 60, roof - 260 + i * 70, x - 330 - i * 60, roof - 260 + i * 70, 7, 'rgba(255,255,255,.5)');
  for (let i = 0; i < 4; i++) line(ctx, x - 900 - i * 40, 1280 + i * 40, x - 1100 - i * 40, 1280 + i * 40, 8, 'rgba(255,255,255,.4)');
  slam(ctx, 'KERSTNACHT', 540, 200, 76, lt, .05, '#2f63c9');
} });

// ===== 14. He sprays the whole field white and stands proud, hands on hips =====
SHOTS.push({ start: B[14], end: B[15], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[15] - B[14], 540, 1100);
  const wk = ease(clamp(lt / 1.2));
  field(ctx, t, wk, { night: true });
  snowCannon(ctx, 980, 1450, .9, t, Math.PI + .7);
  snowSpray(ctx, 838, 1230, t, -1, clamp(1.6 - lt), 160); snowFall(ctx, t, 40 * clamp(1.6 - lt), [0, 600, 900, 1500], 11, 1.6, 300);
  const proud = lt > .9;
  drawGuy(ctx, { x: 600, y: 1600, s: 600, arms: proud ? { L: [-.1, -.43, 'hip'], R: [.1, -.43, 'hip'] } : { L: [-.125, -.375], R: [.3, -.6] }, face: proud ? { eyes: 'happy', mouth: 'grin', turn: 0 } : { eyes: 'happy', mouth: 'open', turn: .4, look: [1, 0] } });
  if (proud) for (let i = 0; i < 4; i++) sparkle(ctx, 600 + [-200, 200, -150, 170][i], 1000 + [0, -40, 200, 220][i], 30, 1);
  nightGrade(ctx);
} });

// ===== 15. Grey morning. Meteorologist with a clipboard. Slow motion: ONE blade of grass rises. Tim dives with the sled. Too late: TELT NIET. =====
SHOTS.push({ start: B[15], end: B[16], tr: 'cut', draw(ctx, lt, t) {
  const tS = wd(106) - .15, tDive = wd(109) - .3, tStamp = wd(110) - .05;
  if (t < tS) { // wide: white field, meteorologist walks on, Tim proud
    field(ctx, t, 1, { grey: true });
    drawGuy(ctx, Object.assign({ x: lerp(1200, 820, clamp(lt / .5)), y: 1600, s: 600, arms: { L: [-.2, -.6, 1], R: [.125, -.375] }, prop: (c, k, p) => { if (k === 'L') { c.save(); c.scale(1 / 600, 1 / 600); clipboard(c, p[0] * 600, p[1] * 600, .35, 0); c.restore(); } }, face: { eyes: 'half', mouth: 'flat', turn: -.4 } }, METEO));
    drawGuy(ctx, { x: 330, y: 1600, s: 600, arms: { L: [-.1, -.43, 'hip'], R: [.1, -.43, 'hip'] }, face: { eyes: 'happy', mouth: 'grin' } });
    greyGrade(ctx); label(ctx, 'KERSTOCHTEND', 540, 200, 66, 1, '#fff', '#5a6068'); return;
  }
  if (t < tDive) { // slow-motion close-up on the snow: a blade of grass slowly rises
    const k = clamp((t - tS) / (tDive - tS)); ctx.translate(540, 1100); const z = 1 + k * .15; ctx.scale(z, z); ctx.translate(-540, -1100);
    ctx.fillStyle = '#f6f9ff'; ctx.fillRect(-300, -300, W + 600, 2400); ctx.fillStyle = 'rgba(180,200,230,.45)'; for (let i = 0; i < 10; i++) { ellipse(ctx, (i * 211) % 1100, 300 + (i * 173) % 1500, 200, 26); ctx.fill(); }
    sprout(ctx, 540, 1250, 3.2, k * 1.1);
    const v = ctx.createRadialGradient(540, 1100, 200, 540, 1100, 1000); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = v; ctx.fillRect(-300, -300, W + 600, 2400);
    greyGrade(ctx); label(ctx, '1 SPRIETJE…', 540, 260, 70, clamp((t - wd(107)) / .2), '#fff', '#2f8048'); return;
  }
  // dive + stamp + Tim flat in the snow
  field(ctx, t, 1, { grey: true, sign: false });
  sprout(ctx, 520, 1520, 1.3, 1);
  const dk = clamp((t - tDive) / .5), landed = dk >= 1;
  if (!landed) { ctx.save(); ctx.translate(lerp(160, 480, dk), lerp(1100, 1440, dk) - Math.sin(dk * Math.PI) * 160); ctx.rotate(lerp(-.9, -1.45, dk)); drawGuy(ctx, { x: 0, y: 0, s: 560, shadow: false, arms: { L: [-.25, -1.0, 1], R: [.25, -1.0, 1] }, legs: { L: [-.08, 0, -1], R: [.08, .02, -1] }, face: { eyes: 'squint', mouth: 'open', turn: 0 } }); ctx.restore(); sled(ctx, lerp(80, 420, dk), lerp(1000, 1320, dk) - Math.sin(dk * Math.PI) * 160, .8, .3); }
  else { lyingTim(ctx, 600, 1500, 560, { rot: -Math.PI / 2, guy: { face: { eyes: 'closed', mouth: 'wavy' } } }); sled(ctx, 470, 1390, .85, -.05); puff(ctx, 520, 1520, 60 + clamp((t - tDive - .5) / .3) * 40, t, '#ffffff', 5, hitK(t, tDive + .5, .6)); }
  drawGuy(ctx, Object.assign({ x: 900, y: 1600, s: 600, arms: { L: [-.22, -.75, 1], R: [.2, -.7, 1] }, face: { eyes: 'half', mouth: talk(t, 106, 110) ? 'open' : 'flat', turn: -.3, look: [-1, .5] } }, METEO));
  ctx.save(); const ck = clamp((t - tStamp + .4) / .2); ctx.translate(540, 560); ctx.scale(backOut(ck), backOut(ck)); clipboard(ctx, 0, 0, 1.25, clamp((t - tStamp) / .13), .05); ctx.restore();
  greyGrade(ctx);
} });
