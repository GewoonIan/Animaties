// ---------- shot list: "Waarom krijgen we eigenlijk een chocoladeletter?" (Tim + Sanne; one voice, speaker-coloured captions) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(11) - .1, wd(20) - .1, wd(29) - .1, wd(34) - .1, wd(39) - .1, wd(41) - .1, wd(49) - .1, wd(63) - .1, wd(71) - .1, wd(80) - .1, wd(86) - .1, we(93) + .1, VO_DUR + .7];
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const TABLE_Y = 1400, CY = 1720, CS = 800; // table top, character feet + size behind the table
const BIG = [[240, 100], [200, 90], [160, 70]], BIGC = ['#d8443a', '#2f8acb', '#7cc87c'], SMALL = [[170, 80]];
const BIG_H = 260, SMALL_H = 80;
const FOLD = { L: [.075, -.53], R: [-.075, -.5] }; // properly folded arms, elbows out
const KID = { noZip: true, cols: { jacket: '#6a5a8a', jacketDk: '#54476e', hair: '#7a5230', hairDk: '#5a3a20' } };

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
// chocolate / bread letter, drawn on an offscreen canvas so bites can be cut out.
// (x, y) = bottom centre, h = cap height. o.kind 'choc' | 'bread', o.bites [[gx, gy, r]] in glyph px (0,0 = bottom centre, cap height 434),
// o.shine 0..1 sweeps a highlight across, o.sx squashes horizontally (turning), o.alpha
const _lc = document.createElement('canvas'); _lc.width = 1000; _lc.height = 900; const _lx = _lc.getContext('2d');
function letterGlyph(ctx, ch, x, y, h, o = {}) {
  const bread = o.kind === 'bread';
  const fill = bread ? '#d9a55a' : '#6e3d22', side = bread ? '#a8743a' : '#3e2012', hi = bread ? '#f2cf8e' : '#9a6040';
  const cx = 500, by = 760, d = 30;
  _lx.setTransform(1, 0, 0, 1, 0, 0); _lx.globalCompositeOperation = 'source-over'; _lx.clearRect(0, 0, 1000, 900);
  _lx.font = '700 620px Poppins'; _lx.textAlign = 'center'; _lx.textBaseline = 'alphabetic'; _lx.lineJoin = 'round';
  _lx.lineWidth = 26; _lx.strokeStyle = INK; for (let i = 0; i <= d; i += 3) _lx.strokeText(ch, cx + i * .7, by + i * .55);
  _lx.fillStyle = side; for (let i = d; i > 0; i -= 2) _lx.fillText(ch, cx + i * .7, by + i * .55);
  _lx.fillStyle = hi; _lx.fillText(ch, cx - 6, by - 7); _lx.fillStyle = fill; _lx.fillText(ch, cx + 3, by + 3);
  _lx.lineWidth = 8; _lx.strokeText(ch, cx, by);
  _lx.globalCompositeOperation = 'source-atop';
  if (bread) { const R = rng(ch.charCodeAt(0)); _lx.fillStyle = 'rgba(120,70,20,.35)'; for (let i = 0; i < 70; i++) { ellipse(_lx, 250 + R() * 500, 300 + R() * 470, 4 + R() * 7, 3 + R() * 4, R() * 3); _lx.fill(); }
    const g = _lx.createLinearGradient(0, 300, 0, 780); g.addColorStop(0, 'rgba(255,230,170,.35)'); g.addColorStop(1, 'rgba(120,60,10,.25)'); _lx.fillStyle = g; _lx.fillRect(0, 0, 1000, 900); }
  else { _lx.fillStyle = 'rgba(255,255,255,.16)'; _lx.beginPath(); _lx.moveTo(220, 300); _lx.lineTo(330, 300); _lx.lineTo(230, 780); _lx.lineTo(120, 780); _lx.fill();
    if (o.shine != null && o.shine > 0 && o.shine < 1) { const sx = lerp(0, 1100, o.shine); _lx.fillStyle = 'rgba(255,255,255,.55)'; _lx.beginPath(); _lx.moveTo(sx, 250); _lx.lineTo(sx + 70, 250); _lx.lineTo(sx - 90, 800); _lx.lineTo(sx - 160, 800); _lx.fill(); } }
  if (o.bites && o.bites.length) { _lx.globalCompositeOperation = 'destination-out'; for (const [gx, gy, r] of o.bites) { for (let k = -2; k <= 2; k++) { circle(_lx, cx + gx + k * r * .42, by + gy + Math.abs(k) * r * .12, r * .5); _lx.fill(); } } }
  const sc = h / 434; ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha; ctx.translate(x, y); ctx.scale(sc * (o.sx == null ? 1 : o.sx), sc); if (o.rot) ctx.rotate(o.rot);
  ctx.drawImage(_lc, -cx, -by); ctx.restore();
}
// side view of a chocolate letter: a slab `th` px thick
function letterSide(ctx, x, y, h, th, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -th / 2, -h, th, h, Math.min(10, th / 3)); fillStroke(ctx, '#6e3d22', 7); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(-th / 2 + 6, -h + 8, Math.max(3, th * .2), h - 16); ctx.restore(); }
function plate(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 300, 62); fillStroke(ctx, '#f6f3ec', 8); ellipse(ctx, 0, -4, 210, 40); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.stroke(); ctx.restore(); }
function homeRoom(ctx, t) {
  room2(ctx, t);
  // standing lamp glow + a garland of paper stars: evening, cosy
  const g = ctx.createRadialGradient(150, 520, 20, 150, 520, 700); g.addColorStop(0, 'rgba(255,210,130,.55)'); g.addColorStop(1, 'rgba(255,210,130,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2200);
  line(ctx, 150, 560, 150, 1500, 8); ctx.beginPath(); ctx.moveTo(70, 560); ctx.lineTo(110, 420); ctx.lineTo(190, 420); ctx.lineTo(230, 560); ctx.closePath(); fillStroke(ctx, '#f4d38a', 6);
  for (let i = 0; i < 7; i++) star5(ctx, 330 + i * 110, 250 + Math.sin(i * 1.3) * 22, 20, Math.sin(t * 2 + i) * .2, i % 2 ? '#ffd84a' : '#ff8a5a');
}
function livingTable(ctx, y = TABLE_Y) {
  ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.lineTo(W + 300, y + 40); ctx.lineTo(-300, y + 40); ctx.closePath(); fillStroke(ctx, '#9a5a32', 8);
  ctx.fillStyle = '#7a4424'; ctx.fillRect(-300, y + 40, W + 600, 1200); line(ctx, -300, y + 40, W + 300, y + 40, 7);
  ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let x = -40; x < W; x += 180) ctx.fillRect(x, y + 70, 8, 900);
}
function stack(ctx, x, y, sizes, cols) { let yy = y; sizes.forEach(([w, h], i) => { gift(ctx, x + (i % 2 ? 8 : -6), yy, w, h, cols[i % cols.length], i % 2 ? '#ffffff' : '#ffd84a'); yy -= h; }); return yy - 10; }
function sepiaRoom(ctx, t) { ctx.fillStyle = '#d8c09a'; ctx.fillRect(-300, -300, W + 600, 2400); for (let x = -300; x < W + 300; x += 120) line(ctx, x, -300, x, 1500, 4, 'rgba(90,60,30,.2)'); ctx.fillStyle = '#9a7a52'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
  // old window + oil lamp
  rrect(ctx, 700, 340, 260, 360, 10); fillStroke(ctx, '#3a3040', 9); line(ctx, 830, 340, 830, 700, 7); line(ctx, 700, 520, 960, 520, 7);
  line(ctx, 300, -100, 300, 300, 5); ctx.beginPath(); ctx.moveTo(250, 300); ctx.lineTo(350, 300); ctx.lineTo(320, 400); ctx.lineTo(280, 400); ctx.closePath(); fillStroke(ctx, '#c8a050', 6);
  const g = ctx.createRadialGradient(300, 420, 10, 300, 420, 600); g.addColorStop(0, 'rgba(255,230,160,.5)'); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -100, 1200, 1400); }
