// ---------- shot list: "Waarom hebben Nederlanders het zo druk?" (v2, flashy edit) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(16) - .1, wd(24) - .1, wd(36) - .1, wd(48) - .1, wd(56) - .1, wd(78) - .1, wd(91) - .1, wd(100) - .1, wd(110) - .1, VO_DUR + 0.8];
const UP = -260;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;

// ---------- helpers ----------
function burstBg(ctx, t, c1, c2, cx, cy, spin) {
  ctx.fillStyle = c1; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * spin); ctx.fillStyle = c2;
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2600, i * TAU / 18, (i + .5) * TAU / 18); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  const g = ctx.createRadialGradient(cx, cy, 120, cx, cy, 1300); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
}
// a stamp-style label that slams in (scale 2.3 -> 1)
function slam(ctx, str, x, y, size, t, t0, bg = '#d8443a', rot = -.06) {
  const k = clamp((t - t0) / .13); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(2.3, 1, easeIn(k)); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, k * 2); label(ctx, str, 0, 0, size, 1, '#fff', bg); ctx.restore();
}
function flag(ctx, x, y, w, h, cols) { ctx.save(); ctx.translate(x, y); rrect(ctx, -w / 2, -h / 2, w, h, 8); ctx.save(); ctx.clip(); cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-w / 2, -h / 2 + i * h / cols.length, w, h / cols.length + 1); }); ctx.restore(); rrect(ctx, -w / 2, -h / 2, w, h, 8); fillStroke(ctx, null, 5); ctx.restore(); }
function euFlag(ctx, x, y, w, h) { ctx.save(); ctx.translate(x, y); rrect(ctx, -w / 2, -h / 2, w, h, 8); fillStroke(ctx, '#2f4fb0', 5); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; circle(ctx, Math.cos(a) * h * .3, Math.sin(a) * h * .3, h * .05); ctx.fillStyle = '#ffd84a'; ctx.fill(); } ctx.restore(); }
function briefcase(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -18, -44, 36, 16, 6); fillStroke(ctx, null, 6); rrect(ctx, -50, -32, 100, 70, 10); fillStroke(ctx, '#7a5230', 6); line(ctx, -50, -6, 50, -6, 5); rrect(ctx, -8, -12, 16, 14, 3); fillStroke(ctx, '#ffd84a', 3); ctx.restore(); }
function magnifier(ctx, x, y, r, rot = .6) { ctx.save(); ctx.translate(x, y); ctx.save(); ctx.rotate(rot); rrect(ctx, -14, r - 6, 28, r * 1.1, 12); fillStroke(ctx, '#7a5230', 6); ctx.restore(); circle(ctx, 0, 0, r); ctx.fillStyle = 'rgba(200,235,255,.35)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#c8d0dc'; ctx.stroke(); ctx.restore(); }
function dayTile(ctx, x, y, w, h, day, mode, k) {
  // mode 0 empty, 1 work (grey, briefcase), 2 free (gold)
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  const col = mode === 1 ? '#c9ced8' : mode === 2 ? '#ffd23a' : '#ffffff';
  rrect(ctx, -w / 2, -h / 2, w, h, 18); fillStroke(ctx, col, 7);
  rrect(ctx, -w / 2, -h / 2, w, 62, [18, 18, 0, 0]); fillStroke(ctx, mode === 2 ? '#e8443a' : '#2f63c9', 7);
  text(ctx, day, 0, -h / 2 + 33, 38, '#fff', INK, 0);
  if (mode === 1) briefcase(ctx, 0, 30, .9);
  if (mode === 2) text(ctx, 'VRIJ!', 0, 40, 46, '#e8443a', INK, 0);
  ctx.restore();
}
function brickWall(ctx) {
  ctx.fillStyle = '#b5523b'; ctx.fillRect(-300, -300, W + 600, 1800);
  ctx.strokeStyle = 'rgba(80,30,20,.35)'; ctx.lineWidth = 4;
  for (let y = 0, r = 0; y < 1500; y += 46, r++) { line(ctx, -300, y, W + 300, y, 4, 'rgba(80,30,20,.35)'); for (let x = (r % 2) * 60 - 300; x < W + 300; x += 120) line(ctx, x, y, x, y + 46, 4, 'rgba(80,30,20,.35)'); }
  ctx.fillStyle = '#9a9a9a'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
}
function whiteboard(ctx, x, y, s, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y - (1 - easeOut(k)) * 900); ctx.scale(s, s);
  line(ctx, -200, 0, -230, 380, 12); line(ctx, 200, 0, 230, 380, 12);
  rrect(ctx, -300, -340, 600, 360, 14); fillStroke(ctx, '#ffffff', 9);
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2f63c9'; ctx.font = '800 50px Poppins, sans-serif'; ctx.fillText('AGENDA', -260, -285);
  ctx.font = '700 40px Poppins, sans-serif'; ctx.fillStyle = INK; ['1. taart', '2. cadeau', '3. rondvraag'].forEach((s_, i) => ctx.fillText(s_, -260, -205 + i * 62)); ctx.restore();
  ctx.restore();
}

