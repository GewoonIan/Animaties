// ---------- shot list: "Waarom hebben Nederlanders zulke rare achternamen?" ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(11) - .1, wd(15) - .1, wd(42) - .1, wd(66) - .1, wd(86) - .1, VO_DUR + .25];
const UP = -260, SEATY = 1370;
const hitK = (t, t0, d = .3) => t > t0 ? Math.max(0, 1 - (t - t0) / d) : 0;
const NAP = { hat: 'bicorne', noZip: true, cols: { jacket: '#2a3a7a', jacketDk: '#1e2a5a', hair: '#3a2a1a', hairDk: '#1a1008' } };
const CLERK = { glasses: true, noZip: true, hair: 'grey', cols: { jacket: '#4a3a5a', jacketDk: '#3a2a48', hair: '#c8c8d0', hairDk: '#9a9aa6' } };
const ZONDER = { shades: true, noZip: true, cols: { jacket: '#4a4a58', jacketDk: '#363642', hair: '#2a1a10', hairDk: '#100800' } };
const NURSE = { longHair: true, noZip: true, cols: { jacket: '#7cc8d8', jacketDk: '#5aa8b8', hair: '#6a4028', hairDk: '#4a2a18' } };
const CROSS = null;
const ZCROSS = { L: [.075, -.53], R: [-.075, -.5] }; // Zondervan: arms folded, elbows out, forearms half over each other // no special pose: seated -> hands in the lap, standing -> arms by the sides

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
// seated figure on a chair: feet on the floor (y 1500), seat at SEATY
function seated(x, s, extra) { const oy = SEATY + .39 * s; const r = Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (1500 - oy) / s, 1], R: [.1, (1500 - oy) / s, -1] } }, extra); if (!r.arms) r.arms = { L: [-.04, -.39, -1], R: [.04, -.39, -1] }; return r; } // hands resting in the lap, elbows out
function chair(ctx, x, col = '#5a8ab0') { rrect(ctx, x - 70, SEATY - 10, 140, 26, 6); fillStroke(ctx, col, 6); rrect(ctx, x - 64, SEATY - 160, 128, 140, 12); fillStroke(ctx, col, 6); line(ctx, x - 55, SEATY + 16, x - 60, 1500, 8, '#8a8f99'); line(ctx, x + 55, SEATY + 16, x + 60, 1500, 8, '#8a8f99'); }
function waitingRoom(ctx, t) {
  ctx.fillStyle = '#e6efe8'; ctx.fillRect(-300, -300, W + 600, 2400);
  ctx.fillStyle = '#cfe0d4'; ctx.fillRect(-300, 1060, W + 600, 440); line(ctx, -300, 1060, W + 300, 1060, 5, 'rgba(0,0,0,.2)');
  // tl lights
  for (const x of [300, 780]) { rrect(ctx, x - 160, 330, 320, 30, 10); fillStroke(ctx, '#ffffff', 5); const g = ctx.createRadialGradient(x, 360, 10, x, 360, 400); g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 400, 330, 800, 500); }
  // posters + door
  rrect(ctx, 620, 520, 200, 260, 8); fillStroke(ctx, '#ffffff', 6); text(ctx, '+', 720, 620, 110, '#2f8048', INK, 0); text(ctx, 'griep?', 720, 730, 34, INK, INK, 0);
  rrect(ctx, 870, 560, 120, 160, 8); fillStroke(ctx, '#ffe9a0', 6);
  rrect(ctx, 20, 640, 220, 420, 8); fillStroke(ctx, '#c8b8a0', 7); circle(ctx, 210, 860, 12); fillStroke(ctx, '#e8b830', 4);
  ctx.fillStyle = '#b8c4bc'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7);
}
function sepiaRoom(ctx, t) { ctx.fillStyle = '#d8c09a'; ctx.fillRect(-300, -300, W + 600, 2400); for (let x = -300; x < W + 300; x += 120) line(ctx, x, -300, x, 1500, 4, 'rgba(90,60,30,.2)'); ctx.fillStyle = '#9a7a52'; ctx.fillRect(-300, 1500, W + 600, 900); line(ctx, -300, 1500, W + 300, 1500, 7); }
function clerkTable(ctx, x, y, w) { rrect(ctx, x - w / 2, y - 24, w, 40, 6); fillStroke(ctx, '#8a5a3a', 7); line(ctx, x - w / 2 + 30, y + 16, x - w / 2 + 30, 1500, 14); line(ctx, x + w / 2 - 30, y + 16, x + w / 2 - 30, 1500, 14); }
function ledger(ctx, x, y, names, k) { ctx.save(); ctx.translate(x, y); rrect(ctx, -130, -40, 260, 50, 4); fillStroke(ctx, '#fbf3df', 5); ctx.restore(); }
function card(ctx, x, y, s, txt, rot = 0, col = '#fbf3df') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -150, -80, 300, 160, 12); fillStroke(ctx, col, 7); if (txt) text(ctx, txt, 0, 4, txt.length > 9 ? 36 : 46, INK, INK, 0); else line(ctx, -100, 30, 100, 30, 4, 'rgba(0,0,0,.3)'); ctx.restore(); }
function quill(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-30, -90, 10, -190); ctx.quadraticCurveTo(30, -90, 0, 0); fillStroke(ctx, '#ffffff', 5); line(ctx, 0, 0, 4, 30, 5); ctx.restore(); }
function cabinet(ctx, x, y, s, t, filled) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -820, 520, 820, 12); fillStroke(ctx, '#a8784a', 9); rrect(ctx, -240, -800, 480, 90, 8); fillStroke(ctx, '#fbf3df', 6); text(ctx, 'BURGERLIJKE STAND', 0, -755, 34, INK, INK, 0);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const i = r * 3 + c, x0 = -230 + c * 155, y0 = -690 + r * 112; rrect(ctx, x0, y0, 145, 100, 6); fillStroke(ctx, '#c8945a', 5); rrect(ctx, x0 + 50, y0 + 44, 45, 14, 7); fillStroke(ctx, '#8a8f99', 3); if (i < filled) { rrect(ctx, x0 + 25, y0 + 12, 95, 26, 3); fillStroke(ctx, '#ffffff', 3); } } ctx.restore(); }
function friesland(ctx, x, y, s, zk) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -300, -340, 600, 680, 20); fillStroke(ctx, '#8fd0f0', 8); ctx.save(); rrect(ctx, -300, -340, 600, 680, 20); ctx.clip();
  const z = lerp(1, 2.2, zk); ctx.scale(z, z); ctx.translate(lerp(0, 30, zk), lerp(0, 200, zk));
  ctx.beginPath(); [[-120, -240], [10, -270], [140, -230], [200, -100], [190, 60], [120, 220], [0, 290], [-120, 250], [-170, 120], [-150, -20], [-200, -120]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 6 / z);
  ctx.beginPath(); [[-120, -240], [10, -270], [70, -230], [30, -150], [-60, -130], [-110, -170]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fillStroke(ctx, '#ffd23a', 6 / z);
  text(ctx, 'Friesland', -30, -195, 26, INK, INK, 0); ctx.restore(); rrect(ctx, -300, -340, 600, 680, 20); fillStroke(ctx, null, 8); ctx.restore(); }