// the white sheet over the gift stacks. lift 0..1 pulls it up and away
function sheet(ctx, lift, t) {
  if (lift >= 1) return; const k = easeIn(clamp(lift)); ctx.save(); ctx.translate(lerp(0, 700, k), lerp(0, -1500, k)); ctx.rotate(k * .5);
  const w = Math.sin(t * 2) * 6; ctx.beginPath(); ctx.moveTo(60, 1500); ctx.lineTo(90, 1250 + w); ctx.quadraticCurveTo(250, 1080, 400, 1250); ctx.quadraticCurveTo(540, 1020 - w, 680, 1250); ctx.quadraticCurveTo(830, 1100, 990, 1250 + w); ctx.lineTo(1020, 1500); ctx.closePath(); fillStroke(ctx, '#fbf6ea', 8);
  for (const [x0, y0, x1, y1] of [[250, 1160, 210, 1480], [540, 1110, 560, 1480], [830, 1170, 860, 1480], [400, 1260, 380, 1480], [680, 1260, 700, 1480]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 - 20, (y0 + y1) / 2, x1, y1); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.stroke(); }
  ctx.restore();
}
function oldStacks(ctx) {
  const tops = [];
  tops.push(stack(ctx, 250, 1500, [[220, 120], [180, 100]], ['#b8865a', '#8aa07a']));
  tops.push(stack(ctx, 540, 1500, [[240, 140], [190, 110]], ['#9a8ab0', '#c8a46a']));
  tops.push(stack(ctx, 830, 1500, [[220, 110], [170, 90]], ['#7aa0b8', '#c08070']));
  return tops;
}
function balance(ctx, x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -110, -30, 220, 40, 12); fillStroke(ctx, '#c8a050', 7); rrect(ctx, -16, -330, 32, 300, 8); fillStroke(ctx, '#d9b25a', 6);
  // needle + dial
  ctx.beginPath(); ctx.arc(0, -330, 70, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); line(ctx, 0, -405, 0, -390, 6);
  ctx.save(); ctx.translate(0, -330); ctx.rotate(ang); line(ctx, 0, 0, 0, -80, 7, '#d8443a');
  // beam
  rrect(ctx, -240, -10, 480, 20, 8); fillStroke(ctx, '#d9b25a', 6); circle(ctx, 0, 0, 18); fillStroke(ctx, '#c8a050', 5);
  const pans = [];
  for (const sx of [-1, 1]) { const px = sx * 230; ctx.save(); ctx.translate(px, 0); ctx.rotate(-ang); line(ctx, 0, 0, -80, 170, 4); line(ctx, 0, 0, 80, 170, 4); ctx.beginPath(); ctx.moveTo(-120, 170); ctx.quadraticCurveTo(0, 230, 120, 170); ctx.closePath(); fillStroke(ctx, '#e8c060', 6); ctx.restore();
    pans.push([px * Math.cos(ang) - 0, px * Math.sin(ang)]); }
  ctx.restore(); ctx.restore();
  // world positions of the pan floors (where a letter stands)
  return pans.map(([px, py]) => [x + px * s, y + (-330 + py + 172) * s]);
}
function folder(ctx, x, y, s, rot, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = backOut(clamp(k)) * s; ctx.scale(sc, sc);
  rrect(ctx, -190, -260, 380, 520, 10); fillStroke(ctx, '#ffffff', 8); ctx.fillStyle = '#d8443a'; ctx.fillRect(-186, -256, 372, 90); text(ctx, 'AANBIEDING', 0, -208, 46, '#fff', INK, 0);
  letterGlyph(ctx, 'W', 0, 190, 300); ctx.restore();
}

