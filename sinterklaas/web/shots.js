// ---------- shot list: "Sinterklaas kwam vroeger helemaal niet uit Spanje" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(6) - .05, wd(13) - .1, wd(27) - .1, wd(41) - .1, wd(50) - .05, wd(60) - .1, wd(74) - .1, wd(78) - .1, wd(90) - .1, wd(98) - .1, VO_DUR];
const wave = (t, f = 11) => ({ L: [-.125, -.375], R: [.24 + Math.sin(t * f) * .06, -.95, 1] });
function walkLegs(ph, amp = 1) {
  const a = Math.sin(ph), b = Math.sin(ph + Math.PI);
  return { L: [-.045 + a * .07 * amp, -Math.max(0, Math.cos(ph)) * .05 * amp, -1], R: [.045 + b * .07 * amp, -Math.max(0, Math.cos(ph + Math.PI)) * .05 * amp, -1] };
}
const sunnySky = ['#5fb3f0', '#cdeeff'];

// ===== 0. Hook: Sint waves from the steamboat =====
SHOTS.push({ start: B[0], end: B[1], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[1] - B[0], 600, 900, 5, 1);
  sky(ctx, sunnySky);
  drawCloud(ctx, 230, 330, 110, 3); drawCloud(ctx, 850, 260, 90, 5);
  roofs(ctx, 1110, .9, '#e0a46a', '#c98b4a', '#fff1c8', 2);
  quay(ctx, 1100, '#9a9aa6');
  sea(ctx, 1180, t);
  const bx = 520 + lt * 40, by = 1420;
  steamboat(ctx, bx, by, 1.12, t, { dir: 1 });
  drawGuy(ctx, sint({ x: bx + 230, y: by - 190 * 1.12, s: 420, shadow: false, arms: wave(t), prop: staffProp('L'), face: { eyes: 'happy', mouth: 'smile', blush: true } }));
  ctx.restore();
} });

// ===== 1. ...but Spain was just his candy shop =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.07, B[2] - B[1], 540, 950, 5, 2);
  sky(ctx, ['#ffb86b', '#ffe6b8']);
  sunDisc(ctx, 900, 300, 90, t, false);
  ctx.fillStyle = '#e8c58a'; ctx.fillRect(-200, 1250, W + 400, 900); line(ctx, -200, 1250, W + 200, 1250, 7);
  candyShop(ctx, 480, 1250, .95, t);
  const sk = clamp((t - wd(12)) / .3);
  if (sk > 0) for (let i = 0; i < 6; i++) sparkle(ctx, 480 + Math.cos(i * 1.1) * 330, 420 + Math.sin(i * 1.7) * 70, 26, clamp(Math.sin((t - wd(12)) * 5 + i) * 1.2) * sk);
  const hop = Math.abs(Math.sin(t * 6)) * 12;
  drawGuy(ctx, sint({ x: 770, y: 1450 - hop, s: 560, arms: { L: [-.1, -.5, -1], R: [.2, -.48, 1] }, prop: (c, k, p) => { if (k === 'R') basket(c, p[0] + .02, p[1] + .09, 1 / 560 * 1.15, t); },
    face: { eyes: 'happy', mouth: 'grin', turn: -.4, blush: true } }));
  ctx.restore();
} });

// ===== 2. Around 300: bishop in Myra, today's Turkey =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[3] - B[2], 540, 1000, 4, 3);
  sky(ctx, sunnySky);
  sunDisc(ctx, 880, 860, 70, t, false);
  oldHouses(ctx, 1320, 1, 4);
  church(ctx, 540, 1320, 1.05);
  palm(ctx, 120, 1330, 1.1, t); palm(ctx, 960, 1330, 1.0, t + 1);
  ctx.fillStyle = '#e8d2a0'; ctx.fillRect(-200, 1320, W + 400, 800); line(ctx, -200, 1320, W + 200, 1320, 7);
  drawGuy(ctx, sint({ x: 540, y: 1560, s: 620, arms: { L: [-.13, -.42], R: [.22, -.88, 1] }, prop: staffProp('L'), face: { eyes: 'normal', mouth: 'smile', look: [0, -.1] } }));
  // year tag, then the map
  const mk = clamp((t - wd(22) + .1) / .35);
  label(ctx, 'rond het jaar 300', 540, 330, 66, clamp((t - wd(16)) / .3) * (1 - mk), '#fff', '#2f63c9');
  mapCard(ctx, 540, 560, 800, mk, t, { 'Turkije': [.86, .19, clamp((t - wd(26)) / .3)] });
  if (mk > 0) { ctx.save(); ctx.translate(540, 560); ctx.rotate(-.05); const sc = backOut(clamp(mk)); ctx.scale(sc, sc);
    const px = -400 + .77 * 800, py = -288 + .49 * 576; pin(ctx, px, py, 1, clamp((t - wd(22)) / .3)); label(ctx, 'Myra', px, py + 40, 48, clamp((t - wd(22) - .15) / .3), '#fff', '#d8443a'); ctx.restore(); }
  ctx.restore();
} });

