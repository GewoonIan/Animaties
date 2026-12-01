// ---------- shot list: "Waarom heet de rekening delen 'going Dutch'?" (Tim + Sanne; generic payment pings, no logos) ----------
const SHOTS = [];
window.LOOP = false;
// the hook was replaced by a new 19-word opening; old word indices >= 13 shift by 6
const OFF = 6, wn = i => WORDS[i].s;
const wd = i => WORDS[i >= 13 ? i + OFF : i].s, we = i => WORDS[i >= 13 ? i + OFF : i].e;
const H1 = wn(8) - .1; // end of the new punch line
const B = [0, wd(13) - .1, wd(23) - .1, wd(38) - .1, wd(56) - .1, wd(63) - .1, wd(75) - .1, wd(86) - .1, wd(101) - .1, wd(116) - .1, VO_DUR + .5];
const TT = 1180; // table top in the pizzeria
const atTable = (x, extra) => Object.assign({ x, y: 1520, s: 600, shadow: false }, extra);

// ===== 00. Punch hook (frame 1): the Englishman laughs AT YOU, a DUTCH stamp slams onto the screen =====
SHOTS.push({ start: 0, end: H1, tr: 'whip', draw(ctx, lt, t) {
  const slam = clamp(lt / .14), hit = lt > .14 ? Math.max(0, 1 - (lt - .14) / .35) : 0;
  ctx.save(); const [shx, shy] = shake(t, 26 * hit, 3); ctx.translate(shx, shy); cam(ctx, lt, 1.05, 1.15, H1, 540, 900, 3, 11);
  pizzeria(ctx, t, { table: false });
  const laugh = Math.sin(t * 15) * .05;
  drawGuy(ctx, Object.assign({ x: 560, y: 2050, s: 1250, headTilt: laugh, arms: { L: [-.2, -.42 + Math.sin(t * 15) * .02, -1], R: [.33, -.6, 1] }, face: { eyes: 'happy', mouth: 'open', blush: true } }, BRIT));
  // laugh lines beside the head
  for (const [x, y, i] of [[150, 820, 0], [130, 1000, 1], [960, 760, 2]]) text(ctx, 'HA', x, y + Math.sin(t * 12 + i) * 18, 72, '#fff', INK, 12);
  ctx.restore();
  // title + stamp sit on top, steady
  label(ctx, 'ZE LACHEN ONS UIT', 540, 270, 74, 1, '#fff', '#c8202f');
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-.12); const sc = lerp(2.4, 1, easeIn(slam)); ctx.scale(sc, sc); ctx.globalAlpha = clamp(slam * 2);
  ctx.font = '700 150px Poppins'; const w = ctx.measureText('DUTCH').width + 80; rrect(ctx, -w / 2, -110, w, 220, 24); ctx.lineWidth = 18; ctx.strokeStyle = '#c8202f'; ctx.stroke(); text(ctx, 'DUTCH', 0, 8, 150, '#c8202f', '#c8202f', 0); ctx.restore();
  if (hit > 0) { ctx.save(); ctx.globalAlpha = hit * .5; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  grade3(ctx, 'warm', t);
} });

// ===== 0. Hook: an Englishman laughs at Tim and Sanne cutting their bill in half =====
SHOTS.push({ start: H1, end: B[1], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[1] - B[0], 540, 900, 4, 1);
  pizzeria(ctx, t, { table: false });
  drawGuy(ctx, atTable(300, { arms: { L: [-.125, -.375], R: [.4, -.65, 1] }, face: { eyes: 'normal', mouth: 'flat', look: [1, -.3], turn: .4 } }));
  drawGuy(ctx, atTable(780, Object.assign({ arms: { L: [-.4, -.65, 1], R: [.125, -.375] }, face: { eyes: 'normal', mouth: 'flat', look: [-1, -.3], turn: -.4 } }, SANNE)));
  table(ctx, 540, TT, t, { candle: false });
  const ck = clamp((lt - .3) / 1.6);
  receipt(ctx, 540, 760, .85, 0, ck >= 1 ? 1 : 0);
  if (ck < 1) scissors(ctx, 540, lerp(540, 980, ck), 260, Math.PI / 2, .12 + Math.abs(Math.sin(t * 14)) * .25);
  label(ctx, 'going Dutch', 540, 300, 72, clamp((t - wn(12)) / .25), '#fff', '#c8202f');
  const laugh = Math.sin(t * 14) * .04;
  drawGuy(ctx, Object.assign({ x: 930, y: 1960, s: 980, headTilt: -.1 + laugh, arms: { L: [-.35, -.85, 1], R: [.125, -.375] }, face: { eyes: 'happy', mouth: 'open', turn: -.4 } }, BRIT));
  speech(ctx, 820, 560, 'ha ha!', 52, clamp((t - wn(14)) / .2), 1);
  ctx.restore(); grade3(ctx, 'warm', t);
} });