// ===== 0. Hook: a chocolate T with googly eyes on a plate; on "waarom" a big question mark plops above it =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const tw = wd(7) - .08, why = lt > tw, wHit = hitK(lt, tw, .3), land = hitK(lt, .02, .3);
  const cx = 540, cy = 900;
  ctx.save(); const [sx, sy] = shake(t, 20 * wHit + 14 * land, 3); ctx.translate(sx, sy);
  const z = 1 + lt * .035; ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  const punch = hitK(lt, wd(5) - .05, .35); ctx.translate(cx, cy); ctx.scale(1 + punch * .08, 1 + punch * .08); ctx.translate(-cx, -cy);
  if (!why) burstBg(ctx, t, '#e8892a', '#f4a945', cx, cy, .25); else burstBg(ctx, t, '#5a2fb0', '#7a4bd8', cx, cy, -.4);
  // chocolate letters raining down behind the T (they freeze and tumble away on "waarom")
  { const R = rng(9), CH = 'AMSKWJBEPLRN';
    for (let i = 0; i < 16; i++) { const ch = CH[i % CH.length], x = 60 + R() * 960, sp = 420 + R() * 380, ph = R() * 2400, sz = 90 + R() * 90, rs = (R() - .5) * 4;
      let y = ((ph + lt * sp) % 2300) - 250; let rot = rs * lt + R() * 6;
      if (why) { const f = lt - tw; y += f * f * 2600; rot += f * rs * 3; }
      if (Math.abs(x - cx) < 230 && y > 380 && y < 1200) continue;
      letterGlyph(ctx, ch, x, y, sz, { rot: rot * .3 }); } }
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ellipse(ctx, cx, 1150, 360, 50); ctx.fill();
  plate(ctx, cx, 1120, 1.1);
  const hop = why ? Math.abs(Math.sin((lt - tw) * 10)) * 26 * Math.max(0, 1 - (lt - tw) / .8) : Math.abs(Math.sin(lt * 7)) * 14;
  const sq = 1 + land * .12;
  const dance = why ? Math.sin((lt - tw) * 40) * .06 * Math.max(0, 1 - (lt - tw) / .5) : Math.sin(lt * 7) * .07;
  ctx.save(); ctx.translate(cx, 1112 - hop); ctx.rotate(dance); ctx.scale(1 / sq, sq); letterGlyph(ctx, 'T', 0, 0, 560, { shine: (lt * .7) % 1.6 }); ctx.restore();
  // face on the crossbar
  const fy = 1112 - hop - 560 * .9 * sq, blink = (lt % 2.2) > 2.08;
  googly(ctx, cx - 75, fy + 10, 50, why ? .1 : .5, why ? -1 : .3, blink && !why); googly(ctx, cx + 85, fy + 10, 50, why ? .1 : .5, why ? -1 : .3, blink && !why);
  if (!why) { ctx.beginPath(); ctx.arc(cx + 5, fy + 150, 40, .25, Math.PI - .25); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); }
  else { ellipse(ctx, cx + 5, fy + 175, 26, 32); ctx.fillStyle = '#2a0f08'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); }
  if (!why) for (let i = 0; i < 3; i++) sparkle(ctx, cx + [-260, 250, 200][i], [620, 560, 980][i], 30 + Math.sin(lt * 6 + i) * 10, .9);
  ctx.restore();
  questionMark(ctx, cx, 360, 1.25, clamp((lt - tw) / .25), t);
  label(ctx, 'WAAROM EEN LETTER?', 540, 150, 64, 1, '#fff', '#d8443a');
  grade3(ctx, 'warm');
} });

