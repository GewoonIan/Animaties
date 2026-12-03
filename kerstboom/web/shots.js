// ---------- shot list: "Waarom zet je de kerstboom pas ná Sinterklaas?" (Tim + Sanne; one voice, speaker-coloured captions) ----------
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

// ---------- shots ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(10) - .1, wd(18) - .1, wd(21) - .1, wd(23) - .1, wd(24) - .1, wd(27) - .1, wd(29) - .1, wd(38) - .1, wd(48) - .1, wd(55) - .1, wd(64) - .1, wd(74) - .1, VO_DUR + .3];
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const punchZ = (ctx, t, times, cx = 540, cy = 900, amt = .07) => { const k = Math.max(0, ...times.map(x => hitK(t, x, .25))); ctx.translate(cx, cy); ctx.scale(1 + k * amt, 1 + k * amt); ctx.translate(-cx, -cy); };

// ===== 0. Hook: a happy, bouncing tree with twinkling lights. BAM: a giant STOP sign with a mitre drops in front of it.
//            The tree jumps back in shock, its lights go out. "NOG NIET!" On "waarom": purple, question marks =====
SHOTS.push({ start: B[0], end: B[1], tr: 'whip', draw(ctx, lt, t) {
  const tw = wd(8) - .08, why = t > tw, tS = .4, land = tS + .14, hit = hitK(lt, land, .4), wHit = hitK(t, tw, .3);
  const shocked = lt > land;
  ctx.save(); const [sx, sy] = shake(t, 36 * hit + 16 * wHit, 3); ctx.translate(sx, sy);
  const z = why ? lerp(1.04, 1.16, ease(clamp((t - tw) / .25))) : 1 + lt * .025; ctx.translate(640, 900); ctx.scale(z, z); ctx.translate(-640, -900);
  if (!why) burstBg(ctx, t, shocked ? '#b8282f' : '#2f8048', shocked ? '#d0404a' : '#3fa05e', 640, 800, .35); else burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 640, 800, -.6);
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(-300, 1400, W + 600, 900);
  // the tree: happy bounce before, a startled hop back after the slam
  const bounce = shocked ? 0 : Math.abs(Math.sin(lt * 11)) * 40, sq = shocked ? 1 : 1 + Math.sin(lt * 22) * .03;
  const jumpBack = shocked ? Math.sin(clamp((lt - land) / .3) * Math.PI) * 90 : 0, back = shocked ? ease(clamp((lt - land) / .3)) * 60 : 0;
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ellipse(ctx, 680 + back, 1405, 200, 30); ctx.fill();
  ctx.save(); ctx.translate(680 + back, 1400 - bounce - jumpBack); ctx.scale(1 / sq, sq);
  tree(ctx, 0, 0, 1.45, { rot: shocked ? .08 * hitK(lt, land, .5) : Math.sin(lt * 11) * .05, lights: true, lightsOff: shocked, twinkle: lt, eyes: why ? [-.6, -1] : shocked ? [-.9, 0] : [-.3, .2], blink: !shocked && (lt % .9) > .82, mouth: shocked ? 'o' : 'big' });
  ctx.restore();
  if (!shocked) for (let i = 0; i < 4; i++) sparkle(ctx, 680 + [-260, 250, -200, 230][i], 1400 - [300, 420, 700, 820][i] - bounce, 30 + Math.sin(lt * 10 + i) * 10, 1);
  if (shocked) { sweat(ctx, 680 + back + 190, 1400 - jumpBack - 1.3 * 470, 1.6, clamp((lt - land) / .2)); }
  ctx.restore();
  // STOP sign drops from the sky and slams into the ground in front of the tree
  const f = clamp((lt - tS) / .14), sy2 = lerp(-900, 700, easeIn(f)), sqS = hitK(lt, land, .3);
  if (f > 0) { ctx.save(); const [kx, ky] = shake(t, 20 * hit, 3); ctx.translate(310 + kx, sy2 + ky); ctx.scale(1 + sqS * .1, 1 - sqS * .1); ctx.rotate(-.06); stopSign(ctx, 0, 0, 1.0); ctx.restore(); }
  if (hit > 0) { speedLines(ctx, t, 310, 700, hit * 1.2); puff(ctx, 250, 1230, 60 + (1 - hit) * 60, t, '#f3efe6', 3, hit); puff(ctx, 390, 1240, 50 + (1 - hit) * 60, t, '#f3efe6', 4, hit); }
  if (!shocked) label(ctx, '1 DECEMBER', 540, 200, 70, clamp(lt / .1), '#fff', '#2f8048');
  else slam(ctx, 'NOG NIET!', 560, 210, 110, lt, land, '#d8202f');
  if (why) [[860, 330, 1], [960, 640, .7], [620, 420, .6]].forEach(([x, y, s], i) => questionMark(ctx, x, y, s, clamp((t - tw - i * .08) / .2), t + i));
} });

