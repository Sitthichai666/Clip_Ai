// Shared thermal power-plant cutaway (boiler or geothermal well -> steam -> turbine -> generator -> condenser), plus steam / flame helpers.
(function () {
  const { W, H, PI, C, cl, ease, app, rr, label, arrow } = window.TK;
  const { gear, bolt } = window.SK;
  function flame(c, x, y, w, h, u, a = 1) {
    if (a <= 0) return; c.save(); c.globalAlpha *= a;
    for (let k = 0; k < 7; k++) { const fx = x - w / 2 + (k + .5) * w / 7, fh = h * (.6 + .4 * Math.abs(Math.sin(u * 7 + k * 1.7)));
      const g = c.createLinearGradient(0, y, 0, y - fh); g.addColorStop(0, '#ff5a1a'); g.addColorStop(.5, '#ffb02e'); g.addColorStop(1, 'rgba(255,230,120,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(fx - w / 12, y); c.quadraticCurveTo(fx - w / 14, y - fh * .6, fx + Math.sin(u * 5 + k) * 8, y - fh); c.quadraticCurveTo(fx + w / 14, y - fh * .6, fx + w / 12, y); c.fill(); }
    c.restore();
  }
  function steam(c, x, y, u, a = 1, n = 5, rise = 220, spread = 60) {
    if (a <= 0) return; c.save();
    for (let k = 0; k < n; k++) { const p = (u * .35 + k / n) % 1; c.globalAlpha = a * .55 * Math.sin(p * PI); c.fillStyle = '#f2f5f8'; c.beginPath(); c.arc(x + Math.sin(k * 2.3 + u) * spread * p, y - rise * p, 20 + 40 * p, 0, PI * 2); c.fill(); }
    c.restore();
  }
  function pipe(c, pts, col, w = 22) { c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = '#55626e'; c.lineWidth = w + 10; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.restore(); }
  function flow(c, pts, u, n, sp, col, r = 8) {
    let L = 0; const seg = []; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
    for (let k = 0; k < n; k++) { let s = (((u * sp + k / n) % 1) + 1) % 1 * L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const q = s / seg[i]; c.fillStyle = col; c.beginPath(); c.arc(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q, r, 0, PI * 2); c.fill(); break; } s -= seg[i]; } }
  }
  function glow(c, x, y, w, h, on) { if (on <= 0) return; c.save(); c.globalAlpha = on * .8; c.shadowColor = C.yellow; c.shadowBlur = 40; c.strokeStyle = C.yellow; c.lineWidth = 8; rr(c, x, y, w, h, 18); c.stroke(); c.restore(); }
  // o: { src: 'furnace' | 'well', hi: part name, cool: 'condenser' | 'tower', sp: turbine speed }
  function plant(c, u, o = {}) {
    const hi = o.hi || '', sp = o.sp == null ? 1 : o.sp, H1 = k => hi === k ? 1 : 0;
    // boiler / source
    if (o.src !== 'well') {
      c.fillStyle = '#6f7a84'; rr(c, 300, 520, 230, 620, 18); c.fill(); c.fillStyle = '#2a1a10'; rr(c, 320, 900, 190, 220, 12); c.fill();
      flame(c, 415, 1110, 170, 190, u, 1);
      c.strokeStyle = '#9fd3ff'; c.lineWidth = 8; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(340 + k * 50, 880); c.lineTo(340 + k * 50, 600); c.stroke(); }
      c.fillStyle = '#c9d2dc'; rr(c, 320, 540, 190, 70, 30); c.fill();
      glow(c, 296, 516, 238, 628, H1('boiler') || H1('fire'));
      // fuel pile + conveyor
      c.fillStyle = '#c9a050'; c.beginPath(); c.moveTo(40, 1200); c.quadraticCurveTo(150, 1010, 270, 1200); c.fill(); c.fillStyle = '#a8803a'; for (let k = 0; k < 30; k++) c.fillRect(60 + (k * 37) % 190, 1100 + (k * 23) % 90, 8, 4);
      c.strokeStyle = '#3a3f46'; c.lineWidth = 16; c.beginPath(); c.moveTo(170, 1080); c.lineTo(310, 960); c.stroke();
      for (let k = 0; k < 4; k++) { const p = (u * .4 + k / 4) % 1; c.fillStyle = '#d9b060'; c.fillRect(170 + 140 * p - 10, 1068 - 120 * p - 10, 20, 14); }
      glow(c, 30, 950, 300, 260, H1('fuel'));
      // ash bin
      c.fillStyle = '#8a8a8a'; rr(c, 340, 1150, 150, 60, 10); c.fill(); c.fillStyle = '#5a5a5a'; for (let k = 0; k < 8; k++) c.fillRect(350 + k * 17, 1160, 10, 10);
      glow(c, 330, 1140, 170, 80, H1('ash'));
    }
    // steam pipe to turbine
    const sx = o.src === 'well' ? 300 : 415;
    pipe(c, [[sx, 540], [sx, 470], [610, 470], [610, 500]], '#e8eef4');
    if (sp > 0) flow(c, [[sx, 540], [sx, 470], [610, 470], [610, 500]], u, 6, .6 * sp, 'rgba(255,255,255,.95)', 7);
    glow(c, sx - 30, 440, 640 - sx + 30, 70, H1('steam'));
    // turbine
    c.fillStyle = '#9aa4ad'; c.beginPath(); c.moveTo(600, 500); c.lineTo(760, 460); c.lineTo(760, 640); c.lineTo(600, 600); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.moveTo(600, 500); c.lineTo(760, 460); c.lineTo(760, 640); c.lineTo(600, 600); c.closePath(); c.clip(); c.strokeStyle = '#d9dde2'; c.lineWidth = 6; for (let k = 0; k < 9; k++) { const x = 600 + ((k * 22 + u * 260 * sp) % 180); c.beginPath(); c.moveTo(x, 450); c.lineTo(x, 660); c.stroke(); } c.restore();
    glow(c, 590, 450, 180, 200, H1('turbine'));
    // shaft + generator
    c.fillStyle = sp > 0 ? C.yellow : '#9aa4ad'; c.fillRect(760, 535, 60, 30);
    c.fillStyle = '#3a6fe0'; rr(c, 820, 470, 170, 160, 20); c.fill(); gear(c, 905, 550, 40, u * 4 * sp, '#c9d2dc');
    glow(c, 810, 460, 190, 180, H1('gen'));
    if (o.out !== false) { c.save(); c.globalAlpha = sp > 0 ? 1 : .3; bolt(c, 905, 380, .7); c.restore(); }
    // exhaust to condenser / cooling tower
    pipe(c, [[700, 640], [700, 760]], '#cfe6f5', 18);
    if (o.cool === 'tower') {
      c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(760, 1150); c.quadraticCurveTo(800, 900, 760, 780); c.lineTo(980, 780); c.quadraticCurveTo(940, 900, 980, 1150); c.closePath(); c.fill();
      steam(c, 870, 790, u, 1, 6, 260, 50); pipe(c, [[700, 760], [700, 1000], [770, 1000]], '#cfe6f5', 18);
      glow(c, 750, 770, 240, 390, H1('cond'));
    } else {
      c.fillStyle = '#7d8fa8'; rr(c, 620, 760, 180, 120, 16); c.fill(); c.strokeStyle = '#7cc6ff'; c.lineWidth = 6; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(640, 780 + k * 26); c.lineTo(780, 780 + k * 26); c.stroke(); }
      glow(c, 610, 750, 200, 140, H1('cond'));
      if (o.src !== 'well') { pipe(c, [[620, 860], [560, 860], [560, 800], [530, 800]], '#7cc6ff', 16); if (sp > 0) flow(c, [[620, 860], [560, 860], [560, 800], [530, 800]], u, 3, .5, '#dff4ff', 6); }
    }
  }
  window.PK = { plant, flame, steam, pipe, flow, glow };
})();
