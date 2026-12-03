// ---------- shot list: "Waarom zet je de kerstboom pas ná Sinterklaas?" (Tim + Sanne; one voice, speaker-coloured captions) ----------
// ---------- helpers ----------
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
function googly(ctx, x, y, r, lx, ly, blink) {
  ctx.save(); ctx.translate(x, y); circle(ctx, 0, 0, r); fillStroke(ctx, '#fff', r * .16);
  if (blink) { line(ctx, -r * .6, 0, r * .6, 0, r * .18); } else { circle(ctx, lx * r * .4, ly * r * .4, r * .45); ctx.fillStyle = INK; ctx.fill(); circle(ctx, lx * r * .4 - r * .15, ly * r * .4 - r * .15, r * .13); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
function homeRoom(ctx, t) {
  room2(ctx, t);
  // standing lamp glow + a garland of paper stars: evening, cosy
  const g = ctx.createRadialGradient(150, 520, 20, 150, 520, 700); g.addColorStop(0, 'rgba(255,210,130,.55)'); g.addColorStop(1, 'rgba(255,210,130,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 2200);
  line(ctx, 150, 560, 150, 1500, 8); ctx.beginPath(); ctx.moveTo(70, 560); ctx.lineTo(110, 420); ctx.lineTo(190, 420); ctx.lineTo(230, 560); ctx.closePath(); fillStroke(ctx, '#f4d38a', 6);
  for (let i = 0; i < 7; i++) star5(ctx, 330 + i * 110, 250 + Math.sin(i * 1.3) * 22, 20, Math.sin(t * 2 + i) * .2, i % 2 ? '#ffd84a' : '#ff8a5a');
}
// ---------- props for the kerstboom reel ----------
const FOLD = { L: [.075, -.53], R: [-.075, -.5] }; // properly folded arms, elbows out
const MITREMAN = { hat: 'mitre', noZip: true, cols: { jacket: '#c8303a', jacketDk: '#a02630' } }; // just a man in a mitre hat in a queue, no Sint
function mitre(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const p = () => { ctx.beginPath(); ctx.moveTo(-48, 0); ctx.quadraticCurveTo(-58, -90, 0, -150); ctx.quadraticCurveTo(58, -90, 48, 0); ctx.closePath(); };
  p(); ctx.fillStyle = '#d42a35'; ctx.fill(); ctx.save(); p(); ctx.clip(); ctx.fillStyle = '#f2c94c'; ctx.fillRect(-60, -22, 120, 22); ctx.fillRect(-8, -150, 16, 150); ctx.fillRect(-30, -95, 60, 14); ctx.restore();
  p(); fillStroke(ctx, null, 7); ctx.restore();
}
// christmas tree: base of the trunk at (x, y), ~600*s tall. o: rot, bend (upper half), mitre (slide 0..1, or false), eyes [lx, ly], blink, lights, ticket
function tree(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rrect(ctx, -26, -70, 52, 72, 6); fillStroke(ctx, '#7a4a2a', 7);
  const tier = (i) => { const by = -60 - i * 150, w = 370 - i * 95; ctx.beginPath(); ctx.moveTo(-w / 2, by); ctx.quadraticCurveTo(0, by + 26, w / 2, by); ctx.lineTo(0, by - 240); ctx.closePath(); fillStroke(ctx, i % 2 ? '#3a9a58' : '#2f8048', 8);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-w / 2, by); ctx.quadraticCurveTo(0, by + 26, w / 2, by); ctx.lineTo(0, by - 240); ctx.closePath(); ctx.clip(); ctx.fillStyle = 'rgba(0,40,10,.22)'; ctx.fillRect(0, by - 260, w, 300); ctx.restore(); };
  tier(0);
  ctx.save(); ctx.translate(0, -230); ctx.rotate(o.bend || 0); ctx.translate(0, 230);
  tier(1); tier(2);
  if (o.lights) { const R = rng(4); for (let i = 0; i < 14; i++) { const ty = -120 - R() * 420, half = (370 - ((-60 - ty) / 150) * 95) / 2 * ((ty + 640) / 600); circle(ctx, (R() - .5) * half * 1.4, ty, 11); fillStroke(ctx, ['#ffd84a', '#ff6b6b', '#7cc8f5'][i % 3], 4); } }
  if (o.eyes) { googly(ctx, -48, -330, 38, o.eyes[0], o.eyes[1], o.blink); googly(ctx, 48, -330, 38, o.eyes[0], o.eyes[1], o.blink); if (o.mouth) { ctx.beginPath(); ctx.arc(0, -270, 26, .3, Math.PI - .3); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); } }
  if (o.ticket) { ctx.save(); ctx.translate(70, -200); ctx.rotate(.15); rrect(ctx, -46, -30, 92, 60, 8); fillStroke(ctx, '#fff6c0', 5); text(ctx, o.ticket, 0, 3, 34, INK, INK, 0); ctx.restore(); }
  if (o.mitre !== false && o.mitre != null) { const k = o.mitre; mitre(ctx, k * 170, -608 + k * k * 380, 1, -.1 + k * 1.1); }
  ctx.restore(); ctx.restore();
}
function needles(ctx, x, y, t0, lt, n = 18, seed = 2) { const f = lt - t0; if (f <= 0 || f > 1.6) return; const R = rng(seed); for (let i = 0; i < n; i++) { const vx = (R() - .5) * 600, vy = -200 - R() * 300, px = x + vx * f, py = y + vy * f + 900 * f * f; ctx.save(); ctx.translate(px, py); ctx.rotate(R() * 6 + f * 6); line(ctx, -12, 0, 12, 0, 6, '#2f8048'); ctx.restore(); } }
function stopSign(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, 0, 0, 520, 26, '#9aa4b2'); line(ctx, 0, 0, 0, 520, 8, INK);
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; ctx.lineTo(Math.cos(a) * 230, Math.sin(a) * 230); } ctx.closePath(); fillStroke(ctx, '#ffffff', 9);
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; ctx.lineTo(Math.cos(a) * 200, Math.sin(a) * 200); } ctx.closePath(); fillStroke(ctx, '#d8202f', 7);
  text(ctx, 'STOP', 0, 14, 120, '#ffffff', INK, 0); mitre(ctx, 0, -205, 1.15); ctx.restore(); }
