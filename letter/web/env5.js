// ---------- props for "Waarom vindt zij het altijd wél?" (realistic drawer + scissors) ----------
// Scale: Tim s=620 px is 1.8 m, so 1 m = 344 px in the wide shots.
// Scissors seen from above. Pivot at (x,y); blades point along rot. L = total length in px.
function scissors(ctx, x, y, L, rot = 0, open = .1, alpha = 1, handle = '#ff7a1a') {
  // classic, instantly readable scissors: blades open in an X, two big finger rings
  if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot);
  const op = Math.max(open, .22), lw = L * .028;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.rotate(sd * op);
    // shank + ring (behind the blade)
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-L * .2, 0); ctx.lineWidth = L * .075; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = L * .045; ctx.strokeStyle = handle; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-L * .3, 0, L * .13, L * .1, 0, 0, TAU); ctx.ellipse(-L * .3, 0, L * .075, L * .052, 0, 0, TAU, true); fillStroke(ctx, handle, lw);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-L * .33, -L * .065, L * .05, L * .016, -.2, 0, TAU); ctx.fill();
    // blade
    ctx.beginPath(); ctx.moveTo(-L * .03, -L * .035); ctx.quadraticCurveTo(L * .3, -L * .05, L * .62, -L * .004); ctx.quadraticCurveTo(L * .3, L * .02, -L * .03, L * .035); ctx.closePath();
    fillStroke(ctx, '#e6ebf2', lw);
    ctx.strokeStyle = 'rgba(90,100,125,.6)'; ctx.lineWidth = lw * .6; ctx.beginPath(); ctx.moveTo(L * .02, L * .004); ctx.lineTo(L * .55, -L * .002); ctx.stroke();
    ctx.restore();
  }
  circle(ctx, 0, 0, L * .035); fillStroke(ctx, '#9aa6b8', lw * .8); circle(ctx, 0, 0, L * .012); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