function mytheStamp(ctx, x, y, s, txt, k, hk) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-.2); const sc = lerp(2.4, 1, easeIn(k)) * s * (1 + .05 * hk); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, k * 2); rrect(ctx, -300, -95, 600, 190, 20); ctx.lineWidth = 22; ctx.strokeStyle = '#c8202f'; ctx.stroke(); text(ctx, txt, 0, 6, 140, '#c8202f', INK, 0); ctx.restore(); }
// ===================== v2: completely new visuals =====================
function brassPlate(ctx, x, y, s, txt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -330, -110, 660, 220, 26); fillStroke(ctx, '#d9a93a', 12); rrect(ctx, -300, -82, 600, 164, 16); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(120,80,10,.5)'; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(-300, -82); ctx.lineTo(-120, -82); ctx.lineTo(-220, 82); ctx.lineTo(-300, 82); ctx.closePath(); ctx.fill(); for (const [sx, sy] of [[-300, -80], [300, -80], [-300, 80], [300, 80]]) { circle(ctx, sx, sy, 13); fillStroke(ctx, '#b88a2a', 4); line(ctx, sx - 7, sy, sx + 7, sy, 3); } ctx.font = 'italic 800 52px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3a2a10'; ctx.fillText(txt, 0, 8); ctx.restore(); }
function inkSplats(ctx, x, y, k, seed = 3) { if (k <= 0) return; const R = rng(seed); ctx.save(); ctx.fillStyle = '#c8202f'; for (let i = 0; i < 9; i++) { const a = R() * TAU, d = (120 + R() * 220) * k; circle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * .6, 6 + R() * 14); ctx.fill(); } ctx.restore(); }
function clipboardBig(ctx, x, y, s, rows, ticks, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -300, 520, 600, 18); fillStroke(ctx, '#c98b4a', 9); rrect(ctx, -220, -250, 440, 520, 8); fillStroke(ctx, '#ffffff', 6); rrect(ctx, -80, -330, 160, 60, 14); fillStroke(ctx, '#9aa6b8', 6); text(ctx, 'WACHTLIJST', 0, -200, 40, '#2f8acb', INK, 0);
  rows.forEach((r, i) => { const y0 = -120 + i * 110; rrect(ctx, -190, y0 - 28, 56, 56, 8); fillStroke(ctx, '#ffffff', 5); ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '700 40px Poppins, sans-serif'; ctx.fillStyle = INK; ctx.fillText(r, -110, y0); ctx.restore(); const k = clamp(ticks[i]); if (k > 0) { ctx.beginPath(); ctx.moveTo(-182, y0); ctx.lineTo(-166, y0 + 18); ctx.lineTo(lerp(-166, -130, k), lerp(y0 + 18, y0 - 30, k)); ctx.lineWidth = 9; ctx.strokeStyle = '#2f8048'; ctx.stroke(); } });
  ctx.restore(); }
