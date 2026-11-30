// ---------- shot list: "Waarom vindt zij het altijd wél?" (Tim + Sanne, de schaar in de la) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(10) - .1, wd(23) - .1, wd(29) - .1, wd(37) - .1, wd(41) - .1, wd(54) - .1, wd(70) - .1, wd(77) - .1, VO_DUR];
const scissorsProp = (c, k, p) => { if (k === 'R') scissors(c, p[0], p[1] - .02, 1 / 520 * 1.1, -1.2, .1); };

// ===== 0. Hook: Tim stares into the drawer; the scissors are right there =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[1] - B[0], 540, 1100, 3, 1);
  kitchen(ctx, t);
  drawGuy(ctx, { x: 540, y: 1180, s: 760, shadow: false, arms: { L: [-.2, -.42, -1], R: [.2, -.42, 1] }, headTilt: .15, face: { eyes: 'normal', mouth: 'flat', look: [0, 1], browAng: -.2 } });
  drawer(ctx, 540, 1350, 760, 1.15, t);
  const hk = clamp((t - wd(5)) / .3);
  if (hk > 0) { ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#ffd84a'; ctx.setLineDash([24, 14]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.ellipse(540, 1350 - 260 * 1.15 * .48, 230 * backOut(hk), 110 * backOut(hk), -.3, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore();
} });

// ===== 1. Searching everywhere: drawer, under the sofa, in the fridge =====
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1000, 4, 2);
  const phase = t < wd(16) - .1 ? 0 : t < wd(19) - .1 ? 1 : 2;
  const qk = clamp((t - B[1]) / (B[2] - B[1]));
  if (phase === 0) {
    kitchen(ctx, t);
    drawGuy(ctx, { x: 540, y: 1180, s: 700, shadow: false, arms: { L: [-.22, -.4 + Math.sin(t * 20) * .04, -1], R: [.22, -.4 + Math.cos(t * 20) * .04, 1] }, face: { eyes: 'wide', mouth: 'wavy', look: [0, 1] } });
    drawer(ctx, 540, 1350, 760, 1.1, t, { fly: i => { const ph = ((t * 2.2 + i * .13) % 1); return i % 3 ? [0, 0, 0] : [Math.sin(i) * 300 * ph, -600 * ph + 900 * ph * ph, ph * 9]; } });
  } else if (phase === 1) {
    ctx.fillStyle = '#e9d6b8'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1300, W + 400, 800); line(ctx, -200, 1300, W + 200, 1300, 6);
    sofa(ctx, 540, 1300, 1.1);
    drawGuy(ctx, { x: 540, y: 1560, s: 560, lean: Math.PI / 2 * .0, squash: .7, arms: { L: [-.3, -.2, -1], R: [.3, -.2, 1] }, face: { eyes: 'squint', mouth: 'wavy' } });
    for (let i = 0; i < 3; i++) puff(ctx, 300 + i * 240, 1300, 40, t, '#e9e2d6', i + 5, .8);
  } else {
    kitchen(ctx, t); fridge(ctx, 700, 1500, 1.0, t, true);
    drawGuy(ctx, { x: 330, y: 1560, s: 600, arms: { L: [-.125, -.375], R: [.3, -.62, 1] }, face: { eyes: 'wide', mouth: 'o', look: [1, -.2], turn: .5 } });
  }
  questionMark(ctx, 820, 360, .6 + qk * .7, 1, t);
  ctx.restore();
} });

// ===== 2. "Sanne! Hebben wíj nog een schaar?" =====
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.1, B[3] - B[2], 540, 900, 6, 3);
  kitchen(ctx, t);
  drawer(ctx, 300, 1180, 560, .8, t);
  drawGuy(ctx, { x: 620, y: 1640, s: 760, arms: GP.cheer, headTilt: Math.sin(t * 8) * .05, face: { eyes: 'squint', mouth: 'open', turn: -.5 } });
  speech(ctx, 640, 380, 'Sanne!?', 70, clamp((t - wd(23)) / .2), -1);
  ctx.restore();
} });