// ===== 1. 1 December: the calendar flips, Tim marches in dragging the SAME happy tree from the hook by a branch =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.0, .5, 540, 1000);
  room2(ctx, t);
  const flip = clamp(lt / .3); dayCal(ctx, 540, 330, 1.05 * (1 + hitK(lt, .3, .3) * .15), flip < .5 ? 30 : 1, flip); if (flip < .5) { ctx.save(); ctx.translate(540, 330); text(ctx, 'NOV', 0, -104, 40, '#fff', INK, 0); ctx.restore(); }
  const run = ease(clamp(lt / 1.3)), X = lerp(-80, 640, run), ph = lt * 13, moving = run < 1;
  const bob = moving ? Math.abs(Math.sin(ph)) * 14 : 0, hop = moving ? Math.abs(Math.sin(ph + 1)) * 34 : 0;
  // the tree hops along behind him, grinning, lights twinkling
  const TXp = X - 330;
  if (moving) puffs(ctx, TXp - 40, 1495, lt, 3);
  tree(ctx, TXp, 1500 - hop, .95, { rot: moving ? Math.sin(ph) * .08 : 0, lights: true, twinkle: lt, eyes: [1, -.2], blink: (lt % 1.1) > 1.0, mouth: 'big' });
  drawGuy(ctx, { x: X, y: 1500 - bob, s: 640, lean: moving ? .1 : 0, arms: { L: [-.4, -.56, 1], R: moving ? [.22, -.5 - Math.sin(ph) * .05, 1] : [.125, -.375] },
    legs: moving ? { L: [-.045 + Math.sin(ph) * .1, -Math.max(0, Math.cos(ph)) * .06, -1], R: [.045 - Math.sin(ph) * .1, -Math.max(0, -Math.cos(ph)) * .06, -1] } : undefined,
    face: { eyes: 'happy', mouth: 'grin', turn: .35, look: [1, 0] } });
  if (moving) for (let i = 0; i < 4; i++) line(ctx, TXp - 230 - i * 30, 1020 + i * 110, TXp - 400 - i * 30, 1020 + i * 110, 10, 'rgba(255,255,255,.5)');
  grade3(ctx, 'warm');
} });

