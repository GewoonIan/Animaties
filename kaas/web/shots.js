// ---------- shot list: "Waarom komt Sinterklaas uit Spanje?" (Tim + Sanne; one voice, speaker-coloured captions) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(4) - .1, wd(12) - .1, wd(24) - .1, wd(31) - .1, wd(37) - .1, wd(41) - .1, wd(53) - .1, wd(61) - .1, wd(74) - .1, wd(87) - .1, VO_DUR + .8];
const UP = -260;
const SEAT = 1500 - 150 * .9;
function sitFront(x, s, extra) { const oy = SEAT + .39 * s; return Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (1500 - oy) / s, 1], R: [.1, (1500 - oy) / s, -1] } }, extra); }
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;
const sepiaWarm = (ctx, t) => grade3(ctx, 'sepia', t);

// ---------- v2 helpers ----------
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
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
function esFlag(ctx, x, y, w, h, t, wave = 1) { ctx.save(); ctx.translate(x, y); line(ctx, -w / 2, -h / 2, -w / 2, h * 1.6, 8, INK); ctx.beginPath(); for (let i = 0; i <= 10; i++) { const xx = -w / 2 + i * w / 10; ctx.lineTo(xx, -h / 2 + Math.sin(t * 8 + i * .7) * 6 * wave * i / 10); } for (let i = 10; i >= 0; i--) { const xx = -w / 2 + i * w / 10; ctx.lineTo(xx, h / 2 + Math.sin(t * 8 + i * .7) * 6 * wave * i / 10); } ctx.closePath(); ctx.save(); ctx.clip(); ctx.fillStyle = '#c8202f'; ctx.fillRect(-w, -h, w * 2, h * 2); ctx.fillStyle = '#ffc400'; ctx.fillRect(-w, -h / 4, w * 2, h / 2); ctx.restore(); fillStroke(ctx, null, 5); ctx.restore(); }
function card(ctx, x, y, w, h, k, rot, fill, drawIn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = backOut(clamp(k)); ctx.scale(sc, sc); rrect(ctx, -w / 2, -h / 2, w, h, 22); fillStroke(ctx, fill, 8); drawIn(ctx); ctx.restore(); }
function globe(ctx, x, y, r, t) { ctx.save(); ctx.translate(x, y); circle(ctx, 0, 0, r); fillStroke(ctx, '#5fb3f0', 9); ctx.save(); circle(ctx, 0, 0, r); ctx.clip(); const o = (t * 120) % (r * 4); ctx.fillStyle = '#5cc874'; for (const [bx, by, bw, bh] of [[-.5, -.4, .5, .35], [.3, -.1, .45, .55], [-.2, .35, .35, .3], [1.1, -.3, .4, .5]]) for (const k of [0, -4, 4]) { ellipse(ctx, bx * r + o + k * r, by * r, bw * r, bh * r, .3); ctx.fill(); } ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ellipse(ctx, -r * .4, -r * .45, r * .25, r * .12, -.6); ctx.fill(); ctx.restore(); }
function apple(ctx, x, y, r, col) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, -r * .7); ctx.bezierCurveTo(r * .9, -r * 1.2, r * 1.3, r * .2, r * .45, r * .95); ctx.quadraticCurveTo(0, r * .8, -r * .45, r * .95); ctx.bezierCurveTo(-r * 1.3, r * .2, -r * .9, -r * 1.2, 0, -r * .7); fillStroke(ctx, col, r * .08); line(ctx, 0, -r * .7, r * .08, -r * 1.05, r * .08, '#6a4a2a'); ctx.beginPath(); ctx.ellipse(r * .3, -r * 1.0, r * .25, r * .11, -.5, 0, TAU); fillStroke(ctx, '#4cc36b', r * .05); ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, -r * .4, -r * .25, r * .14, r * .26, .3); ctx.fill(); ctx.restore(); }
function mixHex(a, b, k) { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, Bc[i], k)).toString(16).padStart(2, '0')).join(''); }

