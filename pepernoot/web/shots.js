// ---------- shot list: "Waarom zijn kruidnoten geen pepernoten?" (Tim + Sanne, three voices) ----------
const SHOTS = [];
window.LOOP = false;
const wd = i => WORDS[i].s, we = i => WORDS[i].e;
const B = [0, wd(7) - .1, wd(12) - .1, wd(29) - .1, wd(41) - .1, wd(50) - .1, wd(64) - .1, wd(84) - .1, wd(98) - .1, wd(113) - .1, VO_DUR + .3];
const SEAT = 1500 - 150 * .9; // sofa cushion top (sofa at y 1500, scale .9)
function sitFront(x, s, extra) { const oy = SEAT + .39 * s; return Object.assign({ x, y: oy, s, shadow: false, legs: { L: [-.1, (1500 - oy) / s, 1], R: [.1, (1500 - oy) / s, -1] } }, extra); }
function walkLegs(ph, amp = 1) { const a = Math.sin(ph), b = Math.sin(ph + Math.PI); return { L: [-.045 + a * .07 * amp, -Math.max(0, Math.cos(ph)) * .05 * amp, -1], R: [.045 + b * .07 * amp, -Math.max(0, Math.cos(ph + Math.PI)) * .05 * amp, -1] }; }
// Tim on the sofa with the big bag on his lap; `cover` = his hand hides the label
function timWithBag(t, s, o = {}) {
  // Tim sits on the sofa; the big bag simply stands in front of him (he does not hold it).
  // Back side towards us (no label) until o.front; o.lift makes it hop.
  const x = o.x || 470;
  drawGuy(ctx_(), sitFront(x, s, { arms: o.arms || { L: [-.12, -.36], R: [.12, -.36] }, face: o.face || { eyes: 'happy', mouth: 'grin', blush: true }, headTilt: o.tilt || 0 }));
  const k = s / 600 * .42, hop = (o.lift || 0) * 60;
  const turn = o.turn == null ? 1 : o.turn; // 1 = facing us fully; used to squash during the flip
  ctx_().save(); ctx_().translate(x, 1500 - 205 * k - hop); ctx_().scale(Math.max(.05, Math.abs(turn)), 1);
  bigBag(ctx_(), 0, 0, k, 0, true, o.label || 'PEPERNOTEN');
  ctx_().restore();
}
let _ctx = null; const ctx_ = () => _ctx;

