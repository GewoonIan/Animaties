// ---------- shot list: "Waarom kan niemand stoppen met GTA 6?" (Tim + Sanne; no real game imagery) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(17) - .1, wd(20) - .1, wd(33) - .1, wd(46) - .1, wd(54) - .1, wd(61) - .1, wd(75) - .1, wd(83) - .1, wd(94) - .1, wd(110) - .1, VO_DUR + 1.0];
const SEAT = 1303, FLOOR = 1420;
const crossed = { L: [.07, -.54, 1], R: [-.07, -.52, -1] };
const ctrl = (c, k, p) => { if (k === 'L') PROPS4.controller(c, p); };

// ===== 0. Hook: neon couple on TV, pull back to Tim + annoyed Sanne (blue tv light) =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  ctx.save();
  const k = ease(clamp((lt - .5) / 1.8)); const z = lerp(3.4, 1.0, k);
  const fx = lerp(250, 540, k), fy = lerp(910, 1000, k);
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
  room(ctx, 2026, t, { behind: Object.assign({ x: 620, y: 1310, s: 560, arms: crossed, face: { eyes: 'half', mouth: 'flat', browAng: .3, look: [-.6, .3] } }, SANNE),
    tim: timSitting(560, SEAT, 520, false, { prop: ctrl }, FLOOR) });
  ctx.restore();
  grade2(ctx, 'tv', t);
} });

// ===== 1a. Midnight: 00:00 + confetti =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.1, B[2] - B[1], 540, 900, 4, 2);
  ctx.fillStyle = '#141a33'; ctx.fillRect(-W, -H, W * 3, H * 3);
  const hit = t >= wd(17);
  digitalClock(ctx, 540, 820, 1.4, hit ? '00:00' : '23:59', hit ? 1 : 0);
  confetti(ctx, 540, 820, wd(17), t, 60);
  label(ctx, '19 november', 540, 1110, 64, clamp((t - wd(18)) / .25), '#fff', '#ff3e9e');
  ctx.restore();
  grade2(ctx, 'tv', t);
} });

// ===== 1b. Tim ready with chips; 13 years of waiting =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[3] - B[2], 560, 1100, 4, 3);
  room(ctx, 2026, t, { tim: timSitting(560, SEAT, 520, false, { prop: ctrl, face: { eyes: 'wide', mouth: 'grin', turn: .7, look: [1, 0] }, bob: Math.sin(t * 12) * .004 }, FLOOR) });
  const ck = clamp((t - wd(27) + .1) / .9);
  if (t > wd(27) - .2) { const yr = Math.round(lerp(2013, 2026, ck)); ctx.save(); ctx.translate(540, 420); ctx.rotate(Math.sin(t * 30) * .03 * (ck < 1)); yearPage(ctx, 0, 0, 1.1, yr); ctx.restore();
    label(ctx, '13 jaar', 540, 680, 60, clamp((t - wd(28)) / .25), '#fff', '#ff3e9e'); }
  ctx.restore();
  grade2(ctx, 'tv', t);
} });

// ===== 2. "Nog één missie." Four hours ago. =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[4] - B[3], 600, 1000, 3, 4);
  const finger = t > wd(40) - .15;
  room(ctx, 2026, t, { inDoor: Object.assign({ arms: { L: [-.125, -.375], R: [.125, -.375] }, face: t > wd(43) ? { eyes: 'half', mouth: 'frown', look: [-1, .2] } : { eyes: 'normal', mouth: 'smile', look: [-1, .2] } }, SANNE_PJ),
    tim: timSitting(560, SEAT, 520, finger, { prop: ctrl }, FLOOR) });
  const ff = clamp((t - wd(43) + .1) / .8); const mins = 30 + Math.round(ff * 240);
  digitalClock(ctx, 820, 330, .55, `0${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`, ff > 0 && ff < 1 ? 1 : 0);
  ctx.restore();
  grade2(ctx, 'tv', t);
} });

