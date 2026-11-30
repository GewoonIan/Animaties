// ---------- shot list: "Regent het in Nederland écht altijd?" ----------
// Times come from the voice-over word timings (WORDS from words.js), so a new take re-times itself.
const SHOTS = [];
window.LOOP = true; // last shot whips into the first one
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(6) - .1, wd(7) - .12, wd(17) - .12, wd(27) - .1, wd(35) - .1, wd(46) - .1, wd(55) - .1, VO_DUR + .8];
const GROUND = 1500;
function fietspad(ctx, scroll, y) {
  ctx.fillStyle = '#6fa24a'; ctx.fillRect(-200, y - 70, W + 400, 70); // grass verge
  line(ctx, -200, y - 70, W + 200, y - 70, 6);
  ctx.fillStyle = '#b5574a'; ctx.fillRect(-200, y, W + 400, 160); // red bike path
  line(ctx, -200, y, W + 200, y, 6);
  ctx.fillStyle = 'rgba(255,255,255,.85)'; const off = ((scroll % 220) + 220) % 220;
  for (let x = -off - 220; x < W + 220; x += 220) { rrect(ctx, x, y + 80, 110, 12, 6); ctx.fill(); }
  ctx.fillStyle = '#8a8f99'; ctx.fillRect(-200, y + 160, W + 400, 400);
  // puddle shine
  ctx.fillStyle = 'rgba(200,225,255,.35)'; const o2 = ((scroll * 1 % 700) + 700) % 700;
  for (let x = -o2; x < W + 700; x += 700) { ellipse(ctx, x + 200, y + 40, 90, 12); ctx.fill(); }
}

// ===== 0. Hook: cycling into rain that slaps him in the face =====
SHOTS.push({ start: B[0], end: B[1], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.12, B[1] - B[0], 600, 900, 7, 1);
  sky(ctx, SKY_RAIN);
  for (let i = 0; i < 4; i++) rainCloud(ctx, ((i * 360 - t * 60) % 1500 + 1500) % 1500 - 200, 250 + (i % 2) * 90, 150 + (i % 3) * 30, i + 3, .55);
  const scroll = t * 620;
  windmill(ctx, 1150 - ((scroll * .25) % 1700), GROUND - 60, 1.15, t * 1.4, '#7486a3');
  houses(ctx, scroll * .5, GROUND - 70, 1.05, '#6a7c99', '#a4b4cd', 2);
  fietspad(ctx, scroll, GROUND);
  rain(ctx, t, { n: 150, angle: .5, speed: 2300, len: 70, width: 4, col: 'rgba(235,244,255,.6)', seed: 3 });
  // bike + rider
  const bx = 470, by = GROUND + 70, bs = .95, bob = Math.sin(t * 9) * 3;
  const crank = t * 7.5;
  const kp = bike(ctx, bx, by + bob * 0, bs, t * 7.5 * 2.2, crank);
  const gs = 640, ox = bx + kp.seat[0], oy = by + kp.seat[1] + .39 * gs + bob;
  const tb = (p) => [(bx + p[0] - ox) / gs, (by + p[1] - oy) / gs];
  const p1 = tb(kp.p1), p2 = tb(kp.p2), hb = tb(kp.bar);
  const hit = (lt % .55) / .55; // rhythmic face slaps
  drawGuy(ctx, { x: ox, y: oy, s: gs, shadow: false, shoes: 'side', legs: { L: [p2[0], p2[1] - .01, -1], R: [p1[0], p1[1] - .01, -1] },
    arms: { L: [hb[0] - .02, hb[1], -1], R: [hb[0] + .02, hb[1] + .01, 1] }, headTilt: -.06 + Math.sin(t * 9) * .015,
    face: { eyes: 'squint', mouth: hit < .25 ? 'o' : 'wavy', turn: .7, mouthS: 1.2 }, wet: 1.2 });
  // rain slapping the face
  const fx = ox + .2 * gs, fy = oy - .85 * gs;
  for (let k = 0; k < 3; k++) { const ph = ((lt + k * .18) % .55) / .55; splash(ctx, fx + 10 + k * 14, fy - 40 + k * 40, 70, ph * 1.6); }
  for (let k = 0; k < 5; k++) { const ph = ((lt * 1.6 + k * .21) % 1); drop(ctx, lerp(W + 80, fx + 30, ph), lerp(fy - 260 + k * 70, fy - 40 + k * 22, ph), 16, -.9); }
  // big foreground streaks
  rain(ctx, t + 3, { n: 30, angle: .5, speed: 3200, len: 220, width: 9, col: 'rgba(240,248,255,.5)', seed: 8 });
  groundSplashes(ctx, t, 0, W, GROUND + 20, 12, 5, 34);
  ctx.restore();
} });