// ===== 1. 5 december: Sanne unwraps an S, Tim a T =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 1100);
  homeRoom(ctx, t);
  const sUp = ease(clamp((t - wd(14)) / .3)), tUp = ease(clamp((t - wd(17)) / .3));
  const SX = 230, TX = 850, S = CS, sStk = 440, tStk = 650;
  const sTop = TABLE_Y + 10 - BIG_H, tTop = TABLE_Y + 10 - 100;
  const sRest = [(sStk - SX) / S, (sTop - 30 - CY) / S], tRest = [(tStk - TX) / S, (tTop - 30 - CY) / S];
  const sArm = [lerp(sRest[0], .26, sUp), lerp(sRest[1], -1.0, sUp), 1], tArm = [lerp(tRest[0], -.26, tUp), lerp(tRest[1], -1.0, tUp), 1];
  drawGuy(ctx, Object.assign({ x: SX, y: CY, s: S, arms: { L: [-.125, -.375], R: sArm }, face: { eyes: sUp > .5 ? 'happy' : 'normal', mouth: sUp > .5 ? 'open' : 'smile', turn: .3, look: [.6, sUp > .5 ? -.5 : .3] } }, SANNE));
  drawGuy(ctx, { x: TX, y: CY, s: S, arms: { L: tArm, R: [.125, -.375] }, face: { eyes: tUp > .5 ? 'happy' : 'normal', mouth: 'smile', turn: -.3, look: [-.6, tUp > .5 ? -.5 : .3] } });
  livingTable(ctx);
  stack(ctx, sStk, TABLE_Y + 10, BIG, BIGC);
  stack(ctx, tStk, TABLE_Y + 10, [[200, 100]], ['#ffb02e']);
  letterGlyph(ctx, 'S', SX + sArm[0] * S, CY + sArm[1] * S + 60, 170, { shine: sUp > 0 ? (lt * .8) % 1.5 : 2 });
  letterGlyph(ctx, 'T', TX + tArm[0] * S, CY + tArm[1] * S + 60, 170, { shine: tUp > 0 ? (lt * .8 + .5) % 1.5 : 2 });
  for (const [k, x] of [[sUp, SX + .26 * S], [tUp, TX - .26 * S]]) if (k > 0) for (let i = 0; i < 3; i++) sparkle(ctx, x + [-90, 90, 0][i], CY - 1.0 * S - [-20, 10, 120][i], 24 * k, k);
  slam(ctx, '5 DECEMBER', 540, 230, 70, lt, .05, '#d8443a');
  grade3(ctx, 'warm');
} });

// ===== 2. Tim holds his skinny T up and points at a huge W in a folder =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.04, 1.12, B[3] - B[2], 400, 800);
  homeRoom(ctx, t);
  const S = 820, X = 300, fk = clamp((t - wd(24) + .15) / .3), big = hitK(t, wd(26), .35);
  drawGuy(ctx, { x: X, y: 1660, s: S, arms: { L: [-.22, -.98, 1], R: fk > 0 ? [.3, -.78] : [.125, -.375] }, face: { eyes: 'wide', mouth: talk(t, 20, 28) ? 'open' : 'smile', turn: .3, look: [1, -.3], browUp: 1 } });
  letterGlyph(ctx, 'T', X - .22 * S, 1660 - .98 * S + 60, 160);
  livingTable(ctx, 1300);
  folder(ctx, 760, 760, .85 + big * .08, .06, fk);
  if (t > wd(26)) slam(ctx, 'XL', 905, 975, 64, t, wd(26), '#ffb02e', .2);
  grade3(ctx, 'warm');
} });

