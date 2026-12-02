// ---------- shot list: "Waarom is de kaasschaaf eigenlijk niet Nederlands?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(7) - .1, wd(19) - .1, wd(34) - .1, wd(48) - .1, wd(59) - .1, wd(70) - .1, wd(84) - .1, wd(98) - .1, VO_DUR + .25];
const UP = -260;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const THOR = { beard: true, hat: 'cap', noZip: true, cols: { hair: '#c8903a', hairDk: '#9a6a2a', jacket: '#8a5a3a', jacketDk: '#6a4428' } };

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
// Gouda block, 3/4 view: front face w x h, top depth d; `cut` 0..1 shaves the top away
function cheese(ctx, x, y, w, h, d = 60, col = '#ffd23a') {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + d, -h - d * .6); ctx.lineTo(w / 2 + d, -h - d * .6); ctx.lineTo(w / 2, -h); ctx.closePath(); fillStroke(ctx, '#ffe27a', 6);
  ctx.beginPath(); ctx.moveTo(w / 2, -h); ctx.lineTo(w / 2 + d, -h - d * .6); ctx.lineTo(w / 2 + d, -d * .6); ctx.lineTo(w / 2, 0); ctx.closePath(); fillStroke(ctx, '#e8b830', 6);
  rrect(ctx, -w / 2, -h, w, h, 4); fillStroke(ctx, col, 6);
  ctx.fillStyle = 'rgba(200,140,20,.35)'; for (const [u, v, r] of [[.25, .35, .06], [.7, .6, .05], [.45, .75, .04]]) { if (h > 60) { circle(ctx, -w / 2 + u * w, -h + v * h, r * Math.min(w, 300)); ctx.fill(); } }
  line(ctx, -w / 2, -10, w / 2, -10, 8, '#e8b830');
  ctx.restore();
}
// cheese slicer (top-ish view): handle + flat blade with a slot. s = scale, rot
function kaasschaaf(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -22, 20, 44, 190, 20); fillStroke(ctx, '#8a5a3a', 7); line(ctx, -8, 60, -8, 180, 5, 'rgba(255,255,255,.25)');
  rrect(ctx, -14, -10, 28, 40, 6); fillStroke(ctx, '#b8c0cc', 6);
  ctx.beginPath(); ctx.moveTo(-70, -20); ctx.lineTo(70, -20); ctx.lineTo(80, -150); ctx.quadraticCurveTo(0, -175, -80, -150); ctx.closePath(); fillStroke(ctx, '#d6dce6', 7);
  rrect(ctx, -52, -108, 104, 18, 9); fillStroke(ctx, '#3d4660', 4);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-40, -40); ctx.lineTo(-50, -140); ctx.lineTo(-68, -140); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function cheeseSlice(ctx, x, y, w, rot = 0, curl = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -curl * w * .4, w / 2, 0); ctx.lineTo(w / 2, 10); ctx.quadraticCurveTo(0, 10 - curl * w * .4, -w / 2, 10); ctx.closePath(); fillStroke(ctx, '#ffe27a', 5); ctx.restore(); }
