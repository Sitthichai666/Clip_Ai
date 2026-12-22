// Biomass explainer animations. Conventions as toon.js / solar.js: TOON[name](ctx, u, stage, su); window.DUR = scene length.
(function () {
  const { W, H, PI, C, cl, ease, app, rr, label, arrow, sky, sun, moon, stars, cloud, waves, bulb, soil } = window.TK;
  const { D, at, txt, card, dayBg, blueBg, nightBg, ground, hills, house, poly, along, wire, bolt, gear, cross, year, globe, pylon, GRN, ORG } = window.SK;
  const { plant, flame, steam, pipe, flow } = window.PK;
  const T = window.TOON;
  const HUSK = '#d9b060', STRAW = '#e8c66a', CANE = '#9fbf5a', LEAF = '#3f9a4a';
  const BG = c => sky(c, '#3a86cc', '#bfe6f8');
  function tree(c, x, y, s, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#6b4a2e'; c.fillRect(-14, -160, 28, 160); c.fillStyle = LEAF; c.beginPath(); c.arc(0, -200, 90, 0, PI * 2); c.arc(-70, -150, 60, 0, PI * 2); c.arc(70, -150, 60, 0, PI * 2); c.fill(); c.restore(); }
  function rice(c, x, y, s, u, col = STRAW) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 5; for (let k = -3; k <= 3; k++) { const sw = Math.sin(u * 1.5 + x * .01) * 6; c.beginPath(); c.moveTo(k * 6, 0); c.quadraticCurveTo(k * 10 + sw, -50, k * 16 + sw * 2, -90); c.stroke(); } c.restore(); }
  function pile(c, x, y, w, h, col, dots = '#a8803a') { c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x, y - h * 2, x + w / 2, y); c.closePath(); c.fill(); c.fillStyle = dots; for (let k = 0; k < 24; k++) c.fillRect(x - w * .35 + (k * 37) % (w * .7), y - 12 - (k * 23) % (h * .9), 8, 4); }
  function pig(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f2a8b4'; c.beginPath(); c.ellipse(0, 0, 70, 45, 0, 0, PI * 2); c.fill(); c.beginPath(); c.arc(60, -15, 32, 0, PI * 2); c.fill(); c.fillStyle = '#e88a9a'; c.beginPath(); c.ellipse(88, -10, 14, 10, 0, 0, PI * 2); c.fill(); c.fillStyle = '#222'; c.beginPath(); c.arc(66, -25, 4, 0, PI * 2); c.fill(); c.fillStyle = '#f2a8b4'; for (const dx of [-40, -15, 20, 45]) c.fillRect(dx, 30, 12, 30); c.restore(); }
  function molecule(c, x, y, s, kind, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
    if (kind === 'co2') { c.fillStyle = '#ff7a5a'; c.beginPath(); c.arc(-46, 0, 22, 0, PI * 2); c.arc(46, 0, 22, 0, PI * 2); c.fill(); c.fillStyle = '#555'; c.beginPath(); c.arc(0, 0, 26, 0, PI * 2); c.fill(); txt(c, 'CO₂', 0, 50, 26); }
    else { c.fillStyle = '#555'; c.beginPath(); c.arc(0, 0, 26, 0, PI * 2); c.fill(); c.fillStyle = '#e8eef4'; for (let k = 0; k < 4; k++) { const a2 = k * PI / 2 + .4; c.beginPath(); c.arc(Math.cos(a2) * 40, Math.sin(a2) * 40, 15, 0, PI * 2); c.fill(); } txt(c, 'CH₄', 0, 62, 26); }
    c.restore(); }
  function bubbles(c, x, y, w, u, a = 1, col = 'rgba(200,255,200,.7)') { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = 4; for (let k = 0; k < 10; k++) { const p = (u * .4 + k / 10) % 1; c.beginPath(); c.arc(x - w / 2 + ((k * 61) % w), y - p * 160, 8 + 6 * p, 0, PI * 2); c.stroke(); } c.restore(); }
  function cycleArrow(c, x, y, r, u, col, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; for (let k = 0; k < 2; k++) { const a0 = u * .5 + k * PI; c.beginPath(); c.arc(x, y, r, a0, a0 + 2.4); c.stroke(); const ax = x + Math.cos(a0 + 2.4) * r, ay = y + Math.sin(a0 + 2.4) * r, d = a0 + 2.4 + PI / 2; c.fillStyle = col; c.beginPath(); c.moveTo(ax + Math.cos(d) * 30, ay + Math.sin(d) * 30); c.lineTo(ax + Math.cos(d + 2.3) * 26, ay + Math.sin(d + 2.3) * 26); c.lineTo(ax + Math.cos(d - 2.3) * 26, ay + Math.sin(d - 2.3) * 26); c.closePath(); c.fill(); } c.restore(); }

  // ───────────────────────── intro: 0 harvested field, 1 waste → power, 2 title
  T.bIntro = function (c, u, stage, su) {
    if (stage === 0) { sky(c, '#f4a96a', '#ffe0b0'); sun(c, 820, 380, 80, u, 1); hills(c, 820, '#7a8a50', 60, .006, 1); ground(c, 860, '#c9a85a', '#8a6a30');
      for (let r = 0; r < 6; r++) for (let k = 0; k < 9; k++) rice(c, 60 + k * 120 + (r % 2) * 60, 900 + r * 55, .6 + r * .1, u);
      pile(c, 300, 1180, 300, 130, STRAW); pile(c, 760, 1200, 260, 110, HUSK);
      label(c, 'ฟางข้าว', 300, 1000, app(su, at(.25)), { size: 44 }); label(c, 'แกลบ', 760, 1040, app(su, at(.4)), { size: 44 });
      label(c, 'แค่ขยะ?', 540, 220, app(su, at(.65)), { size: 52, edge: '#ff7a7a' });
    } else if (stage === 1) { BG(c); ground(c, 1100);
      pile(c, 200, 1150, 260, 100, STRAW); pig(c, 520, 1100, 1); house(c, 880, 1110, 1.2, app(su, at(.55)), 0);
      const a = app(su, at(.3)); wire(c, [[260, 1060], [560, 960], [820, 1020]], u, 5, .4, C.yellow, a, '#8d98a4', 'dot');
      bolt(c, 560, 820, 1.1 * a);
      label(c, 'เศษพืช · มูลสัตว์', 360, 260, app(su, .3), { size: 48 }); label(c, '→ ไฟฟ้า', 700, 380, app(su, at(.55)), { size: 56, edge: GRN });
    } else { sky(c, '#0e2a1a', '#2f6a42');
      for (let k = 0; k < 7; k++) rice(c, 120 + k * 140, 1220, 1.4, u, CANE);
      const a = app(su, .5, .8); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; txt(c, 'พลังงาน', 540, 560 + (1 - a) * 40, 120, '#fff', 'KB'); txt(c, 'ชีวมวล', 540, 700 + (1 - a) * 40, 140, GRN, 'KB'); c.restore();
      label(c, 'Biomass Energy', 540, 820, app(su, 1.6), { size: 40 });
      flame(c, 540, 1080, 220, 160, u, app(su, 1));
    }
  };

  // ───────────────────────── 0 what is biomass, 1 photosynthesis, 2 stored energy
  T.bOrigin = function (c, u, stage, su) {
    if (stage === 0) { blueBg(c); label(c, 'ชีวมวล = สารอินทรีย์จากสิ่งมีชีวิต', 540, 170, app(su, .3), { size: 44 });
      const items = [['ไม้', '#8a5a30'], ['เศษพืช', CANE], ['เศษอาหาร', ORG], ['มูลสัตว์', '#a8784a']];
      items.forEach(([s, col], i) => { const x = i % 2 ? 790 : 290, y = 500 + Math.floor(i / 2) * 430;
        if (card(c, x, y, 440, 380, app(su, .8 + i * at(.12)), col)) {
          if (i === 0) { c.fillStyle = '#8a5a30'; for (let k = 0; k < 3; k++) { rr(c, -120, -60 + k * 50, 240, 40, 20); c.fill(); c.fillStyle = '#c9a070'; c.beginPath(); c.ellipse(120, -40 + k * 50, 14, 20, 0, 0, PI * 2); c.fill(); c.fillStyle = '#8a5a30'; } }
          if (i === 1) for (let k = -2; k <= 2; k++) rice(c, k * 40, 60, 1.2, u, CANE);
          if (i === 2) { c.fillStyle = '#ffb347'; c.beginPath(); c.arc(-50, 0, 40, 0, PI * 2); c.fill(); c.fillStyle = '#9fe870'; c.beginPath(); c.ellipse(40, 10, 55, 30, .4, 0, PI * 2); c.fill(); }
          if (i === 3) pig(c, -10, 20, .9);
          txt(c, s, 0, 140, 44, col === '#8a5a30' ? '#e8c090' : col); c.restore(); } });
    } else if (stage === 1) { BG(c); sun(c, 160, 220, 80, u, 1); ground(c, 1080);
      tree(c, 620, 1080, 2.2, 1);
      for (let k = 0; k < 5; k++) { const p = (u * .45 + k / 5) % 1; c.save(); c.globalAlpha = Math.min(1, p * 5, (1 - p) * 5); c.fillStyle = '#ffe066'; c.beginPath(); c.arc(220 + 340 * p, 280 + 330 * p, 10, 0, PI * 2); c.fill(); c.restore(); }
      molecule(c, 940, 600 + Math.sin(u) * 20, 1, 'co2', app(su, at(.35)));
      c.save(); c.globalAlpha = app(su, at(.25)); for (let k = 0; k < 4; k++) { const p = (u * .5 + k / 4) % 1; c.fillStyle = '#6cc4ff'; c.beginPath(); c.arc(600 + Math.sin(k) * 30, 1200 - 160 * p, 9, 0, PI * 2); c.fill(); } c.restore();
      label(c, 'แสงแดด', 260, 420, app(su, at(.15)), { size: 40 }); label(c, 'คาร์บอนไดออกไซด์', 880, 720, app(su, at(.35)), { size: 36 }); label(c, 'น้ำ', 720, 1150, app(su, at(.25)), { size: 40, edge: '#7cc6ff' });
      label(c, 'การสังเคราะห์ด้วยแสง', 540, 160, app(su, at(.55)), { size: 50, edge: GRN });
    } else { blueBg(c);
      tree(c, 300, 1100, 1.8, 1);
      c.save(); c.translate(780, 700); rr(c, -130, -220, 260, 440, 30); c.fillStyle = 'rgba(10,22,40,.92)'; c.fill(); c.lineWidth = 10; c.strokeStyle = GRN; c.stroke(); c.fillStyle = GRN; c.fillRect(-50, -250, 100, 30);
      const f = cl((su - .3) / (D() * .6)); c.fillStyle = 'rgba(159,232,112,.85)'; c.fillRect(-105, 195 - 390 * f, 210, 390 * f); bolt(c, 0, 0, 1.1); c.restore();
      for (let k = 0; k < 4; k++) { const p = (u * .4 + k / 4) % 1; c.fillStyle = '#ffe066'; c.beginPath(); c.arc(380 + 260 * p, 820 - 60 * Math.sin(p * PI), 10, 0, PI * 2); c.fill(); }
      label(c, 'พลังงานแสงเก็บในเนื้อไม้', 540, 180, app(su, .3), { size: 46 }); label(c, 'แบตเตอรี่ธรรมชาติ', 780, 1050, app(su, at(.55)), { size: 44, edge: GRN });
    }
  };

  // ───────────────────────── history: 0 first fire, 1 Thai charcoal stove, 2 Thai biomass sources
  T.bHist = function (c, u, stage, su) {
    if (stage < 2) { sky(c, '#1a120c', '#3a281a'); c.save(); c.globalAlpha = .1; c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect((i * 263) % W, (i * 517) % H, 3, 3); c.restore(); ground(c, 1050, '#4a3a2a', '#2a1a10'); }
    if (stage === 0) { year(c, 'ยุคดึกดำบรรพ์', 540, 200, app(su, .2), 100);
      c.fillStyle = '#6b4a2e'; for (let k = 0; k < 5; k++) { c.save(); c.translate(540, 1030); c.rotate(-.6 + k * .3); c.fillRect(-120, -12, 240, 24); c.restore(); }
      const g = c.createRadialGradient(540, 920, 20, 540, 920, 420); g.addColorStop(0, 'rgba(255,160,60,.45)'); g.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = g; c.fillRect(100, 500, 880, 800);
      flame(c, 540, 1020, 220, 280, u, app(su, .5)); label(c, 'หุงหาอาหาร · ความอบอุ่น', 540, 1180, app(su, at(.5)), { size: 44 });
    } else if (stage === 1) {
      c.save(); c.translate(540, 1000); c.fillStyle = '#b8643a'; c.beginPath(); c.moveTo(-160, -120); c.lineTo(160, -120); c.lineTo(120, 120); c.lineTo(-120, 120); c.closePath(); c.fill(); c.fillStyle = '#2a1a10'; rr(c, -60, 20, 120, 70, 10); c.fill(); c.restore();
      c.fillStyle = '#3a3a3a'; c.beginPath(); c.arc(540, 950, 22, 0, PI * 2); c.fill(); for (let k = 0; k < 6; k++) { c.fillStyle = `rgba(255,${100 + 40 * Math.sin(u * 5 + k)},40,.9)`; c.beginPath(); c.arc(480 + k * 24, 870, 16, 0, PI * 2); c.fill(); }
      c.fillStyle = '#9aa4ad'; c.beginPath(); c.ellipse(540, 820, 190, 40, 0, 0, PI * 2); c.fill(); c.fillRect(360, 650, 360, 170); c.fillStyle = '#c9d2dc'; c.beginPath(); c.ellipse(540, 650, 180, 36, 0, 0, PI * 2); c.fill();
      steam(c, 540, 620, u, 1, 6, 260, 60);
      label(c, 'ฟืน · ถ่านไม้', 540, 220, app(su, .3), { size: 52 }); label(c, 'ยังใช้หุงข้าวในชนบท', 540, 1200, app(su, at(.5)), { size: 44 });
    } else { BG(c); ground(c, 1100);
      const it = [['แกลบ', 'โรงสีข้าว', HUSK], ['ชานอ้อย', 'โรงงานน้ำตาล', CANE], ['ทะลายปาล์ม', 'โรงงานน้ำมันปาล์ม', ORG]];
      it.forEach(([a, b, col], i) => { const y = 340 + i * 300; if (card(c, 540, y, 900, 250, app(su, .5 + i * at(.2)), col)) { pile(c, -300, 80, 220, 80, col); txt(c, a, 80, -30, 58, col, 'KB'); txt(c, 'จาก' + b, 80, 45, 38); c.restore(); } });
      label(c, 'ไทย: ประเทศเกษตรกรรม', 540, 150, app(su, .3), { size: 46, edge: GRN });
    }
  };

  T.bQuestion = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); pile(c, 300, 760, 340, 160, HUSK); bolt(c, 780, 600, 1.4); txt(c, '?', 600, 600, 160, C.yellow, 'KB');
    if (card(c, 540, 920, 920, 230, app(su, 1), C.yellow)) { txt(c, 'เศษพืชเหล่านี้', 0, -40, 52); txt(c, 'กลายเป็นไฟฟ้าได้อย่างไร?', 0, 40, 56, C.yellow); c.restore(); }
    if (card(c, 540, 1150, 700, 150, app(su, at(.72)), ORG, 'rgba(70,40,20,.95)')) { txt(c, 'การเผาไหม้โดยตรง', 0, 4, 56, '#fff'); c.restore(); flame(c, 540, 1230, 400, 60, u, app(su, at(.72)) * .6); }
  };

  // ───────────────────────── plant: 0 fuel, 1 boiler, 2 steam, 3 turbine+gen, 4 condenser, 5 ash
  T.bPlant = function (c, u, stage, su) {
    blueBg(c); soil(c);
    const hi = ['fuel', 'boiler', 'steam', 'turbine', 'cond', 'ash'][stage];
    plant(c, u, { hi, sp: stage >= 2 ? 1 : stage === 1 ? .4 : 0 });
    const L = [['สายพานลำเลียงเชื้อเพลิง', 220, 900], ['เตาเผา + หม้อไอน้ำ', 415, 400], ['ไอน้ำแรงดันสูง', 500, 380], ['กังหันไอน้ำ', 680, 700], ['เครื่องควบแน่น', 710, 960], ['ขี้เถ้า → ปุ๋ย', 415, 1240]][stage];
    label(c, L[0], L[1], L[2], app(su, .4), { size: 44 });
    if (stage === 1) label(c, 'หลายร้อย °C', 415, 1060, app(su, at(.35)), { size: 40, edge: ORG });
    if (stage === 3) label(c, 'เครื่องกำเนิดไฟฟ้า', 905, 330, app(su, at(.45)), { size: 40, edge: GRN });
    if (stage === 4) label(c, 'วนกลับไปต้มใหม่ (วงจรปิด)', 540, 200, app(su, at(.45)), { size: 42, edge: '#7cc6ff' });
    if (stage === 5) { const a = app(su, at(.45)); if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = '#6a8a3a'; rr(c, 640, 1080, 160, 120, 14); c.fill(); txt(c, 'ปุ๋ย', 720, 1140, 40, '#fff', 'KB'); c.restore(); arrow(c, 500, 1180, 630, 1150, C.yellow, 8, a); } }
  };

  T.bChain = function (c, u, stage, su) {
    blueBg(c);
    const items = [['พลังงานแสง', C.yellow], ['พลังงานเคมี (ในพืช)', GRN], ['พลังงานความร้อน', ORG], ['พลังงานกล', '#c9d2dc'], ['พลังงานไฟฟ้า', '#7cc6ff']];
    items.forEach(([s, col], i) => { const t0 = .4 + i * D() * .17, a = app(su, t0, .5), y = 230 + i * 215; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y); rr(c, -420, -80, 840, 160, 40); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      c.save(); c.translate(-320, 0); if (i === 0) sun(c, 0, 0, 30, u, 1); if (i === 1) rice(c, 0, 45, .9, u, GRN); if (i === 2) flame(c, 0, 45, 90, 90, u, 1); if (i === 3) gear(c, 0, 0, 38, u * 3, col); if (i === 4) bolt(c, 0, 0, .8, col); c.restore();
      txt(c, s, 40, 4, 50); c.restore();
      if (i < items.length - 1) arrow(c, 540, y + 88, 540, y + 128, col, 10, app(su, .4 + (i + 1) * D() * .17 - .3, .4)); });
  };

  T.bSugar = function (c, u, stage, su) {
    BG(c); ground(c, 1100, '#8ab86a', '#5a8a4a');
    for (let k = 0; k < 8; k++) rice(c, 40 + k * 60, 1100, 1.6, u, CANE);
    c.fillStyle = '#c9d2dc'; c.fillRect(520, 700, 420, 400); c.fillStyle = '#9aa4ad'; c.fillRect(600, 440, 70, 260); c.fillRect(760, 500, 60, 200); steam(c, 635, 430, u, 1, 6, 220, 40);
    c.fillStyle = '#3a6fe0'; for (let k = 0; k < 4; k++) c.fillRect(560 + k * 95, 760, 60, 80);
    txt(c, 'โรงงานน้ำตาล', 730, 960, 42, '#0f1b2d', 'KB');
    pile(c, 380, 1100, 220, 90, '#d9c07a');
    label(c, 'ชานอ้อย', 380, 960, app(su, at(.2)), { size: 42 });
    const a = app(su, at(.45)); pylon(c, 1010, 1100, .9); wire(c, [[940, 820], [1000, 860]], u, 2, .5, C.yellow, a, '#8d98a4', 'dot');
    label(c, 'ผลิตไฟใช้เอง', 730, 360, a, { size: 44, edge: GRN }); label(c, 'ขายไฟส่วนเกิน', 860, 1200, app(su, at(.65)), { size: 42, edge: C.yellow });
  };

  // ───────────────────────── other routes: 0 overview, 1 biogas digester, 2 methane, 3 gasifier, 4 ethanol, 5 biodiesel, 6 pellets
  function digester(c, u, gas) { c.save(); c.translate(540, 900); c.fillStyle = '#5a4a3a'; c.beginPath(); c.ellipse(0, 100, 330, 120, 0, 0, PI * 2); c.fill(); c.fillStyle = '#6a5a3a'; c.fillRect(-330, -20, 660, 120);
    c.fillStyle = '#2a3a2a'; c.beginPath(); c.ellipse(0, -20, 330, 60 + 120 * gas, 0, PI, 0); c.fill(); c.strokeStyle = '#8a9a7a'; c.lineWidth = 6; c.stroke(); c.restore();
    bubbles(c, 540, 1000, 500, u, 1); }
  T.bTypes = function (c, u, stage, su) {
    if (stage === 0) { blueBg(c); label(c, 'อีกสามรูปแบบ', 540, 170, app(su, .3), { size: 54 });
      [['ก๊าซชีวภาพ', GRN], ['ก๊าซเชื้อเพลิง', ORG], ['เชื้อเพลิงชีวภาพ', '#7cc6ff']].forEach(([s, col], i) => { const y = 430 + i * 290; if (card(c, 540, y, 860, 240, app(su, .6 + i * at(.15)), col)) { txt(c, (i + 1) + '. ' + s, 60, 4, 60, col, 'KB');
        c.save(); c.translate(-310, 0); if (i === 0) { molecule(c, 0, -10, .9, 'ch4'); } if (i === 1) flame(c, 0, 60, 120, 120, u, 1); if (i === 2) { c.fillStyle = '#e8b020'; rr(c, -40, -70, 80, 140, 16); c.fill(); c.fillStyle = GRN; c.beginPath(); c.ellipse(0, 0, 22, 34, 0, 0, PI * 2); c.fill(); } c.restore(); c.restore(); } });
    } else if (stage === 1 || stage === 2) { BG(c); ground(c, 760, '#7a9a5a', '#4a6a3a'); soil(c);
      c.save(); c.fillStyle = '#c9a070'; c.fillRect(60, 520, 320, 200); c.fillStyle = '#8a5a30'; c.beginPath(); c.moveTo(40, 530); c.lineTo(220, 420); c.lineTo(400, 530); c.closePath(); c.fill(); c.restore();
      pig(c, 150, 680, .6); pig(c, 290, 690, .55);
      pipe(c, [[380, 700], [460, 800], [460, 860]], '#8a6a3a', 16);
      const gas = stage === 2 ? .8 : .3 + .5 * cl(su / D()); digester(c, u, gas);
      label(c, 'บ่อหมักแบบปิด', 540, 1150, 1, { size: 42 });
      if (stage === 1) { label(c, 'จุลินทรีย์ย่อยสลาย (ไม่มีอากาศ)', 540, 200, app(su, at(.45)), { size: 42 }); for (let k = 0; k < 8; k++) { c.fillStyle = '#9fe870'; c.beginPath(); c.arc(330 + (k * 67) % 400 + Math.sin(u * 2 + k) * 10, 980 + (k * 31) % 60, 7, 0, PI * 2); c.fill(); } }
      if (stage === 2) { pipe(c, [[540, 800], [540, 640], [820, 640], [820, 560]], '#c9d2dc', 14); flow(c, [[540, 800], [540, 640], [820, 640], [820, 560]], u, 5, .5, '#bfffb0', 7);
        c.fillStyle = '#3a4a5a'; rr(c, 740, 420, 180, 140, 16); c.fill(); gear(c, 830, 490, 40, u * 4, '#c9d2dc'); bolt(c, 830, 340, .7);
        molecule(c, 300, 300, 1, 'ch4', app(su, .3)); label(c, 'ก๊าซมีเทน ติดไฟได้', 540, 200, app(su, .3), { size: 46, edge: GRN }); label(c, 'ฟาร์มหมูผลิตไฟใช้เอง', 830, 1220, app(su, at(.6)), { size: 40 }); }
    } else if (stage === 3) { blueBg(c);
      c.fillStyle = '#6f7a84'; rr(c, 380, 420, 320, 700, 40); c.fill(); c.fillStyle = '#2a1a10'; rr(c, 420, 760, 240, 300, 20); c.fill();
      flame(c, 540, 1050, 200, 120, u, .6); pile(c, 540, 1060, 200, 50, HUSK);
      label(c, 'ออกซิเจนน้อย', 540, 700, app(su, at(.3)), { size: 40, edge: '#7cc6ff' });
      pipe(c, [[700, 500], [860, 500], [860, 700]], '#c9d2dc', 16); flow(c, [[700, 500], [860, 500], [860, 700]], u, 4, .5, '#ffd0a0', 7);
      c.fillStyle = '#3a4a5a'; rr(c, 780, 700, 180, 140, 16); c.fill(); gear(c, 870, 770, 40, u * 4, '#c9d2dc');
      label(c, 'การผลิตก๊าซเชื้อเพลิง', 540, 200, app(su, .3), { size: 46, edge: ORG }); label(c, 'ก๊าซติดไฟได้ → เครื่องยนต์', 640, 1200, app(su, at(.55)), { size: 40 });
    } else if (stage === 4 || stage === 5) { BG(c); ground(c, 1120);
      const bio = stage === 5; for (let k = 0; k < 5; k++) { if (bio) { c.save(); c.translate(80 + k * 90, 1120); c.fillStyle = '#6b4a2e'; c.fillRect(-8, -200, 16, 200); c.fillStyle = LEAF; for (let j = 0; j < 6; j++) { c.save(); c.translate(0, -200); c.rotate(j * PI / 3 + .3); c.beginPath(); c.ellipse(60, 0, 70, 14, 0, 0, PI * 2); c.fill(); c.restore(); } c.restore(); } else rice(c, 60 + k * 80, 1120, 1.8, u, CANE); }
      c.fillStyle = '#c9d2dc'; rr(c, 480, 560, 200, 380, 20); c.fill(); txt(c, bio ? 'B' : 'E', 580, 750, 120, bio ? '#e8b020' : GRN, 'KB');
      c.save(); c.translate(860, 980); c.fillStyle = '#e2463d'; rr(c, -90, -200, 180, 330, 20); c.fill(); c.fillStyle = '#fff'; rr(c, -60, -170, 120, 80, 10); c.fill(); txt(c, bio ? 'ดีเซล' : 'E20', 0, -130, 40, '#e2463d', 'KB'); c.strokeStyle = '#222'; c.lineWidth = 10; c.beginPath(); c.moveTo(90, -60); c.quadraticCurveTo(150, 0, 120, 80); c.stroke(); c.restore();
      arrow(c, 690, 750, 760, 800, C.yellow, 10, app(su, at(.4)));
      label(c, bio ? 'ไบโอดีเซล' : 'เอทานอล', 580, 470, app(su, .3), { size: 50, edge: bio ? '#e8b020' : GRN });
      label(c, bio ? 'จากน้ำมันปาล์ม' : 'จากอ้อยและมันสำปะหลัง', 280, 820, app(su, at(.25)), { size: 40 });
      label(c, bio ? 'ผสมในน้ำมันดีเซล' : 'แก๊สโซฮอล์', 860, 1210, app(su, at(.5)), { size: 42 });
    } else { blueBg(c);
      for (let k = 0; k < 40; k++) { const x = 300 + (k * 53) % 480, y = 700 + (k * 37) % 300; c.save(); c.translate(x, y); c.rotate(k); c.fillStyle = k % 3 ? '#c9a060' : '#a8803a'; rr(c, -30, -11, 60, 22, 11); c.fill(); c.restore(); }
      c.fillStyle = '#e8eef4'; c.beginPath(); c.moveTo(260, 650); c.lineTo(820, 650); c.lineTo(780, 1080); c.lineTo(300, 1080); c.closePath(); c.globalAlpha = .15; c.fill(); c.globalAlpha = 1;
      label(c, 'เชื้อเพลิงอัดเม็ด', 540, 200, app(su, .3), { size: 52 }); label(c, 'เผาสม่ำเสมอ · ขนส่งสะดวก', 540, 1180, app(su, at(.35)), { size: 42, edge: GRN });
      const sa = app(su, at(.6)); if (sa > 0) { c.save(); c.globalAlpha = sa; c.translate(540 + ((su * 60) % 200), 440); c.fillStyle = '#3a6fe0'; c.beginPath(); c.moveTo(-160, 0); c.lineTo(160, 0); c.lineTo(120, 60); c.lineTo(-120, 60); c.closePath(); c.fill(); c.fillStyle = '#e2463d'; c.fillRect(-100, -50, 70, 50); c.fillStyle = ORG; c.fillRect(-20, -50, 70, 50); c.restore(); }
    }
  };

  // ───────────────────────── carbon: 0 question, 1 cycle, 2 fossil contrast
  T.bCarbon = function (c, u, stage, su) {
    if (stage === 0) { sky(c, '#0e2a1a', '#2f6a42'); flame(c, 540, 900, 300, 300, u, 1); txt(c, '?', 540, 520, 180, C.yellow, 'KB');
      label(c, 'เผาแล้วยังเป็นพลังงานสีเขียว?', 540, 220, app(su, .3), { size: 44 }); if (card(c, 540, 1100, 620, 150, app(su, at(.6)), GRN)) { txt(c, 'วัฏจักรคาร์บอน', 0, 4, 60, GRN, 'KB'); c.restore(); } }
    else if (stage === 1) { BG(c); ground(c, 1100);
      cycleArrow(c, 540, 700, 320, u, 'rgba(159,232,112,.9)', 1);
      tree(c, 300, 1050, 1.1, 1); flame(c, 800, 1060, 160, 160, u, 1); pile(c, 800, 1080, 180, 40, HUSK);
      for (let k = 0; k < 4; k++) { const p = (u * .3 + k / 4) % 1, a = PI * (1.1 + .8 * p); molecule(c, 540 + Math.cos(a) * 320, 700 + Math.sin(a) * 320, .7, 'co2', Math.sin(p * PI)); }
      label(c, 'พืชดูดซับ CO₂', 300, 600, app(su, at(.35)), { size: 40, edge: GRN }); label(c, 'เผา: ปล่อย CO₂ กลับ', 800, 600, app(su, at(.15)), { size: 40, edge: ORG }); label(c, 'หมุนเวียนในวงจร', 540, 200, app(su, at(.6)), { size: 46 });
    } else { sky(c, '#2a1016', '#5a2430'); c.fillStyle = '#3b2e24'; c.fillRect(0, 1000, W, H - 1000);
      c.fillStyle = '#1a1a1a'; for (let k = 0; k < 6; k++) { rr(c, 120 + k * 150, 1110 + (k % 2) * 50, 120, 60, 12); c.fill(); } txt(c, 'ถ่านหิน · น้ำมัน (ใต้ดินหลายล้านปี)', 540, 1060, 34, '#ffb0a0');
      c.fillStyle = '#6f7a84'; c.fillRect(420, 640, 240, 360); c.fillRect(560, 400, 60, 240);
      for (let k = 0; k < 8; k++) { const p = (u * .25 + k / 8) % 1; molecule(c, 590 + Math.sin(k * 2) * 140 * p, 380 - 220 * p, .6 + .3 * p, 'co2', Math.sin(p * PI)); }
      arrow(c, 250, 990, 410, 880, '#ff7a7a', 12, app(su, at(.3)));
      label(c, 'เพิ่มคาร์บอนใหม่สู่บรรยากาศ', 540, 160, app(su, at(.5)), { size: 44, edge: '#ff7a7a' });
    }
  };

  // ───────────────────────── Thailand & world
  T.bThai = function (c, u, stage, su) {
    if (stage === 0) { blueBg(c);
      const d = [['แกลบ', .9, HUSK], ['ชานอ้อย', 1, CANE], ['เศษไม้', .7, '#a8784a'], ['ทะลายปาล์ม', .55, ORG]];
      d.forEach(([s, v, col], i) => { const a = app(su, .5 + i * at(.1)), y = 420 + i * 190, w = 620 * v * a; txt(c, s, 120, y, 42, '#fff', 'K', 'left'); c.fillStyle = col; rr(c, 360, y - 40, w, 80, 20); c.fill(); });
      label(c, 'ชีวมวล: แหล่งไฟฟ้าหมุนเวียนหลักของไทย', 540, 190, app(su, .3), { size: 40, edge: GRN }); txt(c, '(ภาพเปรียบเทียบเพื่อการเรียนรู้)', 540, 1200, 30, 'rgba(255,255,255,.6)');
    } else if (stage === 1) { BG(c); ground(c, 1080);
      c.fillStyle = '#c9d2dc'; c.fillRect(600, 640, 360, 440); c.fillStyle = '#9aa4ad'; c.fillRect(840, 420, 60, 220); steam(c, 870, 410, u, 1, 5, 200, 40); txt(c, 'โรงไฟฟ้าชุมชน', 780, 860, 40, '#0f1b2d', 'KB');
      for (let k = 0; k < 3; k++) { const p = (su * .12 + k / 3) % 1, x = 80 + 460 * p; c.save(); c.translate(x, 1040); c.fillStyle = '#3a6fe0'; rr(c, -60, -50, 120, 60, 10); c.fill(); c.fillStyle = STRAW; rr(c, -55, -90, 90, 45, 10); c.fill(); c.fillStyle = '#222'; c.beginPath(); c.arc(-35, 15, 14, 0, PI * 2); c.arc(35, 15, 14, 0, PI * 2); c.fill(); c.restore(); }
      label(c, 'รับซื้อเศษวัสดุจากเกษตรกร', 540, 200, app(su, .3), { size: 44 }); const ca = app(su, at(.55)); if (ca > 0) for (let k = 0; k < 3; k++) { const p = (u * .4 + k / 3) % 1; c.save(); c.globalAlpha = ca * Math.sin(p * PI); c.fillStyle = '#f2c230'; c.beginPath(); c.arc(560 - 300 * p, 560 - 80 * Math.sin(p * PI), 30, 0, PI * 2); c.fill(); txt(c, '฿', 560 - 300 * p, 562 - 80 * Math.sin(p * PI), 36, '#7a5a10', 'KB'); c.restore(); }
      label(c, 'รายได้เสริม', 300, 440, ca, { size: 46, edge: GRN });
    } else if (stage === 2) { const clear = app(su, at(.45), 2);
      sky(c, '#8a8070', '#c9b89a'); c.save(); c.globalAlpha = clear; BG(c); c.restore(); ground(c, 1050, '#c9a85a', '#8a6a30');
      flame(c, 300, 1050, 300, 160 * (1 - clear), u, 1 - clear); c.save(); c.globalAlpha = (1 - clear) * .6; for (let k = 0; k < 12; k++) { c.fillStyle = '#666'; c.beginPath(); c.arc(200 + (k * 71) % 600, 400 + (k * 53) % 500, 60 + (k % 3) * 30, 0, PI * 2); c.fill(); } c.restore();
      pile(c, 760, 1050, 260, 100, STRAW); arrow(c, 760, 900, 900, 760, C.yellow, 10, clear); bolt(c, 940, 680, .8 * clear);
      label(c, 'เผาในที่โล่ง → ฝุ่น PM2.5', 540, 200, 1 - clear, { size: 44, edge: '#ff7a7a' }); label(c, 'นำมาผลิตไฟฟ้าแทน', 540, 200, clear, { size: 46, edge: GRN });
    } else { blueBg(c); globe(c, 540, 600, 280, u);
      c.save(); c.globalAlpha = app(su, at(.45)); c.fillStyle = '#ff4d5a'; c.beginPath(); c.arc(470, 700, 20, 0, PI * 2); c.fill(); c.restore();
      label(c, 'บราซิล: เอทานอลจากอ้อย', 540, 1000, app(su, at(.45)), { size: 46, edge: GRN }); label(c, 'ความร้อน · เชื้อเพลิง · ไฟฟ้า', 540, 200, app(su, .3), { size: 44 });
      for (let k = 0; k < 6; k++) rice(c, 300 + k * 90, 1200, 1.3, u, CANE);
    }
  };

  // ───────────────────────── pros & cons
  T.bPros = function (c, u, stage, su) {
    const hdr = ['1. พลังงานหมุนเวียน', '2. เปลี่ยนของเหลือทิ้งเป็นพลังงาน', '3. ผลิตไฟได้ตลอดเวลา', '4. สร้างรายได้ให้เกษตรกร'];
    sky(c, '#0e3a1e', '#2f7a42');
    if (stage === 0) { cycleArrow(c, 540, 680, 300, u, 'rgba(159,232,112,.9)'); for (let k = 0; k < 5; k++) rice(c, 380 + k * 80, 800, 1.5 + .2 * Math.sin(u + k), u, CANE); label(c, 'ปลูกใหม่ได้เรื่อย ๆ', 540, 1100, app(su, at(.45)), { size: 46 }); }
    if (stage === 1) { pile(c, 300, 900, 300, 130, HUSK); arrow(c, 480, 820, 640, 820, C.yellow, 14, app(su, at(.3))); bolt(c, 780, 800, 1.4 * app(su, at(.35))); label(c, 'ลดขยะ', 540, 1100, app(su, at(.55)), { size: 48, edge: GRN }); }
    if (stage === 2) { const n = su > D() * .5; c.save(); c.globalAlpha = n ? 1 : 0; nightBg(c); c.restore();
      if (n) moon(c, 820, 330, 60, 1); else sun(c, 820, 330, 70, u, 1);
      c.fillStyle = '#c9d2dc'; c.fillRect(300, 640, 360, 460); c.fillStyle = '#ffd86b'; for (let k = 0; k < 4; k++) c.fillRect(330 + k * 80, 700, 50, 70); bolt(c, 480, 920, 1);
      pile(c, 820, 1100, 260, 100, HUSK); label(c, 'กลางวันหรือกลางคืนก็ผลิตได้', 540, 1180, app(su, at(.3)), { size: 42 }); }
    if (stage === 3) { for (let k = 0; k < 3; k++) { const p = (u * .4 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * PI); c.fillStyle = '#f2c230'; c.beginPath(); c.arc(700 - 300 * p, 700 - 120 * Math.sin(p * PI), 40, 0, PI * 2); c.fill(); txt(c, '฿', 700 - 300 * p, 702 - 120 * Math.sin(p * PI), 46, '#7a5a10', 'KB'); c.restore(); }
      house(c, 300, 960, 1.6, .8, 0); pile(c, 780, 1000, 260, 100, STRAW); label(c, 'ลดการนำเข้าเชื้อเพลิง', 540, 1150, app(su, at(.5)), { size: 44 }); }
    label(c, hdr[stage], 540, 150, 1, { size: 44, edge: GRN });
  };
  T.bCons = function (c, u, stage, su) {
    const hdr = ['1. เผาไม่ดี เกิดฝุ่นและควัน', '2. กินพื้นที่ ขนส่งแพง', '3. ขึ้นกับฤดูกาล', '4. ต้องจัดการอย่างยั่งยืน'];
    sky(c, '#2a1016', '#5a2430');
    if (stage === 0) { c.fillStyle = '#6f7a84'; c.fillRect(380, 760, 320, 440); c.fillRect(560, 480, 70, 280);
      for (let k = 0; k < 8; k++) { const p = (u * .3 + k / 8) % 1; c.fillStyle = `rgba(90,90,90,${.75 * (1 - p)})`; c.beginPath(); c.arc(595 + 60 * p * Math.sin(k), 460 - 300 * p, 40 + 60 * p, 0, PI * 2); c.fill(); }
      const fa = app(su, at(.5)); if (card(c, 540, 1100, 620, 150, fa, GRN)) { txt(c, 'ต้องมีระบบกรองฝุ่น', 0, 4, 46, GRN); c.restore(); } }
    if (stage === 1) { c.save(); c.translate(540, 820); c.fillStyle = '#3a6fe0'; rr(c, -380, -40, 560, 120, 16); c.fill(); rr(c, 200, -10, 170, 90, 16); c.fill(); c.fillStyle = STRAW; rr(c, -370, -360, 540, 330, 30); c.fill(); c.fillStyle = '#222'; for (const dx of [-300, -120, 260]) { c.beginPath(); c.arc(dx, 90, 40, 0, PI * 2); c.fill(); } c.restore();
      txt(c, 'น้ำหนักเบา แต่กินพื้นที่', 440, 640, 44, '#5a3a10', 'KB'); label(c, 'ขนส่งไกล = ต้นทุนสูง', 540, 1120, app(su, at(.45)), { size: 44, edge: '#ff7a7a' }); }
    if (stage === 2) { const m = ['ม.ค.', 'มี.ค.', 'พ.ค.', 'ก.ค.', 'ก.ย.', 'พ.ย.']; c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 1050); c.lineTo(990, 1050); c.stroke();
      const v = [.9, .8, .3, .2, .35, 1]; v.forEach((x, i) => { const a = app(su, .4 + i * .25, .4); c.fillStyle = x < .4 ? '#ff7a7a' : HUSK; rr(c, 150 + i * 140, 1050 - 600 * x * a, 90, 600 * x * a, 12); c.fill(); txt(c, m[i], 195 + i * 140, 1090, 30, 'rgba(255,255,255,.7)'); });
      label(c, 'บางช่วงเชื้อเพลิงไม่พอ', 540, 300, app(su, at(.5)), { size: 44, edge: '#ff7a7a' }); }
    if (stage === 3) { const cut = app(su, at(.2), 2); ground(c, 1050, '#4a5a3a', '#2a3a20');
      for (let k = 0; k < 8; k++) { const x = 100 + k * 120; if (k / 8 > cut) tree(c, x, 1050, .8); else { c.fillStyle = '#6b4a2e'; c.fillRect(x - 12, 1020, 24, 30); const g = app(su, at(.65), 1.5); if (g > 0) tree(c, x + 40, 1050, .35 * g); } }
      cross(c, 540, 700, 120, cut * .9 * (1 - app(su, at(.65)))); if (card(c, 540, 1180, 680, 130, app(su, at(.65)), GRN)) { txt(c, 'ปลูกทดแทน · ใช้ของเหลือทิ้ง', 0, 4, 42, GRN); c.restore(); } }
    label(c, hdr[stage], 540, 150, 1, { size: 44, edge: '#ff7a7a' });
  };

  T.bRecap = function (c, u, stage, su) {
    blueBg(c);
    const items = [['พืชเก็บพลังงานแสงอาทิตย์', GRN], ['เผาชีวมวล ได้ความร้อน', ORG], ['ต้มน้ำเป็นไอน้ำ', '#e8eef4'], ['ไอน้ำหมุนกังหัน', '#c9d2dc'], ['เครื่องกำเนิดไฟฟ้า → ไฟฟ้า', C.yellow]];
    items.forEach(([s, col], i) => { const t0 = .4 + i * D() * .17, a = app(su, t0, .5), y = 230 + i * 215; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y); rr(c, -440, -80, 880, 160, 40); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      c.save(); c.translate(-350, 0); if (i === 0) rice(c, 0, 45, .9, u, GRN); if (i === 1) flame(c, 0, 45, 90, 90, u, 1); if (i === 2) steam(c, 0, 30, u, 1, 3, 60, 20); if (i === 3) gear(c, 0, 0, 38, u * 3, col); if (i === 4) bolt(c, 0, 0, .8); c.restore();
      txt(c, s, 50, 4, 44); c.restore();
      if (i < items.length - 1) arrow(c, 540, y + 88, 540, y + 128, col, 10, app(su, .4 + (i + 1) * D() * .17 - .3, .4)); });
  };
  T.bQuiz = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); soil(c);
    label(c, 'คำถามท้ายบท', 540, 160, 1, { size: 50 });
    if (card(c, 540, 430, 920, 280, app(su, .4), C.yellow)) { txt(c, 'ก๊าซชีวภาพจากมูลสัตว์', 0, -50, 52); txt(c, 'ก๊าซหลักที่ติดไฟได้คืออะไร?', 0, 40, 52, C.yellow); c.restore(); }
    const opts = [['ออกซิเจน', false], ['มีเทน', true], ['ไนโตรเจน', false], ['ไอน้ำ', false]], rev = su > D() * .66;
    opts.forEach(([o, ok], i) => { const x = i % 2 ? 790 : 290, y = 780 + Math.floor(i / 2) * 210, a = app(su, 1.5 + i * .3, .4);
      if (card(c, x, y, 460, 170, a, rev ? (ok ? GRN : '#555') : '#7cc6ff', rev && ok ? 'rgba(40,90,40,.95)' : 'rgba(10,22,40,.92)')) { c.globalAlpha *= rev && !ok ? .45 : 1; txt(c, o, 0, 4, 54); if (rev && ok) txt(c, '✓', 170, 0, 70, GRN, 'KB'); c.restore(); } });
  };
  T.bEnd = function (c, u, stage, su) {
    const p = cl(su / (D() * .8));
    sky(c, '#1a2a50', '#f0a868'); sun(c, 150, 260, 80, u, 1); hills(c, 1000, '#3a5a40', 50, .006, 2); ground(c, 1100, '#c9a85a', '#8a6a30');
    for (let k = 0; k < 6; k++) rice(c, 60 + k * 70, 1100, 1.3, u);
    pile(c, 420, 1100, 200, 80, HUSK);
    const lit = app(su, D() * .75, .6); house(c, 860, 1080, 1.8, lit, 0);
    if (lit > 0) { const g = c.createRadialGradient(860, 1020, 20, 860, 1020, 360); g.addColorStop(0, `rgba(255,214,120,${.45 * lit})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(500, 660, 720, 720); }
    const pts = [[150, 260], [300, 900], [420, 1020], [860, 1040]];
    c.save(); c.strokeStyle = 'rgba(255,216,58,.5)'; c.lineWidth = 6; c.setLineDash([16, 14]); poly(c, pts); c.stroke(); c.restore();
    const [x, y] = along(pts, Math.min(.999, p)); c.fillStyle = C.yellow; c.beginPath(); c.arc(x, y, 14, 0, PI * 2); c.fill();
    label(c, 'แสงแดดที่ถูกเก็บไว้', 540, 170, app(su, .5), { size: 50 });
    label(c, '→ แสงสว่างในบ้านคุณ', 760, 1210, lit, { size: 46, edge: GRN });
  };
})();
