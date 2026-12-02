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
// ---------- helpers for the new hook / ending ----------
function burstBg(ctx, t, c1, c2, cx, cy, spin) {
  ctx.fillStyle = c1; ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * spin); ctx.fillStyle = c2;
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2600, i * TAU / 18, (i + .5) * TAU / 18); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  const g = ctx.createRadialGradient(cx, cy, 120, cx, cy, 1300); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
}
function drawEar(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(8, 0, 34, 54, 0, 0, TAU); fillStroke(ctx, '#ffffff', 7); ctx.beginPath(); ctx.arc(8, -4, 18, -2.2, 1.9); ctx.lineWidth = 6; ctx.strokeStyle = '#e8a0a8'; ctx.stroke(); ctx.restore(); }
// little wooden door over the ear, hinged on its right edge. open: 0 shut .. 1 swung wide open
function earDoor(ctx, x, y, s, open, sign = 0, t = 0) {
  ctx.save(); ctx.translate(x + 46 * s, y); ctx.scale(s, s);
  const w = Math.cos(open * Math.PI * .8); ctx.save(); ctx.scale(Math.abs(w) < .06 ? .06 * Math.sign(w || 1) : w, 1);
  ctx.beginPath(); ctx.moveTo(0, 64); ctx.lineTo(-92, 64); ctx.lineTo(-92, -28); ctx.quadraticCurveTo(-92, -74, -46, -74); ctx.quadraticCurveTo(0, -74, 0, -28); ctx.closePath(); fillStroke(ctx, w > 0 ? '#c0844a' : '#9a6636', 6);
  line(ctx, -46, -62, -46, 56, 3, 'rgba(0,0,0,.22)'); line(ctx, -84, -10, -8, -10, 3, 'rgba(0,0,0,.18)');
  circle(ctx, -76, 8, 8); fillStroke(ctx, '#ffd84a', 3); ctx.restore();
  for (const hy of [-40, 40]) { rrect(ctx, -6, hy - 10, 12, 20, 3); fillStroke(ctx, '#8a8f99', 3); }
  if (sign > 0) { // "NIET STOREN" tag swinging from the knob
    ctx.save(); ctx.translate(-76, 8); ctx.rotate(Math.sin(t * 9) * .25 * Math.max(0, 1 - sign * 1.2) + .05); ctx.scale(backOut(clamp(sign * 3)), backOut(clamp(sign * 3)));
    line(ctx, 0, 0, -20, 46, 3); line(ctx, 0, 0, 20, 46, 3);
    rrect(ctx, -80, 46, 160, 62, 10); fillStroke(ctx, '#ffffff', 5); text(ctx, 'NIET', 0, 70, 24, '#d8443a', INK, 0); text(ctx, 'STOREN', 0, 96, 24, '#d8443a', INK, 0);
    ctx.restore();
  }
  ctx.restore();
}
function tapeMeasure(ctx, x0, y0, x1, y1, k) {
  if (k <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0) * k;
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
  rrect(ctx, 0, -22, L, 44, 4); fillStroke(ctx, '#ffd23a', 5);
  for (let d = 12; d < L - 6; d += 14) line(ctx, d, -22, d, d % 56 < 14 ? -4 : -12, 3);
  if (L > 200) { ctx.save(); ctx.translate(L / 2, 10); if (Math.cos(a) < 0) ctx.rotate(Math.PI); text(ctx, '1 METER', 0, 0, 24, INK, INK, 0); ctx.restore(); }
  rrect(ctx, L - 6, -28, 14, 56, 3); fillStroke(ctx, '#8a8f99', 4);
  ctx.restore();
  ctx.save(); ctx.translate(x0, y0); rrect(ctx, -56, -56, 112, 112, 26); fillStroke(ctx, '#d8443a', 7); circle(ctx, 0, 0, 26); fillStroke(ctx, '#f4f1ea', 5); ctx.restore();
}
function binBag(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-90, 20, -86, 120); ctx.quadraticCurveTo(-80, 200, 0, 200); ctx.quadraticCurveTo(80, 200, 86, 120); ctx.quadraticCurveTo(90, 20, 12, 0); ctx.closePath(); fillStroke(ctx, '#2a2d36', 6);
  ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(-30, -26); ctx.lineTo(-4, -12); ctx.lineTo(4, -30); ctx.lineTo(12, 2); fillStroke(ctx, '#2a2d36', 5);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ellipse(ctx, -40, 90, 12, 44, .2); ctx.fill();
  for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.beginPath(); for (let j = 0; j <= 10; j++) { const yy = 60 - ph * 160 - j * 9, xx = (i - 1) * 60 + Math.sin(j * .9 + t * 6 + i) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 6; ctx.strokeStyle = '#7cc84a'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function tumbleweed(ctx, x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.lineWidth = 5; ctx.strokeStyle = '#9a7040'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(Math.cos(i) * r * .15, Math.sin(i * 1.7) * r * .15, r * (.6 + (i % 3) * .15), r * (.35 + (i % 2) * .25), i * .7, 0, TAU); ctx.stroke(); } ctx.lineWidth = 2.5; ctx.strokeStyle = '#6a4a28'; circle(ctx, 0, 0, r); ctx.stroke(); ctx.restore(); }