function flagNL(ctx, x, y, w, h) { flagStripes(ctx, x, y, w, h, ['#ae1c28', '#ffffff', '#21468b']); }
function flagStripes(ctx, x, y, w, h, cols) { ctx.save(); ctx.translate(x, y); rrect(ctx, 0, 0, w, h, 4); ctx.save(); ctx.clip(); cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * h / cols.length, w, h / cols.length + 1); }); ctx.restore(); rrect(ctx, 0, 0, w, h, 4); fillStroke(ctx, null, 5); ctx.restore(); }
function flagNO(ctx, x, y, w, h) { ctx.save(); ctx.translate(x, y); rrect(ctx, 0, 0, w, h, 4); ctx.save(); ctx.clip(); ctx.fillStyle = '#ba0c2f'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#fff'; ctx.fillRect(w * .28, 0, w * .2, h); ctx.fillRect(0, h * .38, w, h * .24); ctx.fillStyle = '#00205b'; ctx.fillRect(w * .32, 0, w * .12, h); ctx.fillRect(0, h * .44, w, h * .12); ctx.restore(); rrect(ctx, 0, 0, w, h, 4); fillStroke(ctx, null, 5); ctx.restore(); }
function toothpickFlag(ctx, x, y, s, which, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); line(ctx, 0, 0, 0, -170, 7, '#e8c89a'); if (which === 'NO') flagNO(ctx, 0, -170, 120, 84); else flagNL(ctx, 0, -170, 120, 84); ctx.restore(); }
function woodPlane(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(150, 0); ctx.lineTo(140, -60); ctx.lineTo(-130, -60); ctx.closePath(); fillStroke(ctx, '#b8804a', 7); ctx.beginPath(); ctx.moveTo(-30, -60); ctx.lineTo(10, -130); ctx.lineTo(30, -60); ctx.closePath(); fillStroke(ctx, '#8a8f99', 6); circle(ctx, -100, -80, 26); fillStroke(ctx, '#8a5a3a', 6); ctx.beginPath(); ctx.moveTo(60, -60); ctx.quadraticCurveTo(110, -150, 140, -60); fillStroke(ctx, '#8a5a3a', 6); ctx.restore(); }
function shaving(ctx, x, y, r, rot, col = '#f2d4a0') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let a = 0; a < 9; a += .25) { const rr = r * (1 - a / 12); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .7); } ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
function bulb(ctx, x, y, s, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)) * s; ctx.scale(sc, sc); ctx.save(); ctx.globalAlpha = .5 + .3 * Math.sin(t * 10); for (let i = 0; i < 10; i++) { const a = i * TAU / 10; line(ctx, Math.cos(a) * 80, Math.sin(a) * 80 - 10, Math.cos(a) * 120, Math.sin(a) * 120 - 10, 8, '#fff3a0'); } ctx.restore(); circle(ctx, 0, -10, 55); fillStroke(ctx, '#ffe066', 7); rrect(ctx, -24, 40, 48, 36, 6); fillStroke(ctx, '#b8c0cc', 6); line(ctx, -14, 10, 0, -20, 5, '#e8a020'); line(ctx, 14, 10, 0, -20, 5, '#e8a020'); ctx.restore(); }
function workshop(ctx, t) {
  ctx.fillStyle = '#c89a62'; ctx.fillRect(-300, -300, W + 600, 2000);
  for (let x = -300; x < W + 300; x += 110) line(ctx, x, -300, x, 1500, 5, 'rgba(90,50,20,.35)');
  // window with snowy mountains
  rrect(ctx, 620, 300, 380, 360, 10); fillStroke(ctx, '#bfe6ff', 9);
  ctx.save(); rrect(ctx, 620, 300, 380, 360, 10); ctx.clip();
  for (const [mx, mh] of [[660, 220], [800, 290], [950, 200]]) { ctx.beginPath(); ctx.moveTo(mx - 150, 660); ctx.lineTo(mx, 660 - mh); ctx.lineTo(mx + 150, 660); ctx.closePath(); fillStroke(ctx, '#8a9aaa', 5); ctx.beginPath(); ctx.moveTo(mx - 50, 660 - mh * .67); ctx.lineTo(mx, 660 - mh); ctx.lineTo(mx + 50, 660 - mh * .67); ctx.closePath(); fillStroke(ctx, '#ffffff', 4); }
  for (let i = 0; i < 14; i++) { const ph = (t * .2 + i * .13) % 1; circle(ctx, 640 + (i * 97) % 360, 300 + ph * 360, 5); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore(); line(ctx, 810, 300, 810, 660, 7); line(ctx, 620, 480, 1000, 480, 7);
  // tools on the wall
  for (let i = 0; i < 4; i++) { line(ctx, 120 + i * 90, 380, 120 + i * 90, 560, 10, '#6a4428'); rrect(ctx, 100 + i * 90, 340, 40, 50, 6); fillStroke(ctx, '#8a8f99', 5); }
  ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
}
function bench(ctx, x, y, w) { rrect(ctx, x - w / 2, y - 30, w, 40, 6); fillStroke(ctx, '#a8784a', 7); line(ctx, x - w / 2 + 40, y + 10, x - w / 2 + 40, 1500, 16); line(ctx, x + w / 2 - 40, y + 10, x + w / 2 - 40, 1500, 16); }
function morningKitchen(ctx, t) {
  ctx.fillStyle = '#f4e8cc'; ctx.fillRect(-300, -300, W + 600, 2400);
  rrect(ctx, 640, 330, 320, 360, 12); fillStroke(ctx, '#bfe6ff', 9); line(ctx, 800, 330, 800, 690, 7); line(ctx, 640, 510, 960, 510, 7);
  const g = ctx.createRadialGradient(800, 510, 30, 800, 510, 800); g.addColorStop(0, 'rgba(255,240,180,.6)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2400);
  ctx.fillStyle = '#c9a878'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
}
function table(ctx, x, y, w) { rrect(ctx, x - w / 2, y - 24, w, 36, 8); fillStroke(ctx, '#c98b4a', 7); line(ctx, x - w / 2 + 40, y + 12, x - w / 2 + 40, 1500, 14); line(ctx, x + w / 2 - 40, y + 12, x + w / 2 - 40, 1500, 14); }

// ===== 0. Hook: a cheese slicer SLAMS onto a Gouda with a Dutch flag... it rips the flag off: a Norwegian flag underneath =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const land = .14, hk = hitK(t, land, .35), rip = wd(3) + .05, rk = clamp((t - rip) / .3), rh = hitK(t, rip + .1, .3);
  ctx.save(); const [sx, sy] = shake(t, 22 * hk + 10 * rh, 3); ctx.translate(sx, sy);
  const z = 1 + lt * .06 + .05 * hk; ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  burstBg(ctx, t, t > rip + .1 ? '#ba0c2f' : '#21468b', t > rip + .1 ? '#d62a48' : '#2f5aa8', 540, 800, .3);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ellipse(ctx, 560, 1170, 380, 40); ctx.fill();
  cheese(ctx, 520, 1160, 560, 330, 90);
  // flags on a toothpick: Norwegian underneath, Dutch on top until ripped away
  toothpickFlag(ctx, 380, 840, 1.0, 'NO');
  if (rk < 1) { if (t < rip) toothpickFlag(ctx, 380, 840, 1.0, 'NL'); else { ctx.save(); ctx.translate(lerp(380, 1150, easeIn(rk)), 670 - Math.sin(rk * Math.PI) * 220); ctx.rotate(rk * 6); flagNL(ctx, -60, -42, 120, 84); ctx.restore(); } }
  // the slicer: slams down, then rips sideways across the top
  const fall = clamp(t / land);
  let kx = 640, ky = lerp(250, 820, easeIn(fall)), kr = -.35;
  if (t > rip - .1) { const u = clamp((t - rip + .1) / .35); kx = lerp(640, 160, ease(u)); ky = 820 - Math.sin(u * Math.PI) * 30; kr = lerp(-.35, -1.4, u); if (u > 0 && u < 1) cheeseSlice(ctx, kx + 60, 820, 260 * u, -.05, .4 * u); }
  if (fall < 1) for (let i = -2; i <= 2; i++) line(ctx, kx + i * 60, ky - 260, kx + i * 60, ky - 460, 9, 'rgba(255,255,255,.8)');
  kaasschaaf(ctx, kx, ky, 1.6, kr);
  if (hk > 0) { burst(ctx, 640, 840, 200 * hk + 60, 12, '#ffe066', 4, .6); text(ctx, 'KLAP!', 820, 640, 110 * (.7 + .3 * hk), '#ffe066', INK, 12); }
  if (rh > 0) text(ctx, 'RRRITS!', 300, 560, 90 * (.7 + .3 * rh), '#ffffff', INK, 12);
  ctx.restore();
  slam(ctx, 'NIET NEDERLANDS?!', 540, 230, 80, t, wd(5) - .05, '#2a2530', -.04);
} });

