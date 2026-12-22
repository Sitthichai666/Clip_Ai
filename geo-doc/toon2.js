// More explainer animations (same conventions as toon.js): fn(ctx, u, stage, su)
(function () {
  const { W, H, PI, C, cl, ease, app, rr, label, arrow, sky, sun, moon, stars, cloud, waves, bulb, soil, turbine } = window.TK;
  const T = window.TOON;
  const txt = (c, s, x, y, size, col = '#fff', font = 'K', align = 'center') => { c.font = `${size}px ${font}`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  function card(c, x, y, w, h, a, edge = C.yellow, fill = 'rgba(10,22,40,.92)') { if (a <= 0) return false; c.save(); c.globalAlpha *= a; c.translate(x, y + (1 - a) * 40); rr(c, -w / 2, -h / 2, w, h, 36); c.fillStyle = fill; c.fill(); c.lineWidth = 6; c.strokeStyle = edge; c.stroke(); return true; }
  function house(c, x, y, s, lit, roof = '#a8432f') {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e9e1cf'; c.fillRect(-80, -60, 160, 120); c.fillStyle = roof; c.beginPath(); c.moveTo(-100, -55); c.lineTo(0, -130); c.lineTo(100, -55); c.closePath(); c.fill();
    c.fillStyle = lit > 0 ? `rgba(255,${200 + 30 * lit},${90 + 40 * lit},${.35 + .65 * lit})` : '#34404c'; c.fillRect(-55, -30, 40, 40); c.fillRect(15, -30, 40, 40);
    c.fillStyle = '#6b4a2e'; c.fillRect(-15, 10, 30, 50); c.restore();
  }
  function hills(c, y, col, amp, f, ph) { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 20) c.lineTo(x, y - Math.abs(Math.sin(x * f + ph)) * amp); c.lineTo(W, H); c.closePath(); c.fill(); }
  function dam(c, x, y, w, h) { c.fillStyle = C.concrete; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * .3, y); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fill(); c.strokeStyle = C.concrete2; c.lineWidth = 5; c.stroke(); }
  function pylon(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#b9c3cc'; c.lineWidth = 6; c.beginPath(); c.moveTo(-40, 0); c.lineTo(0, -260); c.lineTo(40, 0); c.moveTo(-60, -200); c.lineTo(60, -200); c.moveTo(-45, -150); c.lineTo(45, -150); c.moveTo(-30, -100); c.lineTo(25, -50); c.moveTo(30, -100); c.lineTo(-25, -50); c.stroke(); c.restore(); }
  function fish(c, x, y, s, flip, col = '#e7a04a') { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 50, 22, 0, 0, PI * 2); c.fill(); c.beginPath(); c.moveTo(-40, 0); c.lineTo(-75, -22); c.lineTo(-75, 22); c.closePath(); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(28, -5, 5, 0, PI * 2); c.fill(); c.restore(); }
  function tree(c, x, y, s, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#5a3d25'; c.fillRect(-8, -20, 16, 60); c.fillStyle = '#2f7d3c'; c.beginPath(); c.arc(0, -50, 45, 0, PI * 2); c.arc(-30, -25, 32, 0, PI * 2); c.arc(30, -25, 32, 0, PI * 2); c.fill(); c.restore(); }
  function coin(c, x, y) { c.fillStyle = '#f2c230'; c.beginPath(); c.ellipse(x, y, 60, 20, 0, 0, PI * 2); c.fill(); c.strokeStyle = '#b8891a'; c.lineWidth = 4; c.stroke(); }
  function wheel(c, x, y, r, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.strokeStyle = '#7a5230'; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, r, 0, PI * 2); c.stroke(); c.lineWidth = 9;
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.stroke(); c.fillStyle = '#8f6239'; c.save(); c.rotate(a); c.fillRect(r - 10, -14, 44, 28); c.restore(); }
    c.fillStyle = '#4b3220'; c.beginPath(); c.arc(0, 0, 26, 0, PI * 2); c.fill(); c.restore(); }
  function nightBg(c) { sky(c, '#050b1c', '#16294a'); stars(c, 1); }
  function blueBg(c) { sky(c, '#0b1f36', '#1c4a72'); }

  // intro: 0 switch at night, 1 giant generator lighting a city, 2 title ---------
  T.intro = function (c, u, stage, su) {
    if (stage === 0) {
      nightBg(c); moon(c, 820, 230, 60, 1);
      hills(c, 760, '#0d1d31', 120, .004, 2);
      // distant dam with reservoir on the hills (right)
      c.fillStyle = '#1f5f95'; c.fillRect(640, 640, 440, 70);
      c.fillStyle = '#8b96a0'; c.beginPath(); c.moveTo(700, 650); c.lineTo(1080, 650); c.lineTo(1080, 760); c.lineTo(740, 760); c.closePath(); c.fill();
      c.fillStyle = 'rgba(160,215,255,.85)'; for (let k = 0; k < 3; k++) c.fillRect(800 + k * 80, 700, 22, 60);
      c.fillStyle = '#ffd86b'; for (let k = 0; k < 5; k++) c.fillRect(760 + k * 62, 668, 14, 10);
      hills(c, 920, '#12263d', 70, .008, 4); hills(c, 1120, '#173048', 40, .012, 1); soil(c);
      const on = app(su, 1.8, .25);
      // pylons and wires: dam -> house
      const P = [[900, 800, .35], [700, 920, .5], [500, 1050, .7]];
      P.forEach(([x, y, s]) => pylon(c, x, y, s));
      const tops = [[960, 720]].concat(P.map(([x, y, s]) => [x, y - 200 * s])).concat([[330, 960]]);
      c.strokeStyle = '#6f7f8f'; c.lineWidth = 3; for (let i = 0; i < tops.length - 1; i++) { const [x1, y1] = tops[i], [x2, y2] = tops[i + 1]; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 30, x2, y2); c.stroke(); }
      const pa = app(su, 3.2, .6);
      if (pa > 0) for (let k = 0; k < 10; k++) { const p = (u * .35 + k / 10) % 1, f = p * (tops.length - 1), i = Math.floor(f), q = f - i; const [x1, y1] = tops[i], [x2, y2] = tops[i + 1];
        const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 30, x = (1 - q) * (1 - q) * x1 + 2 * (1 - q) * q * mx + q * q * x2, y = (1 - q) * (1 - q) * y1 + 2 * (1 - q) * q * my + q * q * y2;
        c.fillStyle = `rgba(255,230,120,${pa})`; c.beginPath(); c.arc(x, y, 8, 0, PI * 2); c.fill(); }
      // house with warm glow
      if (on > 0) { const g = c.createRadialGradient(230, 1050, 20, 230, 1050, 360); g.addColorStop(0, `rgba(255,214,120,${.45 * on})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(-200, 650, 860, 800); }
      house(c, 230, 1110, 1.9, on);
      label(c, 'เปิดไฟ', 230, 760, app(su, 2), { size: 52 });
      label(c, 'ไฟฟ้าเดินทางมาจากสายน้ำ', 760, 560, app(su, 5.5), { size: 42 });
    } else if (stage === 1) {
      nightBg(c);
      // city skyline lights up
      const lit = app(su, 2, 3);
      for (let i = 0; i < 9; i++) { const x = 40 + i * 115, h = 220 + ((i * 137) % 260); c.fillStyle = '#1d2d44'; c.fillRect(x, 1240 - h, 95, h);
        for (let yy = 1240 - h + 25; yy < 1220; yy += 45) for (let xx = x + 12; xx < x + 85; xx += 28) { const k = ((xx * 7 + yy * 3) % 10) / 10; c.fillStyle = k < lit ? '#ffd86b' : '#2b3c56'; c.fillRect(xx, yy, 16, 22); } }
      soil(c);
      // glass of water = turbine
      c.save(); c.translate(260, 520); c.globalAlpha = app(su, .3);
      c.strokeStyle = '#d8eefc'; c.lineWidth = 8; c.beginPath(); c.moveTo(-90, -150); c.lineTo(-70, 150); c.lineTo(70, 150); c.lineTo(90, -150); c.stroke();
      c.fillStyle = 'rgba(79,179,255,.75)'; c.beginPath(); c.moveTo(-82, -60 + Math.sin(u * 3) * 6); c.lineTo(82, -60 - Math.sin(u * 3) * 6); c.lineTo(70, 146); c.lineTo(-70, 146); c.closePath(); c.fill(); c.restore();
      c.save(); c.globalAlpha = app(su, 1.5); txt(c, '=', 540, 520, 150, C.yellow, 'KB'); c.restore();
      c.save(); c.globalAlpha = app(su, 2.2); c.fillStyle = '#3d4b58'; c.beginPath(); c.arc(820, 520, 170, 0, PI * 2); c.fill(); c.lineWidth = 10; c.strokeStyle = '#7d8a96'; c.stroke(); turbine(c, 820, 520, 155, u * 3); c.restore();
      label(c, 'น้ำที่เราดื่ม = น้ำที่หมุนเครื่องกำเนิดไฟฟ้า', 540, 160, app(su, .8), { size: 40 });
      label(c, 'แสงสว่างให้คนนับล้าน', 540, 850, app(su, 4), { size: 48 });
    } else {
      sky(c, '#06223f', '#0f5a8a');
      waves(c, 1080, 0, W, u, '#1d6fb3', 18); waves(c, 1120, 0, W, u * 1.3 + 1, '#2f8fd8', 14); soil(c);
      const a = app(su, .2, 1);
      // water drop logo
      c.save(); c.globalAlpha = a; c.translate(540, 560); c.scale(.6 + .4 * a, .6 + .4 * a);
      c.fillStyle = '#4fb3ff'; c.beginPath(); c.moveTo(0, -230); c.bezierCurveTo(120, -60, 170, 20, 170, 80); c.arc(0, 80, 170, 0, PI); c.bezierCurveTo(-170, 20, -120, -60, 0, -230); c.fill();
      c.fillStyle = C.yellow; c.beginPath(); c.moveTo(25, -70); c.lineTo(-55, 100); c.lineTo(5, 100); c.lineTo(-20, 200); c.lineTo(70, 40); c.lineTo(10, 40); c.closePath(); c.fill(); c.restore();
      c.save(); c.globalAlpha = app(su, 1, .8); txt(c, 'พลังงานน้ำ', 540, 900, 130, '#fff', 'KB'); c.restore();
      label(c, 'พลังงานสีเขียวที่เก่าแก่ที่สุด', 540, 1020, app(su, 3), { size: 46, edge: '#9fe870' });
    }
  };

  // history: 0 water wheel, 1 mill working day & night, 2 first plant 1882 ------
  T.history = function (c, u, stage, su) {
    if (stage < 2) {
      const night = stage === 1 ? (Math.sin(su * .9) * .5 + .5) : 0;
      sky(c, '#2c5f8a', '#a9c9de'); c.save(); c.globalAlpha = night; nightBg(c); c.restore();
      sun(c, 200, 260, 60, u, 1 - night); moon(c, 200, 260, 55, night);
      hills(c, 1000, '#4d7a45', 120, .004, 2); soil(c);
      // stream
      c.fillStyle = '#2f8fd8'; c.beginPath(); c.moveTo(0, 1120); c.quadraticCurveTo(500, 1080, 1080, 1150); c.lineTo(1080, 1240); c.lineTo(0, 1240); c.closePath(); c.fill();
      c.save(); c.strokeStyle = C.foam; c.lineWidth = 5; c.setLineDash([30, 40]); c.lineDashOffset = -u * 100; c.beginPath(); c.moveTo(0, 1170); c.quadraticCurveTo(500, 1130, 1080, 1190); c.stroke(); c.restore();
      // mill house
      c.fillStyle = '#8d7a62'; c.fillRect(560, 650, 380, 420); c.fillStyle = '#5e3d27'; c.beginPath(); c.moveTo(530, 660); c.lineTo(750, 500); c.lineTo(970, 660); c.closePath(); c.fill();
      c.fillStyle = night > .5 ? '#ffd86b' : '#3a3a3a'; c.fillRect(800, 760, 80, 90);
      wheel(c, 470, 980, 220, u * .9);
      // millstone inside (stage 1)
      if (stage === 1) { c.save(); c.globalAlpha = app(su, .3); c.translate(750, 400); rr(c, -230, -150, 460, 300, 30); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.rotate(u * .9);
        c.fillStyle = '#9b9488'; c.beginPath(); c.arc(0, 0, 110, 0, PI * 2); c.fill(); c.strokeStyle = '#6d675d'; c.lineWidth = 5; for (let k = 0; k < 8; k++) { c.rotate(PI / 4); c.beginPath(); c.moveTo(20, 0); c.lineTo(105, 0); c.stroke(); } c.restore(); }
      label(c, 'กังหันน้ำไม้', 470, 700, stage === 0 ? app(su, 2.5) : 0, { size: 46 });
      label(c, 'มากกว่า 2,000 ปี', 540, 200, stage === 0 ? app(su, 1) : 0, { size: 58 });
      label(c, 'ทำงานทั้งวันทั้งคืน', 540, 1300 - 120, stage === 1 ? app(su, 1.5) : 0, { size: 46 });
    } else {
      sky(c, '#1d1408', '#5a4024');
      // sepia building
      c.fillStyle = '#7b4a2c'; c.fillRect(200, 640, 680, 460); c.fillStyle = '#5a321c'; c.beginPath(); c.moveTo(170, 650); c.lineTo(540, 470); c.lineTo(910, 650); c.closePath(); c.fill();
      c.fillStyle = '#4b2a17'; c.fillRect(760, 380, 70, 200);
      for (let k = 0; k < 5; k++) { const p = (u * .3 + k * .2) % 1; c.fillStyle = `rgba(200,190,170,${.5 * (1 - p)})`; c.beginPath(); c.arc(795 + p * 60, 370 - p * 220, 30 + p * 50, 0, PI * 2); c.fill(); }
      for (let k = 0; k < 4; k++) { const on = su > 5 + k * .3; c.fillStyle = on ? '#ffd86b' : '#2e1d12'; c.fillRect(250 + k * 150, 760, 90, 140); }
      c.fillStyle = '#2f6fa8'; c.fillRect(0, 1120, W, 120); c.save(); c.strokeStyle = C.foam; c.lineWidth = 5; c.setLineDash([30, 40]); c.lineDashOffset = -u * 100; c.beginPath(); c.moveTo(0, 1180); c.lineTo(W, 1180); c.stroke(); c.restore();
      soil(c);
      c.save(); c.globalAlpha = app(su, .4, .8); txt(c, 'ค.ศ. 1882', 540, 260, 140, C.yellow, 'KB'); c.restore();
      label(c, 'โรงไฟฟ้าพลังน้ำแห่งแรกของโลก', 540, 1010, app(su, 2), { size: 44 });
      bulb(c, 900, 520, app(su, 8, 1));
    }
  };

  // question --------------------------------------------------------------------
  T.question = function (c, u, stage, su) {
    blueBg(c); waves(c, 1150, 0, W, u, '#1d6fb3', 12); soil(c);
    const a = app(su, .2, .8), b = 1 + .03 * Math.sin(u * 3);
    c.save(); c.globalAlpha = a; c.translate(540, 600); c.scale(b, b); txt(c, '?', 0, 0, 520, C.yellow, 'KB'); c.restore();
    c.save(); c.globalAlpha = app(su, 1.5); c.translate(300, 880); c.fillStyle = '#4fb3ff'; c.beginPath(); c.moveTo(0, -90); c.bezierCurveTo(50, -20, 70, 10, 70, 35); c.arc(0, 35, 70, 0, PI); c.bezierCurveTo(-70, 10, -50, -20, 0, -90); c.fill(); c.restore();
    arrow(c, 400, 880, 640, 880, '#fff', 10, app(su, 2.2));
    c.save(); c.globalAlpha = app(su, 2.8); c.translate(760, 880); c.fillStyle = C.yellow; c.beginPath(); c.moveTo(20, -90); c.lineTo(-50, 15); c.lineTo(0, 15); c.lineTo(-20, 95); c.lineTo(60, -20); c.lineTo(10, -20); c.closePath(); c.fill(); c.restore();
    label(c, 'น้ำ สร้างไฟฟ้าได้อย่างไร?', 540, 220, app(su, .5), { size: 54 });
    label(c, 'พลังงานศักย์', 540, 1060, app(su, 5.5), { size: 58 });
  };

  // grid: 0 generator hall, 1 transformer, 2 transmission lines, 3 outflow -------
  T.grid = function (c, u, stage, su) {
    if (stage === 0) {
      sky(c, '#1a2533', '#2e3f52'); c.fillStyle = '#3a4756'; c.fillRect(0, 1000, W, 260); soil(c);
      for (let i = 0; i < 4; i++) { const x = 150 + i * 260; c.fillStyle = '#c0582e'; rr(c, x - 95, 820, 190, 180, 30); c.fill(); c.fillStyle = '#e6ecf0'; c.beginPath(); c.ellipse(x, 820, 95, 30, 0, 0, PI * 2); c.fill();
        c.save(); c.translate(x, 820); c.rotate(u * 2 + i); c.strokeStyle = '#7d8a96'; c.lineWidth = 6; for (let k = 0; k < 4; k++) { c.rotate(PI / 4); c.beginPath(); c.moveTo(-70, 0); c.lineTo(70, 0); c.stroke(); } c.restore(); }
      // houses counter
      const n = Math.floor(100000 * app(su, 3, 4));
      for (let i = 0; i < 12; i++) house(c, 110 + (i % 6) * 172, 380 + Math.floor(i / 6) * 190, .7, app(su, 3 + i * .25, .4));
      label(c, 'เครื่องกำเนิดไฟฟ้าหลายเครื่อง', 540, 1110, app(su, .5), { size: 42 });
      label(c, `บ้าน ${n.toLocaleString('en-US')} หลัง`, 540, 170, app(su, 3), { size: 56 });
    } else if (stage === 1) {
      blueBg(c); soil(c);
      // transformer box
      c.fillStyle = '#7d8a96'; rr(c, 330, 600, 420, 420, 30); c.fill(); c.fillStyle = '#5c6873'; for (let k = 0; k < 7; k++) c.fillRect(350 + k * 56, 620, 26, 380);
      c.fillStyle = '#e6c34a'; c.beginPath(); c.moveTo(540, 700); c.lineTo(500, 800); c.lineTo(535, 800); c.lineTo(515, 880); c.lineTo(585, 770); c.lineTo(548, 770); c.closePath(); c.fill();
      // meters in/out
      const v = app(su, 2, 3);
      for (const [x, val, t] of [[180, .15, 'แรงดันต่ำ'], [900, .15 + .8 * v, 'แรงดันสูง']]) { c.save(); c.translate(x, 450); c.fillStyle = '#e9edf0'; c.beginPath(); c.arc(0, 0, 120, PI, 0); c.fill(); c.strokeStyle = '#333'; c.lineWidth = 8; c.beginPath(); const a = PI + val * PI; c.moveTo(0, 0); c.lineTo(Math.cos(a) * 100, Math.sin(a) * 100); c.stroke(); c.restore(); label(c, t, x, 540, 1, { size: 36 }); }
      arrow(c, 180, 820, 320, 820, '#ffd86b', 10, 1); arrow(c, 760, 820, 900, 820, '#ffd86b', 18, v);
      label(c, 'หม้อแปลงไฟฟ้า', 540, 1110, app(su, .5), { size: 50 });
      label(c, 'ส่งได้ไกล สูญเสียน้อย', 540, 200, app(su, 5.5), { size: 48 });
    } else if (stage === 2) {
      sky(c, '#e07a3b', '#2a3a5a'); hills(c, 900, '#2c3e50', 160, .005, .5); hills(c, 1060, '#3f6a3a', 50, .012, 2); soil(c);
      const px = [100, 380, 660, 940]; px.forEach((x, i) => pylon(c, x, 1080 - i * 0 - (i === 1 ? 180 : 0), 1.1));
      // wires
      c.strokeStyle = '#8899a8'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { const y1 = 1080 - (i === 1 ? 180 : 0) - 220, y2 = 1080 - (i + 1 === 1 ? 180 : 0) - 220; c.beginPath(); c.moveTo(px[i], y1); c.quadraticCurveTo((px[i] + px[i + 1]) / 2, Math.max(y1, y2) + 60, px[i + 1], y2); c.stroke();
        for (let k = 0; k < 3; k++) { const p = (u * .5 + k / 3) % 1, x = px[i] + (px[i + 1] - px[i]) * p, y = y1 + (y2 - y1) * p + 4 * 60 * p * (1 - p) * (Math.max(y1, y2) + 60 - (y1 + y2) / 2) / 60 * .5; c.fillStyle = '#ffe680'; c.beginPath(); c.arc(x, y, 9, 0, PI * 2); c.fill(); } }
      // city at end
      for (let i = 0; i < 4; i++) { c.fillStyle = '#1d2d44'; c.fillRect(850 + i * 55, 1050 - 80 - i * 30, 50, 120 + i * 30); }
      label(c, 'สายส่งไฟฟ้า', 540, 200, app(su, .5), { size: 54 });
      label(c, 'ข้ามภูเขา ข้ามทุ่งนา เข้าสู่เมือง', 540, 320, app(su, 2), { size: 42 });
    } else {
      sky(c, '#2c6a99', '#9cc8e3'); sun(c, 880, 250, 60, u, 1); hills(c, 900, '#4d7a45', 80, .006, 1);
      c.fillStyle = '#d9dde2'; c.fillRect(60, 700, 300, 300); c.fillStyle = '#b9c0c8'; c.fillRect(60, 680, 300, 30);
      c.fillStyle = '#2f8fd8'; c.beginPath(); c.moveTo(300, 960); c.quadraticCurveTo(600, 980, 1080, 1060); c.lineTo(1080, 1240); c.lineTo(250, 1240); c.closePath(); c.fill();
      c.save(); c.strokeStyle = C.foam; c.lineWidth = 6; c.setLineDash([30, 40]); c.lineDashOffset = -u * 120; c.beginPath(); c.moveTo(330, 1050); c.quadraticCurveTo(600, 1080, 1080, 1150); c.stroke(); c.restore();
      // boat & fields
      const bx = 500 + ((u * 40) % 500); c.fillStyle = '#7a5230'; c.beginPath(); c.moveTo(bx - 60, 1120); c.lineTo(bx + 60, 1120); c.lineTo(bx + 40, 1150); c.lineTo(bx - 40, 1150); c.closePath(); c.fill();
      for (let i = 0; i < 6; i++) tree(c, 450 + i * 110, 900, .7);
      soil(c);
      label(c, 'น้ำไหลกลับสู่แม่น้ำ', 540, 200, app(su, .5), { size: 54 });
      label(c, 'คนท้ายน้ำใช้ต่อได้', 700, 1200 - 240, app(su, 4), { size: 44 });
    }
  };

  // types: 0 three types, 1 reservoir dam, 2 run-of-river ------------------------------
  T.types = function (c, u, stage, su) {
    if (stage === 0) {
      blueBg(c); soil(c);
      label(c, 'โรงไฟฟ้าพลังน้ำ 3 แบบ', 540, 220, app(su, .3), { size: 58 });
      const names = ['แบบมีอ่างเก็บน้ำ', 'แบบน้ำไหลผ่าน', 'แบบสูบกลับ'];
      names.forEach((nm, i) => { const a = app(su, 2.4 + i * .7, .5); if (card(c, 540, 470 + i * 260, 820, 200, a, ['#3aa0e8', '#5fd1c4', '#9fe870'][i])) { txt(c, String(i + 1), -320, 0, 110, C.yellow, 'KB'); txt(c, nm, 60, 4, 64); c.restore(); } });
    } else if (stage === 1) {
      sky(c, '#2c6a99', '#9cc8e3'); hills(c, 700, '#3f6a3a', 120, .006, 1);
      const g = c.createLinearGradient(0, 700, 0, 1100); g.addColorStop(0, '#3aa0e8'); g.addColorStop(1, '#14507f'); c.fillStyle = g; c.fillRect(0, 720, 640, 400);
      dam(c, 620, 680, 180, 440); c.fillStyle = '#5b4a3c'; c.fillRect(800, 1060, 280, 60);
      // valve gate
      const open = .5 + .5 * Math.sin(su * 1.2); c.fillStyle = '#2f8fd8'; c.fillRect(800, 1020, 280, 40 * open + 6);
      soil(c);
      // calendar
      if (card(c, 870, 420, 300, 260, app(su, 3), '#fff', '#f3f5f7')) { c.fillStyle = '#d9453a'; c.fillRect(-150, -130, 300, 60); txt(c, 'ตลอดทั้งปี', 0, -100, 36, '#fff');
        const m = Math.floor(su * 1.5) % 12; for (let k = 0; k < 12; k++) { c.fillStyle = k === m ? '#3aa0e8' : '#c9d2da'; c.fillRect(-120 + (k % 4) * 64, -40 + Math.floor(k / 4) * 50, 48, 36); } c.restore(); }
      label(c, '1. แบบมีอ่างเก็บน้ำ', 540, 200, app(su, .3), { size: 54 });
      label(c, 'ควบคุมการปล่อยน้ำได้', 330, 1180, app(su, 4.5), { size: 42 });
    } else {
      const season = .5 + .5 * Math.sin(su * .8);
      sky(c, '#2c6a99', '#9cc8e3'); hills(c, 820, '#3f6a3a', 100, .007, 2);
      c.fillStyle = '#2f8fd8'; const rh = 60 + 80 * season; c.fillRect(0, 1100 - rh, W, rh + 140);
      c.save(); c.strokeStyle = C.foam; c.lineWidth = 5; c.setLineDash([30, 40]); c.lineDashOffset = -u * (60 + 120 * season); c.beginPath(); c.moveTo(0, 1100 - rh / 2); c.lineTo(W, 1100 - rh / 2); c.stroke(); c.restore();
      c.fillStyle = C.concrete; c.fillRect(520, 1100 - rh - 20, 40, rh + 20);
      c.fillStyle = '#d9dde2'; c.fillRect(700, 820, 240, 180); c.fillStyle = '#3d4b58'; c.beginPath(); c.arc(820, 1000, 60, 0, PI * 2); c.fill(); turbine(c, 820, 1000, 55, u * (2 + 6 * season));
      soil(c);
      // season meter
      if (card(c, 300, 560, 420, 260, app(su, 5), '#5fd1c4')) { txt(c, 'ปริมาณน้ำ', 0, -80, 42); rr(c, -170, -20, 340, 50, 25); c.fillStyle = '#26364a'; c.fill(); rr(c, -170, -20, 340 * (.2 + .8 * season), 50, 25); c.fillStyle = '#3aa0e8'; c.fill(); txt(c, season > .5 ? 'ฤดูฝน' : 'ฤดูแล้ง', 0, 80, 40, C.yellow); c.restore(); }
      label(c, '2. แบบน้ำไหลผ่าน', 540, 200, app(su, .3), { size: 54 });
      label(c, 'กระทบธรรมชาติน้อยกว่า', 540, 1180, app(su, 3), { size: 42, edge: '#9fe870' });
    }
  };

  // thai: 0 Bhumibol dam, 1 Lam Ta Khong pumped storage --------------------------------
  T.thai = function (c, u, stage, su) {
    sky(c, '#0f3a63', '#5b9cc8'); hills(c, 820, '#2f5f3a', 200, .004, stage * 2 + 1); soil(c);
    if (stage === 0) {
      // arch dam
      c.fillStyle = '#b9c0c8'; c.beginPath(); c.moveTo(200, 760); c.quadraticCurveTo(540, 700, 880, 760); c.lineTo(820, 1180); c.quadraticCurveTo(540, 1120, 260, 1180); c.closePath(); c.fill(); c.strokeStyle = '#7f8a94'; c.lineWidth = 6; c.stroke();
      c.fillStyle = '#2f8fd8'; c.beginPath(); c.moveTo(200, 760); c.quadraticCurveTo(540, 700, 880, 760); c.lineTo(880, 720); c.quadraticCurveTo(540, 660, 200, 720); c.closePath(); c.fill();
      for (let k = 0; k < 6; k++) { c.strokeStyle = '#9aa4ad'; c.lineWidth = 3; c.beginPath(); c.moveTo(250 + k * 100, 800); c.lineTo(290 + k * 90, 1150); c.stroke(); }
      // pin
      const a = app(su, 1, .6); c.save(); c.globalAlpha = a; c.translate(540, 560 - (1 - a) * 80); c.fillStyle = '#e2463d'; c.beginPath(); c.arc(0, -60, 50, PI, 0); c.lineTo(0, 30); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -60, 20, 0, PI * 2); c.fill(); c.restore();
      label(c, 'ประเทศไทย', 540, 190, app(su, .3), { size: 52 });
      label(c, 'เขื่อนภูมิพล จ.ตาก', 540, 380, app(su, 2.5), { size: 56 });
      label(c, 'เขื่อนอเนกประสงค์แห่งแรกของไทย', 540, 1220 - 10, app(su, 6), { size: 40, edge: '#9fe870' });
    } else {
      c.fillStyle = '#2b2219'; c.fillRect(640, 560, 360, 120); c.fillStyle = C.water; c.fillRect(655, 580 - 40 * Math.sin(su * .8), 330, 100 + 40 * Math.sin(su * .8));
      c.fillStyle = C.water2; c.fillRect(60, 1040, 420, 160);
      c.save(); c.lineCap = 'round'; c.strokeStyle = '#55626e'; c.lineWidth = 40; c.beginPath(); c.moveTo(680, 660); c.lineTo(440, 1060); c.stroke(); c.restore();
      const dir = Math.sin(su * .8) > 0 ? 1 : -1; for (let i = 0; i < 8; i++) { let p = (u * .25 + i / 8) % 1; if (dir > 0) p = 1 - p; c.fillStyle = '#dff4ff'; c.beginPath(); c.arc(680 + (440 - 680) * p, 660 + (1060 - 660) * p, 9, 0, PI * 2); c.fill(); }
      label(c, 'โรงไฟฟ้าลำตะคองชลภาวัฒนา', 540, 200, app(su, .5), { size: 44 });
      label(c, 'จ.นครราชสีมา', 540, 320, app(su, 1.5), { size: 48 });
      label(c, 'แบบสูบกลับ', 270, 900, app(su, 4), { size: 46, edge: '#9fe870' });
    }
  };

  // world: 0 globe 15%, 1 Three Gorges 22,500 MW -----------------------------------------
  T.world = function (c, u, stage, su) {
    blueBg(c); stars(c, .5);
    if (stage === 0) {
      c.save(); c.translate(540, 700); c.fillStyle = '#1f6fb8'; c.beginPath(); c.arc(0, 0, 300, 0, PI * 2); c.fill(); c.clip();
      c.fillStyle = '#4c9a52'; for (let k = 0; k < 7; k++) { const x = ((k * 230 + u * 40) % 900) - 450; c.beginPath(); c.ellipse(x, -150 + (k * 97) % 300, 90 + (k * 31) % 60, 60 + (k * 17) % 50, k, 0, PI * 2); c.fill(); } c.restore();
      // pie
      const p = .15 * app(su, 2, 2); c.save(); c.translate(540, 700); c.globalAlpha = app(su, 1.5); c.fillStyle = 'rgba(255,216,58,.9)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 300, -PI / 2, -PI / 2 + p * 2 * PI); c.closePath(); c.fill(); c.restore();
      c.save(); c.globalAlpha = app(su, 2); txt(c, `${Math.round(p * 100)}%`, 540, 1110, 130, C.yellow, 'KB'); c.restore();
      label(c, 'ไฟฟ้าจากพลังน้ำทั่วโลก', 540, 230, app(su, .5), { size: 50 });
    } else {
      sky(c, '#1c4a72', '#7fb3d6'); hills(c, 650, '#2f5f3a', 140, .006, 4);
      c.fillStyle = '#3aa0e8'; c.fillRect(0, 600, W, 120);
      c.fillStyle = '#c9d0d6'; c.fillRect(0, 700, W, 260); c.strokeStyle = '#8a949e'; c.lineWidth = 4; c.strokeRect(0, 700, W, 260);
      for (let k = 0; k < 14; k++) { const x = 30 + k * 75; c.fillStyle = '#7f8a94'; c.fillRect(x, 720, 40, 70); c.fillStyle = 'rgba(230,245,255,.9)'; for (let j = 0; j < 4; j++) { const p = (u * 1.5 + j * .25 + k * .1) % 1; c.fillRect(x + 8 + Math.sin(p * 9) * 3, 790 + p * 170, 24, 24); } }
      c.fillStyle = '#2f8fd8'; c.fillRect(0, 960, W, 280); waves(c, 980, 0, W, u, '#4fb3ff', 10); soil(c);
      const mw = Math.round(22500 * app(su, 2, 4) / 100) * 100;
      if (card(c, 540, 330, 760, 220, app(su, 1.5))) { txt(c, `${mw.toLocaleString('en-US')} MW`, 0, 0, 100, C.yellow, 'KB'); c.restore(); }
      label(c, 'เขื่อนสามผา ประเทศจีน', 540, 140, app(su, .4), { size: 50 });
      label(c, 'ใหญ่ที่สุดในโลก', 540, 1110, app(su, 3.5), { size: 48 });
    }
  };

  // pros: 0 renewable, 1 no burning, 2 fast start & long life, 3 farming & flood control --
  T.pros = function (c, u, stage, su) {
    sky(c, '#0d3a2a', '#1f6a4a'); soil(c);
    label(c, 'ข้อดี', 540, 140, 1, { size: 52, edge: '#9fe870' });
    if (stage === 0) {
      c.save(); c.translate(540, 680); c.rotate(u * .8); c.strokeStyle = '#9fe870'; c.lineWidth = 34; for (let k = 0; k < 3; k++) { c.rotate(2.094); c.beginPath(); c.arc(0, 0, 230, 0, 1.6); c.stroke(); c.fillStyle = '#9fe870'; c.beginPath(); const ax = Math.cos(1.6) * 230, ay = Math.sin(1.6) * 230; c.moveTo(ax + 50, ay - 10); c.lineTo(ax - 40, ay - 40); c.lineTo(ax - 20, ay + 50); c.closePath(); c.fill(); } c.restore();
      c.save(); c.translate(540, 680); c.fillStyle = '#4fb3ff'; c.beginPath(); c.moveTo(0, -110); c.bezierCurveTo(60, -30, 85, 10, 85, 40); c.arc(0, 40, 85, 0, PI); c.bezierCurveTo(-85, 10, -60, -30, 0, -110); c.fill(); c.restore();
      label(c, 'พลังงานสีเขียว', 540, 300, app(su, .5), { size: 56 });
      label(c, '1. พลังงานหมุนเวียน ใช้แล้วไม่หมด', 540, 1060, app(su, 3.5), { size: 44 });
    } else if (stage === 1) {
      // factory with smoke, crossed out
      c.fillStyle = '#5a5f66'; c.fillRect(140, 700, 300, 260); c.fillRect(330, 480, 60, 230);
      for (let k = 0; k < 6; k++) { const p = (u * .35 + k / 6) % 1; c.fillStyle = `rgba(80,80,80,${.7 * (1 - p)})`; c.beginPath(); c.arc(360 + p * 80, 460 - p * 260, 30 + p * 60, 0, PI * 2); c.fill(); }
      const x = app(su, 1.5, .5); c.save(); c.strokeStyle = '#e2463d'; c.lineWidth = 26; c.lineCap = 'round'; c.globalAlpha = x; c.beginPath(); c.moveTo(110, 400); c.lineTo(110 + 360 * x, 400 + 600 * x); c.moveTo(470, 400); c.lineTo(470 - 360 * x, 400 + 600 * x); c.stroke(); c.restore();
      // clean dam
      c.save(); c.globalAlpha = app(su, 3); dam(c, 640, 600, 220, 360); c.fillStyle = '#3aa0e8'; c.fillRect(560, 640, 80, 320); c.restore();
      label(c, '2. ไม่ต้องเผาเชื้อเพลิง', 540, 300, app(su, .4), { size: 50 });
      label(c, 'แทบไม่ปล่อยก๊าซเรือนกระจก', 540, 1080, app(su, 4), { size: 44 });
    } else if (stage === 2) {
      // gauge
      const v = su < 1 ? 0 : ease((su - 1) / 1.2);
      c.save(); c.translate(540, 760); c.fillStyle = '#e9edf0'; c.beginPath(); c.arc(0, 0, 260, PI, 0); c.fill(); c.lineWidth = 30; c.strokeStyle = '#9fe870'; c.beginPath(); c.arc(0, 0, 230, PI, PI + v * PI); c.stroke();
      c.strokeStyle = '#222'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(PI + v * PI) * 200, Math.sin(PI + v * PI) * 200); c.stroke(); c.restore();
      label(c, '3. เดินเครื่องได้รวดเร็ว ในไม่กี่นาที', 540, 300, app(su, .4), { size: 44 });
      const yrs = Math.round(50 * app(su, 6, 3));
      if (card(c, 540, 1040, 640, 160, app(su, 6), '#9fe870')) { txt(c, `ใช้งานได้ ${yrs} ปี+`, 0, 4, 60); c.restore(); }
    } else {
      sky(c, '#2c6a99', '#9cc8e3');
      // rice fields with canal
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { c.fillStyle = (i + j) % 2 ? '#7fbf4a' : '#6aae3a'; c.fillRect(i * 270, 760 + j * 160, 265, 155); for (let k = 0; k < 8; k++) { c.strokeStyle = '#4d8a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(i * 270 + 20 + k * 30, 770 + j * 160 + 140); c.lineTo(i * 270 + 25 + k * 30 + Math.sin(u * 2 + k) * 4, 770 + j * 160 + 100); c.stroke(); } }
      c.fillStyle = '#2f8fd8'; c.fillRect(0, 900, W, 30); c.save(); c.strokeStyle = C.foam; c.lineWidth = 4; c.setLineDash([20, 30]); c.lineDashOffset = -u * 80; c.beginPath(); c.moveTo(0, 915); c.lineTo(W, 915); c.stroke(); c.restore();
      soil(c);
      // shield
      if (card(c, 820, 460, 360, 240, app(su, 3.5), '#4fb3ff')) { c.fillStyle = '#4fb3ff'; c.beginPath(); c.moveTo(-60, -80); c.lineTo(60, -80); c.lineTo(60, 0); c.quadraticCurveTo(0, 80, 0, 80); c.quadraticCurveTo(-60, 40, -60, 0); c.closePath(); c.fill(); txt(c, 'กันน้ำท่วม', 0, 95, 36); c.restore(); }
      label(c, 'น้ำเพื่อการเกษตร', 300, 460, app(su, .8), { size: 48 });
    }
  };

  // cons: 0 cost & time, 1 flooding & relocation, 2 fish blocked & drought, 3 fish ladder & small hydro, 4 village micro-hydro
  T.cons = function (c, u, stage, su) {
    if (stage < 4) { sky(c, '#3a1d1d', '#6a3030'); label(c, stage < 3 ? 'ข้อเสีย' : 'ทางแก้', 540, 140, 1, { size: 52, edge: stage < 3 ? '#ff7a6a' : '#9fe870' }); }
    if (stage === 0) {
      soil(c); const n = Math.floor(12 * app(su, .5, 4));
      for (let k = 0; k < n; k++) coin(c, 360 + (k % 2) * 40, 1100 - k * 30);
      for (let k = 0; k < Math.max(0, n - 3); k++) coin(c, 560, 1100 - k * 30);
      if (card(c, 820, 600, 300, 280, app(su, 3.5), '#fff', '#f3f5f7')) { c.fillStyle = '#d9453a'; c.fillRect(-150, -140, 300, 70); const yr = 1 + Math.floor((su - 3.5) * 1.4); txt(c, 'ปี', 0, -104, 40, '#fff'); txt(c, String(Math.max(1, Math.min(8, yr))), 0, 30, 120, '#222', 'KB'); c.restore(); }
      label(c, 'เงินลงทุนสูงมาก', 460, 400, app(su, 1), { size: 52 });
      label(c, 'ก่อสร้างหลายปี', 820, 820, app(su, 4), { size: 42 });
    } else if (stage === 1) {
      sky(c, '#2a3d52', '#5c7a96');
      const lv = .5 * ease(su / 5); hills(c, 760, '#3f6a3a', 60, .01, 1);
      for (let i = 0; i < 7; i++) tree(c, 90 + i * 150, 950, 1, 1);
      house(c, 820, 1010, 1, 0);
      c.fillStyle = 'rgba(47,143,216,.85)'; c.fillRect(0, 1100 - 420 * lv, W, 420 * lv + 140);
      soil(c);
      // family walking away
      const fx = 560 + 330 * app(su, 5, 4); c.fillStyle = '#1a1a1a'; for (let k = 0; k < 3; k++) { const hx = fx + k * 60, bob = Math.abs(Math.sin(u * 6 + k)) * 6; c.beginPath(); c.arc(hx, 610 - bob, 18 - k * 3, 0, PI * 2); c.fill(); c.fillRect(hx - 15 + k * 2, 630 - bob, 30 - k * 5, 70 - k * 10); }
      label(c, 'น้ำท่วมป่าไม้', 540, 260, app(su, .6), { size: 52, edge: '#ff7a6a' });
      label(c, 'ชาวบ้านต้องย้ายถิ่นฐาน', 540, 380, app(su, 5), { size: 46, edge: '#ff7a6a' });
    } else if (stage === 2) {
      sky(c, '#0b2440', '#2a6a96');
      const dry = app(su, 5, 3); const top = 560 + 300 * dry;
      c.fillStyle = '#2f8fd8'; c.fillRect(0, top, 560, 1240 - top); dam(c, 540, 500, 160, 740); c.fillStyle = '#2f8fd8'; c.fillRect(700, 1080, 380, 160);
      for (let k = 0; k < 4; k++) { const p = (u * .4 + k * .25) % 1; const x = 1020 - p * 300; fish(c, Math.max(735, x), 1150 - k * 18, .8, true); }
      sun(c, 200, 330, 70, u, dry);
      soil(c);
      label(c, 'ขวางทางปลาวางไข่', 860, 960, app(su, 1), { size: 44, edge: '#ff7a6a' });
      label(c, 'ฝนแล้ง = ผลิตไฟได้น้อย', 400, 1300 - 120, app(su, 5.5), { size: 44, edge: '#ff7a6a' });
    } else if (stage === 3) {
      sky(c, '#0d3a2a', '#1f6a4a');
      // ladder steps
      for (let k = 0; k < 7; k++) { const x = 120 + k * 120, y = 1150 - k * 80; c.fillStyle = '#9aa4ad'; c.fillRect(x, y, 120, 1240 - y); c.fillStyle = '#3aa0e8'; c.fillRect(x + 6, y - 20, 108, 26); }
      soil(c);
      for (let k = 0; k < 3; k++) { const p = (u * .25 + k / 3) % 1, s = Math.floor(p * 7), f = p * 7 - s, x = 180 + s * 120 + f * 120, y = 1130 - s * 80 - Math.sin(f * PI) * 90 - f * 80; fish(c, x, y, .7, false); }
      label(c, 'บันไดปลา', 540, 300, app(su, .6), { size: 56, edge: '#9fe870' });
      label(c, 'โรงไฟฟ้าพลังน้ำขนาดเล็ก', 540, 430, app(su, 5), { size: 44, edge: '#9fe870' });
    } else {
      sky(c, '#0a1a30', '#2a4a6a'); stars(c, .6); hills(c, 900, '#1f3a2a', 220, .004, 3);
      // stream
      c.fillStyle = '#2f8fd8'; c.beginPath(); c.moveTo(560, 600); c.quadraticCurveTo(460, 900, 620, 1240); c.lineTo(720, 1240); c.quadraticCurveTo(560, 900, 640, 600); c.closePath(); c.fill();
      c.fillStyle = '#3d4b58'; c.beginPath(); c.arc(560, 980, 58, 0, PI * 2); c.fill(); turbine(c, 560, 980, 52, u * 4);
      const lit = app(su, 3, 2); [[180, 820], [320, 900], [200, 1040], [820, 860], [930, 980], [800, 1080]].forEach(([x, y], i) => house(c, x, y, .8, app(su, 3 + i * .3, .5), '#6b3a2a'));
      c.save(); c.strokeStyle = `rgba(255,216,58,${lit})`; c.lineWidth = 4; c.setLineDash([12, 10]); c.lineDashOffset = u * 40; c.beginPath(); c.moveTo(560, 980); c.lineTo(320, 880); c.moveTo(560, 980); c.lineTo(820, 840); c.stroke(); c.restore();
      soil(c);
      label(c, 'หมู่บ้านบนดอย', 540, 220, app(su, .5), { size: 52 });
      label(c, 'กังหันน้ำขนาดเล็ก', 560, 1150, app(su, 2), { size: 44 });
    }
  };

  // quiz ------------------------------------------------------------------------------------------
  T.quiz = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); soil(c);
    label(c, 'คำถามท้ายบท', 540, 160, 1, { size: 50 });
    if (card(c, 540, 450, 900, 300, app(su, .4), C.yellow)) { txt(c, 'พลังงานศักย์ของน้ำหลังเขื่อน', 0, -50, 52); txt(c, 'ขึ้นอยู่กับอะไรบ้าง?', 0, 40, 60, C.yellow); c.restore(); }
    const opts = [['ความสูง', true], ['สีของน้ำ', false], ['ปริมาณน้ำ', true], ['อุณหภูมิอากาศ', false]];
    opts.forEach(([o, ok], i) => { const x = i % 2 ? 790 : 290, y = 780 + Math.floor(i / 2) * 210, a = app(su, 1.5 + i * .3, .4), rev = su > 6.2;
      if (card(c, x, y, 460, 170, a, rev ? (ok ? '#9fe870' : '#555') : '#7cc6ff', rev && ok ? 'rgba(40,90,40,.95)' : 'rgba(10,22,40,.92)')) { c.globalAlpha *= rev && !ok ? .45 : 1; txt(c, o, 0, 4, 52); if (rev && ok) txt(c, '✓', 180, 0, 70, '#9fe870', 'KB'); c.restore(); } });
  };

  // end: journey of a water drop ------------------------------------------------------------------
  T.end = function (c, u, stage, su) {
    const p = cl(su / 8.5);
    sky(c, '#0a1a30', '#2a5a8a'); sun(c, 180, 300, 70, u, 1);
    hills(c, 1000, '#2f5f3a', 0, 0, 0);
    c.fillStyle = '#5b4a3c'; c.beginPath(); c.moveTo(380, 1000); c.lineTo(600, 600); c.lineTo(820, 1000); c.closePath(); c.fill();
    cloud(c, 540, 420, 1, 1); house(c, 900, 940, 1.1, app(su, 7.5, .5));
    soil(c);
    // path: sun -> cloud -> mountain -> house
    const pts = [[180, 300], [540, 420], [600, 640], [700, 900], [900, 920]];
    c.save(); c.strokeStyle = 'rgba(255,216,58,.5)'; c.lineWidth = 6; c.setLineDash([16, 14]); c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); c.restore();
    const segs = pts.length - 1, f = p * segs, i = Math.min(segs - 1, Math.floor(f)), k = f - i;
    const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
    c.save(); c.translate(x, y); c.fillStyle = '#7cd0ff'; c.beginPath(); c.moveTo(0, -40); c.bezierCurveTo(22, -10, 32, 5, 32, 16); c.arc(0, 16, 32, 0, PI); c.bezierCurveTo(-32, 5, -22, -10, 0, -40); c.fill(); c.restore();
    if (su > 7.5) { const g = c.createRadialGradient(900, 920, 10, 900, 920, 400); g.addColorStop(0, `rgba(255,220,120,${.6 * app(su, 7.5, 1)})`); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(500, 520, 800, 800); }
    label(c, 'แสงสว่างในบ้านของคุณ', 540, 1150, app(su, 8), { size: 50 });
  };
})();
