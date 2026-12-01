// ---------- shot list: "Waarom komt Sinterklaas uit Spanje?" (Tim + Sanne; one voice, speaker-coloured captions) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(4) - .1, wd(12) - .1, wd(24) - .1, wd(31) - .1, wd(37) - .1, wd(41) - .1, wd(53) - .1, wd(61) - .1, wd(74) - .1, wd(87) - .1, VO_DUR + .2];
const UP = -260;
const SEAT = 1500 - 150 * .9;
function sitFront(x, s, extra) { const oy = SEAT + .39 * s; return Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (1500 - oy) / s, 1], R: [.1, (1500 - oy) / s, -1] } }, extra); }
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const sepiaWarm = (ctx, t) => grade3(ctx, 'sepia', t);

// ===== 0a. A steamboat on the horizon — UIT SPANJE? =====
SHOTS.push({ start: B[0], end: B[1], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.1, B[1], 540, 1000, 3, 1);
  sky(ctx, ['#5fb3f0', '#cdeeff']); drawCloud(ctx, 230, 330, 100, 3); drawCloud(ctx, 860, 420, 80, 5);
  sea(ctx, 1050, t); steamboat(ctx, 600 + lt * 40, 1110, .45, t, { dir: -1 });
  ctx.restore();
  label(ctx, 'UIT SPANJE?', 540, 300, 90, clamp(lt / .12), '#fff', '#d8443a');
} });

// ===== 0b. ...but he only went there for groceries: a silhouette with a mitre and a shopping basket at a Spanish market (sepia) =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1000, 3, 2);
  marketStreet(ctx, t); fruitStall(ctx, 760, 1200, 1.1, t);
  silhouetteWalk(ctx, lerp(150, 420, clamp(lt / (B[2] - B[1]))), 1300, .9, t, clamp((t - wd(9)) / .6));
  label(ctx, 'boodschappen', 540, 330, 64, clamp((t - wd(10)) / .25), '#fff', '#2f63c9');
  ctx.restore(); sepiaWarm(ctx, t);
} });