// ===== 3. Sanne: "Weegt precies hetzelfde. Alleen dunner." Balance settles level, then both letters turn side-on =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const turnT = wd(32) - .05, tk = clamp((t - turnT) / .35);
  cam(ctx, lt, 1.0, 1.0, 1); ctx.translate(540, 900); const z = lerp(1, 1.16, ease(tk)); ctx.scale(z, z); ctx.translate(-lerp(540, 680, ease(tk)), -900);
  homeRoom(ctx, t);
  drawGuy(ctx, Object.assign({ x: 230, y: 1640, s: 720, headTilt: t < wd(31) ? Math.sin(lt * 18) * .12 : 0, face: { eyes: 'half', mouth: talk(t, 29, 33) ? 'open' : 'flat', turn: .45, look: [1, 0] } }, SANNE));
  livingTable(ctx, 1300);
  const ang = .32 * Math.cos(lt * 9) * Math.exp(-lt * 3.2);
  const pans = balance(ctx, 700, 1300, 1.0, ang);
  const ks = Math.abs(Math.cos(tk * Math.PI / 2));
  if (tk < .5) { letterGlyph(ctx, 'W', pans[0][0], pans[0][1], 140, { sx: ks }); letterGlyph(ctx, 'T', pans[1][0], pans[1][1], 140, { sx: ks }); }
  else { const e = (tk - .5) * 2; letterSide(ctx, pans[0][0], pans[0][1], 140, 18 * e + 2); letterSide(ctx, pans[1][0], pans[1][1], 140, 52 * e + 2);
    label(ctx, 'DUN', pans[0][0], pans[0][1] - 210, 46, clamp((t - turnT - .3) / .2), '#fff', '#2f8acb'); label(ctx, 'DIK', pans[1][0], pans[1][1] - 210, 46, clamp((t - turnT - .45) / .2), '#fff', '#2f8acb'); }
  label(ctx, '= EVEN ZWAAR', 700, 560, 56, clamp((t - wd(31)) / .25), '#fff', '#2f8048');
  grade3(ctx, 'warm');
} });

// ===== 4. Tim folds his arms: "Waarom dan überhaupt een letter?" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.08, B[5] - B[4], 540, 800);
  homeRoom(ctx, t);
  drawGuy(ctx, { x: 540, y: 1720, s: 1000, arms: FOLD, headTilt: -.05, face: { eyes: 'half', mouth: talk(t, 34, 38) ? 'open' : 'frown', browAng: .3, turn: .15, look: [.3, 0] } });
  grade3(ctx, 'warm');
} });

// ===== 5. Mystery: Sanne opens her mouth, nothing comes out; she looks into the camera. "Goeie vraag." =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const snap = clamp(lt / .12); ctx.translate(540, 800); const z = lerp(1.15, 1.0, ease(snap)) + lt * .03; ctx.scale(z, z); ctx.translate(-540, -800);
  homeRoom(ctx, t);
  const atCam = lt > .45;
  drawGuy(ctx, Object.assign({ x: 540, y: 1760, s: 1050, face: atCam ? { eyes: 'normal', mouth: 'o', mouthS: .9, look: [0, 0], browOne: 1 } : { eyes: 'normal', mouth: 'o', mouthS: 1.3, look: [-1, 0], turn: -.2 } }, SANNE));
  questionMark(ctx, 540, 330, 1.0, clamp((lt - .2) / .25), t);
  grade3(ctx, 'warm');
} });

// ===== 6. Sepia, end of the 1800s: gift stacks under a white sheet; the sheet whips off on "laken" =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  const tl = wd(48) + .05, lk = clamp((t - tl) / .4);
  cam(ctx, lt, 1.0, 1.07, B[7] - B[6], 540, 1200);
  ctx.save(); ctx.translate(540, 1300); ctx.scale(1.3, 1.3); ctx.translate(-540, -1500);
  sepiaRoom(ctx, t); const tops = oldStacks(ctx);
  ['J', 'A', 'K'].forEach((ch, i) => { const k = clamp((t - tl - .15 - i * .12) / .25); if (k > 0) { letterGlyph(ctx, ch, [250, 540, 830][i], tops[i] + 6, 150 * backOut(k), { kind: 'bread' }); if (k < 1) sparkle(ctx, [250, 540, 830][i] + 70, tops[i] - 150, 30, 1 - k); } });
  sheet(ctx, lk, t);
  ctx.restore();
  slam(ctx, 'EIND 1800', 540, 200, 72, lt, .1, '#7a4a2a');
  grade3(ctx, 'sepia');
} });