// ===== 3. Old songs: he only passes Spain to stock up on sweets =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.04, B[4] - B[3], 540, 1000, 4, 4);
  sky(ctx, ['#ffb86b', '#ffe6b8']);
  drawCloud(ctx, 300, 340, 90, 7);
  ctx.fillStyle = '#e8c58a'; ctx.fillRect(-200, 1300, W + 400, 900); line(ctx, -200, 1300, W + 200, 1300, 7);
  signpost(ctx, 820, 1300, 1, 'SPANJE', '#d8443a');
  // candy stall
  rrect(ctx, 300, 1080, 330, 220, 12); fillStroke(ctx, '#c98b4a', 7);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(280 + i * 92, 940); ctx.lineTo(372 + i * 92, 940); ctx.lineTo(372 + i * 92, 1000); ctx.quadraticCurveTo(326 + i * 92, 1030, 280 + i * 92, 1000); ctx.closePath(); fillStroke(ctx, i % 2 ? '#fff' : '#e24b4b', 6); }
  line(ctx, 300, 1000, 300, 1080, 8); line(ctx, 630, 1000, 630, 1080, 8);
  for (let i = 0; i < 9; i++) candy(ctx, 330 + (i % 5) * 65, 1060 - Math.floor(i / 5) * 40, 18, i, i);
  // walk in, stuff the sack, walk on
  const t1 = wd(36) - .45, t2 = wd(40) + .25;
  const x = t < t1 ? lerp(-150, 470, clamp((t - B[3]) / (t1 - B[3]))) : t < t2 ? 470 : lerp(470, 1250, clamp((t - t2) / (B[4] - t2 + .3)));
  const walking = t < t1 || t > t2;
  const fill = clamp((t - t1) / (t2 - t1));
  const grab = !walking ? Math.sin((t - t1) * 14) : 0;
  drawGuy(ctx, sint({ x, y: 1520, s: 560, legs: walking ? walkLegs(t * 11) : null, bob: walking ? -Math.abs(Math.sin(t * 11)) * .012 : 0,
    arms: { L: [-.2, -.55, 1], R: walking ? [.14, -.4] : [.28 + grab * .04, -.62 + grab * .05, 1] },
    propBehind: (c, k, p) => { if (k === 'L') sack(c, p[0] - .1, p[1] + .3, 1 / 560 * 1.1, fill); },
    face: { eyes: walking ? 'normal' : 'happy', mouth: walking ? 'smile' : 'grin', turn: .6, look: [1, 0] } }));
  if (!walking) for (let i = 0; i < 4; i++) { const ph = ((t - t1) * 2.5 + i / 4) % 1; candy(ctx, lerp(560, x - 100, ph), lerp(1080, 1000, ph) - Math.sin(ph * Math.PI) * 140, 16, i + 2, ph * 8); }
  ctx.restore();
} });

