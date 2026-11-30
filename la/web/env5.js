// ---------- props for "Waarom vindt zij het altijd wél?" ----------
function scissors(ctx, x, y, s, rot = 0, open = .15, alpha = 1) {
  if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * open);
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(150, -2 * sd); ctx.lineTo(0, 8); ctx.closePath(); fillStroke(ctx, '#d7dde6', 5);
    ctx.beginPath(); ctx.ellipse(-55, sd * 26, 38, 24, sd * .3, 0, TAU); ctx.moveTo(-55 + 20, sd * 26); ctx.ellipse(-55, sd * 26, 20, 11, sd * .3, 0, TAU, true); fillStroke(ctx, '#ff7a1a', 5);
    ctx.restore(); }
  circle(ctx, 0, 0, 7); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
}
function junk(ctx, kind, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (kind === 0) { rrect(ctx, -70, -8, 140, 16, 8); fillStroke(ctx, '#c9ced8', 4); ellipse(ctx, 80, 0, 24, 16); fillStroke(ctx, '#c9ced8', 4); } // spoon
  else if (kind === 1) { circle(ctx, 0, 0, 34); fillStroke(ctx, '#e8d9a8', 5); circle(ctx, 0, 0, 16); fillStroke(ctx, '#fff', 4); } // tape
  else if (kind === 2) { rrect(ctx, -14, -38, 28, 76, 8); fillStroke(ctx, '#2a2530', 4); ctx.fillStyle = '#e8b830'; ctx.fillRect(-12, -36, 24, 22); } // battery
  else if (kind === 3) { ctx.beginPath(); ctx.ellipse(0, 0, 34, 22, .3, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = '#e24b4b'; ctx.stroke(); } // rubber band
  else if (kind === 4) { rrect(ctx, -40, -26, 80, 52, 6); fillStroke(ctx, '#7cc8f5', 4); line(ctx, -28, -8, 28, -8, 4, '#fff'); line(ctx, -28, 8, 14, 8, 4, '#fff'); } // note
  else if (kind === 5) { rrect(ctx, -6, -60, 12, 120, 5); fillStroke(ctx, '#ffd84a', 4); ctx.beginPath(); ctx.moveTo(-6, 60); ctx.lineTo(0, 78); ctx.lineTo(6, 60); fillStroke(ctx, '#f3d9a6', 3); } // pencil
  else { rrect(ctx, -30, -18, 60, 36, 8); fillStroke(ctx, '#b48cff', 4); } // eraser
  ctx.restore();
}
// open drawer seen from the front/top. returns inner floor box [x0,y0,x1,y1]
function drawer(ctx, x, y, w, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const d = 260; // depth shown
  // inner floor
  ctx.beginPath(); ctx.moveTo(-w / 2 + 30, -d); ctx.lineTo(w / 2 - 30, -d); ctx.lineTo(w / 2, 0); ctx.lineTo(-w / 2, 0); ctx.closePath(); fillStroke(ctx, '#e9d2ac', 7);
  ctx.fillStyle = 'rgba(80,50,20,.18)'; ctx.fillRect(-w / 2 + 30, -d, w - 60, 40);
  const R = rng(o.seed || 3);
  const items = o.items == null ? 14 : o.items;
  for (let i = 0; i < items; i++) { const u = R(), v = R(); const k = Math.floor(R() * 7); const ix = lerp(-w / 2 + 60, w / 2 - 60, u), iy = lerp(-d + 40, -30, v); const fly = o.fly ? o.fly(i) : [0, 0, 0]; junk(ctx, k, ix + fly[0], iy + fly[1], .9, R() * 6 + fly[2]); }
  if (o.scissors !== false) { const sa = o.scissorsAlpha == null ? 1 : o.scissorsAlpha; const sp = o.scissorsPos || [0, -d * .48]; scissors(ctx, sp[0], sp[1], 1.1, -.3, .12, sa); }
  // front panel
  rrect(ctx, -w / 2 - 20, 0, w + 40, 150, 12); fillStroke(ctx, '#ffffff', 8);
  rrect(ctx, -70, 55, 140, 26, 13); fillStroke(ctx, '#9aa6b8', 6);
  ctx.restore();
  return [x - w / 2 * s, y - d * s, x + w / 2 * s, y];
}
function kitchen(ctx, t, o = {}) {
  ctx.fillStyle = '#eef0e6'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = 'rgba(160,190,170,.25)'; for (let y = 0; y < 1100; y += 80) for (let x = (y / 80 % 2) * 40; x < W; x += 80) ctx.fillRect(x, y + 300, 76, 76);
  for (let i = 0; i < 4; i++) { rrect(ctx, 40 + i * 255, 300, 240, 300, 10); fillStroke(ctx, '#9fc4a8', 7); rrect(ctx, 40 + i * 255 + 105, 520, 30, 50, 8); fillStroke(ctx, '#9aa6b8', 5); }
  ctx.fillStyle = '#b8c4b0'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
  rrect(ctx, -40, 1000, W + 80, 40, 6); fillStroke(ctx, '#e8e4da', 7);
  rrect(ctx, -40, 1040, W + 80, 460, 6); fillStroke(ctx, '#9fc4a8', 7);
}
function fridge(ctx, x, y, s, t, open) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -220, -900, 440, 900, 20); fillStroke(ctx, '#f4f6f8', 8);
  if (open) { rrect(ctx, -190, -870, 380, 840, 12); fillStroke(ctx, '#fffbe0', 6); const g = ctx.createRadialGradient(0, -600, 20, 0, -500, 500); g.addColorStop(0, 'rgba(255,250,200,.8)'); g.addColorStop(1, 'rgba(255,250,200,0)'); ctx.fillStyle = g; ctx.fillRect(-190, -870, 380, 840);
    for (let r = 0; r < 3; r++) { line(ctx, -190, -620 + r * 230, 190, -620 + r * 230, 6, '#c9ced8'); }
    rrect(ctx, -150, -720, 70, 100, 10); fillStroke(ctx, '#e24b4b', 5); rrect(ctx, -50, -700, 110, 80, 10); fillStroke(ctx, '#ffd84a', 5); circle(ctx, 100, -660, 40); fillStroke(ctx, '#7cd67c', 5);
    rrect(ctx, -140, -470, 80, 110, 10); fillStroke(ctx, '#fff', 5); rrect(ctx, 20, -480, 120, 120, 10); fillStroke(ctx, '#ff9a4a', 5);
    ctx.beginPath(); ctx.moveTo(220, -900); ctx.lineTo(420, -960); ctx.lineTo(420, 40); ctx.lineTo(220, 0); ctx.closePath(); fillStroke(ctx, '#e6eaee', 8); }
  else { line(ctx, -220, -560, 220, -560, 6); rrect(ctx, 150, -780, 24, 160, 10); fillStroke(ctx, '#9aa6b8', 5); }
  ctx.restore();
}
function notHere(ctx, x, y, r, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  circle(ctx, 0, 0, r); ctx.lineWidth = r * .14; ctx.strokeStyle = '#e24b4b'; ctx.stroke(); line(ctx, -r * .7, -r * .7, r * .7, r * .7, r * .14, '#e24b4b');
  ctx.restore();
}
function barChart(ctx, x, y, h, kA, kB, t) {
  // two bars: women slightly higher than men (small average difference)
  ctx.save(); ctx.translate(x, y);
  line(ctx, -330, 0, 330, 0, 8);
  const bars = [[-150, .62, '#2f63c9', 'mannen'], [150, .70, '#d65a8a', 'vrouwen']];
  bars.forEach(([bx, v, col, lb], i) => { const k = i ? kB : kA; const bh = h * v * easeOut(clamp(k)); rrect(ctx, bx - 90, -bh, 180, bh, [14, 14, 0, 0]); fillStroke(ctx, col, 7); text(ctx, lb, bx, 50, 44, INK, INK, 0); });
  ctx.restore();
}