// ===== 1. Morning: Tim at the breakfast table, slicer in one hand, sandwich in the other; offended, he points at it =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const point = t > wd(12) - .1, typ = t > wd(16) - .1;
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 1300, 3, 2);
  morningKitchen(ctx, t); table(ctx, 540, 1330, 860); cheese(ctx, 850, 1306, 200, 120, 40); plate(ctx, 300, 1300, .8);
  drawGuy(ctx, { x: 520, y: 1500, s: 640, arms: { L: [-.28, -.62, 1], R: point ? [.3, -.85, 1] : [.25, -.55, 1] }, headTilt: typ ? Math.sin(t * 10) * .04 : 0,
    prop: (c, k, p) => { c.save(); c.translate(p[0], p[1]); c.scale(1 / 640, 1 / 640); if (k === 'R') kaasschaaf(c, 0, -10, .9, point ? -.2 : .3); if (k === 'L') breadSlice(c, -20, 20, .55, 'choc', 0); cheeseSlice(c, -20, -30, 120, 0, .05); c.restore(); },
    face: { eyes: 'normal', mouth: typ ? 'open' : 'flat', look: [0, 0], browAng: .35, turn: 0 } });
  // indignant puffs
  for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i * .5) % 1; puff(ctx, 380 - ph * 60 + i * 280, 700 - ph * 80, 22 + ph * 14, t, '#ffffff', i + 2, (1 - ph) * .9); }
  ctx.restore();
  if (typ) { slam(ctx, 'TYPISCH NL!', 540, 250, 80, t, wd(16) - .05, '#21468b', -.05); flagNL(ctx, 880, 330, 120, 84); }
  grade5(ctx, 'morning');
} });