// ===== 1. Friday night pizza; the bill lands: €47,80 =====
SHOTS.push({ start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[2] - B[1], 540, 950, 4, 2);
  pizzeria(ctx, t, { table: false });
  const chew = Math.sin(t * 9) > 0;
  drawGuy(ctx, atTable(300, { face: { eyes: 'happy', mouth: chew ? 'smile' : 'o', turn: .3 } }));
  drawGuy(ctx, atTable(780, Object.assign({ face: { eyes: 'happy', mouth: chew ? 'o' : 'smile', turn: -.3 } }, SANNE)));
  table(ctx, 540, TT, t, { pizzas: t < wd(19) });
  label(ctx, 'vrijdagavond', 540, 300, 64, clamp((t - wd(13)) / .25), '#fff', '#c8402f');
  const dk = clamp((t - wd(19) + .25) / .25);
  if (dk > 0) { const land = dk >= 1; const y = land ? 660 : lerp(-300, 660, easeIn(dk)); ctx.save(); ctx.translate(540, y); if (land) { const sq = Math.max(0, 1 - (t - wd(19)) * 4); ctx.scale(1 + sq * .15, 1 - sq * .15); } receipt(ctx, 0, 0, 1.15, -.04); ctx.restore();
    if (land && t - wd(19) < .5) puff(ctx, 540, 920, 60 + (t - wd(19)) * 200, t, '#f3efe6', 3, 1 - (t - wd(19)) * 2); }
  ctx.restore(); grade3(ctx, 'warm', t);
} });

// ===== 2. Splitting to the cent: ruler, calculator, a sawn-in-half cola, a payment request for garlic sauce =====
SHOTS.push({ start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.04, B[3] - B[2], 540, 950, 3, 3);
  pizzeria(ctx, t, { table: false });
  const tPhone = wd(33) - .1, tPing = wd(37);
  drawGuy(ctx, atTable(300, { arms: t > tPhone ? { L: [-.125, -.375], R: [-.1, -.72, -1] } : { L: [-.125, -.375], R: [.3, -.55, 1] }, face: { eyes: 'half', mouth: 'flat', look: [1, -.5], turn: .3 } }));
  drawGuy(ctx, atTable(780, Object.assign({ arms: { L: [-.125, -.375], R: [.15, -.55, 1] }, face: { eyes: 'half', mouth: 'flat', look: [-.5, -.5], turn: -.3 } }, SANNE)));
  table(ctx, 540, TT, t, { candle: false });
  // the bill with a ruler laid exactly down the middle
  receipt(ctx, 560, 640, 1.0, -.03);
  const rk = clamp((t - wd(23)) / .3); if (rk > 0) rulerProp(ctx, 560, lerp(200, 640, easeOut(rk)), 470, Math.PI / 2 - .03);
  if (t > wd(27) - .1) calculator(ctx, 900, 720, .9, t, t > wd(29) ? '23,90' : '47,80');
  // cola sawn in two
  const split = clamp((t - wd(32)) / .4);
  colaBottle(ctx, 540, TT - 4, .75, split * 1.2);
  if (t > wd(30) - .1 && t < wd(32) + .3) saw(ctx, 540, TT - 120, .7, t);
  // garlic sauce flies into Tim's phone -> pink payment request
  const fk = clamp((t - tPhone - .2) / .7);
  const phx = 220, phy = 700;
  if (t > tPhone) payPhone(ctx, phx, phy, 1.25, clamp((t - tPing) / .25), '€ 1,80', -.08);
  if (fk < 1) sauceCup(ctx, lerp(650, phx, easeIn(fk)), lerp(TT - 30, phy - 40, fk) - Math.sin(fk * Math.PI) * 260, .9 * (1 - fk * .6), fk * 8);
  ctx.restore(); grade3(ctx, 'warm', t);
} });