// ===== 3. Day 8: Sanne texts him. From the kitchen. (grey morning) =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[5] - B[4], 540, 1000, 3, 5);
  ctx.fillStyle = '#d6d2c8'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#a8a296'; ctx.fillRect(-200, 1250, W + 400, 900); line(ctx, -200, 1250, W + 200, 1250, 6);
  // kitchen
  for (let i = 0; i < 3; i++) { rrect(ctx, 40 + i * 140, 560, 130, 200, 8); fillStroke(ctx, '#f4f1ea', 6); }
  drawGuy(ctx, Object.assign({ x: 250, y: 1250, s: 470, arms: { L: [-.06, -.62, -1], R: [.06, -.62, 1] }, prop: prop4({ R: 'phone' }), face: { eyes: 'half', mouth: 'flat', look: [0, 1] } }, SANNE));
  rrect(ctx, 20, 1000, 460, 250, 10); fillStroke(ctx, '#b0703c', 7); rrect(ctx, 10, 980, 480, 30, 8); fillStroke(ctx, '#e8e4da', 6);
  // Tim on the sofa
  sofa(ctx, 740, 1500, .7);
  drawGuy(ctx, timSitting(730, 1500 - 150 * .7, 470, false, { prop: ctrl, flip: 1, face: { eyes: 'half', mouth: 'flat', turn: .7, look: [1, 0] } }, 1500));
  const buzz = t > wd(49) - .05; const bz = buzz ? Math.sin(t * 60) * 5 : 0;
  ctx.save(); ctx.translate(960 + bz, 1330); ctx.rotate(.1); rrect(ctx, -30, -50, 60, 100, 10); fillStroke(ctx, '#2a2530', 6); ctx.fillStyle = buzz ? '#7cc8f5' : '#3d4660'; ctx.fillRect(-22, -42, 44, 80); ctx.restore();
  if (buzz) { for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(960, 1330, 70 + Math.sin(t * 20) * 5, sd > 0 ? -.5 : Math.PI - .5, sd > 0 ? .5 : Math.PI + .5); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } speech(ctx, 880, 1150, 'kom je eten?', 38, clamp((t - wd(49)) / .25), 1); }
  label(ctx, 'dag 8', 540, 330, 70, clamp(lt / .25), '#fff', '#2f63c9');
  const dk = clamp((t - wd(51)) / .35);
  if (dk > 0) { ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 7; ctx.strokeStyle = '#d8443a'; ctx.beginPath(); ctx.moveTo(330, 900); ctx.lineTo(lerp(330, 700, dk), lerp(900, 950, dk)); ctx.stroke(); ctx.restore(); label(ctx, '2 meter', 520, 850, 44, dk, '#fff', '#d8443a'); }
  ctx.restore();
  grade2(ctx, 'grey', t);
} });

// ===== 4. Sanne inspects Tim's head with a magnifying glass =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[6] - B[5], 540, 900, 3, 6);
  ctx.fillStyle = '#d6d2c8'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#a8a296'; ctx.fillRect(-200, 1250, W + 400, 900);
  sofa(ctx, 770, 1400, .6);
  drawGuy(ctx, timSitting(760, 1400 - 150 * .6, 430, false, { prop: ctrl, flip: 1, face: { eyes: 'half', mouth: 'flat', turn: .7, look: [1, 0] } }, 1400));
  const mk = clamp((t - wd(55)) / .6);
  if (t > wd(55) - .2) { const hy = 1400 - 150 * .6 + .39 * 430 - .835 * 430; const mx = 760 + Math.sin(t * 4) * 30 * mk; circle(ctx, mx, hy, 130); ctx.fillStyle = 'rgba(190,230,255,.35)'; ctx.fill(); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a24a'; ctx.stroke();
    line(ctx, mx - 100, hy + 95, mx - 280, hy + 300, 34); line(ctx, mx - 100, hy + 95, mx - 280, hy + 300, 20, '#5a4632'); }
  drawGuy(ctx, Object.assign({ x: 260, y: 2050, s: 1150, face: { eyes: t > wd(55) ? 'half' : 'normal', mouth: 'flat', look: t > wd(55) ? [1, -.2] : [0, 0], browOne: t > wd(57) ? 1 : 0 } }, SANNE));
  ctx.restore();
  grade2(ctx, 'grey', t);
} });