// drawer junk seen from above, sizes in px for a scale of `pc` px per cm
function junk(ctx, kind, x, y, pc, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const lw = Math.max(1.5, pc * .25);
  if (kind === 0) { rrect(ctx, -7 * pc, -.6 * pc, 10 * pc, 1.2 * pc, .6 * pc); fillStroke(ctx, '#d7dde6', lw); ellipse(ctx, 5.5 * pc, 0, 2.4 * pc, 1.7 * pc); fillStroke(ctx, '#d7dde6', lw); } // spoon 15cm
  else if (kind === 1) { circle(ctx, 0, 0, 4 * pc); fillStroke(ctx, '#e8d9a8', lw); circle(ctx, 0, 0, 2.2 * pc); fillStroke(ctx, '#f4efe4', lw); } // tape roll
  else if (kind === 2) { rrect(ctx, -.7 * pc, -2.5 * pc, 1.4 * pc, 5 * pc, .4 * pc); fillStroke(ctx, '#2a2530', lw); ctx.fillStyle = '#e8b830'; ctx.fillRect(-.6 * pc, -2.4 * pc, 1.2 * pc, 1.4 * pc); } // AA battery
  else if (kind === 3) { ctx.beginPath(); ctx.ellipse(0, 0, 3 * pc, 2 * pc, .3, 0, TAU); ctx.lineWidth = .6 * pc; ctx.strokeStyle = '#e24b4b'; ctx.stroke(); } // rubber band
  else if (kind === 4) { rrect(ctx, -3.8 * pc, -3.8 * pc, 7.6 * pc, 7.6 * pc, .4 * pc); fillStroke(ctx, '#ffe066', lw); } // sticky notes
  else if (kind === 5) { rrect(ctx, -8 * pc, -.4 * pc, 16 * pc, .8 * pc, .3 * pc); fillStroke(ctx, '#ffd84a', lw); ctx.beginPath(); ctx.moveTo(8 * pc, -.4 * pc); ctx.lineTo(9.3 * pc, 0); ctx.lineTo(8 * pc, .4 * pc); fillStroke(ctx, '#f3d9a6', lw * .7); } // pencil
  else if (kind === 6) { rrect(ctx, -2.5 * pc, -1.2 * pc, 5 * pc, 2.4 * pc, .5 * pc); fillStroke(ctx, '#b48cff', lw); } // eraser
  else { ctx.beginPath(); ctx.arc(0, 0, 2.2 * pc, 0, TAU); fillStroke(ctx, '#9aa6b8', lw); circle(ctx, 0, 0, .9 * pc); ctx.fillStyle = '#5a6478'; ctx.fill(); rrect(ctx, 1.6 * pc, -.5 * pc, 4 * pc, 1 * pc, .3 * pc); fillStroke(ctx, '#9aa6b8', lw); } // key
  ctx.restore();
}
// fixed contents of the drawer (u,v in 0..1 of the inner floor, kind, rot)
const DRAWER_ITEMS = [[.18, .28, 0, .4], [.78, .22, 1, 0], [.12, .72, 2, 1.2], [.2, .8, 2, 1.3], [.62, .78, 3, 0], [.86, .62, 4, .2], [.36, .2, 5, -.15], [.9, .86, 6, .5], [.1, .5, 7, 2.2], [.42, .86, 3, 1]];
const SCISSORS_UV = [.5, .5];
// top-down close-up of the open drawer. cx,cy = centre, w = inner width in px (50 cm). Returns uv->xy.
function drawerTop(ctx, cx, cy, w, t, o = {}) {
  const h = w * .8, pc = w / 50; // 50 x 40 cm
  const x0 = cx - w / 2, y0 = cy - h / 2;
  ctx.save();
  // counter top surface around the drawer (we look down past the counter edge)
  ctx.fillStyle = '#e8e4da'; ctx.fillRect(-W, y0 - 70 - 2000, W * 3, 2000); line(ctx, -W, y0 - 70, W * 2, y0 - 70, 6);
  ctx.fillStyle = '#9fc4a8'; ctx.fillRect(-W, y0 - 70, W * 3, H * 2); // cabinet front behind
  // drawer box walls
  rrect(ctx, x0 - 34, y0 - 34, w + 68, h + 68, 10); fillStroke(ctx, '#c98b5a', 7);
  rrect(ctx, x0, y0, w, h, 6); fillStroke(ctx, '#ead2a8', 6);
  ctx.fillStyle = 'rgba(90,50,20,.18)'; ctx.fillRect(x0, y0, w, 22); ctx.fillRect(x0, y0, 16, h);
  const xy = (u, v) => [x0 + u * w, y0 + v * h];
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  if (o.organizer) { ctx.strokeStyle = '#a8784a'; ctx.lineWidth = 12; for (const u of [.34, .67]) { ctx.beginPath(); ctx.moveTo(x0 + u * w, y0); ctx.lineTo(x0 + u * w, y0 + h); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(x0, y0 + h * .5); ctx.lineTo(x0 + w, y0 + h * .5); ctx.stroke(); }
  const jig = o.jiggle || 0;
  DRAWER_ITEMS.forEach(([u, v, k, r], i) => { if (o.hide && o.hide.includes(i)) return; const p = o.itemPos ? o.itemPos(i, u, v) : [u, v]; const [px, py] = xy(p[0] + Math.sin(t * 13 + i * 2) * .02 * jig, p[1] + Math.cos(t * 11 + i) * .02 * jig); junk(ctx, k, px, py, pc, r + Math.sin(t * 9 + i) * .15 * jig); });
  if (o.scissors !== false) { const sp = o.scissorsUV || SCISSORS_UV; const [sx, sy] = xy(sp[0] + Math.sin(t * 12) * .015 * jig, sp[1]); scissors(ctx, sx, sy, 20 * pc, o.scissorsRot == null ? -.35 : o.scissorsRot, .08, o.scissorsAlpha == null ? 1 : o.scissorsAlpha); }
  ctx.restore();
  // drawer front edge (near side, closest to the viewer)
  rrect(ctx, x0 - 34, y0 + h + 4, w + 68, 40, 8); fillStroke(ctx, '#ffffff', 7);
  ctx.restore();
  return xy;
}
// a person's arm reaching into the top-down drawer from the bottom of the frame
function reachArm(ctx, fromX, fromY, toX, toY, sleeve, s = 1) {
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fromX, fromY); ctx.quadraticCurveTo((fromX + toX) / 2 + 40, (fromY + toY) / 2 + 60, toX, toY);
  ctx.lineWidth = 70 * s; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 52 * s; ctx.strokeStyle = sleeve; ctx.stroke();
  circle(ctx, toX, toY, 34 * s); fillStroke(ctx, '#ffffff', 7 * s);
}
// the face of someone leaning over the far edge, looking down into the drawer
function peekFace(ctx, x, y, s, extra) {
  drawGuy(ctx, Object.assign({ x, y: y + .835 * s, s, shadow: false, halo: true, face: { eyes: 'normal', mouth: 'flat', look: [0, 1] } }, extra));
}
// wide kitchen: counter with a row of drawers; `pull` (0..1) slides drawer `idx` out towards us.
const KITCHEN = { floor: 1440, top: 1440 - 310, x0: 40, x1: 1040 };
function kitchen2(ctx, t, o = {}) {
  const F = KITCHEN.floor, T = KITCHEN.top;
  ctx.fillStyle = '#eef0e6'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(160,190,170,.25)'; for (let y = T - 330; y < T; y += 60) for (let x = ((y / 60) % 2) * 30; x < W; x += 60) ctx.fillRect(x, y, 57, 57);
  for (let i = 0; i < 4; i++) { rrect(ctx, 40 + i * 255, T - 700, 240, 300, 10); fillStroke(ctx, '#9fc4a8', 7); rrect(ctx, 40 + i * 255 + 105, T - 470, 30, 50, 8); fillStroke(ctx, '#9aa6b8', 5); }
  if (o.fridge) fridge2(ctx, o.fridge, F, t, o.fridgeOpen);
  ctx.fillStyle = '#b8c4b0'; ctx.fillRect(-200, F, W + 400, 800); line(ctx, -200, F, W + 200, F, 6);
  // cabinet + counter top
  rrect(ctx, KITCHEN.x0, T, KITCHEN.x1 - KITCHEN.x0, F - T, 4); fillStroke(ctx, '#9fc4a8', 7);
  rrect(ctx, KITCHEN.x0 - 20, T - 22, KITCHEN.x1 - KITCHEN.x0 + 40, 28, 5); fillStroke(ctx, '#e8e4da', 7);
  const dw = 172, dh = 52; // 50 x 15 cm drawer fronts
  const xs = [140, 340, 540, 740, 940];
  xs.forEach((dx, i) => {
    rrect(ctx, dx - dw / 2 + 6, T + 150, dw - 12, F - T - 170, 6); fillStroke(ctx, '#b7d6be', 5); // door below
    const pull = (o.open && o.open.idx === i) ? o.open.pull : 0;
    if (pull <= 0) { rrect(ctx, dx - dw / 2 + 6, T + 22, dw - 12, dh, 6); fillStroke(ctx, '#b7d6be', 5); rrect(ctx, dx - 24, T + 42, 48, 10, 5); fillStroke(ctx, '#9aa6b8', 4); return; }
    // open drawer: dark slot in the cabinet + the box sliding towards us (seen slightly from above)
    rrect(ctx, dx - dw / 2 + 6, T + 22, dw - 12, dh, 4); ctx.fillStyle = '#3a3a3a'; ctx.fill();
    const out = pull * 120, grow = 1 + pull * .14;
    const fx0 = dx - dw / 2 * grow, fx1 = dx + dw / 2 * grow, fy = T + 22 + out * .55; // top edge of the front panel
    ctx.beginPath(); ctx.moveTo(dx - dw / 2 + 10, T + 26); ctx.lineTo(dx + dw / 2 - 10, T + 26); ctx.lineTo(fx1 - 8, fy); ctx.lineTo(fx0 + 8, fy); ctx.closePath(); fillStroke(ctx, '#ead2a8', 5);
    ctx.save(); ctx.clip(); const pc = 3.2; DRAWER_ITEMS.forEach(([u, v, k, r], j) => { if (j % 2) junk(ctx, k, lerp(dx - dw * .4, dx + dw * .4, u), lerp(T + 34, fy - 6, v), pc * .55, r); });
    if (o.open.scissors !== false) scissors(ctx, dx, lerp(T + 34, fy - 6, .55), 20 * pc * .55, -.2, .06); ctx.restore();
    rrect(ctx, fx0, fy, fx1 - fx0, dh * grow, 6); fillStroke(ctx, '#b7d6be', 6); rrect(ctx, dx - 26, fy + 20 * grow, 52, 11, 5); fillStroke(ctx, '#9aa6b8', 4);
    o.openXY = [dx, (T + 26 + fy) / 2];
  });
  return o.openXY;
}
function fridge2(ctx, x, F, t, open) {
  // 1.8 m tall fridge (620 px), 0.6 m wide (206 px)
  const w = 206, h = 620; ctx.save(); ctx.translate(x, F);
  rrect(ctx, -w / 2, -h, w, h, 14); fillStroke(ctx, '#f4f6f8', 7);
  if (open) { rrect(ctx, -w / 2 + 14, -h + 14, w - 28, h - 28, 8); fillStroke(ctx, '#fffbe0', 5);
    const g = ctx.createRadialGradient(0, -h * .7, 10, 0, -h * .6, h * .6); g.addColorStop(0, 'rgba(255,250,200,.85)'); g.addColorStop(1, 'rgba(255,250,200,0)'); ctx.fillStyle = g; ctx.fillRect(-w / 2 + 14, -h + 14, w - 28, h - 28);
    for (let r = 0; r < 3; r++) line(ctx, -w / 2 + 14, -h * .72 + r * h * .2, w / 2 - 14, -h * .72 + r * h * .2, 5, '#c9ced8');
    rrect(ctx, -70, -h * .72 - 70, 34, 70, 6); fillStroke(ctx, '#e24b4b', 4); rrect(ctx, -20, -h * .72 - 50, 60, 50, 6); fillStroke(ctx, '#ffd84a', 4); circle(ctx, 60, -h * .52 - 22, 22); fillStroke(ctx, '#7cd67c', 4); rrect(ctx, -60, -h * .32 - 60, 50, 60, 6); fillStroke(ctx, '#fff', 4);
    ctx.beginPath(); ctx.moveTo(w / 2, -h); ctx.lineTo(w / 2 + 110, -h - 30); ctx.lineTo(w / 2 + 110, 25); ctx.lineTo(w / 2, 0); ctx.closePath(); fillStroke(ctx, '#e6eaee', 7); }
  else { line(ctx, -w / 2, -h * .62, w / 2, -h * .62, 5); rrect(ctx, w / 2 - 30, -h * .85, 14, 100, 7); fillStroke(ctx, '#9aa6b8', 4); }
  ctx.restore();
}
// view from under the sofa: dark underside, dust, a sock; Tim's head peeks in sideways
function underSofa(ctx, t, peek) {
  ctx.fillStyle = '#f0e2c8'; ctx.fillRect(-W, -H, W * 3, H * 3); // the room outside, bright
  ctx.fillStyle = '#a8784a'; ctx.fillRect(-W, 1120, W * 3, 1400); line(ctx, -W, 1120, W * 2, 1120, 6); // floor
  // Tim lies on the floor, head tilted, peeking under the sofa
  ctx.save(); ctx.translate(lerp(1300, 700, easeOut(peek)), 1040); ctx.rotate(-1.42);
  drawGuy(ctx, { x: 0, y: .835 * 640, s: 640, shadow: false, arms: { L: [-.125, -.375], R: [.3, -.62, 1] }, face: { eyes: 'wide', mouth: 'flat', look: [-1, 0], browUp: 1 } });
  ctx.restore();
  // the sofa's underside framing the shot (dark), with legs
  ctx.fillStyle = '#2e2420'; ctx.fillRect(-W, -H, W * 3, H + 760); ctx.beginPath(); ctx.moveTo(-200, 760); ctx.quadraticCurveTo(540, 800, 1280, 760); ctx.lineTo(1280, 700); ctx.lineTo(-200, 700); ctx.fill();
  rrect(ctx, -200, 690, 1480, 90, 10); fillStroke(ctx, '#c0603d', 8);
  for (const lx of [90, 990]) { ctx.beginPath(); ctx.moveTo(lx - 30, 780); ctx.lineTo(lx + 30, 780); ctx.lineTo(lx + 18, 1120); ctx.lineTo(lx - 18, 1120); ctx.closePath(); fillStroke(ctx, '#5a4632', 7); }
  // vignette from the dark underside
  const g = ctx.createRadialGradient(560, 1000, 200, 560, 1000, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,10,10,.55)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  for (let i = 0; i < 3; i++) puff(ctx, 250 + i * 230, 1105, 26 + i * 6, t, '#d8d0c0', i + 5, .9);
  rrect(ctx, 330, 1090, 120, 30, 14); fillStroke(ctx, '#e24b4b', 5); // a lost sock
}
function notHere(ctx, x, y, r, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  circle(ctx, 0, 0, r); ctx.lineWidth = r * .14; ctx.strokeStyle = '#e24b4b'; ctx.stroke(); line(ctx, -r * .7, -r * .7, r * .7, r * .7, r * .14, '#e24b4b');
  ctx.restore();
}
function barChart(ctx, x, y, h, kA, kB, t) {
  ctx.save(); ctx.translate(x, y);
  line(ctx, -330, 0, 330, 0, 8);
  const bars = [[-150, .62, '#2f63c9', 'mannen'], [150, .70, '#d65a8a', 'vrouwen']];
  bars.forEach(([bx, v, col, lb], i) => { const k = i ? kB : kA; const bh = h * v * easeOut(clamp(k)); rrect(ctx, bx - 90, -bh, 180, bh, [14, 14, 0, 0]); fillStroke(ctx, col, 7); text(ctx, lb, bx, 50, 44, INK, INK, 0); });
  ctx.restore();
}