// ===== 2. Sanne steps in: palm up "Tim." Tim and the tree skid to a halt. "Eerst Sinterklaas." she points at the shoe by the radiator =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const stopT = wd(18), point = t > wd(19) - .05, halt = hitK(t, stopT + .05, .35);
  ctx.translate(540, 950); const z = lerp(1.12, 1.0, ease(clamp(lt / .15))); ctx.scale(z, z); ctx.translate(-540, -950);
  punchZ(ctx, t, [stopT, wd(19)], 540, 900, .06);
  room2(ctx, t);
  radiator(ctx, 640, 1460, .75); shoe(ctx, 640, 1500, .8, {});
  // Tim + tree, frozen mid-step, leaning back from the skid
  const lean = -.12 * halt - .03;
  tree(ctx, 150, 1500, .95, { rot: lean, lights: true, lightsOff: point, twinkle: lt, eyes: point ? [1, .6] : [1, 0], mouth: 'o' });
  drawGuy(ctx, { x: 400, y: 1500, s: 640, lean, arms: { L: [-.4, -.56, 1], R: [.125, -.375] }, face: { eyes: 'wide', mouth: point ? 'flat' : 'o', turn: .35, look: point ? [1, .5] : [1, 0], browUp: 1 } });
  if (halt > 0) for (let i = 0; i < 3; i++) line(ctx, 470, 1380 + i * 40, 470 - 120 * halt, 1380 + i * 40, 8, 'rgba(255,255,255,.7)');
  // Sanne: stop hand, then pointing at the shoe
  const arms = point ? { L: [-.36, -.42], R: [.125, -.375] } : { L: [-.38, -.78], R: [.125, -.375] };
  drawGuy(ctx, Object.assign({ x: 880, y: 1500, s: 700, arms, face: { eyes: 'half', mouth: talk(t, 18, 20) ? 'open' : 'flat', turn: -.3, look: point ? [-1, .6] : [-1, 0], browAng: .25 } }, SANNE));
  // the shoe gets a glowing ring + it pops up in a bubble
  const k = clamp((t - wd(19)) / .2);
  if (k > 0) { circle(ctx, 640, 1450, 120 + Math.sin(t * 10) * 6); ctx.lineWidth = 10 * k; ctx.strokeStyle = '#ffd84a'; ctx.stroke();
    ctx.save(); ctx.translate(640, 760); ctx.scale(backOut(k), backOut(k)); circle(ctx, 0, 0, 175); fillStroke(ctx, '#fff6dc', 9); ctx.lineWidth = 12; ctx.strokeStyle = '#ffd84a'; circle(ctx, 0, 0, 160); ctx.stroke(); shoe(ctx, 10, 60, 1.05, {}); ctx.restore(); line(ctx, 640, 935, 640, 1320, 6, 'rgba(255,216,74,' + (.8 * k) + ')'); }
  slam(ctx, 'TIM.', 540, 220, 90, t, stopT, '#d8202f');
  grade3(ctx, 'warm');
} });

// ===== 3. Tim flips a little mitre onto the top: "Kijk. Sinterklaasboom." TA-DA =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const land = .35, done = lt > land, flash = hitK(lt, land, .5);
  if (done) burstBg(ctx, t, '#e8a020', '#f6c44a', 620, 820, .5); else room2(ctx, t);
  punchZ(ctx, t, [B[3] + land, wd(22)], 600, 900, .07);
  if (done) { ctx.fillStyle = '#7a3a2a'; ctx.fillRect(-300, 1500, W + 600, 800); line(ctx, -300, 1500, W + 300, 1500, 6); }
  const TX = 640;
  stool(ctx, 330, 1290);
  if (done) burst(ctx, TX, 860, 170 + flash * 60, 12, '#fff3a0');
  tree(ctx, TX, 1500, 1.0, { mitre: done ? 0 : false, lights: true, eyes: [-.6, -.4], mouth: true });
  const f = clamp(lt / land); // mitre arcs from Tim's hand onto the peak, spinning
  if (!done) mitre(ctx, lerp(460, TX, f), lerp(980, 955, f) - Math.sin(f * Math.PI) * 220, 1, f * TAU);
  drawGuy(ctx, { x: 330, y: 1290, s: 600, shadow: false, arms: done ? { L: [-.34, -.8, 1], R: [.34, -.8, 1] } : { L: [-.125, -.375], R: [.26, -.82, 1] }, face: { eyes: done ? 'happy' : 'normal', mouth: talk(t, 21, 22) ? 'open' : 'grin', turn: .3, look: [1, -.5] } });
  if (done) { for (let i = 0; i < 6; i++) sparkle(ctx, TX + Math.cos(i) * 190, 860 + Math.sin(i * 1.7) * 160, 34 + Math.sin(lt * 9 + i) * 10, 1); }
  slam(ctx, 'SINTERKLAASBOOM', 540, 220, 76, t, wd(22), '#d42a35');
  grade3(ctx, 'warm');
} });

