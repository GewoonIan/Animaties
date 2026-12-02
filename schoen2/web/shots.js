// ---------- shot list: "Waarom zetten we onze schoen?" v2 (Tim + Sanne; one voice, speaker-coloured captions) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(12) - .1, wd(21) - .1, wd(39) - .1, wd(41) - .1, wd(59) - .1, wd(73) - .1, wd(86) - .1, wd(99) - .1, wd(113) - .1, VO_DUR + .15];
const UP = -260;
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const moonTint = (ctx) => { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(170,190,240,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

// ===== 0. Hook: a giant shoe slams down on a comic sunburst, a carrot flies in; on "waarom" the shoe gets
//            googly eyes, question marks pop around it and "WAAROM EIGENLIJK?" stamps in =====
function sunburstBg(ctx, t, c1, c2, cx, cy, spin) {
  ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * spin); ctx.fillStyle = c2;
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2400, i * TAU / 18, (i + .5) * TAU / 18); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  const g = ctx.createRadialGradient(cx, cy, 100, cx, cy, 1300); g.addColorStop(0, 'rgba(255,255,255,.25)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function googly(ctx, x, y, r, lx, ly, blink) {
  ctx.save(); ctx.translate(x, y); circle(ctx, 0, 0, r); fillStroke(ctx, '#fff', r * .16);
  if (blink) { line(ctx, -r * .6, 0, r * .6, 0, r * .18); } else { circle(ctx, lx * r * .4, ly * r * .4, r * .45); ctx.fillStyle = INK; ctx.fill(); circle(ctx, lx * r * .4 - r * .15, ly * r * .4 - r * .15, r * .13); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const tw = wd(6) - .05;                 // "Maar waarom" turn
  const why = lt > tw;
  const land = .16, hit = lt > land ? Math.max(0, 1 - (lt - land) / .35) : 0;
  const cHit = lt > wd(5) + .15 ? Math.max(0, 1 - (lt - wd(5) - .15) / .25) : 0;
  const wHit = why ? Math.max(0, 1 - (lt - tw) / .3) : 0;
  const cx = 540, cy = 860;
  ctx.save(); const [sx, sy] = shake(t, 26 * hit + 12 * cHit + 18 * wHit, 3); ctx.translate(sx, sy);
  const z = why ? 1.0 + .1 * wHit + (lt - tw) * .02 : 1 + lt * .03;
  ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  if (!why) sunburstBg(ctx, t, '#ffb02e', '#ffcf4a', cx, cy, .25); else sunburstBg(ctx, t, '#5a2fb0', '#7a4bd8', cx, cy, -.4);
  // floor shadow
  const fall = clamp(lt / land);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ellipse(ctx, cx, 1110, 330 * (.4 + .6 * fall), 40 * (.4 + .6 * fall)); ctx.fill();
  // shoe drop with squash
  const sq = hit > 0 ? Math.sin((1 - hit) * Math.PI * 2.5) * hit * .18 : 0;
  const hop = why ? Math.abs(Math.sin((lt - tw) * 9)) * 30 * Math.max(0, 1 - (lt - tw) / 1.2) : 0;
  const shY = lerp(560, 1100, easeIn(fall)) - hop;
  ctx.save(); ctx.translate(cx + 20, shY); ctx.scale(1 + sq, 1 - sq);
  ctx.rotate(why ? Math.sin((lt - tw) * 14) * .04 * Math.max(0, 1 - (lt - tw)) : 0);
  const cIn = lt > wd(5) + .15;
  shoe(ctx, 0, 0, 2.6, { carrot: cIn });
  if (fall < 1) for (let i = -2; i <= 2; i++) line(ctx, i * 90, -340, i * 90, -560, 10, 'rgba(255,255,255,.75)');
  if (why) { // googly eyes on the toe, looking around at the question marks
    const ph = lt - tw, lk = ph < .5 ? [-.8, -.6] : ph < 1 ? [.8, -.6] : [0, -.9];
    googly(ctx, 130, -118, 48, lk[0], lk[1], Math.abs(ph - 1.15) < .06); googly(ctx, 232, -102, 41, lk[0], lk[1], Math.abs(ph - 1.15) < .06);
    for (let i = 0; i < 2; i++) { const dk = ((ph * 1.4 + i * .5) % 1); ctx.save(); ctx.globalAlpha = 1 - dk; ctx.translate(-150 - i * 60, -200 + dk * 120); ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(16, 0, 0, 10); ctx.quadraticCurveTo(-16, 0, 0, -24); fillStroke(ctx, '#8fd3ff', 4); ctx.restore(); }
  }
  ctx.restore();
  // landing dust
  if (lt > land && lt < land + .6) { const k = (lt - land) / .6; ctx.save(); ctx.globalAlpha = 1 - k; for (const d of [-1, 1]) for (let i = 0; i < 3; i++) puff(ctx, cx + d * (260 + k * 180 + i * 50), 1100 - i * 25 - k * 40, 40 + i * 10, t, '#fff3d6', i + 3); ctx.restore(); }
  if (lt > land && lt < land + .25) burst(ctx, cx, 1080, 200 * (1 - (lt - land) / .25) + 60, 12, 'rgba(255,255,255,.7)', 4, .7);
  // carrot flies in on "Sinterklaas"
  const cf = clamp((lt - (wd(5) - .2)) / .35);
  if (cf > 0 && !cIn) { const x = lerp(1150, cx - 130, easeIn(cf)), y = lerp(300, 820, easeIn(cf)) - Math.sin(cf * Math.PI) * 220; drawCarrot(ctx, x, y, 2.2, lerp(-2.5, .2, cf)); for (let i = 1; i < 4; i++) line(ctx, x + i * 40, y - i * 15, x + i * 40 + 50, y - i * 18, 8, 'rgba(255,255,255,.7)'); }
  if (cIn && cHit > 0) burst(ctx, cx - 120, 760, 90 * cHit + 30, 8, '#ffffff', 6, .5);
  // question marks pop around the shoe, one per word
  if (why) [[6, 200, 500, -.25, 1.3], [8, 880, 500, .25, 1.5], [11, 170, 860, -.15, 1.0]].forEach(([wi, x, y, r, s_]) => {
    const k = clamp((lt - wd(wi) + .05) / .18); if (k <= 0) return;
    ctx.save(); ctx.translate(x, y + Math.sin(t * 5 + x) * 12); ctx.rotate(r + Math.sin(t * 4 + x) * .08); questionMark(ctx, 0, 0, s_ * backOut(k), 1, t); ctx.restore();
  });
  ctx.restore();
  // title
  if (!why) label(ctx, 'SCHOEN ZETTEN', 540, 200, 78, 1, '#fff', '#d8443a');
  else { const k = clamp((lt - wd(7)) / .14); if (k > 0) { ctx.save(); ctx.translate(540, 200); ctx.rotate(-.04); ctx.scale(lerp(2.2, 1, easeOut(k)), lerp(2.2, 1, easeOut(k))); ctx.globalAlpha = k; label(ctx, 'WAAROM EIGENLIJK?', 0, 0, 84, 1, '#fff', '#d8443a'); ctx.restore(); } }
} });