// ===== 2. VHS rewind -> 1925, a pin in Norway; a snowy workshop: carpenter Thor cuts thick crooked chunks with a knife =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const rew = .7, map = wd(23) - .15;
  if (lt < rew) { // rewind blur over the breakfast scene
    ctx.save(); ctx.translate(0, UP); morningKitchen(ctx, t); table(ctx, 540, 1330, 860); drawGuy(ctx, { x: 520 + Math.sin(lt * 40) * 20, y: 1500, s: 640, face: { eyes: 'wide', mouth: 'o' } }); ctx.restore();
    grade3(ctx, 'sepia', t); vhs(ctx, t, '◀◀ 1925', 1.6);
    return;
  }
  if (t < map) { // map card with a pin in Norway
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 800, .15);
    const k = clamp((lt - rew) / .25); ctx.save(); ctx.translate(540, 780); ctx.scale(backOut(k), backOut(k)); rrect(ctx, -380, -360, 760, 720, 22); fillStroke(ctx, '#8fd0f0', 9);
    ctx.beginPath(); [[-60, -330], [120, -340], [200, -200], [120, -40], [40, 40], [-40, 60], [-90, 0], [-20, -120], [-90, -250]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 6);
    ctx.beginPath(); [[-380, 200], [-200, 160], [-120, 230], [-160, 360], [-380, 360]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 6);
    pin(ctx, 20, -60, 1.1, clamp((lt - rew - .2) / .3)); flagNO(ctx, 90, -200, 120, 84);
    ctx.restore();
    label(ctx, 'NOORWEGEN · 1925', 540, 230, 70, clamp((lt - rew) / .15), '#fff', '#ba0c2f');
    grade3(ctx, 'sepia', t); return;
  }
  const cutT = [wd(27), wd(31), wd(32)];
  ctx.save(); ctx.translate(0, UP); cam(ctx, t - map, 1.0, 1.06, B[3] - map, 540, 1300, 3, 3);
  workshop(ctx, t); bench(ctx, 560, 1300, 760);
  cheese(ctx, 700, 1270, 260, 150, 50);
  // thick crooked chunks pile up
  cutT.forEach((c0, i) => { const k = clamp((t - c0) / .35); if (k <= 0) return; ctx.save(); ctx.translate(lerp(560, 330 + i * 70, k), lerp(1150, 1250 - i * 10, easeIn(k))); ctx.rotate(lerp(0, [.5, -.6, .9][i], k)); ctx.beginPath(); ctx.moveTo(-50, -30); ctx.lineTo(55, -45); ctx.lineTo(40, 35); ctx.lineTo(-60, 25); ctx.closePath(); fillStroke(ctx, '#ffd23a', 6); ctx.restore(); });
  const saw = cutT.some(c0 => t > c0 - .3 && t < c0 + .1);
  drawGuy(ctx, Object.assign({ x: 430, y: 1500, s: 620, arms: { L: [.25, -.45, 1], R: [.3, -.5 + (saw ? Math.sin(t * 30) * .05 : 0), 1] }, prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1]); c.rotate(.3); rrect(c, -.015, -.02, .03, .07, .01); fillStroke(c, '#5a3a20', .008); c.beginPath(); c.moveTo(-.012, -.02); c.lineTo(.012, -.02); c.lineTo(.004, -.16); c.closePath(); fillStroke(c, '#d6dce6', .008); c.restore(); } },
    face: { eyes: t > wd(31) ? 'squint' : 'normal', mouth: t > wd(31) ? 'wavy' : 'flat', look: [1, .8], browAng: t > wd(31) ? .35 : 0, turn: .3 } }, THOR));
  ctx.restore();
  label(ctx, 'Thor Bjørklund', 540, 230, 64, clamp((t - wd(24)) / .2), '#fff', '#8a5a3a');
  if (t > wd(31)) slam(ctx, 'DIK & SCHEEF', 540, 360, 64, t, wd(31), '#2a2530', .04);
  grade3(ctx, 'sepia', t);
} });