function stopwatch(ctx, x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -16, -112, 32, 26, 6); fillStroke(ctx, '#8a8f99', 5); circle(ctx, 0, 0, 90); fillStroke(ctx, '#ffffff', 8); for (let i = 0; i < 12; i++) { const q = i * TAU / 12; line(ctx, Math.sin(q) * 70, -Math.cos(q) * 70, Math.sin(q) * 80, -Math.cos(q) * 80, 4); } line(ctx, 0, 0, Math.sin(a) * 62, -Math.cos(a) * 62, 7, '#d8443a'); circle(ctx, 0, 0, 9); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
function clipboard(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -60, -80, 120, 160, 8); fillStroke(ctx, '#b88a5a', 5); rrect(ctx, -48, -64, 96, 136, 4); fillStroke(ctx, '#ffffff', 3); rrect(ctx, -22, -88, 44, 18, 5); fillStroke(ctx, '#8a8f99', 3); ctx.beginPath(); ctx.moveTo(-36, 50); ctx.lineTo(-14, 20); ctx.lineTo(6, 34); ctx.lineTo(34, -30); ctx.lineWidth = 4; ctx.strokeStyle = '#d8443a'; ctx.stroke(); text(ctx, '?', 20, -36, 30, INK, INK, 0); ctx.restore(); }
// close-up of Tim's head with the ear (head centre hx,hy, radius r); returns the ear position
function timCloseUp(ctx, t, hx, hy, r, face) {
  const s = r / .158; drawGuy(ctx, { x: hx, y: hy + .835 * s, s, shadow: false, face });
  const ex = hx + r * 1.02, ey = hy + r * .06; drawEar(ctx, ex, ey, r / 240 * 1.45); return [ex, ey];
}
function buildFloor(ctx, t) { room2(ctx, t, true); plank(ctx, 220, 1490, 300, 40, .05); plank(ctx, 860, 1480, 320, 46, -.08); plank(ctx, 760, 1440, 260, 40, .1); kitBox(ctx, 870, 1400, .8); screwBag(ctx, 150, 1450, .9, 'B'); screwBag(ctx, 250, 1460, .9, 'C'); }