function tearCalendar(ctx, x, y, s, year, flip) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -230, -260, 460, 520, 24); fillStroke(ctx, '#ffffff', 10); rrect(ctx, -230, -260, 460, 130, [24, 24, 0, 0]); fillStroke(ctx, '#d8443a', 10); for (const rx of [-120, 0, 120]) { rrect(ctx, rx - 12, -290, 24, 70, 12); fillStroke(ctx, '#ccd3de', 6); } text(ctx, 'JAAR', 0, -190, 56, '#ffffff', INK, 0); text(ctx, String(year), 0, 60, 150, INK, INK, 0);
  if (flip > 0 && flip < 1) { ctx.save(); ctx.translate(0, -130); ctx.rotate(-flip * 1.4); ctx.translate(flip * 300, -flip * 400); ctx.globalAlpha = 1 - flip; rrect(ctx, -230, 0, 460, 390, 10); fillStroke(ctx, '#f6f2e8', 8); ctx.restore(); }
  ctx.restore(); }
function hourglass(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -70, -110, 140, 20, 6); fillStroke(ctx, '#a8784a', 5); rrect(ctx, -70, 90, 140, 20, 6); fillStroke(ctx, '#a8784a', 5); ctx.beginPath(); ctx.moveTo(-55, -90); ctx.lineTo(55, -90); ctx.lineTo(8, 0); ctx.lineTo(55, 90); ctx.lineTo(-55, 90); ctx.lineTo(-8, 0); ctx.closePath(); fillStroke(ctx, 'rgba(190,230,255,.6)', 6); const k = (t * .4) % 1; ctx.fillStyle = '#e8c060'; ctx.beginPath(); ctx.moveTo(-40 * (1 - k), -80 + 70 * k); ctx.lineTo(40 * (1 - k), -80 + 70 * k); ctx.lineTo(4, -5); ctx.lineTo(-4, -5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-45, 85); ctx.lineTo(45, 85); ctx.lineTo(10 * (1 - k) + 2, 85 - 60 * k); ctx.lineTo(-10 * (1 - k) - 2, 85 - 60 * k); ctx.closePath(); ctx.fill(); line(ctx, 0, -5, 0, 80, 3, '#e8c060'); ctx.restore(); }
function corkBoard(ctx, x, y, w, h) { rrect(ctx, x - w / 2, y - h / 2, w, h, 16); fillStroke(ctx, '#8a5a3a', 10); rrect(ctx, x - w / 2 + 24, y - h / 2 + 24, w - 48, h - 48, 8); fillStroke(ctx, '#d8a868', 5); ctx.fillStyle = 'rgba(120,70,30,.25)'; const R = rng(9); for (let i = 0; i < 60; i++) { circle(ctx, x - w / 2 + 30 + R() * (w - 60), y - h / 2 + 30 + R() * (h - 60), 3); ctx.fill(); } }
function nameTag(ctx, x, y, s, txt, rot, col = '#fff6c8') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -170, -50, 340, 100, 8); fillStroke(ctx, col, 6); circle(ctx, 0, -42, 12); fillStroke(ctx, '#d8443a', 4); text(ctx, txt, 0, 8, txt.length > 11 ? 38 : 44, INK, INK, 0); ctx.restore(); }
function timeline(ctx, k, t) { const y = 760; line(ctx, 90, y, lerp(90, 990, k), y, 14, INK); line(ctx, 90, y, lerp(90, 990, k), y, 6, '#ffffff'); if (k > .95) { ctx.beginPath(); ctx.moveTo(1000, y); ctx.lineTo(960, y - 26); ctx.lineTo(960, y + 26); ctx.closePath(); fillStroke(ctx, '#ffffff', 6); } }
function conveyor(ctx, y, t) { rrect(ctx, -100, y, W + 200, 70, 30); fillStroke(ctx, '#5a5f6a', 8); for (let i = 0; i < 14; i++) { const x = ((i * 100 + t * 220) % 1400) - 150; circle(ctx, x, y + 35, 18); fillStroke(ctx, '#9aa6b8', 5); } }
function bigBook(ctx, x, y, s, open, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow > 0) { const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 300); g.addColorStop(0, `rgba(255,230,140,${.6 * glow})`); g.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = g; ctx.fillRect(-320, -320, 640, 640); } rrect(ctx, -240, -170, 480, 340, 18); fillStroke(ctx, '#7a2a2a', 10); rrect(ctx, -220, -150, 440, 300, 10); fillStroke(ctx, '#fbf3df', 6); line(ctx, 0, -150, 0, 150, 6, 'rgba(0,0,0,.25)'); text(ctx, 'BURGERLIJKE', -110, -40, 30, '#7a2a2a', INK, 0); text(ctx, 'STAND', -110, 0, 40, '#7a2a2a', INK, 0); for (let i = 0; i < 6; i++) line(ctx, 30, -100 + i * 40, 190, -100 + i * 40, 5, 'rgba(0,0,0,.2)'); ctx.restore(); }
function puzzleNL(ctx, x, y, s, pop, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const shapes = [[['Noord', -40, -150], [[-150, -60], [-60, -120], [60, -110], [40, -20], [-60, 10], [-140, -10]]], [['', 90, -70], [[60, -110], [180, -140], [210, -20], [150, 40], [40, -20]]], [['', -40, 90], [[-140, -10], [-60, 10], [40, -20], [150, 40], [120, 170], [-20, 230], [-120, 160]]]];
  ctx.beginPath(); [[-150, -60], [-60, -120], [60, -110], [180, -140], [210, -20], [150, 40], [120, 170], [-20, 230], [-120, 160], [-140, -10]].forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fillStroke(ctx, '#f2dca0', 7);
  line(ctx, -60, 10, 150, 40, 4, 'rgba(0,0,0,.3)'); line(ctx, 40, -20, 60, -110, 4, 'rgba(0,0,0,.3)');
  // Friesland piece lifts out and glows
  const fp = [[-60, -150], [60, -160], [70, -100], [-10, -80], [-70, -100]];
  ctx.save(); ctx.translate(0, -60 * pop); ctx.rotate(-.08 * pop); if (pop > 0) { ctx.shadowColor = 'rgba(255,220,80,.9)'; ctx.shadowBlur = 40 * pop; } ctx.beginPath(); fp.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fillStroke(ctx, '#ffd23a', 7); ctx.shadowBlur = 0; text(ctx, 'Friesland', 0, -118, 26, INK, INK, 0); ctx.restore();
  ctx.restore(); }