// ===== 5. Inside his head: a loading bar stuck at 87% + a 1920s psychologist (warm) =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[7] - B[6], 540, 900, 3, 7);
  const zin = clamp(lt / .45);
  ctx.fillStyle = '#3a2a3a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (zin < 1) { ctx.save(); const z = lerp(1, 5, easeIn(zin)); ctx.translate(540, 700); ctx.scale(z, z); ctx.translate(-540, -700); drawGuy(ctx, { x: 540, y: 1300, s: 720, face: { eyes: 'half', mouth: 'flat' } }); ctx.restore(); }
  else {
    ctx.fillStyle = '#ffe9d0'; ctx.fillRect(-W, -H, W * 3, H * 3);
    brain(ctx, 540, 560, 1.25, 87, t);
    const nod = t > wd(72) ? Math.sin((t - wd(72)) * 10) * .08 * Math.exp(-(t - wd(72)) * 2) : 0;
    const yes = t > wd(73);
    drawGuy(ctx, { x: 250, y: 1560, s: 540, hair: 'grey', glasses: true, mustache: true, noZip: true, cols: { jacket: '#6a6470', jacketDk: '#55505a' }, headTilt: nod + (yes ? Math.sin(t * 14) * .05 : 0),
      arms: yes ? { L: [-.125, -.375], R: [.22, -.8, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'happy', mouth: 'smile', turn: .3 } });
    label(ctx, 'Ovsiankina-effect', 690, 1090, 58, clamp((t - wd(72)) / .3), '#fff', '#c8408a');
    if (yes) label(ctx, 'echt!', 470, 1190, 48, clamp((t - wd(74)) / .2), INK, '#ffe066');
  }
  ctx.restore();
  grade2(ctx, 'warm', t);
} });

// ===== 6. One big pile of half-finished missions =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[8] - B[7], 540, 850, 3, 8);
  ctx.fillStyle = '#ffe9d0'; ctx.fillRect(-W, -H, W * 3, H * 3);
  const n = 16 * clamp((t - wd(76)) / (wd(82) - wd(76) + .2));
  gameMap(ctx, 540, 820, 900, 1000, t, n);
  label(ctx, 'halve missies', 540, 1420 - 90, 56, clamp((t - wd(81)) / .25), '#fff', '#ff3e9e');
  ctx.restore();
  grade2(ctx, 'warm', t);
} });

// ===== 7. An open bag of chips eats itself =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[9] - B[8], 540, 900, 3, 9);
  ctx.fillStyle = '#ffe9d0'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#e8c8a0'; ctx.fillRect(-200, 1250, W + 400, 800); line(ctx, -200, 1250, W + 200, 1250, 6);
  const fill = 1 - clamp((t - wd(86)) / (wd(93) + .2 - wd(86)));
  chipsBag(ctx, 540, 1250, 2.2, fill, t);
  // chips hop up and get chomped
  for (let i = 0; i < 6; i++) { const ph = ((t - wd(86)) * 1.8 + i / 6) % 1; if (t < wd(86) || fill <= .02) break; const x = 540 + Math.sin(i * 2.1) * 140 * (1 - ph); const y = lerp(900, 1250 - 230 * 2.2 * (.45 + .55 * fill) + 40, ph) - Math.sin(ph * Math.PI) * 180; chip(ctx, x, y, 36, ph * 8 + i); }
  const crumbs = rng(Math.floor(t * 12)); if (fill < 1 && fill > 0) for (let i = 0; i < 6; i++) chip(ctx, 540 + (crumbs() - .5) * 300, 1250 - 230 * 2.2 * (.45 + .55 * fill) - crumbs() * 80, 8, crumbs() * 6);
  if (fill <= .02) label(ctx, 'leeg', 540, 600, 80, clamp((t - wd(93)) / .25), '#fff', '#d8443a');
  ctx.restore();
  grade2(ctx, 'warm', t);
} });