// ===== 1. 4 December: Sanne sets her shoe and sings =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1300, 3, 2);
  room2(ctx, t); radiator(ctx, 280, 1500, .9);
  const placed = t > wd(17) - .2;
  shoe(ctx, placed ? 300 : lerp(520, 300, clamp((t - wd(14)) / .5)), placed ? 1500 : 1500 - 140, .75, { col: '#d65a8a' });
  const sing = t > wd(19) && Math.sin(t * 9) > 0;
  drawGuy(ctx, Object.assign({ x: 560, y: 1500, s: 600, headTilt: Math.sin(t * 4) * .07, arms: placed ? { L: [-.2, -.7, 1], R: [.2, -.7, 1] } : { L: [-.2, -.3, -1], R: [.125, -.375] }, face: { eyes: 'happy', mouth: sing ? 'open' : 'smile', turn: -.2 } }, SANNE));
  if (t > wd(19)) for (let i = 0; i < 4; i++) { const ph = ((t - wd(19)) * .6 + i / 4) % 1; note(ctx, 560 + Math.sin(ph * 6 + i) * 80, lerp(1000, 650, ph), .8, Math.sin(t * 3 + i) * .2, ['#ffd84a', '#ff7a59', '#7cc8f5'][i % 3]); }
  label(ctx, '4 december', 540, 580, 62, clamp((t - wd(12)) / .25), '#fff', '#c8402f');
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 2. Tim plonks a huge weekend bag next to it: "Past meer in." / "Nee. Het moet een schoen zijn." / "Waarom dan?" =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[3] - B[2], 540, 1300, 3, 3);
  room2(ctx, t); radiator(ctx, 250, 1500, .9); shoe(ctx, 200, 1500, .7, { col: '#d65a8a' });
  const push = clamp((t - wd(31)) / .5);
  const drop = clamp((t - wd(25) + .35) / .35); if (drop > 0) duffel(ctx, lerp(625, 690, easeOut(push)), 1500 - (1 - easeIn(drop)) * 700, .72);
  drawGuy(ctx, { x: 820, y: 1500, s: 600, arms: t > wd(37) - .1 ? { L: [-.3, -.6, -1], R: [.3, -.6, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: t < wd(31) ? 'happy' : 'normal', mouth: talk(t, 21, 30) || talk(t, 37, 38) ? 'open' : 'grin', browOne: t < wd(31) ? 1 : -1, turn: -.4 } });
  drawGuy(ctx, Object.assign({ x: 420, y: 1500, s: 600, arms: push > 0 && push < 1 ? { L: [-.125, -.375], R: [.33, -.4, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'half', mouth: talk(t, 31, 36) ? 'open' : 'flat', turn: .4, browAng: .25 } }, SANNE));
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 3. Sanne opens her mouth... nothing comes out. "Goeie vraag." =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[4] - B[3], 540, 900, 2, 4);
  room2(ctx, t);
  const atCam = lt > .45;
  drawGuy(ctx, Object.assign({ x: 540, y: 2120, s: 1150, face: atCam ? { eyes: 'half', mouth: 'flat', look: [0, 0], browOne: 1 } : { eyes: 'normal', mouth: 'o', mouthS: 1.6, look: [-1, 0] } }, SANNE));
  questionMark(ctx, 830, 380, 1, clamp((lt - .3) / .3), t);
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 4. Sepia, moonlight: a poor father with three daughters at an empty table; their shoes in a row by the window =====
function legendRoom(ctx, t, happy = false) {
  poorHouse(ctx, t);
  for (let i = 0; i < 3; i++) shoe(ctx, 690 + i * 110, 1500, .5, { col: '#8a6a4a' });
  drawGuy(ctx, { x: 300, y: 1560, s: 520, shadow: false, hair: 'grey', mustache: true, noZip: true, cols: { jacket: '#6a5a4a', jacketDk: '#55483b' }, headTilt: happy ? 0 : .2, arms: happy ? { L: [-.3, -.85, 1], R: [.3, -.85, -1] } : { L: [-.06, -.75, 1], R: [.06, -.75, -1] }, face: happy ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'closed', mouth: 'frown' } });
  [[410, '#7a4a2a'], [510, '#c8903a'], [610, '#3a2a22']].forEach(([x, hc], i) => drawGuy(ctx, { x, y: 1560, s: 380, shadow: false, longHair: true, noZip: true, cols: { hair: hc, hairDk: '#3a2a1a', jacket: ['#8a6a8a', '#6a8a6a', '#8a7a5a'][i], jacketDk: '#555' }, face: happy ? { eyes: 'happy', mouth: 'smile', look: [1, .5] } : { eyes: 'half', mouth: 'frown' } }));
  emptyTable(ctx, 460, 1380, .72);
}
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -120); cam(ctx, lt, 1.12, 1.18, B[5] - B[4], 560, 1150, 2, 5);
  legendRoom(ctx, t);
  label(ctx, '3 dochters', 510, 900, 52, clamp((t - wd(49)) / .25), '#fff', '#7a4a2a');
  label(ctx, 'geen geld', 540, 520, 60, clamp((t - wd(52)) / .25), '#fff', '#7a4a2a');
  ctx.restore(); grade3(ctx, 'sepia', t); moonTint(ctx);
} });