// ===== 0. Hook: close-up. A tape measure shows 1 metre between them; her question flies to his ear, a little door slams shut: BONK =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const slam = wd(9) + .02, hitT = wd(10) + .02;
  const hit = t > hitT ? Math.max(0, 1 - (t - hitT) / .35) : 0, sl = t > slam ? Math.max(0, 1 - (t - slam) / .2) : 0;
  ctx.save(); const [sx, sy] = shake(t, 26 * hit + 8 * sl, 3); ctx.translate(sx, sy);
  const z = 1 + lt * .025 + .06 * hit; ctx.translate(540, 800); ctx.scale(z, z); ctx.translate(-540, -800);
  burstBg(ctx, t, '#ff7aa8', '#ffa8c8', 560, 760, .3);
  // Sanne (right), talking towards him
  const ss = 1050; drawGuy(ctx, Object.assign({ x: 965, y: 560 + .835 * ss, s: ss, shadow: false, arms: { L: [-.2, -.55, 1], R: [.125, -.375] }, face: { eyes: 'normal', mouth: lt < 2.35 && Math.sin(t * 20) > 0 ? 'open' : 'smile', turn: -.55, look: [-1, .3] } }, SANNE));
  // Tim (left) in his own bubble of focus
  const [ex, ey] = timCloseUp(ctx, t, 290, 800, 240, { eyes: 'half', mouth: 'flat', look: [-.7, .8], turn: -.35, browAng: -.2 });
  // tape measure: 1 metre between her and his ear
  const tk = t < 1.3 ? easeOut(clamp((t - wd(2) + .05) / .3)) : 1 - easeIn(clamp((t - 1.3) / .15));
  tapeMeasure(ctx, 840, 990, ex + 50, ey + 70, tk);
  if (t > wd(3) && t < 1.4) label(ctx, '1 METER', 700, 1130, 62, clamp((t - wd(3)) / .15), '#fff', '#d8443a');
  // the door on his ear
  const open = t < slam ? 1 : 1 - easeOut(clamp((t - slam) / .1));
  earDoor(ctx, ex + 10, ey, 1.55, open, t > slam ? clamp((t - slam) / .5) : 0, t);
  // her question flies at the ear and bonks off the door
  const q0 = wd(6) - .05, qk = clamp((t - q0) / (hitT - q0));
  if (t > q0) {
    let x, y, rot = 0, a = 1, sc = backOut(clamp((t - q0) / .15));
    if (t < hitT) { const u = easeIn(qk); x = lerp(lerp(860, 700, u), lerp(700, ex + 120, u), u); y = lerp(lerp(560, 420, u), lerp(420, ey - 30, u), u); }
    else { const u = clamp((t - hitT) / .7); x = ex + 120 + u * 160; y = ey - 30 - Math.sin(u * Math.PI) * 120 + u * u * 500; rot = u * 4; a = 1 - clamp((u - .6) / .4); sc *= 1 - .25 * Math.sin(clamp((t - hitT) / .12) * Math.PI); }
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); speech(ctx, 0, 0, 'vuilnis buiten?', 50, 1, 1); ctx.restore();
  }
  if (hit > 0) { burst(ctx, ex + 70, ey - 30, 130 * hit + 40, 10, '#ffe066', 4); text(ctx, 'BONK!', ex + 230, ey - 190, 90 * (.7 + .3 * hit), '#ffe066', INK, 10); }
  ctx.restore();
  label(ctx, 'HOOR JE ME?', 540, 210, 88, 1, '#fff', '#d65a8a');
} });