// ===== 4. Sanne: "Nee." Snap zoom + big red X =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const [sx, sy] = shake(t, 14 * hitK(lt, .06, .3), 3); ctx.translate(sx, sy);
  ctx.translate(540, 800); const z = lerp(1.2, 1.0, ease(clamp(lt / .12))); ctx.scale(z, z); ctx.translate(-540, -800);
  burstBg(ctx, t, '#b8282f', '#d0404a', 540, 700, .3);
  drawGuy(ctx, Object.assign({ x: 540, y: 1760, s: 1050, arms: FOLD, face: { eyes: 'half', mouth: talk(t, 23, 23) ? 'open' : 'flat', look: [0, 0], browOne: 1 } }, SANNE));
  redX(ctx, 540, 360, .8, clamp((lt - .04) / .15));
} });

// ===== 5. Tim, palms up: "Waarom eigenlijk niet?" question marks pop around him =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.translate(540, 800); const z = lerp(1.15, 1.04, ease(clamp(lt / .15))); ctx.scale(z, z); ctx.translate(-540, -800);
  burstBg(ctx, t, '#2f63c9', '#4a7ee0', 540, 700, -.3);
  drawGuy(ctx, { x: 540, y: 1740, s: 1000, arms: { L: [-.3, -.52, 1], R: [.3, -.52, 1] }, face: { eyes: 'wide', mouth: talk(t, 24, 26) ? 'open' : 'o', browUp: 1 } });
  [[200, 520, .8], [880, 450, .9], [790, 900, .6]].forEach(([x, y, s], i) => questionMark(ctx, x, y, s, clamp((t - wd(24 + i)) / .18), t + i));
} });

// ===== 6. Sanne into the camera: "Goeie vraag." =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  ctx.translate(540, 800); const z = lerp(1.0, 1.1, ease(clamp(lt / (B[7] - B[6])))); ctx.scale(z, z); ctx.translate(-540, -800);
  room2(ctx, t);
  drawGuy(ctx, Object.assign({ x: 540, y: 1760, s: 1050, face: { eyes: 'normal', mouth: talk(t, 27, 28) ? 'open' : 'flat', look: [0, 0], browOne: 1 } }, SANNE));
  questionMark(ctx, 540, 330, 1.0, clamp(lt / .2), t);
  grade3(ctx, 'warm');
} });

// ===== 7. History, sepia. MIDDELEEUWEN: the town parties under a mitre flag =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.12, 1.0, .6, 540, 1100);
  sepiaSky(ctx); roofs(ctx, 1200, 1.1, '#d8b888', '#b89068', '#f6e7b0', 5); ctx.fillStyle = '#b89a70'; ctx.fillRect(-300, 1200, W + 600, 1000); line(ctx, -300, 1200, W + 300, 1200, 7);
  line(ctx, 540, 1200, 540, 420, 14, '#7a5a3a'); ctx.save(); ctx.translate(540, 440); ctx.beginPath(); ctx.moveTo(0, 0); for (let i = 0; i <= 10; i++) ctx.lineTo(i * 32, Math.sin(t * 8 + i * .6) * 14); ctx.lineTo(320, 200 + Math.sin(t * 8 + 6) * 14); for (let i = 10; i >= 0; i--) ctx.lineTo(i * 32, 200 + Math.sin(t * 8 + i * .6) * 14); ctx.closePath(); fillStroke(ctx, '#f6efe0', 7); mitre(ctx, 160, 165 + Math.sin(t * 8 + 3) * 14, .85); ctx.restore();
  [[150, 0], [320, 1], [760, 2], [940, 3]].forEach(([x, i]) => { const hop = Math.abs(Math.sin(lt * 9 + i)) * 40; drawGuy(ctx, { x, y: 1480 - hop, s: 400, noZip: true, longHair: i % 2 === 1, cols: { jacket: ['#8a6a4a', '#6a8a6a', '#8a5a6a', '#6a6a8a'][i], jacketDk: '#555', hair: '#5a3a20', hairDk: '#3a2410' }, arms: { L: [-.25, -.93, 1], R: [.25, -.93, 1] }, face: { eyes: 'happy', mouth: 'open' } }); });
  const R = rng(5); for (let i = 0; i < 30; i++) { const x = R() * W, y = ((R() * 1400 + lt * (300 + R() * 300)) % 1400) + 300; ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 6 + i); ctx.fillStyle = ['#f6efe0', '#c89a60', '#8a5a3a'][i % 3]; ctx.fillRect(-10, -5, 20, 10); ctx.restore(); }
  grade3(ctx, 'sepia');
  timeline(ctx, 0, t); slam(ctx, 'SINT: AL EEUWEN', 540, 420, 64, lt, .15, '#7a4a2a');
} });