// ===== 0. Hook: a brass plate "Fam. Naaktgeboren" fills the frame, Tim's face right beside it; a red MYTHE? stamp SLAMS on it with ink splats =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  const st = .3, sk = clamp((t - st) / .13), hk = hitK(t, st + .1, .35), turn = t > wd(9) - .1, nk = hitK(t, wd(9), .3);
  ctx.save(); const [sx, sy] = shake(t, 24 * hk + 10 * nk, 3); ctx.translate(sx, sy);
  const z = 1 + lt * .05; ctx.translate(540, 820); ctx.scale(z, z); ctx.translate(-540, -820);
  ctx.fillStyle = '#2f63c9'; ctx.fillRect(-200, -200, W + 400, H + 400); for (let x = -200; x < W + 200; x += 120) line(ctx, x, -200, x, H + 200, 6, 'rgba(0,0,0,.12)');
  brassPlate(ctx, 540, 600, 1.4, 'Fam. Naaktgeboren');
  inkSplats(ctx, 540, 600, sk * (1 - clamp((t - st - .6) / 1.5) * 0), 5);
  mytheStamp(ctx, 540, 600, 1.15, 'MYTHE?', sk, hk + nk);
  // Tim's big face peeking in from the right
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1240); ctx.clip();
  drawGuy(ctx, { x: 760, y: 1020 + .835 * 1250, s: 1250, shadow: false, face: turn ? { eyes: 'half', mouth: 'flat', look: [0, 0], browOne: 1, turn: -.2 } : { eyes: 'wide', mouth: 'o', mouthS: 1.8, look: [-1, -.3], browUp: 1, turn: -.5 } });
  ctx.restore();
  ctx.restore();
  label(ctx, 'EXPRES OM NAPOLEON TE PESTEN?', 540, 200, 50, 1, '#fff', '#2a2530');
  if (turn) slam(ctx, 'KLOPT NIET.', 300, 900, 72, t, wd(9) - .05, '#c8202f', -.05);
} });