// ===== 1. "Bijna." knowing finger =====
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[2] - B[1], 540, 800, 5, 2);
  sky(ctx, SKY_RAIN);
  rainCloud(ctx, 200, 300, 170, 4, .6); rainCloud(ctx, 880, 380, 150, 6, .5);
  houses(ctx, 300, 1450, 1.2, '#6a7c99', '#a4b4cd', 5);
  fietspad(ctx, 0, 1450);
  rain(ctx, t, { n: 60, angle: .2, speed: 1900, len: 60, width: 4, col: 'rgba(235,244,255,.55)', seed: 12 });
  const up = backOut(clamp(lt / .3));
  drawGuy(ctx, { x: 540, y: 1700, s: 1050, arms: { L: [-.125, -.375], R: [lerp(.13, .21, up), lerp(-.4, -.93, up)] }, headTilt: .05,
    face: { eyes: 'half', mouth: 'flat', browOne: 1, look: [.2, 0] }, wet: 1.4 });
  ctx.restore();
} });

// ===== 2. Calendar full of clouds, striking days off =====
const CAL_ORDER = (() => { const R = rng(31); const a = [...Array(365).keys()]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const rank = []; a.forEach((v, i) => rank[v] = i); return rank; })();
function miniCloud(ctx, x, y, r) {
  ctx.beginPath(); ctx.arc(x - r * .45, y + r * .1, r * .42, 0, TAU); ctx.arc(x + r * .05, y - r * .15, r * .55, 0, TAU); ctx.arc(x + r * .5, y + r * .12, r * .38, 0, TAU);
  ctx.fillStyle = '#9fb1c9'; ctx.fill();
  line(ctx, x - r * .25, y + r * .62, x - r * .35, y + r * .9, r * .16, '#3d8fd6'); line(ctx, x + r * .25, y + r * .62, x + r * .15, y + r * .9, r * .16, '#3d8fd6');
}
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[3] - B[2], 420, 760, 5, 3);
  ctx.fillStyle = '#cfd9e6'; ctx.fillRect(-W, -H, W * 3, H * 3);
  // wallpaper stripes
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let x = -40; x < W + 80; x += 90) ctx.fillRect(x, -100, 40, H + 200);
  ctx.fillStyle = '#a88a6a'; ctx.fillRect(-200, 1230, W + 400, 800); line(ctx, -200, 1230, W + 200, 1230, 6);
  const cx = 80, cy = 330, cw = 640, cols = 19, cell = cw / cols, rows = 20;
  // board
  rrect(ctx, cx - 18, cy - 20, cw + 36, 150 + rows * cell + 40, 22); fillStroke(ctx, '#ffffff', 8);
  rrect(ctx, cx - 18, cy - 20, cw + 36, 130, [22, 22, 0, 0]); fillStroke(ctx, '#d8443a', 8);
  for (const rx of [cx + 90, cx + cw - 90]) { rrect(ctx, rx - 12, cy - 50, 24, 60, 12); fillStroke(ctx, '#ccd3de', 6); }
  const k = ease(clamp((t - wd(7)) / (wd(14) + .2 - wd(7))));
  const n = Math.round(k * 192);
  const pulse = 1 + .12 * Math.sin(clamp((t - wd(14)) / .35) * Math.PI);
  ctx.save(); ctx.translate(cx + cw / 2, cy + 45); ctx.scale(pulse, pulse); text(ctx, `${n} dagen`, 0, 0, 74, '#fff', INK, 10); ctx.restore();
  const gy = cy + 130;
  for (let i = 0; i < 365; i++) {
    const r = Math.floor(i / cols), c = i % cols; const x = cx + c * cell + cell / 2, y = gy + r * cell + cell / 2;
    ctx.strokeStyle = 'rgba(34,28,34,.18)'; ctx.lineWidth = 1.5; ctx.strokeRect(x - cell / 2, y - cell / 2, cell, cell);
    const rank = CAL_ORDER[i];
    if (rank < n) {
      const age = clamp((k * 192 - rank) / 8); const sc = backOut(age);
      ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); miniCloud(ctx, 0, -2, cell * .36); ctx.restore();
      if (age > .6) line(ctx, x - cell * .38, y + cell * .38, x + cell * .38, y - cell * .38, 3.5, '#d8443a');
    }
  }
  // the guy with a marker, striking days off
  const mk = (t > wd(7) && t < wd(14) + .3) ? 1 : 0;
  const scr = Math.sin(t * 26) * .025 * mk;
  drawGuy(ctx, { x: 880, y: 1300, s: 560, flip: -1, arms: { L: [-.125, -.375], R: [.33 + scr, -.78 + Math.cos(t * 26) * .02 * mk, -1] },
    prop: (c, side, p) => { if (side === 'R') { c.save(); c.translate(p[0], p[1]); c.rotate(-.6); rrect(c, -.015, -.12, .03, .11, .008); fillStroke(c, '#d8443a', .008); rrect(c, -.015, -.14, .03, .025, .005); fillStroke(c, '#222', .006); c.restore(); } },
    face: { eyes: t > wd(14) ? 'wide' : 'normal', mouth: t > wd(14) ? 'o' : 'flat', look: [.9, -.4], turn: .5, browAng: -.2 } });
  ctx.restore();
} });