// ===== 0a. Hook: the steamboat ploughs straight at the camera through big waves (Spanish flag): UIT SPANJE? =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const hk = hitK(t, .05, .35);
  ctx.save(); const [sx, sy] = shake(t, 10 * hk + 3, 2); ctx.translate(sx, sy);
  burstBg(ctx, t, '#e8443a', '#ffb02e', 540, 820, .35);
  const s = lerp(.95, 1.35, easeOut(clamp(lt / 1.4))), by = 1060 + Math.sin(t * 5) * 10;
  ctx.save(); ctx.translate(540, by); ctx.rotate(Math.sin(t * 4) * .03); steamboat(ctx, 0, 0, s, t, { dir: -1 }); nicolaasSil(ctx, -70 * s, -150 * s, .32 * s, 0); esFlag(ctx, 210 * s, -330 * s, 130, 80, t); ctx.restore();
  // waves + spray
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-50, 1120 + i * 60); for (let x = -50; x <= W + 50; x += 30) ctx.lineTo(x, 1120 + i * 60 + Math.sin(x * .02 + t * (5 + i) + i) * 18); ctx.lineTo(W + 50, H); ctx.lineTo(-50, H); ctx.closePath(); fillStroke(ctx, ['#4a9ae0', '#3a84cc', '#2a6aa8'][i], 6); }
  for (let i = 0; i < 10; i++) { const ph = (t * 1.6 + i / 10) % 1, side = i % 2 ? 1 : -1; circle(ctx, 540 + side * (200 + ph * 300) * s, 1110 - Math.sin(ph * Math.PI) * 160, 14 * (1 - ph) + 4); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); }
  ctx.restore();
  slam(ctx, 'UIT SPANJE?', 540, 260, 96, t, 0, '#c8202f', -.05);
} });

// ===== 0b. ...but he only went shopping there: the silhouette marches with a basket of oranges; a long shopping list unrolls =====
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); burstBg(ctx, t, '#ffb02e', '#ffcf4a', 540, 900, -.3);
  // shopping list unrolls on the right
  const lk = easeOut(clamp((t - wd(9)) / .6));
  if (lk > 0) { ctx.save(); ctx.translate(770, 330); ctx.rotate(.06); rrect(ctx, -170, 0, 340, 80 + 620 * lk, 10); fillStroke(ctx, '#fffaf0', 7); ctx.save(); ctx.beginPath(); ctx.rect(-170, 0, 340, 80 + 620 * lk); ctx.clip(); text(ctx, 'BOODSCHAPPEN', 0, 50, 36, '#c8202f', INK, 0); ['sinaasappels', 'sinaasappels', 'sinaasappels', 'mandarijnen', 'sinaasappels'].forEach((s_, i) => { ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '700 34px Poppins, sans-serif'; ctx.fillStyle = INK; ctx.fillText('☐ ' + s_, -140, 130 + i * 110); ctx.restore(); }); ctx.restore(); ctx.restore(); }
  // the silhouette marching left-to-right with a basket that fills up
  const x = lerp(-60, 360, clamp(lt / 1.2)); silhouetteWalk(ctx, x, 1200, 1.15, t, clamp(lt / 1.6));
  for (let i = 0; i < 4; i++) { const ph = clamp((t - wd(6) - i * .2) / .5); if (ph > 0 && ph < 1) orange(ctx, lerp(900, x + 100, ph), lerp(-50, 700, ph) - Math.sin(ph * Math.PI) * 150, 30, ph * 8); }
  ctx.restore();
  slam(ctx, 'ALLEEN BOODSCHAPPEN?!', 540, 200, 60, t, wd(10), '#2a2530', -.04);
  grade3(ctx, 'warm', t);
} });

