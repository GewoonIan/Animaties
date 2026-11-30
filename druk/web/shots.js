// ---------- shot list: "Waarom heeft Nederland het altijd zo druk?" (hoofdpersoon Tim) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(16) - .1, wd(24) - .1, wd(34) - .1, wd(36) - .1, wd(48) - .1, wd(56) - .1, wd(78) - .1, wd(91) - .1, wd(100) - .1, wd(110) - .1, VO_DUR + 0.8];
function runLegs(ph) { return walkLegs(ph, 1.8); }
function walkLegs(ph, amp = 1) {
  const a = Math.sin(ph), b = Math.sin(ph + Math.PI);
  return { L: [-.045 + a * .07 * amp, -Math.max(0, Math.cos(ph)) * .05 * amp, -1], R: [.045 + b * .07 * amp, -Math.max(0, Math.cos(ph + Math.PI)) * .05 * amp, -1] };
}
const runArms = (ph, hold) => ({ L: [-.13 + Math.sin(ph) * .06, -.45, -1], R: hold ? [.15, -.6, 1] : [.13 + Math.sin(ph + Math.PI) * .06, -.45, 1] });

// ===== 0. Hook: busy street in fast-forward (morning) =====
SHOTS.push({ start: B[0], end: B[1], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[1] - B[0], 540, 950, 6, 1);
  const scroll = t * 900; busyStreet(ctx, t, scroll);
  const people = [[0, 'phone', '#e24b4b', '#2a2228'], [1, 'agenda', '#7a4bc4', '#7a5230'], [2, 'phone', '#3fa35b', '#f2c94c'], [3, 'agenda', '#e8b830', '#2a2228'], [4, 'phone', '#2f63c9', '#7a5230']];
  people.forEach(([i, pr, col, hair]) => {
    const x = ((i * 260 + t * (380 + i * 40)) % 1500) - 220, y = 1300 + (i % 2) * 40, ph = t * 22 + i;
    drawGuy(ctx, { x, y, s: 330, cols: { jacket: col, hair, hairDk: '#00000055' }, legs: runLegs(ph), arms: runArms(ph, true), prop: propFn({ R: pr }), lean: .08,
      face: { eyes: 'wide', mouth: i % 2 ? 'o' : 'wavy', turn: .6, look: [1, .2] } });
    speedLines(ctx, x, y - .85 * 330, 330, t + i);
  });
  // Tim runs along with his coffee
  const ph = t * 20;
  drawGuy(ctx, { x: 540 + Math.sin(t * 2) * 30, y: 1560, s: 620, legs: runLegs(ph), arms: runArms(ph, true), prop: propFn({ R: 'coffee' }), bob: -Math.abs(Math.sin(ph)) * .02,
    face: { eyes: 'wide', mouth: 'wavy', turn: .5, browAng: -.25 }, wet: .8 });
  speedLines(ctx, 540, 1560 - .85 * 620, 620, t);
  const dk = (k) => clamp((t - wd(k)) / .2) * (1 - clamp((t - wd(k) - .35) / .15));
  for (const [k, x] of [[13, 260], [14, 540], [15, 820]]) label(ctx, 'druk!', x, 420, 70, dk(k), '#fff', '#d8443a');
  label(ctx, 'kortste werkweek van de EU', 540, 280, 50, clamp((t - wd(3)) / .3) * (1 - clamp((t - wd(13) + .1) / .2)), INK, '#ffe066');
  grade(ctx, 'morning');
  ctx.restore();
} });

// ===== 1. Tim works four days, Friday is free =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 800, 4, 2);
  sky(ctx, ['#bfe6ff', '#fff1d0']);
  ctx.fillStyle = '#e9e2d6'; ctx.fillRect(-200, 1300, W + 400, 800);
  const wb = weekBoard(ctx, 90, 260, 900, 760);
  const fk = clamp((t - wd(20)) / .35);
  if (fk > 0) { const cx = 90 + wb.cw * 4; ctx.save(); ctx.globalAlpha = fk; rrect(ctx, cx + 8, wb.top, wb.cw - 16, wb.bottom - wb.top, 12); fillStroke(ctx, '#fff3b0', 6); text(ctx, 'vrij', cx + wb.cw / 2, (wb.top + wb.bottom) / 2, 34, '#d8443a', INK, 0); ctx.restore();
    for (let i = 0; i < 6; i++) sparkle(ctx, cx + wb.cw / 2 + Math.cos(i * 1.2 + t * 2) * 80, 640 + Math.sin(i * 1.9 + t * 2) * 300, 26, fk * clamp(Math.sin(t * 6 + i) + .3)); }
  const cheer = t > wd(20);
  drawGuy(ctx, { x: 540, y: 1600, s: 560, arms: cheer ? GP.cheer : GP.idle, bob: cheer ? -Math.abs(Math.sin(t * 10)) * .05 : 0,
    face: cheer ? { eyes: 'happy', mouth: 'open', blush: true } : { eyes: 'normal', mouth: 'smile', look: [0, -.6] } });
  grade(ctx, 'morning');
  ctx.restore();
} });