// ===== 3. Split screen: here (calculator) / elsewhere (one man pays for everyone) =====
function hereHalf(ctx, t) {
  pizzeria(ctx, t, { table: false });
  drawGuy(ctx, Object.assign({}, atTable(330, { y: 1160, s: 600, face: { eyes: 'half', mouth: 'flat', look: [.8, 0], turn: .3 } })));
  drawGuy(ctx, Object.assign({ x: 750, y: 1160, s: 600, shadow: false, arms: { L: [-.125, -.375], R: [.15, -.55, 1] }, face: { eyes: 'half', mouth: 'flat', look: [-.6, .3] } }, SANNE));
  table(ctx, 540, 860, t, { candle: true });
  calculator(ctx, 900, 700, .6, t, '23,90');
}
function elsewhereHalf(ctx, t) {
  chicRoom(ctx, t);
  const tSlam = wd(44) - .1, tPhone = wd(50), tBack = wd(55);
  // guests
  const phoneUp = t > tPhone && t < tBack;
  drawGuy(ctx, { x: 190, y: 1880, s: 460, shadow: false, cols: { jacket: '#2a2530', hair: '#2a2228', hairDk: '#000000' }, noZip: true, face: { eyes: 'happy', mouth: 'smile', turn: .4 } });
  drawGuy(ctx, Object.assign({ x: 890, y: 1880, s: 460, shadow: false, arms: phoneUp ? { L: [-.125, -.375], R: [.08, -.75, 1] } : { L: [-.125, -.375], R: [.125, -.375] }, prop: phoneUp ? (c, k, p) => { if (k === 'R') P.phone(c, p); } : null,
    face: { eyes: 'normal', mouth: phoneUp ? 'o' : 'smile', turn: -.4 } }, { longHair: true, noZip: true, cols: { hair: '#e8c06a', hairDk: '#b8903a', jacket: '#7a2a6a', jacketDk: '#5a1f4f' } }));
  // the payer slams his card down in slow motion
  const sk = clamp((t - tSlam) / .9); const slam = easeIn(sk);
  const wave = t > tPhone + .1;
  drawGuy(ctx, { x: 540, y: 1890, s: 520, shadow: false, noZip: true, cols: { jacket: '#1a1a1a', jacketDk: '#000', hair: '#2a2228', hairDk: '#000000' },
    arms: { L: wave ? [-.3 + Math.sin(t * 14) * .04, -.78, 1] : [-.125, -.375], R: [lerp(.2, .26, slam), lerp(-.95, -.48, slam), 1] }, face: { eyes: 'half', mouth: 'smile', turn: wave ? .4 : 0 } });
  goldTable(ctx, 540, 1660);
  const cx = lerp(660, 690, slam), cy = lerp(1330, 1655, slam);
  bankCard(ctx, cx, cy, .9, lerp(-.6, -.1, slam));
  if (sk >= 1) for (let i = 0; i < 8; i++) sparkle(ctx, 680 + Math.cos(i * .8 + t) * (80 + (t - tSlam) * 80), 1620 + Math.sin(i * .8 + t) * 60 - (t - tSlam) * 60, 22, clamp(1.6 - (t - tSlam - .9)));
}
SHOTS.push({ start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 960); ctx.clip(); ctx.translate(0, -120); hereHalf(ctx, t); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 960, W, 960); ctx.clip(); elsewhereHalf(ctx, t); ctx.restore();
  grade3(ctx, 'warm', t);
  line(ctx, 0, 960, W, 960, 14, '#fff');
  label(ctx, 'hier', 110, 90, 48, 1, '#fff', '#c8402f');
  label(ctx, 'ergens anders', 230, 1050, 48, clamp((t - wd(40)) / .25), '#fff', '#7a2a6a');
} });

// ===== 4. "Wacht. Waarom heet dit eigenlijk naar ons?" =====
SHOTS.push({ start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[5] - B[4], 540, 900, 3, 5);
  pizzeria(ctx, t, { table: false });
  const atCam = t > wd(57) - .1;
  drawGuy(ctx, { x: 540, y: 2080, s: 1150, headTilt: atCam ? .08 : -.05, face: atCam ? { eyes: 'normal', mouth: 'flat', look: [0, 0], browOne: -1 } : { eyes: 'wide', mouth: 'o', look: [.3, 1], browUp: 1 } });
  questionMark(ctx, 830, 380, 1, clamp((t - wd(57)) / .3), t);
  ctx.restore(); grade3(ctx, 'warm', t);
} });