function doorway(ctx, x, y, w, h, col = '#8a5a3a') { rrect(ctx, x - w / 2 - 24, y - h - 24, w + 48, h + 24, 8); fillStroke(ctx, col, 8); ctx.fillStyle = '#20304a'; ctx.fillRect(x - w / 2, y - h, w, h); line(ctx, x - w / 2, y - h, x + w / 2, y - h, 6);
  ctx.beginPath(); ctx.moveTo(x + w / 2, y - h); ctx.lineTo(x + w / 2 + 70, y - h + 40); ctx.lineTo(x + w / 2 + 70, y + 10); ctx.lineTo(x + w / 2, y); ctx.closePath(); fillStroke(ctx, '#2f6a4a', 7); }
function wallCal(ctx, x, y, s, top, big) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -130, 220, 260, 10); fillStroke(ctx, '#ffffff', 7); ctx.fillStyle = '#d8443a'; ctx.fillRect(-106, -126, 212, 70); text(ctx, top, 0, -90, 40, '#fff', INK, 0); text(ctx, big, 0, 40, 120, INK, INK, 0); ctx.restore(); }
function stool(ctx, x, y) { rrect(ctx, x - 110, y, 220, 30, 8); fillStroke(ctx, '#c8945a', 7); line(ctx, x - 80, y + 30, x - 100, 1500, 12); line(ctx, x + 80, y + 30, x + 100, 1500, 12); line(ctx, x - 90, y + 140, x + 90, y + 140, 8); }
function bulb(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)) * s; ctx.scale(sc, sc);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(ctx, Math.cos(a) * 95, Math.sin(a) * 95 - 10, Math.cos(a) * 130, Math.sin(a) * 130 - 10, 8, '#ffd84a'); }
  circle(ctx, 0, -10, 70); fillStroke(ctx, '#fff3a0', 8); rrect(ctx, -30, 52, 60, 40, 8); fillStroke(ctx, '#9aa4b2', 6); ctx.restore(); }
