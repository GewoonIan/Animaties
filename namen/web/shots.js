// ---------- shot list: "Waarom hebben Nederlanders zulke rare achternamen?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(6) - .1, wd(20) - .1, wd(48) - .1, wd(52) - .1, wd(78) - .1, wd(98) - .1, VO_DUR + .25];
const UP = -260, SEATY = 1370;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const NAP = { hat: 'bicorne', noZip: true, cols: { jacket: '#2a3a7a', jacketDk: '#1e2a5a', hair: '#3a2a1a', hairDk: '#1a1008' } };
const CLERK = { glasses: true, noZip: true, hair: 'grey', cols: { jacket: '#4a3a5a', jacketDk: '#3a2a48', hair: '#c8c8d0', hairDk: '#9a9aa6' } };
const ZONDER = { shades: true, noZip: true, cols: { jacket: '#4a4a58', jacketDk: '#363642', hair: '#2a1a10', hairDk: '#100800' } };
const NURSE = { longHair: true, noZip: true, cols: { jacket: '#7cc8d8', jacketDk: '#5aa8b8', hair: '#6a4028', hairDk: '#4a2a18' } };
const CROSS = null;
const ZCROSS = { L: [.075, -.53], R: [-.075, -.5] }; // Zondervan: arms folded, elbows out, forearms half over each other // no special pose: seated -> hands in the lap, standing -> arms by the sides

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
// seated figure on a chair: feet on the floor (y 1500), seat at SEATY
function seated(x, s, extra) { const oy = SEATY + .39 * s; const r = Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (1500 - oy) / s, 1], R: [.1, (1500 - oy) / s, -1] } }, extra); if (!r.arms) r.arms = { L: [-.04, -.39, -1], R: [.04, -.39, -1] }; return r; } // hands resting in the lap, elbows out
function chair(ctx, x, col = '#5a8ab0') { rrect(ctx, x - 70, SEATY - 10, 140, 26, 6); fillStroke(ctx, col, 6); rrect(ctx, x - 64, SEATY - 160, 128, 140, 12); fillStroke(ctx, col, 6); line(ctx, x - 55, SEATY + 16, x - 60, 1500, 8, '#8a8f99'); line(ctx, x + 55, SEATY + 16, x + 60, 1500, 8, '#8a8f99'); }
function waitingRoom(ctx, t) {
  ctx.fillStyle = '#e6efe8'; ctx.fillRect(-300, -300, W + 600, 2400);
  ctx.fillStyle = '#cfe0d4'; ctx.fillRect(-300, 1060, W + 600, 440); line(ctx, -300, 1060, W + 300, 1060, 5, 'rgba(0,0,0,.2)');
  // tl lights
  for (const x of [300, 780]) { rrect(ctx, x - 160, 330, 320, 30, 10); fillStroke(ctx, '#ffffff', 5); const g = ctx.createRadialGradient(x, 360, 10, x, 360, 400); g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 400, 330, 800, 500); }
  // posters + door
  rrect(ctx, 620, 520, 200, 260, 8); fillStroke(ctx, '#ffffff', 6); text(ctx, '+', 720, 620, 110, '#2f8048', INK, 0); text(ctx, 'griep?', 720, 730, 34, INK, INK, 0);
  rrect(ctx, 870, 560, 120, 160, 8); fillStroke(ctx, '#ffe9a0', 6);
  rrect(ctx, 20, 640, 220, 420, 8); fillStroke(ctx, '#c8b8a0', 7); circle(ctx, 210, 860, 12); fillStroke(ctx, '#e8b830', 4);
  ctx.fillStyle = '#b8c4bc'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
}
function sepiaRoom(ctx, t) { ctx.fillStyle = '#d8c09a'; ctx.fillRect(-300, -300, W + 600, 2400); for (let x = -300; x < W + 300; x += 120) line(ctx, x, -300, x, 1500, 4, 'rgba(90,60,30,.2)'); ctx.fillStyle = '#9a7a52'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7); }
function clerkTable(ctx, x, y, w) { rrect(ctx, x - w / 2, y - 24, w, 40, 6); fillStroke(ctx, '#8a5a3a', 7); line(ctx, x - w / 2 + 30, y + 16, x - w / 2 + 30, 1500, 14); line(ctx, x + w / 2 - 30, y + 16, x + w / 2 - 30, 1500, 14); }
function ledger(ctx, x, y, names, k) { ctx.save(); ctx.translate(x, y); rrect(ctx, -130, -40, 260, 50, 4); fillStroke(ctx, '#fbf3df', 5); ctx.restore(); }
function card(ctx, x, y, s, txt, rot = 0, col = '#fbf3df') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -150, -80, 300, 160, 12); fillStroke(ctx, col, 7); if (txt) text(ctx, txt, 0, 4, txt.length > 9 ? 36 : 46, INK, INK, 0); else line(ctx, -100, 30, 100, 30, 4, 'rgba(0,0,0,.3)'); ctx.restore(); }
function quill(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-30, -90, 10, -190); ctx.quadraticCurveTo(30, -90, 0, 0); fillStroke(ctx, '#ffffff', 5); line(ctx, 0, 0, 4, 30, 5); ctx.restore(); }
function cabinet(ctx, x, y, s, t, filled) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -820, 520, 820, 12); fillStroke(ctx, '#a8784a', 9); rrect(ctx, -240, -800, 480, 90, 8); fillStroke(ctx, '#fbf3df', 6); text(ctx, 'BURGERLIJKE STAND', 0, -755, 34, INK, INK, 0);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const i = r * 3 + c, x0 = -230 + c * 155, y0 = -690 + r * 112; rrect(ctx, x0, y0, 145, 100, 6); fillStroke(ctx, '#c8945a', 5); rrect(ctx, x0 + 50, y0 + 44, 45, 14, 7); fillStroke(ctx, '#8a8f99', 3); if (i < filled) { rrect(ctx, x0 + 25, y0 + 12, 95, 26, 3); fillStroke(ctx, '#ffffff', 3); } } ctx.restore(); }
function friesland(ctx, x, y, s, zk) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -300, -340, 600, 680, 20); fillStroke(ctx, '#8fd0f0', 8); ctx.save(); rrect(ctx, -300, -340, 600, 680, 20); ctx.clip();
  const z = lerp(1, 2.2, zk); ctx.scale(z, z); ctx.translate(lerp(0, 30, zk), lerp(0, 200, zk));
  ctx.beginPath(); [[-120, -240], [10, -270], [140, -230], [200, -100], [190, 60], [120, 220], [0, 290], [-120, 250], [-170, 120], [-150, -20], [-200, -120]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 6 / z);
  ctx.beginPath(); [[-120, -240], [10, -270], [70, -230], [30, -150], [-60, -130], [-110, -170]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fillStroke(ctx, '#ffd23a', 6 / z);
  text(ctx, 'Friesland', -30, -195, 26, INK, INK, 0); ctx.restore(); rrect(ctx, -300, -340, 600, 680, 20); fillStroke(ctx, null, 8); ctx.restore(); }