// ===== 1. "MAANDAG" calendar slams in (to-do: kast bouwen / vuilnis buiten); the cabinet builds itself around Tim; Sanne slides in with a smelly bin bag =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  const calOut = wd(13) - .18;
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1300, 3, 2);
  room2(ctx, t, true); plank(ctx, 860, 1480, 320, 46, -.08); kitBox(ctx, 930, 1420, .7); screwBag(ctx, 150, 1450, .9, 'B'); screwBag(ctx, 250, 1460, .9, 'C');
  // the cabinet: pieces fly in one by one and click into place
  const cx = 610, cb = 1490, cw = 300, chh = 560;
  const parts = [[cx - cw / 2, cb - chh / 2, 30, chh, -700, 0], [cx + cw / 2, cb - chh / 2, 30, chh, 700, 0], [cx, cb - 15, cw + 30, 30, 0, 700], [cx, cb - chh, cw + 30, 30, 0, -900], [cx, cb - chh * .36, cw - 10, 22, -900, -300], [cx, cb - chh * .68, cw - 10, 22, 900, -300]];
  parts.forEach(([x, y, w, h, dx, dy], i) => { const k = clamp((t - wd(13) - .05 - i * .13) / .22); if (k <= 0) return; const e = easeOut(k); ctx.save(); ctx.translate(x + dx * (1 - e), y + dy * (1 - e)); ctx.rotate((1 - e) * (i % 2 ? 1.5 : -1.5)); rrect(ctx, -w / 2, -h / 2, w, h, 4); fillStroke(ctx, '#e8c89a', 6); ctx.restore(); if (k >= 1 && t - wd(13) - .05 - i * .13 - .22 < .18) burst(ctx, x, y, 40, 8, '#ffffff', i, .5); });
  timBuilding(ctx, t, 330, 1, t > wd(13));
  // Sanne slides in holding up a bin bag
  const sk = easeOut(clamp((t - wd(17) + .35) / .35));
  if (sk > 0) {
    const sxp = lerp(1300, 850, sk);
    drawGuy(ctx, Object.assign({ x: sxp, y: 1500, s: 600, lean: (1 - sk) * -.2, arms: { L: [-.3, -.85, -1], R: [.125, -.375] }, prop: (c, k, p) => { if (k === 'L') binBag(c, p[0], p[1] + .02, 1 / 600 * .9, t); }, face: { eyes: 'normal', mouth: t > wd(17) && t < we(23) && Math.sin(t * 20) > 0 ? 'open' : 'flat', turn: -.5, look: [-1, .3], browAng: .1 } }, SANNE));
    if (t > wd(18)) speech(ctx, 820, 640, 'vuilnis buiten?', 46, clamp((t - wd(18)) / .2), 1);
  }
  ctx.restore();
  // calendar slam
  if (t < calOut + .3) {
    const k = clamp((t - B[1]) / .14), out = clamp((t - calOut) / .3);
    const hit = k >= 1 ? Math.max(0, 1 - (t - B[1] - .14) / .3) : 0;
    ctx.save(); if (out <= 0) { burstBg(ctx, t, '#2f63c9', '#4a7ce0', 540, 820, .3); }
    const [sx, sy] = shake(t, 22 * hit, 3); ctx.translate(sx + out * -900, sy - out * 600); ctx.translate(540, 820); ctx.rotate(-.06 - out * 1.2);
    const sc = lerp(2.6, 1, easeIn(k)); ctx.scale(sc, sc);
    rrect(ctx, -320, -300, 640, 600, 30); fillStroke(ctx, '#ffffff', 10); rrect(ctx, -320, -300, 640, 160, [30, 30, 0, 0]); fillStroke(ctx, '#d8443a', 10);
    for (const rx of [-180, 180]) { rrect(ctx, rx - 14, -330, 28, 70, 14); fillStroke(ctx, '#ccd3de', 6); }
    text(ctx, 'MAANDAG', 0, -195, 96, '#ffffff', INK, 0);
    [['kast bouwen', 0], ['vuilnis buiten', 1]].forEach(([s_, i]) => { const y = -30 + i * 140; rrect(ctx, -250, y - 36, 64, 64, 10); fillStroke(ctx, '#ffffff', 6); ctx.save(); ctx.textAlign = 'left'; ctx.font = '800 58px Poppins, sans-serif'; ctx.fillStyle = INK; ctx.textBaseline = 'middle'; ctx.fillText(s_, -160, y); ctx.restore(); });
    ctx.restore();
  }
} });