// ===== 0. Hook: a round cookie gets stamped GEEN PEPERNOOT; Tim freezes mid-bite =====
SHOTS.push({ start: B[0], end: B[1], tr: 'cut', draw(ctx, lt, t) {
  _ctx = ctx; const hit = lt > .12 ? Math.max(0, 1 - (lt - .12) / .35) : 0;
  ctx.save(); const [sx, sy] = shake(t, 24 * hit, 3); ctx.translate(sx, sy); cam(ctx, lt, 1.0, 1.06, B[1], 540, 900, 2, 1);
  livingRoom(ctx, t);
  drawGuy(ctx, { x: 760, y: 2100, s: 1250, arms: { L: [-.125, -.375], R: [-.2, -.75, -1] }, face: { eyes: 'wide', mouth: 'o', mouthS: 2.2, look: [-1, -.4], browUp: 1, turn: -.3 } });
  kruidnoot(ctx, 540, 860, 220, .2, 4);
  ctx.restore();
  stampMark(ctx, 540, 860, 1.25, clamp(lt / .12), 'GEEN PEPERNOOT');
  if (hit > 0) { ctx.save(); ctx.globalAlpha = hit * .45; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  grade4(ctx, 'cozy', t);
} });

// ===== 1. Pakjesavond: Tim on the sofa, big bag on his lap, beaming =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); ctx.translate(0, -280); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 520, 1100, 3, 2);
  livingRoom(ctx, t); sofa(ctx, 540, 1500, .9);
  const cheer = t > wd(8) - .1;
  timWithBag(t, 560, { face: cheer ? { eyes: 'happy', mouth: 'open', blush: true } : { eyes: 'happy', mouth: 'smile' }, lift: cheer ? Math.abs(Math.sin((t - wd(8)) * 8)) * .15 : 0 });
  label(ctx, 'pakjesavond', 540, 580, 66, clamp((t - wd(7)) / .25), '#fff', '#c8402f');
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 2. Sanne comes in with a bakery bag: "Ik heb échte pepernoten." / "Die heb ik al." =====
SHOTS.push({ start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); ctx.translate(0, -280); cam(ctx, lt, 1.0, 1.04, B[3] - B[2], 560, 1100, 3, 3);
  livingRoom(ctx, t); sofa(ctx, 470, 1500, .9);
  const proud = t > wd(25) - .1;
  timWithBag(t, 560, { x: 400, lift: proud ? Math.max(0, Math.sin(clamp((t - wd(25) + .05) / .45) * Math.PI)) * .8 : 0, face: proud ? { eyes: 'happy', mouth: 'grin', turn: .4, browOne: 1 } : { eyes: 'normal', mouth: 'smile', turn: .4, look: [1, 0] } });
  const walk = clamp((t - B[2]) / 1.1); const sx = lerp(1250, 860, easeOut(walk)); const up = t > wd(23) - .1;
  drawGuy(ctx, Object.assign({ x: sx, y: 1560, s: 560, legs: walk < 1 ? walkLegs(t * 12) : null, arms: { L: up ? [-.12, -.9, 1] : [-.2, -.5, 1], R: [.125, -.375] },
    prop: (c, k, p) => { if (k === 'L') paperBag(c, p[0], p[1] - .06, 1 / 560 * .8, .05, 0); }, face: up ? { eyes: 'happy', mouth: 'open', turn: -.4 } : { eyes: 'normal', mouth: 'smile', turn: -.4 } }, SANNE));
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 3. Soft. Angular. Anise. "Dit is een kapotte taaitaai." =====
SHOTS.push({ start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); const z = 1.35; ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-560, -1020);
  livingRoom(ctx, t); sofa(ctx, 470, 1500, .9);
  const bite = t > wd(33) - .1, sour = t > wd(36) - .1;
  const st = bite ? Math.min(1, (t - wd(33) + .1) / .5) * (1 - clamp((t - wd(35)) / .4)) : 0;
  drawGuy(ctx, sitFront(400, 560, { arms: { L: [-.16, -.42, 1], R: bite ? [.06, -.78, 1] : [.3, -.55, 1] }, face: sour ? { eyes: 'squint', mouth: 'wavy', turn: .3 } : bite ? { eyes: 'closed', mouth: 'o', turn: .3 } : { eyes: 'normal', mouth: 'smile', turn: .3, look: [1, .3] } }));
  // the chunk: held up, bitten, then pulled away from the mouth with a stretchy strand (taaitaai)
  const mx = 400 + .3 * .05 * 560, my = SEAT + .39 * 560 - .835 * 560 + .08 * 560; // mouth
  const pull = st, early = t < wd(33) + .05, hx = bite ? (early ? mx + 40 : mx + 150 + pull * 70) : 400 + .3 * 560, hy = bite ? my - 6 - pull * 20 : SEAT + .39 * 560 - .55 * 560 - 30;
  if (bite && pull > .05) { ctx.save(); ctx.lineCap = 'round'; const w = 22 * (1 - pull * .7); ctx.beginPath(); ctx.moveTo(mx + 6, my); ctx.quadraticCurveTo((mx + hx) / 2, my + 18 * pull, hx - 30, hy); ctx.lineWidth = w + 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = '#c88a4a'; ctx.stroke(); ctx.restore(); }
  pepernootBitten(ctx, hx, hy, 46, .3, bite ? 1 : 0);
  drawGuy(ctx, Object.assign({ x: 820, y: 1560, s: 560, arms: { L: [-.22, -.55, 1], R: [.125, -.375] }, prop: (c, k, p) => { if (k === 'L') paperBag(c, p[0], p[1] - .04, 1 / 560 * .8, .05, 1); }, face: sour ? { eyes: 'half', mouth: 'flat', turn: -.4 } : { eyes: 'happy', mouth: 'smile', turn: -.4 } }, SANNE));
  ctx.restore();
  label(ctx, 'zacht', 260, 380, 58, clamp((t - wd(33)) / .2), INK, '#ffe066');
  label(ctx, 'hoekig', 540, 300, 58, clamp((t - wd(34)) / .2), INK, '#ffe066');
  anise(ctx, 830, 380, 80, clamp((t - wd(35)) / .25));
  grade4(ctx, 'cozy', t);
} });

