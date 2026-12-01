// ---------- extra props for the second "schoen" short ----------
function duffel(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-200, -40); ctx.quadraticCurveTo(-210, -230, 0, -240); ctx.quadraticCurveTo(210, -230, 200, -40); ctx.quadraticCurveTo(200, 0, 160, 0); ctx.lineTo(-160, 0); ctx.quadraticCurveTo(-200, 0, -200, -40); ctx.closePath(); fillStroke(ctx, '#7a4bc4', 7); line(ctx, -150, -170, 150, -170, 6, '#e8b830'); ctx.beginPath(); ctx.moveTo(-90, -230); ctx.quadraticCurveTo(0, -350, 90, -230); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#5a3394'; ctx.stroke(); rrect(ctx, -60, -110, 120, 60, 10); fillStroke(ctx, '#6a3fb4', 5); ctx.restore(); }
// a window (with sill). open = 0..1 swings the casement open; mode 'dusk' | 'rain' | 'night'
function bigWindow(ctx, x, y, w, h, open, mode, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, -h, 0, 0);
  if (mode === 'rain') { g.addColorStop(0, '#6a7482'); g.addColorStop(1, '#a8b0bc'); } else if (mode === 'night') { g.addColorStop(0, '#0c1428'); g.addColorStop(1, '#243250'); } else { g.addColorStop(0, '#2a3a6a'); g.addColorStop(1, '#e8907a'); }
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h, w, h);
  if (mode === 'rain') rain(ctx, t, { n: 40, angle: .15, speed: 1500, len: 40, width: 3, col: 'rgba(230,240,255,.8)', seed: 5, area: [-w / 2, -h, w / 2, 0] });
  ctx.restore();
  rrect(ctx, -w / 2, -h, w, h, 6); ctx.lineWidth = 12; ctx.strokeStyle = '#f4f1ea'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  // casement swinging open into the room (drawn as a narrowing panel)
  const pw = w / 2 * (1 - open * .75);
  ctx.beginPath(); ctx.moveTo(w / 2, -h); ctx.lineTo(w / 2 - pw, -h + open * 30); ctx.lineTo(w / 2 - pw, -open * 30); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fillStyle = 'rgba(200,230,255,.35)'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#f4f1ea'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  if (open < .5) line(ctx, 0, -h, 0, 0, 10, '#f4f1ea');
  rrect(ctx, -w / 2 - 30, 0, w + 60, 30, 6); fillStroke(ctx, '#e8e4da', 6); // sill
  ctx.restore();
}
function waterStream(ctx, x0, y0, x1, y1, k, t) {
  if (k <= 0) return; ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); for (let i = 1; i <= 20; i++) { const u = i / 20; ctx.lineTo(lerp(x0, x1, u) + Math.sin(u * 14 + t * 20) * 8 * u, lerp(y0, y1, u * u)); }
  ctx.lineWidth = 34 * k; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 24 * k; ctx.strokeStyle = '#6ab8f0'; ctx.stroke(); ctx.lineWidth = 6 * k; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
  ctx.restore();
}
function puddle(ctx, x, y, r) { if (r <= 2) return; ellipse(ctx, x, y, r, r * .2); fillStroke(ctx, '#8ac8f5', 4); ellipse(ctx, x - r * .3, y - r * .04, r * .3, r * .05); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }
function carrot(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(2, 110); ctx.closePath(); fillStroke(ctx, '#ff8a2a', 5); for (const a of [-.4, 0, .4]) { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, -28, 8, 26, 0, 0, TAU); fillStroke(ctx, '#4cc36b', 4); ctx.restore(); } ctx.restore(); }
function emptyTable(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -330, -20, 660, 40, 8); fillStroke(ctx, '#8a6a4a', 7); line(ctx, -290, 20, -290, 220, 16); line(ctx, 290, 20, 290, 220, 16); ellipse(ctx, 0, -26, 70, 14); fillStroke(ctx, '#e8e4da', 5); ctx.restore(); }