// ===== 4. 1850: teacher Jan Schenkman draws a picture book by candlelight =====
const quill = (c, k, p) => { if (k !== 'R') return; c.save(); c.translate(p[0], p[1]); c.rotate(-.5); c.beginPath(); c.moveTo(0, .02); c.quadraticCurveTo(-.05, -.12, .01, -.24); c.quadraticCurveTo(.04, -.12, 0, .02); fillStroke(c, '#fff', .008); line(c, 0, .02, .005, -.2, .005); c.restore(); };
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[5] - B[4], 540, 950, 4, 5);
  ctx.fillStyle = '#3a2c3a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  // window with night
  rrect(ctx, 600, 330, 300, 380, 12); fillStroke(ctx, '#1f2a4a', 8); line(ctx, 750, 330, 750, 710, 7); line(ctx, 600, 520, 900, 520, 7); moon(ctx, 820, 420, 40);
  // shelves
  rrect(ctx, 120, 560, 330, 26, 6); fillStroke(ctx, '#7a4a2a', 6);
  for (let i = 0; i < 6; i++) { rrect(ctx, 140 + i * 50, 440 - (i % 2) * 20, 40, 120 + (i % 2) * 20, 5); fillStroke(ctx, ['#8a2a2a', '#2f63c9', '#3fa35b', '#e8b830'][i % 4], 5); }
  const scr = Math.sin(t * 18) * .02;
  drawGuy(ctx, { x: 380, y: 1450, s: 640, hat: 'tophat', cols: { jacket: '#5a4632', jacketDk: '#46362a', hair: '#7a5230', hairDk: '#5a3a20' }, noZip: true,
    arms: { L: [-.06, -.48, -1], R: [.2 + scr, -.47 + Math.cos(t * 18) * .01, -1] }, prop: quill, face: { eyes: 'normal', mouth: 'flat', look: [.6, .9], turn: .3, browAng: -.15 } });
  // desk
  rrect(ctx, -60, 1150, 1200, 70, 10); fillStroke(ctx, '#8a5a3a', 8); ctx.fillStyle = '#6a4228'; ctx.fillRect(-60, 1220, 1200, 700); line(ctx, -60, 1220, 1140, 1220, 7);
  book(ctx, 560, 1150, .45, 1, t, (c, o) => { c.save(); c.globalAlpha = clamp((t - wd(49)) / .4); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(40, 60); c.lineTo(260, 60); c.stroke(); c.beginPath(); c.arc(150, -20, 50, Math.PI, 0); c.stroke(); c.restore(); });
  candle(ctx, 880, 1150, 1, t);
  label(ctx, '1850', 540, 300, 110, clamp((t - wd(43)) / .3), '#fff', '#d8443a');
  label(ctx, 'Jan Schenkman', 380, 600, 54, clamp((t - wd(45)) / .3), INK, '#ffe066');
  // warm grade
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,80,.35)'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  ctx.restore();
} });

// ===== 5. Into the book: a steamboat sails out of the pages =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  const dur = B[6] - B[5];
  ctx.save();
  const z = lerp(1, 2.3, easeIn(clamp(lt / (dur * .55))));
  ctx.translate(765, 900); ctx.scale(z, z); ctx.translate(-765, -900);
  ctx.fillStyle = '#3a2c3a'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#6a4228'; ctx.fillRect(-W, 600, W * 3, H * 3);
  book(ctx, 540, 900, 1.45, clamp(lt / .45), t, (c, o) => {
    c.save(); c.beginPath(); c.rect(10, -190, 290, 380); c.clip();
    c.fillStyle = '#d9ecf7'; c.fillRect(10, -190, 290, 380);
    c.fillStyle = '#9cc9e6'; c.fillRect(10, 60, 290, 140);
    c.strokeStyle = INK; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(30 + i * 70, 90); c.quadraticCurveTo(50 + i * 70, 80, 70 + i * 70, 90); c.stroke(); }
    c.restore();
    c.save(); c.globalAlpha = .8; c.font = '700 30px Poppins'; c.fillStyle = '#6a4a3a'; c.textAlign = 'center'; c.fillText('Sint Nikolaas', -155, -120); c.fillText('en zijn knecht', -155, -80); c.restore();
    for (let i = 0; i < 4; i++) line(c, -260, 0 + i * 40, -50, 0 + i * 40, 4, 'rgba(34,28,34,.25)');
  });
  ctx.restore();
  // the boat sails out towards us
  const bk = clamp((t - (wd(57) - .5)) / (B[6] - wd(57) + .5));
  if (bk > 0) {
    ctx.save(); const s = lerp(.15, 1.05, easeIn(bk)); const bx = lerp(620, 560, bk), by = lerp(980, 1500, easeIn(bk));
    steamboat(ctx, bx, by, s, t, { dir: -1 });
    drawGuy(ctx, sint({ x: bx - 210 * s, y: by - 190 * s, s: 520 * s, shadow: false, arms: wave(t), prop: staffProp('L'), face: { eyes: 'happy', mouth: 'smile' } }));
    ctx.restore();
  }
} });