// ===== 3. He planes a board: thin curls float down... a light bulb: houtschaaf + kaas = kaasschaaf =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const idea = wd(42) - .1, eq = wd(45) - .1;
  if (t < eq) {
    ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, eq - B[3], 540, 1300, 3, 4);
    workshop(ctx, t); bench(ctx, 560, 1300, 760);
    rrect(ctx, 320, 1240, 520, 36, 4); fillStroke(ctx, '#e8c89a', 6);
    const planing = t < idea + .2, px = planing ? 540 + Math.sin(t * 7) * 130 : 540;
    woodPlane(ctx, px, 1240, .8);
    for (let i = 0; i < 7; i++) { const ph = ((t - B[3]) * .55 + i / 7) % 1; shaving(ctx, 420 + (i * 83) % 360 + Math.sin(ph * 6 + i) * 30, lerp(1180, 1490, ph), 30 + (i % 3) * 6, ph * 6 + i); }
    const lookAt = t > idea + .3 ? (Math.sin((t - idea) * 6) > 0 ? 1 : -1) : 0;
    drawGuy(ctx, Object.assign({ x: 300, y: 1500, s: 620, arms: planing ? { L: [.3, -.42, 1], R: [.36, -.4, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: t > idea ? 'wide' : 'half', mouth: t > idea ? 'o' : 'smile', look: [lookAt || 1, .6], browUp: t > idea ? 1 : 0, turn: .3 } }, THOR));
    if (t > idea) cheese(ctx, 900, 1270, 180, 110, 40);
    bulb(ctx, 300, 640, 1.1, clamp((t - idea) / .25), t);
    ctx.restore(); grade3(ctx, 'sepia', t);
  } else {
    const hk = hitK(t, wd(47) - .05, .35);
    ctx.save(); const [sx, sy] = shake(t, 14 * hk, 3); ctx.translate(sx, sy);
    burstBg(ctx, t, '#c89a5a', '#ddb070', 540, 800, .3);
    const k1 = clamp((t - eq) / .18), k2 = clamp((t - wd(46)) / .18), k3 = clamp((t - wd(47) + .05) / .2);
    if (k1 > 0) { ctx.save(); ctx.translate(260, 560); ctx.scale(backOut(k1), backOut(k1)); woodPlane(ctx, 0, 70, 1.35); ctx.restore(); }
    if (k2 > 0) { text(ctx, '+', 560, 540, 160, '#fff', INK, 12); ctx.save(); ctx.translate(840, 560); ctx.scale(backOut(k2), backOut(k2)); cheese(ctx, -30, 120, 280, 190, 55); ctx.restore(); }
    if (k3 > 0) { text(ctx, '=', 540, 800, 160, '#fff', INK, 12); ctx.save(); ctx.translate(560, 1050); ctx.scale(backOut(k3), backOut(k3)); kaasschaaf(ctx, 0, 40, 1.9, -1.57); ctx.restore(); }
    ctx.restore(); grade3(ctx, 'sepia', t);
  }
} });