// ===== 5. The silhouette throws money through the window: plof, plof, plof, into the three shoes =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -120); cam(ctx, lt, 1.12, 1.18, B[6] - B[5], 560, 1150, 2, 6);
  legendRoom(ctx, t);
  ctx.save(); ctx.beginPath(); ctx.rect(645, 305, 310, 350); ctx.clip(); nicolaasSil(ctx, 820, 760, .55, Math.sin(t * 8) > 0 ? 1 : 0); ctx.restore();
  const times = [wd(65) - .2, wd(68) - .1, wd(72) - .1];
  times.forEach((ts, i) => { const k = clamp((t - ts) / .5), tx = 690 + i * 110, ty = 1460; if (k > 0 && k < 1) pouch(ctx, lerp(800, tx, k), lerp(520, ty, k) - Math.sin(k * Math.PI) * 120, 1.2, k * 6); if (k >= 1) { pouch(ctx, tx, ty - 10, 1.0, .3); const gk = t - ts - .5; for (let j = 0; j < 5; j++) sparkle(ctx, tx + Math.cos(j * 1.3) * (30 + gk * 90), ty - 30 + Math.sin(j * 1.3) * (20 + gk * 50), 22, clamp(1.3 - gk)); } });
  ctx.restore(); grade3(ctx, 'sepia', t); moonTint(ctx);
} });