// ===== 3. The Netherlands fills up like a bathtub =====
function tap(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -200, -40, 200, 70, 30); fillStroke(ctx, '#c9d2de', 7);
  ctx.beginPath(); ctx.moveTo(-20, -40); ctx.quadraticCurveTo(80, -40, 80, 40); ctx.lineTo(80, 70); ctx.lineTo(20, 70); ctx.lineTo(20, 40); ctx.quadraticCurveTo(20, 30, -20, 30); ctx.closePath(); fillStroke(ctx, '#c9d2de', 7);
  rrect(ctx, -130, -100, 30, 60, 8); fillStroke(ctx, '#9aa6b8', 6); rrect(ctx, -175, -115, 120, 30, 14); fillStroke(ctx, '#d8443a', 6);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; rrect(ctx, -180, -28, 150, 12, 6); ctx.fill();
  ctx.restore();
}
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const dur = B[4] - B[3];
  ctx.save(); cam(ctx, lt, 1.0, 1.1, dur, 560, 760, 5, 4);
  sky(ctx, ['#5c6f8c', '#9fb0c6']);
  rainCloud(ctx, 760, 260, 190, 7, .65);
  const mx = 550, my = 800, ms = 800;
  // map shadow + land
  ctx.save(); ctx.translate(14, 18); nlPath(ctx, mx, my, ms); ctx.fillStyle = 'rgba(20,25,45,.35)'; ctx.fill(); ctx.restore();
  nlPath(ctx, mx, my, ms); ctx.fillStyle = '#7cc46a'; ctx.fill();
  const lvl = lerp(my + .55 * ms, my - .6 * ms, ease(clamp((lt - .25) / (dur - .1))));
  ctx.save(); nlPath(ctx, mx, my, ms); ctx.clip();
  ctx.fillStyle = 'rgba(40,90,40,.15)'; for (let i = 0; i < 9; i++) { ellipse(ctx, mx - 250 + (i * 137) % 520, my - 300 + (i * 211) % 640, 50, 22); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-100, H); for (let x = -100; x <= W + 100; x += 20) ctx.lineTo(x, lvl + Math.sin(x * .02 + t * 5) * 10); ctx.lineTo(W + 100, H); ctx.closePath();
  ctx.fillStyle = '#3d9be0'; ctx.fill();
  ctx.beginPath(); for (let x = -100; x <= W + 100; x += 20) { const y = lvl + Math.sin(x * .02 + t * 5) * 10; x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.lineWidth = 10; ctx.strokeStyle = '#a9dcff'; ctx.stroke();
  for (let i = 0; i < 10; i++) { const R = rng(i + 50); const bxp = mx - 300 + R() * 600, ph = (t * .8 + R()) % 1; const by = lerp(my + .55 * ms, lvl, ph); if (by > lvl + 10) { circle(ctx, bxp, by, 6 + R() * 6); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke(); } }
  ctx.restore();
  nlPath(ctx, mx, my, ms); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // tiny guy bobbing on a ring on the rising water
  const gx = 640 + Math.sin(t * 1.3) * 30, gy = lvl + Math.sin(t * 4) * 5;
  if (lvl < my + .45 * ms) {
    swimRing(ctx, gx, gy, 60, true);
    drawGuy(ctx, { x: gx, y: gy + .36 * 170, s: 170, shadow: false, arms: GP.cheer, face: { eyes: 'happy', mouth: 'open' } });
    swimRing(ctx, gx, gy, 60, false);
  }
  // tap pouring in
  tap(ctx, 320, 270, 1);
  const sw = 34 + Math.sin(t * 20) * 3;
  ctx.fillStyle = '#5fb2ea'; rrect(ctx, 320 + 20, 340, sw, Math.max(0, lvl - 340), 16); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  splash(ctx, 357, lvl, 80, (t * 3) % 1); splash(ctx, 357, lvl, 70, (t * 3 + .5) % 1);
  rain(ctx, t, { n: 70, angle: .12, speed: 2000, len: 55, width: 4, col: 'rgba(225,240,255,.6)', seed: 21 });
  ctx.restore();
} });