// ===== 1. Tim sets his shoe and sings (notes everywhere); Sanne: "Hij was toch bisschop in Turkije?" — a map card with a pin pops up =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[3] - B[2], 540, 1300, 3, 3);
  room2(ctx, t); radiator(ctx, 200, 1500, .9);
  const placed = t > wd(15) - .1; shoe(ctx, placed ? 220 : 380, placed ? 1500 : 1380, .8, { carrot: true });
  const sing = t > wd(17) - .1 && t < wd(18) && Math.sin(t * 9) > 0;
  drawGuy(ctx, { x: 420, y: 1500, s: 600, headTilt: Math.sin(t * 4) * .08, arms: placed ? { L: [-.2, -.75, 1], R: [.2, -.75, 1] } : { L: [-.15, -.25, -1], R: [.125, -.375] }, face: { eyes: 'happy', mouth: sing ? 'open' : 'o' } });
  for (let i = 0; i < 5; i++) { const ph = ((t - B[2]) * .7 + i / 5) % 1; note(ctx, 420 + Math.sin(ph * 6 + i) * 120, lerp(1000, 560, ph), 1.1, Math.sin(t * 3 + i) * .2, ['#ffd84a', '#ff7a59', '#7cc8f5'][i % 3]); }
  const q = t > wd(18) - .15;
  drawGuy(ctx, Object.assign({ x: 830, y: 1500, s: 600, arms: q ? { L: [-.2, -.95, 1], R: [.125, -.375] } : { L: [-.06, -.62, -1], R: [.06, -.62, 1] }, prop: (c, k, p) => { if (!q && k === 'R') P.phone(c, p); }, face: q ? { eyes: 'normal', mouth: talk(t, 18, 23) ? 'open' : 'flat', turn: -.5, look: [-1, 0], browOne: 1 } : { eyes: 'half', mouth: 'flat', look: [0, 1] } }, SANNE));
  ctx.restore();
  card(ctx, 760, 360, 420, 300, clamp((t - wd(21)) / .25), .06, '#f4e3bc', (c) => { c.save(); c.globalAlpha = .9; ellipse(c, -40, 30, 150, 70, -.1); c.fillStyle = '#d8b878'; c.fill(); ellipse(c, 120, -10, 60, 40, .4); c.fill(); c.restore(); pin(c, 30, 30, .9, 1); text(c, 'Turkije', 0, -100, 46, INK, INK, 0); text(c, 'bisschop van Myra', 0, 110, 28, '#7a4a2a', INK, 0); });
  grade4(ctx, 'cozy', t);
} });

// ===== 2. Tim: "Dan is hij verhuisd. Voor het weer." — weather cards: NL rain vs. ES sun =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.04, 1.1, B[4] - B[3], 540, 1300, 3, 4);
  room2(ctx, t); radiator(ctx, 200, 1500, .9); shoe(ctx, 220, 1500, .8, { carrot: true });
  drawGuy(ctx, { x: 540, y: 1500, s: 640, arms: t > wd(28) - .1 ? { L: [-.3, -.55, -1], R: [.32, -.85, 1] } : { L: [-.3, -.55, -1], R: [.2, -.95, 1] }, face: { eyes: 'happy', mouth: talk(t, 24, 30) ? 'open' : 'grin', browOne: 1 } });
  ctx.restore();
  const vk = clamp((t - wd(27) + .1) / .25);
  if (vk > 0 && t < wd(28) - .1) { ctx.save(); ctx.translate(540, 330); ctx.scale(backOut(vk), backOut(vk)); rrect(ctx, -170, -110, 340, 220, 14); fillStroke(ctx, '#c98b4a', 8); line(ctx, -170, -30, 170, -30, 5); text(ctx, 'VERHUISD', 0, 40, 50, '#fff', INK, 8); ctx.restore(); }
  card(ctx, 290, 340, 400, 400, clamp((t - wd(28)) / .2), -.06, '#9aa6b8', (c) => { text(c, 'NL', 0, -150, 60, '#fff', INK, 9); c.beginPath(); for (const [cx, cy, r] of [[-70, 0, 55], [-10, -35, 70], [65, -5, 55], [0, 15, 60]]) { c.moveTo(cx + r, cy); c.arc(cx, cy, r, 0, TAU); } c.fillStyle = '#e6e9ef'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.beginPath(); for (const [cx, cy, r] of [[-70, 0, 55], [-10, -35, 70], [65, -5, 55], [0, 15, 60]]) { c.moveTo(cx + r, cy); c.arc(cx, cy, r, 0, TAU); } c.fill(); for (let i = 0; i < 9; i++) { const ph = (t * 2 + i / 9) % 1; line(c, -110 + i * 28, 40 + ph * 120, -118 + i * 28, 70 + ph * 120, 6, '#5fa8e8'); } text(c, '7°', 0, 150, 52, '#fff', INK, 8); });
  card(ctx, 790, 340, 400, 400, clamp((t - wd(30) + .05) / .2), .06, '#ffcf4a', (c) => { text(c, 'SPANJE', 0, -150, 56, '#fff', INK, 9); sunDisc(c, 0, 0, 95, t, true); text(c, '18°', 0, 150, 52, '#fff', INK, 8); });
  grade4(ctx, 'cozy', t);
} });

