// ---------- shot list: "Waarom eten wij hagelslag op brood?" (Tim + Engelse collega) ----------
const SHOTS = [];
window.LOOP = true; // the last image (falling grains) runs into the first
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(14) - .1, wd(20) - .1, wd(26) - .1, wd(34) - .1, wd(41) - .1, wd(53) - .1, wd(67) - .1, wd(80) - .1, wd(87) - .1, wd(96) - .1, wd(110) - .1, VO_DUR + .2];
// falling grains for the loop seam: dropFall(t0) makes sprinkles rain in from above during the first ~.5 s
const dropFall = (lt, dur = .5) => (i, r) => { const d = clamp((lt - r * .3) / dur); return d <= 0 ? null : [0, -(1 - easeIn(d)) * 500]; };

// ===== 0. Hook (split): a cake abroad vs Tim's sandwich, same sprinkles. TAART OF ONTBIJT? on frame 1 =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  // top: a bakery abroad
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 960); ctx.clip();
  ctx.fillStyle = '#ffe8f0'; ctx.fillRect(0, 0, W, 960); ctx.fillStyle = 'rgba(255,170,200,.25)'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 40, 960);
  rrect(ctx, 40, 760, 1000, 60, 8); fillStroke(ctx, '#c98b4a', 7);
  cake(ctx, 470, 760, 1.0, t);
  rrect(ctx, 760, 520, 220, 110, 14); fillStroke(ctx, '#fff', 7); text(ctx, 'CAKE', 870, 578, 60, '#d8443a', INK, 0);
  ctx.restore();
  // bottom: Tim's breakfast
  ctx.save(); ctx.beginPath(); ctx.rect(0, 960, W, 960); ctx.clip();
  ctx.fillStyle = '#f4e8cc'; ctx.fillRect(0, 960, W, 960); ctx.fillStyle = '#c9a878'; ctx.fillRect(0, 1640, W, 400); line(ctx, 0, 1640, W, 1640, 6);
  plate(ctx, 420, 1640, 1.3); breadSlice(ctx, 420, 1560, 1.15, 'rainbow', 1, 9);
  ctx.restore();
  // sprinkles raining onto both (matches the falling grains at the end)
  if (lt < .7) { sprinkles(ctx, 260, 400, 460, 300, 70, 21, RAINBOW, 'rod', 1.6, dropFall(lt)); sprinkles(ctx, 260, 1380, 320, 260, 70, 22, RAINBOW, 'rod', 1.6, dropFall(lt)); }
  // the English colleague looks up, then down
  const look = Math.sin(lt * 5) > 0 ? -1 : 1;
  drawGuy(ctx, Object.assign({ x: 880, y: 1900, s: 620, shadow: false, headTilt: look * .08, face: { eyes: 'wide', mouth: 'wavy', look: [-.4, look], browUp: 1 } }, BRIT));
  line(ctx, 0, 960, W, 960, 14, '#fff');
  label(ctx, 'TAART OF ONTBIJT?', 540, 150, 74, 1, '#fff', '#d8443a');
  grade5(ctx, 'morning');
} });

// ===== 1. Monday morning: Tim shakes a thick layer of hagelslag on his bread =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -230); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 1000, 3, 2);
  kitchenTable(ctx, t);
  const shake_ = Math.sin(t * 22) * .03;
  drawGuy(ctx, { x: 380, y: 1600, s: 620, shadow: false, arms: { L: [-.125, -.375], R: [.33, -.84 + shake_, 1] }, face: { eyes: 'happy', mouth: 'smile', look: [1, .6], turn: .4 } });
  const amt = clamp((t - B[1]) / (B[2] - B[1] - .3));
  deskFront(ctx, 1280);
  plate(ctx, 640, 1280, 1.0); breadSlice(ctx, 640, 1215, .85, 'choc', amt, 5);
  const bx = 380 + .33 * 620 + 70, by = 1600 - .84 * 620 - 40;
  sprinkleBox(ctx, bx, by, .6, 'HAGELSLAG', '#6a3a22', 2.5 + shake_ * 4);
  sprinkles(ctx, bx + 30, by + 80, 70, 1160 - by - 80, 70, Math.floor(t * 20), CHOC, 'rod', 1.4);
  label(ctx, 'maandagochtend', 540, 550, 62, clamp((t - wd(14)) / .25), '#fff', '#e8a83a');
  ctx.restore(); grade5(ctx, 'morning');
} });