// phone showing the December calendar; ring = 0..1 draws the red circle around 24
function phoneCal(ctx, x, y, s, ring, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -170, -300, 340, 600, 40); fillStroke(ctx, '#2a2a34', 8); rrect(ctx, -148, -270, 296, 540, 22); fillStroke(ctx, '#ffffff', 4);
  ctx.fillStyle = '#d8443a'; ctx.fillRect(-146, -268, 292, 80); text(ctx, 'DECEMBER', 0, -226, 40, '#fff', INK, 0);
  let d = 1; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const n = r * 7 + c - 0; if (n < 0 || d > 31) continue; const cx = -120 + c * 40, cy = -140 + r * 70; text(ctx, String(d), cx, cy, d === 24 ? 34 : 26, d === 24 ? '#d8202f' : INK, INK, 0, 'Poppins', 700); if (d === 24 && ring > 0) { ctx.beginPath(); ctx.arc(cx, cy - 2, 34, -1.6, -1.6 + TAU * clamp(ring)); ctx.lineWidth = 8; ctx.strokeStyle = '#d8202f'; ctx.stroke(); } d++; }
  ctx.restore(); }
function sepiaSky(ctx) { ctx.fillStyle = '#e8d2a8'; ctx.fillRect(-300, -300, W + 600, 2400); }
function borderSign(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, 0, 0, -300, 16, '#7a5a3a'); rrect(ctx, -260, -430, 520, 140, 12); fillStroke(ctx, '#f6efe0', 8);
  text(ctx, 'DUITSLAND', -120, -362, 44, INK, INK, 0); text(ctx, '→', 40, -362, 60, INK, INK, 0); text(ctx, 'NL', 160, -362, 52, '#d8443a', INK, 0); ctx.restore(); }
function cart(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 200, -110, 330, -170, 10, '#7a5a3a');
  rrect(ctx, -220, -190, 420, 110, 8); fillStroke(ctx, '#b8865a', 8); for (const wx of [-140, 120]) { circle(ctx, wx, -70, 66); fillStroke(ctx, '#d8b080', 8); ctx.save(); ctx.translate(wx, -70); ctx.rotate(t * 5); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 4); line(ctx, -60, 0, 60, 0, 6); } ctx.restore(); circle(ctx, wx, -70, 12); fillStroke(ctx, INK, 3); } ctx.restore(); }
function bakery(ctx) { rrect(ctx, -120, 420, 560, 1080, 6); fillStroke(ctx, '#e0c8a0', 8); ctx.beginPath(); ctx.moveTo(-140, 560); ctx.lineTo(460, 560); ctx.lineTo(420, 680); ctx.lineTo(-100, 680); ctx.closePath(); fillStroke(ctx, '#c86a5a', 7);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#f6efe0' : '#c86a5a'; ctx.fillRect(-100 + i * 87, 570, 87, 100); } line(ctx, -140, 560, 460, 560, 7);
  rrect(ctx, 40, 440, 260, 90, 10); fillStroke(ctx, '#f6efe0', 6); text(ctx, 'BAKKER', 170, 486, 46, INK, INK, 0);
  rrect(ctx, 180, 820, 200, 680, 8); fillStroke(ctx, '#6a4a3a', 7); rrect(ctx, -60, 760, 200, 220, 8); fillStroke(ctx, '#f6e7b0', 6); }

// ---------- shots ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(10) - .1, wd(18) - .1, wd(21) - .1, wd(23) - .1, wd(24) - .1, wd(27) - .1, wd(29) - .1, wd(38) - .1, wd(48) - .1, wd(55) - .1, wd(64) - .1, wd(74) - .1, VO_DUR + .5];
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const talk = (t, i0, i1) => t > wd(i0) && t < we(i1) && Math.sin(t * 22) > 0;

