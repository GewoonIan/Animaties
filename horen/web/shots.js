// ---------- shot list: "Waarom hoort hij je niet?" (Tim + Sanne; one voice) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(12) - .1, wd(24) - .1, wd(36) - .1, wd(41) - .1, wd(47) - .1, wd(65) - .1, wd(76) - .1, wd(89) - .1, VO_DUR + .2];
const UP = -260;
const talkS = (t, on) => on && Math.sin(t * 20) > 0 ? 'open' : 'flat';
// Tim sitting on the floor between planks with the manual on his lap
function timBuilding(ctx, t, x, focus = 1, tongue = false) {
  drawGuy(ctx, { x, y: 1500 + .25 * 600, s: 600, shadow: false, legs: { L: [-.26, -.27, 1], R: [.26, -.27, -1] }, arms: { L: [-.14, -.5, 1], R: [.14 + Math.sin(t * 10) * .02, -.5, -1] }, headTilt: .18,
    face: { eyes: focus ? 'half' : 'normal', mouth: tongue ? 'o' : 'flat', look: [0, 1], browAng: -.25 } });
  if (tongue) { ellipse(ctx, x + 8, 1500 + .25 * 600 - .835 * 600 + .1 * 600, 12, 16); fillStroke(ctx, '#e8707a', 3); }
  manual(ctx, x, 1500 - .1 * 600, 260, 180, -.05, 0);
}
function buildFloor(ctx, t) { room2(ctx, t, true); plank(ctx, 220, 1490, 300, 40, .05); plank(ctx, 860, 1480, 320, 46, -.08); plank(ctx, 760, 1440, 260, 40, .1); kitBox(ctx, 870, 1400, .8); screwBag(ctx, 150, 1450, .9, 'B'); screwBag(ctx, 250, 1460, .9, 'C'); }

// ===== 0. Hook: Sanne talks right next to Tim; her speech bubbles bounce off his head like ping-pong balls =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[1], 540, 1300, 3, 1);
  buildFloor(ctx, t);
  timBuilding(ctx, t, 420);
  drawGuy(ctx, Object.assign({ x: 930, y: 1500, s: 600, arms: { L: [-.2, -.5, 1], R: [.125, -.375] }, face: { eyes: 'normal', mouth: talkS(t, lt < 2.4), turn: -.5, look: [-1, .4] } }, SANNE));
  const hx = 420, hy = 1500 + .25 * 600 - .835 * 600;
  // Sanne's lines fly to Tim's head, bump against it and slide off
  
  let ripple = -1;
  const lines_ = [['Tim?', .05], ['vuilnis?', .85], ['hallo?', 1.6]];
  lines_.forEach(([w, t0]) => { const k = (lt - t0) / 1.05; if (k > .38 && k < .7) ripple = Math.max(ripple, (k - .38) / .32); });
  // little impact star on his head when a line bumps into it
  if (ripple >= 0 && ripple < .6) burst(ctx, hx + 80, hy - 30, 34 * (1 - ripple), 8, '#ffe066', 3);
  lines_.forEach(([w, t0], i) => {
    const k = (lt - t0) / 1.05; if (k <= 0 || k >= 1) return;
    const ys = hy - 60 + i * 30;                        // start height next to Sanne's mouth
    const hitX = hx + 80;                               // the side of his head
    let x, y, a = 1, sc = backOut(clamp(k / .15));
    if (k < .38) { x = lerp(830, hitX + 75, easeOut(k / .38)); y = ys; }
    else { const u = (k - .38) / .62; x = hitX + 75 + Math.sin(u * Math.PI) * 40; y = ys + easeIn(u) * 380; a = 1 - clamp((u - .5) / .5); }
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(sc, sc); speech(ctx, 0, 0, w, 46, 1, 1); ctx.restore();
    if (k < .38) { ctx.save(); ctx.globalAlpha = .5; for (let j = 1; j <= 3; j++) line(ctx, x + 80 + j * 18, ys - 10 + j * 6, x + 100 + j * 18, ys - 10 + j * 6, 4, '#fff'); ctx.restore(); }
  });
  label(ctx, '1 meter', 590, 820, 50, clamp((t - wd(3)) / .2), '#fff', '#d8443a');
  ctx.restore();
  label(ctx, 'HOOR JE ME?', 540, 260, 84, clamp(lt / .12), '#fff', '#d65a8a');
} });