// ===== 0. Hook: a name plate SLAMS onto a front door: "Fam. Naaktgeboren". Tim's jaw drops =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const land = .1, hk = hitK(t, land, .35), zk = easeOut(clamp((t - wd(3)) / .25));
  ctx.save(); const [sx, sy] = shake(t, 22 * hk, 3); ctx.translate(sx, sy);
  const z = 1 + .22 * zk + .04 * hk; ctx.translate(560, 760); ctx.scale(z, z); ctx.translate(-620, -760);
  burstBg(ctx, t, '#ff8a1a', '#ffa64a', 540, 760, .35);
  // front door
  rrect(ctx, 520, 360, 440, 880, 12); fillStroke(ctx, '#2f63c9', 9); rrect(ctx, 580, 420, 320, 240, 10); fillStroke(ctx, '#bfe6ff', 7); circle(ctx, 900, 860, 18); fillStroke(ctx, '#e8b830', 5);
  const pk = clamp(t / land);
  ctx.save(); ctx.translate(740, lerp(-200, 760, easeIn(pk))); ctx.rotate(lerp(-.4, -.03, pk)); rrect(ctx, -215, -60, 430, 120, 14); fillStroke(ctx, '#e8b830', 8); text(ctx, 'Fam. Naaktgeboren', 0, 4, 34, INK, INK, 0); ctx.restore();
  if (hk > 0) { burst(ctx, 740, 760, 160 * hk + 50, 12, '#ffffff', 4, .55); text(ctx, 'KLAP!', 760, 560, 100 * (.7 + .3 * hk), '#ffffff', INK, 12); }
  ctx.save(); ctx.translate(0, UP); drawGuy(ctx, { x: 300, y: 1500, s: 700, arms: { L: [-.125, -.375], R: [.32, -.7, 1] }, face: t > land ? { eyes: 'wide', mouth: 'o', mouthS: 1.8, look: [1, -.2], browUp: 1, turn: .3 } : { eyes: 'happy', mouth: 'smile', turn: .3 } }); ctx.restore();
  ctx.restore();
  slam(ctx, 'NAAKTGEBOREN?!', 540, 220, 86, t, wd(3) - .05, '#2a2530', -.04);
} });