// ===== 6. Kids sing "Zie ginds komt de stoomboot" at the fireplace (+ like tap) =====
const KID_COLS = [{ hair: '#7a5230', hairDk: '#5a3a20', jacket: '#3fa35b', jacketDk: '#2f8048' }, { hair: '#2a2228', hairDk: '#000000', jacket: '#e24b4b', jacketDk: '#b8383a' }];
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[7] - B[6], 540, 950, 4, 7);
  ctx.fillStyle = '#e9d6b8'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(200,140,90,.25)'; for (let x = -40; x < W + 80; x += 120) ctx.fillRect(x, -100, 50, H + 200);
  ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1350, W + 400, 800); line(ctx, -200, 1350, W + 200, 1350, 7);
  fireplace(ctx, 540, 1350, 1.0, t);
  book(ctx, 540, 925, .3, 1, t);
  // notes rising from the book
  for (let i = 0; i < 8; i++) { const ph = ((t - B[6]) * .45 + i / 8) % 1; const R = rng(i + 30); note(ctx, 540 + Math.sin(ph * 5 + i) * 220 * (R() - .5) * 2, lerp(900, 200, ph), .9 + R() * .5, Math.sin(t * 3 + i) * .2, ['#ffd84a', '#ff7a59', '#7cc8f5'][i % 3]); }
  const sing = (k) => (Math.sin(t * 8 + k * 2) > 0 ? 'open' : 'o');
  drawGuy(ctx, { x: 200, y: 1560, s: 440, cols: KID_COLS[0], headTilt: Math.sin(t * 3) * .08, face: { eyes: 'happy', mouth: sing(0) } });
  drawGuy(ctx, { x: 470, y: 1580, s: 420, cols: KID_COLS[1], headTilt: Math.sin(t * 3 + 1) * .08, face: { eyes: 'happy', mouth: sing(1) } });
  // the blond kid taps the like button
  const tTap = wd(72), lbx = 905, lby = 1100 + Math.sin(t * 3) * 6;
  const reach = clamp((t - (tTap - .3)) / .25) * (1 - clamp((t - tTap - .4) / .3));
  const gx = 770, gy = 1560, gs = 440;
  drawGuy(ctx, { x: gx, y: gy, s: gs, headTilt: Math.sin(t * 3 + 2) * .06,
    arms: { L: [-.125, -.375], R: reach > 0 ? [lerp(.125, (lbx - gx) / gs - .04, reach), lerp(-.375, (lby - gy) / gs + .03, reach), -1] : [.125, -.375] },
    face: t > tTap ? { eyes: 'happy', mouth: 'grin', turn: .3 } : { eyes: 'happy', mouth: sing(2) } });
  if (t > tTap - 1.3) { ctx.save(); const bi = backOut(clamp((t - tTap + 1.3) / .35)); ctx.translate(lbx, lby); ctx.scale(bi, bi); likeButton(ctx, 0, 0, 72, t > tTap ? 1 : 0, t - tTap); ctx.restore(); }
  ctx.restore();
} });

// ===== 7. "Wacht. Waarom een stoomboot?" =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.1, B[8] - B[7], 540, 900, 3, 8);
  ctx.fillStyle = '#e9d6b8'; ctx.fillRect(-W, -H, W * 3, H * 3);
  const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 900); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(160,110,70,.35)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  const stop = t > wd(74) && t < wd(75) - .1;
  drawGuy(ctx, { x: 540, y: 1950, s: 1150, arms: stop ? { L: [-.125, -.375], R: [.2, -.78, 1] } : { L: [-.04, -.83, -1], R: [.125, -.375] },
    headTilt: t > wd(75) ? .1 : 0, face: { eyes: t > wd(75) ? 'normal' : 'half', mouth: t > wd(75) ? 'wavy' : 'flat', browAng: -.3, browOne: t > wd(75) ? -1 : 0, look: [0, 0] } });
  questionMark(ctx, 820, 420, 1, clamp((t - wd(75)) / .3), t);
  ctx.restore();
} });