// ===== 3. Sanne: "Op zijn leeftijd? Met een paard?" — a comic panel slams in: an old man pushes a horse into a moving van =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[5] - B[4], 540, 1300, 3, 5);
  room2(ctx, t);
  drawGuy(ctx, Object.assign({ x: 540, y: 1500, s: 680, arms: { L: [.08, -.5, -1], R: [-.08, -.5, 1] }, face: { eyes: 'half', mouth: talk(t, 31, 36) ? 'open' : 'flat', browOne: 1, turn: -.1 } }, SANNE));
  ctx.restore();
  const pk = clamp((t - wd(34) + .15) / .2), hk = hitK(t, wd(34) + .05, .3);
  if (pk > 0) {
    ctx.save(); const [sx, sy] = shake(t, 12 * hk, 3); ctx.translate(540 + sx, 470 + sy); ctx.rotate(-.04); const sc = lerp(1.8, 1, easeIn(pk)); ctx.scale(sc, sc);
    rrect(ctx, -430, -300, 860, 560, 18); fillStroke(ctx, '#fff6e0', 10);
    ctx.save(); ctx.beginPath(); ctx.rect(-430, -300, 860, 560); ctx.clip(); ctx.translate(0, 200);
    movingVan(ctx, 180, 0, .8); const push = Math.sin(t * 7) * 12; horse(ctx, -10 + push, -10, .8, -.05);
    drawGuy(ctx, { x: -280 + push, y: 40, s: 340, hair: 'grey', mustache: true, noZip: true, cols: { jacket: '#6a5a4a', jacketDk: '#55483b' }, lean: .28, arms: { L: [.2, -.55, 1], R: [.25, -.5, 1] }, face: { eyes: 'squint', mouth: 'wavy' } }); sweat(ctx, -230, -260, 18, 1);
    ctx.restore(); ctx.restore();
    questionMark(ctx, 900, 160, .8, clamp((t - wd(36)) / .25), t);
  }
  if (t < wd(34) + .2) slam(ctx, 'OP ZIJN LEEFTIJD?', 540, 300, 64, t, wd(33) - .1, '#d65a8a', -.04);
  grade4(ctx, 'cozy', t);
} });