// ===== 4. "Wacht. Wat heeft Tim dan al die jaren gegeten?" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900, 2, 5);
  livingRoom(ctx, t);
  const ph = t < wd(41) + .35 ? 0 : t < wd(42) ? 1 : 2;
  paperBag(ctx, 170, 1300, 1.1, -.1, 1); bigBag(ctx, 900, 1300, .7, .08, true, 'PEPERNOTEN');
  drawGuy(ctx, { x: 540, y: 2120, s: 1150, face: ph === 2 ? { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: 1 } : { eyes: 'wide', mouth: 'o', look: [ph === 0 ? -1 : 1, .4], browUp: 1 } });
  questionMark(ctx, 820, 380, 1, clamp((t - wd(42)) / .3), t);
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 5. A real pepernoot: rye flour, honey, anise; a chunk of peperkoek (sepia bakery) =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); cam(ctx, lt, 1.0, 1.05, B[6] - B[5], 540, 1000, 3, 6);
  bakery(ctx, t);
  rrect(ctx, 40, 1180, 1000, 40, 8); fillStroke(ctx, '#a8784a', 7); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(60, 1220, 960, 280); line(ctx, 60, 1220, 60, 1500, 6); line(ctx, 1020, 1220, 1020, 1500, 6);
  const cutT = wd(60) - .1, cutting = t > cutT;
  const knead = Math.sin(t * 9);
  drawGuy(ctx, { x: 360, y: 1420, s: 600, shadow: false, hair: 'grey', mustache: true, noZip: true, cols: { jacket: '#f4f1ea', jacketDk: '#ddd6c8' }, arms: cutting ? { L: [-.05, -.45, -1], R: [.32, -.55 + Math.sin(t * 16) * .04, 1] } : { L: [-.06, -.4 + knead * .03, -1], R: [.1, -.4 - knead * .03, 1] }, face: { eyes: 'happy', mouth: 'smile', look: [.5, 1] } });
  if (!cutting) { ellipse(ctx, 360, 1170, 150 + knead * 8, 50 - knead * 4); fillStroke(ctx, '#c8a878', 6); }
  else { const n = Math.min(6, Math.floor((t - cutT) * 7)); rrect(ctx, 520, 1080, 320, 100, 12); fillStroke(ctx, '#9a5a2a', 6); for (let i = 0; i < n; i++) { const k = clamp((t - cutT - i / 7) / .3); pepernoot(ctx, 560 + i * 60, 1150 - k * 60 - (i % 2) * 20, 28, i, 0); }
    label(ctx, 'peperkoek', 680, 980, 54, clamp((t - wd(63)) / .25), '#fff', '#7a4a2a'); }
  sackSmall(ctx, 170, 1170, .9, 'rogge'); honeyPot(ctx, 900, 1175, .9); sackSmall(ctx, 1010, 1170, .6, 'anijs');
  label(ctx, 'roggemeel', 230, 330, 52, clamp((t - wd(56)) / .2), '#fff', '#7a4a2a');
  label(ctx, 'honing', 540, 330, 52, clamp((t - wd(57)) / .2), '#fff', '#c98b2a');
  label(ctx, 'anijs', 840, 330, 52, clamp((t - wd(59)) / .2), '#fff', '#8a4a2a');
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 6. The factory: round hard kruidnoten under an old PEPERNOTEN sign (cool light) =====
SHOTS.push({ start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); cam(ctx, lt, 1.0, 1.05, B[7] - B[6], 540, 900, 3, 7);
  const sw = t > wd(82) - .1 ? Math.sin((t - wd(82)) * 9) * .18 * Math.exp(-(t - wd(82)) * 2) : 0;
  factory(ctx, t, sw);
  label(ctx, 'kruidnoten', 540, 870, 64, clamp((t - wd(69)) / .25), '#fff', '#2f63c9');
  label(ctx, 'mini-speculaasjes', 540, 1250 - 40, 50, clamp((t - wd(70)) / .25), INK, '#ffe066');
  label(ctx, 'bleef hangen', 540, 720, 50, clamp((t - wd(82)) / .25), INK, '#ffe066');
  ctx.restore(); grade4(ctx, 'cool', t);
} });