// ===== 1. Waiting room (tl light): the assistant calls names, people stand up; Tim bites his lip trying not to laugh. Zondervan sits in the corner, shades on =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const c1 = wd(11), c2 = wd(13), hold = t > wd(15) - .1;
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 600, 1300, 2, 2);
  waitingRoom(ctx, t);
  const xs = [360, 520, 680, 840, 1000];
  xs.forEach(x => chair(ctx, x));
  // assistant at the door
  drawGuy(ctx, Object.assign({ x: 130, y: 1500, s: 560, arms: { L: [-.125, -.375], R: [.2, -.55, 1] }, prop: (c, k, p) => { if (k === 'R') P.clipboard(c, p); }, face: { eyes: 'normal', mouth: (t > c1 && t < c1 + .7) || (t > c2 && t < c2 + .8) ? (Math.sin(t * 20) > 0 ? 'open' : 'smile') : 'smile', turn: .4, look: [1, 0] } }, NURSE));
  const up1 = clamp((t - c1 - .4) / .35), up2 = clamp((t - c2 - .4) / .35);
  const stand = (x, k, extra) => k > 0 ? Object.assign({ x, y: 1500 - (1 - k) * 0, s: 520, face: { eyes: 'normal', mouth: 'smile', turn: -.3 } }, extra) : seated(x, 520, Object.assign({ face: { eyes: 'half', mouth: 'flat' } }, extra));
  drawGuy(ctx, stand(360, up1, { noZip: true, cols: { jacket: '#e24b4b', jacketDk: '#b83a3a', hair: '#7a5230', hairDk: '#5a3a20' } }));
  drawGuy(ctx, stand(520, up2, { longHair: true, noZip: true, cols: { jacket: '#b48cff', jacketDk: '#8a68d0', hair: '#c8903a', hairDk: '#8a6020' } }));
  // Tim: lips pressed together, shaking with suppressed laughter
  const giggle = t > c1 + .3, shakeT = giggle ? Math.sin(t * 38) * .025 : 0, bounce = giggle ? Math.abs(Math.sin(t * 19)) * -6 : 0;
  const tim = seated(680, 520, { headTilt: shakeT, bob: bounce / 520, arms: giggle ? { L: [.02, -.775, -1], R: [.1, -.45, 1] } : null, face: giggle ? { eyes: 'happy', mouth: 'grin', blush: 1, look: [0, 0] } : { eyes: 'normal', mouth: 'smile', look: [-1, 0] } });
  drawGuy(ctx, tim);
  if (giggle) { // tears of laughter at the eye corners
    const hx = 680, hy = tim.y - .835 * 520 + bounce;
    // hand clamped over his mouth (drawn on top of the head)
    ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx - 70, hy + 200); ctx.quadraticCurveTo(hx - 60, hy + 90, hx - 8, hy + 48); ctx.lineWidth = 44; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 32; ctx.strokeStyle = '#2f4f86'; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(hx + 4, hy + 40); ctx.rotate(-.15); ellipse(ctx, 0, 0, 36, 22); fillStroke(ctx, '#ffffff', 6); for (const fx of [-12, 2, 16]) line(ctx, fx, -16, fx + 2, -2, 3, 'rgba(0,0,0,.35)'); ctx.restore();
    for (let i = 0; i < 2; i++) { const ph = (t * 1.6 + i * .5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; text(ctx, 'pff', hx + 120 + i * 30, hy + 10 - ph * 60 - i * 40, 34, '#ffffff', INK, 6); ctx.restore(); }
    for (const sd of [-1, 1]) { const ph = (t * 1.8 + (sd > 0 ? .5 : 0)) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(hx + sd * 62, hy + 8 + ph * 40); ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(9, 0, 0, 6); ctx.quadraticCurveTo(-9, 0, 0, -12); fillStroke(ctx, '#8fd3ff', 3); ctx.restore(); }
  }
  drawGuy(ctx, seated(840, 520, { noZip: true, cols: { jacket: '#7a9a6a', jacketDk: '#5f7d52', hair: '#c8c8d0', hairDk: '#9a9aa6' }, face: { eyes: 'closed', mouth: 'flat' } }));
  drawGuy(ctx, seated(1000, 520, Object.assign({}, ZONDER, { arms: ZCROSS, face: { eyes: 'normal', mouth: 'flat' } })));
  ctx.restore();
  if (t > c1 && t < c2) speech(ctx, 330, 380, 'Meneer Naaktgeboren?', 46, clamp((t - c1) / .15), -1);
  if (t > c2) speech(ctx, 330, 380, 'Mevrouw Vroegindewei?', 46, clamp((t - c2) / .15), -1);
  grade5(ctx, 'office');
} });