// ===== 0. Hook: a tree is pushed through the front door, BAM: a giant STOP sign with a mitre. The tree folds double. =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const why = t > wd(8) - .08, slamT = .04, hit = hitK(lt, slamT + .1, .35), wHit = hitK(t, wd(8) - .08, .3);
  ctx.save(); const [sx, sy] = shake(t, 30 * hit + 16 * wHit, 3); ctx.translate(sx, sy);
  const z = 1 + lt * .03; ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  if (!why) burstBg(ctx, t, '#2f8048', '#3fa05e', 540, 800, .25); else burstBg(ctx, t, '#5a2fb0', '#7a4bd8', 540, 800, -.4);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-300, 1380, W + 600, 900);
  doorway(ctx, 700, 1380, 320, 760);
  // tree pushed in from the doorway, leaning left; after the slam its top folds over
  const push = clamp(lt / (slamT + .1)), bend = lerp(0, -1.5, backOut(clamp((lt - slamT - .1) / .35)));
  tree(ctx, lerp(820, 680, ease(push)), 1380, 1.25, { rot: -.35 - (1 - push) * .3, bend, eyes: [why ? .3 : -.8, why ? -1 : .2], mouth: false });
  needles(ctx, 440, 760, slamT + .1, lt, 22);
  ctx.restore();
  // the STOP sign slams in (in front)
  const k = clamp((lt - slamT) / .1); if (k > 0) { ctx.save(); const sc = lerp(2.2, 1, easeIn(k)) * (1 + hit * .06); ctx.translate(290, 820); ctx.scale(sc, sc); ctx.rotate(-.08); ctx.globalAlpha = Math.min(1, k * 2); stopSign(ctx, 0, 0, .95); ctx.restore(); }
  slam(ctx, 'NOG NIET!', 560, 200, 92, lt, slamT + .22, '#d8202f');
  questionMark(ctx, 820, 420, 1.0, clamp((t - wd(8) + .08) / .25), t);
} });

// ===== 1. 1 December: Tim drags the huge tree into the living room =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[2] - B[1], 540, 1100);
  room2(ctx, t); wallCal(ctx, 820, 470, 1.1, 'DEC', '1');
  const pull = lt * 70, X = 330 + pull, bob = Math.abs(Math.sin(lt * 6)) * 10;
  const hand = [.3, -.42];
  tree(ctx, X + hand[0] * 640 + 20, 1500 + hand[1] * 640 + 40, 1.15, { rot: 1.32 + Math.sin(lt * 6) * .03, eyes: [-1, 0] });
  drawGuy(ctx, { x: X, y: 1500 - bob, s: 640, lean: -.12, arms: { L: [hand[0] - .04, hand[1], 1], R: hand }, legs: { L: [-.08 + Math.sin(lt * 6) * .05, 0, -1], R: [.06 - Math.sin(lt * 6) * .05, 0, -1] }, face: { eyes: 'squint', mouth: 'open', turn: .45, look: [1, 0], browAng: .2 } });
  sweat(ctx, X + 130, 1500 - .95 * 640, 1.2, 1); sweat(ctx, X - 90, 1500 - 1.0 * 640, .9, Math.abs(Math.sin(lt * 4)));
  slam(ctx, '1 DECEMBER', 540, 200, 72, lt, .05, '#d8443a');
  grade3(ctx, 'warm');
} });

// ===== 2. Sanne in the doorway: arms folded, then points at the shoe by the radiator. "Tim. Eerst Sinterklaas." =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.04, 1.0, B[3] - B[2], 540, 1100);
  room2(ctx, t); wallCal(ctx, 160, 470, .9, 'DEC', '1');
  radiator(ctx, 280, 1460, .9); shoe(ctx, 280, 1500, .9, {});
  doorway(ctx, 780, 1500, 340, 820, '#a87850');
  const point = t > wd(19) - .05;
  drawGuy(ctx, Object.assign({ x: 780, y: 1500, s: 700, arms: point ? { L: [-.34, -.56], R: [.125, -.375] } : FOLD, face: { eyes: 'half', mouth: talk(t, 18, 20) ? 'open' : 'flat', turn: -.3, look: point ? [-1, .4] : [-.6, 0], browAng: .2 } }, SANNE));
  if (point) { const k = clamp((t - wd(19)) / .2); circle(ctx, 280, 1440, 130 + Math.sin(t * 10) * 6); ctx.lineWidth = 10 * k; ctx.strokeStyle = '#ffd84a'; ctx.stroke(); }
  grade3(ctx, 'warm');
} });