// ===== 7. Café: someone orders "een Spa"; a bottle without a label arrives; nobody looks up =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); cam(ctx, lt, 1.0, 1.05, B[8] - B[7], 540, 1000, 3, 8);
  cafe(ctx, t);
  cafeTable(ctx, 300, 1200, 380); cafeTable(ctx, 850, 1220, 300);
  drawGuy(ctx, { x: 180, y: 1500, s: 520, shadow: false, cols: { jacket: '#7a4bc4', hair: '#2a2228', hairDk: '#000' }, arms: { L: [-.125, -.375], R: [.25, -.85, 1] }, face: { eyes: 'normal', mouth: t < wd(91) ? 'open' : 'smile', turn: .4 } });
  speech(ctx, 300, 640, 'een Spa graag', 46, clamp((t - wd(88) + .1) / .2), -1);
  const wk = clamp((t - wd(91)) / .5);
  drawGuy(ctx, { x: lerp(560, 430, wk), y: 1500, s: 560, noZip: true, cols: { jacket: '#1a1a1a', jacketDk: '#000', hair: '#7a5230', hairDk: '#5a3a20' }, arms: { L: [-.25, -.55, 1], R: [.125, -.375] },
    prop: (c, k, p) => { if (k === 'L' && wk < 1) waterBottle(c, p[0], p[1], 1 / 560 * .8); }, face: { eyes: 'half', mouth: 'flat', turn: -.4 } });
  if (wk >= 1) waterBottle(ctx, 360, 1200, .8);
  drawGuy(ctx, Object.assign({ x: 860, y: 1500, s: 500, shadow: false, arms: { L: [-.06, -.62, -1], R: [.06, -.62, 1] }, prop: (c, k, p) => { if (k === 'R') P.phone(c, p); }, face: { eyes: 'half', mouth: 'flat', look: [0, 1] } }, { longHair: true, noZip: true, cols: { hair: '#e8c06a', hairDk: '#b8903a', jacket: '#3fa35b', jacketDk: '#2f8048' } }));
  ctx.restore();
} });

// ===== 8. Payoff: Tim turns his bag around: KRUIDNOTEN. Reads it twice. Shrugs. =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  _ctx = ctx; const flip = clamp((t - wd(99)) / .5); const zk = ease(clamp((t - wd(104) + .1) / .5)) * (1 - ease(clamp((t - wd(109) - .3) / .4)));
  ctx.save(); const z = lerp(1, 1.7, zk); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-lerp(520, 470, zk), -lerp(1380, 1330, zk));
  livingRoom(ctx, t); sofa(ctx, 540, 1500, .9);
  const read = t > wd(108) ? Math.sin((t - wd(108)) * 9) : 0;
  timWithBag(t, 560, { label: flip > .5 ? 'KRUIDNOTEN' : 'PEPERNOTEN', turn: Math.cos(flip * Math.PI), lift: Math.sin(flip * Math.PI) * .3, face: t > wd(109) + .2 ? { eyes: 'half', mouth: 'flat', look: [0, 0] } : { eyes: 'wide', mouth: 'flat', look: [read, 1], browUp: flip > .5 ? 1 : 0 } });
  ctx.restore(); grade4(ctx, 'cozy', t);
} });

// ===== 9. "Ik zeg gewoon lekker pepernoten." Shrug, eat on; last image: a round cookie (matches the hook) =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  _ctx = ctx; ctx.save(); cam(ctx, lt, 1.0, 1.04, B[10] - B[9], 540, 900, 2, 9);
  livingRoom(ctx, t);
  const shrug = clamp(lt / .25) * (1 - clamp((lt - .7) / .2));
  drawGuy(ctx, { x: 760, y: 2100, s: 1250, arms: shrug > 0 ? { L: [-.3, -.6, -1], R: [.3, -.6, 1] } : { L: [-.125, -.375], R: [-.2, -.75, -1] }, face: { eyes: 'happy', mouth: shrug > 0 ? 'smile' : 'o', mouthS: 1.6, turn: -.3 } });
  kruidnoot(ctx, 540, lerp(1150, 860, clamp((lt - .6) / .3)), 220, .2, 4);
  ctx.restore(); grade4(ctx, 'cozy', t);
} });