// ===== 2. Tetris: blocks fill Friday and Saturday (midday) =====
const DROPS = [[25, 4, 0, '#ff7a59', 'dumbbell', 'sport'], [26, 4, 1, '#ff6b9a', 'cake', 'verjaardag'], [27, 4, 2, '#8a8f99', 'hammer', 'klusjes'], [29, 5, 0, '#3fa35b', 'hockey', 'hockey'], [34, 5, 1, '#c98b4a', 'coffee', '16:30']];
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); const sh = DROPS.reduce((a, d) => a + Math.max(0, 1 - (t - wd(d[0]) - .3) / .15) * (t > wd(d[0]) + .3 ? 1 : 0), 0);
  cam(ctx, lt, 1.0, 1.06, B[3] - B[2], 700, 700, 4, 3); const [sx, sy] = shake(t, 10 * clamp(sh), 3); ctx.translate(sx, sy);
  sky(ctx, ['#7cc4f5', '#e8f6ff']);
  ctx.fillStyle = '#e9e2d6'; ctx.fillRect(-200, 1300, W + 400, 800);
  const wb = weekBoard(ctx, 90, 260, 900, 760);
  const fx = 90 + wb.cw * 4; rrect(ctx, fx + 8, wb.top, wb.cw * 2 - 16, wb.bottom - wb.top, 12); fillStroke(ctx, '#fff3b0', 6);
  const bh = (wb.bottom - wb.top) / 3;
  DROPS.forEach(([wi, col, slot, c, kind, lb], i) => {
    const k = clamp((t - wd(wi) + .1) / .4); if (k <= 0) return;
    const x = 90 + wb.cw * col + wb.cw / 2, yT = wb.bottom - bh * (slot + .5);
    const y = lerp(80, yT, easeIn(k));
    block(ctx, x, y, wb.cw - 14, bh - 10, c, kind, lb);
    const land = t - wd(wi) - .3; if (land > 0 && land < .5) puff(ctx, x, yT + bh / 2 - 10, 40 + land * 80, t, '#f3efe6', i + 3, 1 - land * 2);
  });
  const panic = clamp((t - wd(26)) / .3);
  drawGuy(ctx, { x: 540, y: 1600, s: 560, arms: panic > 0 ? { L: [-.2, -.95, 1], R: [.2, -.95, 1] } : GP.cheer,
    face: panic > 0 ? { eyes: 'wide', mouth: 'o', look: [.6, -1], browUp: 1 } : { eyes: 'happy', mouth: 'open' }, wet: panic });
  ctx.restore();
} });

// ===== 2b. Tim in a hamster wheel of planner pages =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[4] - B[3], 540, 900, 5, 4);
  sky(ctx, ['#7cc4f5', '#e8f6ff']);
  ctx.fillStyle = '#e9e2d6'; ctx.fillRect(-200, 1420, W + 400, 800); line(ctx, -200, 1420, W + 200, 1420, 6);
  const r = 380, cx = 540, cy = 1000;
  hamsterWheel(ctx, cx, cy, r, -t * 4);
  const ph = t * 24;
  drawGuy(ctx, { x: cx, y: cy + r - 46, s: 480, shadow: false, legs: runLegs(ph), arms: runArms(ph, false), lean: .12, bob: -Math.abs(Math.sin(ph)) * .02,
    face: { eyes: 'squint', mouth: 'wavy', turn: .5 }, wet: 1.3 });
  label(ctx, '16:30 even bijpraten', 540, 360, 56, clamp((t - wd(34)) / .25), '#fff', '#c98b4a');
  ctx.restore();
} });