// ===== 3. Tim on a stool puts a little mitre on the top of the tree and presents it: "Kijk. Sinterklaasboom." =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.06, B[4] - B[3], 540, 1000);
  room2(ctx, t);
  const TX = 600, top = [TX, 1500 - 608 * 1.0];
  const place = clamp(lt / .35), done = lt > .4;
  stool(ctx, 360, 1290);
  tree(ctx, TX, 1500, 1.0, { mitre: done ? 0 : false, lights: true, eyes: [-.6, 0], mouth: true });
  const S = 600, Y = 1290, X = 360;
  const reach = [(top[0] - X) / S - .05, (top[1] - 30 - Y) / S];
  const arms = done ? { L: [-.34, -.78, 1], R: [.34, -.78, 1] } : { L: [-.125, -.375], R: reach };
  drawGuy(ctx, { x: X, y: Y, s: S, shadow: false, arms, face: { eyes: done ? 'happy' : 'normal', mouth: talk(t, 21, 22) ? 'open' : 'grin', turn: .3, look: [1, -.5] } });
  if (!done) mitre(ctx, X + reach[0] * S + 10, Y + reach[1] * S - 10 - (1 - place) * 60, 1, -.1);
  if (done) for (let i = 0; i < 4; i++) sparkle(ctx, TX + [-150, 150, -90, 110][i], top[1] - [40, 70, 200, 170][i], 30 + Math.sin(lt * 8 + i) * 8, clamp((lt - .4) / .2));
  label(ctx, 'SINTERKLAASBOOM', 540, 220, 64, clamp((t - wd(22)) / .2), '#fff', '#d42a35');
  grade3(ctx, 'warm');
} });

// ===== 4. Sanne raises one eyebrow: "Nee." =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const snap = clamp(lt / .12); ctx.translate(540, 800); const z = lerp(1.15, 1.0, ease(snap)) + lt * .04; ctx.scale(z, z); ctx.translate(-540, -800);
  room2(ctx, t);
  drawGuy(ctx, Object.assign({ x: 540, y: 1760, s: 1050, arms: FOLD, face: { eyes: 'half', mouth: talk(t, 23, 23) ? 'open' : 'flat', look: [0, 0], browOne: 1 } }, SANNE));
  grade3(ctx, 'warm');
} });

// ===== 5. Tim, palms up: "Waarom eigenlijk niet?" =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.08, B[6] - B[5], 540, 800);
  room2(ctx, t);
  tree(ctx, 880, 1500, 1.1, { mitre: 0, lights: true, eyes: [-1, -.3] });
  drawGuy(ctx, { x: 470, y: 1720, s: 980, arms: { L: [-.3, -.52, 1], R: [.3, -.52, 1] }, face: { eyes: 'wide', mouth: talk(t, 24, 26) ? 'open' : 'o', turn: .1, browUp: 1 } });
  grade3(ctx, 'warm');
} });

// ===== 6. Sanne looks into the camera: "Goeie vraag." =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  const snap = clamp(lt / .12); ctx.translate(540, 800); const z = lerp(1.15, 1.0, ease(snap)) + lt * .03; ctx.scale(z, z); ctx.translate(-540, -800);
  room2(ctx, t);
  const atCam = lt > .35;
  drawGuy(ctx, Object.assign({ x: 540, y: 1760, s: 1050, face: atCam ? { eyes: 'normal', mouth: talk(t, 27, 28) ? 'open' : 'flat', look: [0, 0], browOne: 1 } : { eyes: 'normal', mouth: 'o', look: [-1, 0], turn: -.2 } }, SANNE));
  questionMark(ctx, 540, 330, 1.0, clamp((lt - .2) / .25), t);
  grade3(ctx, 'warm');
} });