// ===== 8. Harbour 1850, evening: everyone stares at the newest thing =====
SHOTS.push({ start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.07, B[9] - B[8], 540, 1000, 4, 9);
  sky(ctx, ['#2b3f6e', '#e8a070']);
  sunDisc(ctx, 200, 960, 80, t, false);
  sea(ctx, 1000, t, '#3a5c8c', '#24395e');
  const bx = 600, by = 1190;
  steamboat(ctx, bx, by, .78, t, { dir: -1, bigSmoke: 1.5, smokeCol: '#b7bcc8' });
  const nk = clamp((t - wd(84)) / .3);
  if (nk > 0) { ctx.save(); ctx.translate(820, 640); ctx.scale(backOut(nk), backOut(nk)); ctx.rotate(.15); burst(ctx, 0, 0, 130, 12, '#ffd84a', 4); text(ctx, 'NIEUW!', 0, 4, 38, INK, INK, 0); ctx.restore(); }
  quay(ctx, 1260, '#7a6e60');
  const crowd = [[120, '#5a4632', 'tophat'], [330, '#2f63c9', null], [560, '#8a2a2a', 'tophat'], [770, '#3fa35b', null], [960, '#5a4632', null]];
  crowd.forEach(([x, col, hat], i) => drawGuy(ctx, { x, y: 1470, s: 300, hat, cols: { jacket: col, hair: ['#7a5230', '#f2c94c', '#2a2228'][i % 3], hairDk: '#5a3a20' }, noZip: i !== 1,
    arms: i % 2 ? GP.cheer : { L: [-.125, -.375], R: [.08, -.8, 1] }, headTilt: -.1, face: { eyes: 'wide', mouth: 'o', look: [i < 3 ? .5 : -.5, -.8], mouthS: 1.4 } }));
  label(ctx, '1850', 540, 300, 90, clamp((t - wd(80)) / .3), '#fff', '#2f63c9');
  // blue evening grade
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,170,230,.35)'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  ctx.restore();
} });

// ===== 9. Like Sint arriving by drone today =====
SHOTS.push({ start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[10] - B[9], 540, 900, 4, 10);
  sky(ctx, ['#1c2550', '#5a4a8a']);
  for (let i = 0; i < 30; i++) { const R = rng(i + 3); sparkle(ctx, R() * W, 200 + R() * 700, 5 + R() * 7, 1); }
  moon(ctx, 860, 380, 60);
  roofs(ctx, 1550, 1.1, '#3a4270', '#2c3560', '#ffd86a', 9);
  const dx = 540 + Math.sin(t * 1.3) * 40, dy = 930 + Math.sin(t * 2.6) * 18;
  drone(ctx, dx, dy, 1, t);
  gift(ctx, dx - 150, dy - 20, 90, 80, '#e24b4b'); gift(ctx, dx - 150, dy - 100, 70, 60, '#2f63c9'); gift(ctx, dx + 160, dy - 20, 100, 90, '#3fa35b', '#fff'); gift(ctx, dx + 150, dy - 110, 60, 55, '#ffd84a', '#e24b4b');
  drawGuy(ctx, sint({ x: dx, y: dy - 20, s: 470, shadow: false, arms: wave(t, 9), prop: staffProp('L'), face: { eyes: 'happy', mouth: 'grin' } }));
  label(ctx, 'nu', 540, 300, 80, clamp(lt / .25), '#fff', '#2f63c9');
  ctx.restore();
} });

// ===== 10. The old steamboat coughs into the harbour; Sint waves proudly. Ends on "1850" =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.1, B[11] - B[10], 560, 950, 4, 11);
  sky(ctx, sunnySky);
  drawCloud(ctx, 860, 280, 90, 2);
  roofs(ctx, 1050, .85, '#e0a46a', '#c98b4a', '#fff1c8', 5);
  quay(ctx, 1040, '#9a9aa6');
  sea(ctx, 1120, t);
  const cough = t > wd(108) - .1 ? 1 : 0;
  const bx = lerp(260, 600, easeOut(clamp(lt / (B[11] - B[10])))), by = 1400;
  steamboat(ctx, bx, by, .95, t, { dir: 1, bigSmoke: 1.6 + cough * .8, smokeCol: cough ? '#8a8f99' : '#cfd3da', cough: .6 + cough });
  drawGuy(ctx, sint({ x: bx + 200, y: by - 190 * .95, s: 500, shadow: false, arms: wave(t, 7), prop: staffProp('L'), face: { eyes: 'happy', mouth: cough ? 'o' : 'grin', blush: true } }));
  // a big cough puff on "1850"
  const ck = clamp((t - wd(108) + .05) / .5);
  if (ck > 0) puff(ctx, bx + 70 * .95, by - 520 - ck * 120, 90 + ck * 140, t, '#6f7480', 9, 1 - ck * .3);
  label(ctx, 'sinds 1850', 540, 330, 76, clamp((t - wd(109)) / .2), '#fff', '#d8443a');
  ctx.restore();
} });