// ===== 2. Office lunch: the lunchbox clicks open: bread with hagelslag again =====
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -230); cam(ctx, lt, 1.0, 1.06, B[3] - B[2], 540, 1000, 3, 3);
  office(ctx, t);
  const open = easeOut(clamp((t - wd(21) + .1) / .3));
  const nod = t > wd(24) ? Math.sin((t - wd(24)) * 10) * .08 : 0;
  drawGuy(ctx, { x: 420, y: 1600, s: 620, shadow: false, headTilt: nod, arms: { L: [-.2, -.42, -1], R: [.2, -.42, 1] }, face: { eyes: t > wd(24) ? 'happy' : 'normal', mouth: 'smile', look: [0, 1] } });
  deskFront(ctx, 1260);
  lunchbox(ctx, 440, 1240, .9, open, t);
  ctx.restore(); grade5(ctx, 'office');
} });

// ===== 3. The English colleague drops his sandwich: in his head Tim lunches on a whole cream cake =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -200); cam(ctx, lt, 1.0, 1.05, B[4] - B[3], 540, 1000, 3, 4);
  office(ctx, t);
  drawGuy(ctx, { x: 260, y: 1600, s: 560, shadow: false, face: { eyes: 'happy', mouth: 'smile', turn: .4 } });
  deskFront(ctx, 1280);
  lunchbox(ctx, 270, 1260, .7, 1, t);
  const drop = clamp((t - wd(29)) / .6);
  drawGuy(ctx, Object.assign({ x: 800, y: 1650, s: 600, arms: { L: [-.125, -.375], R: drop > 0 ? [.2, -.55, 1] : [.2, -.62, 1] }, face: { eyes: 'wide', mouth: 'o', look: [-1, .2], turn: -.4, browUp: 1 } }, BRIT));
  sandwich(ctx, 800 + .2 * 600 + drop * 40, 1650 - .62 * 600 + drop * drop * 520, .9, drop * 3);
  thoughtCloud(ctx, 540, 700, 640, 420, clamp((t - wd(30)) / .3), (c) => {
    c.save(); c.translate(-40, 120); cake(c, 60, 40, .55, t); drawGuy(c, { x: -150, y: 150, s: 300, shadow: false, arms: { L: [-.125, -.375], R: [.3, -.6, 1] }, face: { eyes: 'happy', mouth: 'open' } }); c.restore();
  });
  ctx.restore(); grade5(ctx, 'office');
} });

// ===== 4. "Wacht. Waarom strooien wij snoep op brood?" — one grain between thumb and finger =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900, 2, 5);
  office(ctx, t);
  const atCam = t > wd(35) - .1;
  drawGuy(ctx, { x: 540, y: 2120, s: 1150, arms: { L: [-.125, -.375], R: [.3, -.85, 1] }, face: atCam ? { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } : { eyes: 'wide', mouth: 'flat', look: [1, -.4], browUp: 1 } });
  grain(ctx, 540 + .3 * 1150 - 10, 2120 - .85 * 1150 - 70, 1.1, -.4);
  questionMark(ctx, 260, 380, 1, clamp((t - wd(35)) / .3), t);
  ctx.restore(); grade5(ctx, 'office');
} });