// ===== 7. Sepia: medieval town party under a mitre flag =====
SHOTS.push({ start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.08, B[8] - B[7], 540, 1100);
  sepiaSky(ctx); roofs(ctx, 1200, 1.1, '#d8b888', '#b89068', '#f6e7b0', 5); ctx.fillStyle = '#b89a70'; ctx.fillRect(-300, 1200, W + 600, 1000); line(ctx, -300, 1200, W + 300, 1200, 7);
  // flag with a mitre
  line(ctx, 540, 1200, 540, 420, 14, '#7a5a3a'); ctx.save(); ctx.translate(540, 440); ctx.beginPath(); ctx.moveTo(0, 0); for (let i = 0; i <= 10; i++) ctx.lineTo(i * 32, Math.sin(t * 6 + i * .6) * 12); ctx.lineTo(320, 200 + Math.sin(t * 6 + 6) * 12); for (let i = 10; i >= 0; i--) ctx.lineTo(i * 32, 200 + Math.sin(t * 6 + i * .6) * 12); ctx.closePath(); fillStroke(ctx, '#f6efe0', 7); mitre(ctx, 160, 165 + Math.sin(t * 6 + 3) * 12, .85); ctx.restore();
  [[160, 0], [330, 1], [760, 2], [930, 3]].forEach(([x, i]) => { const hop = Math.abs(Math.sin(lt * 7 + i)) * 30; drawGuy(ctx, { x, y: 1480 - hop, s: 380, noZip: true, longHair: i % 2 === 1, cols: { jacket: ['#8a6a4a', '#6a8a6a', '#8a5a6a', '#6a6a8a'][i], jacketDk: '#555', hair: '#5a3a20', hairDk: '#3a2410' }, arms: { L: [-.25, -.93, 1], R: [.25, -.93, 1] }, face: { eyes: 'happy', mouth: 'open' } }); });
  slam(ctx, 'MIDDELEEUWEN', 540, 200, 76, lt, .1, '#7a4a2a');
  grade3(ctx, 'sepia');
} });

// ===== 8. 1800: a cart with a christmas tree crosses the border sign DUITSLAND → NL =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  sepiaSky(ctx); ctx.fillStyle = '#c8b080'; ctx.fillRect(-300, 1100, W + 600, 1000); line(ctx, -300, 1100, W + 300, 1100, 7);
  ctx.fillStyle = '#a89060'; ctx.fillRect(-300, 1280, W + 600, 140); line(ctx, -300, 1280, W + 300, 1280, 5); line(ctx, -300, 1420, W + 300, 1420, 5);
  borderSign(ctx, 560, 1240, 1.1);
  const cx = lerp(-420, 760, ease(clamp(lt / (B[9] - B[8])))), wob = Math.sin(lt * 10) * .03;
  const walk = lt * 12;
  drawGuy(ctx, { x: cx + 420, y: 1420, s: 420, lean: .08, noZip: true, cols: { jacket: '#6a5a4a', jacketDk: '#55483b', hair: '#7a5230', hairDk: '#5a3a20' }, hat: 'cap', arms: { L: [-.25, -.45, 1], R: [-.2, -.5, 1] }, legs: { L: [-.045 + Math.sin(walk) * .07, -Math.max(0, Math.cos(walk)) * .05, -1], R: [.045 - Math.sin(walk) * .07, -Math.max(0, -Math.cos(walk)) * .05, -1] }, face: { eyes: 'normal', mouth: 'smile', turn: .4 } });
  tree(ctx, cx + 20, 1240 - 110, .85, { rot: wob, eyes: [1, 0], mouth: true });
  cart(ctx, cx, 1440, 1.0, lt);
  slam(ctx, '1800', 540, 200, 90, lt, .1, '#7a4a2a');
  grade3(ctx, 'sepia');
} });

// ===== 9. Queue at the bakery: a man in a mitre in front, the tree at the back with ticket #99 =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[10] - B[9], 700, 1100);
  sepiaSky(ctx); bakery(ctx); ctx.fillStyle = '#b89a70'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
  drawGuy(ctx, Object.assign({ x: 470, y: 1500, s: 440, face: { eyes: 'happy', mouth: 'smile', turn: -.4 } }, MITREMAN));
  drawGuy(ctx, { x: 640, y: 1500, s: 420, noZip: true, longHair: true, cols: { jacket: '#6a8a6a', jacketDk: '#557055', hair: '#5a3a20', hairDk: '#3a2410' }, face: { eyes: 'normal', mouth: 'flat', turn: -.4 } });
  const hop = Math.abs(Math.sin(lt * 5)) * 8;
  tree(ctx, 900, 1500 - hop, .82, { eyes: [-1, 0], blink: (lt % 1.6) > 1.48, ticket: '#99', mouth: true });
  label(ctx, 'NIEUWKOMER: ACHTERAAN', 540, 230, 52, clamp((t - wd(49)) / .2), '#fff', '#2f8048');
  grade3(ctx, 'sepia');
} });