// ===== 4. 85 cm under water, floating on a ring =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const dur = B[5] - B[4];
  ctx.save(); cam(ctx, lt, 1.04, 1.12, dur, 600, 900, 6, 5);
  sky(ctx, SKY_RAIN);
  rainCloud(ctx, 260, 260, 160, 9, .6); rainCloud(ctx, 900, 330, 140, 2, .5);
  const ground = 1620, cm = 9.2; // px per cm
  houses(ctx, 900, ground, 1.25, '#6a7c99', '#a4b4cd', 7);
  // street sign + bike sticking out
  line(ctx, 160, ground, 160, ground - 560, 14); rrect(ctx, 80, ground - 640, 160, 110, 12); fillStroke(ctx, '#2f63c9', 7); text(ctx, 'P', 160, ground - 585, 80, '#fff');
  const lv = kf(t, [[B[4], 45], [wd(31) - .1, 85, easeOut], [B[5], 85]]);
  const sy = ground - lv * cm;
  const rx = 900;
  ruler(ctx, rx, ground - 100 * cm, ground, 100, lv);
  // guy on ring
  const gx = 470 + Math.sin(t * 1.1) * 40, gy = sy + Math.sin(t * 3.2) * 7, gs = 600, rr = 170;
  swimRing(ctx, gx, gy, rr, true);
  // like button floats in, he taps it
  const tIn = wd(32) - .2, tTap = wd(34) - .05;
  const bxT = gx + 215, byT = gy - 300;
  const bIn = easeOut(clamp((t - tIn) / .8));
  const lbx = lerp(W + 200, bxT, bIn), lby = byT + Math.sin(t * 3.2 + 1) * 6;
  const reach = clamp((t - (tTap - .35)) / .3) * (1 - clamp((t - tTap - .45) / .3));
  const armR = reach > 0 ? [lerp(.2, (lbx - gx) / gs - .03, reach), lerp(-.97, (lby - (gy + .36 * gs)) / gs, reach), -1] : [.2, -.97, -1];
  drawGuy(ctx, { x: gx, y: gy + .36 * gs, s: gs, shadow: false, headTilt: Math.sin(t * 1.6) * .06,
    arms: { L: [-.2, -.97, -1], R: armR }, face: t > tIn + .3 ? { eyes: t > tTap ? 'happy' : 'normal', mouth: t > tTap ? 'grin' : 'smile', look: [1, .2], turn: .4 } : { eyes: 'half', mouth: 'smile', look: [0, -.3] } });
  swimRing(ctx, gx, gy, rr, false);
  // water in front (see-through)
  ctx.save(); ctx.globalAlpha = .82;
  ctx.beginPath(); ctx.moveTo(-200, H + 300); for (let x = -200; x <= W + 200; x += 20) ctx.lineTo(x, sy + Math.sin(x * .015 + t * 3) * 9); ctx.lineTo(W + 200, H + 300); ctx.closePath();
  const g = ctx.createLinearGradient(0, sy, 0, H); g.addColorStop(0, '#3d9be0'); g.addColorStop(1, '#1d5f9e'); ctx.fillStyle = g; ctx.fill();
  ctx.restore();
  ctx.beginPath(); for (let x = -200; x <= W + 200; x += 20) { const y = sy + Math.sin(x * .015 + t * 3) * 9; x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.lineWidth = 9; ctx.strokeStyle = '#bfe6ff'; ctx.stroke();
  // ripples around ring
  for (let k = 0; k < 2; k++) { const ph = (t * .7 + k * .5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ellipse(ctx, gx, gy + 20, rr * (1.1 + ph * .8), rr * .25 * (1.1 + ph * .8)); ctx.lineWidth = 5; ctx.strokeStyle = '#d8efff'; ctx.stroke(); ctx.restore(); }
  if (t > tIn) likeButton(ctx, lbx, lby, 105, t > tTap ? 1 : 0, t - tTap);
  // 85 cm callout
  const lk = clamp((t - wd(31) + .05) / .3);
  if (lk > 0) { line(ctx, rx - 50, sy, rx - 110, sy - 70, 6); label(ctx, '85 cm', rx - 110, sy - 95, 60, lk, '#fff', '#d8443a'); }
  rain(ctx, t, { n: 80, angle: .12, speed: 2000, len: 60, width: 4, col: 'rgba(225,240,255,.6)', seed: 22 });
  for (let i = 0; i < 10; i++) { const R = rng(i + 70); const x = R() * W, ph = (t * 2.2 + R()) % 1; splash(ctx, x, sy + 10, 26, ph); }
  ctx.restore();
} });