// ===== 3. Kees at the door; Tim's planner unrolls down the street =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[5] - B[4], 540, 1000, 4, 5);
  sky(ctx, ['#7cc4f5', '#e8f6ff']);
  doorway(ctx, 600, 1380, 1.0);
  ctx.fillStyle = '#c9c4bd'; ctx.fillRect(-200, 1380, W + 400, 800); line(ctx, -200, 1380, W + 200, 1380, 6);
  const knock = t < wd(40) ? Math.max(0, Math.sin((t - B[4]) * 18)) : 0;
  drawGuy(ctx, { x: 230, y: 1600, s: 560, ...KEES, arms: t < wd(40) ? { L: [-.125, -.375], R: [.3 + knock * .05, -.68, 1] } : GP.idle,
    face: t > wd(46) ? { eyes: 'wide', mouth: 'o', look: [1, .3], turn: .5 } : { eyes: 'happy', mouth: 'grin', turn: .5 } });
  const open = t > wd(40) - .2;
  const len = open ? 900 * easeOut(clamp((t - wd(40)) / (wd(47) - wd(40) + .3))) : 0;
  drawGuy(ctx, { x: 640, y: 1590, s: 560, arms: open ? { L: [-.18, -.55, 1], R: [.18, -.55, -1] } : GP.idle, prop: open ? null : propFn({ R: 'agenda' }),
    face: { eyes: open ? 'half' : 'normal', mouth: open ? 'flat' : 'smile', look: [.5, .8], turn: -.2 } });
  if (open) { rrect(ctx, 570, 1150, 140, 90, 10); fillStroke(ctx, '#d8443a', 6); scroll(ctx, 610, 1180, len, t); }
  const gk = clamp((t - wd(47)) / .3);
  if (gk > 0) { const gx = 610 + len - 120, gy = 1180 + (len - 120) * .12; ctx.save(); ctx.strokeStyle = '#d8443a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(gx, gy + 60, 60 * backOut(gk), 50 * backOut(gk), 0, 0, TAU); ctx.stroke(); ctx.restore(); label(ctx, 'over 5 weken', gx - 60, gy - 60, 46, gk, '#fff', '#d8443a'); }
  ctx.restore();
} });

// ===== 4. Kees checks Tim with a magnifying glass =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[6] - B[5], 540, 900, 3, 6);
  sky(ctx, ['#7cc4f5', '#e8f6ff']);
  ctx.fillStyle = '#c9c4bd'; ctx.fillRect(-200, 1250, W + 400, 800);
  // Tim in the background
  drawGuy(ctx, { x: 760, y: 1240, s: 520, arms: { L: [-.125, -.375], R: [.15, -.6, 1] }, prop: propFn({ R: 'agenda' }), face: { eyes: 'normal', mouth: 'flat', look: [-.6, 0] } });
  // magnifier glides from head to toe
  const mk = clamp((t - wd(49)) / (B[6] - wd(49)));
  if (t > wd(49) - .2) { const my = lerp(760, 1180, ease(mk)); circle(ctx, 760, my, 150); ctx.fillStyle = 'rgba(190,230,255,.35)'; ctx.fill(); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a24a'; ctx.stroke();
    line(ctx, 650, my + 110, 480, my + 300, 34); line(ctx, 650, my + 110, 480, my + 300, 20, '#5a4632'); }
  // Kees looks into the camera (close, left)
  drawGuy(ctx, { x: 280, y: 2050, s: 1150, ...KEES, face: { eyes: t > wd(49) ? 'half' : 'normal', mouth: 'flat', look: t > wd(49) ? [1, .2] : [0, 0], browOne: t > wd(53) ? 1 : 0 } });
  ctx.restore();
} });

// ===== 5. The Planbureau measures: 44 hours of free time (blue evening) =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[7] - B[6], 540, 900, 4, 7);
  ctx.fillStyle = '#d9e2f2'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#b8c6e0'; ctx.fillRect(-200, 1400, W + 400, 800); line(ctx, -200, 1400, W + 200, 1400, 6);
  const fill = 44 / 168 * ease(clamp((t - wd(69)) / (wd(73) - wd(69))));
  bigClock(ctx, 600, 700, 300, fill, t);
  const fk = clamp((t - wd(72)) / .3);
  label(ctx, '44 uur vrije tijd per week', 540, 1080, 50, fk, '#fff', '#2f8048');
  label(ctx, 'Planbureau (SCP)', 540, 270, 48, clamp((t - wd(58)) / .3), '#fff', '#2f63c9');
  if (t > wd(63) && t < wd(69)) label(ctx, 'niet méér te doen dan vroeger', 540, 1080, 42, clamp((t - wd(63)) / .25), INK, '#ffe066');
  drawGuy(ctx, { x: 190, y: 1640, s: 450, glasses: true, hair: 'grey', cols: { jacket: '#ffffff', jacketDk: '#dfe3ea' }, noZip: true,
    arms: { L: [-.16, -.6, -1], R: [.17, -.62, 1] }, prop: propFn({ L: 'clipboard', R: 'stopwatch' }), face: { eyes: 'normal', mouth: 'flat', look: [.8, -.3], turn: .4 } });
  drawGuy(ctx, { x: 860, y: 1640, s: 480, face: { eyes: fk > 0 ? 'wide' : 'normal', mouth: fk > 0 ? 'o' : 'flat', look: [-.6, -.8], browUp: fk } });
  grade(ctx, 'evening');
  ctx.restore();
} });