// ===== 6. The money became their dowry: the family rejoices over the coins, then all three daughters marry =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const tw = wd(78) - .12;
  if (t < tw) {
    ctx.save(); { const z = 1.22 + .06 * clamp(lt / (tw - B[6])); ctx.translate(540, 880); ctx.scale(z, z); ctx.translate(-610, -1400); }
    legendRoom(ctx, t, true);
    for (let i = 0; i < 3; i++) { const tx = 690 + i * 110, ty = 1450; for (let j = 0; j < 4; j++) coin(ctx, tx - 24 + j * 16, ty - 40 - (j % 2) * 12, 16, j + i, t); pouch(ctx, tx + 20, ty - 6, .8, .4); for (let j = 0; j < 3; j++) sparkle(ctx, tx + Math.cos(t * 3 + j * 2 + i) * 50, ty - 70 + Math.sin(t * 4 + j * 2) * 30, 16, .6 + .4 * Math.sin(t * 6 + j + i)); }
    ctx.restore();
    const k = clamp((t - wd(77) + .05) / .16);
    if (k > 0) { ctx.save(); ctx.translate(540, 300); ctx.rotate(-.05); const sc = lerp(2, 1, easeOut(k)); ctx.scale(sc, sc); ctx.globalAlpha = k; label(ctx, 'BRUIDSSCHAT', 0, 0, 80, 1, '#fff', '#b8862a'); ctx.restore(); }
    grade3(ctx, 'sepia', t);
  } else {
    const l2 = t - tw;
    ctx.save(); ctx.translate(0, UP); cam(ctx, l2, 1.0, .95, B[7] - tw, 540, 1300, 2, 9);
    sky(ctx, ['#9fd4ff', '#fff0d0']); ctx.fillStyle = '#8fcf6a'; ctx.fillRect(-200, 1480, W + 400, 900); line(ctx, -200, 1480, W + 200, 1480, 6);
    // flower arch behind the middle couple
    line(ctx, 330, 1490, 330, 980, 18, '#a87a4a'); line(ctx, 750, 1490, 750, 980, 18, '#a87a4a');
    ctx.beginPath(); ctx.arc(540, 980, 210, Math.PI, 0); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#a87a4a'; ctx.stroke();
    for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12; circle(ctx, 540 + Math.cos(a) * 210, 980 + Math.sin(a) * 210, 20); fillStroke(ctx, ['#ff7aa8', '#ffffff', '#ffd84a'][i % 3], 4); }
    // three couples: bride (white dress, veil) next to groom (top hat)
    [[200, '#7a4a2a'], [540, '#c8903a'], [880, '#3a2a22']].forEach(([cx, hc], i) => {
      const hop = Math.abs(Math.sin(l2 * 7 + i)) * 18 * Math.min(1, l2 * 3);
      const bx = cx - 58, gx = cx + 58;
      drawGuy(ctx, { x: gx, y: 1500 - hop * .6, s: 340, hat: 'tophat', noZip: true, cols: { hair: ['#3a2a1a', '#6a4a2a', '#d8b060'][i], hairDk: '#2a1a10', jacket: '#2a2a3a', jacketDk: '#1a1a24' }, arms: { L: [-.25, -.45, 1], R: [.2, -.85, 1] }, face: { eyes: 'happy', mouth: 'grin', turn: -.3 } });
      veil(ctx, bx, 1500 - hop, 320);
      drawGuy(ctx, { x: bx, y: 1500 - hop, s: 320, longHair: true, noZip: true, cols: { hair: hc, hairDk: '#3a2a1a', jacket: '#ffffff', jacketDk: '#e8e4da', leg: '#ffffff' }, arms: { L: [-.2, -.85, 1], R: [.25, -.45, -1] }, face: { eyes: 'happy', mouth: 'smile', turn: .3, blush: 1 } });
      // bouquet in the bride's raised hand
      for (let j = 0; j < 5; j++) { circle(ctx, bx - 78 + Math.cos(j * 1.3) * 12, 1500 - hop - 280 + Math.sin(j * 1.3) * 9, 10); fillStroke(ctx, ['#ff7aa8', '#ffd84a', '#ffffff'][j % 3], 3); }
    });
    // floating hearts
    for (let i = 0; i < 6; i++) { const ph = (l2 * .5 + i / 6) % 1; const hx = 100 + i * 170 + Math.sin(ph * 6 + i) * 30, hy = lerp(1000, 600, ph); ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(hx, hy); ctx.scale(1.4, 1.4); ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-22, -6, -12, -24, 0, -12); ctx.bezierCurveTo(12, -24, 22, -6, 0, 10); fillStroke(ctx, '#ff5a8a', 3); ctx.restore(); }
    confetti(ctx, 540, 700, tw + .05, t, 60);
    label(ctx, 'alle 3 getrouwd!', 540, 620, 60, clamp((t - wd(80)) / .2), '#fff', '#d8443a');
    ctx.restore(); grade3(ctx, 'warm', t);
  }
} });

