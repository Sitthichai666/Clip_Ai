// Geothermal explainer animations. Conventions as toon.js / solar.js: TOON[name](ctx, u, stage, su); window.DUR = scene length.
(function () {
  const { W, H, PI, C, cl, ease, app, rr, label, arrow, sky, sun, moon, stars, cloud, waves, bulb, soil } = window.TK;
  const { D, at, txt, card, blueBg, nightBg, ground, hills, house, poly, along, wire, bolt, gear, cross, year, globe, pylon, battery, GRN, ORG } = window.SK;
  const { plant, flame, steam, pipe, flow } = window.PK;
  const T = window.TOON;
  const HOT = '#ff6a3a', MAG = '#ff4a1a', ROCK = '#6a4a3a', WAT = '#4fb4ff', PUR = '#c08aff';
  const BG = c => sky(c, '#3a86cc', '#bfe6f8');
  function tree(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#5a3a24'; c.fillRect(-10, -120, 20, 120); c.fillStyle = '#2f7a3e'; c.beginPath(); c.moveTo(-80, -90); c.lineTo(0, -300); c.lineTo(80, -90); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-70, -170); c.lineTo(0, -340); c.lineTo(70, -170); c.closePath(); c.fill(); c.restore(); }
  function pool(c, x, y, w, h, u, hot = 1) { c.save(); c.fillStyle = '#7a6a5a'; c.beginPath(); c.ellipse(x, y, w / 2 + 20, h / 2 + 14, 0, 0, PI * 2); c.fill(); const g = c.createRadialGradient(x, y, 10, x, y, w / 2); g.addColorStop(0, '#9fe8f0'); g.addColorStop(1, '#2fa8c0'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, PI * 2); c.fill(); c.restore(); steam(c, x, y - 10, u, hot, 6, 260, w * .25); }
  function strata(c, y0, hot = 0) { // underground cross-section from y0 down to H
    const bands = ['#6a4e36', '#5a4030', '#4a3428', '#3e2a22', '#3a2420'];
    const bh = (H - y0) / bands.length; bands.forEach((col, i) => { c.fillStyle = col; c.fillRect(0, y0 + i * bh, W, bh + 1); });
    if (hot > 0) { const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, 'rgba(255,90,30,0)'); g.addColorStop(1, `rgba(255,90,30,${.7 * hot})`); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
  }
  function heatUp(c, x0, x1, y0, y1, u, a = 1, n = 8) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = 'rgba(255,140,60,.8)'; c.lineWidth = 6; c.lineCap = 'round';
    for (let k = 0; k < n; k++) { const x = x0 + (x1 - x0) * (k + .5) / n, p = (u * .35 + k * .37) % 1, y = y1 + (y0 - y1) * p; c.globalAlpha = a * Math.sin(p * PI); c.beginPath(); for (let j = 0; j < 6; j++) { const yy = y - j * 14; c.lineTo(x + Math.sin(yy * .05 + k) * 10, yy); } c.stroke(); } c.restore(); }
  function reservoir(c, x, y, w, h, u, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; const g = c.createRadialGradient(x, y, 10, x, y, w / 2); g.addColorStop(0, 'rgba(255,170,90,.95)'); g.addColorStop(1, 'rgba(80,150,220,.75)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; for (let k = 0; k < 12; k++) { const p = (u * .3 + k / 12) % 1; c.beginPath(); c.arc(x - w * .4 + (k * 97) % (w * .8), y + h * .3 - p * h * .6, 5, 0, PI * 2); c.fill(); } c.restore(); }
  function geyser(c, x, y, u, a = 1) { if (a <= 0) return; const ph = (u * .5) % 1, h = 420 * Math.max(0, Math.sin(ph * PI)) ** .5; c.save(); c.globalAlpha *= a;
    c.fillStyle = 'rgba(230,245,255,.85)'; c.beginPath(); c.moveTo(x - 18, y); c.quadraticCurveTo(x - 40, y - h * .6, x - 10 + Math.sin(u * 6) * 8, y - h); c.lineTo(x + 10, y - h); c.quadraticCurveTo(x + 40, y - h * .6, x + 18, y); c.fill(); c.restore(); steam(c, x, y - h, u, a * .8, 4, 160, 60); }
  function mudpot(c, x, y, u) { c.fillStyle = '#7a6250'; c.beginPath(); c.ellipse(x, y, 110, 40, 0, 0, PI * 2); c.fill(); c.fillStyle = '#9a7e66'; for (let k = 0; k < 5; k++) { const p = (u * .8 + k / 5) % 1; c.globalAlpha = 1 - p; c.beginPath(); c.arc(x - 60 + k * 30, y - 6, 8 + 18 * p, PI, 0); c.fill(); } c.globalAlpha = 1; }
  function thermo(c, x, y, h, f) { c.save(); c.fillStyle = '#e8eef4'; rr(c, x - 22, y - h, 44, h, 22); c.fill(); c.beginPath(); c.arc(x, y + 20, 40, 0, PI * 2); c.fill(); c.fillStyle = HOT; c.beginPath(); c.arc(x, y + 20, 30, 0, PI * 2); c.fill(); c.fillRect(x - 12, y - (h - 20) * f, 24, (h - 20) * f + 20); c.restore(); }
  function person(c, x, y, s, col = '#ffcc99') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.arc(0, -40, 30, 0, PI * 2); c.fill(); c.fillStyle = '#222'; c.beginPath(); c.arc(0, -52, 30, PI, 0); c.fill(); c.fillStyle = col; c.fillRect(-30, -10, 60, 40); c.restore(); }
  function heatX(c, x, y, u, a = 1) { // heat exchanger box
    c.save(); c.globalAlpha *= a; c.fillStyle = '#4a5a6a'; rr(c, x - 110, y - 90, 220, 180, 20); c.fill(); c.strokeStyle = HOT; c.lineWidth = 8; c.beginPath(); for (let k = 0; k < 5; k++) { c.lineTo(x - 80 + k * 40, y - 50); c.lineTo(x - 60 + k * 40, y - 10); } c.stroke(); c.strokeStyle = PUR; c.beginPath(); for (let k = 0; k < 5; k++) { c.lineTo(x - 80 + k * 40, y + 20); c.lineTo(x - 60 + k * 40, y + 60); } c.stroke(); c.restore(); }

  // Geothermal plant at small scale with wells going down to the reservoir (ground at y=GY)
  const S = .75, OX = 56, OY = -40, GY = OY + 1150 * S;
  const PX = x => OX + x * S, PY = y => OY + y * S;
  function geoPlant(c, u, o = {}) {
    BG(c); hills(c, GY - 40, '#4f8a4a', 60, .006, 1); strata(c, GY, 1); c.fillStyle = '#4f9a4a'; c.fillRect(0, GY - 8, W, 16);
    reservoir(c, 540, 1180, 820, 110, u, 1);
    const prodX = PX(300), injX = PX(870);
    // production well
    c.fillStyle = '#3a3f46'; c.fillRect(prodX - 16, GY, 32, 1150 - GY); c.fillStyle = 'rgba(255,240,220,.8)';
    if (o.prod !== false) for (let k = 0; k < 7; k++) { const p = (u * .5 + k / 7) % 1; c.beginPath(); c.arc(prodX, 1150 - (1150 - GY) * p, 9, 0, PI * 2); c.fill(); }
    // injection well
    if (o.inj !== false) { c.fillStyle = '#3a3f46'; c.fillRect(injX - 16, GY, 32, 1150 - GY); c.fillStyle = WAT; for (let k = 0; k < 6; k++) { const p = (u * .4 + k / 6) % 1; c.beginPath(); c.arc(injX, GY + (1150 - GY) * p, 8, 0, PI * 2); c.fill(); } }
    if (o.heat !== false) heatUp(c, 200, 880, 1230, 1150, u, .8, 6);
    c.save(); c.translate(OX, OY); c.scale(S, S);
    pipe(c, [[300, 1150], [300, 540]], '#e8eef4'); flow(c, [[300, 1150], [300, 540]], u, 4, .6, 'rgba(255,255,255,.95)', 7);
    plant(c, u, { src: 'well', cool: 'tower', hi: o.hi, sp: o.sp == null ? 1 : o.sp });
    if (o.inj !== false) pipe(c, [[870, 1150], [870, 1100]], '#7cc6ff', 18);
    c.restore();
    label(c, 'แหล่งกักเก็บน้ำร้อน', 540, 1180, o.resLbl == null ? 1 : o.resLbl, { size: 36, edge: HOT });
  }

  // ───────────────────────── intro: 0 hot spring, 1 heat from deep → power, 2 title
  T.gIntro = function (c, u, stage, su) {
    if (stage === 0) { sky(c, '#7ab0d8', '#e0f0f8'); hills(c, 760, '#3a6a4a', 140, .004, 1); hills(c, 860, '#2f7a3e', 80, .007, 2); ground(c, 900, '#5a8a4a', '#3a5a30');
      for (let k = 0; k < 6; k++) tree(c, 80 + k * 190 + (k % 2) * 40, 940 + (k % 2) * 30, .8);
      pool(c, 540, 1080, 520, 160, u, 1);
      label(c, 'น้ำพุร้อน', 540, 1210, app(su, at(.3)), { size: 46, edge: HOT });
    } else if (stage === 1) { BG(c); ground(c, 520); strata(c, 560, app(su, .5, 2));
      pool(c, 300, 520, 260, 70, u, 1);
      heatUp(c, 120, 960, 1200, 600, u, app(su, .3), 10);
      label(c, 'ลึกหลายกิโลเมตร', 540, 1000, app(su, at(.2)), { size: 44, edge: HOT });
      const a = app(su, at(.55)); c.fillStyle = '#c9d2dc'; c.globalAlpha = a; c.fillRect(640, 380, 260, 140); c.globalAlpha = 1; bolt(c, 770, 300, .9 * a); label(c, '→ ไฟฟ้า', 770, 180, a, { size: 52, edge: GRN });
    } else { sky(c, '#1a0a06', '#5a1e10'); strata(c, 1100, 1);
      for (let k = 0; k < 9; k++) { const p = (u * .25 + k / 9) % 1; c.save(); c.globalAlpha = .5 * Math.sin(p * PI); c.fillStyle = '#ff8a3a'; c.beginPath(); c.arc(100 + k * 110, 1400 - p * 600, 16, 0, PI * 2); c.fill(); c.restore(); }
      const a = app(su, .5, .8); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; txt(c, 'พลังงาน', 540, 520 + (1 - a) * 40, 120, '#fff', 'KB'); txt(c, 'ความร้อนใต้พิภพ', 540, 670 + (1 - a) * 40, 110, '#ffb36a', 'KB'); c.restore();
      label(c, 'Geothermal Energy', 540, 800, app(su, 1.6), { size: 40, edge: HOT });
      steam(c, 540, 1080, u, app(su, 1), 6, 260, 80);
    }
  };

  // ───────────────────────── origin
  function earth(c, x, y, r, show) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.clip();
    c.fillStyle = '#3f8fd8'; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    // cutaway wedge
    c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, -PI / 2, 0); c.closePath(); c.clip();
    [[1, '#7a5a3a'], [.93, '#e8742a'], [.55, '#ffb030'], [.25, '#fff0a0']].forEach(([f, col], i) => { if (show >= i) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r * f, 0, PI * 2); c.fill(); } });
    c.restore(); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.stroke();
  }
  T.gOrigin = function (c, u, stage, su) {
    if (stage === 0) { nightBg(c); const R = 380; earth(c, 440, 720, R, 4);
      const L = [['เปลือกโลก', '#c9a070', 1.0], ['เนื้อโลก', '#e8742a', .74], ['แก่นโลก', '#ffd060', .3]];
      L.forEach(([s, col, f], i) => { const a = app(su, at(.15 + i * .2)), ang = -PI / 4, x0 = 440 + Math.cos(ang) * R * f, y0 = 720 + Math.sin(ang) * R * f; if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(860, 300 + i * 220); c.stroke(); c.restore(); label(c, s, 880, 300 + i * 220, a, { size: 44, edge: col }); });
    } else if (stage === 1) { nightBg(c); earth(c, 360, 760, 320, 4);
      const g = c.createRadialGradient(360, 760, 10, 360, 760, 200); g.addColorStop(0, 'rgba(255,240,160,.8)'); g.addColorStop(1, 'rgba(255,240,160,0)'); c.fillStyle = g; c.fillRect(160, 560, 400, 400);
      sun(c, 850, 440, 110, u, app(su, at(.3)));
      label(c, 'หลายพัน °C', 360, 300, app(su, .3), { size: 52, edge: HOT }); label(c, '≈ ผิวดวงอาทิตย์', 850, 620, app(su, at(.3)), { size: 40 });
      const a = app(su, at(.6)); if (card(c, 540, 1130, 900, 160, a, GRN)) { c.save(); c.translate(-360, 0); for (let k = 0; k < 3; k++) { c.save(); c.rotate(k * 2 * PI / 3 + u); c.fillStyle = C.yellow; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 50, -.5, .5); c.closePath(); c.fill(); c.restore(); } c.fillStyle = '#222'; c.beginPath(); c.arc(0, 0, 12, 0, PI * 2); c.fill(); c.restore(); txt(c, 'การสลายตัวของธาตุกัมมันตรังสี', 60, 4, 40); c.restore(); }
    } else if (stage === 2) { BG(c); ground(c, 300); strata(c, 330, 1);
      const f = cl((su - .5) / (D() * .6)), dep = f * 4;
      c.fillStyle = '#c9d2dc'; c.fillRect(250, 330, 16, 900 * f); c.fillStyle = '#9aa4ad'; c.beginPath(); c.moveTo(258 - 26, 330 + 900 * f); c.lineTo(258 + 26, 330 + 900 * f); c.lineTo(258, 380 + 900 * f); c.closePath(); c.fill();
      for (let k = 0; k <= 4; k++) { const y = 330 + k * 225; c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(140, y, 60, 4); txt(c, k + ' กม.', 120, y, 30, '#fff', 'K', 'right'); }
      thermo(c, 760, 1000, 560, .15 + .8 * f); txt(c, Math.round(30 + dep * 27) + ' °C', 760, 1110, 56, '#ffb36a', 'KB');
      label(c, '+25–30 °C ทุก 1 กม.', 640, 220, app(su, at(.4)), { size: 44, edge: HOT });
    } else if (stage === 3) { BG(c); ground(c, 420); strata(c, 450, .4);
      const rise = ease(cl(su / (D() * .5))); c.fillStyle = MAG; c.beginPath(); c.moveTo(250, H); c.quadraticCurveTo(380, 1400 - 500 * rise, 540, 1200 - 400 * rise); c.quadraticCurveTo(700, 1400 - 500 * rise, 830, H); c.fill();
      const g = c.createRadialGradient(540, 1000 - 300 * rise, 40, 540, 1000 - 300 * rise, 420); g.addColorStop(0, 'rgba(255,120,40,.6)'); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(0, 450, W, 1000);
      const wa = app(su, at(.55)); c.save(); c.globalAlpha = wa; c.fillStyle = 'rgba(79,180,255,.7)'; rr(c, 160, 560, 760, 90, 45); c.fill(); c.restore(); heatUp(c, 200, 880, 760, 560, u, wa, 8);
      label(c, 'แมกมา (หินหนืดร้อน)', 540, 1150, app(su, at(.2)), { size: 44, edge: MAG }); label(c, 'น้ำใต้ดินร้อนจัด', 540, 500, wa, { size: 42, edge: WAT });
    } else if (stage === 4) { sky(c, '#7ab0d8', '#e0f0f8'); hills(c, 900, '#6a7a5a', 60, .006, 1); ground(c, 950, '#8a7a5a', '#5a4a3a');
      pool(c, 220, 1080, 300, 110, u, 1); mudpot(c, 560, 1100, u); geyser(c, 860, 1060, u, 1);
      label(c, 'น้ำพุร้อน', 220, 1200, app(su, at(.15)), { size: 40, edge: HOT }); label(c, 'บ่อโคลนเดือด', 560, 1200, app(su, at(.3)), { size: 40, edge: '#c9a070' }); label(c, 'ไกเซอร์', 860, 1200, app(su, at(.45)), { size: 40, edge: WAT });
    } else { spaceBg(c); const R = 380, x = 540, y = 700;
      c.save(); c.beginPath(); c.arc(x, y, R, 0, PI * 2); c.clip(); c.fillStyle = '#1e5a9a'; c.fillRect(x - R, y - R, 2 * R, 2 * R);
      c.fillStyle = '#4c9a4f'; c.beginPath(); c.ellipse(x - 300, y - 60, 140, 260, .2, 0, PI * 2); c.fill(); c.beginPath(); c.ellipse(x + 330, y - 120, 120, 200, -.2, 0, PI * 2); c.fill(); c.beginPath(); c.ellipse(x - 60, y + 300, 160, 70, 0, 0, PI * 2); c.fill(); c.restore();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, R, 0, PI * 2); c.stroke();
      const f = app(su, at(.35), 2); for (let k = 0; k < 40 * f; k++) { const a2 = -PI * .9 + k * PI * 1.6 / 40, rx = 250, ry = 300; const px = x + Math.cos(a2 + PI / 2) * rx * (k % 2 ? 1 : .96), py = y - 40 + Math.sin(a2 + PI / 2) * ry;
        c.fillStyle = `rgba(255,${80 + 60 * Math.sin(u * 4 + k)},40,.95)`; c.beginPath(); c.arc(px, py, 12, 0, PI * 2); c.fill(); }
      txt(c, 'มหาสมุทรแปซิฟิก', x + 20, y - 20, 36, 'rgba(255,255,255,.7)');
      label(c, 'รอยต่อแผ่นเปลือกโลก', 540, 200, app(su, at(.15)), { size: 44 }); label(c, 'วงแหวนแห่งไฟ', 540, 1160, f, { size: 52, edge: MAG });
    }
  };
  const spaceBg = c => { sky(c, '#02050d', '#0b1630'); stars(c, 1); };

  // ───────────────────────── history
  T.gHist = function (c, u, stage, su) {
    if (stage === 0) { sky(c, '#5a3a2a', '#c98a5a'); hills(c, 820, '#4a3a30', 100, .005, 1); ground(c, 860, '#6a5a4a', '#3a2a20');
      year(c, 'หลายพันปีก่อน', 540, 220, app(su, .2), 90); pool(c, 540, 1060, 720, 220, u, 1);
      person(c, 400, 1060, 1.1); person(c, 560, 1050, 1, '#e8b088'); person(c, 700, 1070, 1.05, '#d8a078');
      label(c, 'แช่อาบเพื่อสุขภาพ', 540, 1220, app(su, at(.4)), { size: 44 });
      const a = app(su, at(.65)); if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = '#5a5a5a'; c.beginPath(); c.arc(900, 900, 50, 0, PI); c.fill(); c.restore(); steam(c, 900, 880, u, a, 3, 120, 20); }
    } else { sky(c, '#2a2418', '#6a5a3a'); c.save(); c.globalAlpha = .12; c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect((i * 263) % W, (i * 517) % H, 3, 3); c.restore(); ground(c, 1050, '#6a5a3a', '#3a2a1a');
      year(c, 'ค.ศ. 1904', 540, 200, app(su, .2), 130); label(c, 'ลาร์เดเรลโล ประเทศอิตาลี', 540, 330, app(su, at(.2)), { size: 42 });
      pipe(c, [[220, 1050], [220, 800], [460, 800]], '#c9b89a', 22); steam(c, 220, 1060, u, 1, 4, 120, 40); flow(c, [[220, 1050], [220, 800], [460, 800]], u, 5, .5, 'rgba(255,255,255,.9)', 7);
      c.fillStyle = '#5a4a3a'; rr(c, 460, 720, 180, 160, 16); c.fill(); gear(c, 550, 800, 45, u * 4, '#c9b89a');
      const on = app(su, at(.55), .5); c.strokeStyle = '#2a2a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(640, 800); c.lineTo(760, 800); c.lineTo(760, 660); c.stroke(); bulb(c, 760, 560, on * (.85 + .15 * Math.sin(u * 9)));
      label(c, 'ครั้งแรกของโลก', 760, 1150, on, { size: 48, edge: C.yellow });
    }
  };

  T.gQuestion = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); strata(c, 760, 1);
    bolt(c, 780, 430, 1.4); txt(c, '?', 560, 430, 160, C.yellow, 'KB'); heatUp(c, 150, 930, 1400, 800, u, 1, 8);
    if (card(c, 540, 920, 920, 230, app(su, 1), C.yellow)) { txt(c, 'ความร้อนลึกใต้ดิน', 0, -40, 52); txt(c, 'นำมาผลิตไฟฟ้าได้อย่างไร?', 0, 40, 56, C.yellow); c.restore(); }
    if (card(c, 540, 1150, 600, 150, app(su, at(.6)), WAT, 'rgba(20,50,80,.95)')) { txt(c, 'ใช้น้ำพาความร้อน', 0, 4, 54, '#fff'); c.restore(); }
  };

  // ───────────────────────── plant: 0 drill, 1 production, 2 turbine, 3 cooling tower, 4 injection
  T.gPlant = function (c, u, stage, su) {
    if (stage === 0) { BG(c); hills(c, GY - 40, '#4f8a4a', 60, .006, 1); strata(c, GY, 1); c.fillStyle = '#4f9a4a'; c.fillRect(0, GY - 8, W, 16);
      const f = ease(cl((su - .3) / (D() * .7))); reservoir(c, 540, 1180, 820, 110, u, app(su, at(.6)));
      c.strokeStyle = '#c9d2dc'; c.lineWidth = 8; c.beginPath(); c.moveTo(440, GY); c.lineTo(540, GY - 420); c.lineTo(640, GY); c.moveTo(470, GY - 140); c.lineTo(610, GY - 140); c.moveTo(500, GY - 280); c.lineTo(580, GY - 280); c.stroke();
      const dy = GY + (1150 - GY) * f; c.fillStyle = '#9aa4ad'; c.fillRect(530, GY - 420, 20, dy - GY + 420); c.save(); c.translate(540, dy); c.rotate(u * 8); c.fillStyle = '#e8eef4'; c.beginPath(); for (let k = 0; k < 6; k++) { const a2 = k * PI / 3; c.lineTo(Math.cos(a2) * 26, Math.sin(a2) * 26 + 10); } c.fill(); c.restore();
      label(c, 'เจาะบ่อลึก', 540, 220, app(su, .3), { size: 52 }); label(c, 'หลายร้อยเมตร – หลายกิโลเมตร', 760, GY + 120, app(su, at(.3)), { size: 36 });
      label(c, 'แหล่งกักเก็บน้ำร้อน', 540, 1180, app(su, at(.6)), { size: 36, edge: HOT });
    } else {
      const hi = [null, 'steam', 'turbine', 'cond', null][stage];
      geoPlant(c, u, { hi, inj: stage === 4, resLbl: stage === 1 || stage === 4 ? 1 : 0 });
      if (stage === 1) { label(c, 'บ่อผลิต', PX(300) - 20, GY + 120, app(su, .3), { size: 44, edge: HOT }); label(c, 'ไอน้ำแรงดันสูง ↑', 540, 180, app(su, at(.4)), { size: 44 }); }
      if (stage === 2) { label(c, 'กังหันไอน้ำ', PX(680), PY(380), app(su, .3), { size: 42 }); label(c, 'เครื่องกำเนิดไฟฟ้า', PX(905), PY(270), app(su, at(.45)), { size: 40, edge: GRN }); }
      if (stage === 3) { label(c, 'หอหล่อเย็น', PX(870), PY(1250), app(su, .3), { size: 44, edge: '#7cc6ff' }); label(c, 'ไอน้ำสีขาวที่เราเห็น', 540, 170, app(su, at(.5)), { size: 42 }); }
      if (stage === 4) { label(c, 'บ่ออัดกลับ', PX(870) + 40, GY + 120, app(su, .3), { size: 44, edge: WAT }); label(c, 'วนเป็นวงจร · น้ำไม่หมด', 540, 170, app(su, at(.5)), { size: 42, edge: GRN });
        const a = app(su, at(.35)); if (a > 0) { c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(255,216,58,.8)'; c.lineWidth = 8; c.setLineDash([18, 14]); c.lineDashOffset = -u * 60; c.beginPath(); c.moveTo(PX(870), 1120); c.quadraticCurveTo(540, 1290, PX(300), 1120); c.stroke(); c.restore(); } }
    }
  };

  T.gChain = function (c, u, stage, su) {
    blueBg(c);
    const items = [['พลังงานความร้อนใต้ดิน', HOT], ['น้ำ → ไอน้ำ', '#e8eef4'], ['พลังงานกล (กังหัน)', '#c9d2dc'], ['พลังงานไฟฟ้า', C.yellow]];
    items.forEach(([s, col], i) => { const t0 = .4 + i * D() * .2, a = app(su, t0, .5), y = 300 + i * 250; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y); rr(c, -420, -85, 840, 170, 40); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      c.save(); c.translate(-320, 0); if (i === 0) flame(c, 0, 45, 90, 90, u, 1); if (i === 1) steam(c, 0, 30, u, 1, 3, 60, 20); if (i === 2) gear(c, 0, 0, 38, u * 3, col); if (i === 3) bolt(c, 0, 0, .8); c.restore();
      txt(c, s, 40, 4, 48); c.restore();
      if (i < items.length - 1) arrow(c, 540, y + 95, 540, y + 150, col, 10, app(su, .4 + (i + 1) * D() * .2 - .3, .4)); });
  };

  // ───────────────────────── plant types
  function miniTurb(c, x, y, u, col = '#9aa4ad') { c.fillStyle = col; c.beginPath(); c.moveTo(x - 70, y - 50); c.lineTo(x + 70, y - 80); c.lineTo(x + 70, y + 80); c.lineTo(x - 70, y + 50); c.closePath(); c.fill(); gear(c, x, y, 30, u * 5, '#e8eef4'); c.fillStyle = '#3a6fe0'; rr(c, x + 90, y - 60, 120, 120, 16); c.fill(); bolt(c, x + 150, y - 130, .5); }
  T.gTypes = function (c, u, stage, su) {
    if (stage === 0) { blueBg(c); label(c, 'สามแบบ ตามอุณหภูมิ', 540, 170, app(su, .3), { size: 52 });
      [['ไอน้ำแห้ง', '#ff4a1a', 'ร้อนที่สุด'], ['แฟลช', ORG, 'ร้อนจัด'], ['วัฏจักรสองระบบ', PUR, 'ไม่ร้อนมาก']].forEach(([s, col, t], i) => { const y = 430 + i * 290; if (card(c, 540, y, 860, 240, app(su, .6 + i * at(.15)), col)) { txt(c, (i + 1) + '. ' + s, 60, -24, 58, col, 'KB'); txt(c, t, 60, 50, 36, 'rgba(255,255,255,.75)'); thermo(c, -330, 40, 150, 1 - i * .3); c.restore(); } });
    } else if (stage <= 3) { BG(c); strata(c, 980, 1); c.fillStyle = '#4f9a4a'; c.fillRect(0, 972, W, 16);
      const kind = stage; reservoir(c, 300, 1180, 420, 100, u, 1);
      c.fillStyle = '#3a3f46'; c.fillRect(284, 980, 32, 170);
      const TT = { 1: ['แบบไอน้ำแห้ง', '#ff4a1a'], 2: ['แบบแฟลช', ORG], 3: ['แบบวัฏจักรสองระบบ', PUR] }[kind];
      label(c, TT[0], 540, 170, app(su, .3), { size: 52, edge: TT[1] });
      if (kind === 1) { pipe(c, [[300, 980], [300, 600], [560, 600]], '#e8eef4'); flow(c, [[300, 1150], [300, 600], [560, 600]], u, 7, .6, '#fff', 8); miniTurb(c, 640, 600, u); label(c, 'ไอน้ำจากใต้ดิน → กังหันโดยตรง', 540, 860, app(su, at(.3)), { size: 38 }); label(c, 'เก่าแก่ที่สุด', 800, 380, app(su, at(.6)), { size: 40 }); }
      if (kind === 2) { pipe(c, [[300, 980], [300, 760], [420, 760]], '#ff9f6a'); flow(c, [[300, 1150], [300, 760], [420, 760]], u, 6, .5, '#ffcc99', 8);
        c.fillStyle = '#7d8fa8'; rr(c, 420, 640, 160, 240, 30); c.fill(); const ff = .5 + .5 * Math.sin(u * 3); steam(c, 500, 700, u, 1, 5, 80, 30); txt(c, 'ถังแฟลช', 500, 920, 34);
        pipe(c, [[500, 640], [500, 560], [600, 560]], '#e8eef4', 18); miniTurb(c, 680, 560, u); label(c, 'ลดความดัน → น้ำกลายเป็นไอทันที', 540, 1060, app(su, at(.3)), { size: 36 }); label(c, 'ใช้มากที่สุดในโลก', 760, 340, app(su, at(.65)), { size: 40, edge: GRN }); }
      if (kind === 3) { pipe(c, [[300, 980], [300, 700], [380, 700]], '#ff9f6a', 18); flow(c, [[300, 1150], [300, 700], [380, 700]], u, 5, .5, '#ffcc99', 7);
        heatX(c, 490, 700, u, 1); const a = app(su, at(.35)); c.save(); c.globalAlpha = a; pipe(c, [[600, 720], [700, 720], [700, 560], [740, 560]], PUR, 16); flow(c, [[600, 720], [700, 720], [700, 560], [740, 560]], u, 4, .6, '#e8d0ff', 7); c.restore();
        if (a > 0) miniTurb(c, 820, 560, u); label(c, 'น้ำร้อน', 300, 600, app(su, at(.15)), { size: 36, edge: HOT }); label(c, 'ของเหลวที่เดือดง่าย', 760, 860, a, { size: 38, edge: PUR }); }
    } else if (stage === 4) { BG(c); ground(c, 1050); strata(c, 1100, 1);
      pipe(c, [[540, 1240], [540, 980]], '#ff9f6a', 18); flow(c, [[540, 1240], [540, 980]], u, 4, .5, '#ffcc99', 7);
      house(c, 220, 1050, 1.3, 1, 0); c.strokeStyle = HOT; c.lineWidth = 8; c.beginPath(); c.moveTo(540, 990); c.lineTo(300, 990); c.stroke(); label(c, 'ทำความร้อนบ้าน', 220, 760, app(su, at(.2)), { size: 36 });
      c.fillStyle = '#c9a070'; rr(c, 450, 820, 180, 120, 16); c.fill(); for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#e2463d' : '#ffb347'; c.beginPath(); c.arc(480 + k * 24, 850, 10, 0, PI * 2); c.fill(); } label(c, 'อบแห้งผลผลิต', 540, 700, app(su, at(.4)), { size: 36 });
      c.fillStyle = 'rgba(200,240,255,.5)'; c.beginPath(); c.moveTo(700, 1050); c.lineTo(700, 880); c.quadraticCurveTo(840, 760, 980, 880); c.lineTo(980, 1050); c.fill(); for (let k = 0; k < 5; k++) { c.fillStyle = '#3f9a4a'; c.beginPath(); c.arc(730 + k * 55, 1020, 22, 0, PI * 2); c.fill(); } c.strokeStyle = HOT; c.beginPath(); c.moveTo(540, 1010); c.lineTo(700, 1010); c.stroke();
      label(c, 'ปลูกพืชในโรงเรือน', 840, 700, app(su, at(.65)), { size: 36, edge: GRN }); label(c, 'ใช้ความร้อนโดยตรง', 540, 170, app(su, .3), { size: 50 });
    } else { BG(c); ground(c, 800); strata(c, 830, 0);
      house(c, 540, 800, 2.2, .6, 0);
      c.strokeStyle = 'rgba(255,170,90,.9)'; c.lineWidth = 10; c.beginPath(); c.moveTo(500, 800); c.lineTo(500, 1150); c.lineTo(580, 1150); c.lineTo(580, 800); c.stroke(); flow(c, [[500, 800], [500, 1150], [580, 1150], [580, 800]], u, 6, .3, '#fff', 7);
      c.fillStyle = '#3a4a5a'; rr(c, 640, 700, 110, 90, 12); c.fill(); gear(c, 695, 745, 24, u * 4, '#c9d2dc');
      txt(c, 'ใต้ดิน ≈ 15 °C เกือบตลอดปี', 540, 1220, 36, '#ffe0b0');
      label(c, 'ปั๊มความร้อนใต้ดิน', 540, 170, app(su, .3), { size: 50 }); label(c, 'ทำความร้อน & ความเย็น', 540, 290, app(su, at(.5)), { size: 40, edge: WAT });
    }
  };

  // ───────────────────────── Thailand & world
  function thMap(c, x, y, s, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#4c9a4f';
    c.beginPath(); c.moveTo(-60, -300); c.lineTo(40, -320); c.lineTo(90, -240); c.lineTo(200, -220); c.lineTo(230, -120); c.lineTo(200, 20); c.lineTo(110, 40); c.lineTo(60, 60); c.lineTo(20, 120); c.lineTo(-20, 160); c.lineTo(-40, 300); c.lineTo(0, 420); c.lineTo(-20, 440); c.lineTo(-70, 330); c.lineTo(-80, 160); c.lineTo(-60, 40); c.lineTo(-120, -80); c.lineTo(-140, -200); c.closePath(); c.fill(); c.restore(); }
  T.gThai = function (c, u, stage, su) {
    if (stage === 0) { blueBg(c); thMap(c, 520, 720, 1.5);
      for (let k = 0; k < 14; k++) { const a = app(su, .5 + k * .12, .3), x = 400 + ((k * 73) % 220), y = 340 + ((k * 41) % 190); c.save(); c.globalAlpha = a; c.fillStyle = HOT; c.beginPath(); c.arc(x, y, 12, 0, PI * 2); c.fill(); c.restore(); }
      c.save(); c.globalAlpha = app(su, at(.5)); c.strokeStyle = '#ff7a5a'; c.lineWidth = 5; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(300, 280); c.lineTo(720, 560); c.stroke(); c.restore();
      label(c, 'น้ำพุร้อนหลายสิบแห่ง', 820, 330, app(su, at(.25)), { size: 40, edge: HOT }); label(c, 'แนวรอยเลื่อน', 800, 620, app(su, at(.5)), { size: 38, edge: '#ff7a5a' });
    } else if (stage === 1) { geoPlant(c, u, { inj: true, resLbl: 0 }); label(c, 'อำเภอฝาง จ.เชียงใหม่', 540, 160, app(su, .3), { size: 46, edge: HOT }); year(c, 'พ.ศ. 2532', 540, 960, app(su, at(.6)), 90); label(c, 'แห่งแรกของไทย', 540, 1180, app(su, at(.4)), { size: 40, edge: GRN }); }
    else if (stage === 2) { BG(c); ground(c, 1050);
      pipe(c, [[120, 1240], [120, 760], [220, 760]], '#ff9f6a', 18); heatX(c, 330, 760, u, 1); pipe(c, [[440, 760], [520, 760]], PUR, 16); miniTurb(c, 600, 760, u, '#9aa4ad');
      label(c, 'วัฏจักรสองระบบ ขนาดเล็ก', 540, 170, app(su, .3), { size: 46, edge: PUR });
      const a = app(su, at(.5)); c.save(); c.globalAlpha = a; pipe(c, [[330, 850], [330, 980], [600, 980]], '#ffb38a', 14); c.fillStyle = '#c9a070'; rr(c, 600, 900, 200, 140, 16); c.fill(); for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#e2463d' : '#ffb347'; c.beginPath(); c.arc(630 + k * 28, 940, 11, 0, PI * 2); c.fill(); } c.fillStyle = '#bfe6f8'; rr(c, 840, 900, 160, 140, 16); c.fill(); txt(c, '❄', 920, 970, 70, '#3a6fe0'); c.restore();
      label(c, 'อบแห้ง · ห้องเย็น ให้ชาวบ้าน', 700, 1170, a, { size: 38, edge: GRN });
    } else if (stage === 3) { blueBg(c);
      const d = [['สหรัฐอเมริกา', 1, '#4f8cff'], ['อินโดนีเซีย', .62, MAG], ['ฟิลิปปินส์', .5, ORG]];
      d.forEach(([s, v, col], i) => { const a = app(su, at(.1 + i * .2)), y = 500 + i * 240, w = 560 * v * a; txt(c, (i + 1) + '. ' + s, 90, y - 70, 46, '#fff', 'KB', 'left'); c.fillStyle = col; rr(c, 90, y - 30, w, 90, 24); c.fill(); });
      label(c, 'ผู้ผลิตไฟฟ้าจากความร้อนใต้พิภพสูงสุด', 540, 220, app(su, .3), { size: 38 }); label(c, 'บนแนววงแหวนแห่งไฟ', 540, 1180, app(su, at(.7)), { size: 40, edge: MAG });
    } else { sky(c, '#1a2a50', '#7ab0d8'); ground(c, 1000, '#8a9aa8', '#4a5a68');
      for (let k = 0; k < 4; k++) house(c, 150 + k * 250, 1000, 1, 1, 0, -1, '#3a6fe0');
      for (let k = 0; k < 4; k++) steam(c, 150 + k * 250, 900, u + k, .6, 3, 120, 20);
      c.save(); c.translate(540, 520); c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.arc(0, 0, 200, 0, PI * 2); c.fill(); const f = app(su, at(.3), 1.2) * .25; c.fillStyle = HOT; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 200, -PI / 2, -PI / 2 + f * PI * 2); c.closePath(); c.fill(); c.restore();
      txt(c, '≈ ¼', 540, 520, 90, '#fff', 'KB'); label(c, 'ไอซ์แลนด์', 540, 200, app(su, .3), { size: 52, edge: HOT }); label(c, 'ไฟฟ้าราวหนึ่งในสี่', 540, 790, app(su, at(.35)), { size: 40 }); label(c, 'น้ำร้อนใต้ดินให้ความอบอุ่นบ้าน', 540, 1150, app(su, at(.6)), { size: 38, edge: WAT });
    }
  };

  // ───────────────────────── pros & cons
  T.gPros = function (c, u, stage, su) {
    const hdr = ['1. พลังงานหมุนเวียน', '2. ผลิตไฟได้ตลอด 24 ชั่วโมง', '3. ปล่อยก๊าซเรือนกระจกน้อย', '4. ใช้พื้นที่น้อย'];
    sky(c, '#0e3a1e', '#2f7a42');
    if (stage === 0) { earth(c, 540, 720, 300, 4); heatUp(c, 300, 780, 800, 400, u, 1, 8); label(c, 'โลกผลิตความร้อนอย่างต่อเนื่อง', 540, 1140, app(su, at(.4)), { size: 40 }); }
    if (stage === 1) { const n = (su / D()) % 1 > .5; if (n) { nightBg(c); moon(c, 820, 330, 60, 1); } else sun(c, 820, 330, 70, u, 1);
      c.save(); c.translate(540, 760); c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 220, 0, PI * 2); c.stroke(); c.rotate(u * .8); c.fillStyle = C.yellow; c.fillRect(-6, -200, 12, 200); c.restore(); txt(c, '24 ชม.', 540, 1060, 64, '#fff', 'KB'); bolt(c, 540, 760, .6); }
    if (stage === 2) { const items = [['ถ่านหิน', 1], ['ก๊าซธรรมชาติ', .5], ['ความร้อนใต้พิภพ', .1]]; items.forEach(([s, v], i) => { const a = app(su, .4 + i * .4, .5), x = 230 + i * 310, h = 700 * v * a; c.fillStyle = i === 2 ? GRN : '#ff7a7a'; rr(c, x - 80, 1100 - h, 160, h, 16); c.fill(); txt(c, s, x, 1150, 34); }); label(c, 'CO₂ ต่อหน่วยไฟฟ้า (เปรียบเทียบ)', 540, 300, app(su, .3), { size: 38 }); }
    if (stage === 3) { ground(c, 900, '#4f9a4a', '#2f6a34'); c.fillStyle = '#c9d2dc'; c.fillRect(390, 560, 300, 340); c.fillStyle = '#9aa4ad'; c.fillRect(600, 400, 60, 160); steam(c, 630, 390, u, .8, 4, 160, 30); txt(c, 'โรงไฟฟ้า', 540, 760, 44, '#0f1b2d', 'KB');
      for (let k = 0; k < 5; k++) { if (k === 2) continue; for (let j = 0; j < 3; j++) { c.fillStyle = '#3f9a4a'; c.beginPath(); c.arc(90 + k * 225 + j * 40, 960 + j * 50, 26, 0, PI * 2); c.fill(); } }
      label(c, 'พื้นที่รอบ ๆ ยังใช้ทำเกษตรได้', 540, 1150, app(su, at(.45)), { size: 40 }); }
    label(c, hdr[stage], 540, 150, 1, { size: 44, edge: GRN });
  };
  T.gCons = function (c, u, stage, su) {
    const hdr = ['1. ใช้ได้เฉพาะบางพื้นที่', '2. สำรวจและเจาะบ่อแพง', '3. ก๊าซไข่เน่า · แร่ธาตุ', '4. แผ่นดินไหวขนาดเล็ก'];
    sky(c, '#2a1016', '#5a2430');
    if (stage === 0) { const R = 340; globe(c, 540, 720, R, u); for (let k = 0; k < 12; k++) { const a2 = -PI * .7 + k * .13; c.fillStyle = HOT; c.beginPath(); c.arc(540 + Math.cos(a2 + PI / 2) * 220, 700 + Math.sin(a2 + PI / 2) * 260, 12, 0, PI * 2); c.fill(); } label(c, 'ต้องอยู่ใกล้แหล่งความร้อน', 540, 1160, app(su, at(.4)), { size: 42, edge: '#ff7a7a' }); }
    if (stage === 1) { strata(c, 600, .6); c.fillStyle = '#4f9a4a'; c.fillRect(0, 592, W, 16);
      const f = ease(cl(su / (D() * .6))); c.fillStyle = '#9aa4ad'; c.fillRect(530, 300, 20, 300 + 600 * f); c.strokeStyle = '#c9d2dc'; c.lineWidth = 8; c.beginPath(); c.moveTo(440, 600); c.lineTo(540, 220); c.lineTo(640, 600); c.stroke();
      for (let k = 0; k < 3; k++) { const p = (u * .4 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * PI); c.fillStyle = '#f2c230'; c.beginPath(); c.arc(800, 500 - 200 * p, 40, 0, PI * 2); c.fill(); txt(c, '฿', 800, 502 - 200 * p, 46, '#7a5a10', 'KB'); c.restore(); }
      txt(c, '?', 540, 1180, 120, '#ffb0a0', 'KB'); label(c, 'อาจไม่พบแหล่งความร้อน', 540, 1080, app(su, at(.6)), { size: 40, edge: '#ff7a7a' }); }
    if (stage === 2) { c.fillStyle = '#c9d2dc'; c.fillRect(380, 640, 320, 460); for (let k = 0; k < 7; k++) { const p = (u * .3 + k / 7) % 1; c.fillStyle = `rgba(220,220,120,${.6 * (1 - p)})`; c.beginPath(); c.arc(540 + Math.sin(k) * 60 * p, 620 - 280 * p, 40 + 50 * p, 0, PI * 2); c.fill(); } txt(c, 'H₂S', 540, 400, 70, '#ffe880', 'KB');
      if (card(c, 540, 1150, 560, 140, app(su, at(.55)), GRN)) { txt(c, 'ต้องมีระบบบำบัด', 0, 4, 46, GRN); c.restore(); } }
    if (stage === 3) { const sh = Math.sin(u * 30) * 8 * (su > D() * .3 ? 1 : 0); c.save(); c.translate(sh, 0); ground(c, 800, '#6a5a4a', '#3a2a20'); house(c, 300, 800, 1.4, .5, 0); house(c, 760, 800, 1.2, .5, 0); c.restore();
      strata(c, 820, .4); c.fillStyle = WAT; c.fillRect(530, 820, 20, 300);
      for (let k = 0; k < 3; k++) { const r = ((u * 120 + k * 80) % 240); c.save(); c.globalAlpha = 1 - r / 240; c.strokeStyle = '#ffb0a0'; c.lineWidth = 6; c.beginPath(); c.arc(540, 1130, r, 0, PI * 2); c.stroke(); c.restore(); }
      label(c, 'ต้องเฝ้าระวังอย่างใกล้ชิด', 540, 400, app(su, at(.55)), { size: 42, edge: '#ff7a7a' }); }
    label(c, hdr[stage], 540, 150, 1, { size: 44, edge: '#ff7a7a' });
  };

  T.gRecap = function (c, u, stage, su) {
    blueBg(c);
    const items = [['ความร้อนจากใต้พื้นโลก', HOT], ['น้ำใต้ดินร้อนจัด', WAT], ['เจาะบ่อนำไอน้ำขึ้นมา', '#e8eef4'], ['ไอน้ำหมุนกังหัน → ไฟฟ้า', C.yellow], ['อัดน้ำกลับลงไปใต้ดิน', GRN]];
    items.forEach(([s, col], i) => { const t0 = .4 + i * D() * .17, a = app(su, t0, .5), y = 230 + i * 215; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y); rr(c, -440, -80, 880, 160, 40); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      c.save(); c.translate(-350, 0); if (i === 0) flame(c, 0, 45, 90, 90, u, 1); if (i === 1) { c.fillStyle = WAT; c.beginPath(); c.arc(0, 0, 34, 0, PI * 2); c.fill(); } if (i === 2) steam(c, 0, 30, u, 1, 3, 60, 20); if (i === 3) gear(c, 0, 0, 38, u * 3, col); if (i === 4) arrow(c, 0, -40, 0, 40, GRN, 10, 1); c.restore();
      txt(c, s, 50, 4, 44); c.restore();
      if (i < items.length - 1) arrow(c, 540, y + 88, 540, y + 128, col, 10, app(su, .4 + (i + 1) * D() * .17 - .3, .4)); });
  };
  T.gQuiz = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); soil(c);
    label(c, 'คำถามท้ายบท', 540, 160, 1, { size: 50 });
    if (card(c, 540, 430, 920, 280, app(su, .4), C.yellow)) { txt(c, 'โรงไฟฟ้าความร้อนใต้พิภพ', 0, -50, 52); txt(c, 'แห่งแรกของไทยอยู่ที่ไหน?', 0, 40, 54, C.yellow); c.restore(); }
    const opts = [['อ.ฝาง เชียงใหม่', true], ['อ.เมือง ภูเก็ต', false], ['อ.ปาย แม่ฮ่องสอน', false], ['อ.เมือง ระนอง', false]], rev = su > D() * .6;
    opts.forEach(([o, ok], i) => { const x = i % 2 ? 790 : 290, y = 780 + Math.floor(i / 2) * 210, a = app(su, 1.5 + i * .3, .4);
      if (card(c, x, y, 470, 170, a, rev ? (ok ? GRN : '#555') : '#7cc6ff', rev && ok ? 'rgba(40,90,40,.95)' : 'rgba(10,22,40,.92)')) { c.globalAlpha *= rev && !ok ? .45 : 1; txt(c, o, 0, 4, 42); if (rev && ok) txt(c, '✓', 190, -50, 60, GRN, 'KB'); c.restore(); } });
  };
  T.gEnd = function (c, u, stage, su) {
    const p = cl(su / (D() * .8));
    sky(c, '#1a2a50', '#f0a868'); hills(c, 760, '#3a5a40', 80, .005, 2); ground(c, 800, '#5a7a4a', '#3a5a30'); strata(c, 900, 1);
    pool(c, 300, 820, 320, 90, u, 1); person(c, 300, 830, .9);
    const lit = app(su, D() * .75, .6); house(c, 820, 800, 1.6, lit, 0);
    if (lit > 0) { const g = c.createRadialGradient(820, 740, 20, 820, 740, 340); g.addColorStop(0, `rgba(255,214,120,${.45 * lit})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(480, 400, 680, 680); }
    const pts = [[540, 1240], [540, 950], [700, 860], [820, 760]];
    c.save(); c.strokeStyle = 'rgba(255,140,60,.6)'; c.lineWidth = 6; c.setLineDash([16, 14]); poly(c, pts); c.stroke(); c.restore();
    const [x, y] = along(pts, Math.min(.999, p)); c.fillStyle = '#ffb36a'; c.beginPath(); c.arc(x, y, 14, 0, PI * 2); c.fill();
    label(c, 'ความร้อนจากใจกลางโลก', 540, 200, app(su, .5), { size: 48, edge: HOT });
    label(c, '→ แสงสว่างในบ้านคุณ', 760, 1150, lit, { size: 44, edge: GRN });
  };
})();