// ===== 1. Waiting room, split: top — the assistant's clipboard, names get ticked as she calls them; bottom — Tim close-up, hand over his mouth, trying not to laugh =====
SHOTS.push({ start: B[1], end: B[2], tr: 'whip', draw(ctx, lt, t) {
  const D = 700, giggle = t > wd(12);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, D); ctx.clip(); ctx.fillStyle = '#e6efe8'; ctx.fillRect(0, 0, W, D);
  clipboardBig(ctx, 540, 400, .95, ['Naaktgeboren', 'Vroegindewei', 'Zondervan'], [(t - wd(12)) / .25, (t - wd(14)) / .25, 0], t);
  const pen = t < wd(14) + .2 ? [250, 290] : [250, 400]; ctx.save(); ctx.translate(pen[0] + 30, pen[1]); ctx.rotate(-.6); rrect(ctx, -10, -120, 20, 120, 6); fillStroke(ctx, '#2f63c9', 5); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, D, W, H - D); ctx.clip(); ctx.fillStyle = '#cfe0d4'; ctx.fillRect(0, D, W, H - D);
  const shakeT = giggle ? Math.sin(t * 38) * .025 : 0;
  drawGuy(ctx, { x: 540, y: 980 + .835 * 900, s: 900, shadow: false, headTilt: shakeT, arms: giggle ? { L: [.02, -.775, -1], R: [.125, -.375] } : null, face: giggle ? { eyes: 'happy', mouth: 'grin', blush: 1 } : { eyes: 'normal', mouth: 'smile', look: [0, -1] } });
  if (giggle) { const hx = 540, hy = 980; ctx.save(); ctx.translate(hx + 4, hy + 60); ctx.rotate(-.15); ellipse(ctx, 0, 0, 56, 34); fillStroke(ctx, '#ffffff', 7); ctx.restore(); for (const sd of [-1, 1]) { const ph = (t * 1.8 + (sd > 0 ? .5 : 0)) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(hx + sd * 105, hy + 10 + ph * 60); ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(12, 0, 0, 8); ctx.quadraticCurveTo(-12, 0, 0, -16); fillStroke(ctx, '#8fd3ff', 4); ctx.restore(); } text(ctx, 'pff', hx + 230, hy - 80 - ((t * 60) % 40), 50, '#ffffff', INK, 7); }
  ctx.restore();
  line(ctx, 0, D, W, D, 18, INK); line(ctx, 0, D, W, D, 10, '#ffffff');
  grade5(ctx, 'office');
} });

// ===== 2. 1811: tear-off calendar pages fly back to 1811; Napoleon close-up unrolls a scroll to the floor; two villagers whisper (hourglass = temporary); silly name tags slap onto a cork board =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  const cal = wd(17) - .1, nap = wd(26) - .1, wh = wd(32) - .1;
  if (t < cal + .45) { // calendar flying back
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 760, -1.2);
    const u = clamp((t - B[2]) / (cal + .2 - B[2])), yr = Math.round(lerp(2025, 1811, easeIn(u)));
    tearCalendar(ctx, 540, 760, 1.3, yr, (t * 9) % 1 * (u < 1 ? 1 : 0));
    grade3(ctx, 'sepia', t); vhs(ctx, t, '◀◀', 1.2); return;
  }
  if (t < nap) { // Napoleon close-up, the scroll unrolls to the floor
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 300, 600, .2);
    drawGuy(ctx, Object.assign({ x: 300, y: 560 + .835 * 1100, s: 1100, shadow: false, arms: { L: [.3, -.62], R: [.38, -.66] }, face: { eyes: 'normal', mouth: Math.sin(t * 18) > 0 ? 'open' : 'flat', turn: .3, browAng: .25 } }, NAP));
    const k = easeOut(clamp((t - cal - .5) / .7));
    ctx.save(); ctx.translate(720, 640); rrect(ctx, -170, 0, 340, 20 + 1100 * k, 6); fillStroke(ctx, '#f2e2b8', 7); ctx.save(); ctx.beginPath(); ctx.rect(-170, 0, 340, 20 + 1100 * k); ctx.clip(); ctx.font = 'italic 700 48px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#4a3018'; ['DECREET', '18 aug 1811', '', 'ACHTERNAAM', 'VERPLICHT'].forEach((l, i) => ctx.fillText(l, 0, 80 + i * 80)); ctx.restore(); circle(ctx, 0, 20 + 1100 * k, 34); fillStroke(ctx, '#f2e2b8', 7); ctx.restore();
    label(ctx, '1811', 540, 200, 84, 1, '#fff', '#7a4a2a');
    grade3(ctx, 'sepia', t); return;
  }
  if (t < wh) { // whispering villagers, hourglass thought
    ctx.save(); ctx.translate(0, UP); sepiaRoom(ctx, t);
    drawGuy(ctx, { x: 380, y: 1500, s: 720, noZip: true, cols: { jacket: '#8a6a4a', jacketDk: '#6a5038', hair: '#c8903a', hairDk: '#8a6020' }, arms: { L: [-.125, -.375], R: [.22, -.78, 1] }, face: { eyes: 'half', mouth: 'smile', turn: .6, look: [1, 0] } });
    drawGuy(ctx, { x: 720, y: 1500, s: 700, noZip: true, longHair: true, cols: { jacket: '#6a8a6a', jacketDk: '#4e6a4e', hair: '#5a3a20', hairDk: '#3a2410' }, face: { eyes: 'happy', mouth: 'grin', turn: -.5, look: [-1, 0] } });
    ctx.restore();
    thoughtCloud(ctx, 560, 380, 440, 300, clamp((t - nap) / .3), (c) => { hourglass(c, 0, 0, 1.1, t); });
    slam(ctx, 'TIJDELIJK…', 540, 160, 64, t, wd(30) - .05, '#7a4a2a', -.04);
    grade3(ctx, 'sepia', t); return;
  }
  // silly name tags slap onto a cork board; villagers giggle below
  burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 600, .15);
  corkBoard(ctx, 540, 600, 860, 640);
  [['Naaktgeboren', wd(34), -.08, 330, 420], ['Boerendans', wd(35) + .05, .06, 730, 520], ['Pannekoek', wd(36) + .05, -.04, 380, 720], ['Vroegindewei', wd(38), .07, 720, 790]].forEach(([n, t0, r, x, y]) => { const k = clamp((t - t0) / .15); if (k > 0) nameTag(ctx, x, y, lerp(2.2, 1.3, easeIn(k)), n, r); });
  ctx.save(); for (let i = 0; i < 4; i++) drawGuy(ctx, { x: 160 + i * 250, y: 1240, s: 360, noZip: true, longHair: i % 2 === 1, cols: { jacket: ['#8a6a4a', '#6a8a6a', '#8a7a5a', '#7a5a7a'][i], jacketDk: '#555', hair: ['#c8903a', '#5a3a20', '#2a1a10', '#c8c8d0'][i], hairDk: '#2a1a10' }, headTilt: Math.sin(t * 30 + i) * .05, face: { eyes: 'happy', mouth: 'grin', blush: 1 } }); ctx.restore();
  slam(ctx, 'OM DE FRANSEN TE PESTEN', 540, 160, 50, t, wd(37) - .05, '#2a4aa8', -.03);
  grade3(ctx, 'sepia', t);
} });