// ===== 2. Split screen: top, Sanne asks again (louder, waving the bag); bottom, macro: screw B turns into hole C, tunnel vision =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const D = 720, inK = easeOut(clamp(lt / .25));
  // top
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, D); ctx.clip(); ctx.translate((1 - inK) * -W, 0);
  burstBg(ctx, t, '#ff7aa8', '#ffa8c8', 700, 420, .4);
  const ss = 900, ang = t < wd(28) + .4;
  drawGuy(ctx, Object.assign({ x: 720, y: 360 + .835 * ss, s: ss, shadow: false, arms: { L: [-.125, -.375], R: [.32, -.8 + Math.sin(t * 14) * .04, 1] }, prop: (c, k, p) => { if (k === 'R') binBag(c, p[0], p[1] + .02, 1 / ss * .9, t); }, face: { eyes: 'normal', mouth: ang && Math.sin(t * 20) > 0 ? 'open' : 'flat', turn: -.45, look: [-1, .2], browAng: .3 } }, SANNE));
  const bk = clamp((t - wd(24)) / .2);
  if (bk > 0) { const [jx, jy] = shake(t, 6 * clamp(1 - (t - wd(28)) / .6), 5); ctx.save(); ctx.translate(250 + jx, 330 + jy); const sc = lerp(1, 1.35, clamp((t - wd(24)) / 1)); ctx.scale(sc, sc); speech(ctx, 0, 0, 'VUILNIS?!', 62, bk, 1); ctx.restore(); }
  ctx.restore();
  // bottom: macro
  ctx.save(); ctx.beginPath(); ctx.rect(0, D, W, H - D); ctx.clip(); ctx.translate((1 - inK) * W, 0);
  const turn = clamp((t - wd(30)) / (we(35) + .2 - wd(30)));
  const pz = t > wd(29) ? 1 + .08 * Math.max(0, 1 - (t - wd(29)) / .3) : 1;
  ctx.translate(540, 1050); ctx.scale(pz, pz); ctx.translate(-540, -1050);
  ctx.fillStyle = '#f2dcb4'; ctx.fillRect(0, D, W, H - D);
  // focus lines
  ctx.save(); ctx.translate(540, 1000); ctx.rotate(t * .2); for (let i = 0; i < 28; i++) { const q = i * TAU / 28; ctx.beginPath(); ctx.moveTo(Math.cos(q) * 380, Math.sin(q) * 380); ctx.lineTo(Math.cos(q + .04) * 900, Math.sin(q + .04) * 900); ctx.lineTo(Math.cos(q - .04) * 900, Math.sin(q - .04) * 900); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill(); } ctx.restore();
  ctx.translate(540, 1230); ctx.scale(1.6, 1.6); ctx.translate(-540, -1170);
  // wood
  const wy = 1170; ctx.fillStyle = '#e8c89a'; ctx.fillRect(-100, wy, W + 200, H); line(ctx, -100, wy, W + 100, wy, 7); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-50, wy + 40 + i * 50); ctx.bezierCurveTo(300, wy + 20 + i * 50, 700, wy + 70 + i * 50, 1130, wy + 40 + i * 50); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(140,90,40,.35)'; ctx.stroke(); }
  ellipse(ctx, 540, wy, 46, 14); ctx.fillStyle = '#3a2a1a'; ctx.fill();
  // screw (side view), threads scroll as it turns
  const depth = turn * 150, sy0 = wy - 230 + depth, rot = turn * 40;
  ctx.save(); ctx.beginPath(); ctx.rect(0, D, W, wy - D + 2); ctx.clip();
  ctx.beginPath(); ctx.moveTo(522, sy0 + 20); ctx.lineTo(558, sy0 + 20); ctx.lineTo(558, sy0 + 200); ctx.lineTo(540, sy0 + 236); ctx.lineTo(522, sy0 + 200); ctx.closePath(); fillStroke(ctx, '#b8c0cc', 5);
  ctx.save(); ctx.clip(); for (let i = -1; i < 10; i++) { const yy = sy0 + 30 + i * 24 + ((rot * 24 / TAU) % 24); line(ctx, 516, yy, 564, yy - 12, 4, '#6a7280'); } ctx.restore();
  rrect(ctx, 490, sy0, 100, 28, 10); fillStroke(ctx, '#c8d0dc', 5);
  ctx.restore();
  // screwdriver + Tim's hand
  const hx = 540; line(ctx, hx, sy0 - 4, hx, sy0 - 150, 18, '#8a8f99'); line(ctx, hx, sy0 - 4, hx, sy0 - 150, 8, '#c8d0dc');
  ctx.save(); rrect(ctx, hx - 44, sy0 - 330, 88, 190, 22); fillStroke(ctx, '#ffd23a', 6); ctx.clip(); for (let i = 0; i < 6; i++) { const xx = hx - 60 + ((i * 30 + rot * 30) % 180); line(ctx, xx, sy0 - 330, xx, sy0 - 140, 8, 'rgba(200,140,0,.6)'); } ctx.restore();
  circle(ctx, hx - 20, sy0 - 240, 50); fillStroke(ctx, '#ffffff', 6); circle(ctx, hx + 26, sy0 - 236, 28); fillStroke(ctx, '#ffffff', 5);
  if (turn > 0 && turn < 1) for (let i = 0; i < 3; i++) { const q = t * 12 + i * 2.1; ctx.beginPath(); ctx.arc(hx, sy0 - 230, 120, q, q + .7); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); }
  label(ctx, 'B', 430, sy0 + 110, 44, clamp((t - wd(32)) / .15), '#fff', '#2f63c9');
  label(ctx, 'C', 640, wy - 30, 44, clamp((t - wd(35)) / .15), '#fff', '#d8443a');
  ctx.restore();
  line(ctx, 0, D, W, D, 18, INK); line(ctx, 0, D, W, D, 10, '#ffffff');
} });