// ===== 7. The sheet comes off: a bread letter on every stack (J, A, K) =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const zk = clamp((t - wd(57)) / 1.2);
  ctx.translate(540, 1000); const z = lerp(1.0, 1.08, ease(zk)); ctx.scale(z, z); ctx.translate(-540, -1000);
  ctx.save(); ctx.translate(540, 1300); ctx.scale(1.3, 1.3); ctx.translate(-540, -1500);
  sepiaRoom(ctx, t); const tops = oldStacks(ctx);
  ['J', 'A', 'K'].forEach((ch, i) => letterGlyph(ctx, ch, [250, 540, 830][i], tops[i] + 6, 150, { kind: 'bread' }));
  ctx.restore();
  label(ctx, 'BROODDEEG', 540, 200, 64, clamp((t - wd(56) + .1) / .25), '#fff', '#7a4a2a');
  label(ctx, 'VOORLETTER = JOUW STAPEL', 540, 330, 48, clamp((t - wd(58)) / .25), '#fff', '#d8443a');
  grade3(ctx, 'sepia');
} });

// ===== 8. A kid sees his own letter (K) and runs to it =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[9] - B[8], 700, 1100);
  ctx.save(); ctx.translate(540, 1300); ctx.scale(1.3, 1.3); ctx.translate(-540, -1500);
  sepiaRoom(ctx, t); const tops = oldStacks(ctx);
  ['J', 'A', 'K'].forEach((ch, i) => letterGlyph(ctx, ch, [250, 540, 830][i], tops[i] + 6, 150, { kind: 'bread' }));
  const seen = lt > .35, run = clamp((lt - .55) / 1.0), x = lerp(-160, 680, run < 0 ? 0 : ease(run)) + (lt < .55 ? lt * 200 : 0);
  const legs = run > 0 && run < 1 ? { L: [-.045 + Math.sin(lt * 20) * .09, -Math.max(0, Math.cos(lt * 20)) * .07, -1], R: [.045 - Math.sin(lt * 20) * .09, -Math.max(0, -Math.cos(lt * 20)) * .07, -1] } : undefined;
  drawGuy(ctx, Object.assign({ x, y: 1500 - (run > 0 && run < 1 ? Math.abs(Math.sin(lt * 20)) * 14 : 0), s: 430, legs, arms: seen ? { L: [-.25, -.95, 1], R: [.25, -.95, 1] } : undefined, face: seen ? { eyes: 'happy', mouth: 'open', turn: .3, blush: 1 } : { eyes: 'normal', mouth: 'smile', turn: .3, look: [1, 0] } }, KID));
  if (seen) { text(ctx, '!', x + 30, 1500 - 430 * 1.2 - Math.sin(lt * 8) * 8, 120, '#ffd84a', INK, 14); }
  if (run >= 1) for (let i = 0; i < 3; i++) sparkle(ctx, 830 + [-90, 90, 0][i], tops[2] - [60, 90, 200][i], 26, .9);
  ctx.restore();
  grade3(ctx, 'sepia');
} });

// ===== 9. "Pling": the bread K becomes a shiny chocolate K and the picture turns from sepia to colour =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  const tm = wd(75) - .05, mk = clamp((t - tm) / .35), flash = hitK(t, tm, .4);
  cam(ctx, lt, 1.0, 1.08, B[10] - B[9], 540, 800);
  ctx.fillStyle = mk > 0 ? '#c84a3a' : '#c8a070'; ctx.fillRect(-300, -300, W + 600, 2400);
  burstBg(ctx, t, '#b8443a', '#d0604a', 540, 760, .15);
  ctx.fillStyle = '#7a4424'; ctx.fillRect(-300, 1180, W + 600, 900); line(ctx, -300, 1180, W + 300, 1180, 8);
  gift(ctx, 540, 1190, 520, 230, '#7aa0b8', '#ffd84a');
  const by = 1190 - 230 + 4;
  if (mk < 1) letterGlyph(ctx, 'K', 540, by, 500, { kind: 'bread', alpha: 1 - mk });
  if (mk > 0) letterGlyph(ctx, 'K', 540, by - flash * 30, 500 * (1 + flash * .06), { alpha: mk, shine: clamp((t - tm - .3) / .8) });
  if (flash > 0) { ctx.save(); ctx.globalAlpha = flash; circle(ctx, 540, by - 250, 200 + (1 - flash) * 500); ctx.lineWidth = 30 * flash; ctx.strokeStyle = '#fff6c0'; ctx.stroke(); ctx.restore(); }
  if (mk > 0) for (let i = 0; i < 5; i++) sparkle(ctx, 540 + [-300, 300, -220, 250, 0][i], by - [450, 380, 100, 140, 560][i], 34 + Math.sin(lt * 7 + i) * 10, mk);
  label(ctx, 'CHOCOLADE WORDT BETAALBAAR', 540, 200, 50, clamp(lt / .2), '#fff', '#5a3220');
  ctx.save(); ctx.globalAlpha = 1 - mk; grade3(ctx, 'sepia'); ctx.restore();
  ctx.save(); ctx.globalAlpha = mk; grade3(ctx, 'warm'); ctx.restore();
} });