// ===== 8. 1800: the tree arrives on a cart across the border DUITSLAND → NL; the timeline marker races on =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  sepiaSky(ctx); ctx.fillStyle = '#c8b080'; ctx.fillRect(-300, 1100, W + 600, 1000); line(ctx, -300, 1100, W + 300, 1100, 7);
  ctx.fillStyle = '#a89060'; ctx.fillRect(-300, 1280, W + 600, 140); line(ctx, -300, 1280, W + 300, 1280, 5); line(ctx, -300, 1420, W + 300, 1420, 5);
  borderSign(ctx, 540, 1240, 1.15);
  const p = clamp(lt / (B[9] - B[8])), cx = lerp(-380, 700, ease(p)), wob = Math.sin(lt * 12) * .04, walk = lt * 15;
  const crossed = cx > 420, ch = hitK(t, B[8] + .95, .4);
  drawGuy(ctx, { x: cx + 420, y: 1420, s: 420, lean: .1, noZip: true, cols: { jacket: '#6a5a4a', jacketDk: '#55483b', hair: '#7a5230', hairDk: '#5a3a20' }, hat: 'cap', arms: { L: [-.25, -.45, 1], R: [-.2, -.5, 1] }, legs: { L: [-.045 + Math.sin(walk) * .08, -Math.max(0, Math.cos(walk)) * .06, -1], R: [.045 - Math.sin(walk) * .08, -Math.max(0, -Math.cos(walk)) * .06, -1] }, face: { eyes: 'normal', mouth: 'smile', turn: .4 } });
  tree(ctx, cx + 20, 1240 - 110, .85, { rot: wob, eyes: [1, 0], mouth: true });
  cart(ctx, cx, 1440, 1.0, lt);
  for (let i = 0; i < 4; i++) line(ctx, cx - 280 - i * 25, 1000 + i * 100, cx - 460 - i * 25, 1000 + i * 100, 9, 'rgba(255,255,255,.55)');
  if (crossed) { const k = clamp((cx - 420) / 120); for (let i = 0; i < 5; i++) sparkle(ctx, 540 + Math.cos(i * 1.3) * 300 * k, 880 - Math.sin(i * 1.3) * 120 * k, 30, 1 - k * .6); }
  grade3(ctx, 'sepia');
  timeline(ctx, lerp(0, 1, ease(clamp(lt / .6))), t); slam(ctx, 'NIEUW: UIT DUITSLAND', 540, 420, 58, lt, .45, '#2f8048');
} });