// ===== 5. Grandpa then vs him now: not more often, but harder =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 900, 4, 6);
  const hard = clamp((t - wd(43)) / .35), smash = clamp((t - wd(45)) / .25);
  // left: then (sepia), right: now
  ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, 540 + 200, H + 400); ctx.clip();
  sky(ctx, ['#a89a84', '#d8ccb4']); houses(ctx, 80, 1240, 1, '#8a7c68', '#c3b598', 11);
  ctx.fillStyle = '#9b8e78'; ctx.fillRect(-200, 1240, 760, 900);
  rain(ctx, t, { n: 38, angle: .08, speed: 1700, len: 50, width: 4, col: 'rgba(250,245,235,.7)', seed: 31, area: [-100, -100, 600, 1300] });
  drawGuy(ctx, { x: 270, y: 1240, s: 560, hair: 'grey', glasses: true, mustache: true, cardigan: true, noZip: true, cols: { jacket: '#b98d5a', jacketDk: '#8d6a43' },
    arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'happy', mouth: smash > 0 ? 'o' : 'smile', turn: smash > 0 ? .6 : 0 } });
  label(ctx, 'toen', 270, 300, 60, clamp(lt / .3), '#fff', '#8a6a4a');
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, -200, 740, H + 400); ctx.clip();
  sky(ctx, SKY_RAIN); houses(ctx, 600, 1240, 1, '#6a7c99', '#a4b4cd', 12);
  ctx.fillStyle = '#8a8f99'; ctx.fillRect(500, 1240, 800, 900);
  rain(ctx, t, { n: 38, angle: .08, speed: lerp(1700, 2600, hard), len: lerp(50, 80, hard), width: lerp(4, 7, hard), col: 'rgba(235,244,255,.7)', seed: 31, area: [480, -100, 1180, 1300] });
  const sq = 1 - .22 * Math.sin(smash * Math.PI) * (smash < 1 ? 1 : 0) - (smash >= 1 ? .12 : 0);
  drawGuy(ctx, { x: 810, y: 1240, s: 560, squash: sq, arms: smash > 0 ? { L: [-.2, -.95, 1], R: [.2, -.95, 1] } : GP.idle,
    face: { eyes: hard > 0 ? 'squint' : 'normal', mouth: hard > 0 ? 'wavy' : 'flat', look: [0, -.5] }, wet: hard > 0 ? 1.4 : .8 });
  // fat drops when it rains harder
  if (hard > 0) for (let i = 0; i < 7; i++) { const R = rng(i + 90); const x = 580 + R() * 420, ph = ((t - wd(43)) * 1.5 + R()) % 1; drop(ctx, x, lerp(-80, 1250, ph), lerp(10, 34, hard) * (.8 + R() * .4)); }
  if (smash > 0 && smash < 1) { drop(ctx, 810, lerp(-150, 1240 - .95 * 560, easeIn(clamp(smash * 1.4))), 80); }
  if (smash >= 1) { const k = clamp((t - wd(45) - .25) / .5); splash(ctx, 810, 1240 - 1.0 * 560, 260, k); groundSplashes(ctx, t, 600, 1020, 1250, 8, 3, 40); }
  label(ctx, 'nu', 810, 300, 60, clamp((lt - .15) / .3), '#fff', '#2f63c9');
  ctx.restore();
  line(ctx, 540, -200, 540, H + 200, 14, INK); line(ctx, 540, -200, 540, H + 200, 6, '#fff');
  ctx.restore();
} });