// ===== 3. Explanation: MYTHE stamp on the board (tags fall); a timeline with "Naaktgeboren" before 1811; a conveyor belt into the big BURGERLIJKE STAND book; a man with a ??? tag gets a pen =====
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  const tl = wd(44) - .1, cv = wd(51) - .1, bl = wd(56) - .1;
  if (t < tl) {
    const sk = clamp((t - wd(42) + .05) / .13), hk = hitK(t, wd(42) + .08, .35), fall = clamp((t - wd(42) - .3) / .8);
    ctx.save(); const [sx, sy] = shake(t, 16 * hk, 3); ctx.translate(sx, sy);
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 600, .15); corkBoard(ctx, 540, 600, 860, 640);
    [['Naaktgeboren', -.08, 330, 420], ['Boerendans', .06, 730, 520], ['Pannekoek', -.04, 380, 720], ['Vroegindewei', .07, 720, 790]].forEach(([n, r, x, y], i) => nameTag(ctx, x + fall * (i % 2 ? 60 : -60), y + easeIn(fall) * (900 + i * 80), 1.3, n, r + fall * (i % 2 ? 1.5 : -1.5)));
    mytheStamp(ctx, 540, 620, 1.05, 'MYTHE', sk, hk); ctx.restore();
    grade3(ctx, 'sepia', t); return;
  }
  if (t < cv) { // timeline: the name already existed long before 1811
    burstBg(ctx, t, '#c89a5a', '#d8ae70', 540, 760, .1);
    const k = easeOut(clamp((t - tl) / .5)); timeline(ctx, k, t);
    const nk = clamp((t - tl - .3) / .3); if (nk > 0) { ctx.save(); ctx.translate(800, 760); ctx.scale(backOut(nk) * 1.5, backOut(nk) * 1.5); line(ctx, 0, -40, 0, 40, 10, INK); circle(ctx, 0, -70, 40); ctx.fillStyle = '#2a3a7a'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-60, -90); ctx.quadraticCurveTo(0, -150, 60, -90); ctx.closePath(); ctx.fillStyle = '#1e1c24'; ctx.fill(); text(ctx, '1811', 0, 100, 54, '#ffffff', INK, 8); ctx.restore(); }
    const dk = clamp((t - wd(46) + .1) / .3); if (dk > 0) { ctx.save(); ctx.translate(320, 520); ctx.rotate(-.05); ctx.scale(backOut(dk) * 1.25, backOut(dk) * 1.25); rrect(ctx, -200, -130, 400, 260, 10); fillStroke(ctx, '#e8d4a0', 7); ctx.font = 'italic 700 46px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#4a3018'; ctx.fillText('Naaktgeboren', 0, 10); ctx.fillStyle = 'rgba(74,48,24,.5)'; ctx.font = 'italic 600 30px Georgia, serif'; ctx.fillText('oud register', 0, 70); ctx.restore(); line(ctx, 320, 690, 320, 750, 6, INK); }
    slam(ctx, 'AL VÓÓR 1811', 540, 220, 80, t, wd(49) - .05, '#7a4a2a', -.04);
    grade3(ctx, 'sepia', t); return;
  }
  // conveyor into the big book; then the nameless man gets a pen
  ctx.save(); ctx.translate(0, UP); sepiaRoom(ctx, t);
  conveyor(ctx, 1430, t);
  bigBook(ctx, 800, 1060, .95, 1, .6 + .4 * Math.sin(t * 6));
  const people = 4; for (let i = 0; i < people; i++) { const x = ((t - cv) * 260 + i * 260) % 1100 - 200; if (x > 700 && t < bl) continue; const nameless = t > bl && i === 0; const px = nameless ? 420 : x; if (t > bl && i !== 0) continue; drawGuy(ctx, { x: px, y: 1430, s: 540, noZip: true, cols: { jacket: ['#8a6a4a', '#6a8a6a', '#8a7a5a', '#7a5a7a'][i], jacketDk: '#555', hair: ['#c8903a', '#5a3a20', '#2a1a10', '#c8c8d0'][i], hairDk: '#2a1a10' }, arms: nameless ? { L: [-.125, -.375], R: [.28, -.62, 1] } : null, face: nameless ? { eyes: 'wide', mouth: 'o', look: [1, 0] } : { eyes: 'normal', mouth: 'smile', turn: .5 } }); if (!nameless) nameTag(ctx, px, 1430 - 540 * .55, .45, '✓', 0); else { nameTag(ctx, px, 1430 - 540 * .55, .5, '???', 0, '#ffffff'); const pk = clamp((t - bl - .3) / .3); if (pk > 0) { ctx.save(); ctx.translate(lerp(900, px + 160, easeOut(pk)), 1430 - 540 * .62); ctx.rotate(-.8); rrect(ctx, -10, -90, 20, 100, 6); fillStroke(ctx, '#2f63c9', 5); ctx.restore(); } } }
  ctx.restore();
  if (t < bl) label(ctx, 'IEDEREEN REGISTREREN', 540, 220, 60, clamp((t - cv) / .15), '#fff', '#7a4a2a');
  else slam(ctx, 'KIES ER EEN!', 540, 220, 78, t, wd(62) - .05, '#2a4aa8', -.04);
  grade3(ctx, 'sepia', t);
} });