// ===== 4. Thor proudly holds up the first slicer; a patent stamped 1925; OSTEHØVEL flips into KAASSCHAAF =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const sk = hitK(t, wd(52), .35);
  ctx.save(); const [sx, sy] = shake(t, 14 * sk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#c89a5a', '#ddb070', 300, 700, .4);
  // Thor triumphant on the left
  drawGuy(ctx, Object.assign({ x: 290, y: 600 + .835 * 760, s: 760, shadow: false, arms: { L: [-.125, -.375], R: [.22, -1.05, 1] }, prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1]); c.scale(1 / 760, 1 / 760); kaasschaaf(c, 0, -40, .9, .1); c.restore(); } }, face: { eyes: 'happy', mouth: 'grin', turn: .2 } }, THOR));
  for (let i = 0; i < 6; i++) sparkle(ctx, 360 + Math.cos(t * 3 + i) * 120, 250 + Math.sin(t * 4 + i * 2) * 90, 26, .5 + .5 * Math.sin(t * 6 + i));
  // patent document on the right
  const pk = clamp((t - wd(50) + .1) / .3);
  if (pk > 0) { ctx.save(); ctx.translate(790, 640 + (1 - easeOut(pk)) * 900); ctx.rotate(.05); rrect(ctx, -220, -300, 440, 600, 12); fillStroke(ctx, '#fbf3df', 8); text(ctx, 'PATENT', 0, -230, 56, INK, INK, 0); for (let i = 0; i < 7; i++) line(ctx, -170, -150 + i * 45, i % 3 === 2 ? 60 : 170, -150 + i * 45, 6, 'rgba(0,0,0,.2)'); kaasschaaf(ctx, -90, 230, .45, -1.2);
    const st = clamp((t - wd(52)) / .13); if (st > 0) { ctx.save(); ctx.translate(70, 180); ctx.rotate(-.2); const sc = lerp(2.2, 1, easeIn(st)); ctx.scale(sc, sc); circle(ctx, 0, 0, 90); ctx.lineWidth = 10; ctx.strokeStyle = '#c8202f'; ctx.stroke(); text(ctx, '1925', 0, 4, 54, '#c8202f', INK, 0); ctx.restore(); }
    ctx.restore(); }
  ctx.restore();
  // the word flips
  const wk = clamp((t - wd(56) + .05) / .15), fl = clamp((t - wd(58) + .05) / .25);
  if (wk > 0) { ctx.save(); ctx.translate(540, 1110); ctx.scale(backOut(wk), Math.abs(Math.cos(fl * Math.PI)) * backOut(wk)); label(ctx, fl < .5 ? 'OSTEHØVEL' : 'KAASSCHAAF', 0, 0, 92, 1, '#fff', fl < .5 ? '#ba0c2f' : '#e8a020'); ctx.restore(); }
  grade3(ctx, 'sepia', t);
} });

// ===== 5. Back to Tim (morning): "Wacht." — a slicer flies across a map from Norway to the Netherlands =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  const hk = hitK(t, wd(59), .35);
  ctx.save(); const [sx, sy] = shake(t, 16 * hk, 3); ctx.translate(sx, sy);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 1300, 3, 6);
  morningKitchen(ctx, t); table(ctx, 540, 1330, 860); plate(ctx, 820, 1300, .7);
  const look = t > wd(61) ? [0, 0] : [.8, -.2];
  drawGuy(ctx, { x: 380, y: 1500, s: 620, arms: { L: [-.125, -.375], R: [.28, -.6, 1] }, prop: (c, k, p) => { if (k === 'R') { c.save(); c.translate(p[0], p[1]); c.scale(1 / 620, 1 / 620); kaasschaaf(c, 0, -10, .9, .2); c.restore(); } }, face: { eyes: 'wide', mouth: 'o', look, browUp: 1, turn: t > wd(61) ? 0 : .3 } });
  ctx.restore();
  // the map
  const mk = clamp((t - wd(60)) / .25);
  if (mk > 0) {
    ctx.save(); ctx.translate(560, 390); ctx.rotate(-.03); ctx.scale(backOut(mk) * .8, backOut(mk) * .8);
    rrect(ctx, -400, -270, 800, 540, 22); fillStroke(ctx, '#8fd0f0', 9);
    ctx.beginPath(); [[60, -260], [260, -270], [330, -150], [250, -20], [170, 40], [100, 50], [60, 0], [120, -100], [50, -200]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 6);
    ctx.beginPath(); [[-400, 120], [-230, 90], [-150, 140], [-170, 270], [-400, 270]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 6);
    flagNO(ctx, 170, -230, 100, 70); flagNL(ctx, -300, 150, 100, 70);
    const fk = clamp((t - wd(63)) / (wd(69) - wd(63))), A = [160, -60], Z = [-230, 170], C = [60, -200];
    const qx = u => (1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * C[0] + u * u * Z[0], qy = u => (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * C[1] + u * u * Z[1];
    ctx.setLineDash([16, 12]); ctx.beginPath(); for (let u = 0; u <= fk; u += .02) u ? ctx.lineTo(qx(u), qy(u)) : ctx.moveTo(qx(u), qy(u)); ctx.lineWidth = 7; ctx.strokeStyle = '#c8202f'; ctx.stroke(); ctx.setLineDash([]);
    if (fk > 0) kaasschaaf(ctx, qx(fk), qy(fk), .45, -1.57 - .8 + fk);
    if (fk >= 1) for (let i = 0; i < 5; i++) sparkle(ctx, Z[0] + Math.cos(i * 1.3 + t * 3) * 60, Z[1] + Math.sin(i * 1.7 + t * 3) * 40, 18, .8);
    ctx.restore();
  }
  ctx.restore();
  slam(ctx, 'WACHT.', 800, 860, 90, t, wd(59), '#2a2530', -.04);
  grade5(ctx, 'morning');
} });