// ===== 6. Umbrella flips and flies off, then the sun comes =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[7] - B[6], 540, 900, 5, 7);
  const tf = B[6] + .35, tfly = wd(47) + .05, tsun = wd(51) - .1, tyes = wd(52);
  const sunK = ease(clamp((t - tsun) / .9));
  sky(ctx, SKY_RAIN, sunK, SKY_SUN);
  if (sunK > 0) { ctx.save(); ctx.globalAlpha = sunK * .35; ctx.translate(540, 420); ctx.rotate(t * .2); for (let i = 0; i < 10; i++) { ctx.rotate(TAU / 10); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1500); ctx.lineTo(90, -1500); ctx.closePath(); ctx.fillStyle = '#fff6c4'; ctx.fill(); } ctx.restore(); }
  if (sunK > 0) { ctx.save(); ctx.translate(540, 420); ctx.scale(backOut(sunK), backOut(sunK)); sunDisc(ctx, 0, 0, 130, t, true); ctx.restore(); }
  const part = sunK * 520;
  rainCloud(ctx, 300 - part, 380, 230, 13, .6 * (1 - sunK));
  rainCloud(ctx, 800 + part, 430, 210, 14, .6 * (1 - sunK));
  houses(ctx, 1300, 1240, 1.1, mixCol('#6a7c99', '#e0a46a', sunK), mixCol('#a4b4cd', '#fff1c8', sunK), 9);
  ctx.fillStyle = mixCol('#8a8f99', '#a9b0bc', sunK); ctx.fillRect(-200, 1240, W + 400, 900); line(ctx, -200, 1240, W + 200, 1240, 6);
  if (sunK < 1) { ctx.save(); ctx.globalAlpha = 1 - sunK; rain(ctx, t, { n: 70, angle: lerp(.1, .55, clamp((t - tf) / .2)), speed: 2100, len: 60, width: 4, col: 'rgba(235,244,255,.65)', seed: 41 }); ctx.restore(); }
  // gust lines
  const gust = clamp((t - tf + .1) / .9);
  if (gust > 0 && gust < 1) for (let i = 0; i < 4; i++) { const x = lerp(-300, 1400, clamp(gust * 1.3 - i * .1)); ctx.save(); ctx.globalAlpha = .8; ctx.beginPath(); ctx.moveTo(x - 220, 520 + i * 90); ctx.quadraticCurveTo(x - 80, 490 + i * 90, x, 530 + i * 90); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  const inv = easeOut(clamp((t - tf) / .18));
  const flying = t > tfly;
  const hope = t > tsun - .5, happy = t > tyes;
  const gs = 600;
  const armsUmb = { L: [-.125, -.375], R: [.16, -.72, 1] };
  const arms = happy ? GP.cheer : hope ? { L: [-.03, -.56, 1], R: [.03, -.56, 1] } : flying ? { L: [-.125, -.375], R: [.22, -.95, 1] } : armsUmb;
  drawGuy(ctx, { x: 540, y: 1240, s: gs, arms, headTilt: hope ? -.08 : 0,
    prop: (c, side, p) => { if (side === 'R' && !flying) umbrella(c, p[0], p[1], .9 / gs, inv, -.12 + Math.sin(t * 30) * .03 * inv, '#e24b4b'); },
    face: happy ? { eyes: 'happy', mouth: 'open', blush: true } : hope ? { eyes: 'wide', mouth: 'smile', look: [0, -1], browUp: 1 } : flying ? { eyes: 'wide', mouth: 'o', look: [.8, -.8], browUp: 1.2 } : inv > .5 ? { eyes: 'wide', mouth: 'o', look: [.3, -.9], browUp: 1 } : { eyes: 'normal', mouth: 'flat', look: [.2, -.2] }, wet: sunK > .6 ? 0 : 1 });
  if (flying) { const k = (t - tfly); umbrella(ctx, 680 + k * 900 + k * k * 300, 640 - k * 1100, .9, 1, k * 7, '#e24b4b'); }
  if (happy) for (let i = 0; i < 5; i++) sparkle(ctx, 540 + Math.cos(i * 1.3) * 300, 560 + Math.sin(i * 2.1) * 180, 28, clamp(Math.sin((t - tyes) * 4 + i) * 1.2));
  ctx.restore();
} });