// ===== 4. "WACHT." — Tim stares at a spinning globe: waarom dan Spanje? =====
SHOTS.push({ start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
  const hk = hitK(t, wd(37), .35);
  ctx.save(); const [sx, sy] = shake(t, 20 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 540, 800, -.3);
  drawGuy(ctx, { x: 360, y: 820 + .835 * 880, s: 880, shadow: false, face: t > wd(38) - .1 ? { eyes: 'normal', mouth: 'flat', look: [1, -.4], browOne: 1, turn: .3 } : { eyes: 'wide', mouth: 'o', look: [0, 0] } });
  const gk = clamp((t - wd(38) + .1) / .25); if (gk > 0) { ctx.save(); ctx.translate(820, 720); ctx.scale(backOut(gk), backOut(gk)); globe(ctx, 0, 0, 170, t); pin(ctx, -20, 20, 1.1, clamp((t - wd(40)) / .2)); ctx.restore(); }
  [[39, 200, 420, 1.0], [40, 900, 420, 1.2]].forEach(([wi, x, y, s]) => questionMark(ctx, x, y, s, clamp((t - wd(wi)) / .25), t + x));
  ctx.restore();
  slam(ctx, 'WACHT.', 540, 230, 100, t, wd(37), '#2a2530', -.04);
} });

// ===== 5. The old song (1810) on parchment; a dotted route Amsterdam -> Spanje with a little boat sailing along =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[7] - B[6], 540, 900, 2, 7);
  burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 800, .12);
  oldPaper(ctx, 540, 560, 960, 560, clamp((t - wd(42)) / 1.2), ['Reis daarmee naar Amsterdam,', 'van Amsterdam naar Spanje,', 'daar komen appelen van Oranje']);
  // the route map
  const mk = clamp((t - wd(48)) / .3);
  if (mk > 0) {
    ctx.save(); ctx.translate(540, 1030); ctx.scale(backOut(mk), backOut(mk)); rrect(ctx, -380, -170, 760, 340, 20); fillStroke(ctx, '#f4e3bc', 8);
    const A = [190, -110], Sp = [-230, 100]; const rk = clamp((t - wd(50)) / (wd(52) + .3 - wd(50)));
    ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(250, 120, lerp(A[0], Sp[0], 1), Sp[1]); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(122,74,42,.35)'; ctx.stroke(); ctx.setLineDash([]);
    const qx = (u) => (1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * 250 + u * u * Sp[0], qy = (u) => (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * 120 + u * u * Sp[1];
    ctx.beginPath(); for (let u = 0; u <= rk; u += .02) u ? ctx.lineTo(qx(u), qy(u)) : ctx.moveTo(qx(u), qy(u)); ctx.lineWidth = 9; ctx.strokeStyle = '#c8202f'; ctx.stroke();
    pin(ctx, A[0], A[1], .8, 1); text(ctx, 'Amsterdam', A[0], A[1] - 90, 34, INK, INK, 0);
    pin(ctx, Sp[0], Sp[1], .8, clamp((t - wd(52)) / .2)); if (t > wd(52)) text(ctx, 'Spanje', Sp[0], Sp[1] - 90, 38, '#c8202f', INK, 0);
    if (rk > 0) { ctx.save(); ctx.translate(qx(rk), qy(rk)); ctx.scale(.22, .22); steamboat(ctx, 0, 0, 1, t, { dir: -1 }); ctx.restore(); }
    ctx.restore();
  }
  label(ctx, 'oud liedje (1810)', 540, 200, 56, clamp((t - wd(44)) / .2), '#fff', '#7a4a2a');
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 6. "appelen van Oranje": a big apple gets painted orange -> stamp "= SINAASAPPEL", oranges rain down =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  const pk = clamp((t - wd(55)) / .7), hk = hitK(t, wd(59), .35);
  ctx.save(); const [sx, sy] = shake(t, 16 * hk, 3); ctx.translate(sx, sy);
  burstBg(ctx, t, '#ff8a1a', '#ffa64a', 540, 760, .4);
  const col = mixHex('#e24b4b', '#ff8a1a', pk);
  ctx.save(); ctx.translate(540, 740); const sc = 1 + .1 * hk; ctx.scale(sc, sc);
  if (t < wd(59)) apple(ctx, 0, 0, 260, col); else orange(ctx, 0, 0, 260, 0);
  // the paint brush sweeping over it
  if (pk > 0 && pk < 1) { const bx = lerp(-260, 260, pk), by = Math.sin(pk * 20) * 120; ctx.save(); ctx.translate(bx, by); ctx.rotate(.5); rrect(ctx, -20, -200, 40, 160, 10); fillStroke(ctx, '#c98b4a', 6); rrect(ctx, -30, -60, 60, 40, 6); fillStroke(ctx, '#8a8f99', 6); ctx.beginPath(); ctx.moveTo(-30, -20); ctx.lineTo(30, -20); ctx.lineTo(18, 40); ctx.lineTo(-18, 40); ctx.closePath(); fillStroke(ctx, '#ff8a1a', 6); ctx.restore(); }
  ctx.restore();
  if (t > wd(59)) for (let i = 0; i < 14; i++) { const ph = ((t - wd(59)) * .8 + i * .37) % 1; orange(ctx, 60 + (i * 157) % 980, lerp(-80, 1250, ph), 34 + (i % 3) * 8, ph * 6 + i); }
  ctx.restore();
  label(ctx, 'appelen van Oranje', 540, 230, 66, clamp((t - wd(54)) / .15), '#fff', '#2a2530');
  if (t > wd(59)) slam(ctx, '= SINAASAPPEL', 540, 1150, 80, t, wd(59), '#c8202f', -.05);
} });