// ===== 4. Friesland pops out of a puzzle map of NL; close-up: ZONDERVAN written letter by letter; pull back: smug Frisian (arms folded), baffled clerk =====
SHOTS.push({ start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
  const wr = wd(72) - .1, pull = wd(76) - .1;
  if (t < wr) {
    burstBg(ctx, t, '#5fa8d8', '#76b8e2', 540, 760, .12);
    puzzleNL(ctx, 540, 820, 1.9, easeOut(clamp((t - wd(69)) / .4)), t);
    slam(ctx, 'FRIESLAND', 540, 220, 84, t, wd(69) - .05, '#2a4aa8', -.04);
    grade3(ctx, 'sepia', t); return;
  }
  if (t < pull) { // close-up of the card being written
    ctx.fillStyle = '#c8a878'; ctx.fillRect(0, 0, W, H);
    const lk = clamp((t - wr - .1) / (pull - wr - .3)), txt = 'ZONDERVAN'.slice(0, Math.ceil(lk * 9));
    ctx.save(); ctx.translate(540, 760); ctx.rotate(-.04); rrect(ctx, -460, -200, 920, 400, 20); fillStroke(ctx, '#fbf3df', 10); line(ctx, -400, 120, 400, 120, 5, 'rgba(0,0,0,.25)'); text(ctx, 'naam:', -330, -120, 40, '#6a7488', INK, 0); ctx.font = '800 120px Poppins, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK; ctx.fillText(txt, -400, 30); const tw = ctx.measureText(txt).width; ctx.restore();
    ctx.save(); ctx.translate(540 - 400 + tw + 40, 760); ctx.rotate(-.5); quill(ctx, 0, 0, 1.3, Math.sin(t * 20) * .1); ctx.restore();
    grade3(ctx, 'sepia', t); return;
  }
  ctx.save(); ctx.translate(0, UP); cam(ctx, t - pull, 1.08, 1.0, B[5] - pull, 560, 1300, 2, 5);
  sepiaRoom(ctx, t);
  drawGuy(ctx, Object.assign({ x: 860, y: 1500, s: 620, arms: { L: [-.2, -.95, 1], R: [-.15, -.45, 1] }, face: { eyes: 'wide', mouth: 'wavy', look: [-1, .6], browUp: 1, turn: -.3 } }, CLERK));
  clerkTable(ctx, 760, 1260, 380); card(ctx, 760, 1170, .7, 'ZONDERVAN', -.04);
  drawGuy(ctx, { x: 360, y: 1500, s: 680, noZip: true, cols: { jacket: '#3a5a9a', jacketDk: '#2a4278', hair: '#e8c060', hairDk: '#b8903a' }, arms: ZCROSS, face: { eyes: 'half', mouth: 'grin', turn: .3, look: [1, .2], browOne: 1 } });
  ctx.restore();
  questionMark(ctx, 900, 380, .9, clamp((t - pull - .2) / .25), t);
  slam(ctx, 'PRIMA ZONDER!', 540, 220, 76, t, wd(84) - .05, '#2a4aa8', -.04);
  grade3(ctx, 'sepia', t);
} });