// ===== 0. Hook: EU hours race (NL shortest, Tim chilling on it)... smash cut: "druk, druk, druk" stamps around a frazzled Tim =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const tD = wd(9) - .12;
  if (t < tD) {
    const nk = hitK(t, wd(3) - .05, .35);
    ctx.save(); const [sx, sy] = shake(t, 14 * nk, 3); ctx.translate(sx, sy);
    burstBg(ctx, t, '#2f63c9', '#4778e0', 540, 760, .25);
    const rows = [['GR', ['#0d5eaf', '#ffffff', '#0d5eaf', '#ffffff', '#0d5eaf'], 39.8], ['PL', ['#ffffff', '#dc143c'], 39.5], ['EU', null, 36.1], ['DE', ['#111111', '#dd0000', '#ffce00'], 34.4], ['NL', ['#ae1c28', '#ffffff', '#21468b'], 32.2]];
    rows.forEach(([c, cols, h], i) => {
      const y = 430 + i * 150, nl = c === 'NL';
      const g = .35 + .65 * easeOut(clamp((t - i * .06) / .5)), len = (150 + 560 * (h - 31) / 9) * g;
      if (cols) flag(ctx, 150, y, 120, 80, cols); else euFlag(ctx, 150, y, 120, 80);
      rrect(ctx, 240, y - 44, Math.max(10, len), 88, 16); fillStroke(ctx, nl ? '#ff9a2a' : '#ffffff', 7);
      text(ctx, c, 240 + Math.max(10, len) - 50, y + 2, 40, nl ? '#fff' : INK, INK, nl ? 6 : 0);
      if (nl) { // relaxed Tim lying back on the shortest bar
        drawGuy(ctx, { x: 240 + len + 90, y: y + 44, s: 300, shadow: false, arms: { L: [-.12, -.95, 1], R: [.12, -.95, -1] }, face: { eyes: 'happy', mouth: 'smile', turn: -.2 } });
        if (nk > 0) burst(ctx, 240 + len / 2, y, 120 * nk + 40, 10, '#ffe066', 3, .6);
      }
    });
    ctx.restore();
    label(ctx, 'MINSTE UREN VAN DE EU', 540, 210, 62, 1, '#fff', '#d8443a');
    label(ctx, 'gem. uren werk per week', 540, 1180, 38, clamp(lt / .2), '#fff', '#2a3a6a');
  } else {
    const hk = Math.max(hitK(t, wd(13)), hitK(t, wd(14)), hitK(t, wd(15)));
    ctx.save(); const [sx, sy] = shake(t, 24 * hk + 4, 4); ctx.translate(sx, sy);
    const z = 1 + .05 * hk; ctx.translate(540, 760); ctx.scale(z, z); ctx.translate(-540, -760);
    burstBg(ctx, t, '#e8443a', '#ff6a4a', 540, 760, .9);
    // everything orbits around him, faster and faster
    const sp = 2 + (t - tD) * 2.5;
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + (t - tD) * sp; juggleItem(ctx, i, 540 + Math.cos(a) * 400, 760 + Math.sin(a) * 300, 1.5, a * 2); }
    drawGuy(ctx, { x: 540, y: 760 + .835 * 820, s: 820, shadow: false, headTilt: Math.sin(t * 25) * .05, arms: { L: [-.3, -.85, 1], R: [.3, -.85, -1] }, face: { eyes: 'wide', mouth: 'o', mouthS: 1.4, look: [Math.sin(t * 9), -.3] } });
    for (let i = 0; i < 3; i++) { const ph = (t * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(540 + (i - 1) * 150, 520 - ph * 80); ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(16, 0, 0, 10); ctx.quadraticCurveTo(-16, 0, 0, -24); fillStroke(ctx, '#8fd3ff', 4); ctx.restore(); }
    ctx.restore();
    slam(ctx, 'DRUK!', 250, 330, 92, t, wd(13), '#2a2530', -.18);
    slam(ctx, 'DRUK!', 830, 470, 92, t, wd(14), '#2a2530', .14);
    slam(ctx, 'DRUK!', 540, 1100, 110, t, wd(15), '#2a2530', -.04);
  }
} });