// ===== 1. Monday: Tim builds a cabinet; Sanne asks him to take the bin out =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1300, 3, 2);
  buildFloor(ctx, t); timBuilding(ctx, t, 440);
  drawGuy(ctx, Object.assign({ x: 820, y: 1500, s: 600, face: { eyes: 'normal', mouth: talkS(t, t > wd(17)), turn: -.5, look: [-1, .4] } }, SANNE));
  if (t > wd(17)) { speech(ctx, 760, 720, 'vuilnis buiten?', 44, clamp((t - wd(17)) / .2), -1); }
  label(ctx, 'maandag', 540, 560, 60, clamp((t - wd(12)) / .25), '#fff', '#2f63c9');
  ctx.restore();
} });

// ===== 2. She asks again, louder: her words flutter to the floor like confetti. "Schroefje B in gat C." =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.08, 1.14, B[3] - B[2], 480, 1300, 3, 3);
  buildFloor(ctx, t); timBuilding(ctx, t, 440, 1, true);
  drawGuy(ctx, Object.assign({ x: 820, y: 1500, s: 620, arms: { L: [-.3, -.55, 1], R: [.125, -.375] }, face: { eyes: 'normal', mouth: talkS(t, t < wd(28) + .4), turn: -.5, browAng: .2, look: [-1, .4] } }, SANNE));
  const letters = 'VUILNIS!'.split('');
  letters.forEach((ch, i) => { const k = clamp((t - wd(24) - i * .05) / 1.6); if (k <= 0) return; const x = lerp(720, 520 + i * 30, k) + Math.sin(k * 8 + i) * 40, y = lerp(780, 1480, easeIn(k)); ctx.save(); ctx.translate(x, y); ctx.rotate(k * 6 + i); text(ctx, ch, 0, 0, 56, ['#ff6b9a', '#ffd84a', '#7cc8f5', '#7cd67c'][i % 4], INK, 6); ctx.restore(); });
  const hk = clamp((t - wd(31)) / .4);
  if (hk > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(backOut(hk), backOut(hk)); manual(ctx, 0, 0, 420, 300, -.04, clamp((t - wd(32)) / .4)); ctx.restore(); }
  ctx.restore();
} });

// ===== 3. "TIM!" flies like a paper plane and crashes into the manual =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[4] - B[3], 540, 1300, 4, 4);
  buildFloor(ctx, t); timBuilding(ctx, t, 420);
  drawGuy(ctx, Object.assign({ x: 830, y: 1500, s: 620, arms: { L: [-.08, -.72, 1], R: [.08, -.72, -1] }, face: { eyes: 'squint', mouth: t < wd(40) ? 'open' : 'flat', turn: -.5 } }, SANNE));
  const pk = clamp((t - wd(38)) / .55);
  if (pk > 0 && pk < 1) paperPlane(ctx, lerp(760, 460, pk), lerp(1000, 1380, pk) - Math.sin(pk * Math.PI) * 120, .8, Math.PI + .3, 'TIM!');
  if (pk >= 1) { const k2 = clamp((t - wd(38) - .55) / .6); paperPlane(ctx, 460 + k2 * 60, 1390 + k2 * 80, .8, Math.PI + .3 + k2 * 2, 'TIM!'); burst(ctx, 450, 1380, 50 * (1 - k2), 9, '#ffd84a', 2); }
  label(ctx, 'niks', 540, 560, 64, clamp((t - wd(40)) / .2), '#fff', '#3d4660');
  ctx.restore();
} });

// ===== 4. Sanne looks into the camera: "Doet hij dit nou expres?" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900, 2, 5);
  room2(ctx, t, true);
  drawGuy(ctx, Object.assign({ x: 540, y: 2120, s: 1150, face: { eyes: 'half', mouth: 'flat', look: [0, 0], browOne: 1 } }, SANNE));
  questionMark(ctx, 820, 380, 1, clamp((t - wd(42)) / .3), t);
  ctx.restore();
} });

// ===== 5. Blueprint: eyes and ears share one battery; the eyes drain it, the ear lamps dim =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.04, B[6] - B[5], 540, 900, 2, 6);
  blueprintBg(ctx);
  const work = clamp((t - wd(55)) / 1.2);
  brainBattery(ctx, 540, 820, 1.1, 1 - work * .75, work, work * .85, t);
  label(ctx, '1 accu', 540, 1160, 60, clamp((t - wd(54)) / .25), '#1d4e89', '#ffffff');
  label(ctx, 'ogen', 540, 230, 52, clamp((t - wd(49)) / .2), '#1d4e89', '#ffe066');
  label(ctx, 'oren', 880, 360, 52, clamp((t - wd(51)) / .2), '#1d4e89', '#ffe066');
  ctx.restore();
} });