// ===== 1. Tim sets his shoe and sings; Sanne: "Hij was toch bisschop in Turkije?" =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[3] - B[2], 540, 1300, 3, 3);
  room2(ctx, t); radiator(ctx, 260, 1500, .9); sofa(ctx, 820, 1500, .7); shoe(ctx, 280, 1500, .8, { carrot: true });
  drawGuy(ctx, Object.assign(sitFront(820, 520, { arms: { L: [-.06, -.62, -1], R: [.06, -.62, 1] }, prop: (c, k, p) => { if (k === 'R') P.phone(c, p); }, face: t > wd(18) - .1 ? { eyes: 'normal', mouth: talk(t, 18, 23) ? 'open' : 'flat', turn: -.5, look: [-1, 0], browOne: -1 } : { eyes: 'half', mouth: 'flat', look: [0, 1] } }), SANNE));
  const sing = Math.sin(t * 9) > 0;
  drawGuy(ctx, { x: 480, y: 1500, s: 600, headTilt: Math.sin(t * 4) * .08, arms: { L: [-.2, -.7, 1], R: [.2, -.7, 1] }, face: { eyes: 'happy', mouth: sing ? 'open' : 'o' } });
  for (let i = 0; i < 4; i++) { const ph = ((t - B[2]) * .6 + i / 4) % 1; note(ctx, 480 + Math.sin(ph * 6 + i) * 80, lerp(1000, 650, ph), .8, Math.sin(t * 3 + i) * .2, ['#ffd84a', '#ff7a59', '#7cc8f5'][i % 3]); }
  label(ctx, 'bisschop in Turkije', 620, 640, 46, clamp((t - wd(21)) / .25), '#fff', '#7a4a2a');
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 2. Tim: "Dan is hij verhuisd. Voor het weer." (a little sun appears above his head) =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.08, 1.14, B[4] - B[3], 480, 1300, 3, 4);
  room2(ctx, t); radiator(ctx, 260, 1500, .9); shoe(ctx, 280, 1500, .8, { carrot: true });
  drawGuy(ctx, { x: 520, y: 1500, s: 620, arms: { L: [-.3, -.55, -1], R: [.2, -.95, 1] }, face: { eyes: 'happy', mouth: talk(t, 24, 30) ? 'open' : 'grin', browOne: 1 } });
  const sk = clamp((t - wd(28)) / .3); if (sk > 0) { ctx.save(); ctx.translate(640, 760); ctx.scale(backOut(sk), backOut(sk)); sunDisc(ctx, 0, 0, 70, t, true); ctx.restore(); }
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 3. Sanne: "Op zijn leeftijd? Met een paard?" — thought cloud: an old man pushing a horse into a moving van =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[5] - B[4], 600, 1300, 3, 5);
  room2(ctx, t); sofa(ctx, 700, 1500, .8);
  drawGuy(ctx, Object.assign(sitFront(700, 560, { arms: { L: [-.06, -.62, -1], R: [.125, -.375] }, prop: (c, k, p) => { if (k === 'L') P.phone(c, p); }, face: { eyes: 'half', mouth: talk(t, 31, 36) ? 'open' : 'flat', browOne: 1, turn: -.2 } }), SANNE));
  thoughtCloud(ctx, 520, 600, 760, 480, clamp((t - wd(31) + .1) / .3), (c) => {
    c.save(); c.translate(0, 150); movingVan(c, 120, 0, .7); const push = Math.sin(t * 6) * 10; horse(c, -40 + push, -20, .7, -.05);
    drawGuy(c, { x: -230 + push, y: 30, s: 300, hair: 'grey', mustache: true, noZip: true, cols: { jacket: '#6a5a4a', jacketDk: '#55483b' }, lean: .25, arms: { L: [.2, -.55, 1], R: [.25, -.5, 1] }, face: { eyes: 'squint', mouth: 'wavy' } }); sweat(c, -190, -260, 16, 1); c.restore();
  });
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 4. "Wacht. Waarom dan Spanje?" =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[6] - B[5], 540, 900, 2, 6);
  room2(ctx, t);
  const atCam = t > wd(38) - .1;
  drawGuy(ctx, { x: 540, y: 2120, s: 1150, face: atCam ? { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } : { eyes: 'wide', mouth: 'flat', look: [1, -.3], browUp: 1 } });
  questionMark(ctx, 820, 380, 1, clamp((t - wd(38)) / .3), t);
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 5. Sepia: an old sheet with the rhyme =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[7] - B[6], 540, 900, 2, 7);
  ctx.fillStyle = '#d8c09a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  oldPaper(ctx, 540, 820, 980, 600, clamp((t - wd(42)) / 1.6), ['Reis daar mee', 'naar Amsterdam,', 'van Amsterdam naar Spanje,', 'daar appelen van Oranje']);
  label(ctx, 'opgetekend in 1810', 540, 360, 52, clamp((t - wd(45)) / .25), '#fff', '#7a4a2a');
  ctx.restore(); sepiaWarm(ctx, t);
} });

// ===== 6. He fills his basket at a Spanish fruit stall; oranges roll down the street. "appelen van Oranje" = sinaasappels =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[8] - B[7], 540, 1000, 3, 8);
  marketStreet(ctx, t); fruitStall(ctx, 700, 1200, 1.1, t);
  silhouetteWalk(ctx, 330, 1300, .9, 0, clamp((t - B[7]) / 1.2));
  for (let i = 0; i < 5; i++) { const ph = clamp((t - B[7] - .4 - i * .25) / 1.6); if (ph > 0) orange(ctx, lerp(600, -80, ph) + i * 30, 1240 + (i % 2) * 30 - Math.abs(Math.sin(ph * 12)) * 30 * (1 - ph), 26, -ph * 20); }
  label(ctx, 'appelen van Oranje', 540, 330, 56, clamp((t - wd(54)) / .25), '#fff', '#ff8a1a');
  label(ctx, '= sinaasappels', 540, 450, 52, clamp((t - wd(59)) / .25), INK, '#ffe066');
  ctx.restore(); sepiaWarm(ctx, t);
} });