// ===== 5. 17th century: three wars between England and the Netherlands (sepia) =====
SHOTS.push({ start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.08, B[6] - B[5], 540, 950, 4, 6);
  sky(ctx, ['#9fc4e0', '#e8f0f4']);
  sea(ctx, 1150, t, '#4a8ac0', '#2a5a88');
  const f1 = ((t - B[5]) % 1.3) / 1.3, f2 = ((t - B[5] + .65) % 1.3) / 1.3;
  ship(ctx, 260, 1220, .85, t, ['#ffffff', '#c8202f', '#ffffff'], f1, 1);
  ship(ctx, 830, 1260, .85, t + 2, ['#c8202f', '#ffffff', '#2f63c9'], f2, -1);
  for (let i = 0; i < 3; i++) { const ph = ((t * 1.1 + i / 3) % 1); circle(ctx, lerp(380, 700, ph), 1150 - Math.sin(ph * Math.PI) * 220, 14); ctx.fillStyle = INK; ctx.fill(); }
  label(ctx, '1652', 540, 330, 110, clamp((t - wd(64)) / .3), '#fff', '#7a4a2a');
  label(ctx, '3 oorlogen', 540, 500, 64, clamp((t - wd(72)) / .25), '#fff', '#c8202f');
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 6. An English soldier stamps "DUTCH" on everything he doesn't like =====
SHOTS.push({ start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[7] - B[6], 540, 950, 3, 7);
  ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1300, W + 400, 800); line(ctx, -200, 1300, W + 200, 1300, 6);
  const items = [[200, wd(78) - .1], [540, wd(80) + .05], [880, wd(84) - .05]];
  brokenChair(ctx, 200, 1280, 1.1); rottenFish(ctx, 540, 1230, .9, t); receipt(ctx, 880, 1140, .5, .05);
  const [t0, t1, t2] = items.map(i => i[1]);
  const sx = kf(t, [[t0 - .4, 200], [t1 - .32, 200], [t1 - .12, 540], [t2 - .32, 540], [t2 - .12, 880]]);
  const press = Math.max(0, ...items.map(([, ts]) => 1 - Math.abs(t - ts) / .13));
  items.forEach(([x, ts], i) => { if (t > ts + .02) stampMark(ctx, x, i === 2 ? 1140 : 1200, i === 2 ? .7 : .9, clamp((t - ts) / .15)); });
  drawGuy(ctx, Object.assign({ x: sx - 110, y: 1300, s: 520, arms: { L: [-.125, -.375], R: [.22, -.6 + press * .1, 1] }, face: { eyes: 'half', mouth: 'flat', look: [1, .6], turn: .4, browAng: .25 } }, SOLDIER));
  bigStamp(ctx, sx, sx > 700 ? 1100 : 1160, .9, clamp(press));
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 7. "Dutch courage": a sip, and he turns into a superhero. Then: going Dutch = an insult =====
SHOTS.push({ start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
  const tInsult = wd(94) - .1;
  ctx.save(); cam(ctx, lt, 1.0, 1.06, B[8] - B[7], 540, 950, 3, 8);
  ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#a8784a'; ctx.fillRect(-200, 1500, W + 400, 800); line(ctx, -200, 1500, W + 200, 1500, 6);
  if (t < tInsult) {
    const drink = t > wd(87) - .1 && t < wd(92) - .2, hero = t > wd(92) - .2;
    const s = hero ? lerp(560, 700, easeOut(clamp((t - wd(92) + .2) / .3))) : 560;
    if (hero) { capeFx(ctx, 540, 1500, s, t, '#2f63c9'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t; line(ctx, 540 + Math.cos(a) * 380, 1100 + Math.sin(a) * 380, 540 + Math.cos(a) * 470, 1100 + Math.sin(a) * 470, 10, '#ffd84a'); } }
    drawGuy(ctx, Object.assign({ x: 540, y: 1500, s, arms: hero ? GP.cheer : drink ? { L: [-.125, -.375], R: [.06, -.82, 1] } : { L: [-.125, -.375], R: [.2, -.5, 1] },
      prop: hero ? null : (c, k, p) => { if (k !== 'R') return; c.save(); c.translate(p[0], p[1]); c.rotate(drink ? -2.3 : -.2); rrect(c, -.025, -.13, .05, .13, .01); fillStroke(c, '#5a7a3a', .008); rrect(c, -.01, -.17, .02, .05, .005); fillStroke(c, '#8a6a4a', .006); c.restore(); },
      face: hero ? { eyes: 'normal', mouth: 'grin', browAng: .2, blush: true } : drink ? { eyes: 'closed', mouth: 'o' } : { eyes: 'normal', mouth: 'flat' } }, SOLDIER));
    if (hero) label(ctx, 'Dutch courage', 540, 330, 70, clamp((t - wd(92)) / .25), '#fff', '#c8202f');
  } else {
    receipt(ctx, 540, 860, 1.6, -.04, 0, clamp((t - tInsult) / .2), 'GOING DUTCH');
    label(ctx, '= belediging', 540, 1180, 64, clamp((t - wd(100)) / .25), '#fff', '#c8202f');
  }
  ctx.restore(); grade3(ctx, 'sepia', t);
} });