// ===== 1. Week tiles slam in: ma-do flip to WORK, vrijdag glows gold: VRIJ! Tim cheers =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const vk = hitK(t, wd(20), .3);
  ctx.save(); const [sx, sy] = shake(t, 12 * vk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#2fb8a8', '#4ccabb', 540, 520, .2);
  ['MA', 'DI', 'WO', 'DO', 'VR'].forEach((d, i) => {
    const k = clamp((t - B[1] - i * .07) / .22);
    const mode = i < 4 ? (t > wd(18) + i * .1 ? 1 : 0) : (t > wd(20) ? 2 : 0);
    const big = i === 4 && t > wd(20) ? 1 + .18 * easeOut(clamp((t - wd(20)) / .2)) : 1;
    ctx.save(); ctx.translate(540 + (i - 2) * 196, 520 + (i === 4 && t > wd(20) ? -20 : 0)); ctx.scale(big, big); dayTile(ctx, 0, 0, 180, 250, d, mode, k); ctx.restore();
    if (i === 4 && t > wd(20)) for (let j = 0; j < 6; j++) sparkle(ctx, 540 + 2 * 196 + Math.cos(t * 3 + j) * 140, 500 + Math.sin(t * 4 + j * 2) * 160, 24, .5 + .5 * Math.sin(t * 7 + j));
  });
  ctx.save(); ctx.translate(0, UP);
  const yay = t > wd(23) - .1, jump = yay ? Math.abs(Math.sin((t - wd(23)) * 8)) * 60 * Math.max(0, 1 - (t - wd(23)) / 1) : 0;
  drawGuy(ctx, { x: 540, y: 1500 - jump, s: 620, arms: yay ? { L: [-.3, -.95, 1], R: [.3, -.95, -1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: yay ? 'happy' : 'normal', mouth: yay ? 'grin' : 'smile', look: [0, -1] } });
  ctx.restore();
  confetti(ctx, 540 + 2 * 196 - 200, 520, wd(23) - .1, t, 50);
  ctx.restore();
  label(ctx, '4 dagen werken', 540, 220, 64, clamp((t - wd(17)) / .15), '#fff', '#2a3a6a');
} });

// ===== 2. Friday and Saturday fill up: blocks slam into two columns; Tim slowly sweats =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const drops = [[0, wd(25), '#ff7a59', 'dumbbell', 'sport'], [0, wd(26), '#ff9ac0', 'cake', 'verjaardag'], [0, wd(27), '#7cc8f5', 'hammer', 'klusjes'], [1, wd(29), '#7cd67c', 'hockey', 'hockey'], [1, wd(33) - .1, '#ffd84a', 'coffee', '16:30 bijpraten']];
  const hk = Math.max(...drops.map(d => hitK(t, d[1] + .22, .3)));
  ctx.save(); const [sx, sy] = shake(t, 14 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#ffb02e', '#ffcf4a', 540, 700, .2);
  const cols = [[260, 'VRIJDAG', wd(24)], [610, 'ZATERDAG', wd(28)]];
  cols.forEach(([x, name, t0]) => { rrect(ctx, x - 160, 300, 320, 860, 18); fillStroke(ctx, 'rgba(255,255,255,.85)', 7); rrect(ctx, x - 160, 240, 320, 90, [18, 18, 0, 0]); fillStroke(ctx, t > t0 ? '#e8443a' : '#2f63c9', 7); text(ctx, name, x, 286, 44, '#fff', INK, 0); });
  const n = [0, 0];
  drops.forEach(([c, t0, col, kind, lbl]) => {
    const slot = n[c]++; const k = clamp((t - t0) / .22); if (k <= 0) return;
    const x = cols[c][0], yEnd = 1160 - 140 - slot * 280, y = lerp(-200, yEnd, easeIn(k));
    rrect(ctx, x - 145, y - 125, 290, 250, 16); fillStroke(ctx, col, 7);
    icon(ctx, kind, x, y - 30, 1.5); text(ctx, lbl, x, y + 80, lbl.length > 10 ? 30 : 40, '#fff', INK, 7);
    if (k >= 1 && t - t0 - .22 < .3) { const p = (t - t0 - .22) / .3; puff(ctx, x - 150 - p * 40, y + 110, 30, t, '#fff', 2, 1 - p); puff(ctx, x + 150 + p * 40, y + 110, 30, t, '#fff', 4, 1 - p); }
  });
  ctx.restore();
  ctx.save(); ctx.translate(0, UP);
  const stress = clamp((t - wd(25)) / (wd(33) - wd(25)));
  drawGuy(ctx, { x: 930, y: 1500, s: 520, headTilt: Math.sin(t * 20) * .03 * stress, arms: { L: [-.2, -.55, 1], R: [.125, -.375] }, face: { eyes: stress > .6 ? 'wide' : 'normal', mouth: stress > .3 ? 'flat' : 'smile', look: [-1, -.4], browAng: stress * .3, turn: -.3 } });
  if (stress > .4) for (let i = 0; i < 2; i++) { const ph = (t * 1.3 + i / 2) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(1010 + i * 30, 1500 - 520 * .9 + ph * 60); ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(12, 0, 0, 8); ctx.quadraticCurveTo(-12, 0, 0, -18); fillStroke(ctx, '#8fd3ff', 3); ctx.restore(); }
  ctx.restore();
} });

