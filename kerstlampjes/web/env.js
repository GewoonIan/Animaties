// ---------- environment: Dutch rain world ----------
const SKY_RAIN = ['#7f93ad', '#b9c6d6'], SKY_SUN = ['#5fb3f0', '#bfe6ff'];
function sky(ctx, cols, k = 0, cols2 = null) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  const mix = (a, b) => { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  g.addColorStop(0, cols2 ? mix(cols[0], cols2[0]) : cols[0]); g.addColorStop(1, cols2 ? mix(cols[1], cols2[1]) : cols[1]);
  ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
}
function mixCol(a, b, k) { const p = x => x[0] === '#' ? [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)) : x.match(/\d+/g).map(Number); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`; }
function rainCloud(ctx, x, y, s, seed = 1, dark = .5) {
  ctx.save();
  cloudShape(ctx, x, y, s, seed); ctx.lineWidth = Math.max(4, s * .06); ctx.strokeStyle = INK; ctx.stroke();
  cloudShape(ctx, x, y, s, seed); ctx.fillStyle = mixCol('#eef2f7', '#8d97a8', dark); ctx.fill();
  ctx.save(); cloudShape(ctx, x, y, s, seed); ctx.clip(); ctx.fillStyle = 'rgba(40,50,80,.18)'; ctx.fillRect(x - 1.5 * s, y + .1 * s, 3 * s, .6 * s); ctx.restore();
  ctx.restore();
}
// diagonal rain streaks, deterministic in t
function rain(ctx, t, o = {}) {
  const n = o.n || 120, R = rng(o.seed || 9), len = o.len || 60, sp = o.speed || 1900, ang = o.angle || .25;
  const [x0, y0, x1, y1] = o.area || [-100, -200, W + 200, H + 100];
  const hgt = y1 - y0;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const bx = x0 + R() * (x1 - x0), ph = R(), spd = sp * (.85 + R() * .3), w = (o.width || 5) * (.7 + R() * .6) * (o.size || 1);
    const yy = y0 + ((ph * hgt + t * spd) % hgt);
    const xx = bx - (yy - y0) * Math.tan(ang) * (o.dir || 1);
    const l = len * (o.size || 1);
    ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + Math.sin(ang) * l * (o.dir || 1), yy - Math.cos(ang) * l);
    ctx.lineWidth = w; ctx.strokeStyle = o.col || 'rgba(225,238,255,.75)'; ctx.stroke();
  }
  ctx.restore();
}
// fat cartoon drops
function drop(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(0, -r * 1.7); ctx.quadraticCurveTo(r * 1.05, -r * .2, r, r * .25); ctx.arc(0, r * .25, r, 0, Math.PI); ctx.quadraticCurveTo(-r * 1.05, -r * .2, 0, -r * 1.7); ctx.closePath();
  fillStroke(ctx, '#7cc8f5', Math.max(2.5, r * .16));
  ellipse(ctx, -r * .35, -r * .1, r * .18, r * .32, .3); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  ctx.restore();
}
function splash(ctx, x, y, s, k) {
  if (k <= 0 || k >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - k; ctx.lineCap = 'round'; ctx.strokeStyle = '#d8eeff'; ctx.lineWidth = s * .12;
  for (let i = -2; i <= 2; i++) { const a = -Math.PI / 2 + i * .45; const r0 = s * (.2 + k * .5), r1 = s * (.45 + k * .8); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * .8); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1 * .8); ctx.stroke(); }
  ctx.restore();
}
function groundSplashes(ctx, t, x0, x1, y, n = 14, seed = 4, s = 30) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), ph = R(), per = .35 + R() * .3; const k = ((t + ph * per) % per) / per; splash(ctx, x, y + R() * 30, s, k); }
}
// canal houses + windmill skyline
function houses(ctx, scroll, baseY, sc = 1, col = '#5d6f8c', win = '#93a5c2', seed = 2) {
  const R = rng(seed); const ws = []; for (let i = 0; i < 12; i++) ws.push([110 + R() * 50, 230 + R() * 140, Math.floor(R() * 3)]);
  const total = ws.reduce((a, b) => a + b[0], 0) * sc;
  let x = -((scroll % total) + total) % total - 50;
  ctx.save();
  for (let rep = 0; rep < 3 && x < W + 200; rep++) for (const [w0, h0, g] of ws) {
    const w = w0 * sc, h = h0 * sc;
    ctx.beginPath(); ctx.moveTo(x, baseY); ctx.lineTo(x, baseY - h);
    if (g === 0) { ctx.lineTo(x + w * .2, baseY - h); ctx.lineTo(x + w * .2, baseY - h - 25 * sc); ctx.lineTo(x + w * .35, baseY - h - 25 * sc); ctx.lineTo(x + w * .35, baseY - h - 50 * sc); ctx.lineTo(x + w * .65, baseY - h - 50 * sc); ctx.lineTo(x + w * .65, baseY - h - 25 * sc); ctx.lineTo(x + w * .8, baseY - h - 25 * sc); ctx.lineTo(x + w * .8, baseY - h); }
    else if (g === 1) { ctx.lineTo(x + w / 2, baseY - h - w * .45); }
    else { ctx.quadraticCurveTo(x + w * .1, baseY - h - 30 * sc, x + w * .3, baseY - h - 35 * sc); ctx.quadraticCurveTo(x + w / 2, baseY - h - 70 * sc, x + w * .7, baseY - h - 35 * sc); ctx.quadraticCurveTo(x + w * .9, baseY - h - 30 * sc, x + w, baseY - h); }
    ctx.lineTo(x + w, baseY); ctx.closePath(); fillStroke(ctx, col, 5 * sc);
    ctx.fillStyle = win;
    for (let r = 0; r < Math.floor(h / (70 * sc)); r++) for (let c = 0; c < 2; c++) { rrect(ctx, x + w * (.18 + c * .42), baseY - h + 25 * sc + r * 70 * sc, w * .22, 40 * sc, 4 * sc); ctx.fill(); }
    x += w;
  }
  ctx.restore();
}
function windmill(ctx, x, y, s, ang, col = '#5d6f8c') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-35, -260); ctx.lineTo(35, -260); ctx.lineTo(60, 0); ctx.closePath(); fillStroke(ctx, col, 6);
  ctx.beginPath(); ctx.moveTo(-45, -260); ctx.quadraticCurveTo(0, -330, 45, -260); ctx.closePath(); fillStroke(ctx, col, 6);
  ctx.translate(0, -270); ctx.rotate(ang);
  for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); rrect(ctx, -12, 10, 24, 190, 4); fillStroke(ctx, '#7d8fac', 5); ctx.strokeStyle = 'rgba(30,30,50,.5)'; ctx.lineWidth = 2; for (let k = 30; k < 190; k += 26) { ctx.beginPath(); ctx.moveTo(-12, k); ctx.lineTo(12, k); ctx.stroke(); } }
  circle(ctx, 0, 0, 14); fillStroke(ctx, '#3b4660', 5);
  ctx.restore();
}
// side-view bicycle; returns key points (local px, relative to x,y = ground under bottom bracket)
function bike(ctx, x, y, s, wheelAng, crank) {
  const R = 150 * s, bb = [0, -R], rw = [-250 * s, -R], fw = [270 * s, -R], seat = [-75 * s, -R - 230 * s], bar = [210 * s, -R - 250 * s];
  ctx.save(); ctx.translate(x, y);
  const wheel = (c) => {
    circle(ctx, c[0], c[1], R); ctx.lineWidth = 16 * s; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, c[0], c[1], R - 14 * s); ctx.lineWidth = 5 * s; ctx.strokeStyle = '#9aa6b8'; ctx.stroke();
    for (let i = 0; i < 8; i++) { const a = wheelAng + i * Math.PI / 8 * 2; line(ctx, c[0], c[1], c[0] + Math.cos(a) * (R - 18 * s), c[1] + Math.sin(a) * (R - 18 * s), 3 * s, '#6a7488'); }
    circle(ctx, c[0], c[1], 14 * s); fillStroke(ctx, '#ccd3de', 5 * s);
  };
  wheel(rw); wheel(fw);
  const fr = '#d8443a';
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const tube = (pts, w = 20) => { ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.lineWidth = w * s + 9 * s; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = w * s; ctx.strokeStyle = fr; ctx.stroke(); };
  tube([rw, bb, [seat[0] + 10 * s, seat[1] + 30 * s]]); tube([rw, [seat[0] + 10 * s, seat[1] + 30 * s]]);
  tube([bb, [185 * s, -R - 190 * s]]); tube([[seat[0] + 10 * s, seat[1] + 40 * s], [185 * s, -R - 190 * s]]); tube([[185 * s, -R - 190 * s], fw]);
  tube([[185 * s, -R - 190 * s], [bar[0] - 10 * s, bar[1] + 10 * s]], 14);
  // mudguards (dutch bike)
  for (const c of [rw, fw]) { ctx.beginPath(); ctx.arc(c[0], c[1], R + 18 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 12 * s; ctx.strokeStyle = INK; ctx.stroke(); }
  // handlebar + saddle
  ctx.beginPath(); ctx.moveTo(bar[0] - 10 * s, bar[1] + 10 * s); ctx.quadraticCurveTo(bar[0] - 40 * s, bar[1] - 15 * s, bar[0] - 80 * s, bar[1] - 5 * s); ctx.lineWidth = 12 * s; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, seat[0] - 45 * s, seat[1] - 8 * s, 90 * s, 22 * s, 10 * s); fillStroke(ctx, '#3a2c2a', 6 * s);
  // crank
  const pr = 55 * s; const p1 = [Math.cos(crank) * pr, -R + Math.sin(crank) * pr], p2 = [-Math.cos(crank) * pr, -R - Math.sin(crank) * pr];
  line(ctx, p1[0], p1[1], p2[0], p2[1], 10 * s); circle(ctx, 0, -R, 22 * s); fillStroke(ctx, '#ccd3de', 5 * s);
  ctx.restore();
  return { seat: [seat[0], seat[1] - 10 * s], bar: [bar[0] - 75 * s, bar[1] - 5 * s], p1, p2 };
}
// netherlands outline (rough, lon/lat), normalised to a unit box
const NL_LL = [[4.73, 52.96], [5.05, 53.07], [5.4, 53.2], [5.9, 53.4], [6.25, 53.43], [6.75, 53.47], [7.1, 53.3], [7.21, 53.18], [7.05, 52.85], [7.06, 52.6], [6.75, 52.5], [7.06, 52.38], [6.95, 52.2], [6.75, 52.05], [6.8, 51.95], [6.4, 51.84], [5.98, 51.84], [5.95, 51.74], [6.1, 51.56], [6.22, 51.36], [6.08, 51.17], [5.88, 51.05], [6.02, 50.84], [5.75, 50.76], [5.64, 50.85], [5.77, 51.1], [5.55, 51.22], [5.2, 51.3], [4.8, 51.47], [4.4, 51.37], [4.25, 51.37], [3.95, 51.25], [3.42, 51.27], [3.4, 51.38], [3.6, 51.52], [3.83, 51.73], [4.05, 51.97], [4.35, 52.16], [4.55, 52.42], [4.62, 52.7]];
const NL = NL_LL.map(([lo, la]) => [(lo - 3.3) * .616 / 2.43, (53.55 - la) / 2.43]);
function nlPath(ctx, x, y, s) { ctx.beginPath(); NL.forEach(([u, v], i) => { const px = x + (u - .5) * s, py = y + (v - .58) * s; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath(); }
// inflatable swim ring (top-ish view)
function swimRing(ctx, x, y, s, back) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const ring = (a0, a1) => { ctx.beginPath(); ctx.ellipse(0, 0, 1, .38, 0, a0, a1); ctx.ellipse(0, 0, .5, .16, 0, a1, a0, true); ctx.closePath(); };
  const [a0, a1] = back ? [Math.PI, TAU] : [0, Math.PI];
  ring(a0, a1); ctx.fillStyle = '#ff7a59'; ctx.fill();
  ctx.save(); ring(a0, a1); ctx.clip(); ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; ctx.save(); ctx.rotate(0); ctx.beginPath(); ctx.moveTo(Math.cos(a) * .4, Math.sin(a) * .13); ctx.lineTo(Math.cos(a) * 1.1, Math.sin(a) * .42); ctx.lineTo(Math.cos(a + .32) * 1.1, Math.sin(a + .32) * .42); ctx.lineTo(Math.cos(a + .32) * .4, Math.sin(a + .32) * .13); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(-.45, -.2, .25, .06, -.2, 0, TAU); ctx.fill();
  ctx.restore();
  ring(a0, a1); fillStroke(ctx, null, .035);
  ctx.restore();
}
function ruler(ctx, x, yTop, yBot, cmMax, lvl, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha;
  rrect(ctx, x - 40, yTop - 20, 80, yBot - yTop + 40, 10); fillStroke(ctx, '#ffe066', 6);
  for (let c = 0; c <= cmMax; c += 5) {
    const y = lerp(yBot, yTop, c / cmMax); const big = c % 10 === 0;
    line(ctx, x - 40, y, x - 40 + (big ? 38 : 22), y, 4);
    if (big && c % 20 === 0) text(ctx, String(c), x + 14, y, 24, INK, INK, 0);
  }
  ctx.restore();
}
function umbrella(ctx, x, y, s, inv = 0, rot = 0, col = '#e24b4b') {
  // x,y = handle grip; canopy above; inv 0 normal .. 1 inside-out
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line(ctx, 0, 0, 0, -330, 12, INK);
  ctx.beginPath(); ctx.arc(-22, 0, 22, 0, Math.PI); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  const top = -330, rim = -330 + lerp(140, -150, inv), wid = lerp(230, 190, inv);
  ctx.beginPath(); ctx.moveTo(-wid, rim);
  ctx.quadraticCurveTo(-wid * .8, top - lerp(110, -40, inv), 0, top - lerp(130, 0, inv) - 10);
  ctx.quadraticCurveTo(wid * .8, top - lerp(110, -40, inv), wid, rim);
  for (let i = 3; i >= -3; i -= 2) { const xx = wid * i / 4; ctx.quadraticCurveTo(xx + wid / 4, rim + lerp(-35, 30, inv), xx, rim); }
  ctx.closePath(); fillStroke(ctx, col, 9);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-wid, top - 200, wid * .6, 400); ctx.restore();
  for (const xx of [-wid / 2, 0, wid / 2]) line(ctx, 0, top - lerp(130, 0, inv) - 5, xx, rim, 4, 'rgba(34,28,34,.55)');
  ctx.restore();
}
function sunDisc(ctx, x, y, r, t, face = true) {
  ctx.save(); ctx.translate(x, y);
  ctx.rotate(t * .4);
  for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(-r * .16, -r * 1.12); ctx.lineTo(0, -r * 1.5); ctx.lineTo(r * .16, -r * 1.12); ctx.closePath(); fillStroke(ctx, '#ffc93c', r * .06); }
  ctx.rotate(-t * .4 - TAU);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ffd84a', r * .08);
  if (face) {
    circle(ctx, -r * .32, -r * .1, r * .09); circle(ctx, r * .32, -r * .1, r * .09); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.arc(0, r * .1, r * .32, .4, Math.PI - .4); ctx.lineWidth = r * .07; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    ellipse(ctx, -r * .55, r * .2, r * .13, r * .07); ellipse(ctx, r * .55, r * .2, r * .13, r * .07); ctx.fillStyle = 'rgba(240,120,80,.45)'; ctx.fill();
  }
  ctx.restore();
}
function moon(ctx, x, y, r) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.arc(x + r * .45, y - r * .2, r * .85, 0, TAU, true); fillStroke(ctx, '#fff3c4', r * .07); ctx.restore();
}
function bench(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const lx of [-230, 230]) { rrect(ctx, lx - 14, -150, 28, 150, 6); fillStroke(ctx, '#3d3a45', 6); }
  for (let i = 0; i < 2; i++) { rrect(ctx, -290, -175 + i * 0, 580, 34, 8); fillStroke(ctx, '#b0703c', 6); }
  for (let i = 0; i < 2; i++) { rrect(ctx, -290, -320 + i * 58, 580, 40, 8); fillStroke(ctx, '#b0703c', 6); }
  for (const lx of [-230, 230]) { rrect(ctx, lx - 12, -330, 24, 170, 6); fillStroke(ctx, '#3d3a45', 6); }
  ctx.restore();
}
function cobweb(ctx, x, y, r, k, a0 = 0, span = Math.PI / 2) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(k * 1.5);
  ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const n = 6, rr = r * clamp(k * 1.2);
  for (let i = 0; i < n; i++) { const a = a0 + span * i / (n - 1); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); ctx.stroke(); }
  for (let ring = 1; ring <= 4; ring++) {
    if (k * 5 < ring) break; const rad = rr * ring / 4.4;
    ctx.beginPath(); for (let i = 0; i < n; i++) { const a = a0 + span * i / (n - 1); const px = Math.cos(a) * rad, py = Math.sin(a) * rad; if (!i) ctx.moveTo(px, py); else { const am = a0 + span * (i - .5) / (n - 1); ctx.quadraticCurveTo(Math.cos(am) * rad * .82, Math.sin(am) * rad * .82, px, py); } } ctx.stroke();
  }
  ctx.restore();
}
function spider(ctx, x, y0, y, s) {
  line(ctx, x, y0, x, y, 2, 'rgba(255,255,255,.9)');
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sd * 22, -12 + i * 8, sd * 34, 4 + i * 9); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
  circle(ctx, 0, 0, 15); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, -5, -3, 4); circle(ctx, 5, -3, 4); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();
}
// camera helper: push-in + handheld drift around a focus point
function cam(ctx, lt, z0, z1, dur, fx = 540, fy = 960, drift = 6, seed = 0) {
  const z = lerp(z0, z1, ease(clamp(lt / dur))); const [dx, dy] = shake(lt * .35, drift, 1, seed);
  ctx.translate(fx + dx, fy + dy); ctx.scale(z, z); ctx.translate(-fx, -fy);
}
function label(ctx, str, x, y, size, k = 1, fill = '#fff', bg = INK) {
  if (k <= 0) return; const sc = backOut(clamp(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * .8;
  rrect(ctx, -w / 2, -size * .75, w, size * 1.5, size * .35); fillStroke(ctx, bg, size * .08, INK);
  text(ctx, str, 0, size * .04, size, fill, INK, 0);
  ctx.restore();
}
function sparkle(ctx, x, y, r, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = r * .08; ctx.strokeStyle = 'rgba(255,230,120,.9)'; ctx.stroke(); ctx.restore();
}
// ---------- call-to-action icons (generic, no platform branding) ----------
function thumbIcon(ctx, s, col) {
  ctx.save(); ctx.scale(s, s); ctx.lineJoin = 'round';
  rrect(ctx, -.48, -.05, .2, .5, .05); fillStroke(ctx, col, .07);
  ctx.beginPath(); ctx.moveTo(-.22, -.02); ctx.lineTo(-.05, -.25); ctx.lineTo(-.02, -.5); ctx.quadraticCurveTo(.12, -.55, .14, -.38); ctx.lineTo(.1, -.12);
  ctx.lineTo(.38, -.12); ctx.quadraticCurveTo(.5, -.1, .46, .02); ctx.lineTo(.38, .38); ctx.quadraticCurveTo(.35, .45, .26, .45); ctx.lineTo(-.22, .45); ctx.closePath(); fillStroke(ctx, col, .07);
  ctx.restore();
}
// pill button with a thumbs up; k = 0 idle .. 1 liked
function likeButton(ctx, x, y, s, k, tSince) {
  ctx.save(); ctx.translate(x, y);
  const pop = tSince > 0 ? 1 + .35 * Math.sin(clamp(tSince / .3) * Math.PI) : 1; ctx.scale(pop, pop);
  rrect(ctx, -s * .9, -s * .55, s * 1.8, s * 1.1, s * .55); fillStroke(ctx, k > 0 ? '#2f63c9' : '#ffffff', s * .07);
  thumbIcon(ctx, s * .75, k > 0 ? '#ffffff' : '#ffffff');
  if (k <= 0) { ctx.save(); ctx.scale(s * .75, s * .75); ctx.restore(); }
  ctx.restore();
  if (tSince > 0 && tSince < .7) {
    const p = easeOut(clamp(tSince / .6));
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .3; ctx.save(); ctx.globalAlpha = 1 - p; circle(ctx, x + Math.cos(a) * s * (.9 + p * 1.1), y + Math.sin(a) * s * (.7 + p * .9), s * .09); ctx.fillStyle = ['#ffd84a', '#ff7a59', '#7cc8f5'][i % 3]; ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 1 - clamp((tSince - .3) / .4); text(ctx, '+1', x + s * 1.1, y - s * (.8 + p * .6), s * .55, '#fff', INK, s * .1); ctx.restore();
  }
}
function bellIcon(ctx, x, y, s, k, tSince) {
  ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, s); fillStroke(ctx, k > 0 ? '#2f63c9' : '#ffffff', s * .08);
  const sw = tSince > 0 ? Math.sin(tSince * 28) * Math.exp(-tSince * 3.5) * .5 : 0;
  ctx.translate(0, -s * .45); ctx.rotate(sw); ctx.translate(0, s * .45); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-.48, .35); ctx.quadraticCurveTo(-.36, .25, -.36, 0); ctx.quadraticCurveTo(-.36, -.42, 0, -.45); ctx.quadraticCurveTo(.36, -.42, .36, 0); ctx.quadraticCurveTo(.36, .25, .48, .35); ctx.closePath();
  fillStroke(ctx, k > 0 ? '#ffd84a' : '#d9dee7', .07);
  circle(ctx, 0, .45, .1); fillStroke(ctx, k > 0 ? '#ffd84a' : '#d9dee7', .06);
  circle(ctx, 0, -.5, .07); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
  if (tSince > 0 && tSince < 1) { ctx.save(); ctx.globalAlpha = 1 - tSince; ctx.lineCap = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = s * .09;
    for (const sd of [-1, 1]) for (let r = 0; r < 2; r++) { ctx.beginPath(); ctx.arc(x, y, s * (1.3 + r * .35 + tSince * .3), sd > 0 ? -.6 : Math.PI - .6 + 1.2 - 1.2, sd > 0 ? .6 : Math.PI + .6); ctx.stroke(); } ctx.restore(); }
}
