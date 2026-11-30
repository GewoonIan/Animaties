// ---------- shot list: "Waarom vindt zij het altijd wél?" (Tim + Sanne, de schaar in de la) ----------
// Real-world scale: Tim s=620 = 1.8 m, counter 0.9 m, drawer 50 cm. Close-ups look straight down into the same drawer.
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(4) - .1, wd(10) - .1, wd(23) - .1, wd(29) - .1, wd(37) - .1, wd(41) - .1, wd(54) - .1, wd(70) - .1, wd(77) - .1, VO_DUR + .6];
const F = KITCHEN.floor, GS = 620; // floor, person size
const DX = 540; // the drawer in use (idx 2)
const handScissors = (c, k, p) => { if (k === 'R') { const L = .2, a = -1.25; scissors(c, p[0] + Math.cos(a) * L * .3, p[1] + Math.sin(a) * L * .3, L, a, .25); } };
function walkLegs(ph, amp = 1) {
  const a = Math.sin(ph), b = Math.sin(ph + Math.PI);
  return { L: [-.045 + a * .07 * amp, -Math.max(0, Math.cos(ph)) * .05 * amp, -1], R: [.045 + b * .07 * amp, -Math.max(0, Math.cos(ph + Math.PI)) * .05 * amp, -1] };
}
// body-unit target of a world point for a person standing at (x, F) with size s (flip aware)
const toBody = (px, py, x, s, flip = 1) => [(px - x) / s * flip, (py - F) / s];

// ===== 0a. Tim stares into the open drawer =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.15, B[1] - B[0], 620, 1050, 3, 1);
  const xy = kitchen2(ctx, t, { open: { idx: 2, pull: 1 } });
  drawGuy(ctx, { x: 760, y: F, s: GS, headTilt: -.25, arms: { L: [-.13, -.42], R: [.125, -.375] }, face: { eyes: 'normal', mouth: 'flat', look: [-.6, 1], turn: -.5, browAng: -.2 } });
  ctx.restore();
} });

// ===== 0b. His view: the scissors are right in front of him =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 1000, 2, 2);
  const xy = drawerTop(ctx, 540, 1000, 820, t);
  const hk = clamp((t - wd(5)) / .3);
  if (hk > 0) { const [sx, sy] = xy(...SCISSORS_UV); ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#ffd84a'; ctx.setLineDash([24, 14]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.ellipse(sx + 40, sy - 10, 240 * backOut(hk), 120 * backOut(hk), -.35, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore();
} });

// ===== 1. Searching: rummaging in the drawer, under the sofa, in the fridge =====
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  ctx.save();
  const phase = t < wd(16) - .1 ? 0 : t < wd(19) - .1 ? 1 : 2;
  const qk = clamp((t - B[2]) / (B[3] - B[2]));
  if (phase === 0) {
    cam(ctx, lt, 1.0, 1.04, 1, 540, 1000, 3, 3);
    const xy = drawerTop(ctx, 540, 1000, 820, t, { jiggle: 1 });
    // his two hands rummage inside the drawer (arms come from the bottom of the frame, i.e. from him)
    const h1 = xy(.3 + Math.sin(t * 9) * .12, .45 + Math.cos(t * 7) * .15), h2 = xy(.7 + Math.cos(t * 8) * .12, .55 + Math.sin(t * 10) * .15);
    reachArm(ctx, 300, H + 60, h1[0], h1[1], GUY.jacket); reachArm(ctx, 780, H + 60, h2[0], h2[1], GUY.jacket);
  } else if (phase === 1) {
    underSofa(ctx, t, clamp((t - wd(16) + .1) / .4));
  } else {
    ctx.fillStyle = '#eef0e6'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#b8c4b0'; ctx.fillRect(-200, F, W + 400, 800); line(ctx, -200, F, W + 200, F, 6);
    fridge2(ctx, 600, F, t, true);
    drawGuy(ctx, { x: 340, y: F, s: GS, lean: -.06, arms: { L: [-.125, -.375], R: [.33, -.7, 1] }, face: { eyes: 'wide', mouth: 'o', look: [1, -.2], turn: .5 } });
  }
  questionMark(ctx, 860, 340, .6 + qk * .7, 1, t);
  ctx.restore();
} });

// ===== 2. "Sanne! Hebben wíj nog een schaar?" =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[4] - B[3], 640, 1000, 6, 4);
  kitchen2(ctx, t, { open: { idx: 2, pull: 1 } });
  drawGuy(ctx, { x: 790, y: F, s: GS, arms: GP.cheer, headTilt: Math.sin(t * 8) * .05, face: { eyes: 'squint', mouth: 'open', turn: -.5 } });
  speech(ctx, 640, 420, 'Sanne!?', 70, clamp((t - wd(23)) / .2), 1);
  ctx.restore();
} });