// ===== 7. Spain was just his fruit shop (silhouette at the stall)... much later his home port: an anchor splashes down =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  const port = t > wd(73) - .35;
  if (!port) {
    ctx.save(); cam(ctx, lt, 1.0, 1.06, B[9] - B[8], 540, 1000, 3, 9);
    marketStreet(ctx, t); fruitStall(ctx, 680, 1200, 1.25, t);
    silhouetteWalk(ctx, 280, 1300, 1.0, t * .3, clamp((t - B[8]) / 1.5));
    ctx.restore();
    slam(ctx, 'FRUITWINKEL', 540, 250, 80, t, wd(65), '#ff8a1a', -.05);
    grade3(ctx, 'warm', t);
  } else {
    const ak = clamp((t - wd(73) + .35) / .45), hk = hitK(t, wd(73) + .1, .4);
    ctx.save(); const [sx, sy] = shake(t, 16 * hk, 3); ctx.translate(sx, sy); cam(ctx, t - wd(73), 1.05, 1.0, 1.5, 540, 1000, 2, 10);
    sky(ctx, ['#5fb3f0', '#ffe6b8']); houses(ctx, 400, 1050, 1.0, '#f6d8a8', '#7cc8f5', 4); sea(ctx, 1050, t, '#4a8ac0', '#2a5a88');
    steamboat(ctx, 380, 1220, .6, t, { dir: -1 }); esFlag(ctx, 470, 860, 90, 56, t);
    if (ak < 1) anchor(ctx, 800, lerp(150, 1150, easeIn(ak)), 1.1); else { const k = clamp((t - wd(73) - .1) / .8); for (let i = 0; i < 12; i++) { const a = -Math.PI * (i / 11), r = k * 260; circle(ctx, 800 + Math.cos(a) * r, 1110 + Math.sin(a) * r * 1.3 + k * k * 300, 20 * (1 - k) + 4); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); } }
    ctx.restore();
    slam(ctx, 'THUISHAVEN', 540, 250, 84, t, wd(73) + .1, '#2f63c9', .04);
  }
} });

