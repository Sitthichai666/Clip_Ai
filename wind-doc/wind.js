// Wind-energy explainer animations. Conventions as toon.js / solar.js: TOON[name](ctx, u, stage, su); window.DUR = scene length.
(function () {
  const { W, H, PI, C, cl, ease, app, rr, label, arrow, sky, sun, moon, stars, cloud, waves, bulb, soil } = window.TK;
  const { D, at, txt, card, dayBg, blueBg, nightBg, spaceBg, ground, hills, house, poly, along, wire, bolt, wave, gear, cross, year, globe, battery, pylon, GRN, ORG, NCOL, PCOL } = window.SK;
  const T = window.TOON;
  const WH = '#f2f5f8', WH2 = '#c9d2dc', AIR = 'rgba(235,248,255,.75)';
  // three-blade horizontal-axis turbine, front view. (x, y) = ground point, h = hub height, L = blade length
  function turbine(c, x, y, h, L, ang, a = 1, opt = {}) {
    if (a <= 0) return; c.save(); c.globalAlpha *= a;
    const hy = y - h, tw = Math.max(4, L * .09);
    c.fillStyle = opt.tower || WH2; c.beginPath(); c.moveTo(x - tw, y); c.lineTo(x - tw * .45, hy); c.lineTo(x + tw * .45, hy); c.lineTo(x + tw, y); c.closePath(); c.fill();
    c.fillStyle = WH; rr(c, x - L * .16, hy - L * .09, L * .32, L * .18, L * .05); c.fill();
    c.translate(x, hy); c.rotate(ang);
    for (let k = 0; k < 3; k++) { c.rotate(PI * 2 / 3); c.fillStyle = opt.blade || WH; c.beginPath(); c.moveTo(-L * .045, 0); c.quadraticCurveTo(-L * .09, -L * .45, -L * .012, -L); c.lineTo(L * .02, -L); c.quadraticCurveTo(L * .05, -L * .4, L * .045, 0); c.closePath(); c.fill();
      if (opt.tip) { c.fillStyle = '#e2463d'; c.fillRect(-L * .015, -L, L * .035, L * .08); } }
    c.fillStyle = '#dfe5ea'; c.beginPath(); c.arc(0, 0, L * .07, 0, PI * 2); c.fill(); c.restore();
  }
  // moving air streaks between y0..y1 from x0 to x1
  function air(c, x0, x1, y0, y1, n, u, sp = 1, a = 1, dir = 1, col = AIR) {
    if (a <= 0) return; c.save(); c.strokeStyle = col; c.lineCap = 'round';
    for (let i = 0; i < n; i++) { const p = (u * .35 * sp + i * .618) % 1, y = y0 + (y1 - y0) * ((i * .37) % 1), len = 90 + (i % 3) * 50;
      const x = dir > 0 ? x0 + (x1 - x0 + len) * p - len : x1 - (x1 - x0 + len) * p + len;
      c.globalAlpha = a * Math.min(1, p * 5, (1 - p) * 5); c.lineWidth = 5 + (i % 2) * 2; c.beginPath();
      for (let k = 0; k <= 10; k++) { const xx = x + dir * len * k / 10; c.lineTo(xx, y + Math.sin(xx * .02 + u * 2 + i) * 8); } c.stroke(); }
    c.restore();
  }
  function curl(c, x, y, r, u, a, col = AIR) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); for (let k = 0; k < 30; k++) { const t = k / 30 * PI * 2.5 + u; c.lineTo(x + Math.cos(t) * r * k / 30, y + Math.sin(t) * r * k / 30); } c.stroke(); c.restore(); }
  function sea(c, y, x0, x1, u) { waves(c, y, x0, x1, u, '#2a78bf', 8); waves(c, y + 20, x0, x1, u * 1.2 + 1, '#2f8fd8', 6); }
  function thermo(c, x, y, f, col, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(255,255,255,.9)'; rr(c, x - 22, y - 150, 44, 170, 22); c.fill(); c.beginPath(); c.arc(x, y + 30, 38, 0, PI * 2); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y + 30, 28, 0, PI * 2); c.fill(); c.fillRect(x - 10, y + 10 - 140 * f, 20, 140 * f + 20); c.restore(); }
  const BG = c => sky(c, '#3a86cc', '#b8e2f8');

  // ───────────────────────── intro: 0 ridge of turbines, 1 invisible wind, 2 title
  T.wIntro = function (c, u, stage, su) {
    if (stage === 0) {
      sky(c, '#f4a96a', '#ffd9a8'); c.save(); c.globalAlpha = .55; sky(c, '#2a6fb8', 'rgba(0,0,0,0)'); c.restore(); sun(c, 820, 700, 80, u, 1);
      hills(c, 900, '#5a7f55', 180, .005, .6);
      [[180, 760, 260, 150], [430, 700, 300, 170], [700, 740, 280, 160], [940, 790, 240, 140]].forEach(([x, y, h, L], i) => turbine(c, x, y, h, L, u * .9 + i * 1.3));
      hills(c, 1100, '#3f6a3f', 60, .008, 2); ground(c, 1180, '#3f6a3f', '#2a4a2a');
      const la = app(su, at(.6)); if (la > 0) for (let i = 0; i < 6; i++) house(c, 120 + i * 170, 1200, .45, la, 0);
      label(c, 'ไฟฟ้าส่งถึงบ้านหลายร้อยหลัง', 540, 200, la, { size: 46 });
    } else if (stage === 1) {
      BG(c); ground(c, 1100); hills(c, 1110, '#4f8a4a', 40, .006, 1);
      air(c, 0, W, 300, 1050, 16, u, 1.4, app(su, at(.25)));
      // tree bending + kite
      const b = Math.sin(u * 2) * .08 + .15; c.save(); c.translate(260, 1110); c.rotate(b); c.fillStyle = '#5a3d25'; c.fillRect(-10, -220, 20, 220); c.fillStyle = '#2f7d3c'; c.beginPath(); c.arc(10, -260, 90, 0, PI * 2); c.arc(70, -220, 60, 0, PI * 2); c.fill(); c.restore();
      c.save(); c.translate(780 + Math.sin(u) * 30, 420 + Math.cos(u * 1.3) * 25); c.rotate(.3 + Math.sin(u * 1.5) * .15); c.fillStyle = '#e2463d'; c.beginPath(); c.moveTo(0, -80); c.lineTo(60, 0); c.lineTo(0, 100); c.lineTo(-60, 0); c.closePath(); c.fill(); c.restore();
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(780 + Math.sin(u) * 30, 520 + Math.cos(u * 1.3) * 25); c.quadraticCurveTo(700, 850, 620, 1100); c.stroke();
      label(c, 'มองไม่เห็น แต่สัมผัสได้', 540, 200, app(su, .4), { size: 48 });
      if (card(c, 540, 700, 360, 170, app(su, at(.7)), GRN)) { txt(c, 'ลม', 0, 6, 100, '#fff', 'KB'); c.restore(); }
    } else {
      blueBg(c); air(c, 0, W, 300, 1150, 14, u, 1, .6);
      turbine(c, 540, 1240, 640, 300, u * 1.2, app(su, .1, .8));
      const a = app(su, .5, .8); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; txt(c, 'พลังงานลม', 540, 260 + (1 - a) * 40, 130, '#fff', 'KB'); c.restore();
      label(c, 'Wind Energy', 540, 380, app(su, 1.6), { size: 40 });
    }
  };

  // ───────────────────────── where wind comes from: 0 uneven heating, 1 hot air rises, 2 sea breeze, 3 land breeze
  T.wOrigin = function (c, u, stage, su) {
    const night = stage === 3;
    if (night) nightBg(c); else BG(c);
    if (night) moon(c, 820, 230, 60, 1); else sun(c, 540, 220, 80, u, 1);
    const coast = 520; sea(c, 1000, 0, coast, u);
    c.fillStyle = night ? '#3a4a3a' : '#c9a46a'; c.beginPath(); c.moveTo(coast - 40, 1010); c.lineTo(W, 980); c.lineTo(W, H); c.lineTo(coast - 40, H); c.fill();
    c.fillStyle = night ? '#24382a' : '#6aa05a'; c.fillRect(coast + 80, 960, W - coast - 80, 40);
    soil(c);
    if (stage === 0) {
      thermo(c, 260, 820, .35, '#4f8cff', app(su, at(.3))); thermo(c, 800, 820, .85, '#ff5a4a', app(su, at(.3)));
      label(c, 'ทะเล: ร้อนช้า', 260, 1120, app(su, at(.45)), { size: 40, edge: '#7cc6ff' }); label(c, 'แผ่นดิน: ร้อนเร็ว', 800, 1120, app(su, at(.45)), { size: 40, edge: '#ff7a5a' });
      for (let i = 0; i < 5; i++) { const p = (u * .4 + i / 5) % 1; c.save(); c.globalAlpha = Math.sin(p * PI) * .8; c.strokeStyle = '#ffb08a'; c.lineWidth = 5; c.beginPath(); for (let k = 0; k < 8; k++) c.lineTo(640 + i * 80 + Math.sin(k + u * 3) * 8, 960 - p * 200 - k * 10); c.stroke(); c.restore(); }
      label(c, 'แดดทำให้ร้อนไม่เท่ากัน', 540, 380, app(su, at(.15)), { size: 46 });
    } else {
      // convection loop: up over land (day) / over sea (night)
      const upX = night ? 260 : 800, dnX = night ? 800 : 260, dir = night ? 1 : -1, a = stage === 1 ? app(su, .3) : 1;
      c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(255,140,100,.85)'; c.lineWidth = 12; c.lineCap = 'round';
      for (let k = 0; k < 3; k++) { const p = (u * .35 + k / 3) % 1; c.beginPath(); c.moveTo(upX + 40 * Math.sin(k), 900 - 380 * p); c.lineTo(upX + 40 * Math.sin(k), 900 - 380 * p - 50); c.stroke(); }
      c.strokeStyle = 'rgba(140,190,255,.85)'; for (let k = 0; k < 3; k++) { const p = (u * .35 + k / 3) % 1; c.beginPath(); c.moveTo(dnX, 520 + 380 * p); c.lineTo(dnX, 520 + 380 * p + 50); c.stroke(); } c.restore();
      arrow(c, upX, 960, upX, 560, '#ff8a64', 10, a * (stage === 1 ? app(su, at(.1)) : 1));
      arrow(c, upX + dir * -40, 500, dnX - dir * -40, 500, '#ffb08a', 8, a * .6);
      arrow(c, dnX, 560, dnX, 900, '#8cc0ff', 10, a * (stage === 1 ? app(su, at(.5)) : 1));
      if (stage >= 2) air(c, 80, 980, 880, 940, 6, u, 1.6, 1, -dir);
      if (stage === 1) { label(c, 'อากาศร้อน ลอยขึ้น', upX, 470, app(su, at(.15)), { size: 40, edge: '#ff8a64' }); label(c, 'อากาศเย็น เข้าแทนที่', dnX, 470, app(su, at(.5)), { size: 40, edge: '#8cc0ff' }); }
      if (stage === 2) { label(c, 'ลมทะเล (กลางวัน)', 540, 380, app(su, at(.3)), { size: 50 }); arrow(c, 300, 1060, 720, 1060, '#fff', 14, app(su, at(.35))); }
      if (stage === 3) { label(c, 'ลมบก (กลางคืน)', 540, 380, app(su, .4), { size: 50, edge: '#7cc6ff' }); arrow(c, 720, 1060, 300, 1060, '#fff', 14, app(su, .6));
        if (card(c, 540, 200, 620, 140, app(su, at(.65)), C.yellow)) { txt(c, 'พลังงานลม มาจากดวงอาทิตย์', 0, 4, 42, C.yellow); c.restore(); } }
    }
  };

  // ───────────────────────── history: 0 sailboat, 1 Persian/Dutch windmills, 2 1888 Brush, 3 modern scale
  T.wHist = function (c, u, stage, su) {
    if (stage < 3) { sky(c, '#2a1d12', '#5a4128'); c.save(); c.globalAlpha = .12; c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect((i * 263) % W, (i * 517) % H, 3, 3); c.restore(); }
    if (stage === 0) {
      year(c, 'หลายพันปีก่อน', 540, 200, app(su, .2), 100);
      waves(c, 900, 0, W, u, '#3a6a8a', 10); waves(c, 930, 0, W, u * 1.3, '#2f5a78', 8);
      const x = 300 + ((su * 40) % 600), y = 880 + Math.sin(u * 2) * 8; c.save(); c.translate(x, y); c.rotate(Math.sin(u * 1.7) * .04);
      c.fillStyle = '#6b4a2e'; c.beginPath(); c.moveTo(-170, 0); c.lineTo(170, 0); c.lineTo(120, 60); c.lineTo(-120, 60); c.closePath(); c.fill(); c.fillStyle = '#4a3420'; c.fillRect(-6, -330, 12, 330);
      const bul = 40 + 15 * Math.sin(u * 2); c.fillStyle = '#efe2c4'; c.beginPath(); c.moveTo(-130, -300); c.quadraticCurveTo(-130 + bul * 2, -170, -130, -40); c.lineTo(130, -40); c.quadraticCurveTo(130 + bul * 2, -170, 130, -300); c.closePath(); c.fill(); c.restore();
      air(c, 0, W, 450, 800, 8, u, 1.2, .7, 1, 'rgba(255,240,220,.6)');
      label(c, 'เรือใบ', 540, 1120, app(su, at(.3)), { size: 50 });
    } else if (stage === 1) {
      ground(c, 1050, '#6a7f4a', '#4a5a30');
      // Dutch windmill
      c.save(); c.translate(560, 1050); c.fillStyle = '#8a6a4a'; c.beginPath(); c.moveTo(-130, 0); c.lineTo(-80, -420); c.lineTo(80, -420); c.lineTo(130, 0); c.closePath(); c.fill(); c.fillStyle = '#5a3a20'; c.beginPath(); c.moveTo(-100, -410); c.lineTo(0, -520); c.lineTo(100, -410); c.closePath(); c.fill(); c.fillStyle = '#3a2a1a'; c.fillRect(-30, -90, 60, 90);
      c.translate(0, -440); c.rotate(u * .8); for (let k = 0; k < 4; k++) { c.rotate(PI / 2); c.fillStyle = '#4a3420'; c.fillRect(-8, 0, 16, 340); c.strokeStyle = '#e8dcc0'; c.lineWidth = 3; c.fillStyle = 'rgba(232,220,192,.85)'; c.fillRect(8, 60, 70, 270); for (let j = 0; j < 6; j++) { c.beginPath(); c.moveTo(8, 70 + j * 45); c.lineTo(78, 70 + j * 45); c.stroke(); } } c.fillStyle = '#2a1a0a'; c.beginPath(); c.arc(0, 0, 22, 0, PI * 2); c.fill(); c.restore();
      label(c, 'เปอร์เซีย: โม่แป้ง สูบน้ำ', 540, 200, app(su, at(.1)), { size: 46 });
      label(c, 'เนเธอร์แลนด์', 820, 1130, app(su, at(.6)), { size: 46 });
      // millstone
      c.save(); c.globalAlpha = app(su, at(.3)); c.translate(200, 1000); c.fillStyle = '#9a9a8a'; c.beginPath(); c.ellipse(0, 0, 90, 30, 0, 0, PI * 2); c.fill(); c.fillStyle = '#b8b8a8'; c.beginPath(); c.ellipse(0, -30, 90, 30, 0, 0, PI * 2); c.fill(); c.fillStyle = '#f0e8d0'; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(Math.cos(u * 2 + k) * 60, -30 + Math.sin(u * 2 + k) * 18, 6, 0, PI * 2); c.fill(); } c.restore();
    } else if (stage === 2) {
      year(c, 'ค.ศ. 1888', 540, 200, app(su, .2));
      ground(c, 1080, '#6a7f4a', '#4a5a30');
      // Brush's multi-blade rotor
      c.save(); c.translate(420, 1080); c.strokeStyle = '#6b4a2e'; c.lineWidth = 12; c.beginPath(); c.moveTo(-90, 0); c.lineTo(0, -520); c.lineTo(90, 0); c.moveTo(-60, -170); c.lineTo(60, -170); c.moveTo(-35, -340); c.lineTo(35, -340); c.stroke();
      c.translate(0, -540); c.rotate(u * .6); for (let k = 0; k < 24; k++) { c.rotate(PI / 12); c.fillStyle = 'rgba(232,220,192,.9)'; c.beginPath(); c.moveTo(0, 30); c.lineTo(-14, 250); c.lineTo(14, 250); c.closePath(); c.fill(); } c.fillStyle = '#4a3420'; c.beginPath(); c.arc(0, 0, 36, 0, PI * 2); c.fill(); c.restore();
      const on = app(su, at(.55)); wire(c, [[470, 1060], [760, 1060], [760, 980]], u, 3, .4, C.yellow, on, '#8d98a4', 'dot');
      house(c, 820, 1060, 1.3, on, 0, -1, '#6a3a2a');
      label(c, 'ชาร์ลส์ บรัช', 420, 380, app(su, .8), { size: 46 }); label(c, 'กังหันลมผลิตไฟฟ้า', 820, 760, on, { size: 42, edge: GRN });
    } else {
      BG(c); ground(c, 1160);
      // building 30 floors vs turbine vs airliner wing
      c.fillStyle = '#7d8fa8'; c.fillRect(140, 560, 160, 600); c.fillStyle = '#ffd86b'; for (let r = 0; r < 20; r++) for (let k = 0; k < 3; k++) c.fillRect(160 + k * 48, 580 + r * 29, 26, 16);
      txt(c, '≈ 30 ชั้น', 220, 520, 36, '#0f1b2d');
      turbine(c, 640, 1160, 680, 330, u * .8, app(su, .3));
      const wa = app(su, at(.5)); if (wa > 0) { c.save(); c.globalAlpha = wa; c.translate(640, 1080); c.fillStyle = '#e8eef4'; c.beginPath(); c.moveTo(-330, -10); c.lineTo(0, -30); c.lineTo(30, 10); c.lineTo(-330, 10); c.closePath(); c.fill(); c.restore(); }
      label(c, 'ใบพัดยาวกว่าปีกเครื่องบิน', 640, 1210, wa, { size: 42 });
    }
  };

  T.wQuestion = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); air(c, 0, W, 250, 700, 10, u, 1.2, .5);
    turbine(c, 300, 760, 420, 200, u, 1); bolt(c, 760, 560, 1.4); txt(c, '?', 600, 560, 160, C.yellow, 'KB');
    if (card(c, 540, 900, 920, 230, app(su, 1), C.yellow)) { txt(c, 'ลมที่มองไม่เห็น', 0, -40, 52); txt(c, 'กลายเป็นไฟฟ้าได้อย่างไร?', 0, 40, 56, C.yellow); c.restore(); }
    if (card(c, 540, 1140, 620, 150, app(su, at(.72)), GRN, 'rgba(30,70,40,.95)')) { txt(c, 'พลังงานจลน์', 0, 4, 60, '#fff'); c.restore(); }
  };

  // ───────────────────────── physics: 0 kinetic energy, 1 v³, 2 swept area
  T.wPhys = function (c, u, stage, su) {
    blueBg(c);
    if (stage === 0) {
      air(c, 0, W, 350, 750, 14, u, 1.4, 1);
      for (let i = 0; i < 12; i++) { const p = (u * .3 + i / 12) % 1; c.fillStyle = 'rgba(200,230,255,.8)'; c.beginPath(); c.arc(p * W, 400 + (i * 61) % 320, 12, 0, PI * 2); c.fill(); }
      label(c, 'อากาศมีมวล + ความเร็ว', 540, 220, app(su, .3), { size: 48 });
      if (card(c, 540, 870, 640, 150, app(su, at(.35)), C.yellow)) { txt(c, '= พลังงานจลน์', 0, 4, 64, C.yellow, 'KB'); c.restore(); }
      // car & ball
      const ca = app(su, at(.6)); if (ca > 0) { c.save(); c.globalAlpha = ca; const x = 200 + ((su * 120) % 300); c.fillStyle = '#e2463d'; rr(c, x - 90, 1060, 180, 60, 18); c.fill(); rr(c, x - 50, 1020, 100, 50, 14); c.fill(); c.fillStyle = '#222'; c.beginPath(); c.arc(x - 50, 1125, 22, 0, PI * 2); c.arc(x + 50, 1125, 22, 0, PI * 2); c.fill();
        const bx = 760 + ((su * 150) % 200), by = 1080 - Math.abs(Math.sin(su * 3)) * 120; c.fillStyle = '#f2f2f2'; c.beginPath(); c.arc(bx, by, 40, 0, PI * 2); c.fill(); c.strokeStyle = '#333'; c.lineWidth = 4; c.stroke(); c.restore(); }
    } else if (stage === 1) {
      const rows = [[1, 1, 'ลม 1 เท่า'], [2, 8, 'ลม 2 เท่า']];
      rows.forEach(([v, e, s], i) => { const y = 430 + i * 430, a = app(su, .4 + i * at(.25));
        if (a <= 0) return; air(c, 60, 480, y - 90, y + 90, 4 * v, u, v, a);
        label(c, s, 270, y - 150, a, { size: 42, edge: i ? ORG : '#7cc6ff' });
        txt(c, '→', 540, y, 80, '#fff', 'KB');
        for (let k = 0; k < e; k++) { const bx = 650 + (k % 4) * 95, by = y - 60 + Math.floor(k / 4) * 120; c.save(); c.globalAlpha = a * app(su, .6 + i * at(.25) + k * .12, .2); bolt(c, bx, by, .7); c.restore(); }
        txt(c, 'พลังงาน ×' + e, 790, y + 150, 48, i ? C.yellow : '#fff', 'KB'); });
      if (card(c, 540, 1180, 620, 120, app(su, at(.7)), C.yellow)) { txt(c, 'ความเร็วลมสำคัญที่สุด', 0, 4, 44, C.yellow); c.restore(); }
    } else {
      air(c, 0, W, 300, 1100, 14, u, 1, .6);
      const s1 = 140, s2 = 280 * (.5 + .5 * app(su, at(.2), 2));
      c.save(); c.fillStyle = 'rgba(255,216,58,.15)'; c.beginPath(); c.arc(280, 700, s1, 0, PI * 2); c.fill(); c.beginPath(); c.arc(720, 700, s2, 0, PI * 2); c.fill(); c.restore();
      turbine(c, 280, 1150, 450, s1, u * 1.4); turbine(c, 720, 1150, 450, s2, u * 1.0);
      label(c, 'ใบพัดสั้น', 280, 400, 1, { size: 40, edge: '#7cc6ff' }); label(c, 'ใบพัดยาว = รับลมมากขึ้น', 720, 330, app(su, at(.35)), { size: 40 });
      label(c, 'พื้นที่กวาดของใบพัด', 540, 180, app(su, .3), { size: 48 });
    }
  };

  // ───────────────────────── inside the turbine: 0 parts, 1 airfoil, 2 rotor, 3 gearbox, 4 generator, 5 yaw, 6 pitch, 7 tower & transformer
  function nacelle(c, u, hi, sp) { // cutaway side view centered ~ (560, 620)
    c.save(); c.translate(560, 620);
    rr(c, -330, -150, 660, 300, 60); c.fillStyle = 'rgba(240,244,248,.18)'; c.fill(); c.lineWidth = 6; c.strokeStyle = WH; c.stroke();
    // hub & blade roots (left)
    c.fillStyle = WH; c.beginPath(); c.ellipse(-380, 0, 70, 110, 0, 0, PI * 2); c.fill();
    c.save(); c.translate(-400, 0); c.scale(.35, 1); c.rotate(u * sp); for (let k = 0; k < 3; k++) { c.rotate(PI * 2 / 3); c.fillStyle = '#e6ebf0'; c.fillRect(-30, 60, 60, 460); } c.restore();
    // low-speed shaft
    c.fillStyle = hi === 'shaft' ? C.yellow : '#9aa4ad'; c.fillRect(-320, -18, 200, 36);
    // gearbox
    c.fillStyle = hi === 'gear' ? 'rgba(255,159,46,.35)' : 'rgba(255,255,255,.08)'; rr(c, -130, -100, 190, 200, 20); c.fill(); gear(c, -60, -20, 50, u * sp * 1.2, hi === 'gear' ? ORG : '#8a949e'); gear(c, 10, 45, 26, -u * sp * 4, hi === 'gear' ? ORG : '#8a949e');
    // high-speed shaft
    c.fillStyle = hi === 'gear' || hi === 'gen' ? C.yellow : '#9aa4ad'; c.fillRect(60, -12, 70, 24);
    // generator
    c.fillStyle = hi === 'gen' ? 'rgba(255,216,58,.25)' : 'rgba(255,255,255,.08)'; rr(c, 130, -95, 170, 190, 20); c.fill(); c.strokeStyle = '#d9823b'; c.lineWidth = 8; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(215, 0, 70, k, k + .6); c.stroke(); }
    c.save(); c.translate(215, 0); c.rotate(u * sp * 30); c.fillStyle = '#e2463d'; c.fillRect(-45, -14, 45, 28); c.fillStyle = '#3a6fe0'; c.fillRect(0, -14, 45, 28); c.restore();
    // anemometer on top
    c.strokeStyle = WH; c.lineWidth = 5; c.beginPath(); c.moveTo(250, -150); c.lineTo(250, -220); c.stroke(); c.save(); c.translate(250, -230); c.rotate(u * 6); for (let k = 0; k < 3; k++) { c.rotate(PI * 2 / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(40, 0); c.stroke(); c.fillStyle = WH; c.beginPath(); c.arc(40, 0, 10, 0, PI); c.fill(); } c.restore();
    c.restore();
  }
  T.wParts = function (c, u, stage, su) {
    if (stage === 0 || stage === 2 || stage === 6 || stage === 7) {
      BG(c); ground(c, 1180, '#4f9a4a', '#2f6a34'); air(c, 0, 400, 250, 900, 8, u, 1.2, .6);
      const pitch = stage === 6 ? app(su, at(.15), 1.2) * (su < at(.6) ? 1 : 1 - app(su, at(.6), .8)) : 0;
      const sp = stage === 6 ? 1.1 * (1 - .9 * pitch) : stage === 2 ? .55 : .9;
      turbine(c, 540, 1180, 720, 330, u * sp, 1, { tip: stage === 2 });
      if (stage === 0) { label(c, 'ใบพัด', 260, 250, app(su, at(.25)), { size: 46 }); label(c, 'ห้องเครื่อง', 800, 400, app(su, at(.45)), { size: 46 }); label(c, 'เสา', 680, 900, app(su, at(.7)), { size: 46 }); arrow(c, 760, 420, 610, 455, C.yellow, 8, app(su, at(.45))); }
      if (stage === 2) { label(c, 'ดุมใบพัด', 760, 380, app(su, at(.15)), { size: 44 }); if (card(c, 540, 1060, 600, 150, app(su, at(.4)), C.yellow)) { txt(c, '≈ 10–20 รอบ/นาที', 0, 4, 54, C.yellow, 'KB'); c.restore(); } label(c, 'แรงบิดมหาศาล', 540, 200, app(su, at(.7)), { size: 48 }); }
      if (stage === 6) { label(c, 'ลมแรงเกิน: บิดใบพัดหลบลม', 540, 200, app(su, at(.1)), { size: 44, edge: '#ff7a7a' }); label(c, 'ลมอ่อนเกิน: ยังไม่หมุน', 540, 1080, app(su, at(.62)), { size: 44, edge: '#7cc6ff' }); air(c, 0, 500, 300, 900, 10, u, 2.5, pitch); }
      if (stage === 7) { const a = app(su, .3); c.save(); c.globalAlpha = a; c.strokeStyle = C.yellow; c.lineWidth = 6; c.setLineDash([14, 10]); c.lineDashOffset = -u * 60; c.beginPath(); c.moveTo(540, 470); c.lineTo(540, 1160); c.lineTo(760, 1160); c.stroke(); c.restore();
        c.save(); c.globalAlpha = app(su, at(.35)); c.fillStyle = '#7d8fa8'; rr(c, 760, 1080, 140, 100, 12); c.fill(); bolt(c, 830, 1130, .5); c.restore(); pylon(c, 1000, 1180, .9);
        label(c, 'สายไฟในเสา', 330, 800, app(su, .4), { size: 42 }); label(c, 'หม้อแปลง', 830, 1000, app(su, at(.35)), { size: 42 }); label(c, 'ส่งเข้าระบบสายส่ง', 540, 200, app(su, at(.65)), { size: 46, edge: GRN }); }
    } else if (stage === 1) {
      blueBg(c);
      c.save(); c.translate(560, 640); c.rotate(-.12); c.fillStyle = WH; c.beginPath(); c.moveTo(-340, 0); c.bezierCurveTo(-300, -110, 120, -120, 340, 0); c.bezierCurveTo(120, 20, -300, 60, -340, 0); c.closePath(); c.fill(); c.restore();
      for (let i = 0; i < 9; i++) { const y = 380 + i * 60, p = (u * .5 + i * .13) % 1, bend = y < 620 ? -50 * Math.exp(-((y - 560) ** 2) / 6000) : 30 * Math.exp(-((y - 700) ** 2) / 6000);
        c.save(); c.strokeStyle = AIR; c.lineWidth = 5; c.beginPath(); for (let k = 0; k <= 40; k++) { const x = 60 + k * 24; c.lineTo(x, y + bend * Math.sin(cl((x - 200) / 720) * PI)); } c.stroke();
        const x = 60 + p * 960; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y + bend * Math.sin(cl((x - 200) / 720) * PI), 8, 0, PI * 2); c.fill(); c.restore(); }
      arrow(c, 560, 600, 560, 330, C.yellow, 14, app(su, at(.45)));
      label(c, 'รูปร่างคล้ายปีกเครื่องบิน', 540, 1000, app(su, at(.2)), { size: 46 }); label(c, 'แรงยก', 700, 300, app(su, at(.5)), { size: 50 });
    } else {
      blueBg(c); air(c, 0, 200, 450, 800, 6, u, 1.2, .6);
      nacelle(c, u, stage === 3 ? 'gear' : stage === 4 ? 'gen' : 'none', .8);
      if (stage === 3) { label(c, 'ชุดเกียร์', 470, 920, app(su, .3), { size: 46, edge: ORG });
        if (card(c, 290, 1110, 420, 140, app(su, at(.35)), '#9aa4ad')) { txt(c, 'เข้า: ~15 รอบ/นาที', 0, 4, 38); c.restore(); }
        if (card(c, 790, 1110, 420, 140, app(su, at(.6)), C.yellow)) { txt(c, 'ออก: >1,000 รอบ/นาที', 0, 4, 38, C.yellow); c.restore(); }
        label(c, 'เพิ่มความเร็วรอบ', 540, 230, app(su, at(.2)), { size: 48 }); }
      if (stage === 4) { label(c, 'เครื่องกำเนิดไฟฟ้า', 775, 900, app(su, .3), { size: 44 }); label(c, 'แม่เหล็กหมุนผ่านขดลวด', 540, 230, app(su, at(.35)), { size: 46 });
        const ea = app(su, at(.6)); wire(c, [[870, 760], [870, 1080], [300, 1080]], u, 5, .4, C.yellow, ea, '#8d98a4', 'dot'); label(c, 'กระแสไฟฟ้า', 540, 1180, ea, { size: 46, edge: GRN }); }
      if (stage === 5) { const ang = Math.sin(u * .6) * .25;
        c.save(); c.globalAlpha = app(su, .3); c.translate(810, 1080); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 110, 0, PI * 2); c.stroke(); c.rotate(ang); arrow(c, 0, 80, 0, -80, '#ff5a4a', 10, 1); c.restore();
        label(c, 'เครื่องวัดลม', 810, 340, app(su, .3), { size: 44 }); label(c, 'หันหน้าเข้าหาลมเสมอ', 400, 1110, app(su, at(.5)), { size: 44, edge: GRN }); arrow(c, 810, 360, 810, 380, '#fff', 4, 0); }
    }
  };

  T.wChain = function (c, u, stage, su) {
    blueBg(c);
    const items = [['พลังงานจลน์ของลม', '#bfe6ff'], ['พลังงานกล (ใบพัดหมุน)', ORG], ['พลังงานไฟฟ้า', C.yellow]];
    items.forEach(([s, col], i) => { const t0 = .5 + i * D() * .28, a = app(su, t0, .5), y = 330 + i * 320; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y); rr(c, -420, -100, 840, 200, 44); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      c.save(); c.translate(-310, 0); if (i === 0) air(c, -70, 70, -40, 40, 3, u, 1.5, 1); if (i === 1) gear(c, 0, 0, 45, u * 3, col); if (i === 2) bolt(c, 0, 0, 1); c.restore();
      txt(c, s, 60, 4, 54); c.restore();
      if (i < 2) arrow(c, 540, y + 110, 540, y + 200, col, 12, app(su, .5 + (i + 1) * D() * .28 - .3, .4)); });
  };
  T.wHeight = function (c, u, stage, su) {
    BG(c); ground(c, 1150);
    for (let i = 0; i < 4; i++) { c.save(); c.translate(120 + i * 90, 1150); c.fillStyle = '#2f7d3c'; c.beginPath(); c.arc(0, -120, 70, 0, PI * 2); c.fill(); c.fillStyle = '#5a3d25'; c.fillRect(-8, -60, 16, 60); c.restore(); }
    c.fillStyle = '#7d8fa8'; c.fillRect(470, 960, 120, 190);
    turbine(c, 820, 1150, 760, 220, u * 1.2);
    [[1080, .3, 'ลมอ่อน ปั่นป่วน'], [780, .65, ''], [450, 1, 'ลมแรง สม่ำเสมอ']].forEach(([y, v, s], i) => { const a = app(su, at(.15) + i * .5); c.save(); c.globalAlpha = a; for (let k = 0; k < 3; k++) arrow(c, 40, y + k * 40 - 40, 40 + 420 * v, y + k * 40 - 40 + (v < .5 ? Math.sin(u * 4 + k) * 20 : 0), 'rgba(235,248,255,.8)', 7, 1); c.restore(); if (s) label(c, s, 260, y - 110, a, { size: 38, edge: v < .5 ? '#ff7a7a' : GRN }); });
    label(c, 'ยิ่งสูง ลมยิ่งแรง', 540, 200, app(su, at(.25)), { size: 50 });
  };

  // ───────────────────────── types: 0 two kinds, 1 horizontal axis, 2 vertical axis, 3 wind farm, 4 offshore
  function vawt(c, x, y, s, ang) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = WH2; c.fillRect(-8, -40, 16, 260); for (let k = 0; k < 3; k++) { const ph = ang + k * PI * 2 / 3, xx = Math.sin(ph) * 110, z = Math.cos(ph); c.fillStyle = z > 0 ? WH : '#aab4be'; c.beginPath(); c.moveTo(xx - 12, -240); c.quadraticCurveTo(xx * 1.15, -140, xx - 12, -40); c.lineTo(xx + 12, -40); c.quadraticCurveTo(xx * 1.15 + 20, -140, xx + 12, -240); c.closePath(); c.fill(); }
    c.strokeStyle = WH2; c.lineWidth = 6; c.beginPath(); c.moveTo(-110, -230); c.lineTo(110, -230); c.moveTo(-110, -50); c.lineTo(110, -50); c.stroke(); c.restore(); }
  T.wTypes = function (c, u, stage, su) {
    if (stage === 0) { BG(c); ground(c, 1100);
      if (card(c, 290, 680, 460, 720, app(su, .4), GRN)) { turbine(c, 0, 330, 480, 170, u); txt(c, 'แกนนอน', 0, -300, 50, GRN); c.restore(); }
      if (card(c, 790, 680, 460, 720, app(su, at(.35)), ORG)) { vawt(c, 0, 180, 1.2, u * 1.5); txt(c, 'แกนตั้ง', 0, -300, 50, ORG); c.restore(); }
    } else if (stage === 1) { BG(c); ground(c, 1150); air(c, 0, 600, 250, 900, 10, u, 1.3, .7); turbine(c, 600, 1150, 740, 330, u);
      label(c, 'กังหันแกนนอน (3 ใบพัด)', 540, 190, app(su, .3), { size: 46 }); label(c, 'ประสิทธิภาพสูง', 300, 1060, app(su, at(.45)), { size: 44, edge: GRN });
    } else if (stage === 2) { BG(c); ground(c, 1150); c.fillStyle = '#7d8fa8'; c.fillRect(300, 760, 480, 390); c.fillStyle = '#ffd86b'; for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) c.fillRect(330 + k * 76, 790 + r * 58, 40, 30);
      vawt(c, 430, 760, .9, u * 1.8); vawt(c, 650, 760, .9, u * 1.8 + 1);
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + u * .3; arrow(c, 540 + Math.cos(a) * 420, 560 + Math.sin(a) * 260, 540 + Math.cos(a) * 300, 560 + Math.sin(a) * 180, 'rgba(235,248,255,.85)', 8, app(su, at(.35))); }
      label(c, 'กังหันแกนตั้ง', 540, 190, app(su, .3), { size: 48, edge: ORG }); label(c, 'รับลมได้ทุกทิศ', 540, 1210, app(su, at(.4)), { size: 44 });
    } else if (stage === 3) { BG(c); hills(c, 820, '#5a9a5a', 120, .004, .3); ground(c, 980, '#6aa05a', '#4a7a3a');
      for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) { const s = .45 + r * .3, x = 120 + k * 210 + (r % 2) * 100, y = 860 + r * 130; turbine(c, x, y, 330 * s, 150 * s, u + k + r * 2); }
      label(c, 'ฟาร์มกังหันลม', 540, 190, app(su, .3), { size: 52 }); label(c, 'เว้นระยะไม่ให้บังลมกัน', 540, 1210, app(su, at(.5)), { size: 44, edge: GRN });
    } else { sky(c, '#2a6fb8', '#a8d8f0'); sea(c, 900, 0, W, u); c.fillStyle = '#1d5a90'; c.fillRect(0, 930, W, H);
      for (let k = 0; k < 6; k++) { const s = .5 + (k % 3) * .25, x = 100 + k * 180, y = 930 + (k % 3) * 60; turbine(c, x, y, 420 * s, 190 * s, u * .9 + k); }
      air(c, 0, W, 250, 700, 10, u, 1.6, .7); label(c, 'ฟาร์มกังหันลมนอกชายฝั่ง', 540, 190, app(su, .3), { size: 48 }); label(c, 'ลมแรงและสม่ำเสมอกว่า', 540, 1180, app(su, at(.45)), { size: 44, edge: GRN }); }
  };

  // ───────────────────────── Thailand & world: 0 Isan plateau, 1 Lam Takhong, 2 monsoon, 3 world 8%, 4 Denmark
  T.wThai = function (c, u, stage, su) {
    if (stage === 0) { BG(c); hills(c, 760, '#6a8a55', 60, .003, 0); ground(c, 860, '#8ab86a', '#5a8a4a');
      for (let k = 0; k < 7; k++) { const s = .5 + (k % 2) * .2; turbine(c, 80 + k * 150, 820 + (k % 2) * 40, 320 * s, 140 * s, u + k); }
      label(c, 'ที่ราบสูงภาคอีสาน', 540, 200, app(su, .3), { size: 50 });
      if (card(c, 540, 1080, 700, 170, app(su, at(.45)), GRN)) { txt(c, 'นครราชสีมา · ชัยภูมิ', 0, -24, 48); txt(c, 'ฟาร์มกังหันลมหลายแห่ง', 0, 40, 36, GRN); c.restore(); }
    } else if (stage === 1) { BG(c); hills(c, 700, '#4f7a4a', 160, .005, 1.5);
      c.fillStyle = '#2a78bf'; c.fillRect(0, 860, W, 400); sea(c, 850, 0, W, u * .5);
      c.fillStyle = '#9aa4ad'; c.fillRect(0, 820, W, 30);
      turbine(c, 340, 820, 420, 190, u * .9, 1, { tip: 1 }); turbine(c, 720, 820, 420, 190, u * .9 + 1, 1, { tip: 1 });
      label(c, 'เขื่อนลำตะคอง จ.นครราชสีมา', 540, 190, app(su, .3), { size: 46 }); label(c, 'แหล่งเรียนรู้', 540, 1150, app(su, at(.6)), { size: 46, edge: GRN });
    } else if (stage === 2) { blueBg(c);
      // calendar wheel with two monsoon arrows
      const m = cl(su / D()); const sw = 1 - app(su, D() * .5, 1);
      c.save(); c.globalAlpha = .9; c.fillStyle = '#2f7d3c'; c.beginPath(); c.ellipse(540, 680, 170, 300, .15, 0, PI * 2); c.fill(); c.restore(); txt(c, 'ไทย', 540, 680, 54, '#fff', 'KB');
      for (let k = 0; k < 4; k++) { const p = (u * .3 + k / 4) % 1; arrow(c, 140 + 300 * p, 1050 - 300 * p, 200 + 300 * p, 990 - 300 * p, `rgba(140,200,255,${.9 * sw})`, 12, sw); arrow(c, 940 - 300 * p, 360 + 300 * p, 880 - 300 * p, 420 + 300 * p, `rgba(255,190,120,${.9 * (1 - sw)})`, 12, 1 - sw); }
      label(c, 'มรสุมตะวันตกเฉียงใต้ (กลางปี)', 540, 190, sw, { size: 40, edge: '#7cc6ff' }); label(c, 'มรสุมตะวันออกเฉียงเหนือ (ปลายปี)', 540, 190, 1 - sw, { size: 40, edge: ORG });
      label(c, 'ไฟฟ้าจากลมเปลี่ยนตามฤดูกาล', 540, 1180, app(su, at(.7)), { size: 44 });
    } else if (stage === 3) { blueBg(c); globe(c, 540, 600, 270, u);
      if (card(c, 540, 1000, 520, 170, app(su, at(.15)), C.yellow)) { txt(c, '≈ 8%', 0, 4, 96, C.yellow, 'KB'); c.restore(); }
      label(c, 'ไฟฟ้าโลกจากพลังงานลม', 540, 200, app(su, .3), { size: 46 });
      label(c, '1. จีน', 330, 1180, app(su, at(.55)), { size: 46 }); label(c, '2. สหรัฐอเมริกา', 740, 1180, app(su, at(.7)), { size: 46 });
    } else { blueBg(c); sea(c, 1000, 0, W, u);
      for (let k = 0; k < 5; k++) turbine(c, 120 + k * 210, 1000, 300, 120, u + k);
      const p = .5 * app(su, at(.25), 2) + .07 * app(su, at(.5), 1); c.save(); c.translate(540, 560); c.lineWidth = 80; c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.arc(0, 0, 190, 0, PI * 2); c.stroke(); c.strokeStyle = GRN; c.beginPath(); c.arc(0, 0, 190, -PI / 2, -PI / 2 + PI * 2 * p); c.stroke(); txt(c, 'มากกว่าครึ่ง', 0, 6, 46, '#fff', 'KB'); c.restore();
      label(c, 'เดนมาร์ก', 540, 220, app(su, .3), { size: 52 }); }
  };

  // ───────────────────────── pros & cons
  T.wPros = function (c, u, stage, su) {
    const hdr = ['1. พลังงานหมุนเวียน', '2. ไม่ปล่อยควันพิษ', '3. ใช้พื้นที่ร่วมกับเกษตรได้', '4. ต้นทุนการผลิตต่ำ'];
    if (stage === 0) { sky(c, '#0e3a1e', '#2f7a42'); const a = (u * .6) % (PI * 2); sun(c, 540 + Math.cos(a) * 300, 640 + Math.sin(a) * 300, 60, u, 1); turbine(c, 540, 900, 300, 140, u * 1.2); air(c, 0, W, 350, 900, 8, u, 1, .5); label(c, 'ดวงอาทิตย์ยังส่องแสง = ลมยังพัด', 540, 1120, app(su, at(.45)), { size: 42 }); }
    if (stage === 1) { sky(c, '#0e3a1e', '#2f7a42');
      if (card(c, 290, 640, 460, 600, app(su, .4), '#ff7a7a')) { c.fillStyle = '#6f7a84'; c.fillRect(-150, -20, 300, 200); c.fillRect(60, -200, 50, 190); for (let k = 0; k < 5; k++) { const p = (u * .4 + k / 5) % 1; c.fillStyle = `rgba(80,80,80,${.7 * (1 - p)})`; c.beginPath(); c.arc(85 + 40 * p, -220 - 200 * p, 30 + 40 * p, 0, PI * 2); c.fill(); } txt(c, 'โรงไฟฟ้าเชื้อเพลิง', 0, 240, 38); c.restore(); }
      cross(c, 290, 560, 120, app(su, at(.25)));
      if (card(c, 790, 640, 460, 600, app(su, at(.2)), GRN)) { turbine(c, 0, 200, 360, 140, u); txt(c, 'กังหันลม', 0, 240, 38); c.restore(); } }
    if (stage === 2) { BG(c); ground(c, 900, '#8ab86a', '#5a8a4a');
      for (let r = 0; r < 6; r++) { c.strokeStyle = '#5a8a3a'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 960 + r * 45); c.lineTo(W, 940 + r * 45); c.stroke(); }
      turbine(c, 300, 940, 560, 230, u); turbine(c, 800, 900, 420, 170, u + 1);
      const cow = (x, y) => { c.fillStyle = '#fff'; rr(c, x - 50, y - 30, 100, 55, 20); c.fill(); c.fillStyle = '#333'; c.beginPath(); c.arc(x - 15, y - 10, 12, 0, PI * 2); c.fill(); c.fillStyle = '#fff'; rr(c, x + 40, y - 45, 40, 35, 10); c.fill(); c.fillStyle = '#333'; for (const dx of [-35, -15, 20, 38]) c.fillRect(x + dx, y + 20, 8, 30); };
      c.save(); c.globalAlpha = app(su, at(.45)); cow(560 + Math.sin(u * .3) * 30, 1100); cow(860, 1140); c.restore();
      label(c, 'ปลูกพืช เลี้ยงสัตว์ได้', 540, 1220, app(su, at(.45)), { size: 44, edge: GRN }); }
    if (stage === 3) { sky(c, '#0e3a1e', '#2f7a42'); turbine(c, 360, 1150, 640, 260, u); air(c, 0, 500, 300, 900, 8, u, 1.2, .7);
      if (card(c, 790, 560, 380, 220, app(su, at(.25)), GRN)) { txt(c, 'ลม = ฟรี', 0, 4, 64, GRN, 'KB'); c.restore(); }
      label(c, 'ค่าใช้จ่ายการผลิตต่ำ', 790, 820, app(su, at(.55)), { size: 42 }); }
    label(c, hdr[stage], 540, 150, 1, { size: 48, edge: GRN });
  };
  T.wCons = function (c, u, stage, su) {
    const hdr = ['1. ลมไม่แน่นอน', '2. ต้องอยู่ในที่ลมแรง', '3. เสียงและทัศนียภาพ', '4. อันตรายต่อนก'];
    sky(c, '#2a1016', '#5a2430');
    if (stage === 0) { c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 1050); c.lineTo(990, 1050); c.stroke();
      const p = cl((su - .3) / (D() * .6)); c.save(); c.beginPath(); c.rect(110, 300, 880 * p, 760); c.clip(); c.fillStyle = 'rgba(159,232,112,.3)'; c.strokeStyle = GRN; c.lineWidth = 8; c.beginPath(); c.moveTo(110, 1050);
      for (let i = 0; i <= 120; i++) { const x = 110 + 880 * i / 120, v = .5 + .25 * Math.sin(i * .09) + .15 * Math.sin(i * .23 + 1) - .45 * Math.exp(-((i - 75) ** 2) / 120); c.lineTo(x, 1050 - cl(v) * 520); } c.lineTo(990, 1050); c.fill(); c.stroke(); c.restore();
      ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'].forEach((s, i) => txt(c, s, 170 + i * 125, 1090, 30, 'rgba(255,255,255,.7)'));
      turbine(c, 860, 600, 260, 110, u * (.2 + .8 * (1 - Math.exp(-((p * 120 - 75) ** 2) / 60))), .9);
      label(c, 'วันที่ลมสงบ ผลิตได้น้อย', 600, 1180, app(su, at(.5)), { size: 42, edge: '#ff7a7a' }); }
    if (stage === 1) { ground(c, 1000, '#5a4a3a', '#3a2a20'); turbine(c, 820, 1000, 520, 200, u); air(c, 600, W, 300, 800, 8, u, 1.5, .7);
      c.fillStyle = '#7d8fa8'; for (let k = 0; k < 4; k++) c.fillRect(60 + k * 60, 820 - (k % 2) * 80, 50, 180 + (k % 2) * 80); pylon(c, 450, 1000, .9); pylon(c, 620, 1000, .7);
      c.save(); c.globalAlpha = app(su, at(.45)); c.setLineDash([20, 14]); c.strokeStyle = C.yellow; c.lineWidth = 5; c.beginPath(); c.moveTo(800, 600); c.quadraticCurveTo(540, 700, 260, 820); c.stroke(); c.restore();
      label(c, 'ไกลเมือง ต้องสร้างสายส่งเพิ่ม', 540, 1150, app(su, at(.45)), { size: 42, edge: '#ff7a7a' }); }
    if (stage === 2) { ground(c, 1050, '#4a5a3a', '#2a3a20'); turbine(c, 700, 1050, 600, 240, u * 1.3); house(c, 260, 1050, 1.2, .5, 0);
      c.save(); c.globalAlpha = app(su, at(.2)); c.strokeStyle = '#ffd0a0'; c.lineWidth = 6; for (let k = 1; k <= 3; k++) { const r = 60 * k + (u * 60) % 60; c.beginPath(); c.arc(700, 450, r, PI * .7, PI * 1.1); c.stroke(); } c.restore();
      label(c, 'เสียงรบกวน', 380, 420, app(su, at(.2)), { size: 44, edge: '#ff7a7a' }); label(c, 'บดบังทัศนียภาพ', 540, 1160, app(su, at(.6)), { size: 44, edge: '#ff7a7a' }); }
    if (stage === 3) { turbine(c, 640, 1200, 700, 280, u * 1.1);
      const bird = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#f0e8d8'; c.lineWidth = 6; const f = Math.sin(u * 8 + x) * 14; c.beginPath(); c.moveTo(-40, f); c.quadraticCurveTo(-20, -20, 0, 0); c.quadraticCurveTo(20, -20, 40, f); c.stroke(); c.restore(); };
      for (let k = 0; k < 7; k++) { const p = (u * .06 + k * .09) % 1; bird(60 + p * 300 + k * 20, 300 + k * 40 + Math.sin(u + k) * 10, 1); }
      c.save(); c.globalAlpha = app(su, at(.55)); c.setLineDash([18, 12]); c.strokeStyle = GRN; c.lineWidth = 6; c.beginPath(); c.moveTo(40, 280); c.quadraticCurveTo(300, 120, 1040, 200); c.stroke(); c.restore();
      label(c, 'เลือกที่ตั้งให้ห่างเส้นทางบินอพยพ', 540, 1210, app(su, at(.55)), { size: 40, edge: GRN }); }
    label(c, hdr[stage], 540, 150, 1, { size: 48, edge: '#ff7a7a' });
  };

  // ───────────────────────── recap, quiz, end
  T.wRecap = function (c, u, stage, su) {
    blueBg(c);
    const items = [['ดวงอาทิตย์ทำให้อากาศร้อนไม่เท่ากัน', C.yellow], ['เกิดลม', '#bfe6ff'], ['ลมหมุนใบพัด', WH], ['ชุดเกียร์เพิ่มรอบ', ORG], ['เครื่องกำเนิดไฟฟ้า → ไฟฟ้า', GRN]];
    items.forEach(([s, col], i) => { const t0 = .4 + i * D() * .17, a = app(su, t0, .5), y = 230 + i * 215; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y); rr(c, -440, -80, 880, 160, 40); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      c.save(); c.translate(-350, 0); if (i === 0) sun(c, 0, 0, 30, u, 1); if (i === 1) air(c, -60, 60, -30, 30, 3, u, 1.5, 1); if (i === 2) turbine(c, 0, 60, 60, 50, u * 2); if (i === 3) gear(c, 0, 0, 38, u * 3, col); if (i === 4) bolt(c, 0, 0, .8); c.restore();
      txt(c, s, 50, 4, 44); c.restore();
      if (i < items.length - 1) arrow(c, 540, y + 88, 540, y + 128, col, 10, app(su, .4 + (i + 1) * D() * .17 - .3, .4)); });
  };
  T.wQuiz = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); soil(c);
    label(c, 'คำถามท้ายบท', 540, 160, 1, { size: 50 });
    if (card(c, 540, 430, 920, 280, app(su, .4), C.yellow)) { txt(c, 'ถ้าลมพัดเร็วขึ้น 2 เท่า', 0, -50, 52); txt(c, 'พลังงานเพิ่มขึ้นกี่เท่า?', 0, 40, 56, C.yellow); c.restore(); }
    const opts = [['2 เท่า', false], ['4 เท่า', false], ['8 เท่า', true], ['เท่าเดิม', false]], rev = su > D() * .66;
    opts.forEach(([o, ok], i) => { const x = i % 2 ? 790 : 290, y = 780 + Math.floor(i / 2) * 210, a = app(su, 1.5 + i * .3, .4);
      if (card(c, x, y, 460, 170, a, rev ? (ok ? GRN : '#555') : '#7cc6ff', rev && ok ? 'rgba(40,90,40,.95)' : 'rgba(10,22,40,.92)')) { c.globalAlpha *= rev && !ok ? .45 : 1; txt(c, o, 0, 4, 56); if (rev && ok) txt(c, '✓', 170, 0, 70, GRN, 'KB'); c.restore(); } });
  };
  T.wEnd = function (c, u, stage, su) {
    const p = cl(su / (D() * .8));
    sky(c, '#1a2a50', '#f0a868'); sun(c, 150, 260, 80, u, 1); hills(c, 980, '#3a5a40', 120, .005, 1); ground(c, 1100, '#3f6a3f', '#243f26');
    turbine(c, 480, 980, 420, 170, u * 1.1);
    const lit = app(su, D() * .75, .6); house(c, 860, 1080, 1.8, lit, 0);
    if (lit > 0) { const g = c.createRadialGradient(860, 1020, 20, 860, 1020, 360); g.addColorStop(0, `rgba(255,214,120,${.45 * lit})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(500, 660, 720, 720); }
    air(c, 0, 600, 400, 800, 8, u, 1, .6, 1, 'rgba(255,240,220,.6)');
    const pts = [[150, 260], [300, 560], [480, 560], [480, 980], [860, 1040]];
    c.save(); c.strokeStyle = 'rgba(255,216,58,.5)'; c.lineWidth = 6; c.setLineDash([16, 14]); poly(c, pts); c.stroke(); c.restore();
    const [x, y] = along(pts, Math.min(.999, p)); c.fillStyle = C.yellow; c.beginPath(); c.arc(x, y, 14, 0, PI * 2); c.fill();
    label(c, 'ดวงอาทิตย์ → ลม → ไฟฟ้า', 540, 170, app(su, .5), { size: 48 });
    label(c, '→ แสงสว่างในบ้านคุณ', 760, 1210, lit, { size: 46, edge: GRN });
  };
})();