// ===== 3. Kees rings the bell (DING DONG); Tim unrolls a metres-long planner; a magnifier finds the tiny "gaatje" in 5 weeks =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const tOpen = wd(40) - .25, rollK = clamp((t - wd(41)) / 1.0);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[4] - B[3], 540, 1300, 2, 3);
  brickWall(ctx);
  // door
  rrect(ctx, 150, 860, 320, 640, 10); fillStroke(ctx, '#2a2530', 7);
  const open = easeOut(clamp((t - tOpen) / .25));
  ctx.save(); ctx.translate(150, 860); ctx.scale(1 - .75 * open, 1); rrect(ctx, 0, 0, 320, 640, 10); fillStroke(ctx, '#2f63c9', 7); rrect(ctx, 40, 50, 240, 200, 8); fillStroke(ctx, '#bfe6ff', 6); circle(ctx, 280, 360, 14); fillStroke(ctx, '#e8b830', 4); ctx.restore();
  circle(ctx, 520, 1180, 16); fillStroke(ctx, '#e8b830', 5);
  if (t > tOpen) drawGuy(ctx, { x: 330, y: 1500, s: 560, arms: { L: [-.125, -.375], R: [.3, -.5, 1] }, face: { eyes: 'normal', mouth: t > wd(41) && t < we(47) && Math.sin(t * 20) > 0 ? 'open' : 'smile', turn: .4, look: [1, .3] } });
  const ring = t > wd(36) && t < wd(36) + 1.2;
  drawGuy(ctx, Object.assign({ x: 800, y: 1500, s: 580, arms: ring && t < wd(37) + .4 ? { L: [-.4, -.62, 1], R: [.125, -.375] } : { L: [-.2, -.75, 1], R: [.125, -.375] }, prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1] + .04); c.scale(1 / 580, 1 / 580); gift(c, 0, 0, 120, 90, '#7cc8f5'); c.restore(); } }, face: { eyes: rollK > .3 ? 'wide' : 'happy', mouth: rollK > .3 ? 'o' : 'grin', turn: -.4, look: [-1, rollK > .3 ? .8 : 0] } }, KEES));
  // the planner roll unrolls towards Kees and off-screen
  if (rollK > 0) {
    const len = 1300 * easeOut(rollK), x0 = 420, y0 = 1180;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + len, y0 + len * .25); ctx.lineTo(x0 + len, y0 + len * .25 + 140); ctx.lineTo(x0, y0 + 140); ctx.closePath(); fillStroke(ctx, '#fffaf0', 6);
    ctx.clip(); for (let i = 0; i * 80 < len; i++) { const xx = x0 + i * 80, yy = y0 + i * 80 * .25; line(ctx, xx, yy, xx, yy + 150, 2, 'rgba(34,28,34,.25)'); const gap = i === 5; if (!gap) { rrect(ctx, xx + 8, yy + 28 + (i % 3) * 14, 62, 34, 6); ctx.fillStyle = ['#ff7a59', '#7cc8f5', '#ffd84a', '#7cd67c'][i % 4]; ctx.fill(); } } ctx.restore();
  }
  ctx.restore();
  if (t > wd(36) && t < wd(36) + 1.1) { const k = clamp((t - wd(36)) / .15); ctx.save(); ctx.translate(560 + Math.sin(t * 40) * 6, 560); ctx.rotate(-.08); ctx.scale(backOut(k), backOut(k)); label(ctx, 'DING DONG!', 0, 0, 70, 1, '#fff', '#e8b830'); ctx.restore(); }
  if (t > wd(38) && t < tOpen) label(ctx, 'spontaan!', 760, 460, 54, clamp((t - wd(38)) / .15), '#fff', '#3fa35b');
  // magnifier finds the "gaatje"
  const mk = clamp((t - wd(46)) / .3);
  if (mk > 0) { const gx = 420 + 5 * 80 + 40, gy = 1180 + 5 * 80 * .25 + 70 + UP; ctx.save(); ctx.translate(gx, gy); ctx.scale(backOut(mk), backOut(mk)); magnifier(ctx, 0, 0, 110, -.6); text(ctx, 'gaatje', 0, 0, 34, '#d8443a', INK, 0); ctx.restore(); }
  slam(ctx, 'over 5 weken', 540, 300, 70, t, wd(42), '#d8443a');
} });