// ===== 9. The queue: the man in the mitre has ticket 1. The tree sneaks to the front... and gets sent to the back =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  sepiaSky(ctx); bakery(ctx); ctx.fillStyle = '#b89a70'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
  const back = ease(clamp((t - wd(53)) / .3)), sneak = ease(clamp(lt / .4));
  drawGuy(ctx, Object.assign({ x: 470, y: 1500, s: 450, arms: back > 0 ? { L: [-.125, -.375], R: [.32, -.62] } : undefined, face: { eyes: back > 0 ? 'half' : 'happy', mouth: 'smile', turn: .4, look: [1, 0] } }, MITREMAN));
  ctx.save(); ctx.translate(470, 1500 - 1.25 * 450); rrect(ctx, -40, -70, 80, 54, 8); fillStroke(ctx, '#fff6c0', 5); text(ctx, '1', 0, -42, 40, INK, INK, 0); ctx.restore();
  drawGuy(ctx, { x: 700, y: 1500, s: 430, noZip: true, longHair: true, cols: { jacket: '#6a8a6a', jacketDk: '#557055', hair: '#5a3a20', hairDk: '#3a2410' }, face: { eyes: 'normal', mouth: 'flat', turn: -.4, look: [back > 0 ? 1 : -1, 0] } });
  const tx = back > 0 ? lerp(610, 930, back) : lerp(930, 610, sneak), hop = Math.abs(Math.sin(lt * 9)) * 12;
  tree(ctx, tx, 1500 - hop, .82, { rot: back > 0 && back < 1 ? .25 : 0, eyes: back > 0 ? [-1, 0] : [-1, -.3], ticket: back > 0 ? '#2' : null, mouth: true });
  if (back > 0 && back < 1) for (let i = 0; i < 3; i++) line(ctx, tx - 160 - i * 30, 1200 + i * 70, tx - 300 - i * 30, 1200 + i * 70, 9, 'rgba(255,255,255,.6)');
  grade3(ctx, 'sepia');
  timeline(ctx, 1, t); slam(ctx, 'NIEUWKOMER? ACHTERAAN!', 540, 420, 56, t, wd(53), '#d8443a');
} });

// ===== 10. Since then: trees wait at every door while the calendar flips 1-5 Dec; on "weg" it hits 6 and they cheer =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  sepiaSky(ctx); roofs(ctx, 1300, 1.25, '#d8b888', '#b89068', '#f6e7b0', 7); ctx.fillStyle = '#b89a70'; ctx.fillRect(-300, 1300, W + 600, 900); line(ctx, -300, 1300, W + 300, 1300, 7);
  const tGo = wd(62) - .05, go = t > tGo, day = go ? 6 : Math.min(5, 1 + Math.floor((t - B[10]) / ((tGo - B[10]) / 5)));
  [[150, 0], [430, 1], [700, 2], [960, 3]].forEach(([x, i]) => { rrect(ctx, x - 55, 1120, 110, 180, 6); fillStroke(ctx, '#6a4a3a', 6);
    const jump = go ? Math.abs(Math.sin((t - tGo) * 10 + i)) * 60 : 0, tap = go ? 0 : Math.sin(lt * 10 + i * 1.7) * .05;
    tree(ctx, x + 40, 1440 - jump, .55, { rot: tap, eyes: go ? [0, -1] : [i % 2 ? -.6 : .6, .3], blink: !go && ((lt + i * .4) % 1.3) > 1.18, mouth: go || i !== 2 });
    if (go) sparkle(ctx, x + 40, 1060 - jump, 26, 1); });
  if (go) burst(ctx, 540, 640, 280, 14, '#ffd84a');
  dayCal(ctx, 540, 640, 1.1 * (1 + hitK(t, tGo, .3) * .2), day, 0);
  if (go) { for (let i = 0; i < 6; i++) sparkle(ctx, 540 + Math.cos(i) * 230, 640 + Math.sin(i * 1.6) * 200, 34, 1); }
  grade3(ctx, 'sepia');
  timeline(ctx, lerp(1, 2, ease(clamp(lt / .5))), t);
} });