// ===== 3. Sanne bellows "TIM!!!" (letters blast at the camera)... then: niks. Silence, crickets, a tumbleweed rolls through the room =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const niks = wd(40) - .12;
  if (t < niks) {
    const yk = t > wd(37) ? Math.max(0, 1 - (t - wd(37)) / .9) : 0;
    ctx.save(); const [sx, sy] = shake(t, 22 * yk, 4); ctx.translate(sx, sy);
    burstBg(ctx, t, '#e8443a', '#ff6a4a', 540, 760, .6);
    const ss = 1000, my = 760 + .07 * ss;
    drawGuy(ctx, Object.assign({ x: 540, y: 760 + .835 * ss, s: ss, shadow: false, arms: { L: [-.1, -.74, 1], R: [.1, -.74, -1] }, face: { eyes: 'squint', mouth: t > wd(37) - .1 ? 'open' : 'flat', mouthS: 1.5, look: [0, 0] } }, SANNE));
    for (let i = 0; i < 3; i++) { const k = clamp((t - wd(37) - i * .15) / .6); if (k > 0 && k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; circle(ctx, 540, my, 80 + k * 600); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); } }
    'TIM!!!'.split('').forEach((ch, i) => { const k = clamp((t - wd(37) - .05 - i * .05) / .55); if (k <= 0) return; const e = easeOut(k); const ang = -.9 + i * .36; const x = 540 + Math.sin(ang) * e * 420, y = my - 40 - Math.cos(ang) * e * 520 + 120; ctx.save(); ctx.translate(x, y); ctx.rotate(ang * .4 + Math.sin(t * 30 + i) * .05); text(ctx, ch, 0, 0, lerp(60, 230, e), ['#ffe066', '#ffffff', '#ffe066'][i % 3], INK, 12); ctx.restore(); });
    ctx.restore();
  } else {
    const lk = t - niks;
    ctx.save(); ctx.translate(0, UP); cam(ctx, lk, 1.06, 1.0, B[4] - niks, 540, 1300, 2, 4);
    buildFloor(ctx, t); timBuilding(ctx, t, 420);
    drawGuy(ctx, Object.assign({ x: 830, y: 1500, s: 620, arms: { L: [.08, -.5, -1], R: [-.08, -.5, 1] }, face: { eyes: 'half', mouth: 'flat', turn: -.5, browAng: .2 } }, SANNE));
    const u = clamp(lk / 1.1); tumbleweed(ctx, lerp(-120, 1200, u), 1420 - Math.abs(Math.sin(u * 9)) * 60, 70, u * 14);
    if (u > 0 && u < 1) puff(ctx, lerp(-120, 1200, u) - 90, 1470, 30, t, '#e8d8b8', 5, .7);
    label(ctx, 'niks', 540, 560, 70, clamp(lk / .15), '#fff', '#3d4660');
    ctx.restore();
  }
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