// ===== 5. Sepia: kraamvisite, everyone eats beschuit met muisjes =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 1000, 3, 6);
  ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
  cradle(ctx, 820, 1500, 1.0);
  const guests = [[180, '#7a4a2a', 'grey'], [420, '#3a5a8a', null]];
  guests.forEach(([x, col, hair], i) => drawGuy(ctx, { x, y: 1520, s: 520, hair: hair || undefined, mustache: !!hair, noZip: true, cols: { jacket: col, hair: '#7a5230', hairDk: '#5a3a20' }, arms: { L: [-.125, -.375], R: [.2, -.7 + Math.sin(t * 6 + i) * .03, 1] },
    prop: (c, k, p) => { if (k === 'R') beschuit(c, p[0], p[1] - .03, 1 / 520 * .55, i ? MUIS_B : MUIS, i + 2); }, face: { eyes: 'happy', mouth: Math.sin(t * 8 + i) > 0 ? 'o' : 'smile' } }));
  rrect(ctx, 300, 1120, 260, 20, 6); fillStroke(ctx, '#8a5a3a', 6);
  beschuit(ctx, 430, 1100, .8, MUIS, 5); beschuit(ctx, 560, 1080, .6, MUIS_B, 6);
  label(ctx, 'muisjes op beschuit', 540, 330, 58, clamp((t - wd(50)) / .25), '#fff', '#c8608a');
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 6. 1919: the first hagelslag was anise: white grains, shaped like hail =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[7] - B[6], 540, 1000, 3, 7);
  ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
  machine(ctx, 380, 1500, 1.0, t, '#ffffff', true);
  ellipse(ctx, 830, 1480, 150, 30); fillStroke(ctx, '#f4f1ea', 5); sprinkles(ctx, 700, 1440, 260, 40, 60, 3, ['#ffffff', '#f4f1ea'], 'rod', 1.8);
  label(ctx, '1919', 540, 300, 110, clamp((t - wd(57)) / .3), '#fff', '#7a4a2a');
  label(ctx, 'anijs', 820, 520, 60, clamp((t - wd(60)) / .25), '#fff', '#8a4a2a');
  const hk = clamp((t - wd(66) + .1) / .3);
  if (hk > 0) { ctx.save(); ctx.translate(820, 700); ctx.scale(backOut(hk), backOut(hk)); rainCloud(ctx, 0, 0, 110, 4, .6); hailstones(ctx, t, 10, 4, [-90, 30, 90, 200], 500, 10); ctx.restore(); text(ctx, '= hagel', 820, 960, 54, '#fff', INK, 9); }
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 7. Amsterdam, the biggest cocoa port; 1936: the chocolate version =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[8] - B[7], 540, 1000, 3, 8);
  const choc = t > wd(75) - .15;
  if (!choc) {
    sky(ctx, ['#9fc4e0', '#e8f0f4']); houses(ctx, 300, 1150, 1.0, '#8a6a4a', '#d8c098', 6);
    sea(ctx, 1150, t, '#4a8ac0', '#2a5a88');
    ship(ctx, 700, 1300, .8, t, ['#c8202f', '#ffffff', '#2f63c9'], 0, -1);
    quay(ctx, 1380, '#7a6a5a');
    for (let i = 0; i < 5; i++) cacaoSack(ctx, 140 + i * 90, 1370 - (i % 2) * 20, .9, (i - 2) * .1);
    const sk = ((t * .8) % 1); cacaoSack(ctx, lerp(620, 420, sk), 1150 - Math.sin(sk * Math.PI) * 200, .9, sk * 2);
    label(ctx, 'Amsterdam', 540, 300, 76, clamp((t - wd(67)) / .25), '#fff', '#7a4a2a');
    label(ctx, 'grootste cacaohaven', 540, 440, 54, clamp((t - wd(70)) / .25), INK, '#ffe066');
  } else {
    ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
    machine(ctx, 380, 1500, 1.0, t, '#5a3220', true);
    ellipse(ctx, 830, 1480, 150, 30); fillStroke(ctx, '#f4f1ea', 5); sprinkles(ctx, 700, 1440, 260, 40, 60, 4, CHOC, 'rod', 1.8);
    label(ctx, '1936', 540, 300, 110, clamp((t - wd(76)) / .25), '#fff', '#6a3a22');
    label(ctx, 'chocolade', 820, 520, 60, clamp((t - wd(79)) / .25), '#fff', '#5a3220');
  }
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 8. Like crisps: first plain, then paprika =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[9] - B[8], 540, 900, 3, 9);
  ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-W, -H, W * 3, H * 3);
  chipsBag2(ctx, 320, 900, 1.3, 'NATUREL', '#ffd84a', clamp((t - wd(83) + .1) / .25));
  chipsBag2(ctx, 760, 900, 1.3, 'PAPRIKA', '#e24b4b', clamp((t - wd(85) + .05) / .25));
  sprinkleBox(ctx, 320, 1430, .75, 'ANIJS', '#e8e4da', 0, ['#ffffff', '#f4f1ea']);
  sprinkleBox(ctx, 760, 1430, .75, 'HAGELSLAG', '#6a3a22', 0);
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 9. Payoff (grey hail sky): Tim eats no cake, but chocolate-flavoured muisjes =====
SHOTS.push({ start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -230); cam(ctx, lt, 1.0, 1.05, B[10] - B[9], 540, 1000, 3, 10);
  kitchenTable(ctx, t);
  ctx.save(); ctx.beginPath(); ctx.rect(620, 330, 340, 380); ctx.clip(); hailSky(ctx, t, 0, 3, [620, 330, 960, 710]); hailstones(ctx, t, 30, 7, [620, 330, 960, 710], 900, 7); ctx.restore();
  rrect(ctx, 620, 330, 340, 380, 12); fillStroke(ctx, null, 9); line(ctx, 790, 330, 790, 710, 7); line(ctx, 620, 520, 960, 520, 7);
  drawGuy(ctx, { x: 400, y: 1600, s: 620, shadow: false, arms: { L: [-.125, -.375], R: [.3, -.62, 1] }, face: { eyes: 'happy', mouth: Math.sin(t * 9) > 0 ? 'o' : 'smile', turn: .3 } });
  deskFront(ctx, 1280); plate(ctx, 640, 1280, 1.0); breadSlice(ctx, 640, 1215, .85, 'choc', 1, 5);
  const ck = clamp((t - wd(90)) / .25);
  if (ck > 0) { ctx.save(); ctx.translate(250, 600); ctx.scale(backOut(ck) * .5, backOut(ck) * .5); cake(ctx, 0, 100, 1, t); ctx.restore(); line(ctx, 160, 500, 340, 660, 16, '#e24b4b'); line(ctx, 340, 500, 160, 660, 16, '#e24b4b'); }
  label(ctx, 'muisjes met chocoladesmaak', 540, 880, 46, clamp((t - wd(93)) / .25), '#fff', '#6a3a22');
  ctx.restore(); grade5(ctx, 'grey');
} });