// ===== 6. In the car looking for a house number: the radio goes down =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.04, B[7] - B[6], 540, 1000, 3, 7);
  const vol = 1 - clamp((t - wd(70)) / .5) * .8;
  carScene(ctx, t, vol);
  drawGuy(ctx, { x: 330, y: 1620, s: 620, shadow: false, arms: { L: [-.125, -.375], R: [lerp(.45, .35, vol), -.6, 1] }, headTilt: -.1, face: { eyes: 'squint', mouth: 'flat', look: [-.4, -.6], turn: -.4 } });
  ctx.restore();
} });

// ===== 7. A voice you know well becomes wallpaper and fades into the background =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.04, B[8] - B[7], 540, 1000, 2, 8);
  ctx.fillStyle = '#f4e8d8'; ctx.fillRect(-W, -H, W * 3, H * 3);
  const wk = clamp((t - wd(80)) / 1.0), fade = clamp((t - wd(86)) / .8);
  voiceWallpaper(ctx, wk * (1 - fade * .75), t);
  for (let i = 0; i < 5; i++) { const k = clamp((t - wd(77) - i * .12) / .5) * (1 - wk); if (k > 0) speech(ctx, 300 + (i % 3) * 230, 500 + Math.floor(i / 3) * 200, ['bla', 'bla bla', 'en dan…', 'hè?', 'bla'][i], 40, k, 0); }
  drawGuy(ctx, { x: 540, y: 1600, s: 640, face: { eyes: 'half', mouth: 'flat', look: [0, 1] } });
  label(ctx, 'bekende stem = filter', 540, 300, 52, clamp((t - wd(83)) / .25), '#fff', '#d65a8a');
  ctx.restore();
} });

// ===== 8. Sanne whispers "friet" from the kitchen; Tim is there within a second, half a cabinet still on his arm =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.04, B[9] - B[8], 540, 1300, 3, 9);
  room2(ctx, t, true); kitchenBg(ctx, 620);
  plank(ctx, 220, 1490, 300, 40, .05); screwBag(ctx, 150, 1450, .9, 'B');
  const go = wd(98) - .15, arrived = t > go + .35;
  const whisper = t > wd(94) - .2 && !arrived;
  if (!arrived) frietzak(ctx, 1000, 1250, 1.0, 0);
  drawGuy(ctx, Object.assign({ x: 900, y: 1500, s: 520, arms: { L: arrived ? [-.3, -.62, 1] : whisper ? [-.2, -.8, 1] : [-.125, -.375], R: [.125, -.375] }, prop: (c, k, p) => { if (k === 'L' && arrived) frietzak(c, p[0], p[1] - .08, 1 / 520 * 1.1, -.3); },
    face: { eyes: arrived ? 'wide' : 'half', mouth: t > wd(94) && t < we(97) ? (Math.sin(t * 20) > 0 ? 'o' : 'smile') : 'smile', turn: -.4, browUp: arrived ? 1 : 0 } }, SANNE));
  
  if (!arrived) { const k = clamp((t - go) / .35); const x = lerp(400, 540, easeIn(k)); if (k <= 0) timBuilding(ctx, t, 400); else { drawGuy(ctx, { x, y: 1500, s: 600, lean: .3, legs: { L: [-.25, -.05, -1], R: [.25, -.1, -1] }, face: { eyes: 'wide', mouth: 'o', turn: .6 } }); for (let i = 0; i < 4; i++) line(ctx, x - 160 - i * 40, 1200 + i * 60, x - 60 - i * 40, 1200 + i * 60, 8, 'rgba(255,255,255,.8)'); } }
  else { drawGuy(ctx, { x: 540, y: 1500, s: 600, arms: { L: [-.33, -.55, 1], R: [.32, -.6, 1] }, face: { eyes: 'happy', mouth: 'grin', turn: .5, blush: true } }); halfCabinet(ctx, 540 - .36 * 600, 1500 - .55 * 600, .9, -.3); puff(ctx, 600, 1460, 60, t, '#f3efe6', 3, clamp(1 - (t - go - .35) * 2)); }
  ctx.restore();
} });