// ===== 8. Split screen: Sanne whispers in the kitchen; a tiny "friet?" floats down to Tim's ear and the little door bursts open.
//            Tim zooms to the kitchen in 0,8 sec; a puzzled scientist with a clipboard: ONVERKLAARBAAR =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const go = wd(98) - .15, arrive = wd(97) + .15;
  const kitchen = (fries) => {
    room2(ctx, t, true); kitchenBg(ctx, 620);
    if (fries) frietzak(ctx, 1000, 1250, 1.0, 0);
  };
  if (t < go) {
    const D = 760;
    // top: kitchen
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, D); ctx.clip(); ctx.translate(0, D - 1520);
    kitchen(true);
    const whisper = t > wd(94) - .2;
    drawGuy(ctx, Object.assign({ x: 820, y: 1500, s: 560, arms: { L: whisper ? [-.2, -.8, 1] : [-.125, -.375], R: [.125, -.375] }, face: { eyes: whisper ? 'half' : 'normal', mouth: t > wd(94) && t < we(97) ? (Math.sin(t * 20) > 0 ? 'o' : 'smile') : 'smile', turn: -.4, look: [-1, .2] } }, SANNE));
    ctx.restore();
    // bottom: Tim's ear with the door (shut until "friet")
    ctx.save(); ctx.beginPath(); ctx.rect(0, D, W, H - D); ctx.clip();
    const opened = t > arrive, ok = opened ? clamp((t - arrive) / .15) : 0;
    const bang = opened ? Math.max(0, 1 - (t - arrive) / .35) : 0;
    const [sx, sy] = shake(t, 16 * bang, 3); ctx.translate(sx, sy);
    burstBg(ctx, t, opened ? '#ffb02e' : '#7aa8d8', opened ? '#ffd24a' : '#93bce6', 540, 1050, opened ? .8 : .15);
    const [ex, ey] = timCloseUp(ctx, t, 300, 1030, 210, opened ? { eyes: 'wide', mouth: 'o', look: [1, -.5], turn: .1, browUp: 1 } : { eyes: 'half', mouth: 'flat', look: [-.7, .8], turn: -.35, browAng: -.2 });
    earDoor(ctx, ex + 10, ey, 1.35, opened ? backOut(ok) : 0, opened ? 0 : 1, t);
    if (opened) { burst(ctx, ex + 40, ey, 120 * bang + 50, 12, '#ffffff', 7, .5); for (let i = 0; i < 6; i++) sparkle(ctx, ex + Math.cos(i) * (80 + (t - arrive) * 200), ey + Math.sin(i * 1.7) * (60 + (t - arrive) * 120), 22, clamp(1 - (t - arrive))); text(ctx, '!', 300, 760 + 70 + Math.sin(t * 20) * 6, 120 * backOut(ok), '#d8443a', INK, 10); }
    ctx.restore();
    line(ctx, 0, D, W, D, 18, INK); line(ctx, 0, D, W, D, 10, '#ffffff');
    // the whisper: a tiny bubble floats from her mouth down to his ear
    const wk = clamp((t - wd(95)) / (arrive - wd(95)));
    if (t > wd(94) && !opened) { const x = lerp(700, ex + 70, wk) + Math.sin(wk * 12) * 30, y = lerp(500, ey - 40, easeIn(wk)); ctx.save(); ctx.translate(x, y); const sc = 1.15 * backOut(clamp((t - wd(94)) / .2)); ctx.scale(sc, sc); speech(ctx, 0, 0, 'friet?', 44, 1, 1); ctx.restore(); }
  } else {
    const science = t > wd(104) - .1;
    ctx.save(); ctx.translate(0, UP); cam(ctx, t - go, 1.0, 1.05, B[9] - go, 540, 1300, 3, 9);
    kitchen(false);
    const k = clamp((t - go) / .35), arrived = k >= 1;
    drawGuy(ctx, Object.assign({ x: 900, y: 1500, s: 520, arms: { L: [-.3, -.62, 1], R: [.125, -.375] }, prop: (c, kk, p) => { if (kk === 'L' && !science) frietzak(c, p[0], p[1] - .08, 1 / 520 * 1.1, -.3); }, face: { eyes: arrived ? 'happy' : 'wide', mouth: 'smile', turn: -.4, browUp: arrived ? 0 : 1 } }, SANNE));
    if (!arrived) { const x = lerp(-200, 560, easeOut(k)); drawGuy(ctx, { x, y: 1500, s: 600, lean: .3, legs: { L: [-.25, -.05, -1], R: [.25, -.1, -1] }, face: { eyes: 'wide', mouth: 'o', turn: .6 } }); for (let i = 0; i < 5; i++) line(ctx, x - 180 - i * 50, 1120 + i * 70, x - 60 - i * 50, 1120 + i * 70, 9, 'rgba(255,255,255,.85)'); puff(ctx, 60, 1450, 80, t, '#f3efe6', 3, 1); }
    else { drawGuy(ctx, { x: 560, y: 1500, s: 600, arms: { L: [-.2, -.4, 1], R: [.25, -.72, 1] }, prop: (c, kk, p) => { if (kk === 'R' && science) frietzak(c, p[0], p[1] - .08, 1 / 600 * 1.1, .2); }, face: { eyes: 'happy', mouth: science && Math.sin(t * 8) > 0 ? 'open' : 'grin', turn: .5, blush: true } }); puff(ctx, 600, 1470, 60, t, '#f3efe6', 3, clamp(1 - (t - go - .35) * 2)); }
    // stopwatch "0,8 sec"
    const swk = clamp((t - wd(101)) / .2);
    if (swk > 0 && !science) { ctx.save(); ctx.translate(300, 720); ctx.scale(backOut(swk), backOut(swk)); stopwatch(ctx, 0, 0, 1.1, Math.min(t - go, .8) * TAU * 1.2); ctx.restore(); label(ctx, '0,8 sec', 300, 900, 60, swk, '#fff', '#d8443a'); }
    // the puzzled scientist pops up
    if (science) {
      const pk = easeOut(clamp((t - wd(104) + .1) / .35));
      drawGuy(ctx, { x: 190, y: 1500 + (1 - pk) * 700, s: 600, glasses: true, noZip: true, hair: 'grey', cols: { hair: '#c8c8d0', hairDk: '#9a9aa6', jacket: '#ffffff', jacketDk: '#e2e4ea' }, arms: { L: [-.05, -1.0, -1], R: [.25, -.5, 1] }, prop: (c, kk, p) => { if (kk === 'R') clipboard(c, p[0], p[1] - .05, 1 / 600 * 1.1, .2); }, face: { eyes: 'normal', mouth: 'o', look: [1, 0], turn: .4, browOne: 1 } });
      questionMark(ctx, 120, 760, .7, clamp((t - wd(105)) / .3), t); questionMark(ctx, 300, 700, .5, clamp((t - wd(106)) / .3), t + 1);
      const sk = clamp((t - wd(107)) / .14);
      if (sk > 0) { ctx.save(); ctx.translate(560, 560); ctx.rotate(-.08); const sc = lerp(2.2, 1, easeOut(sk)); ctx.scale(sc, sc); ctx.globalAlpha = sk; label(ctx, 'ONVERKLAARBAAR', 0, 0, 70, 1, '#fff', '#d8443a'); ctx.restore(); }
    }
    ctx.restore();
  }
} });