// ===== 4. "WACHT." freeze; a giant magnifier sweeps over Tim: is he REALLY that busy? =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const hk = hitK(t, wd(48), .35);
  ctx.save(); const [sx, sy] = shake(t, 20 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 540, 800, -.3);
  drawGuy(ctx, { x: 540, y: 820 + .835 * 900, s: 900, shadow: false, face: { eyes: 'normal', mouth: 'flat', look: [Math.sin(t * 3) * .6, 0], browOne: 1 } });
  const mt = clamp((t - wd(49)) / 1.6), mx = lerp(200, 800, Math.sin(mt * Math.PI * .5)), my = 820 + Math.sin(mt * 6) * 60;
  if (t > wd(49) - .1) { magnifier(ctx, mx, my, 170, .5); text(ctx, 'DRUK?', mx, my + 4, 56, '#fff', INK, 9); }
  [[52, 200, 420, 1.1], [54, 880, 380, 1.3], [55, 860, 1080, .9]].forEach(([wi, x, y, s]) => questionMark(ctx, x, y, s, clamp((t - wd(wi)) / .25), t + x));
  ctx.restore();
  slam(ctx, 'WACHT.', 540, 240, 100, t, wd(48), '#2a2530', -.04);
} });

// ===== 5. Planbureau: piles "vroeger" = "nu"; then a counter runs up to 44 hours of free time per week =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const tClock = wd(69) - .15;
  if (t < tClock) {
    burstBg(ctx, t, '#dfe8f5', '#ecf2fa', 540, 700, .15);
    label(ctx, 'PLANBUREAU', 540, 220, 72, clamp(lt / .15), '#fff', '#2f63c9');
    // two piles of to-do boxes, equal height
    [[300, 'vroeger', '#d8c8a8', 0], [780, 'nu', '#7cc8f5', 1]].forEach(([x, lbl, col, i]) => {
      for (let j = 0; j < 5; j++) { const k = clamp((t - wd(61) - i * .25 - j * .07) / .2); if (k <= 0) continue; const y = 1080 - j * 110 - (1 - easeIn(k)) * 600; rrect(ctx, x - 120, y - 50, 240, 100, 12); fillStroke(ctx, col, 6); line(ctx, x - 80, y - 10, x + 60, y - 10, 6, 'rgba(0,0,0,.25)'); line(ctx, x - 80, y + 18, x + 30, y + 18, 6, 'rgba(0,0,0,.25)'); }
      label(ctx, lbl, x, 1180, 50, clamp((t - wd(61) - i * .25) / .2), '#fff', i ? '#2f63c9' : '#8a6a4a');
    });
    const ek = clamp((t - wd(64)) / .15); if (ek > 0) { ctx.save(); ctx.translate(540, 820); ctx.scale(lerp(2.2, 1, easeIn(ek)), lerp(2.2, 1, easeIn(ek))); text(ctx, '=', 0, 0, 220, '#d8443a', INK, 14); ctx.restore(); }
    if (t > wd(63)) label(ctx, 'niet méér te doen', 540, 400, 54, clamp((t - wd(63)) / .15), '#fff', '#d8443a');
  } else {
    const lk = t - tClock, n = Math.round(44 * easeOut(clamp(lk / (wd(73) - tClock))));
    const hk = hitK(t, wd(72) + .1, .35);
    ctx.save(); const [sx, sy] = shake(t, 12 * hk, 3); ctx.translate(sx, sy);
    burstBg(ctx, t, '#3fae5a', '#5cc874', 540, 700, .3);
    bigClock(ctx, 540, 640, 300, clamp(lk / (wd(73) - tClock)) * .9, t);
    ctx.save(); ctx.translate(540, 1080); const sc = 1 + .15 * hk; ctx.scale(sc, sc); text(ctx, n + ' UUR', 0, 0, 150, '#ffffff', INK, 14); ctx.restore();
    ctx.restore();
    label(ctx, 'vrije tijd per week', 540, 240, 62, clamp((t - wd(74)) / .15), '#fff', '#2a3a6a');
    for (let j = 0; j < 8; j++) if (lk > 1) sparkle(ctx, 540 + Math.cos(j * .8 + t) * 420, 640 + Math.sin(j * 1.3 + t) * 380, 26, .5 + .5 * Math.sin(t * 6 + j));
  }
} });