// ===== 2. Rewind to 1811 (sepia): Napoleon unrolls the decree; Dutch villagers queue at a French clerk, whisper, giggle, and give silly names =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const rw = wd(23) - .1, queue = wd(32) - .15;
  if (t < rw) { // rewind
    const u = clamp((t - B[2]) / (rw - B[2]));
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 820, -2);
    ctx.save(); ctx.translate(540, 820 + Math.sin(t * 60) * 4); text(ctx, String(Math.round(lerp(2025, 1811, easeIn(u)))), 0, 0, 230, '#ffffff', INK, 16); ctx.restore();
    grade3(ctx, 'sepia', t); vhs(ctx, t, '◀◀', 1.6); return;
  }
  if (t < queue) { // Napoleon with the decree
    ctx.save(); ctx.translate(0, UP); cam(ctx, t - rw, 1.0, 1.06, queue - rw, 540, 1300, 2, 3);
    sepiaRoom(ctx, t);
    drawGuy(ctx, Object.assign({ x: 260, y: 1500, s: 720, arms: { L: [.34, -.48, 1], R: [.44, -.74, 1] }, face: { eyes: 'normal', mouth: Math.sin(t * 18) > 0 && t > wd(25) ? 'open' : 'flat', turn: .3, browAng: .2 } }, NAP));
    ctx.restore();
    oldPaper(ctx, 700, 640, 560, 640, clamp((t - wd(25)) / .9), ['DECREET:', 'iedereen kiest', 'een achternaam']);
    label(ctx, '1811', 540, 200, 80, clamp((t - rw) / .15), '#fff', '#7a4a2a');
    grade3(ctx, 'sepia', t); return;
  }
  ctx.save(); ctx.translate(0, UP); cam(ctx, t - queue, 1.0, 1.05, B[3] - queue, 540, 1300, 2, 4);
  sepiaRoom(ctx, t);
  drawGuy(ctx, Object.assign({ x: 880, y: 1500, s: 600, arms: { L: [-.3, -.5, 1], R: [-.15, -.45, 1] }, prop: (c, k, p) => { if (k === 'L') { c.save(); c.translate(p[0], p[1]); c.scale(1 / 600, 1 / 600); quill(c, 0, 0, .7, -.3 + Math.sin(t * 20) * .1); c.restore(); } }, face: { eyes: 'half', mouth: 'flat', look: [-.5, .8], turn: -.3, browAng: .1 } }, CLERK));
  clerkTable(ctx, 780, 1260, 360); rrect(ctx, 690, 1200, 180, 40, 4); fillStroke(ctx, '#fbf3df', 5);
  const villagers = [[600, '#8a6a4a', '#c8903a'], [430, '#6a8a6a', '#5a3a20'], [260, '#8a7a5a', '#2a1a10'], [100, '#7a5a7a', '#c8c8d0']];
  const g = t > wd(38);
  villagers.forEach(([x, jc, hc], i) => drawGuy(ctx, { x, y: 1500, s: 520, noZip: true, longHair: i === 1, cols: { jacket: jc, jacketDk: '#555', hair: hc, hairDk: '#2a1a10' }, arms: g && i > 0 ? { L: [.05, -.62, -1], R: [.125, -.375] } : { L: [-.125, -.375], R: [.125, -.375] }, headTilt: g ? Math.sin(t * 30 + i) * .04 : 0, face: { eyes: g ? 'happy' : 'normal', mouth: g ? 'grin' : 'smile', turn: .4, look: [1, 0], blush: g ? 1 : 0 } }));
  ctx.restore();
  // whisper "tijdelijk" then silly names
  if (t < wd(38)) speech(ctx, 300, 520, 'psst… tijdelijk!', 44, clamp((t - wd(35)) / .15), 1);
  const names = [['Naaktgeboren!', wd(41) - .1], ['Boerendans!', wd(44)], ['Pannekoek!', wd(46)]];
  names.forEach(([n, t0], i) => { if (t > t0) speech(ctx, 560 - i * 40, 400 + i * 120, n, 46, clamp((t - t0) / .15), 1); });
  if (t > wd(43)) slam(ctx, 'OM DE FRANSEN TE PESTEN', 540, 210, 50, t, wd(43) - .05, '#2a4aa8', -.03);
  grade3(ctx, 'sepia', t);
} });

