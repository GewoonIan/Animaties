// ---------- shot list: "Waarom zetten we onze schoen?" (Tim + Sanne; one voice, speaker-coloured captions) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(11) - .1, wd(23) - .1, wd(32) - .1, wd(44) - .1, wd(51) - .1, wd(74) - .1, wd(90) - .1, wd(100) - .1, VO_DUR + .2];
const UP = -260; // lift room scenes above the caption band
const SEAT = 1500 - 150 * .9;
function sitFront(x, s, extra) { const oy = SEAT + .39 * s; return Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (1500 - oy) / s, 1], R: [.1, (1500 - oy) / s, -1] } }, extra); }
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;

// ===== 0. Hook: a shoe by the radiator; stamp BRUIDSSCHAT; Tim looks up, surprised =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const hit = lt > .12 ? Math.max(0, 1 - (lt - .12) / .35) : 0;
  ctx.save(); const [sx, sy] = shake(t, 24 * hit, 3); ctx.translate(sx, sy); ctx.translate(0, UP); cam(ctx, lt, 1.25, 1.32, B[1], 400, 1400, 2, 1);
  room2(ctx, t); radiator(ctx, 380, 1500, 1.1); shoe(ctx, 360, 1500, 1.1);
  drawGuy(ctx, { x: 820, y: 1700, s: 620, face: { eyes: 'wide', mouth: 'o', look: [-1, .3], browUp: 1, turn: -.4 } });
  ctx.restore();
  { const k = clamp(lt / .12); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.rotate(-.18); const sc = 1.25 * (1 + (1 - easeOut(k)) * .6); ctx.scale(sc, sc); ctx.font = '700 64px Poppins'; const w = ctx.measureText('BRUIDSSCHAT').width + 50; rrect(ctx, -w / 2 - 10, -58, w + 20, 116, 16); ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fill(); ctx.restore(); }
    stampMark(ctx, 540, 560, 1.25, k, 'BRUIDSSCHAT'); }
  if (hit > 0) { ctx.save(); ctx.globalAlpha = hit * .45; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  grade4(ctx, 'cozy', t);
} });