// ===== 6. Everything at once (Tim juggles); then every block in the planner gets a WERK stamp =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  const tPl = wd(84) - .1;
  if (t < tPl) {
    burstBg(ctx, t, '#ff8a2a', '#ffa64a', 540, 760, .7);
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .42 + Math.sin(t * 9 + i * 1.7) * .12, r = 420 + Math.sin(t * 11 + i) * 40; juggleItem(ctx, i, 540 + Math.cos(a) * r, 1000 + Math.sin(a) * r, 1.6, t * 6 + i); }
    drawGuy(ctx, { x: 540, y: 1000 + .835 * 700 - 250, s: 700, shadow: false, arms: { L: [-.3 + Math.sin(t * 14) * .08, -.9, 1], R: [.3 - Math.sin(t * 14) * .08, -.9, -1] }, face: { eyes: 'wide', mouth: 'grin', look: [Math.sin(t * 8), -1] } });
    slam(ctx, 'ALLES TEGELIJK', 540, 220, 72, t, wd(81) - .05, '#2a2530');
  } else {
    burstBg(ctx, t, '#c8402f', '#e05540', 540, 700, .2);
    rrect(ctx, 140, 280, 800, 900, 26); fillStroke(ctx, '#fffaf0', 9); rrect(ctx, 140, 280, 800, 110, [26, 26, 0, 0]); fillStroke(ctx, '#2f63c9', 9); text(ctx, 'MIJN AGENDA', 540, 338, 56, '#fff', INK, 0);
    [['cake', '#ff9ac0'], ['hockey', '#7cd67c'], ['dumbbell', '#ff7a59'], ['coffee', '#ffd84a'], ['hammer', '#7cc8f5'], ['cake', '#b48cff']].forEach(([kind, col], i) => {
      const x = 340 + (i % 2) * 400, y = 500 + Math.floor(i / 2) * 230;
      rrect(ctx, x - 170, y - 95, 340, 190, 16); fillStroke(ctx, col, 6); icon(ctx, kind, x, y, 1.4);
      const sk = clamp((t - wd(88) + .1 - i * .09) / .12); if (sk > 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.18 + i * .05); const sc = lerp(2, 1, easeIn(sk)); ctx.scale(sc, sc); rrect(ctx, -110, -42, 220, 84, 10); ctx.lineWidth = 9; ctx.strokeStyle = '#d8443a'; ctx.stroke(); text(ctx, 'WERK', 0, 2, 56, '#d8443a', INK, 0); ctx.restore(); }
    });
  }
} });