// ===== 6. Juggling everything at once; the planner becomes an office =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[8] - B[7], 540, 900, 4, 8);
  ctx.fillStyle = '#d9e2f2'; ctx.fillRect(-W, -H, W * 3, H * 3);
  const off = clamp((t - wd(88)) / .5);
  if (off > 0) { ctx.save(); ctx.globalAlpha = off; ctx.fillStyle = '#c9d3e6'; ctx.fillRect(-W, -H, W * 3, H * 3); for (let x = 60; x < W; x += 240) { rrect(ctx, x, 300, 180, 240, 10); fillStroke(ctx, '#bfe6ff', 6); } bigClock(ctx, 900, 220, 70, 0, t * 8); ctx.restore(); }
  ctx.fillStyle = '#b8c6e0'; ctx.fillRect(-200, 1400, W + 400, 800); line(ctx, -200, 1400, W + 200, 1400, 6);
  officeDesk(ctx, 820, 1400, .9, off);
  const n = Math.min(6, 3 + Math.floor((t - B[7]) * 1.6));
  const cx = 470, cy = 1560, s = 560;
  for (let i = 0; i < n; i++) { const ph = t * 4.2 + i / n * TAU; const x = cx + Math.cos(ph) * 220, y = cy - .95 * s - 260 - Math.abs(Math.sin(ph)) * 260; juggleItem(ctx, i, x, y, 1.6, ph); }
  const hand = Math.sin(t * 8.4);
  drawGuy(ctx, { x: cx, y: cy, s, arms: { L: [-.22, -.75 + hand * .05, 1], R: [.22, -.75 - hand * .05, 1] }, face: { eyes: 'wide', mouth: 'wavy', look: [0, -1], browUp: 1 }, wet: 1 });
  grade(ctx, 'evening');
  ctx.restore();
} });

// ===== 7. A birthday circle turns into a meeting, with a cake pie chart =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[9] - B[8], 540, 900, 4, 9);
  const m = ease(clamp((t - wd(96) + .15) / .5));
  ctx.fillStyle = mixCol('#ffe6c8', '#d9e2f2', m); ctx.fillRect(-W, -H, W * 3, H * 3);
  // projector screen drops in
  if (m > 0) { const sy = lerp(-700, 220, easeOut(m)); line(ctx, 540, sy - 40, 540, sy, 8); rrect(ctx, 170, sy, 740, 520, 12); fillStroke(ctx, '#ffffff', 8); pieCake(ctx, 430, sy + 260, 190, clamp((t - wd(97)) / .4), t);
    for (let i = 0; i < 3; i++) { rrect(ctx, 670, sy + 150 + i * 90, 40, 40, 6); fillStroke(ctx, ['#ffb3c7', '#fff1c8', '#8a5a3a'][i], 4); line(ctx, 730, sy + 170 + i * 90, 860, sy + 170 + i * 90, 10, '#aab'); } }
  else { for (let i = 0; i < 8; i++) { ctx.save(); ctx.globalAlpha = .9; const R = rng(i + 4); ctx.fillStyle = ['#ff7a59', '#ffd84a', '#7cc8f5', '#7cd67c'][i % 4]; ctx.beginPath(); ctx.moveTo(100 + i * 120, 200); ctx.lineTo(160 + i * 120, 200); ctx.lineTo(130 + i * 120, 260 + R() * 30); ctx.closePath(); ctx.fill(); ctx.restore(); } line(ctx, 60, 200, 1020, 200, 4, '#8a5a3a'); }
  // table grows from the circle
  const tw = lerp(0, 800, m);
  if (tw > 10) { rrect(ctx, 540 - tw / 2, 1180, tw, 90, 16); fillStroke(ctx, '#8a5a3a', 8); }
  icon(ctx, 'cake', 540, 1160, 1.6);
  const seats = [[160, 1500], [360, 1560], [720, 1560], [920, 1500]];
  const cols = [{ jacket: '#e24b4b', hair: '#2a2228' }, { jacket: '#3fa35b', hair: '#7a5230' }, { jacket: '#7a4bc4', hair: '#f2c94c' }, { jacket: '#e8b830', hair: '#7a5230' }];
  seats.forEach(([x, y], i) => drawGuy(ctx, { x: lerp(x, 540 + (i - 1.5) * 250, m), y: lerp(y, 1560, m), s: 400, cols: Object.assign({ hairDk: '#00000055' }, cols[i]), prop: m > .5 ? propFn({ R: 'clipboard' }) : null,
    arms: m > .5 ? { L: [-.125, -.375], R: [.15, -.55, 1] } : (i % 2 ? GP.cheer : GP.idle), face: m > .5 ? { eyes: 'half', mouth: 'flat' } : { eyes: 'happy', mouth: 'open' } }));
  if (m > .5) label(ctx, 'agenda: taart', 540, 1060, 44, clamp((m - .5) * 3), INK, '#ffe066');
  ctx.restore();
} });