// ===== 3. Back in the waiting room: Tim raises one eyebrow at the camera. WACHT. =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.15, 1.22, B[4] - B[3], 610, 1100, 2, 5);
  waitingRoom(ctx, t); [460, 610, 760, 910].forEach(x => chair(ctx, x));
  drawGuy(ctx, seated(610, 520, { face: { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } }));
  drawGuy(ctx, seated(760, 520, { noZip: true, cols: { jacket: '#7a9a6a', jacketDk: '#5f7d52', hair: '#c8c8d0', hairDk: '#9a9aa6' }, face: { eyes: 'closed', mouth: 'flat' } }));
  drawGuy(ctx, seated(910, 520, Object.assign({}, ZONDER, { arms: ZCROSS, face: { eyes: 'normal', mouth: 'flat' } })));
  ctx.restore();
  slam(ctx, 'WACHT.', 540, 230, 96, t, wd(48), '#2a2530', -.04);
  slam(ctx, 'KLOPT DAT?', 540, 360, 64, t, wd(49), '#2f8048', .04);
  grade5(ctx, 'office');
} });

// ===== 4. Sepia: MYTHE stamp over the giggling queue; an old document already says "Naaktgeboren"; Napoleon files everyone in a giant cabinet; a nameless man gets a blank card and a pen =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const doc = wd(55) - .1, arch = wd(62) - .1, blank = wd(68) - .1;
  if (t < doc) {
    ctx.save(); ctx.translate(0, UP); sepiaRoom(ctx, t);
    drawGuy(ctx, Object.assign({ x: 880, y: 1500, s: 600, face: { eyes: 'half', mouth: 'flat', turn: -.3 } }, CLERK)); clerkTable(ctx, 780, 1260, 360);
    [[600, '#8a6a4a', '#c8903a'], [430, '#6a8a6a', '#5a3a20'], [260, '#8a7a5a', '#2a1a10'], [100, '#7a5a7a', '#c8c8d0']].forEach(([x, jc, hc], i) => drawGuy(ctx, { x, y: 1500, s: 520, noZip: true, longHair: i === 1, cols: { jacket: jc, jacketDk: '#555', hair: hc, hairDk: '#2a1a10' }, face: { eyes: 'happy', mouth: 'grin', turn: .4 } }));
    ctx.restore(); grade3(ctx, 'sepia', t);
    const sk = clamp((t - wd(53) + .05) / .13), hk = hitK(t, wd(53) + .08, .3);
    if (sk > 0) { ctx.save(); const [sx, sy] = shake(t, 14 * hk, 3); ctx.translate(540 + sx, 760 + sy); ctx.rotate(-.2); const sc = lerp(2.4, 1, easeIn(sk)); ctx.scale(sc, sc); rrect(ctx, -300, -95, 600, 190, 20); ctx.lineWidth = 22; ctx.strokeStyle = '#c8202f'; ctx.stroke(); text(ctx, 'MYTHE', 0, 6, 140, '#c8202f', INK, 0); ctx.restore(); }
    return;
  }
  if (t < arch) {
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 760, .12);
    oldPaper(ctx, 540, 720, 760, 760, clamp((t - doc) / .6), ['Jan Naaktgeboren', 'Pieter Boerendans', 'Grietje Vroegindewei']);
    slam(ctx, 'AL VÓÓR 1811', 540, 230, 76, t, wd(60) - .05, '#7a4a2a', -.04);
    grade3(ctx, 'sepia', t); return;
  }
  ctx.save(); ctx.translate(0, UP); cam(ctx, t - arch, 1.0, 1.05, B[5] - arch, 540, 1300, 2, 6);
  sepiaRoom(ctx, t);
  const filled = Math.floor(clamp((t - arch) / (blank - arch)) * 14) + 1;
  cabinet(ctx, 720, 1500, .95, t, t < blank ? filled : 14);
  const fileArm = t < blank && Math.sin(t * 7) > 0;
  drawGuy(ctx, Object.assign({ x: 300, y: 1500, s: 680, arms: { L: [.36, -.5, 1], R: fileArm ? [.47, -.86, 1] : [.44, -.72, 1] }, prop: (c, k, p) => { if (k === 'R' && t < blank) { c.save(); c.translate(p[0], p[1]); c.scale(1 / 680, 1 / 680); card(c, 30, 0, .35, 'naam'); c.restore(); } if (k === 'R' && t > blank) { c.save(); c.translate(p[0], p[1]); c.scale(1 / 680, 1 / 680); card(c, 40, -10, .5, null); quill(c, 120, 20, .5, .4); c.restore(); } }, face: { eyes: 'normal', mouth: 'smile', turn: .3 } }, NAP));
  if (t > blank) drawGuy(ctx, { x: 540, y: 1500, s: 560, noZip: true, cols: { jacket: '#8a8a7a', jacketDk: '#6a6a5a', hair: '#7a5230', hairDk: '#5a3a20' }, face: { eyes: 'wide', mouth: 'o', turn: -.4, look: [-1, 0] } });
  ctx.restore();
  if (t > blank) slam(ctx, 'KIES ER EEN!', 540, 230, 74, t, wd(74) - .05, '#2a4aa8', -.04);
  else label(ctx, 'netjes registreren', 540, 230, 62, clamp((t - wd(66)) / .15), '#fff', '#7a4a2a');
  grade3(ctx, 'sepia', t);
} });