// ===== 7. A Dutch circle birthday turns into a meeting: whiteboard AGENDA, the cake becomes a pie chart =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const meet = t > wd(94) - .1, mk = clamp((t - wd(94) + .1) / .4);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[8] - B[7], 540, 1300, 2, 7);
  room2(ctx, t, true);
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(140 + i * 135, 640); ctx.rotate(Math.sin(i) * .15); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(0, 70); ctx.closePath(); fillStroke(ctx, ['#ff7a59', '#ffd84a', '#7cc8f5', '#7cd67c'][i % 4], 5); ctx.restore(); }
  line(ctx, 60, 640, 1020, 640, 4);
  whiteboard(ctx, 540, 1020, 1.0, mk, t);
  if (mk >= 1) { const pk = clamp((t - wd(99)) / .3); if (pk > 0) { ctx.save(); ctx.translate(745, 770); ctx.scale(backOut(pk) * .55, backOut(pk) * .55); pieCake(ctx, 0, 0, 160, 1, t); ctx.restore(); } }
  const guests = [[110, '#e24b4b', '#7a5230'], [300, '#3fa35b', '#2a1a10'], [780, '#b48cff', '#c8903a'], [970, '#ff9a2a', '#3a2a22']];
  guests.forEach(([x, jc, hc], i) => drawGuy(ctx, { x, y: 1500, s: 470, longHair: i % 2 === 1, noZip: true, cols: { jacket: jc, jacketDk: '#444', hair: hc, hairDk: '#2a1a10' }, arms: meet ? { L: [-.125, -.375], R: [.2, -.5, 1] } : { L: [-.2, -.6, 1], R: [.125, -.375] }, prop: (c, k, p) => { if (meet && k === 'R') { c.save(); c.translate(p[0], p[1]); c.scale(1 / 470, 1 / 470); rrect(c, -30, -50, 60, 70, 6); fillStroke(c, '#ffffff', 4); line(c, -18, -30, 18, -30, 3); line(c, -18, -14, 18, -14, 3); c.restore(); } }, face: { eyes: meet ? 'half' : 'happy', mouth: meet ? 'flat' : 'grin', turn: x < 540 ? .4 : -.4 } }));
  if (!meet) { icon(ctx, 'cake', 540, 1200, 2.4); confetti(ctx, 540, 900, B[7] + .05, t, 40); }
  drawGuy(ctx, { x: 540, y: 1500, s: 520, arms: meet ? { L: [-.125, -.375], R: [.25, -1.0, 1] } : { L: [-.3, -.85, 1], R: [.3, -.85, -1] }, face: { eyes: meet ? 'normal' : 'happy', mouth: meet ? 'open' : 'grin', turn: .3 } });
  ctx.restore();
  slam(ctx, 'VERJAARDAG', 540, 230, 74, t, B[7] + .02, '#ff5a8a');
  if (meet) slam(ctx, '= VERGADERING', 540, 340, 64, t, wd(96) - .05, '#2a2530', .03);
} });

// ===== 8. Split: top IS "niet druk" (relaxed, lots of free time) / bottom VOELT "druk!" (meter slams into the red, steam) =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const D = 760, inK = easeOut(clamp(lt / .25)), feel = t > wd(106) - .1;
  // top
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, D); ctx.clip(); ctx.translate((1 - inK) * -W, 0);
  burstBg(ctx, t, '#3fae5a', '#5cc874', 540, 380, .15);
  bigClock(ctx, 800, 400, 170, .85, t * .2);
  drawGuy(ctx, { x: 300, y: 330 + .835 * 700, s: 700, shadow: false, arms: { L: [-.12, -.95, 1], R: [.12, -.95, -1] }, face: { eyes: 'happy', mouth: 'smile', turn: .2 } });
  label(ctx, 'IS: niet druk', 540, 110, 64, clamp((t - wd(104)) / .15), '#fff', '#2f8048');
  ctx.restore();
  // bottom
  ctx.save(); ctx.beginPath(); ctx.rect(0, D, W, H - D); ctx.clip(); ctx.translate((1 - inK) * W, 0);
  const hk = hitK(t, wd(107) + .2, .35); const [sx, sy] = shake(t, (feel ? 6 : 0) + 14 * hk, 4); ctx.translate(sx, sy);
  burstBg(ctx, t, feel ? '#e8443a' : '#8a8f99', feel ? '#ff6a4a' : '#9aa0aa', 540, 1100, .8);
  const v = feel ? lerp(.15, .97, easeOut(clamp((t - wd(107)) / .4))) + Math.sin(t * 30) * .015 : .15;
  gauge(ctx, 760, 1110, 170, v, 'druk-o-meter');
  drawGuy(ctx, { x: 290, y: 980 + .835 * 700, s: 700, shadow: false, headTilt: feel ? Math.sin(t * 25) * .04 : 0, face: feel ? { eyes: 'wide', mouth: 'o', mouthS: 1.3, browAng: .3 } : { eyes: 'normal', mouth: 'flat' } });
  if (feel) for (let i = 0; i < 3; i++) { const ph = (t * 1.4 + i / 3) % 1; puff(ctx, 200 + i * 90, 860 - ph * 150, 34 + ph * 30, t, '#ffffff', i + 2, (1 - ph) * .9); }
  ctx.restore();
  line(ctx, 0, D, W, D, 18, INK); line(ctx, 0, D, W, D, 10, '#ffffff');
  if (feel) slam(ctx, 'VOELT: druk!', 540, 850, 64, t, wd(107) - .05, '#2a2530', -.03);
} });