// ===== 10. Flashback: 1919, the inventor stares at a hailstorm; the hail lands on Tim's bread as hagelslag =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.04, B[11] - B[10], 540, 1000, 3, 11);
  kitchenTable(ctx, t);
  // sepia window inset: the man in 1919 at his window
  ctx.save(); ctx.translate(540, 520); rrect(ctx, -380, -300, 760, 560, 16); fillStroke(ctx, '#e8d8b8', 10);
  ctx.beginPath(); ctx.rect(-370, -290, 740, 540); ctx.clip();
  hailSky(ctx, t, 0, 9, [-370, -290, 370, 250]); hailstones(ctx, t, 60, 9, [-370, -290, 370, 250], 1100, 11);
  drawGuy(ctx, { x: 0, y: 420, s: 480, shadow: false, hair: 'grey', mustache: true, noZip: true, cols: { jacket: '#4a4a52', jacketDk: '#3a3a42' }, face: { eyes: 'wide', mouth: 'o', look: [0, -1], browUp: 1 } });
  rrect(ctx, -370, 170, 740, 40, 6); fillStroke(ctx, '#8a6a4a', 6); line(ctx, 0, -290, 0, 170, 10, '#6a4a2a'); line(ctx, -370, -60, 370, -60, 10, '#6a4a2a');
  ctx.restore();
  ctx.save(); ctx.translate(540, 520); ctx.beginPath(); ctx.rect(-380, -300, 760, 560); ctx.clip(); ctx.translate(-540, -520); grade3(ctx, 'sepia', t); ctx.restore();
  label(ctx, '1919', 220, 250, 64, 1, '#fff', '#7a4a2a');
  // hailstones fly out of the window and land on the bread as hagelslag
  const amt = clamp((t - wd(105)) / (B[11] - wd(105)));
  plate(ctx, 540, 1140, 1.2); breadSlice(ctx, 540, 1065, 1.0, 'choc', amt, 8);
  if (t > wd(103)) for (let i = 0; i < 12; i++) { const R = rng(i + 40); const ph = ((t - wd(103)) * 1.3 + R()) % 1; const x = lerp(400 + R() * 280, 460 + R() * 160, ph), y = lerp(780, 1040, ph); if (ph < .6) { circle(ctx, x, y, 10); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(80,90,110,.6)'; ctx.stroke(); } else grain(ctx, x, y, .4, i, '#5a3220'); }
  ctx.restore(); grade5(ctx, 'grey');
} });

// ===== 11. Our breakfast is literally bad weather: Tim holds a mini umbrella over his bread; grains keep falling (loop) =====
SHOTS.push({ start: B[11], end: B[12], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -230); cam(ctx, lt, 1.0, 1.08, B[12] - B[11], 540, 1100, 3, 12);
  hailSky(ctx, t, 0, 3, [-W, -H, W * 2, H * 2]);
  drawGuy(ctx, { x: 360, y: 1650, s: 620, shadow: false, arms: { L: [-.125, -.375], R: [.33, -.75, 1] }, face: { eyes: 'half', mouth: 'flat', look: [1, -1], turn: .4 } });
  deskFront(ctx, 1330); plate(ctx, 640, 1330, 1.0); breadSlice(ctx, 640, 1265, .85, 'choc', 1, 5);
  umbrella(ctx, 360 + .33 * 620, 1650 - .75 * 620, .9, 0, .35, '#2f63c9');
  hailstones(ctx, t, 50, 12, [-100, -100, W + 100, 1330], 1300, 9);
  // brown grains raining down to hand over to the first shot
  sprinkles(ctx, 0, 0, W, 1700, 90, Math.floor(t * 8), RAINBOW, 'rod', 1.6, (i, r) => [0, ((t * 1400 + r * 1700) % 1700) - r * 1700]);
  ctx.restore(); grade5(ctx, 'grey');
} });