// ===== 5. Map zooms to Friesland; a Frisian, arms crossed, smugly writes ZONDERVAN; the clerk is baffled =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const scene = wd(84) - .15;
  if (t < scene) {
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 760, .15);
    friesland(ctx, 540, 760, 1.0, easeOut(clamp((t - wd(80)) / .6)));
    slam(ctx, 'FRIESLAND', 540, 230, 80, t, wd(81) - .05, '#2a4aa8', -.04);
    grade3(ctx, 'sepia', t); return;
  }
  ctx.save(); ctx.translate(0, UP); cam(ctx, t - scene, 1.0, 1.06, B[6] - scene, 560, 1300, 2, 7);
  sepiaRoom(ctx, t);
  const conf = t > wd(87) + .3;
  drawGuy(ctx, Object.assign({ x: 860, y: 1500, s: 600, arms: conf ? { L: [-.2, -.95, 1], R: [-.15, -.45, 1] } : { L: [-.3, -.5, 1], R: [-.15, -.45, 1] }, face: conf ? { eyes: 'wide', mouth: 'wavy', look: [-1, .6], browUp: 1, turn: -.3 } : { eyes: 'half', mouth: 'flat', turn: -.3 } }, CLERK));
  clerkTable(ctx, 760, 1260, 380);
  const writing = t > wd(86) && t < wd(87) + .3;
  drawGuy(ctx, { x: 380, y: 1500, s: 660, noZip: true, cols: { jacket: '#3a5a9a', jacketDk: '#2a4278', hair: '#e8c060', hairDk: '#b8903a' }, arms: writing ? { L: [-.125, -.375], R: [.5, -.4, 1] } : CROSS, face: { eyes: t > wd(96) ? 'half' : 'normal', mouth: t > wd(96) ? 'grin' : 'smile', turn: .3, look: [1, .5], browOne: t > wd(94) ? 1 : 0 } });
  // the card on the table: letters appear
  const lk = clamp((t - wd(86)) / .6); const txt = 'ZONDERVAN'.slice(0, Math.ceil(lk * 9));
  card(ctx, 700, 1170, .75, lk > 0 ? txt : null, -.04);
  ctx.restore();
  if (conf) { questionMark(ctx, 900, 380, .9, clamp((t - wd(87) - .3) / .25), t); }
  if (t > wd(95)) slam(ctx, 'PRIMA ZONDER!', 540, 230, 74, t, wd(96) - .05, '#2a4aa8', -.04);
  grade3(ctx, 'sepia', t);
} });