// ===== 8. Payoff (festive): the stamp becomes a medal; the Netherlands bursts into payment pings =====
SHOTS.push({ start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.04, B[9] - B[8], 540, 950, 3, 9);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1e5a'); g.addColorStop(.6, '#c8508a'); g.addColorStop(1, '#ff9a5a'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  stringLights(ctx, t);
  ctx.fillStyle = '#4a3050'; ctx.fillRect(-200, 1560, W + 400, 800); line(ctx, -200, 1560, W + 200, 1560, 6);
  // map of the Netherlands bursting into pings like fireworks
  const tb = wd(109) - .1, bk = clamp((t - tb) / 2.2);
  if (bk < .25) { ctx.save(); ctx.globalAlpha = 1 - bk * 4; nlPath(ctx, 540, 640, 620); fillStroke(ctx, '#ff9ac6', 10); ctx.restore(); }
  if (t > tb) { const R = rng(31); for (let i = 0; i < 70; i++) { const a = R() * TAU, sp = 250 + R() * 650, d = R() * .3; const k = clamp((t - tb - d) / 1.8); if (k <= 0) continue; const px = 540 + (R() - .5) * 300 + Math.cos(a) * sp * easeOut(k), py = 640 + (R() - .5) * 300 + Math.sin(a) * sp * easeOut(k) + 200 * k * k; ping(ctx, px, py, .5 + R() * .5, (R() - .5) * .6, 1 - clamp((k - .7) / .3)); } }
  if (t > tb) label(ctx, '170 miljoen', 540, 300, 76, clamp((t - wd(113)) / .25), '#fff', '#ff5fa2');
  // Tim and Sanne high-five, each with their own phone
  const hf = clamp((t - (wd(114) + .1)) / .25);
  const phoneProp = (side) => (c, k, p) => { if (k === side) P.phone(c, p); };
  drawGuy(ctx, { x: 330, y: 1560, s: 600, arms: { L: [-.13, -.55, -1], R: hf > 0 ? [lerp(.13, .38, hf), lerp(-.4, -.95, hf), 1] : [.125, -.375] }, prop: phoneProp('L'), face: { eyes: 'happy', mouth: 'open', blush: true } });
  drawGuy(ctx, Object.assign({ x: 750, y: 1560, s: 600, arms: { L: hf > 0 ? [lerp(-.13, -.38, hf), lerp(-.4, -.95, hf), 1] : [-.125, -.375], R: [.13, -.55, 1] }, prop: phoneProp('R'), face: { eyes: 'happy', mouth: 'open' } }, SANNE));
  if (hf >= 1 && t - wd(114) - .35 < .5) burst(ctx, 540, 1560 - .97 * 600, 60 + (t - wd(114)) * 80, 10, '#ffd84a', 2);
  // the DUTCH stamp on Tim's chest turns into a medal
  const mk = clamp((t - wd(107) + .1) / .3);
  if (mk < 1) stampMark(ctx, 330, 1560 - .55 * 600, .45, 1 - mk * .9);
  medal(ctx, 330, 1560 - .58 * 600, .8, mk);
  ctx.restore(); grade3(ctx, 'party', t);
} });

// ===== 9. Tim looks into the camera: "Wist jij dat dit typisch Nederlands is?" =====
SHOTS.push({ start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
  ctx.save(); cam(ctx, lt, 1.0, 1.05, B[10] - B[9], 540, 900, 2, 10);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1e5a'); g.addColorStop(.6, '#c8508a'); g.addColorStop(1, '#ff9a5a'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
  stringLights(ctx, t);
  for (let i = 0; i < 10; i++) { const R = rng(i + 70); ping(ctx, R() * W, 200 + R() * 600 + Math.sin(t * 2 + i) * 20, .5, (R() - .5) * .5, .6); }
  drawGuy(ctx, { x: 540, y: 2060, s: 1150, arms: { L: [-.125, -.375], R: [.2, -.62, 1] }, prop: (c, k, p) => { if (k === 'R') P.phone(c, p); }, face: { eyes: 'normal', mouth: 'smile', look: [0, 0], browOne: 1 } });
  medal(ctx, 540 - .03 * 1150, 2060 - .58 * 1150, 1.4, 1);
  ctx.restore(); grade3(ctx, 'party', t);
} });