// ===== 10. A Dutch street: trees wait patiently in front of every door =====
SHOTS.push({ start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.08, 1.0, B[11] - B[10], 540, 1100);
  sepiaSky(ctx); roofs(ctx, 1300, 1.25, '#d8b888', '#b89068', '#f6e7b0', 7); ctx.fillStyle = '#b89a70'; ctx.fillRect(-300, 1300, W + 600, 900); line(ctx, -300, 1300, W + 300, 1300, 7);
  [[150, 0], [430, 1], [700, 2], [960, 3]].forEach(([x, i]) => { rrect(ctx, x - 55, 1120, 110, 180, 6); fillStroke(ctx, '#6a4a3a', 6);
    const tap = Math.sin(lt * 8 + i * 1.7) * .04; tree(ctx, x + 40, 1440, .55, { rot: tap, eyes: [i % 2 ? -.6 : .6, .3], blink: ((lt + i * .4) % 1.7) > 1.55, mouth: i !== 2 });
    if (i === 2) text(ctx, 'z', x + 120, 1080 - ((lt * 60) % 60), 50, '#fff', INK, 7); });
  label(ctx, 'WACHTEN TOT DE SINT WEG IS', 540, 230, 48, clamp((lt - .15) / .2), '#fff', '#7a4a2a');
  grade3(ctx, 'sepia');
} });

// ===== 11. Payoff: Tim springs up with a light bulb and points at the tree: "Uit Duitsland? Dan doen we het lekker op z'n Duits!" =====
SHOTS.push({ start: B[11], end: B[12], tr: 'cut', draw(ctx, lt, t) {
  cam(ctx, lt, 1.0, 1.05, B[12] - B[11], 540, 1000);
  room2(ctx, t);
  tree(ctx, 820, 1500, 1.15, { mitre: 0, lights: true, eyes: [-1, 0], mouth: true });
  const idea = t > wd(66) - .1, spring = idea ? Math.max(0, Math.sin(clamp((t - wd(66) + .1) / .35) * Math.PI)) * 60 : 0;
  drawGuy(ctx, { x: 360, y: 1520 - spring, s: 760, arms: idea ? { L: [-.15, -.4, 1], R: [.33, -.82] } : { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: idea ? 'happy' : 'normal', mouth: talk(t, 64, 73) ? 'open' : (idea ? 'grin' : 'o'), turn: .3, look: [1, 0], browUp: idea ? 1 : 0 } });
  bulb(ctx, 360, 1520 - spring - 1.18 * 760, .9, clamp((t - wd(66) + .1) / .25));
  label(ctx, 'OP Z\'N DUITS!', 540, 220, 70, clamp((t - wd(72)) / .2), '#fff', '#2a2a2a');
  grade3(ctx, 'warm');
} });

// ===== 12. Sanne calmly holds up her phone: 24 December circled. Tim's smile fades, the mitre slides off the top =====
SHOTS.push({ start: B[12], end: B[13], tr: 'cut', draw(ctx, lt, t) {
  room2(ctx, t);
  const slide = clamp((t - wd(79)) / 1.4);
  tree(ctx, 820, 1500, 1.15, { mitre: slide, lights: true, eyes: slide > .2 ? [-.3, 1] : [-1, 0] });
  const sad = clamp((t - wd(80)) / .6);
  drawGuy(ctx, { x: 620, y: 1540, s: 700, arms: { L: [-.125, -.375], R: [.125, -.375] }, face: { eyes: sad > .5 ? 'half' : 'happy', mouth: sad > .5 ? 'frown' : 'grin', turn: -.3, look: [-1, 0] } });
  const up = ease(clamp((lt - .1) / .35));
  drawGuy(ctx, Object.assign({ x: 180, y: 1540, s: 700, arms: { L: [-.125, -.375], R: [lerp(.125, .3, up), lerp(-.375, -.85, up), 1] }, face: { eyes: 'half', mouth: talk(t, 74, 82) ? 'open' : 'smile', turn: .3, look: [1, 0] } }, SANNE));
  const big = clamp((t - wd(78)) / .3);
  phoneCal(ctx, 180 + .3 * 700 + 30, 1540 - .85 * 700 - 40 + (1 - up) * 300, .42, clamp((t - wd(81)) / .35), -.06);
  if (big > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(backOut(big), backOut(big)); phoneCal(ctx, 0, 0, .95, clamp((t - wd(81)) / .35), .04); ctx.restore(); }
  grade3(ctx, 'warm');
} });