// ===== 3. Sanne walks up, looks into the same drawer, one second, found =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const tReach = wd(36) - .45, tFound = wd(36) - .05;
  ctx.save(); const zk = ease(clamp((t - wd(31)) / .8)); ctx.translate(540, 960); ctx.scale(lerp(1, 1.22, zk), lerp(1, 1.22, zk)); ctx.translate(-lerp(540, 520, zk), -lerp(960, 980, zk));
  const found = t > tFound;
  const xy = kitchen2(ctx, t, { open: { idx: 2, pull: 1, scissors: !found } });
  // Tim waits on the right, arms crossed
  drawGuy(ctx, { x: 900, y: F, s: GS, arms: { L: [.07, -.54, 1], R: [-.07, -.52, -1] }, face: found ? { eyes: 'wide', mouth: 'o', look: [-1, 0], turn: -.4, browUp: 1 } : { eyes: 'half', mouth: 'flat', look: [-1, .2], turn: -.4 } });
  // Sanne walks in from the left and stops beside the drawer
  const walk = clamp((t - B[4]) / .8); const sx = lerp(-150, 370, easeOut(walk));
  const reach = clamp((t - tReach) / .2) * (found ? 0 : 1);
  const target = toBody(xy[0] - 10, xy[1], sx, 560);
  const arms = found ? { L: [-.125, -.375], R: [.24, -.92, 1] } : reach > 0 ? { L: [-.125, -.375], R: [lerp(.125, target[0], reach), lerp(-.375, target[1], reach), 1] } : { L: [-.125, -.375], R: [.125, -.375] };
  drawGuy(ctx, Object.assign({ x: sx, y: F, s: 560, legs: walk < 1 ? walkLegs(t * 12) : null, headTilt: walk >= 1 && !found ? .22 : 0, arms, prop: found ? handScissors : null,
    face: found ? { eyes: 'happy', mouth: 'smile' } : { eyes: 'normal', mouth: 'flat', look: walk >= 1 ? [1, 1] : [1, 0], turn: .4 } }, SANNE));
  if (t > wd(34) - .05 && !found) label(ctx, '1 seconde', 540, 640, 54, clamp((t - wd(34)) / .25), '#fff', '#2f63c9');
  if (found) { for (let i = 0; i < 6; i++) sparkle(ctx, 470 + Math.cos(i * 1.1 + t * 3) * 110, 940 + Math.sin(i * 1.7 + t * 3) * 80, 26, clamp(1.2 - (t - tFound) * .8)); label(ctx, 'gevonden!', 540, 640, 58, clamp((t - tFound) / .2), '#fff', '#3fa35b'); }
  ctx.restore();
} });

// ===== 4. "Wacht. Heeft Sanne superkrachten?" =====
function cape(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-.09, -.66); ctx.lineTo(.09, -.66); ctx.quadraticCurveTo(.25 + Math.sin(t * 9) * .03, -.3, .22 + Math.sin(t * 7) * .05, -.08); ctx.lineTo(-.22 - Math.sin(t * 8) * .05, -.08); ctx.quadraticCurveTo(-.25, -.3, -.09, -.66); ctx.closePath(); fillStroke(ctx, '#e24b4b', .013); ctx.restore(); }
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[6] - B[5], 540, 900, 3, 5);
  kitchen2(ctx, t, {});
  const sup = t > wd(40) - .1;
  if (sup) { ctx.save(); ctx.globalAlpha = clamp((t - wd(40) + .1) / .2); cape(ctx, 790, F - 20, 560, t); ctx.restore(); }
  drawGuy(ctx, Object.assign({ x: 790, y: F - 20, s: 560, arms: sup ? { L: [-.18, -.47, 1], R: [.18, -.47, -1] } : { L: [-.125, -.375], R: [.24, -.92, 1] }, prop: sup ? null : handScissors, face: { eyes: 'happy', mouth: 'smile' } }, SANNE));
  if (sup) for (let i = 0; i < 5; i++) sparkle(ctx, 790 + Math.cos(i * 1.3 + t * 2) * 220, 1150 + Math.sin(i * 2.1 + t * 2) * 220, 26, clamp(Math.sin(t * 5 + i) + .4));
  const mk = clamp((t - wd(38)) / .4);
  if (mk > 0) { const my = F - 20 - .835 * 560; circle(ctx, 790, my, 150); ctx.fillStyle = 'rgba(190,230,255,.3)'; ctx.fill(); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a24a'; ctx.stroke(); line(ctx, 680, my + 110, 470, my + 330, 34); line(ctx, 680, my + 110, 470, my + 330, 20, '#5a4632'); }
  drawGuy(ctx, { x: 250, y: 2100, s: 1150, face: { eyes: sup ? 'wide' : 'half', mouth: sup ? 'o' : 'flat', look: [0, 0], browOne: sup ? 0 : 1, browUp: sup ? 1 : 0 } });
  ctx.restore();
} });