// ===== 6. Waiting room: "Meneer Zondervan?" He rises in slow motion, shades on, arms crossed; everyone turns; Tim nods with respect =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const call = wd(110) - .1, rise = clamp((t - call - .35) / 1.0), turnK = clamp((t - call - .4) / .3);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.08, B[7] - B[6], 640, 1250, 2, 8);
  waitingRoom(ctx, t); [460, 610, 760, 910].forEach(x => chair(ctx, x));
  drawGuy(ctx, Object.assign({ x: 130, y: 1500, s: 560, arms: { L: [-.125, -.375], R: [.2, -.55, 1] }, prop: (c, k, p) => { if (k === 'R') P.clipboard(c, p); }, face: { eyes: 'normal', mouth: t > call && t < call + .8 && Math.sin(t * 20) > 0 ? 'open' : 'smile', turn: .4, look: [1, 0] } }, NURSE));
  drawGuy(ctx, seated(460, 520, { noZip: true, cols: { jacket: '#ff9a2a', jacketDk: '#d87a1a', hair: '#3a2a22', hairDk: '#1a1008' }, face: { eyes: turnK > 0 ? 'wide' : 'half', mouth: turnK > 0 ? 'o' : 'flat', look: [turnK > 0 ? 1 : 0, -.3], turn: turnK * .5 } }));
  const nod = t > wd(114) ? Math.abs(Math.sin((t - wd(114)) * 6)) * .15 : 0;
  drawGuy(ctx, seated(610, 520, { headTilt: -nod, face: { eyes: turnK > 0 ? 'normal' : 'half', mouth: t > wd(114) ? 'smile' : 'flat', look: [turnK > 0 ? 1 : 0, -.3], turn: turnK * .5, browUp: t > wd(114) ? 0 : turnK } }));
  drawGuy(ctx, seated(760, 520, { noZip: true, cols: { jacket: '#7a9a6a', jacketDk: '#5f7d52', hair: '#c8c8d0', hairDk: '#9a9aa6' }, face: { eyes: turnK > 0 ? 'wide' : 'closed', mouth: 'flat', look: [1, -.3], turn: turnK * .5 } }));
  // Zondervan rises (slow motion)
  if (rise <= 0) drawGuy(ctx, seated(910, 520, Object.assign({}, ZONDER, { arms: ZCROSS, face: { eyes: 'normal', mouth: 'flat' } })));
  else { const e = ease(rise); drawGuy(ctx, Object.assign({}, ZONDER, { x: 910, y: lerp(SEATY + .39 * 520, 1500, e), s: lerp(520, 580, e), shadow: false, arms: ZCROSS, legs: e < 1 ? { L: [-.1, lerp((1500 - SEATY - .39 * 520) / 520, 0, e), 1], R: [.1, lerp((1500 - SEATY - .39 * 520) / 520, 0, e), -1] } : undefined, face: { eyes: 'normal', mouth: 'smile', turn: -.2 } })); if (rise > .5) for (let i = 0; i < 4; i++) sparkle(ctx, 910 + Math.cos(t * 3 + i * 1.6) * 170, 900 + Math.sin(t * 3 + i * 1.6) * 160, 22, .8); }
  ctx.restore();
  if (t > call) speech(ctx, 330, 380, 'Meneer Zondervan?', 50, clamp((t - call) / .15), -1);
  if (t > wd(112)) slam(ctx, 'DE ECHTE REBEL', 600, 560, 64, t, wd(113) - .05, '#2a2530', .04);
  grade5(ctx, 'office');
} });