// ===== 6. Split: KNIFE (thick slices, block shrinks fast) vs SCHAAF (thin slices, block barely shrinks) =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const D = 620, inK = easeOut(clamp(lt / .25));
  const panel = (y0, y1, fromLeft, thick, yb = y1) => {
    ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip(); ctx.translate((1 - inK) * (fromLeft ? -W : W), 0);
    burstBg(ctx, t, thick ? '#8a8f99' : '#ffb02e', thick ? '#9aa0aa' : '#ffcf4a', 540, (y0 + y1) / 2, .2);
    const n = Math.floor(clamp((t - B[6] - .2) / (B[7] - B[6] - .4)) * (thick ? 5 : 12)), w = thick ? 480 - n * 82 : 480 - n * 6;
    const by = yb - 90; cheese(ctx, 600 - (480 - w) / 2, by, Math.max(40, w), 220, 60);
    for (let i = 0; i < n; i++) { if (thick) { ctx.save(); ctx.translate(150 + (i % 3) * 30, by - 20 - i * 34); ctx.rotate((i % 2 ? .1 : -.12)); rrect(ctx, -60, -15, 120, 30, 4); fillStroke(ctx, '#ffd23a', 5); ctx.restore(); } else cheeseSlice(ctx, 160 + (i % 2) * 20, by - 10 - i * 14, 160, (i % 2 ? .05 : -.05), .1); }
    const tool = Math.sin(t * (thick ? 9 : 14));
    if (thick) { ctx.save(); ctx.translate(600 + (480 - Math.max(40, w)) / 2 - Math.max(40, w) / 2 + 40, by - 260 + tool * 40); ctx.rotate(.15); rrect(ctx, -16, -120, 32, 110, 10); fillStroke(ctx, '#5a3a20', 6); ctx.beginPath(); ctx.moveTo(-14, -10); ctx.lineTo(14, -10); ctx.lineTo(4, 170); ctx.closePath(); fillStroke(ctx, '#d6dce6', 6); ctx.restore(); }
    else kaasschaaf(ctx, 600 + tool * 120, by - 250, .9, -1.57);
    label(ctx, thick ? 'MES' : 'SCHAAF', 540, y0 + 70, 64, 1, '#fff', thick ? '#3d4660' : '#e8a020');
    ctx.restore();
  };
  panel(0, D, true, true); panel(D, H, false, false, 1240);
  line(ctx, 0, D, W, D, 18, INK); line(ctx, 0, D, W, D, 10, '#ffffff');
  if (t > wd(77) - .05) slam(ctx, 'dun = langer doen', 540, 1140, 60, t, wd(77) - .05, '#2f8048', .03);
} });