// ===== 8. Payoff (warm lamp): busy-o-meter in the red, clock full of free time =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[10] - B[9], 540, 1000, 3, 10);
  ctx.fillStyle = '#5a4a5a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#7a5a4a'; ctx.fillRect(-200, 1450, W + 400, 800); line(ctx, -200, 1450, W + 200, 1450, 6);
  floorLamp(ctx, 130, 1450, 1.1);
  bigClock(ctx, 760, 470, 170, 44 / 168, t * .2);
  label(ctx, 'vrije tijd', 760, 720, 40, 1, '#fff', '#2f8048');
  sofa(ctx, 470, 1450, 1.0);
  const v = t > wd(107) - .1 ? .93 + Math.sin(t * 30) * .03 : lerp(.15, .35, clamp((t - B[9]) / 1));
  gauge(ctx, 850, 1150, 130, v, 'druk-o-meter');
  drawGuy(ctx, { x: 450, y: 1503, s: 520, shadow: false, legs: { L: [-.1, -.1, 1], R: [.1, -.1, -1] },
    arms: { L: [-.2, -.42], R: [.2, -.42] }, face: t > wd(107) - .1 ? { eyes: 'wide', mouth: 'wavy', look: [1, .3], browUp: 1 } : { eyes: 'happy', mouth: 'smile' } });
  grade(ctx, 'lamp');
  ctx.restore();
} });

// ===== 9. He plans "avondje NIKS doen", three weeks from now, and ticks it off =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  ctx.save();
  const z = lerp(1.0, 1.18, ease(clamp(lt / (B[11] - B[10]))));
  ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  ctx.fillStyle = '#6a5a5a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  const flip = clamp((t - wd(117) + .1) / .45);
  const week = flip > 0 ? Math.min(3, Math.floor(flip * 3) + 1) : 0;
  planner(ctx, 540, 850, 860, 1100, t, { title: week ? `over ${week} ${week > 1 ? 'weken' : 'week'}` : 'deze week', row: week >= 3 ? 4 : 'all',
    draw: (c, x, y, w, h) => { if (week >= 3) { rrect(c, x, y, w, h, 10); fillStroke(c, '#7cd67c', 5); text(c, 'avondje NIKS doen', x + w / 2, y + h / 2, 44, INK, INK, 0); }
      else { const R = rng(Math.floor(y) + week * 7); let xx = x; while (xx < x + w - 40) { const bw = Math.min(x + w - xx, 90 + R() * 160); rrect(c, xx, y, bw - 8, h, 10); fillStroke(c, ['#ff7a59', '#7cc8f5', '#ffd84a', '#b48cff', '#ff6b9a'][Math.floor(R() * 5)], 5); xx += bw; } } } });
  // writing hand / tick
  const tk = clamp((t - wd(119)) / .25);
  if (tk > 0) { ctx.save(); ctx.lineWidth = 18; ctx.strokeStyle = '#2f8048'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const x0 = 890, y0 = 1050; ctx.moveTo(x0 - 40, y0); ctx.lineTo(x0 - 40 + 30 * clamp(tk * 2), y0 + 30 * clamp(tk * 2)); if (tk > .5) ctx.lineTo(x0 - 10 + 60 * clamp((tk - .5) * 2), y0 + 30 - 70 * clamp((tk - .5) * 2)); ctx.stroke(); ctx.restore(); }
  drawGuy(ctx, { x: 110, y: 2120, s: 900, arms: { L: [-.125, -.375], R: [.3, -.75, 1] }, prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1]); c.rotate(.5); rrect(c, -.012, -.15, .024, .15, .006); fillStroke(c, '#ffd84a', .006); c.restore(); } },
    face: { eyes: 'happy', mouth: 'smile', turn: .5, blush: true } });
  grade(ctx, 'lamp');
  ctx.restore();
} });