// ===== 8. Like a friend who stays "one night": the sleeping bag on the sofa, calendar pages fly off, his name lands on the door =====
SHOTS.push({ start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.05, B[10] - B[9], 540, 1300, 3, 11);
  room2(ctx, t); sofa(ctx, 380, 1500, .85);
  const wk = clamp((t - wd(83)) / (wd(86) + .2 - wd(83)));
  drawGuy(ctx, Object.assign(sitFront(380, 540, { arms: wk > .3 ? { L: [-.15, -.55, 1], R: [.125, -.375] } : { L: [-.125, -.375], R: [.125, -.375] }, prop: (c, k, p) => { if (wk > .3 && k === 'L') P.coffee(c, p); }, face: { eyes: 'happy', mouth: 'smile', turn: .2 } }), KEES));
  sleepingBag(ctx, 380, 1400, .9);
  frontDoor(ctx, 880, 1500, .75, t > wd(86) - .05 ? 'TIM & KEES' : 'TIM');
  ctx.restore();
  // calendar flipping faster and faster
  if (t > wd(80) - .1) { const n = 1 + Math.floor(Math.pow(wk, 1.6) * 51); ctx.save(); ctx.translate(760, 430); ctx.rotate(.05); calendarPage(ctx, 0, 0, 1.0, n === 1 ? 'nacht 1' : 'week ' + n); const fk = (t * 8) % 1; if (wk > 0 && wk < 1) { ctx.save(); ctx.globalAlpha = 1 - fk; ctx.translate(fk * 300, -fk * 200); ctx.rotate(fk * 2); rrect(ctx, -150, -170, 300, 300, 16); fillStroke(ctx, '#ffffff', 6); ctx.restore(); } ctx.restore(); }
  slam(ctx, 'één nachtje', 300, 250, 64, t, wd(79), '#3fa35b', -.06);
  if (t > wd(84) - .1) slam(ctx, 'NOOIT MEER WEG', 540, 600, 64, t, wd(84) - .1, '#c8202f', .04);
  grade4(ctx, 'cozy', t);
} });

// ===== 9. Payoff (bright morning): a mandarin in Tim's shoe; he turns it: sticker SPANJE. "Ah. Boodschappen gedaan." =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  const zk = ease(clamp((t - wd(98)) / .5)), sk = hitK(t, wd(100) + .4, .35);
  ctx.save(); ctx.translate(0, UP); const z = lerp(1, 1.5, zk) * (1 + .04 * sk); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-lerp(540, 640, zk), -lerp(1200, 1080, zk));
  room2(ctx, t, true); radiator(ctx, 260, 1500, .9); shoe(ctx, 280, 1500, .8);
  const has = t > wd(96) - .2, hold = t > wd(98) - .1, flip = clamp((t - wd(100)) / .4);
  if (has && !hold) { mandarin(ctx, 250, 1420, 40, .2); if (t < wd(97) + .5) for (let i = 0; i < 5; i++) sparkle(ctx, 250 + Math.cos(i * 1.3 + t * 3) * 70, 1400 + Math.sin(i * 1.7 + t * 3) * 50, 18, .8); }
  drawGuy(ctx, { x: 520, y: 1500, s: 620, arms: hold ? { L: [-.125, -.375], R: [.24, -.56, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, headTilt: t > wd(102) ? Math.sin((t - wd(102)) * 6) * .08 : 0,
    face: t > wd(102) - .1 ? { eyes: 'half', mouth: talk(t, 102, 104) ? 'open' : 'smile', look: [0, 0] } : hold ? { eyes: 'normal', mouth: 'flat', look: [.6, -.6] } : { eyes: 'wide', mouth: 'o', look: [-1, 1] } });
  if (hold) { const hx = 520 + .24 * 620 + 20, hy = 1500 - .56 * 620 - 20; mandarin(ctx, hx, hy, 70, 0, flip > .5 ? (flip - .5) * 2 : 0); if (sk > 0) burst(ctx, hx, hy, 120 * sk + 40, 10, 'rgba(255,255,255,.8)', 4, .6); }
  ctx.restore(); grade5(ctx, 'morning');
  if (t > wd(97) - .05 && t < wd(98) + .3) slam(ctx, 'een mandarijn!', 540, 260, 70, t, wd(97) - .05, '#ff8a1a', -.04);
  if (t > wd(103)) slam(ctx, 'boodschappen gedaan', 540, 260, 62, t, wd(103), '#2f8048', -.04);
} });