// ===== 5. Waiting room, lights dim, a spotlight: "Meneer Zondervan?" — he rises in slow motion, shades on, arms folded; everyone turns; Tim nods =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  const call = wd(96) - .1, dim = clamp((t - call) / .4), rise = clamp((t - call - .4) / 1.1), turnK = clamp((t - call - .4) / .3);
  ctx.save(); ctx.translate(0, UP); cam(ctx, lt, 1.0, 1.06, B[6] - B[5], 640, 1250, 2, 8);
  waitingRoom(ctx, t); [460, 610, 760, 910].forEach(x => chair(ctx, x));
  drawGuy(ctx, Object.assign({ x: 140, y: 1500, s: 560, arms: { L: [-.125, -.375], R: [.2, -.55, 1] }, prop: (c, k, p) => { if (k === 'R') P.clipboard(c, p); }, face: { eyes: 'normal', mouth: t > call && t < call + .8 && Math.sin(t * 20) > 0 ? 'open' : 'smile', turn: .4, look: [1, 0] } }, NURSE));
  drawGuy(ctx, seated(460, 520, { noZip: true, cols: { jacket: '#ff9a2a', jacketDk: '#d87a1a', hair: '#3a2a22', hairDk: '#1a1008' }, face: { eyes: turnK > 0 ? 'wide' : 'half', mouth: turnK > 0 ? 'o' : 'flat', look: [turnK > 0 ? 1 : 0, -.3], turn: turnK * .5 } }));
  const nod = t > wd(100) ? Math.abs(Math.sin((t - wd(100)) * 6)) * .15 : 0;
  drawGuy(ctx, seated(610, 520, { headTilt: -nod, face: { eyes: 'normal', mouth: t > wd(100) ? 'smile' : 'flat', look: [turnK > 0 ? 1 : 0, -.3], turn: turnK * .5 } }));
  drawGuy(ctx, seated(760, 520, { noZip: true, cols: { jacket: '#7a9a6a', jacketDk: '#5f7d52', hair: '#c8c8d0', hairDk: '#9a9aa6' }, face: { eyes: turnK > 0 ? 'wide' : 'closed', mouth: 'flat', look: [1, -.3], turn: turnK * .5 } }));
  // dim the room, spotlight on Zondervan
  if (dim > 0) { ctx.save(); ctx.fillStyle = `rgba(10,10,30,${.55 * dim})`; ctx.fillRect(-300, -300, W + 600, 2400); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(910, 1100, 40, 910, 1150, 420); g.addColorStop(0, `rgba(255,240,180,${.45 * dim})`); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(840, -300); ctx.lineTo(980, -300); ctx.lineTo(1160, 1500); ctx.lineTo(660, 1500); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (rise <= 0) drawGuy(ctx, seated(910, 520, Object.assign({}, ZONDER, { arms: ZCROSS, face: { eyes: 'normal', mouth: 'flat' } })));
  else { const e = ease(rise); drawGuy(ctx, Object.assign({}, ZONDER, { x: 910, y: lerp(SEATY + .39 * 520, 1500, e), s: lerp(520, 600, e), shadow: false, arms: ZCROSS, legs: e < 1 ? { L: [-.1, lerp((1500 - SEATY - .39 * 520) / 520, 0, e), 1], R: [.1, lerp((1500 - SEATY - .39 * 520) / 520, 0, e), -1] } : undefined, face: { eyes: 'normal', mouth: 'smile', turn: -.2 } })); for (let i = 0; i < 4; i++) sparkle(ctx, 910 + Math.cos(t * 3 + i * 1.6) * 180, 950 + Math.sin(t * 3 + i * 1.6) * 170, 24, .8 * rise); }
  ctx.restore();
  if (t > call) speech(ctx, 330, 380, 'Meneer Zondervan?', 50, clamp((t - call) / .15), -1);
  if (t > wd(99)) slam(ctx, 'DE ECHTE REBEL', 600, 560, 66, t, wd(99) - .05, '#2a2530', .04);
  grade5(ctx, 'office');
} });