// ===== 1. Tim proudly sets his shoe with a carrot; Sanne on the sofa: "Tim, je bent volwassen." / "Traditie." =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1300, 3, 2);
  room2(ctx, t); radiator(ctx, 260, 1500, .9); sofa(ctx, 800, 1500, .7);
  const placed = t > wd(14) - .2;
  drawGuy(ctx, Object.assign(sitFront(800, 520, { arms: { L: [-.125, -.375], R: [.15, -.55, 1] }, prop: (c, k, p) => { if (k === 'R') mug(c, p[0], p[1] - .02, 1 / 520 * 1.0); },
    face: { eyes: 'half', mouth: talk(t, 18, 21) ? 'open' : 'flat', turn: -.5, look: [-1, .2] } }), SANNE));
  drawGuy(ctx, { x: 470, y: 1500, s: 600, arms: placed ? { L: [-.125, -.375], R: [.125, -.375] } : { L: [-.125, -.375], R: [-.15, -.2, -1] }, face: t > wd(22) - .1 ? { eyes: 'happy', mouth: talk(t, 22, 22) ? 'open' : 'grin', browOne: 1, turn: .3 } : { eyes: 'happy', mouth: 'smile', look: [-1, 1] } });
  shoe(ctx, placed ? 280 : lerp(420, 280, clamp((t - B[1]) / .5)), placed ? 1500 : 1500 - .2 * 600, .8, { carrot: true });
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 2. A second shoe: "Dubbele kans." (wink) =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.05, 1.1, B[3] - B[2], 420, 1300, 3, 3);
  room2(ctx, t); radiator(ctx, 260, 1500, .9);
  const k = clamp((t - wd(23)) / .5);
  shoe(ctx, 200, 1500, .8, { carrot: true }); shoe(ctx, lerp(560, 380, k), 1500 - (1 - k) * 150, .8, { col: '#d8443a' });
  drawGuy(ctx, { x: 640, y: 1500, s: 620, arms: k < 1 ? { L: [-.125, -.375], R: [-.2, -.3, -1] } : { L: [-.125, -.375], R: [.22, -.8, 1] }, face: t > wd(30) - .1 ? { eyes: 'happy', mouth: talk(t, 30, 31) ? 'open' : 'grin', browOne: -1, turn: -.3 } : { eyes: 'normal', mouth: 'smile', look: [-1, 1] } });
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 3. Swapped for his tallest rubber boot: "Past meer in." Sanne shakes her head =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[4] - B[3], 540, 1300, 3, 4);
  room2(ctx, t); radiator(ctx, 260, 1500, .9); sofa(ctx, 830, 1500, .7);
  const swap = t > wd(40) - .2;
  if (!swap) { shoe(ctx, 200, 1500, .8, { carrot: true }); shoe(ctx, 380, 1500, .8, { col: '#d8443a' }); }
  else boot(ctx, 290, 1500, 1.05, 0, t);
  if (Math.abs(t - wd(40) + .2) < .3) puff(ctx, 290, 1400, 120, t, '#f3efe6', 4, 1 - Math.abs(t - wd(40) + .2) / .3);
  drawGuy(ctx, Object.assign(sitFront(830, 520, { headTilt: t > wd(41) - .3 ? Math.sin(t * 12) * .12 : 0, arms: { L: [-.125, -.375], R: [.15, -.55, 1] }, prop: (c, kk, p) => { if (kk === 'R') mug(c, p[0], p[1] - .02, 1 / 520); }, face: { eyes: 'half', mouth: 'flat', turn: -.4 } }), SANNE));
  drawGuy(ctx, { x: 560, y: 1500, s: 600, face: { eyes: 'happy', mouth: talk(t, 41, 43) ? 'open' : 'grin', turn: -.2 } });
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 4. "Wacht. Waarom zetten we eigenlijk een schoen?" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900, 2, 5);
  room2(ctx, t); boot(ctx, 220, 1500, 1.1, 0, t);
  const atCam = t > wd(45) - .1;
  drawGuy(ctx, { x: 640, y: 2120, s: 1150, face: atCam ? { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } : { eyes: 'wide', mouth: 'flat', look: [-1, .6], browUp: 1 } });
  questionMark(ctx, 880, 380, 1, clamp((t - wd(45)) / .3), t);
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 5. Sepia, moonlight: a poor father, three sleeping daughters, their shoes by the fire =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -200); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 1100, 2, 6);
  poorHouse(ctx, t); hearth(ctx, 250, 1500, .9, t);
  for (let i = 0; i < 3; i++) shoe(ctx, 110 + i * 150, 1500, .62, { col: '#8a6a4a' });
  sleepingSisters(ctx, 790, 1500, .95, t);
  drawGuy(ctx, { x: 560, y: 1520, s: 520, hair: 'grey', mustache: true, noZip: true, cols: { jacket: '#6a5a4a', jacketDk: '#55483b' }, headTilt: .25, arms: { L: [-.06, -.78, 1], R: [.06, -.78, -1] }, face: { eyes: 'closed', mouth: 'frown' } });
  label(ctx, '3 dochters', 760, 1060, 48, clamp((t - wd(63)) / .25), '#fff', '#7a4a2a');
  label(ctx, 'geen geld', 540, 520, 56, clamp((t - wd(67)) / .25), '#fff', '#7a4a2a');
  ctx.restore(); grade3(ctx, 'sepia', t);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(170,190,240,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
} });

// ===== 6. A silhouette with a mitre throws a little pouch through the window; it lands in a shoe with a golden glint =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -200); cam(ctx, lt, 1.0, 1.04, B[7] - B[6], 540, 1100, 2, 7);
  poorHouse(ctx, t); hearth(ctx, 250, 1500, .9, t);
  // through the window: the silhouette outside
  ctx.save(); ctx.beginPath(); ctx.rect(645, 305, 310, 350); ctx.clip(); nicolaasSil(ctx, 820, 760, .55, clamp((t - wd(75)) / .3)); ctx.restore();
  for (let i = 0; i < 3; i++) shoe(ctx, 110 + i * 150, 1500, .62, { col: '#8a6a4a' });
  const fk = clamp((t - wd(80)) / (wd(89) - wd(80) + .2));
  if (fk > 0 && fk < 1) pouch(ctx, lerp(800, 270, fk), lerp(500, 1440, fk) - Math.sin(fk * Math.PI) * 250, 1.7, fk * 8);
  if (fk >= 1) { pouch(ctx, 262, 1430, 1.4, .3); const gk = t - (wd(80) + (wd(89) - wd(80) + .2)); for (let i = 0; i < 7; i++) sparkle(ctx, 262 + Math.cos(i * .9) * (40 + gk * 120), 1440 + Math.sin(i * .9) * (30 + gk * 80), 26, clamp(1.5 - gk)); }
  label(ctx, 'goud', 540, 520, 64, clamp((t - wd(80)) / .25), '#fff', '#c99a2e');
  ctx.restore(); grade3(ctx, 'sepia', t);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(170,190,240,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
} });