// ===== 7. A tower of cheese blocks drops in next to Tim: ± 22 kg per persoon per jaar =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const n = Math.round(22 * easeOut(clamp((t - wd(88)) / (wd(97) - wd(88))))), hk = hitK(t, wd(90), .35);
  ctx.save(); const [sx, sy] = shake(t, 10 * hk, 3); ctx.translate(sx, sy);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[8] - B[7], 540, 1300, 3, 8);
  morningKitchen(ctx, t);
  // blocks stack up (each block = 2 kg)
  for (let i = 0; i < Math.ceil(n / 2); i++) { const row = Math.floor(i / 3), col = i % 3; const k = clamp((t - wd(88) - i * .1) / .2); if (k <= 0) continue; cheese(ctx, 560 + col * 150 + (row % 2) * 20, 1500 - row * 120 - (1 - easeIn(k)) * 700, 140, 110, 30); }
  drawGuy(ctx, { x: 260, y: 1500, s: 620, arms: { L: [-.125, -.375], R: [.3, -.85, 1] }, face: { eyes: t > wd(90) ? 'wide' : 'normal', mouth: t > wd(90) ? 'grin' : 'smile', look: [1, -.6], turn: .3 } });
  ctx.restore();
  ctx.save(); ctx.translate(540, 330); const sc = 1 + .12 * hk; ctx.scale(sc, sc); text(ctx, '± ' + n + ' KG', 0, 0, 140, '#ffd23a', INK, 14); ctx.restore();
  ctx.restore();
  label(ctx, 'kaas per persoon per jaar', 540, 470, 52, clamp((t - wd(92)) / .15), '#fff', '#2a3a6a');
  grade5(ctx, 'morning');
} });

// ===== 8. The budget as a block of cheese; a man in a suit shaves a thin slice off every column. KAASSCHAAFMETHODE. Tim shrugs =====
SHOTS.push({ start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
  const cols = [['zorg', '#7cc8f5'], ['onderwijs', '#7cd67c'], ['wegen', '#ff9a6a']];
  const times = [wd(110), wd(111) + .1, wd(113)];
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[9] - B[8], 540, 1300, 3, 9);
  morningKitchen(ctx, t); table(ctx, 560, 1330, 900);
  // the budget block
  rrect(ctx, 120, 830, 670, 80, [16, 16, 0, 0]); fillStroke(ctx, '#ffffff', 7); text(ctx, 'BEGROTING', 455, 872, 50, INK, INK, 0);
  cols.forEach(([name, c], i) => { const shaved = clamp((t - times[i]) / .3); const h = 380 - shaved * 30; rrect(ctx, 130 + i * 220, 1306 - h, 210, h, 6); fillStroke(ctx, c, 6); text(ctx, name, 235 + i * 220, 1260, name.length > 6 ? 30 : 38, '#fff', INK, 7); if (shaved > 0 && shaved < 1) cheeseSlice(ctx, 235 + i * 220 + shaved * 60, 1306 - h - 14 - shaved * 30, 200, .1, .5); });
  // man in a suit with a giant slicer
  const which = times.filter(x => t > x - .25).length - 1, ux = which < 0 ? 160 : 235 + which * 220;
  drawGuy(ctx, { x: lerp(150, ux, clamp((t - B[8]) / .5)) - 40, y: 1500, s: 560, glasses: true, noZip: true, cols: { jacket: '#2a2a3a', jacketDk: '#1a1a24', hair: '#3a2a1a', hairDk: '#1a1008' }, arms: { L: [.3, -.95, 1], R: [.35, -.9, 1] }, face: { eyes: 'half', mouth: 'smile', turn: .3 } });
  kaasschaaf(ctx, lerp(150, ux, clamp((t - B[8]) / .5)) + 140, 820 + Math.sin(t * 9) * 10, 1.1, -1.57 + .3);
  // Tim shrugs at the camera
  const shrug = t > wd(110) - .2;
  drawGuy(ctx, { x: 945, y: 1500, s: 500, arms: shrug ? { L: [-.3, -.55, -1], R: [.3, -.55, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: shrug ? 'half' : 'normal', mouth: shrug ? 'flat' : 'smile', look: [0, 0], browOne: shrug ? 1 : 0 } });
  ctx.restore();
  slam(ctx, 'KAASSCHAAFMETHODE', 540, 240, 70, t, wd(109) - .05, '#e8a020', -.04);
  grade5(ctx, 'morning');
} });