// ===== 7. Ever since, children set their shoe, just in case =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[8] - B[7], 540, 1300, 3, 7);
  room2(ctx, t); radiator(ctx, 540, 1500, 1.0);
  const kids = [[300, '#e8c06a', '#3fa35b', 0], [760, '#7a5230', '#e24b4b', .25]];
  kids.forEach(([x, hc, jc, d]) => { const k = clamp((t - wd(87) - d) / .5); shoe(ctx, lerp(x, x < 540 ? 440 : 640, k), 1500 - (1 - k) * 100, .5, { col: jc, carrot: true }); drawGuy(ctx, { x, y: 1500, s: 380, cols: { hair: hc, hairDk: '#5a3a20', jacket: jc, jacketDk: '#333' }, noZip: true, face: { eyes: 'wide', mouth: 'smile', look: [x < 540 ? 1 : -1, .8] } }); });
  label(ctx, 'voor het geval dat…', 540, 640, 52, clamp((t - wd(91)) / .25), '#fff', '#c8402f');
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 8. Evening: Tim sets his shoe on the sill of the wide-open window, carrot in, and nods =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[9] - B[8], 540, 1300, 3, 8);
  room2(ctx, t);
  const open = easeOut(clamp((t - wd(105) + .2) / .5));
  bigWindow(ctx, 540, 1150, 520, 560, open, 'dusk', t);
  const placed = t > wd(102) - .1;
  shoe(ctx, placed ? 540 : 700, placed ? 1150 : 1150 + 120, .7, { carrot: true });
  drawGuy(ctx, { x: 820, y: 1560, s: 620, headTilt: t > wd(108) ? Math.sin((t - wd(108)) * 8) * .08 : 0, arms: placed ? { L: [-.125, -.375], R: [.125, -.375] } : { L: [-.3, -.62, -1], R: [.125, -.375] }, face: { eyes: 'happy', mouth: 'grin', turn: -.4 } });
  label(ctx, 'net als in de legende', 540, 520, 50, clamp((t - wd(108)) / .25), '#fff', '#7a4a2a');
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 9. Next morning, rain. Sanne's shoe is full of gold coins; Tim's shoe is heavy... rainwater pours out over his socks =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[10] - B[9], 540, 1300, 3, 9);
  room2(ctx, t, true);
  bigWindow(ctx, 720, 1100, 420, 480, 1, 'rain', t);
  radiator(ctx, 230, 1500, .85); shoe(ctx, 230, 1500, .65, { col: '#d65a8a' });
  for (let i = 0; i < 6; i++) coin(ctx, 190 + (i % 3) * 36, 1440 - Math.floor(i / 3) * 22, 22, i, t);
  const pick = t > wd(115) - .1, tip = clamp((t - wd(118)) / .3), pour = clamp((t - wd(118) - .2) / 1.4);
  const tx = 560, s = 620;
  const hx = tx + .3 * s, hy = 1500 - (pick ? .62 : .5) * s + (pick && tip === 0 ? 30 : 0);
  drawGuy(ctx, { x: tx, y: 1500, s, arms: pick ? { L: [-.125, -.375], R: [.3, -.62 + (tip === 0 ? .06 : 0), 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: t > wd(120) - .1 ? { eyes: 'half', mouth: 'flat', look: [0, 0] } : pick ? { eyes: 'wide', mouth: 'o', look: [1, -.2] } : { eyes: 'normal', mouth: 'smile', look: [1, -.4] } });
  if (!pick) shoe(ctx, 720, 1100, .6, { carrot: true });
  else { ctx.save(); ctx.translate(hx + 20, hy - 20); ctx.rotate(lerp(0, Math.PI * .85, tip)); shoe(ctx, 0, 0, .6, { carrot: tip < .5 }); ctx.restore();
    if (tip > 0) { waterStream(ctx, hx - 10, hy + 10, tx + 40, 1500, Math.min(1, pour * 3) * (1 - clamp((pour - .85) / .15)), t); puddle(ctx, tx + 30, 1505, 40 + pour * 220); carrot(ctx, lerp(hx, tx + 160, clamp(pour * 1.5)), lerp(hy, 1490, clamp(pour * 1.5)) - Math.sin(clamp(pour * 1.5) * Math.PI) * 60, .5, 1.6 + Math.sin(t * 4) * .1); } }
  ctx.restore(); grade5(ctx, 'grey');
} });