// ===== 3. Sanne looks in the same drawer: one second, found =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[4] - B[3], 540, 1000, 3, 4);
  kitchen(ctx, t);
  const found = t > wd(36) - .05;
  const walk = clamp((t - B[3]) / .7);
  const sx = lerp(1250, 640, easeOut(walk));
  drawGuy(ctx, { x: 200, y: 1640, s: 560, arms: { L: [-.125, -.375], R: [.15, -.6, 1] }, face: found ? { eyes: 'wide', mouth: 'o', look: [1, 0], turn: .4, browUp: 1 } : { eyes: 'half', mouth: 'flat', look: [1, .2], turn: .4 } });
  const arms = found ? { L: [-.125, -.375], R: [.22, -.92, 1] } : { L: [-.125, -.375], R: [.125, -.375] };
  drawGuy(ctx, Object.assign({ x: sx, y: 1240, s: 560, shadow: false, legs: walk < 1 ? walkLegs(t * 12) : null, arms, prop: found ? scissorsProp : null,
    face: found ? { eyes: 'happy', mouth: 'smile' } : { eyes: 'normal', mouth: 'flat', look: [0, 1] } }, SANNE));
  drawer(ctx, 640, 1380, 700, 1.0, t, { scissors: !found });
  const ck = clamp((t - wd(34)) / .25);
  if (ck > 0 && !found) label(ctx, '1 seconde', 640, 330, 60, ck, '#fff', '#2f63c9');
  if (found) { for (let i = 0; i < 6; i++) sparkle(ctx, 640 + 160 + Math.cos(i * 1.1 + t * 3) * 120, 560 + Math.sin(i * 1.7 + t * 3) * 90, 30, clamp(1.2 - (t - wd(36)) * .8)); label(ctx, 'gevonden!', 640, 330, 64, clamp((t - wd(36)) / .2), '#fff', '#3fa35b'); }
  ctx.restore();
} });
function walkLegs(ph, amp = 1) {
  const a = Math.sin(ph), b = Math.sin(ph + Math.PI);
  return { L: [-.045 + a * .07 * amp, -Math.max(0, Math.cos(ph)) * .05 * amp, -1], R: [.045 + b * .07 * amp, -Math.max(0, Math.cos(ph + Math.PI)) * .05 * amp, -1] };
}

// ===== 4. "Wacht. Heeft Sanne superkrachten?" =====
function cape(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-.09, -.66); ctx.lineTo(.09, -.66); ctx.quadraticCurveTo(.25 + Math.sin(t * 9) * .03, -.3, .22 + Math.sin(t * 7) * .05, -.08); ctx.lineTo(-.22 - Math.sin(t * 8) * .05, -.08); ctx.quadraticCurveTo(-.25, -.3, -.09, -.66); ctx.closePath(); fillStroke(ctx, '#e24b4b', .013); ctx.restore(); }
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900, 3, 5);
  kitchen(ctx, t);
  const sup = t > wd(40) - .1;
  if (sup) { ctx.save(); ctx.globalAlpha = clamp((t - wd(40) + .1) / .2); cape(ctx, 790, 1240, 480, t); ctx.restore(); }
  drawGuy(ctx, Object.assign({ x: 790, y: 1240, s: 480, shadow: false, arms: sup ? { L: [-.18, -.47, 1], R: [.18, -.47, -1] } : { L: [-.125, -.375], R: [.15, -.6, 1] }, prop: sup ? null : scissorsProp,
    face: { eyes: 'happy', mouth: 'smile' } }, SANNE));
  if (sup) for (let i = 0; i < 5; i++) sparkle(ctx, 790 + Math.cos(i * 1.3 + t * 2) * 200, 800 + Math.sin(i * 2.1 + t * 2) * 200, 26, clamp(Math.sin(t * 5 + i) + .4));
  const mk = clamp((t - wd(38)) / .4);
  if (mk > 0) { const my = 830; circle(ctx, 790, my, 150); ctx.fillStyle = 'rgba(190,230,255,.3)'; ctx.fill(); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a24a'; ctx.stroke(); line(ctx, 680, my + 110, 470, my + 330, 34); line(ctx, 680, my + 110, 470, my + 330, 20, '#5a4632'); }
  drawGuy(ctx, { x: 250, y: 2050, s: 1150, face: { eyes: sup ? 'wide' : 'half', mouth: sup ? 'o' : 'flat', look: [0, 0], browOne: sup ? 0 : 1, browUp: sup ? 1 : 0 } });
  ctx.restore();
} });

// ===== 5. Research: women remember slightly better where things are (warm) =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 900, 3, 6);
  ctx.fillStyle = '#fff1dc'; ctx.fillRect(-W, -H, W * 3, H * 3);
  barChart(ctx, 540, 1050, 620, clamp((t - wd(46)) / .5), clamp((t - wd(46) - .15) / .5), t);
  label(ctx, 'onderzoek', 540, 300, 56, clamp((t - wd(42)) / .25), '#fff', '#2f63c9');
  label(ctx, 'gemiddeld iets beter', 690, 1150 - 620 * .7 - 120, 44, clamp((t - wd(47)) / .3), INK, '#ffe066');
  drawGuy(ctx, { x: 180, y: 1620, s: 420, face: { eyes: 'normal', mouth: 'flat', look: [1, -.6] } });
  drawGuy(ctx, Object.assign({ x: 900, y: 1620, s: 420, arms: { L: [-.125, -.375], R: [.15, -.6, 1] }, prop: scissorsProp, face: { eyes: 'happy', mouth: 'smile', look: [-1, -.3] } }, SANNE));
  ctx.restore();
  grade2(ctx, 'warm', t);
} });