// ===== 7. Like an envelope at a wedding, but anonymous =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, -200); cam(ctx, lt, 1.0, 1.05, B[8] - B[7], 540, 1100, 3, 8);
  ctx.fillStyle = '#fff1e0'; ctx.fillRect(-W, -H, W * 3, H * 3); for (let i = 0; i < 9; i++) { ctx.save(); ctx.fillStyle = ['#ff9ac0', '#ffffff', '#ffd84a'][i % 3]; ctx.beginPath(); ctx.moveTo(60 + i * 115, 300); ctx.lineTo(120 + i * 115, 300); ctx.lineTo(90 + i * 115, 370); ctx.closePath(); ctx.fill(); ctx.restore(); } line(ctx, 20, 300, 1060, 300, 4, '#8a5a3a');
  ctx.fillStyle = '#c9a878'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
  // the couple, looking at each other
  drawGuy(ctx, { x: 220, y: 1500, s: 560, noZip: true, cols: { jacket: '#2a2530', jacketDk: '#1a1520', hair: '#2a2228', hairDk: '#000' }, face: { eyes: 'happy', mouth: 'smile', turn: .4 } });
  veil(ctx, 420, 1500, 560); drawGuy(ctx, { x: 420, y: 1500, s: 560, longHair: true, noZip: true, cols: { jacket: '#ffffff', jacketDk: '#e8e4da', hair: '#e8c06a', hairDk: '#b8903a', leg: '#ffffff' }, face: { eyes: 'happy', mouth: 'smile', turn: -.4 } });
  rrect(ctx, 640, 1240, 300, 30, 8); fillStroke(ctx, '#e8e4da', 6); line(ctx, 790, 1270, 790, 1500, 14);
  weddingBox(ctx, 790, 1240, 1);
  const ek = clamp((t - wd(93) + .1) / .6);
  if (ek < 1) { const ex = lerp(1120, 790, ek), ey = lerp(940, 1060, ek); ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1200, 900); ctx.lineTo(ex + 60, ey); ctx.lineWidth = 60; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 42; ctx.strokeStyle = '#6a6470'; ctx.stroke(); ctx.restore(); envelope(ctx, ex, ey, .9, -.2); circle(ctx, ex + 50, ey + 4, 30); fillStroke(ctx, '#fff', 6); }
  label(ctx, 'anoniem', 790, 820, 60, clamp((t - wd(99)) / .25), '#fff', '#7a4bc4');
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 8. Payoff (bright morning): the boot is full of gold coins. "Sanne… gaan we trouwen?" Sanne chokes on her coffee =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.08, B[9] - B[8], 540, 1300, 3, 9);
  room2(ctx, t, true); radiator(ctx, 260, 1500, .9); sofa(ctx, 840, 1500, .7);
  boot(ctx, 290, 1500, 1.05, 1, t);
  const peek = t < wd(108), hold = t > wd(108) - .1, turnS = t > wd(110) - .1, choke = t > wd(117) - .1;
  if (t > wd(108) - .3 && t < wd(109) + .6) for (let i = 0; i < 6; i++) sparkle(ctx, 290 + Math.cos(i * 1.1 + t * 3) * 120, 1080 + Math.sin(i * 1.3 + t * 3) * 60, 26, clamp(Math.sin(t * 6 + i) + .5));
  drawGuy(ctx, { x: 520, y: 1500, s: 600, lean: peek ? -.12 : 0, arms: hold ? { L: [-.125, -.375], R: [.2, -.7, 1] } : { L: [-.125, -.375], R: [-.2, -.45, -1] }, prop: hold ? (c, k, p) => { if (k === 'R') coin(c, p[0], p[1] - .04, .045, 0, t); } : null,
    face: turnS ? { eyes: 'normal', mouth: talk(t, 114, 117) ? 'open' : 'flat', turn: .5, look: [1, 0] } : hold ? { eyes: 'wide', mouth: 'o', look: [1, -.6] } : { eyes: 'wide', mouth: 'o', look: [-1, 1] } });
  drawGuy(ctx, Object.assign(sitFront(850, 520, { arms: { L: [-.125, -.375], R: [.05, -.72, 1] }, prop: (c, k, p) => { if (k === 'R') mug(c, p[0], p[1] - .02, 1 / 520); }, headTilt: choke ? Math.sin(t * 30) * .08 : 0,
    face: choke ? { eyes: 'squint', mouth: 'o', turn: -.4, blush: true } : { eyes: 'normal', mouth: 'flat', turn: -.4, look: [-1, 0] } }), SANNE));
  if (choke) { const ck = t - wd(117) + .1; puff(ctx, 860, 1110, 40 + ck * 80, t, '#a87a4a', 3, clamp(1 - ck * 1.5)); sweat(ctx, 930, 1060, 22, 1); }
  ctx.restore(); grade5(ctx, 'morning');
} });