// ===== 11. Payoff: light bulb! Tim points at the tree: "Uit Duitsland? Dan doen we het lekker op z'n Duits!" =====
SHOTS.push({ start: B[11], end: B[12], tr: 'whip', draw(ctx, lt, t) {
  const idea = t > wd(66) - .1, flash = hitK(t, wd(66) - .1, .4);
  punchZ(ctx, t, [wd(66) - .1, wd(72)], 450, 900, .08);
  if (idea) burstBg(ctx, t, '#f2b02a', '#ffd25a', 360, 700, .5); else room2(ctx, t);
  if (idea) { ctx.fillStyle = '#7a3a2a'; ctx.fillRect(-300, 1500, W + 600, 800); line(ctx, -300, 1500, W + 300, 1500, 6); }
  tree(ctx, 820, 1500, 1.15, { mitre: 0, lights: true, eyes: idea ? [-1, 0] : [-1, .3], mouth: true });
  const spring = idea ? Math.max(0, Math.sin(clamp((t - wd(66) + .1) / .35) * Math.PI)) * 70 : 0;
  drawGuy(ctx, { x: 360, y: 1520 - spring, s: 780, arms: idea ? { L: [-.15, -.4, 1], R: [.33, -.82] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: idea ? 'happy' : 'normal', mouth: talk(t, 64, 73) ? 'open' : (idea ? 'grin' : 'o'), turn: .3, look: [1, 0], browUp: idea ? 1 : 0 } });
  bulb(ctx, 360, 1520 - spring - 1.2 * 780, 1.0, clamp((t - wd(66) + .1) / .2));
  if (flash > 0) speedLines(ctx, t, 360, 700, flash);
  slam(ctx, "OP Z'N DUITS!", 540, 210, 84, t, wd(72), '#2a2a2a');
  grade3(ctx, 'warm');
} });

// ===== 12. Sanne holds up her phone: 24 DECEMBER, circled. Tim deflates, the mitre slides off =====
SHOTS.push({ start: B[12], end: B[13], tr: 'cut', draw(ctx, lt, t) {
  const tc = wd(81), endZ = ease(clamp((t - (VO_DUR - .55)) / .4));
  ctx.translate(620, 1000); const z = 1 + endZ * .35; ctx.scale(z, z); ctx.translate(-620, -1000);
  punchZ(ctx, t, [tc], 540, 600, .06);
  room2(ctx, t);
  const slide = clamp((t - tc) / .9);
  tree(ctx, 860, 1500, 1.15, { mitre: slide, lights: true, eyes: slide > .2 ? [-.3, 1] : [-1, 0] });
  const sad = clamp((t - tc - .1) / .4);
  drawGuy(ctx, { x: 620, y: 1540 + sad * 20, s: 700, arms: { L: [-.125, -.375], R: [.125, -.375] }, headTilt: sad * .12, face: { eyes: sad > .5 ? 'half' : 'happy', mouth: sad > .5 ? 'frown' : 'grin', turn: -.3, look: sad > .5 ? [0, .6] : [-1, 0] } });
  const up = ease(clamp(lt / .25));
  drawGuy(ctx, Object.assign({ x: 180, y: 1540, s: 700, arms: { L: [-.125, -.375], R: [lerp(.125, .3, up), lerp(-.375, -.85, up), 1] }, face: { eyes: 'half', mouth: talk(t, 74, 82) ? 'open' : 'smile', turn: .3, look: [1, 0] } }, SANNE));
  phoneCal(ctx, 180 + .3 * 700 + 30, 1540 - .85 * 700 - 40 + (1 - up) * 300, .42, clamp((t - tc) / .3), -.06);
  const big = clamp((t - wd(78)) / .2);
  if (big > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(backOut(big), backOut(big)); phoneCal(ctx, 0, 0, .95, clamp((t - tc) / .3), .04); ctx.restore(); }
  if (slide > 0 && slide < 1) text(ctx, 'woeps', 1000, 900, 46, '#fff', INK, 8);
  grade3(ctx, 'warm');
} });