// ===== 7. Spain was his fruit shop; much later also his home port (an anchor drops) =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[9] - B[8], 540, 1000, 3, 9);
  sky(ctx, ['#5fb3f0', '#ffe6b8']); houses(ctx, 400, 1050, 1.0, '#f6d8a8', '#7cc8f5', 4); sea(ctx, 1050, t, '#4a8ac0', '#2a5a88');
  steamboat(ctx, 560, 1260, .55, t, { dir: -1 });
  label(ctx, 'fruitwinkel', 300, 330, 58, clamp((t - wd(65)) / .25) * (1 - clamp((t - wd(73) + .1) / .2)), '#fff', '#ff8a1a');
  const ak = clamp((t - wd(73) + .1) / .5); if (ak > 0) { anchor(ctx, 820, lerp(300, 1200, easeIn(ak)), 1); if (ak >= 1) { const sk = t - wd(73) - .4; for (let i = 0; i < 6; i++) splash(ctx, 820, 1200, 160, clamp(sk * 1.5)); } }
  label(ctx, 'thuishaven', 700, 460, 58, clamp((t - wd(73)) / .25), '#fff', '#2f63c9');
  ctx.restore(); sepiaWarm(ctx, t);
} });

// ===== 8. Like a friend who stays one night and never leaves: sleeping bag on Tim's sofa, weeks fly, his name ends up on the door =====
SHOTS.push({ start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.04, B[10] - B[9], 540, 1300, 3, 10);
  room2(ctx, t); sofa(ctx, 400, 1500, .85);
  drawGuy(ctx, Object.assign(sitFront(400, 540, { arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: 'happy', mouth: 'smile' } }), { cols: { jacket: '#e8b830', jacketDk: '#c99a2e', hair: '#2a2228', hairDk: '#000' } }));
  sleepingBag(ctx, 400, 1400, .9);
  const wk = clamp((t - wd(80)) / (wd(86) - wd(80))); const week = 1 + Math.floor(wk * 7);
  if (t > wd(80) - .1) calendarPage(ctx, 760, 760, .9, `week ${week}`);
  frontDoor(ctx, 870, 1500, .75, t > wd(86) - .05 ? 'DE LOGÉ' : null);
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 9. Payoff (bright morning): a mandarin in Tim's shoe. Sticker: SPANJE. "Ah. Boodschappen gedaan." =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  const zk = ease(clamp((t - wd(98)) / .5));
  ctx.save(); ctx.translate(0, UP); const z = lerp(1, 1.5, zk); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-lerp(540, 640, zk), -lerp(1200, 1080, zk));
  room2(ctx, t, true); radiator(ctx, 260, 1500, .9); shoe(ctx, 280, 1500, .8);
  const has = t > wd(96) - .2, hold = t > wd(98) - .1, flip = clamp((t - wd(100)) / .4);
  if (has && !hold) mandarin(ctx, 250, 1420, 40, .2);
  drawGuy(ctx, { x: 520, y: 1500, s: 620, arms: hold ? { L: [-.125, -.375], R: [.24, -.56, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, headTilt: t > wd(102) ? Math.sin((t - wd(102)) * 6) * .08 : 0,
    face: t > wd(102) - .1 ? { eyes: 'half', mouth: talk(t, 102, 104) ? 'open' : 'smile', look: [0, 0] } : hold ? { eyes: 'normal', mouth: 'flat', look: [.6, -.6] } : { eyes: 'wide', mouth: 'o', look: [-1, 1] } });
  if (hold) { const hx = 520 + .24 * 620 + 20, hy = 1500 - .56 * 620 - 20; mandarin(ctx, hx, hy, 70, 0, flip > .5 ? (flip - .5) * 2 : 0); }
  ctx.restore(); grade5(ctx, 'morning');
} });