// ===== 8. Rewind to 2013: sepia + VHS. Teen Tim, mum: "Naar bed!", one finger =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  const rw = wd(101) + .1; // rewind ends around "in 2013"
  if (t < rw) {
    const k = clamp((t - B[9]) / (rw - B[9]));
    ctx.save(); ctx.fillStyle = '#ffe9d0'; ctx.fillRect(0, 0, W, H);
    ctx.translate(Math.sin(t * 50) * 6 * k, 0);
    brain(ctx, 540, 620, 1.25, lerp(87, 0, ease(k)), t, false);
    text(ctx, '◀◀', 540, 330, 120, '#fff', INK, 14);
    text(ctx, String(Math.round(lerp(2026, 2013, ease(k)))), 540, 1160, 110, '#fff', INK, 14);
    ctx.restore(); grade2(ctx, 'warm', t); vhs(ctx, t, null, k);
    return;
  }
  ctx.save(); cam(ctx, t - rw, 1.0, 1.06, B[10] - rw, 600, 1000, 3, 10);
  const mum = t > wd(105) - .3, finger = t > wd(109) + .1;
  room(ctx, 2013, t, { inDoor: mum ? Object.assign({ arms: { L: [-.125, -.375], R: [.22, -.75, 1] }, face: { eyes: 'normal', mouth: t > wd(108) ? 'open' : 'flat', browAng: .3, look: [-1, .3] } }, MAM) : null,
    tim: timSitting(500, 1250, 400, finger, { hat: 'cap', capCol: '#2f63c9', prop: ctrl }, 1250 + .02) });
  if (t > wd(108)) speech(ctx, 780, 470, 'Naar bed!', 54, clamp((t - wd(108)) / .2), 1);
  ctx.restore();
  grade2(ctx, 'sepia', t); vhs(ctx, t, '▶ PLAY  2013', .8);
} });

// ===== 9. 2026, same pose. Freeze-frame: 2013 above, 2026 below =====
function scene2013(ctx, t) { room(ctx, 2013, t, { inDoor: Object.assign({ arms: { L: [-.125, -.375], R: [.22, -.75, 1] }, face: { eyes: 'normal', mouth: 'open', browAng: .3, look: [-1, .3] } }, MAM), tim: timSitting(500, 1250, 400, true, { hat: 'cap', capCol: '#2f63c9', prop: ctrl }, 1252) }); }
function scene2026(ctx, t, finger, mouth) { room(ctx, 2026, t, { inDoor: Object.assign({ arms: { L: [-.125, -.375], R: [.22, -.75, 1] }, face: { eyes: 'half', mouth, browAng: .3, look: [-1, .3] } }, SANNE_PJ), tim: timSitting(560, SEAT, 520, finger, { prop: ctrl }, FLOOR) }); }
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  const tf = wd(119) + .05; // freeze
  const finger = t > wd(118) - .1;
  if (t < tf) {
    ctx.save(); cam(ctx, lt, 1.0, 1.06, B[11] - B[10], 600, 1000, 3, 11);
    scene2026(ctx, t, finger, t < wd(110) + .9 ? 'open' : 'flat');
    if (t < wd(113) + .5) speech(ctx, 780, 470, 'Naar bed!', 54, clamp((t - wd(110)) / .2), 1);
    if (finger) speech(ctx, 330, 600, 'nog één missie', 46, clamp((t - wd(118) + .1) / .2), 1);
    ctx.restore(); grade2(ctx, 'tv', t);
    return;
  }
  const ft = tf; // frozen moment
  for (const [half, era] of [[0, 2013], [1, 2026]]) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, half * 960, W, 960); ctx.clip();
    ctx.translate(0, half * 960 - 500);
    if (era === 2013) scene2013(ctx, ft); else scene2026(ctx, ft, true, 'flat');
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, half * 960, W, 960); ctx.clip(); grade2(ctx, era === 2013 ? 'sepia' : 'tv', ft); ctx.restore();
    label(ctx, String(era), 120, half * 960 + 90, 56, 1, '#fff', era === 2013 ? '#8a6a4a' : '#2f63c9');
  }
  line(ctx, 0, 960, W, 960, 16, '#fff');
  const fl = clamp(1 - (t - tf) / .25); if (fl > 0) { ctx.save(); ctx.globalAlpha = fl * .8; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
} });
