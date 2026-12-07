// ---------- the main character: big white head, blond hair, navy zip jacket, thin white legs ----------
// Body units: feet at (0,0), top of hair at about y=-1. o.s = height in px.
const GUY = {
  head: '#ffffff', headSh: '#f1f1f5', hair: '#f2c94c', hairDk: '#c99a2e', jacket: '#2f4f86', jacketDk: '#253f6c',
  zip: '#c9d6ee', leg: '#ffffff', shoe: '#ffffff', sole: '#b9c2cf', hand: '#ffffff',
};
function ik2(sx, sy, tx, ty, l1, l2, bend = 1) {
  let dx = tx - sx, dy = ty - sy; let d = Math.hypot(dx, dy) || 1e-4;
  const dc = clamp(d, Math.abs(l1 - l2) + 1e-4, (l1 + l2) * .999);
  const ux = dx / d, uy = dy / d; const px = sx + ux * dc, py = sy + uy * dc;
  const a = Math.atan2(uy, ux); const b = Math.acos(clamp((l1 * l1 + dc * dc - l2 * l2) / (2 * l1 * dc), -1, 1));
  const ex = sx + Math.cos(a + bend * b) * l1, ey = sy + Math.sin(a + bend * b) * l1;
  return [[sx, sy], [ex, ey], [px, py]];
}
function limb(ctx, p, wOut, wIn, colIn) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(...p[0]); ctx.lineTo(...p[1]); ctx.lineTo(...p[2]);
  ctx.lineWidth = wOut; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = wIn; ctx.strokeStyle = colIn; ctx.stroke();
}
// pose presets (IK targets in body units, x to the character's left = negative)
const GP = {
  idle: { L: [-.125, -.375], R: [.125, -.375] },
  hips: { L: [-.1, -.43, 'hip'], R: [.1, -.43, 'hip'] },
  point: { L: [-.125, -.375], R: [.2, -.92] },
  cheer: { L: [-.25, -.93, 1], R: [.25, -.93, 1] },
};
let _gc1 = null, _gc2 = null;
function _off() { if (!_gc1) { const a = document.createElement('canvas'); a.width = W; a.height = H; const b = document.createElement('canvas'); b.width = W; b.height = H; _gc1 = a; _gc2 = b; } }
// draw with a white sticker halo (like the reference art)
function drawGuy(ctx, o) {
  if (o.halo === false) return guyRaw(ctx, o);
  _off();
  if (o.shadow !== false) { const k = o.s || 600; ctx.save(); ellipse(ctx, o.x || 0, (o.y || 0) + .005 * k, .17 * k * (o.shadowScale || 1), .025 * k); ctx.fillStyle = 'rgba(20,20,40,.22)'; ctx.fill(); ctx.restore(); }
  o = Object.assign({}, o, { shadow: false });
  const m = ctx.getTransform(); const sc = Math.hypot(m.a, m.b) * (o.s || 600);
  const c1 = _gc1.getContext('2d'), c2 = _gc2.getContext('2d');
  // bounding box in device px
  const corners = [[-.55, -1.25], [.55, -1.25], [-.55, .12], [.55, .12]].map(([x, y]) => {
    const k = o.s || 600, fx = (o.x || 0) + x * k * (o.flip || 1), fy = (o.y || 0) + y * k; return [m.a * fx + m.c * fy + m.e, m.b * fx + m.d * fy + m.f];
  });
  const bx0 = Math.max(0, Math.floor(Math.min(...corners.map(c => c[0])) - 30)), by0 = Math.max(0, Math.floor(Math.min(...corners.map(c => c[1])) - 30));
  const bx1 = Math.min(W, Math.ceil(Math.max(...corners.map(c => c[0])) + 30)), by1 = Math.min(H, Math.ceil(Math.max(...corners.map(c => c[1])) + 30));
  const bw = bx1 - bx0, bh = by1 - by0; if (bw <= 0 || bh <= 0) return;
  c1.setTransform(1, 0, 0, 1, 0, 0); c1.clearRect(bx0, by0, bw, bh);
  c1.save(); c1.beginPath(); c1.rect(bx0, by0, bw, bh); c1.clip(); c1.setTransform(m); const hands = guyRaw(c1, o); c1.restore();
  c2.setTransform(1, 0, 0, 1, 0, 0); c2.globalCompositeOperation = 'source-over'; c2.clearRect(bx0, by0, bw, bh);
  c2.drawImage(_gc1, bx0, by0, bw, bh, bx0, by0, bw, bh);
  c2.globalCompositeOperation = 'source-in'; c2.fillStyle = o.haloCol || '#ffffff'; c2.fillRect(bx0, by0, bw, bh); c2.globalCompositeOperation = 'source-over';
  const r = Math.max(2, sc * .012);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (o.alpha != null) ctx.globalAlpha = o.alpha;
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.drawImage(_gc2, bx0, by0, bw, bh, bx0 + Math.cos(a) * r, by0 + Math.sin(a) * r, bw, bh); }
  ctx.drawImage(_gc1, bx0, by0, bw, bh, bx0, by0, bw, bh);
  ctx.restore();
  return hands;
}
function guyRaw(ctx, o) {
  const s = o.s || 600, flip = o.flip || 1;
  const C = Object.assign({}, GUY, o.cols || {});
  ctx.save(); ctx.translate(o.x || 0, o.y || 0);
  if (o.shadow !== false) { ctx.save(); ctx.scale(s, s); ellipse(ctx, 0, .005, .17, .025); ctx.fillStyle = 'rgba(20,20,40,.22)'; ctx.fill(); ctx.restore(); }
  ctx.scale(s * flip, s * (o.squash || 1));
  ctx.rotate(o.lean || 0); ctx.translate(0, o.bob || 0);
  const lw = .013;
  // legs
  const hipY = o.hipY != null ? o.hipY : -.39;
  const legs = o.legs || { L: [-.045, 0], R: [.045, 0] };
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    const [tx, ty, bend] = legs[k];
    const p = ik2(side * .045, hipY, tx, ty, .18, .18, bend != null ? bend : side * -.15 * 0 + (o.kneeBend || 1) * -side);
    // stop the leg just above the sole so its rounded end never peeks out under the shoe
    limb(ctx, [p[0], p[1], [p[2][0], p[2][1] - .022]], .036, .017, C.leg);
    // shoe
    const dir = o.shoes === 'side' ? 1 : side;
    const fx = p[2][0] + dir * .028, fy = p[2][1] - .012;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(legs[k][3] || 0);
    ctx.beginPath(); ctx.ellipse(0, 0, .05, .024, 0, Math.PI, 0); ctx.lineTo(.05, .006); ctx.quadraticCurveTo(0, .016, -.05, .006); ctx.closePath(); fillStroke(ctx, C.shoe, lw);
    line(ctx, -.042, .006, .042, .006, .007, C.sole);
    ctx.restore();
  }
  if (o.robe) {
    const robe = () => { ctx.beginPath(); ctx.moveTo(-.1, -.66); ctx.lineTo(.1, -.66); ctx.lineTo(.19, -.055); ctx.quadraticCurveTo(0, -.035, -.19, -.055); ctx.closePath(); };
    robe(); ctx.fillStyle = o.robe; ctx.fill();
    ctx.save(); robe(); ctx.clip(); ctx.fillStyle = '#f2c94c'; ctx.fillRect(-.3, -.1, .6, .06); ctx.fillRect(-.022, -.66, .044, .62); ctx.restore();
    shadeShape(ctx, robe, 1, .14, .3, [-.19, -.66, .38, .62]);
    robe(); fillStroke(ctx, null, lw);
  }
  // long hair hangs BEHIND the torso and arms (drawn first, with the same head tilt)
  if (o.longHair) { const hr = .158, hx = 0, hy = -.835; ctx.save(); ctx.translate(hx, hy - .1); ctx.rotate(o.headTilt || 0); ctx.translate(-hx, -hy + .1);
    ctx.beginPath(); ctx.moveTo(hx - hr * 1.08, hy - .02); ctx.quadraticCurveTo(hx - hr * 1.25, hy + hr * 1.1, hx - hr * .95, hy + hr * 1.55); ctx.lineTo(hx + hr * .95, hy + hr * 1.55); ctx.quadraticCurveTo(hx + hr * 1.25, hy + hr * 1.1, hx + hr * 1.08, hy - .02); ctx.arc(hx, hy - .02, hr * 1.08, 0, Math.PI, true); ctx.closePath(); fillStroke(ctx, C.hair, lw); ctx.restore(); }
  // torso (jacket)
  const tT = -.685, tB = -.375, wT = .1, wB = .115;
  const torso = () => { ctx.beginPath(); ctx.moveTo(-wT, tT + .03); ctx.quadraticCurveTo(-wT, tT, -wT + .04, tT); ctx.lineTo(wT - .04, tT); ctx.quadraticCurveTo(wT, tT, wT, tT + .03); ctx.lineTo(wB, tB - .015); ctx.quadraticCurveTo(wB, tB, wB - .02, tB); ctx.lineTo(-wB + .02, tB); ctx.quadraticCurveTo(-wB, tB, -wB, tB - .015); ctx.closePath(); };
  torso(); ctx.fillStyle = C.jacket; ctx.fill();
  if (!o.noZip) {
    line(ctx, 0, tT + .035, 0, tB - .008, .006, C.zip);
    rrect(ctx, -.007, tT + .03, .014, .028, .004); ctx.fillStyle = C.zip; ctx.fill();
    line(ctx, -.075, -.45, -.03, -.45, .008, INK); line(ctx, .03, -.45, .075, -.45, .008, INK);
  }
  if (o.apron) { ctx.beginPath(); ctx.moveTo(-.065, tT + .06); ctx.lineTo(.065, tT + .06); ctx.lineTo(.08, tB + .07); ctx.quadraticCurveTo(0, tB + .085, -.08, tB + .07); ctx.closePath(); fillStroke(ctx, '#ffffff', lw * .8); line(ctx, -.065, tT + .06, -.03, tT, .008, '#ffffff'); line(ctx, .065, tT + .06, .03, tT, .008, '#ffffff'); line(ctx, -.1, -.47, .1, -.47, .01, '#d8202f'); rrect(ctx, -.04, -.44, .08, .05, .01); fillStroke(ctx, '#f4e8e8', lw * .6); }
  if (o.cardigan) { for (let i = 0; i < 4; i++) { circle(ctx, .012, tT + .07 + i * .065, .008); ctx.fillStyle = '#6b4a2a'; ctx.fill(); } line(ctx, 0, tT + .02, 0, tB, .006, 'rgba(0,0,0,.25)'); }
  shadeShape(ctx, torso, 1, .14, .3, [-wB, tT, wB * 2, tB - tT]);
  torso(); fillStroke(ctx, null, lw);
  // arms
  const arms = o.arms || GP.idle;
  const hands = {};
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    const a = arms[k]; const sx = side * .085, sy = -.655;
    let bend = (a[2] == null || a[2] === 'hip') ? side * -1 : a[2] * side;
    let p = ik2(sx, sy, a[0], a[1], .15, .14, bend);
    // elbows always point OUTWARD: take whichever bend puts the elbow further from the body's centre (unless the arm is marked 'free')
    if (a[3] !== 'free') { const q = ik2(sx, sy, a[0], a[1], .15, .14, -bend); if (side * q[1][0] > side * p[1][0] + 1e-4) p = q; }
    hands[k] = p[2];
    if (o.propBehind) o.propBehind(ctx, k, p[2]);
    limb(ctx, p, .062, .038, C.jacket);
    circle(ctx, p[2][0], p[2][1], .029); fillStroke(ctx, C.hand, lw);
    if (o.prop) o.prop(ctx, k, p[2]);
  }
  // head
  const hr = .158, hx = 0, hy = -.835;
  ctx.save(); ctx.translate(hx, hy - .1); ctx.rotate(o.headTilt || 0); ctx.translate(-hx, -hy + .1);
  circle(ctx, hx, hy, hr); ctx.fillStyle = C.head; ctx.fill();
  ctx.save(); circle(ctx, hx, hy, hr); ctx.clip(); ctx.beginPath(); ctx.arc(hx, hy, hr + .01, 0, TAU); ctx.arc(hx - .03, hy - .035, hr, 0, TAU, true); ctx.fillStyle = C.headSh; ctx.fill(); ctx.restore();
  if (o.face && o.face.blush) { ellipse(ctx, hx - .095, hy + .045, .03, .016); ellipse(ctx, hx + .095, hy + .045, .03, .016); ctx.fillStyle = 'rgba(240,120,120,.35)'; ctx.fill(); }
  const turn = (o.face && o.face.turn) || 0;
  drawHair(ctx, hx, hy, hr, o.hair || 'blond', C, lw, turn, o);
  circle(ctx, hx, hy, hr); fillStroke(ctx, null, lw);
  guyFace(ctx, hx + turn * .05, hy, o.face || {}, o);
  if (o.shades) { const fx = hx + turn * .05, fy = hy + .005; for (const sd of [-1, 1]) { rrect(ctx, fx + sd * .052 - .042, fy - .03, .084, .056, .02); fillStroke(ctx, '#1a1a22', .008); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(fx + sd * .052 - .03, fy - .022, .02, .012); } line(ctx, fx - .012, fy - .012, fx + .012, fy - .012, .008); line(ctx, fx - .094, fy - .015, fx - .15, fy - .03, .008); line(ctx, fx + .094, fy - .015, fx + .15, fy - .03, .008); }
  if (o.beard) {
    const bx = hx + turn * .04;
    ctx.beginPath(); ctx.moveTo(bx - .15, hy - .01);
    const pts = [[-.17, .08], [-.15, .17], [-.1, .25], [-.04, .3], [.04, .3], [.1, .25], [.15, .17], [.17, .08], [.15, -.01]];
    for (const [px, py] of pts) ctx.quadraticCurveTo(bx + px * 1.08, hy + py + .02, bx + px, hy + py);
    ctx.quadraticCurveTo(bx + .1, hy + .06, bx, hy + .05); ctx.quadraticCurveTo(bx - .1, hy + .06, bx - .15, hy - .01);
    fillStroke(ctx, o.beardCol || '#ffffff', lw);
    ctx.lineWidth = .006; ctx.strokeStyle = o.beardCol ? 'rgba(0,0,0,.18)' : '#c9ced8';
    for (const [x0, y0] of [[-.08, .12], [.0, .16], [.08, .12], [-.04, .22], [.05, .22]]) { ctx.beginPath(); ctx.moveTo(bx + x0, hy + y0); ctx.quadraticCurveTo(bx + x0 + .015, hy + y0 + .03, bx + x0, hy + y0 + .06); ctx.stroke(); }
    if (o.beardMouth) { // mouth stays visible: a smaller moustache sits higher, the mouth is drawn on top
      ctx.beginPath(); ctx.ellipse(bx - .034, hy + .036, .038, .015, .25, 0, TAU); ctx.ellipse(bx + .034, hy + .036, .038, .015, -.25, 0, TAU); fillStroke(ctx, o.beardCol || '#ffffff', .009);
      ctx.save(); ctx.translate(0, .018); ellipse(ctx, hx + turn * .05, hy + .072, .05, .034); ctx.fillStyle = '#ffffff'; ctx.fill(); guyFace(ctx, hx + turn * .05, hy, Object.assign({}, o.face || {}, { mouthOnly: true }), o); ctx.restore();
    } else {
    guyFace(ctx, hx + turn * .05, hy, Object.assign({}, o.face || {}, { mouthOnly: true }), o);
    ctx.beginPath(); ctx.ellipse(bx - .038, hy + .052, .045, .02, .25, 0, TAU); ctx.ellipse(bx + .038, hy + .052, .045, .02, -.25, 0, TAU); fillStroke(ctx, o.beardCol || '#ffffff', .009);
    }
  }
  if (o.hat === 'bicorne') { // Napoleon's sideways two-cornered hat with a blue-white-red cockade
    const top = hy - hr * 1.55, base = hy - hr * .55;
    ctx.beginPath(); ctx.moveTo(hx - hr * 1.6, base + .01); ctx.quadraticCurveTo(hx - hr * 1.2, top + .02, hx, top); ctx.quadraticCurveTo(hx + hr * 1.2, top + .02, hx + hr * 1.6, base + .01); ctx.quadraticCurveTo(hx, base - .05, hx - hr * 1.6, base + .01); ctx.closePath(); fillStroke(ctx, '#1e1c24', lw);
    ctx.beginPath(); ctx.moveTo(hx - hr * 1.45, base - .005); ctx.quadraticCurveTo(hx, base - .06, hx + hr * 1.45, base - .005); ctx.lineWidth = .012; ctx.strokeStyle = '#e0b040'; ctx.stroke();
    for (const [r, c] of [[.04, '#2a4aa8'], [.027, '#ffffff'], [.014, '#d8303a']]) { circle(ctx, hx + hr * .45, base - .055, r); ctx.fillStyle = c; ctx.fill(); }
    circle(ctx, hx + hr * .45, base - .055, .04); ctx.lineWidth = .006; ctx.strokeStyle = INK; ctx.stroke();
  }
  if (o.hat === 'beanie') { // knitted Nordic beanie with a white pattern band and a pompom; sits above the eyes
    const col = o.capCol || '#c8302f', top = hy - hr * 1.12, cb = hy - .048, ct = cb - .05;
    ctx.beginPath(); ctx.moveTo(hx - hr * 1.0, ct + .004); ctx.bezierCurveTo(hx - hr * 1.0, top - .02, hx + hr * 1.0, top - .02, hx + hr * 1.0, ct + .004); ctx.closePath(); fillStroke(ctx, col, lw);
    ctx.save(); ctx.beginPath(); ctx.moveTo(hx - hr * 1.0, ct + .004); ctx.bezierCurveTo(hx - hr * 1.0, top - .02, hx + hr * 1.0, top - .02, hx + hr * 1.0, ct + .004); ctx.clip();
    ctx.lineWidth = .006; ctx.strokeStyle = 'rgba(0,0,0,.18)'; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(hx + i * .035, ct); ctx.quadraticCurveTo(hx + i * .03, top + .02, hx + i * .012, top - .01); ctx.stroke(); }
    ctx.restore();
    rrect(ctx, hx - hr * 1.07, ct, hr * 2.14, cb - ct, .02); fillStroke(ctx, col, lw);
    ctx.save(); rrect(ctx, hx - hr * 1.07, ct, hr * 2.14, cb - ct, .02); ctx.clip(); ctx.fillStyle = '#ffffff';
    for (let x = hx - hr * 1.1; x < hx + hr * 1.1; x += .036) { ctx.beginPath(); ctx.moveTo(x, (ct + cb) / 2 - .012); ctx.lineTo(x + .012, (ct + cb) / 2); ctx.lineTo(x, (ct + cb) / 2 + .012); ctx.lineTo(x - .012, (ct + cb) / 2); ctx.closePath(); ctx.fill(); }
    ctx.restore(); rrect(ctx, hx - hr * 1.07, ct, hr * 2.14, cb - ct, .02); fillStroke(ctx, null, lw);
    circle(ctx, hx, top - .025, .038); fillStroke(ctx, '#ffffff', lw);
  }
  if (o.hat === 'mitre') {
    const tilt = turn * .03, top = hy - hr - .25, base = hy - hr * .5;
    const mitre = () => { ctx.beginPath(); ctx.moveTo(hx - hr * .9, base); ctx.quadraticCurveTo(hx - hr * .95, hy - hr - .05, hx + tilt, top); ctx.quadraticCurveTo(hx + hr * .95, hy - hr - .05, hx + hr * .9, base); ctx.quadraticCurveTo(hx, base + .02, hx - hr * .9, base); ctx.closePath(); };
    mitre(); ctx.fillStyle = '#d42a35'; ctx.fill();
    ctx.save(); mitre(); ctx.clip(); ctx.fillStyle = '#f2c94c'; ctx.fillRect(hx - .3, base - .05, .6, .05); ctx.fillRect(hx - .018 + tilt * .5, top, .036, base - top);
    ctx.fillRect(hx - .07, hy - hr - .1, .14, .034); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(hx + .04, top, .2, base - top); ctx.restore();
    mitre(); fillStroke(ctx, null, lw);
  } else if (o.hat === 'cap') {
    ctx.save(); ctx.translate(0, -(o.capLift || 0));
    const cap = () => { ctx.beginPath(); ctx.arc(hx, hy - .01, hr * 1.02, Math.PI * 1.03, -Math.PI * .03); ctx.closePath(); };
    cap(); fillStroke(ctx, o.capCol || '#d8443a', lw);
    ctx.save(); cap(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(hx - hr, hy - hr, hr * .6, hr); ctx.restore();
    const d = (turn || 0) < 0 ? -1 : 1; ctx.beginPath(); ctx.moveTo(hx + d * hr * .2, hy - .015); ctx.quadraticCurveTo(hx + d * hr * 1.3, hy - .03, hx + d * hr * 1.55, hy + .01); ctx.lineTo(hx + d * hr * .2, hy + .015); ctx.closePath(); fillStroke(ctx, o.capCol || '#d8443a', lw);
    circle(ctx, hx, hy - hr * 1.02, .014); ctx.fillStyle = INK; ctx.fill();
    ctx.restore();
  } else if (o.hat === 'bowler') {
    const base = hy - hr * .62;
    ctx.beginPath(); ctx.ellipse(hx, base, hr * 1.25, .03, 0, 0, TAU); fillStroke(ctx, '#2a2530', lw);
    ctx.beginPath(); ctx.moveTo(hx - hr * .82, base); ctx.bezierCurveTo(hx - hr * .85, base - .2, hx + hr * .85, base - .2, hx + hr * .82, base); ctx.closePath(); fillStroke(ctx, '#2a2530', lw);
    ctx.fillStyle = '#7a2630'; ctx.fillRect(hx - hr * .8, base - .04, hr * 1.6, .025);
  } else if (o.hat === 'cavalier') {
    const base = hy - hr * .6;
    ctx.beginPath(); ctx.ellipse(hx, base, hr * 1.5, .05, -.08, 0, TAU); fillStroke(ctx, '#3a2c2a', lw);
    ctx.beginPath(); ctx.moveTo(hx - hr * .75, base); ctx.quadraticCurveTo(hx - hr * .7, base - .18, hx, base - .19); ctx.quadraticCurveTo(hx + hr * .7, base - .18, hx + hr * .75, base); ctx.closePath(); fillStroke(ctx, '#3a2c2a', lw);
    ctx.beginPath(); ctx.moveTo(hx - hr * .4, base - .12); ctx.quadraticCurveTo(hx - hr * 1.4, base - .35, hx - hr * 1.6, base - .05); ctx.quadraticCurveTo(hx - hr * 1.2, base - .22, hx - hr * .4, base - .06); fillStroke(ctx, '#f4f1ea', lw * .8);
  } else if (o.hat === 'chef') { // white chef's toque: band + puffy top
    const base = hy - hr * .62;
    ctx.beginPath(); ctx.moveTo(hx - .12, base); ctx.lineTo(hx - .13, base - .1); ctx.arc(hx - .085, base - .17, .075, Math.PI * .75, Math.PI * 1.6); ctx.arc(hx, base - .22, .085, Math.PI * 1.15, Math.PI * 1.85); ctx.arc(hx + .085, base - .17, .075, Math.PI * 1.4, Math.PI * .25); ctx.lineTo(hx + .12, base); ctx.closePath(); fillStroke(ctx, '#ffffff', lw);
    rrect(ctx, hx - .125, base - .06, .25, .07, .015); fillStroke(ctx, '#f0f0f4', lw);
    line(ctx, hx - .04, base - .1, hx - .05, base - .2, .006, 'rgba(0,0,0,.18)'); line(ctx, hx + .04, base - .1, hx + .05, base - .2, .006, 'rgba(0,0,0,.18)');
  } else if (o.hat === 'tophat') {
    const base = hy - hr * .72;
    rrect(ctx, hx - .1, base - .25, .2, .25, .012); fillStroke(ctx, '#2a2530', lw);
    ctx.fillStyle = '#7a2630'; ctx.fillRect(hx - .1 + .006, base - .07, .188, .04);
    ellipse(ctx, hx, base, .2, .028); fillStroke(ctx, '#2a2530', lw);
  }
  if (o.glasses) { for (const sd of [-1, 1]) { circle(ctx, hx + turn * .05 + sd * .055, hy + .005, .04); fillStroke(ctx, null, .01); } line(ctx, hx + turn * .05 - .015, hy, hx + turn * .05 + .015, hy, .008); }
  if (o.mustache) { ctx.beginPath(); ctx.ellipse(hx + turn * .05 - .025, hy + .055, .03, .014, .2, 0, TAU); ctx.ellipse(hx + turn * .05 + .025, hy + .055, .03, .014, -.2, 0, TAU); fillStroke(ctx, '#d9d9dd', .008); }
  if (o.bags) { const fx = hx + turn * .05; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + sd * .052, hy + .02, .032, .15 * Math.PI, .85 * Math.PI); ctx.lineWidth = .006 + .008 * o.bags; ctx.strokeStyle = `rgba(110,70,140,${.4 + .5 * o.bags})`; ctx.stroke(); if (o.bags > .5) { ctx.beginPath(); ctx.arc(fx + sd * .052, hy + .035, .034, .2 * Math.PI, .8 * Math.PI); ctx.lineWidth = .006; ctx.stroke(); } } }
  if (o.wet) { for (const [dx, dy, r] of [[-.12, -.05, .022], [.13, -.02, .018], [.05, .1, .015]]) sweat(ctx, hx + dx, hy + dy, r * o.wet, 1); }
  ctx.restore();
  ctx.restore();
  return hands;
}
function drawHair(ctx, hx, hy, hr, kind, C, lw, turn, o) {
  if (kind === 'none') return;
  if (kind === 'grey') {
    // bald top with grey side tufts
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + sd * hr * .92, hy - .02, .045, .06, sd * .3, 0, TAU); fillStroke(ctx, '#e3e3e8', lw); }
    return;
  }
  const fringe = () => {
    ctx.beginPath(); ctx.moveTo(hx - hr - .02, hy + .01);
    ctx.lineTo(hx - hr - .02, hy - hr - .05); ctx.lineTo(hx + hr + .02, hy - hr - .05); ctx.lineTo(hx + hr + .02, hy + .0);
    const f = turn * .04;
    ctx.lineTo(hx + hr * .98, hy - .025);
    ctx.quadraticCurveTo(hx + .1 + f, hy - .04, hx + .085 + f, hy - .075);
    ctx.lineTo(hx + .05 + f, hy - .045);
    ctx.quadraticCurveTo(hx + .0 + f, hy - .07, hx - .06 + f, hy - .06);
    ctx.quadraticCurveTo(hx - .12, hy - .055, hx - hr * .98, hy - .01);
    ctx.closePath();
  };
  ctx.save(); circle(ctx, hx, hy, hr + .002); ctx.clip();
  fringe(); ctx.fillStyle = C.hair; ctx.fill();
  ctx.lineWidth = .009; ctx.strokeStyle = C.hairDk; ctx.lineCap = 'round';
  for (const [x0, y0, x1, y1, cx, cy] of [[-.1, -.1, -.04, -.12, -.07, -.13], [-.02, -.13, .05, -.13, .015, -.15], [.06, -.1, .11, -.08, .09, -.11], [-.12, -.05, -.08, -.08, -.11, -.08], [.0, -.09, .04, -.095, .02, -.1]]) {
    ctx.beginPath(); ctx.moveTo(hx + x0, hy + y0 - .01); ctx.quadraticCurveTo(hx + cx, hy + cy - .01, hx + x1, hy + y1 - .01); ctx.stroke();
  }
  fringe(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
function guyFace(ctx, hx, hy, f, o) {
  const ex = .052, ey = hy + .005, er = .03;
  const look = f.look || [0, 0];
  const kind = f.eyes || 'normal';
  for (const side of (f.mouthOnly ? [] : [-1, 1])) {
    const x = hx + side * ex, y = ey;
    const k = kind;
    ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.lineCap = 'round';
    if (k === 'squint') { ctx.beginPath(); ctx.moveTo(x - side * .025, y - .02); ctx.lineTo(x + side * .02, y); ctx.lineTo(x - side * .025, y + .02); ctx.stroke(); continue; }
    if (k === 'happy') { ctx.beginPath(); ctx.arc(x, y + .012, .024, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); continue; }
    if (k === 'closed') { ctx.beginPath(); ctx.arc(x, y - .006, .022, Math.PI * .15, Math.PI * .85); ctx.stroke(); continue; }
    const r = k === 'wide' ? er * 1.2 : er;
    ctx.save();
    const bl = f.blink || 0;
    ellipse(ctx, x, y, r, r * (1 - bl * .9)); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = .011; ctx.strokeStyle = INK; ctx.stroke();
    ellipse(ctx, x, y, r, r * (1 - bl * .9)); ctx.clip();
    const pr = k === 'wide' ? r * .32 : r * .42;
    circle(ctx, x + look[0] * r * .45, y + look[1] * r * .45, pr); ctx.fillStyle = INK; ctx.fill();
    if (k === 'half') { ctx.fillStyle = '#fff'; ctx.fillRect(x - r - .01, y - r - .01, r * 2 + .02, r * 1.0); }
    ctx.restore();
    if (k === 'half') line(ctx, x - r * .95, y - .002, x + r * .95, y - .002, .012);
  }
  // brows
  if (f.brow !== false && !f.mouthOnly) {
    const up = f.browUp || 0, ang = f.browAng || 0;
    for (const side of [-1, 1]) {
      const x = hx + side * ex; const one = f.browOne === side ? .02 : 0;
      ctx.save(); ctx.translate(x, ey - .058 - up * .025 - one); ctx.rotate(side * ang);
      line(ctx, -.022, .002, .022, -.002, .012); ctx.restore();
    }
  }
  const mx = hx + (f.mouthX || 0), my = hy + .072; const m = f.mouth || 'smile';
  ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (m === 'smile') { ctx.beginPath(); ctx.arc(mx, my - .03, .032, .55, Math.PI - .55); ctx.stroke(); }
  else if (m === 'flat') line(ctx, mx - .02, my, mx + .02, my, .012);
  else if (m === 'frown') { ctx.beginPath(); ctx.arc(mx, my + .03, .028, Math.PI + .6, -.6); ctx.stroke(); }
  else if (m === 'wavy') { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const x = mx - .03 + i * .005, y = my + Math.sin(i * 1.3) * .006; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  else if (m === 'o') { ellipse(ctx, mx, my + .005, .015 * (f.mouthS || 1), .022 * (f.mouthS || 1)); fillStroke(ctx, '#3a1a20', .011); }
  else if (m === 'open') { ctx.beginPath(); ctx.moveTo(mx - .03, my - .012); ctx.quadraticCurveTo(mx, my - .004, mx + .03, my - .012); ctx.quadraticCurveTo(mx + .026, my + .04, mx, my + .04); ctx.quadraticCurveTo(mx - .026, my + .04, mx - .03, my - .012); ctx.closePath(); fillStroke(ctx, '#2a1418', .011); ellipse(ctx, mx, my + .028, .013, .007); ctx.fillStyle = '#e8707a'; ctx.fill(); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(mx - .038, my - .012); ctx.quadraticCurveTo(mx, my - .002, mx + .038, my - .012); ctx.quadraticCurveTo(mx + .03, my + .035, mx, my + .035); ctx.quadraticCurveTo(mx - .03, my + .035, mx - .038, my - .012); ctx.closePath(); fillStroke(ctx, '#fff', .011); }
}