// ===== 10. Now: Sanne's big stack with her S on top, Tim's small one with his T =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  const zk = ease(clamp(lt / (B[11] - B[10])));
  ctx.translate(330, 1100); const z = lerp(1.35, 1.0, zk); ctx.scale(z, z); ctx.translate(-330, -1100);
  homeRoom(ctx, t); livingTable(ctx);
  const sTop = stack(ctx, 330, TABLE_Y + 10, [[260, 120], [220, 110], [190, 90], [150, 70]], ['#d8443a', '#2f8acb', '#7cc87c', '#ffb02e']);
  const tTop = stack(ctx, 790, TABLE_Y + 10, SMALL, ['#9a8ab0']);
  letterGlyph(ctx, 'S', 330, sTop + 6, 150, { shine: (lt * .8) % 1.5 }); letterGlyph(ctx, 'T', 790, tTop + 6, 150);
  label(ctx, 'SANNE', 330, sTop - 210, 44, clamp((lt - .2) / .2), '#fff', '#d65a8a'); label(ctx, 'TIM', 790, tTop - 210, 44, clamp((lt - .5) / .2), '#fff', '#2a3a6a');
  grade3(ctx, 'warm');
} });

// ===== 11. Tim swaps: Sanne's S goes behind his back, his T goes on top of her big stack =====
SHOTS.push({ start: B[11], end: B[12], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.04, B[12] - B[11]);
  homeRoom(ctx, t);
  const X = 580, S = CS, Y = CY;
  const SXs = 350, TXs = 830, sTop = TABLE_Y + 10 - BIG_H, tTop = TABLE_Y + 10 - SMALL_H;
  const look = lt < .25 ? Math.sin(lt * 20) : 0;
  const grabS = clamp((lt - .25) / .2), hideS = clamp((lt - .45) / .2), grabT = clamp((lt - .5) / .2), moveT = clamp((lt - .7) / .35), nod = lt > 1.1;
  // L arm: to the S on Sanne's stack, then down behind his back
  const sHand = [(SXs - X) / S, (sTop - 40 - Y) / S];
  const L = hideS > 0 ? [lerp(sHand[0], -.2, hideS), lerp(sHand[1], -.4, hideS), 1] : [lerp(-.125, sHand[0], ease(grabS)), lerp(-.375, sHand[1], ease(grabS)), 1];
  // R arm: to his own T, then over to Sanne's stack
  const tHand = [(TXs - X) / S, (tTop - 40 - Y) / S], sDrop = [(SXs - X) / S + .05, (sTop - 40 - Y) / S - .02];
  const R = moveT > 0 ? [lerp(tHand[0], sDrop[0], ease(moveT)), lerp(tHand[1], sDrop[1], ease(moveT)) - Math.sin(moveT * Math.PI) * .12, 1] : [lerp(.125, tHand[0], ease(grabT)), lerp(-.375, tHand[1], ease(grabT)), 1];
  const sHeld = grabS >= 1, tHeld = grabT >= 1;
  drawGuy(ctx, { x: X, y: Y, s: S, arms: { L, R }, headTilt: nod ? Math.sin((lt - 1.1) * 12) * .08 : 0,
    propBehind: (c, k, p) => { if (k === 'L' && sHeld && hideS > .5) { c.save(); c.scale(1 / S, 1 / S); letterGlyph(c, 'S', p[0] * S, p[1] * S + 40, 150); c.restore(); } },
    face: nod ? { eyes: 'happy', mouth: 'smile', turn: 0 } : { eyes: 'normal', mouth: 'flat', look: [look, 0], turn: look * .3, browOne: 1 } });
  livingTable(ctx);
  stack(ctx, SXs, TABLE_Y + 10, BIG, BIGC);
  stack(ctx, TXs, TABLE_Y + 10, SMALL, ['#9a8ab0']);
  // the letters
  if (!sHeld) letterGlyph(ctx, 'S', SXs, sTop + 6, 150); else if (hideS <= .5) letterGlyph(ctx, 'S', X + L[0] * S, Y + L[1] * S + 40, 150);
  if (!tHeld) letterGlyph(ctx, 'T', TXs, tTop + 6, 150); else if (moveT < 1) letterGlyph(ctx, 'T', X + R[0] * S, Y + R[1] * S + 40, 150); else letterGlyph(ctx, 'T', SXs, sTop + 6, 150);
  if (moveT >= 1) for (let i = 0; i < 3; i++) sparkle(ctx, SXs + [-100, 100, 0][i], sTop - [40, 80, 190][i], 26, clamp((lt - 1.05) / .2));
  if (nod) label(ctx, 'NU VAN TIM', SXs, sTop - 250, 50, clamp((lt - 1.1) / .2), '#fff', '#2f8048');
  grade3(ctx, 'warm');
} });