// ===== 6. "Niet hier": his brain filters the scissors out =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[7] - B[6], 540, 1000, 3, 7);
  ctx.fillStyle = '#fff1dc'; ctx.fillRect(-W, -H, W * 3, H * 3);
  const fk = clamp((t - wd(62)) / .4); // "niet"
  const fade = clamp((t - wd(64)) / .6); // "kijkt ... overheen"
  drawer(ctx, 540, 1280, 820, 1.1, t, { scissorsAlpha: 1 - fade * .92 });
  notHere(ctx, 540, 1280 - 260 * 1.1 * .48, 200, fk * (1 - fade * .3));
  // thought bubble from Tim
  drawGuy(ctx, { x: 160, y: 2020, s: 1000, face: { eyes: 'half', mouth: 'flat', look: [1, -1], turn: .4 } });
  if (fk > 0) { for (const [cx, cy, r] of [[330, 1080, 20], [370, 1010, 30]]) { circle(ctx, cx, cy, r); fillStroke(ctx, '#fff', 5); } speech(ctx, 480, 880, 'niet hier', 56, fk, 0); }
  ctx.restore();
  grade2(ctx, 'warm', t);
} });

// ===== 7. Whoever tidies up, knows where it is =====
const SLOTS = [['schaar', '#ff7a1a'], ['sleutels', '#e8b830'], ['batterij', '#2a2530'], ['tape', '#e8d9a8']];
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[8] - B[7], 540, 1000, 3, 8);
  kitchen(ctx, t);
  rrect(ctx, 60, 680, 960, 260, 14); fillStroke(ctx, '#ffffff', 7);
  SLOTS.forEach(([name, col], i) => { const x = 180 + i * 240; rrect(ctx, x - 100, 700, 200, 160, 10); fillStroke(ctx, '#f4efe4', 5); text(ctx, name, x, 900, 32, INK, INK, 0);
    const k = clamp((t - wd(71) - i * .3) / .45); const sx = 640, sy = 1100;
    if (k > 0) { ctx.save(); ctx.setLineDash([12, 10]); ctx.lineWidth = 5; ctx.strokeStyle = '#2f63c9'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + x) / 2, 600, x, 780); ctx.stroke(); ctx.restore();
      const px = lerp(sx, x, easeOut(k)), py = lerp(sy, 780, easeOut(k)) - Math.sin(k * Math.PI) * 200;
      if (i === 0) scissors(ctx, px, py, .6, -.3); else junk(ctx, [5, 2, 1][i - 1], px, py, .9, k * 6); } });
  drawGuy(ctx, Object.assign({ x: 640, y: 1640, s: 560, arms: { L: [-.125, -.375], R: [.25, -.85 + Math.sin(t * 12) * .03, 1] }, face: { eyes: 'happy', mouth: 'smile', turn: -.3 } }, SANNE));
  label(ctx, 'vaste plek', 540, 340, 62, clamp((t - wd(74)) / .25), '#fff', '#2f63c9');
  ctx.restore();
} });

// ===== 8. Payoff: "Zie je, ik had hem bijna." / "Bij Sanne." =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const zk = ease(clamp((t - wd(92) + .2) / .5));
  ctx.save(); const z = lerp(1.0, 1.35, zk); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-lerp(540, 760, zk), -lerp(1000, 1150, zk));
  kitchen(ctx, t);
  const handed = t > wd(80) && t < wd(92) - .1;
  drawGuy(ctx, { x: 320, y: 1640, s: 600, arms: handed ? { L: [-.125, -.375], R: [.22, -.62, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, prop: handed ? scissorsProp : null,
    face: { eyes: 'happy', mouth: t > wd(84) ? 'grin' : 'smile', turn: .5 } });
  drawGuy(ctx, Object.assign({ x: 760, y: 1640, s: 600, arms: handed ? { L: [-.125, -.375], R: [.125, -.375] } : { L: [-.125, -.375], R: [-.15, -.6, -1] }, prop: handed ? null : scissorsProp,
    face: { eyes: 'half', mouth: t > wd(92) ? 'smile' : 'flat', browOne: t > wd(83) ? 1 : 0, turn: -.4 } }, SANNE));
  if (t > wd(80) + .2 && t < wd(92) - .2) speech(ctx, 360, 640, 'zie je, ik had hem bijna!', 40, clamp((t - wd(80) - .2) / .2), 1);
  if (zk > .5) for (let i = 0; i < 4; i++) sparkle(ctx, 760 + Math.cos(i * 1.6 + t * 2) * 170, 980 + Math.sin(i * 1.6 + t * 2) * 150, 24, clamp(Math.sin(t * 6 + i) + .5));
  ctx.restore();
} });