// ===== 5. Research: women remember slightly better where things are (warm) =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[7] - B[6], 540, 900, 3, 6);
  ctx.fillStyle = '#fff1dc'; ctx.fillRect(-W, -H, W * 3, H * 3);
  barChart(ctx, 540, 1050, 620, clamp((t - wd(46)) / .5), clamp((t - wd(46) - .15) / .5), t);
  label(ctx, 'onderzoek', 540, 300, 56, clamp((t - wd(42)) / .25), '#fff', '#2f63c9');
  label(ctx, 'gemiddeld iets beter', 690, 1150 - 620 * .7 - 120, 44, clamp((t - wd(47)) / .3), INK, '#ffe066');
  drawGuy(ctx, { x: 180, y: 1620, s: 420, face: { eyes: 'normal', mouth: 'flat', look: [1, -.6] } });
  drawGuy(ctx, Object.assign({ x: 900, y: 1620, s: 420, arms: { L: [-.125, -.375], R: [.24, -.92, 1] }, prop: handScissors, face: { eyes: 'happy', mouth: 'smile', look: [-1, -.3] } }, SANNE));
  ctx.restore();
  grade2(ctx, 'warm', t);
} });

// ===== 6. "Niet hier": in his view the scissors fade out =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[8] - B[7], 540, 1000, 2, 7);
  const fk = clamp((t - wd(62)) / .4), fade = clamp((t - wd(64)) / .6);
  const xy = drawerTop(ctx, 540, 1000, 820, t, { scissorsAlpha: 1 - fade * .92 });
  const [sx, sy] = xy(...SCISSORS_UV); notHere(ctx, sx + 30, sy - 10, 210, fk * (1 - fade * .3));
  if (fk > 0) speech(ctx, 540, 380, 'niet hier', 64, fk, 0);
  ctx.restore();
  grade2(ctx, 'warm', t);
} });

// ===== 7. Whoever tidies up knows where it is: Sanne sorts the drawer =====
const CELLS = [[.17, .25], [.5, .25], [.83, .25], [.17, .75], [.5, .75], [.83, .75]];
const ITEM_CELL = [1, 3, 4, 4, 5, 3, 1, 5, 2, 5]; // drawer item -> organizer cell
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[9] - B[8], 540, 1000, 2, 8);
  const k = (i) => clamp((t - wd(71) - i * .12) / .35);
  const sk = clamp((t - wd(70) - .1) / .35);
  const xy = drawerTop(ctx, 540, 1000, 820, t, { organizer: true,
    itemPos: (i, u, v) => { const c = CELLS[ITEM_CELL[i]]; const kk = easeOut(k(i)); return [lerp(u, c[0] + ((i * 37) % 10 - 5) * .012, kk), lerp(v, c[1] + ((i * 53) % 10 - 5) * .015, kk)]; },
    scissorsUV: [lerp(SCISSORS_UV[0], CELLS[0][0] + .05, easeOut(sk)), lerp(SCISSORS_UV[1], CELLS[0][1], easeOut(sk))], scissorsRot: lerp(-.35, 0, sk) });
  // her hand guides the last item in
  const cur = Math.min(9, Math.floor(clamp((t - wd(71)) / (.12 * 10 + .35)) * 10));
  const c = CELLS[ITEM_CELL[cur]]; const [hx, hy] = xy(c[0] + .05, c[1] + .05);
  reachArm(ctx, 760, H + 60, hx, hy, '#d65a8a');
  label(ctx, 'vaste plek', 540, 330, 62, clamp((t - wd(74)) / .25), '#fff', '#2f63c9');
  ctx.restore();
} });

// ===== 8. Payoff: "Zie je, ik had hem bijna." / "Bij Sanne." =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  const zk = ease(clamp((t - wd(92) + .2) / .5));
  ctx.save(); const z = lerp(1.0, 1.35, zk); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-lerp(540, 760, zk), -lerp(1000, 1100, zk));
  kitchen2(ctx, t, {});
  const handed = t > wd(80) && t < wd(92) - .1;
  drawGuy(ctx, { x: 320, y: F, s: GS, arms: handed ? { L: [-.125, -.375], R: [.24, -.92, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, prop: handed ? handScissors : null,
    face: { eyes: 'happy', mouth: t > wd(84) ? 'grin' : 'smile', turn: .5 } });
  drawGuy(ctx, Object.assign({ x: 760, y: F, s: 600, arms: handed ? { L: [-.125, -.375], R: [.125, -.375] } : { L: [-.125, -.375], R: [.24, -.92, 1] }, prop: handed ? null : handScissors,
    face: { eyes: 'half', mouth: t > wd(92) ? 'smile' : 'flat', browOne: t > wd(83) ? 1 : 0, turn: -.4 } }, SANNE));
  if (t > wd(80) + .2 && t < wd(92) - .2) speech(ctx, 360, 700, 'zie je, ik had hem bijna!', 40, clamp((t - wd(80) - .2) / .2), 1);
  if (zk > .5) for (let i = 0; i < 4; i++) sparkle(ctx, 760 + Math.cos(i * 1.6 + t * 2) * 170, 1000 + Math.sin(i * 1.6 + t * 2) * 150, 24, clamp(Math.sin(t * 6 + i) + .5));
  ctx.restore();
} });