// ===== 12. Payoff: Sanne comes back, takes the T and eats it. "Welke T?" Tim looks into the camera =====
SHOTS.push({ start: B[12], end: B[13], tr: 'cut', draw(ctx, lt, t) {
  homeRoom(ctx, t);
  const SXs = 370, sTop = TABLE_Y + 10 - BIG_H, S = CS, TX = 840;
  const walk = clamp(lt / .6), sx = lerp(-200, 160, ease(walk));
  const reach = clamp((lt - .7) / .25), raise = clamp((lt - 1.0) / .3);
  const BT = [1.5, 1.95, 2.4], bites = BT.map(b => lt > b), gone = lt > 2.6;
  const fullMouth = lt > 1.5;
  const handTarget = [(SXs + 10 - sx) / S, (sTop - 40 - CY) / S], mouth = [.08, -.78];
  const R = raise > 0 ? [lerp(handTarget[0], mouth[0], ease(raise)), lerp(handTarget[1], mouth[1], ease(raise)), 1] : [lerp(.125, handTarget[0], ease(reach)), lerp(-.375, handTarget[1], ease(reach)), 1];
  const chew = fullMouth && Math.sin(lt * 16) > 0;
  const speaking = t > wd(102) - .05;
  const atCam = t > wd(102) - .3;
  drawGuy(ctx, { x: TX, y: CY, s: S, arms: { L: [-.125, -.375], R: [.125, -.375] },
    face: atCam ? { eyes: 'half', mouth: 'flat', look: [0, 0], turn: 0 } : lt > 1.5 ? { eyes: 'wide', mouth: 'o', mouthS: 1.1, look: [-1, 0], turn: -.35 } : { eyes: 'happy', mouth: 'smile', turn: -.3 } });
  drawGuy(ctx, Object.assign({ x: sx, y: CY - (walk < 1 ? Math.abs(Math.sin(lt * 18)) * 10 : 0), s: S, arms: { L: [-.125, -.375], R: gone ? [.125, -.375] : R },
    face: fullMouth ? { eyes: speaking ? 'half' : 'happy', mouth: chew || speaking ? 'wavy' : 'flat', blush: 1, look: [1, 0], turn: .35 } : { eyes: 'normal', mouth: 'smile', turn: .3, look: [1, .3] } }, SANNE));
  livingTable(ctx);
  stack(ctx, SXs, TABLE_Y + 10, BIG, BIGC);
  stack(ctx, TX, TABLE_Y + 10, SMALL, ['#9a8ab0']);
  // the T: on the stack, then in Sanne's hand, then bitten away
  const bl = []; if (bites[0]) bl.push([150, -440, 150]); if (bites[1]) bl.push([-150, -440, 160]); if (bites[2]) bl.push([0, -250, 260]);
  if (!gone) { if (reach < 1) letterGlyph(ctx, 'T', SXs, sTop + 6, 150); else letterGlyph(ctx, 'T', sx + R[0] * S + 30, CY + R[1] * S + 60, 150, { bites: bl, rot: raise * -.3 }); }
  for (let i = 0; i < 3; i++) if (bites[i]) { const k = clamp((lt - BT[i]) / .35); if (k < 1) for (let j = 0; j < 4; j++) { circle(ctx, sx + .1 * S + Math.cos(j * 1.7 + i) * 60 * k, CY - .8 * S + 120 * k * k + j * 6, 7); fillStroke(ctx, '#6e3d22', 3); } }
  if (lt > 1.5 && lt < 2.6) text(ctx, bites[1] && !bites[2] ? 'HAP!!' : 'HAP!', sx + 260, CY - 1.15 * S, 70, '#fff', INK, 12);
  grade3(ctx, 'warm');
} });