// ===== 9. Evening on the sofa: he writes "avondje NIKS" in the planner... pages flip three weeks ahead. Tick. =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[10] - B[9], 540, 1300, 2, 9);
  livingRoom(ctx, t); floorLamp(ctx, 900, 1500, .9); sofa(ctx, 500, 1500, .9);
  const done = t > wd(119) + .1;
  drawGuy(ctx, { x: 420, y: 1500, s: 560, arms: done ? { L: [-.125, -.375], R: [.32, -.85, -1] } : { L: [-.2, -.55, 1], R: [.18, -.5, 1] }, face: { eyes: done ? 'happy' : 'half', mouth: done ? 'grin' : 'flat', look: [1, .6], turn: .3 } });
  ctx.restore();
  // the planner close-up on the right
  const pk = easeOut(clamp((t - wd(111) + .2) / .3));
  if (pk > 0) {
    ctx.save(); ctx.translate(740, 600 + (1 - pk) * 700); ctx.rotate(.05);
    rrect(ctx, -250, -330, 500, 660, 24); fillStroke(ctx, '#d8443a', 9); rrect(ctx, -225, -305, 450, 610, 12); fillStroke(ctx, '#fffaf0', 7);
    const flips = [wd(117), wd(118), wd(119) - .05];
    const week = flips.filter(f => t > f).length;
    text(ctx, week ? 'week +' + week : 'deze week', 0, -245, 48, INK, INK, 0);
    // page flipping
    flips.forEach(f => { const k = clamp((t - f) / .18); if (k > 0 && k < 1) { ctx.save(); ctx.scale(1, Math.cos(k * Math.PI)); rrect(ctx, -225, -305, 450, 610, 12); fillStroke(ctx, '#f2ead8', 6); ctx.restore(); } });
    if (week === 0) { for (let i = 0; i < 5; i++) { rrect(ctx, -190, -180 + i * 90, 380, 66, 10); ctx.fillStyle = ['#ff7a59', '#7cc8f5', '#ffd84a', '#7cd67c', '#ff9ac0'][i]; ctx.fill(); }
      const wk = clamp((t - wd(115)) / .5); if (wk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-200, 220, 400 * wk, 80); ctx.clip(); text(ctx, 'avondje NIKS', 0, 262, 48, '#d8443a', INK, 0); ctx.restore(); } }
    else if (week < 3) { for (let i = 0; i < 6; i++) { rrect(ctx, -190, -180 + i * 75, 380, 56, 10); ctx.fillStyle = ['#7cc8f5', '#ffd84a', '#ff7a59'][(i + week) % 3]; ctx.fill(); } }
    else { for (let i = 0; i < 4; i++) { rrect(ctx, -190, -180 + i * 75, 380, 56, 10); ctx.fillStyle = ['#7cc8f5', '#ffd84a', '#ff7a59', '#7cd67c'][i]; ctx.fill(); }
      rrect(ctx, -200, 140, 400, 120, 14); fillStroke(ctx, '#e8f8e8', 6); text(ctx, 'avondje NIKS', 0, 200, 48, '#2f8048', INK, 0);
      const ck = clamp((t - wd(119) - .1) / .25); if (ck > 0) { ctx.beginPath(); ctx.moveTo(130, 190); ctx.lineTo(160, 230 * 1 - 20 * (1 - ck)); ctx.lineTo(160 + 70 * ck, 120 + (1 - ck) * 70); ctx.lineWidth = 14; ctx.strokeStyle = '#2f8048'; ctx.stroke(); } }
    ctx.restore();
  }
  slam(ctx, 'over 3 weken', 540, 230, 72, t, wd(117) - .05, '#d8443a');
  grade4(ctx, 'cozy', t);
} });