// ===== 7. "Meestal... binnen 3 dagen": waiting on a bench, days fly by, then the rain is back (loops to shot 0) =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.1, B[8] - B[7], 540, 950, 4, 8);
  const c0 = wd(55) + .55, c1 = VO_DUR - .1; // 3 day cycles
  const cyc = clamp((t - c0) / (c1 - c0)) * 3; const day = Math.min(3, Math.floor(cyc) + 1);
  const ph = cyc % 1;
  const nightK = cyc > 0 && cyc < 3 ? clamp(Math.sin(ph * TAU - Math.PI / 2) * .5 + .5) : 0;
  const rainBack = clamp((t - VO_DUR) / .6);
  const base = mixCol('#5fb3f0', '#1b2347', nightK), base2 = mixCol('#bfe6ff', '#3a4a7a', nightK);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mixCol(base, '#7f93ad', rainBack)); g.addColorStop(1, base2);
  ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (nightK > .4) { ctx.save(); ctx.globalAlpha = (nightK - .4) / .6; for (let i = 0; i < 30; i++) { const R = rng(i + 3); sparkle(ctx, R() * W, 250 + R() * 700, 6 + R() * 8, 1); } ctx.restore(); }
  // sun & moon arcs
  const arcPos = (p) => [lerp(-80, W + 80, p), 700 - Math.sin(p * Math.PI) * 420];
  if (cyc > 0 && cyc < 3) { const sp = clamp(ph / .55); const [sx, sy] = arcPos(sp); if (ph < .55) sunDisc(ctx, sx, sy, 80, t, false); const mp = clamp((ph - .5) / .5); const [mx2, my2] = arcPos(mp); if (ph > .5) moon(ctx, mx2, my2, 60); }
  else if (cyc <= 0) sunDisc(ctx, 830, 520, 80, t, true);
  houses(ctx, 2000, 1260, 1.0, mixCol('#e0a46a', '#2c3560', nightK), mixCol('#fff1c8', '#ffd86a', nightK), 15);
  ctx.fillStyle = mixCol('#7cc46a', '#2f4a3a', nightK); ctx.fillRect(-200, 1260, W + 400, 900); line(ctx, -200, 1260, W + 200, 1260, 6);
  // "binnen 3 dagen" sign + day counter
  const sk = clamp((t - wd(56) + .05) / .35);
  label(ctx, 'binnen 3 dagen', 540, 300, 78, sk, '#fff', '#d8443a');
  if (cyc > 0) label(ctx, `dag ${day}`, 540, 430, 50, clamp((t - c0) / .25), INK, '#ffe066');
  // bench + waiting guy
  const bx = 540, by = 1330, bs = 1.05;
  ellipse(ctx, bx, by + 5, 330, 30); ctx.fillStyle = 'rgba(20,20,40,.25)'; ctx.fill();
  bench(ctx, bx, by, bs);
  const gs = 560, seatY = by - 175 * bs + 4, oy = seatY + .39 * gs;
  const fy = (by - oy) / gs;
  const web = clamp((t - wd(55)) / (VO_DUR - wd(55)));
  const blink = (t % 1.7) < .12 ? 1 : 0;
  const tBell = c0 + (c1 - c0) * .45, bellX = bx + 215, bellY = 890 + Math.sin(t * 2.5) * 6;
  const rb = clamp((t - (tBell - .3)) / .25) * (1 - clamp((t - tBell - .35) / .3));
  const armRb = [lerp(.16, (bellX - bx) / gs - .05, rb), lerp(-.4, (bellY - oy) / gs + .04, rb)];
  drawGuy(ctx, { x: bx, y: oy, s: gs, shadow: false, legs: { L: [-.1, fy, 1], R: [.1, fy, -1] }, arms: { L: [-.16, -.4], R: armRb }, headTilt: .12 + Math.sin(t * .8) * .02 - rainBack * .14,
    face: rainBack > 0 ? { eyes: 'half', mouth: 'flat', look: [0, -1] } : { eyes: 'half', mouth: 'flat', blink, look: [-.2, .2] }, wet: rainBack * 1.2 });
  cobweb(ctx, bx - 150, oy - .99 * gs, 170, web, 0, Math.PI / 2);
  cobweb(ctx, bx + 300 * bs, by - 330 * bs, 150, web * 1.1, Math.PI / 2, Math.PI / 2);
  cobweb(ctx, bx - 300 * bs, by - 330 * bs, 140, web * .9, 0, Math.PI / 2);
  if (t > tBell - 1.2) { ctx.save(); const bi = backOut(clamp((t - tBell + 1.2) / .35)); ctx.translate(bellX, bellY); ctx.scale(bi, bi); bellIcon(ctx, 0, 0, 78, t > tBell ? 1 : 0, t - tBell); ctx.restore(); }
  spider(ctx, bx - 215, oy - 1.05 * gs, lerp(oy - 1.05 * gs, oy - .82 * gs, web), 1);
  // the rain is back -> loops to the opening shot
  if (rainBack > 0) {
    rainCloud(ctx, lerp(-400, 330, easeOut(rainBack)), 330, 240, 17, .6); rainCloud(ctx, lerp(1500, 820, easeOut(rainBack)), 300, 220, 18, .6);
    ctx.save(); ctx.globalAlpha = rainBack; rain(ctx, t, { n: 70, angle: .5, speed: 2300, len: 70, width: 4, col: 'rgba(235,244,255,.6)', seed: 3 }); ctx.restore();
  }
  ctx.restore();
} });
