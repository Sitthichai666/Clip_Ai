// Solar-energy explainer animations. Same conventions as toon.js: TOON[name](ctx, u, stage, su)
// u = seconds since the group began, su = seconds since this scene began, window.DUR = this scene's length.
(function () {
  const { W, H, PI, C, cl, ease, app, rr, label, arrow, sky, sun, moon, stars, cloud, waves, bulb, soil } = window.TK;
  const T = window.TOON;
  const D = () => window.DUR || 9;               // current scene length
  const at = f => f * D();                        // time at fraction f of the scene
  const BL = '#1d3f8f', BL2 = '#2d5fc4', SIL = '#c9d2dc', NCOL = '#4f8cff', PCOL = '#ff6f7d', GRN = '#9fe870', ORG = '#ff9f2e';
  const txt = (c, s, x, y, size, col = '#fff', font = 'K', align = 'center') => { c.font = `${size}px ${font}`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  function card(c, x, y, w, h, a, edge = C.yellow, fill = 'rgba(10,22,40,.92)') {
    if (a <= 0) return false; c.save(); c.globalAlpha *= a; c.translate(x, y + (1 - a) * 40);
    rr(c, -w / 2, -h / 2, w, h, 36); c.fillStyle = fill; c.fill(); c.lineWidth = 6; c.strokeStyle = edge; c.stroke(); return true;
  }
  const dayBg = c => sky(c, '#2a6fb8', '#9fd0f0');
  const blueBg = c => sky(c, '#0b1f36', '#1c4a72');
  const nightBg = c => { sky(c, '#050b1c', '#16294a'); stars(c, 1); };
  const spaceBg = c => { sky(c, '#02050d', '#0b1630'); stars(c, 1); };
  function ground(c, y, col = '#4f9a4a', col2 = '#2f6a34') { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, col); g.addColorStop(.25, col2); g.addColorStop(1, '#0c1a10'); c.fillStyle = g; c.fillRect(0, y, W, H - y); }
  function hills(c, y, col, amp, f, ph) { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 20) c.lineTo(x, y - Math.abs(Math.sin(x * f + ph)) * amp); c.lineTo(W, H); c.closePath(); c.fill(); }
  // a flat solar panel w x h with r x k cells, drawn at the current transform; gl = glint position 0..1 (or <0 for none)
  function panel(c, x, y, w, h, r = 6, k = 10, gl = -1) {
    c.save(); c.translate(x, y);
    c.fillStyle = SIL; rr(c, -w / 2 - 8, -h / 2 - 8, w + 16, h + 16, 8); c.fill();
    const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, '#2a56b8'); g.addColorStop(1, '#122f72'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
    c.strokeStyle = 'rgba(200,220,255,.55)'; c.lineWidth = Math.max(1.5, w / 260);
    for (let i = 1; i < k; i++) { c.beginPath(); c.moveTo(-w / 2 + w * i / k, -h / 2); c.lineTo(-w / 2 + w * i / k, h / 2); c.stroke(); }
    for (let j = 1; j < r; j++) { c.beginPath(); c.moveTo(-w / 2, -h / 2 + h * j / r); c.lineTo(w / 2, -h / 2 + h * j / r); c.stroke(); }
    if (gl >= 0 && gl <= 1) { c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); const gx = -w / 2 - h + (w + 2 * h) * gl;
      const gg = c.createLinearGradient(gx - 60, 0, gx + 60, 0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,255,255,.55)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gg; c.beginPath(); c.moveTo(gx - 60, -h / 2); c.lineTo(gx + 60, -h / 2); c.lineTo(gx + 60 - h * .6, h / 2); c.lineTo(gx - 60 - h * .6, h / 2); c.closePath(); c.fill(); c.restore(); }
    c.restore();
  }
  // panel seen at an angle (tilted toward the viewer)
  function tilted(c, x, y, w, h, r, k, gl, sk = -.35, sq = .55) { c.save(); c.translate(x, y); c.transform(1, 0, sk, sq, 0, 0); panel(c, 0, 0, w, h, r, k, gl); c.restore(); }
  function house(c, x, y, s, lit, pv = 1, gl = -1, roof = '#a8432f') {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#ece4d2'; c.fillRect(-90, -70, 180, 130);
    c.fillStyle = roof; c.beginPath(); c.moveTo(-115, -62); c.lineTo(0, -150); c.lineTo(115, -62); c.closePath(); c.fill();
    if (pv) { c.save(); c.beginPath(); c.moveTo(-95, -72); c.lineTo(-10, -138); c.lineTo(-10, -112); c.lineTo(-70, -66); c.closePath(); c.fillStyle = '#1f4aa8'; c.fill(); c.strokeStyle = '#cfd8e2'; c.lineWidth = 3; c.stroke();
      c.strokeStyle = 'rgba(200,220,255,.6)'; c.lineWidth = 1.5; for (let i = 1; i < 4; i++) { const f = i / 4; c.beginPath(); c.moveTo(-95 + 85 * f, -72 - 66 * f); c.lineTo(-70 + 60 * f, -66 - 46 * f); c.stroke(); }
      if (gl >= 0) { c.globalAlpha = Math.sin(gl * PI) * .9; c.fillStyle = '#fff'; c.beginPath(); c.arc(-95 + 85 * gl, -72 - 66 * gl + 8, 7, 0, PI * 2); c.fill(); } c.restore(); }
    c.fillStyle = lit > 0 ? `rgba(255,${200 + 30 * lit},${90 + 40 * lit},${.35 + .65 * lit})` : '#34404c'; c.fillRect(-62, -40, 44, 44); c.fillRect(18, -40, 44, 44);
    c.fillStyle = '#6b4a2e'; c.fillRect(-16, 8, 32, 52); c.restore();
  }
  function photon(c, x, y, r = 12, a = 1, ang = PI / 2) {
    if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(ang - PI / 2);
    c.strokeStyle = 'rgba(255,220,90,.75)'; c.lineWidth = 4; c.beginPath(); for (let k = 0; k <= 16; k++) c.lineTo(Math.sin(k * .9) * 7, -k * 5 - r); c.stroke();
    const g = c.createRadialGradient(0, 0, 1, 0, 0, r * 2.4); g.addColorStop(0, 'rgba(255,240,150,.9)'); g.addColorStop(1, 'rgba(255,220,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 2.4, 0, PI * 2); c.fill();
    c.fillStyle = '#ffe066'; c.beginPath(); c.arc(0, 0, r, 0, PI * 2); c.fill(); c.restore();
  }
  function electron(c, x, y, r = 16, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.fillStyle = '#e8f2ff'; c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.fill(); c.lineWidth = 4; c.strokeStyle = NCOL; c.stroke(); c.strokeStyle = '#1c3d8a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - r * .5, y); c.lineTo(x + r * .5, y); c.stroke(); c.restore(); }
  function hole(c, x, y, r = 16, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.setLineDash([6, 5]); c.lineWidth = 4; c.strokeStyle = '#ffd0d5'; c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.stroke(); c.setLineDash([]); c.strokeStyle = '#ffd0d5'; c.beginPath(); c.moveTo(x - r * .5, y); c.lineTo(x + r * .5, y); c.moveTo(x, y - r * .5); c.lineTo(x, y + r * .5); c.stroke(); c.restore(); }
  function poly(c, pts) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); }
  function along(pts, p) { let L = 0; const seg = []; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
    let s = ((p % 1) + 1) % 1 * L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const q = s / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q]; } s -= seg[i]; } return pts[pts.length - 1]; }
  function wire(c, pts, u, n, sp, col = C.yellow, a = 1, wc = '#8d98a4', dot = 'e') {
    if (a <= 0) return; c.save(); c.globalAlpha *= a; c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = wc; c.lineWidth = 12; poly(c, pts); c.stroke(); c.strokeStyle = '#c87a3a'; c.lineWidth = 5; poly(c, pts); c.stroke(); c.restore();
    for (let i = 0; i < n; i++) { const [x, y] = along(pts, u * sp + i / n); if (dot === 'e') electron(c, x, y, 11, a); else { c.save(); c.globalAlpha *= a; c.fillStyle = col; c.beginPath(); c.arc(x, y, 9, 0, PI * 2); c.fill(); c.restore(); } }
  }
  function bolt(c, x, y, s, col = C.yellow) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(10, -65); c.lineTo(-35, 8); c.lineTo(-2, 8); c.lineTo(-14, 65); c.lineTo(38, -12); c.lineTo(4, -12); c.closePath(); c.fill(); c.restore(); }
  function rays(c, x, y, x2, y2, n, u, a = 1, spread = 160) {
    if (a <= 0) return; const ang = Math.atan2(y2 - y, x2 - x), L = Math.hypot(x2 - x, y2 - y), nx = -Math.sin(ang), ny = Math.cos(ang);
    for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) / Math.max(1, n - 1) * spread, p = (u * .5 + i * .37) % 1;
      photon(c, x + Math.cos(ang) * L * p + nx * o, y + Math.sin(ang) * L * p + ny * o, 10, a * Math.min(1, p * 5, (1 - p) * 5), ang); }
  }
  function wave(c, x, y, w, amp, kind, u, col, a = 1) { // kind: 'dc' flat, 'ac' sine
    if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
    c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath();
    for (let i = 0; i <= 60; i++) { const xx = x + w * i / 60, yy = kind === 'dc' ? y - amp : y - amp * Math.sin(i / 60 * PI * 4 - u * 5); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore();
  }
  function gear(c, x, y, r, ang, col) { c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col; for (let k = 0; k < 8; k++) { c.rotate(PI / 4); c.fillRect(-r * .22, -r * 1.25, r * .44, r * .5); } c.beginPath(); c.arc(0, 0, r, 0, PI * 2); c.fill(); c.fillStyle = '#0a1628'; c.beginPath(); c.arc(0, 0, r * .35, 0, PI * 2); c.fill(); c.restore(); }
  function cross(c, x, y, r, a = 1, col = '#ff5a5a') { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); c.stroke(); c.restore(); }
  function year(c, s, x, y, a, size = 150) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 30; txt(c, s, x, y + (1 - a) * 30, size, '#ffe7a8', 'KB'); c.restore(); }
  function globe(c, x, y, r, u) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.clip();
    const g = c.createRadialGradient(x - r * .4, y - r * .4, r * .1, x, y, r); g.addColorStop(0, '#4fa9f0'); g.addColorStop(1, '#13457e'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    c.fillStyle = '#4c9a4f'; for (let i = 0; i < 6; i++) { const cx = x + ((i * 0.37 + u * .03) % 1.4 - .7) * r * 2.2, cy = y + (i % 3 - 1) * r * .45; c.beginPath(); c.ellipse(cx, cy, r * .32, r * .2, i, 0, PI * 2); c.fill(); }
    c.restore(); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.stroke();
  }
  function battery(c, x, y, s, f, col = GRN) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -70, -120, 140, 240, 20); c.fillStyle = 'rgba(10,22,40,.92)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke(); c.fillStyle = col; c.fillRect(-28, -142, 56, 22); c.fillRect(-52, 100 - 200 * f, 104, 200 * f); c.restore(); }
  function pylon(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#b9c3cc'; c.lineWidth = 6; c.beginPath(); c.moveTo(-40, 0); c.lineTo(0, -260); c.lineTo(40, 0); c.moveTo(-60, -200); c.lineTo(60, -200); c.moveTo(-45, -150); c.lineTo(45, -150); c.moveTo(-30, -100); c.lineTo(25, -50); c.moveTo(30, -100); c.lineTo(-25, -50); c.stroke(); c.restore(); }

  // ───────────────────────── intro: 0 sunrise over rooftops, 1 panel → bulb, 2 title
  T.sIntro = function (c, u, stage, su) {
    if (stage === 0) {
      const d = app(su, .3, 5);
      sky(c, '#060d22', '#1b2b4f'); c.save(); c.globalAlpha = d; sky(c, '#3f7fc4', '#ffc58a'); c.restore(); stars(c, 1 - d);
      const sy = 1150 - 560 * ease(su / 6); sun(c, 760, sy, 90, u, 1);
      hills(c, 1000, '#36603f', 60, .006, 1.3); ground(c, 1130, '#5a9a4c', '#35683a');
      const hs = [[140, 1150, .95], [380, 1120, .8], [610, 1160, 1.0], [860, 1125, .85]];
      hs.forEach(([x, y, s], i) => { const on = app(su, 3 + i * .5, .6); house(c, x, y, s, .25 * d, 1, ((su - 2.5 - i * .4) % 3) / 1.2); if (on > 0) for (let k = 0; k < 3; k++) { const p = (u * .5 + k / 3) % 1; c.fillStyle = `rgba(255,224,102,${on * (1 - p)})`; c.beginPath(); c.arc(x - 50 * s, y - 110 * s - 40 * p, 7, 0, PI * 2); c.fill(); } });
      label(c, 'ผลิตไฟฟ้า', 540, 380, app(su, at(.3)), { size: 56 });
      label(c, 'ไม่มีควัน ไม่มีเสียง', 540, 500, app(su, at(.7)), { size: 46, edge: GRN });
    } else if (stage === 1) {
      dayBg(c); sun(c, 160, 230, 80, u, 1);
      rays(c, 200, 270, 520, 640, 6, u, 1, 260);
      tilted(c, 540, 700, 760, 480, 6, 10, ((su * .35) % 1.6), -.25, .62);
      ground(c, 1120);
      const on = app(su, at(.45), .6);
      wire(c, [[860, 860], [900, 980], [700, 980]], u, 4, .4, C.yellow, app(su, at(.3), .5));
      if (on > 0) { const g = c.createRadialGradient(560, 1000, 10, 560, 1000, 260); g.addColorStop(0, `rgba(255,230,120,${.5 * on})`); g.addColorStop(1, 'rgba(255,230,120,0)'); c.fillStyle = g; c.fillRect(300, 740, 520, 520); }
      bulb(c, 600, 980, on);
      label(c, 'แสงแดด → ไฟฟ้า', 540, 160, app(su, at(.25)), { size: 54 });
      const ga = app(su, at(.62)); if (ga > 0) { c.save(); c.globalAlpha = ga; gear(c, 230, 1030, 56, 0, '#c9d2dc'); c.restore(); cross(c, 230, 1030, 70, ga); label(c, 'ไม่มีชิ้นส่วนหมุน', 260, 1170, ga, { size: 40, edge: '#ff7a7a' }); }
    } else {
      blueBg(c); sun(c, 540, 520, 150, u, app(su, .1, 1));
      for (let i = 0; i < 5; i++) tilted(c, 140 + i * 200, 1080 + (i % 2) * 20, 170, 110, 3, 5, ((u * .4 + i * .2) % 1.6), -.3, .6);
      const a = app(su, .5, .8); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30;
      txt(c, 'พลังงาน', 540, 760 + (1 - a) * 40, 120, '#fff', 'KB'); txt(c, 'แสงอาทิตย์', 540, 900 + (1 - a) * 40, 130, C.yellow, 'KB'); c.restore();
      label(c, 'Solar Energy', 540, 1010, app(su, 1.6), { size: 40 });
    }
  };

  // ───────────────────────── sun: 0 fusion, 1 light travels, 2 one hour = one year, 3 heat vs electricity
  T.sSun = function (c, u, stage, su) {
    if (stage === 0) {
      spaceBg(c);
      const x = 540, y = 560, r = 330; const g = c.createRadialGradient(x, y, r * .2, x, y, r * 1.6); g.addColorStop(0, 'rgba(255,200,80,.5)'); g.addColorStop(1, 'rgba(255,140,30,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1300);
      const s = c.createRadialGradient(x - 60, y - 60, 30, x, y, r); s.addColorStop(0, '#fff3b0'); s.addColorStop(.5, '#ffb92e'); s.addColorStop(1, '#e8641a'); c.fillStyle = s; c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.fill();
      c.save(); c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.clip(); for (let i = 0; i < 40; i++) { const a = i * 2.39, rr2 = r * Math.sqrt((i + .5) / 40); c.fillStyle = `rgba(255,${120 + (i * 37) % 80},40,${.15 + .1 * Math.sin(u * 2 + i)})`; c.beginPath(); c.arc(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2, 30 + 10 * Math.sin(u + i), 0, PI * 2); c.fill(); } c.restore();
      const ca = app(su, at(.2)); c.save(); c.globalAlpha = ca; c.fillStyle = '#fff8d8'; c.beginPath(); c.arc(x, y, 90 + 8 * Math.sin(u * 4), 0, PI * 2); c.fill(); c.restore();
      label(c, 'แกนกลาง', x, y + 150, ca, { size: 40 });
      // fusion card
      if (card(c, 540, 1080, 900, 260, app(su, at(.38)), ORG)) {
        const p = (su * .6) % 1, m = Math.min(1, p * 2.2);
        const h1 = -390 + 130 * m, h2 = -110 - 130 * m;
        if (p < .5) { c.fillStyle = '#7cc6ff'; c.beginPath(); c.arc(h1, 0, 34, 0, PI * 2); c.arc(h2, 0, 34, 0, PI * 2); c.fill(); txt(c, 'H', h1, 2, 38, '#0a1628', 'KB'); txt(c, 'H', h2, 2, 38, '#0a1628', 'KB'); }
        else { const q = (p - .5) * 2; c.fillStyle = '#ffd86b'; c.beginPath(); c.arc(-250, 0, 52, 0, PI * 2); c.fill(); txt(c, 'He', -250, 2, 40, '#0a1628', 'KB');
          c.save(); c.globalAlpha = 1 - q; c.strokeStyle = '#fff2a8'; c.lineWidth = 6; for (let k = 0; k < 10; k++) { const a = k * PI / 5; c.beginPath(); c.moveTo(-250 + Math.cos(a) * 60, Math.sin(a) * 60); c.lineTo(-250 + Math.cos(a) * (70 + 90 * q), Math.sin(a) * (70 + 120 * q)); c.stroke(); } c.restore(); }
        txt(c, 'ไฮโดรเจน → ฮีเลียม', 170, -40, 44); txt(c, '+ พลังงานมหาศาล', 170, 40, 46, C.yellow); c.restore();
      }
      label(c, 'เตาปฏิกรณ์นิวเคลียร์ยักษ์', 540, 150, app(su, .6), { size: 48 });
    } else if (stage === 1) {
      spaceBg(c);
      const g = c.createRadialGradient(0, 640, 50, 0, 640, 520); g.addColorStop(0, '#fff3b0'); g.addColorStop(.6, '#ffb92e'); g.addColorStop(1, 'rgba(255,140,30,0)'); c.fillStyle = g; c.fillRect(0, 100, 600, 1100);
      globe(c, 900, 640, 95, u);
      for (let i = 0; i < 9; i++) { const p = (u * .28 + i / 9) % 1; photon(c, 220 + 560 * p, 640 + (i % 3 - 1) * 60 * (1 - p), 9, Math.min(1, p * 6, (1 - p) * 8), 0); }
      const ba = app(su, at(.35)); if (ba > 0) { c.save(); c.globalAlpha = ba; c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); c.moveTo(120, 860); c.lineTo(120, 900); c.lineTo(900, 900); c.lineTo(900, 860); c.stroke(); c.restore(); }
      label(c, '150 ล้าน กม.', 510, 960, ba, { size: 50 });
      const ta = app(su, at(.5)); if (card(c, 540, 300, 520, 200, ta, C.yellow)) { const m = Math.min(8, Math.floor(cl((su - at(.5)) / 1.2) * 8.3)); txt(c, '≈ ' + m + ' นาที', 0, 6, 84, C.yellow, 'KB'); c.restore(); }
      label(c, 'ดวงอาทิตย์', 200, 1140, 1, { size: 40 }); label(c, 'โลก', 900, 800, 1, { size: 40, edge: '#7cc6ff' });
    } else if (stage === 2) {
      blueBg(c);
      const ca = app(su, .3); if (ca > 0) { c.save(); c.globalAlpha = ca; c.translate(260, 560); c.fillStyle = '#f4f7fb'; c.beginPath(); c.arc(0, 0, 170, 0, PI * 2); c.fill(); c.lineWidth = 10; c.strokeStyle = C.yellow; c.stroke();
        c.strokeStyle = '#0f1b2d'; c.lineWidth = 6; for (let k = 0; k < 12; k++) { const a = k * PI / 6; c.beginPath(); c.moveTo(Math.cos(a) * 140, Math.sin(a) * 140); c.lineTo(Math.cos(a) * 155, Math.sin(a) * 155); c.stroke(); }
        const t = cl(su / 4) * PI * 2.3; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(t) * 120, -Math.cos(t) * 120); c.stroke(); c.lineWidth = 14; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(t / 12) * 75, -Math.cos(t / 12) * 75); c.stroke(); c.restore(); }
      label(c, 'แสงแดด ~1 ชั่วโมงกว่า', 260, 810, ca, { size: 42 });
      txt(c, '≈', 540, 560, 120, C.yellow, 'KB');
      const ga = app(su, at(.35)); if (ga > 0) { c.save(); c.globalAlpha = ga; globe(c, 810, 560, 160, u); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + u * .2; bolt(c, 810 + Math.cos(a) * 210, 560 + Math.sin(a) * 210, .35); } c.restore(); }
      label(c, 'พลังงานที่ทั้งโลกใช้ 1 ปี', 810, 810, ga, { size: 42, edge: GRN });
      const fa = app(su, at(.5)); if (card(c, 540, 1060, 880, 140, fa, GRN)) { rr(c, -400, -30, 800, 60, 30); c.fillStyle = 'rgba(255,255,255,.12)'; c.fill(); rr(c, -400, -30, 800 * cl((su - at(.5)) / 2.5), 60, 30); c.fillStyle = C.yellow; c.fill(); c.restore(); }
    } else {
      dayBg(c); ground(c, 1150);
      const l = app(su, at(.15)), r = app(su, at(.48));
      if (card(c, 290, 660, 470, 820, l, ORG)) {
        txt(c, 'ความร้อน', 0, -330, 56, ORG); c.fillStyle = '#d8dde3'; rr(c, -150, -170, 300, 80, 40); c.fill(); // tank
        for (let i = 0; i < 6; i++) { c.fillStyle = '#20366b'; c.fillRect(-150 + i * 52, -80, 36, 220); }
        c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; for (let k = 0; k < 3; k++) { c.beginPath(); for (let j = 0; j < 10; j++) c.lineTo(-60 + k * 60 + Math.sin(j + u * 3) * 10, -200 - j * 12 - ((u * 30) % 20)); c.stroke(); }
        txt(c, 'เครื่องทำน้ำอุ่น', 0, 240, 42); c.restore();
      }
      if (card(c, 790, 660, 470, 820, r, C.yellow)) { txt(c, 'ไฟฟ้า', 0, -330, 56, C.yellow); panel(c, 0, -60, 330, 220, 4, 6, (su * .4) % 1.5); bolt(c, 0, 180, .9); txt(c, 'แผงโซลาร์', 0, 300, 42); c.restore(); }
      label(c, 'เรื่องหลักวันนี้', 790, 1160, app(su, at(.75)), { size: 44 });
      sun(c, 540, 200, 70, u, 1);
    }
  };

  // ───────────────────────── history: 0 1839 Becquerel, 1 1905 Einstein, 2 1954 Bell Labs, 3 satellites
  T.sHist = function (c, u, stage, su) {
    if (stage < 3) {
      sky(c, '#2a1d12', '#5a4128');
      c.save(); c.globalAlpha = .12; c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect((i * 263) % W, (i * 517) % H, 3, 3); c.restore();
    }
    if (stage === 0) {
      year(c, 'ค.ศ. 1839', 540, 230, app(su, .2));
      c.fillStyle = '#6b4a2e'; c.fillRect(80, 1000, 920, 40); c.fillRect(140, 1040, 30, 200); c.fillRect(910, 1040, 30, 200);
      const on = su > at(.4) ? 1 : 0, la = app(su, at(.4), .3);
      // window light
      c.save(); c.globalAlpha = .25 + .55 * la; c.fillStyle = '#ffe9a8'; c.beginPath(); c.moveTo(80, 380); c.lineTo(300, 380); c.lineTo(520, 860); c.lineTo(330, 900); c.closePath(); c.fill(); c.restore();
      // beaker with two plates
      c.save(); c.translate(440, 880); c.strokeStyle = '#e8f2ff'; c.lineWidth = 6; c.fillStyle = 'rgba(150,200,255,.35)'; c.fillRect(-110, -40, 220, 160); c.beginPath(); c.moveTo(-120, -140); c.lineTo(-110, 120); c.lineTo(110, 120); c.lineTo(120, -140); c.stroke();
      c.fillStyle = '#b9c3cc'; c.fillRect(-60, -170, 22, 250); c.fillStyle = '#d9a35b'; c.fillRect(38, -170, 22, 250); c.restore();
      // meter
      c.save(); c.translate(780, 860); c.fillStyle = '#efe6d2'; rr(c, -130, -110, 260, 200, 20); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 6; c.stroke(); c.beginPath(); c.arc(0, 60, 120, PI * 1.2, PI * 1.8); c.stroke();
      const nd = -PI / 2 - .55 + la * (.9 + .08 * Math.sin(u * 9)); c.strokeStyle = '#c0392b'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 60); c.lineTo(Math.cos(nd) * 115, 60 + Math.sin(nd) * 115); c.stroke(); c.restore();
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 5; c.beginPath(); c.moveTo(390, 710); c.quadraticCurveTo(500, 600, 660, 800); c.moveTo(490, 710); c.quadraticCurveTo(600, 640, 690, 820); c.stroke();
      if (on) for (let i = 0; i < 4; i++) photon(c, 160 + ((u * 120 + i * 90) % 300), 420 + ((u * 120 + i * 90) % 300) * 1.6, 9, .9, 1.13);
      label(c, 'เอ็ดมงด์ แบ็กเกอแรล', 540, 420, app(su, 1), { size: 48 });
      label(c, 'แสงทำให้เกิดไฟฟ้า!', 780, 1140, app(su, at(.6)), { size: 44 });
    } else if (stage === 1) {
      year(c, 'ค.ศ. 1905', 540, 200, app(su, .2));
      if (card(c, 540, 520, 600, 380, app(su, .5), '#e8d3a8', 'rgba(250,240,220,.95)')) {
        c.fillStyle = '#4a3a2a'; c.beginPath(); c.arc(0, -60, 70, 0, PI * 2); c.fill(); c.beginPath(); c.ellipse(0, 70, 130, 70, 0, PI, 0); c.fill();
        c.fillStyle = '#e8e2d8'; for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(-75 + k * 25, -110 - Math.abs(Math.sin(k * 1.7)) * 25, 24, 0, PI * 2); c.fill(); }
        txt(c, 'อัลเบิร์ต ไอน์สไตน์', 0, 145, 46, '#3a2a1a'); c.restore(); }
      // photons kick electrons out of a metal plate
      const pa = app(su, at(.3)); c.save(); c.globalAlpha = pa; c.fillStyle = '#9aa4ad'; c.fillRect(140, 1000, 800, 60); c.restore();
      if (pa > 0) for (let i = 0; i < 5; i++) { const p = (u * .5 + i * .2) % 1, x = 220 + i * 160;
        if (p < .5) photon(c, x - 120 + 240 * p, 760 + 480 * p, 11, pa, 1.1); else { const q = (p - .5) * 2; electron(c, x + 40 * q, 990 - 260 * q, 14, pa * (1 - q * .7)); } }
      label(c, 'โฟตอน = ก้อนพลังงานแสง', 540, 800, app(su, at(.35)), { size: 44 });
      const ma = app(su, at(.72)); if (ma > 0) { c.save(); c.globalAlpha = ma; c.fillStyle = '#e0b040'; c.beginPath(); c.arc(880, 330, 70, 0, PI * 2); c.fill(); c.strokeStyle = '#a87a20'; c.lineWidth = 6; c.stroke(); txt(c, 'โนเบล', 880, 334, 34, '#5a3a10', 'KB'); c.restore(); }
      label(c, 'รางวัลโนเบล ค.ศ. 1921', 760, 1170, ma, { size: 40 });
    } else if (stage === 2) {
      year(c, 'ค.ศ. 1954', 540, 200, app(su, .2));
      sun(c, 180, 420, 70, u, 1);
      const ca = app(su, .6); if (ca > 0) { c.save(); c.globalAlpha = ca; c.translate(430, 760); c.fillStyle = '#e2e6ea'; rr(c, -130, -130, 260, 260, 16); c.fill(); c.fillStyle = '#16244a'; rr(c, -110, -110, 220, 220, 110); c.fill(); c.strokeStyle = 'rgba(200,220,255,.5)'; c.lineWidth = 3; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(k * 30, -105); c.lineTo(k * 30, 105); c.stroke(); } c.restore(); }
      rays(c, 220, 470, 400, 700, 4, u, ca, 100);
      label(c, 'เซลล์ซิลิคอน', 430, 960, ca, { size: 44 });
      const ra = app(su, at(.4)); wire(c, [[560, 760], [700, 760], [700, 700]], u, 2, .6, C.yellow, ra);
      if (ra > 0) { c.save(); c.globalAlpha = ra; c.translate(800, 640); c.fillStyle = '#7a5230'; rr(c, -110, -80, 220, 160, 20); c.fill(); c.fillStyle = '#e8d3a8'; c.beginPath(); c.arc(-40, 0, 45, 0, PI * 2); c.fill(); c.fillStyle = '#333'; for (let k = 0; k < 4; k++) c.fillRect(30, -40 + k * 22, 60, 8); c.restore();
        c.save(); c.globalAlpha = ra * .8; c.strokeStyle = C.yellow; c.lineWidth = 5; for (let k = 1; k <= 3; k++) { const rr2 = 40 * k + (u * 40) % 40; c.beginPath(); c.arc(800, 640, rr2 + 90, -PI * .35, -PI * .1); c.stroke(); } c.restore(); }
      label(c, 'เบลล์แล็บส์ สหรัฐอเมริกา', 540, 1130, app(su, at(.55)), { size: 44 });
    } else {
      spaceBg(c); globe(c, 540, 1500, 700, u);
      const a = u * .25, x = 540 + Math.cos(a) * 330, y = 640 + Math.sin(a) * 110;
      c.save(); c.translate(x, y); c.rotate(Math.sin(u * .5) * .2); panel(c, -150, 0, 200, 80, 2, 5, (u * .4) % 1.5); panel(c, 150, 0, 200, 80, 2, 5, (u * .4 + .5) % 1.5); c.fillStyle = '#d9b34a'; rr(c, -50, -50, 100, 100, 12); c.fill(); c.fillStyle = '#c9d2dc'; c.fillRect(-6, -90, 12, 40); c.restore();
      sun(c, 120, 200, 60, u, 1);
      label(c, 'ดาวเทียม ค.ศ. 1958', 540, 300, app(su, .6), { size: 48 });
      label(c, 'สถานีอวกาศก็ใช้แสงอาทิตย์', 540, 960, app(su, at(.55)), { size: 44, edge: GRN });
    }
  };

  // ───────────────────────── question
  T.sQuestion = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a');
    sun(c, 820, 300, 80, u, 1); tilted(c, 380, 520, 420, 280, 4, 6, (su * .3) % 1.5, -.3, .6);
    const qa = app(su, .5); c.save(); c.globalAlpha = qa; txt(c, '?', 760, 620, 220, C.yellow, 'KB'); c.restore();
    if (card(c, 540, 860, 920, 230, app(su, 1), C.yellow)) { txt(c, 'แผ่นซิลิคอน เปลี่ยนแสง', 0, -40, 52); txt(c, 'เป็นไฟฟ้าได้อย่างไร?', 0, 40, 56, C.yellow); c.restore(); }
    if (card(c, 540, 1120, 820, 170, app(su, at(.68)), GRN, 'rgba(30,70,40,.95)')) { txt(c, 'ปรากฏการณ์โฟโตโวลตาอิก', 0, -18, 50, '#fff'); txt(c, 'Photovoltaic (PV)', 0, 42, 32, GRN); c.restore(); }
  };

  // ───────────────────────── cell → module → array
  T.sParts = function (c, u, stage, su) {
    dayBg(c); ground(c, 1150);
    const a1 = app(su, at(.25)), a2 = app(su, at(.45)), a3 = app(su, at(.7));
    if (a1 > 0) { c.save(); c.globalAlpha = a1; panel(c, 540, 330, 170, 170, 1, 1, (su * .4) % 1.5); c.strokeStyle = 'rgba(220,235,255,.8)'; c.lineWidth = 3; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(540 + k * 30, 250); c.lineTo(540 + k * 30, 410); c.stroke(); } c.restore(); }
    label(c, 'เซลล์', 800, 330, a1, { size: 52 });
    arrow(c, 540, 450, 540, 520, C.yellow, 10, a2);
    if (a2 > 0) { c.save(); c.globalAlpha = a2; panel(c, 540, 680, 360, 230, 6, 10, (su * .35) % 1.5); c.restore(); }
    label(c, 'แผง', 860, 680, a2, { size: 52 });
    arrow(c, 540, 820, 540, 890, C.yellow, 10, a3);
    if (a3 > 0) { c.save(); c.globalAlpha = a3; for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) tilted(c, 270 + k * 190 + r * 40, 980 + r * 120, 170, 100, 3, 5, ((su * .35 + k * .15) % 1.5), -.3, .6); c.restore(); }
    label(c, 'แถวแผง', 540, 1220, a3, { size: 52 });
  };

  // ───────────────────────── silicon lattice: 0 Si, 1 n-type (P), 2 p-type (B)
  T.sAtom = function (c, u, stage, su) {
    sky(c, stage === 1 ? '#0a1a3e' : stage === 2 ? '#2e0f1c' : '#0b1f36', stage === 1 ? '#18367a' : stage === 2 ? '#5a2030' : '#1c4a72');
    const cols = 4, rows = 4, x0 = 210, y0 = 330, dx = 220, dy = 230, A = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) A.push([x0 + i * dx, y0 + j * dy]);
    const sp = 5 * (stage === 0 ? 1 : 0); const ctr = 5; // special atom index (col 1,row 1)
    c.lineWidth = 6; c.strokeStyle = 'rgba(200,220,255,.4)';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const [x, y] = A[j * cols + i];
      if (i < cols - 1) { c.beginPath(); c.moveTo(x + 50, y - 8); c.lineTo(x + dx - 50, y - 8); c.moveTo(x + 50, y + 8); c.lineTo(x + dx - 50, y + 8); c.stroke(); }
      if (j < rows - 1) { c.beginPath(); c.moveTo(x - 8, y + 50); c.lineTo(x - 8, y + dy - 50); c.moveTo(x + 8, y + 50); c.lineTo(x + 8, y + dy - 50); c.stroke(); } }
    const missing = stage === 2 ? 1 : 0;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const [x, y] = A[j * cols + i];
      // bond electrons (2 per bond)
      if (i < cols - 1) for (let k = 0; k < 2; k++) { const isHole = missing && j * cols + i === ctr && k === 0; const ex = x + dx / 2 + (k ? 12 : -12), ey = y + (k ? 8 : -8);
        if (isHole) hole(c, ex, ey, 14, 1); else electron(c, ex, ey, 10, 1); }
      if (j < rows - 1) for (let k = 0; k < 2; k++) electron(c, x + (k ? 8 : -8), y + dy / 2 + (k ? 12 : -12), 10, 1);
    }
    A.forEach(([x, y], n) => { const sp2 = n === ctr && stage > 0; const col = sp2 ? (stage === 1 ? ORG : PCOL) : '#7d8fa8';
      const hl = stage === 0 && n === ctr ? .5 + .5 * Math.sin(u * 4) : 0;
      c.save(); if (hl > 0) { c.shadowColor = C.yellow; c.shadowBlur = 40 * hl; } c.fillStyle = col; c.beginPath(); c.arc(x, y, 48, 0, PI * 2); c.fill(); c.restore();
      txt(c, sp2 ? (stage === 1 ? 'P' : 'B') : 'Si', x, y + 2, 40, '#0a1628', 'KB'); });
    if (stage === 0) { label(c, 'ซิลิคอน (Si)', 540, 170, app(su, .3), { size: 54 }); label(c, 'อิเล็กตรอนวงนอก 4 ตัว', 540, 1180, app(su, at(.55)), { size: 46 }); }
    if (stage === 1) { const [x, y] = A[ctr]; const fx = x + 110 + Math.sin(u * 1.7) * 90, fy = y + 110 + Math.cos(u * 1.3) * 80;
      for (let k = 0; k < 4; k++) electron(c, 300 + ((u * 60 + k * 230) % 700), 260 + (k * 211 + Math.sin(u + k) * 40) % 800, 14, app(su, at(.45)) * .9);
      electron(c, fx, fy, 16, app(su, .8)); label(c, 'อิเล็กตรอนเกิน 1 ตัว', fx, fy - 60, app(su, 1.2), { size: 38 });
      label(c, 'ชนิด N (เติมฟอสฟอรัส)', 540, 170, app(su, .3), { size: 50, edge: NCOL }); label(c, 'อิเล็กตรอนอิสระมากมาย', 540, 1180, app(su, at(.55)), { size: 46, edge: NCOL }); }
    if (stage === 2) { const [x, y] = A[ctr]; const hh = .5 + .5 * Math.sin(u * 5); c.save(); c.strokeStyle = `rgba(255,208,213,${hh})`; c.lineWidth = 5; c.beginPath(); c.arc(x + dx / 2 - 12, y - 8, 34, 0, PI * 2); c.stroke(); c.restore();
      label(c, 'โฮล (ช่องว่าง)', x + dx / 2, y - 100, app(su, at(.45)), { size: 40, edge: PCOL });
      label(c, 'ชนิด P (เติมโบรอน)', 540, 170, app(su, .3), { size: 50, edge: PCOL }); label(c, 'ขาดอิเล็กตรอน 1 ตัว', 540, 1180, app(su, at(.3)), { size: 46, edge: PCOL }); }
  };

  // ───────────────────────── cell cross-section: 0 junction, 1 photon, 2 separation, 3 circuit (DC)
  T.sCell = function (c, u, stage, su) {
    blueBg(c);
    const X0 = 140, X1 = 840, NY0 = 560, JY = 780, PY1 = 1020;
    // layers
    c.fillStyle = 'rgba(79,140,255,.35)'; c.fillRect(X0, NY0, X1 - X0, JY - NY0); c.fillStyle = 'rgba(255,111,125,.32)'; c.fillRect(X0, JY, X1 - X0, PY1 - JY);
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; c.strokeRect(X0, NY0, X1 - X0, PY1 - NY0);
    c.fillStyle = '#c9d2dc'; for (let i = 0; i < 6; i++) c.fillRect(X0 + 40 + i * 115, NY0 - 18, 40, 18); c.fillStyle = '#9aa4ad'; c.fillRect(X0, PY1, X1 - X0, 26);
    txt(c, 'ชั้น N', X0 + 20, NY0 + 40, 40, '#cfe0ff', 'K', 'left'); txt(c, 'ชั้น P', X0 + 20, PY1 - 40, 40, '#ffd0d5', 'K', 'left');
    // depletion zone + field
    const fa = stage === 0 ? app(su, at(.3)) : 1;
    if (fa > 0) { c.save(); c.globalAlpha = fa * .5; const g = c.createLinearGradient(0, JY - 60, 0, JY + 60); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,240,180,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(X0, JY - 60, X1 - X0, 120); c.restore();
      for (let i = 0; i < 5; i++) arrow(c, X0 + 90 + i * 140, JY + 45, X0 + 90 + i * 140, JY - 45, C.yellow, 6, fa * (stage === 0 ? 1 : .55)); }
    label(c, 'สนามไฟฟ้าที่รอยต่อ', 540, 1110, stage === 0 ? fa : 0, { size: 44 });
    // carriers at rest
    for (let i = 0; i < 9; i++) { electron(c, X0 + 60 + (i * 83) % 620 + Math.sin(u * 2 + i) * 10, NY0 + 50 + (i * 47) % 120 + Math.cos(u * 1.7 + i) * 8, 13, .8);
      hole(c, X0 + 80 + (i * 71) % 600 + Math.cos(u * 1.6 + i) * 10, JY + 70 + (i * 53) % 130 + Math.sin(u * 2.1 + i) * 8, 13, .8); }
    label(c, 'ชั้น N + ชั้น P', 540, 200, stage === 0 ? app(su, .3) : 0, { size: 52 });
    if (stage >= 1) {
      sun(c, 120, 190, 60, u, 1);
      const pairs = 4;
      for (let k = 0; k < pairs; k++) { const ph = (u * .32 + k / pairs) % 1, x = X0 + 120 + k * 160;
        if (ph < .4) photon(c, x - 100 + 100 * ph / .4, 300 + (JY - 300) * ph / .4, 12, 1, 1.2);
        else { const q = (ph - .4) / .6;
          if (ph < .47) { c.save(); c.globalAlpha = 1 - (ph - .4) / .07; c.fillStyle = '#fff5c0'; c.beginPath(); c.arc(x, JY, 50, 0, PI * 2); c.fill(); c.restore(); }
          const sep = stage >= 2 ? ease(q) : Math.min(1, q * 3) * .15;
          electron(c, x + 10, JY - 10 - sep * 190, 15, 1); hole(c, x - 10, JY + 10 + sep * 190, 15, 1); } }
      if (stage === 1) { label(c, 'โฟตอนชนอิเล็กตรอนให้หลุด', 540, 200, app(su, .4), { size: 46 }); label(c, 'อิเล็กตรอน + โฮล', 540, 1110, app(su, at(.5)), { size: 44 }); }
    }
    if (stage === 2) {
      label(c, 'อิเล็กตรอน → ชั้น N', 780, 470, app(su, at(.2)), { size: 40, edge: NCOL });
      label(c, 'โฮล → ชั้น P', 780, 1100, app(su, at(.35)), { size: 40, edge: PCOL });
      const va = app(su, at(.62)); if (card(c, 540, 220, 560, 150, va, C.yellow)) { txt(c, '−  แรงดันไฟฟ้า  +', 0, 4, 52, C.yellow); c.restore(); }
    }
    if (stage === 3) {
      const wa = app(su, .3); const pts = [[X0 + 400, NY0 - 18], [X0 + 400, 400], [960, 400], [960, PY1 + 13], [X1, PY1 + 13]];
      wire(c, pts, u, 8, .25, C.yellow, wa);
      const on = app(su, at(.3), .5); if (on > 0) { const g = c.createRadialGradient(960, 520, 10, 960, 520, 220); g.addColorStop(0, `rgba(255,230,120,${.6 * on})`); g.addColorStop(1, 'rgba(255,230,120,0)'); c.fillStyle = g; c.fillRect(740, 300, 440, 440); }
      bulb(c, 960, 500, on);
      const da = app(su, at(.6)); if (card(c, 420, 220, 560, 170, da, C.yellow)) { txt(c, 'ไฟฟ้ากระแสตรง (DC)', 0, -20, 46, C.yellow); wave(c, -200, 50, 400, 0, 'dc', u, C.yellow); c.restore(); }
    }
  };

  // ───────────────────────── 0 series voltage, 1 efficiency
  T.sVolt = function (c, u, stage, su) {
    blueBg(c);
    if (stage === 0) {
      const n = 8, on = Math.min(n, Math.floor(cl((su - at(.25)) / (D() * .45)) * n + (su > at(.25) ? 1 : 0)));
      for (let i = 0; i < n; i++) { const x = 140 + (i % 4) * 270, y = 420 + Math.floor(i / 4) * 300, a = i < on ? 1 : .25;
        c.save(); c.globalAlpha = a; panel(c, x, y, 170, 170, 1, 1, i < on ? ((u * .4 + i * .1) % 1.5) : -1); c.restore(); txt(c, '0.5 V', x, y + 120, 36, i < on ? C.yellow : 'rgba(255,255,255,.4)');
        if (i < n - 1 && (i % 4) < 3) { c.strokeStyle = i < on - 1 ? C.yellow : '#55626e'; c.lineWidth = 8; c.beginPath(); c.moveTo(x + 90, y); c.lineTo(x + 180, y); c.stroke(); } }
      c.strokeStyle = on > 4 ? C.yellow : '#55626e'; c.lineWidth = 8; c.beginPath(); c.moveTo(950, 420); c.lineTo(1010, 420); c.lineTo(1010, 570); c.lineTo(70, 570); c.lineTo(70, 720); c.lineTo(140 - 90, 720); c.stroke();
      label(c, 'เซลล์ละ ≈ ครึ่งโวลต์', 540, 190, app(su, .4), { size: 50 });
      if (card(c, 540, 1040, 600, 180, app(su, at(.25)), C.yellow)) { txt(c, (on * .5).toFixed(1) + ' V', 0, 6, 100, C.yellow, 'KB'); c.restore(); }
      label(c, 'ต่ออนุกรม → แรงดันรวมกัน', 540, 1200, app(su, at(.55)), { size: 44, edge: GRN });
    } else {
      sun(c, 160, 220, 70, u, 1); tilted(c, 540, 640, 640, 380, 5, 8, (su * .3) % 1.5, -.25, .6);
      rays(c, 200, 270, 470, 560, 6, u, 1, 220);
      const a = app(su, at(.25));
      // reflection + heat
      if (a > 0) { for (let i = 0; i < 3; i++) { const p = (u * .5 + i / 3) % 1; photon(c, 600 + 300 * p, 560 - 300 * p, 9, a * (1 - p), -.8); }
        c.save(); c.globalAlpha = a; c.strokeStyle = '#ff7a5a'; c.lineWidth = 6; for (let k = 0; k < 3; k++) { c.beginPath(); for (let j = 0; j < 10; j++) c.lineTo(420 + k * 70 + Math.sin(j + u * 4 + k) * 12, 560 - j * 14 - ((u * 40) % 30)); c.stroke(); } c.restore(); }
      label(c, 'สะท้อน', 900, 300, a, { size: 40, edge: '#9fd3ff' }); label(c, 'ความร้อน', 300, 400, a, { size: 40, edge: '#ff7a5a' });
      // donut
      const da = app(su, at(.1)); if (da > 0) { const p = .2 * cl((su - at(.1)) / 2); c.save(); c.globalAlpha = da; c.translate(540, 1030); c.lineWidth = 60; c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.arc(0, 0, 130, 0, PI * 2); c.stroke();
        c.strokeStyle = C.yellow; c.beginPath(); c.arc(0, 0, 130, -PI / 2, -PI / 2 + PI * 2 * p); c.stroke(); txt(c, Math.round(p * 100) + '%', 0, 6, 76, '#fff', 'KB'); c.restore(); }
      label(c, 'เปลี่ยนเป็นไฟฟ้า ≈ ร้อยละ 20', 540, 1220, app(su, at(.3)), { size: 44 });
    }
  };

  // ───────────────────────── home: 0 DC vs AC, 1 inverter, 2 grid export, 3 night battery, 4 tilt & south
  T.sHome = function (c, u, stage, su) {
    if (stage <= 2) {
      dayBg(c); sun(c, 150, 200, 70, u, 1); ground(c, 1150);
      house(c, 340, 1040, 2.4, .2, 1, (su * .3) % 1.2);
      if (stage === 0) {
        wire(c, [[200, 760], [120, 900], [120, 1150]], u, 3, .4, C.yellow, app(su, .3));
        if (card(c, 760, 430, 520, 220, app(su, at(.2)), C.yellow)) { txt(c, 'แผงผลิต: กระแสตรง', 0, -55, 40); wave(c, -200, 60, 400, 50, 'dc', u, C.yellow); c.restore(); }
        if (card(c, 760, 760, 520, 220, app(su, at(.55)), GRN)) { txt(c, 'บ้านใช้: กระแสสลับ', 0, -55, 40); wave(c, -200, 30, 400, 50, 'ac', u, GRN); c.restore(); }
        txt(c, '≠', 760, 600, 70, '#ff7a7a', 'KB');
      }
      if (stage === 1) {
        const a = app(su, .3); if (card(c, 760, 640, 360, 420, a, C.yellow, 'rgba(230,235,240,.96)')) { rr(c, -120, -150, 240, 110, 14); c.fillStyle = '#16244a'; c.fill(); txt(c, 'DC → AC', 0, -95, 40, GRN, 'KB'); txt(c, 'อินเวอร์เตอร์', 0, 30, 46, '#0f1b2d'); c.fillStyle = '#9fe870'; c.beginPath(); c.arc(-100, 140, 14, 0, PI * 2); c.fill(); c.restore(); }
        wire(c, [[200, 760], [560, 760], [580, 640]], u, 4, .35, C.yellow, a);
        if (card(c, 760, 220, 520, 190, app(su, at(.25)), C.yellow)) { txt(c, 'เข้า: DC', -150, -50, 38); wave(c, -230, 50, 180, 35, 'dc', u, C.yellow); txt(c, 'ออก: AC', 130, -50, 38); wave(c, 40, 50, 200, 35, 'ac', u, GRN); c.restore(); }
        label(c, 'ไฟกระแสสลับ 220 V', 760, 950, app(su, at(.6)), { size: 50, edge: GRN });
      }
      if (stage === 2) {
        pylon(c, 900, 1150, 1.4); const pts = [[470, 950], [700, 950], [700, 860], [900, 800]]; wire(c, pts, u, 6, .3, C.yellow, app(su, .3), '#8d98a4', 'dot');
        if (card(c, 640, 760, 160, 160, app(su, .3), C.yellow, 'rgba(240,240,240,.96)')) { c.beginPath(); c.arc(0, 0, 50, 0, PI * 2); c.strokeStyle = '#333'; c.lineWidth = 5; c.stroke(); const a = -u * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 40, Math.sin(a) * 40); c.stroke(); c.restore(); }
        label(c, 'ไฟส่วนเกิน → ระบบสายส่ง', 540, 260, app(su, at(.15)), { size: 48 });
        const ca = app(su, at(.6)); if (ca > 0) for (let k = 0; k < 3; k++) { const p = (u * .4 + k / 3) % 1; c.save(); c.globalAlpha = ca * Math.sin(p * PI); c.fillStyle = '#f2c230'; c.beginPath(); c.arc(860 - 400 * p, 560 - 60 * Math.sin(p * PI), 34, 0, PI * 2); c.fill(); txt(c, '฿', 860 - 400 * p, 562 - 60 * Math.sin(p * PI), 40, '#7a5a10', 'KB'); c.restore(); }
        label(c, 'ขายไฟคืนได้', 660, 420, ca, { size: 46, edge: GRN });
      }
    } else if (stage === 3) {
      nightBg(c); moon(c, 860, 230, 60, 1); ground(c, 1150, '#1f3a2a', '#13261b');
      house(c, 360, 1040, 2.4, 1, 1, -1);
      const g = c.createRadialGradient(360, 980, 30, 360, 980, 420); g.addColorStop(0, 'rgba(255,214,120,.35)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(0, 600, 800, 700);
      const f = .9 - .5 * cl(su / D()); battery(c, 820, 880, 1, f);
      wire(c, [[760, 950], [600, 950]], u, 3, -.4, C.yellow, app(su, at(.35)), '#8d98a4', 'dot');
      label(c, 'แบตเตอรี่', 820, 1080, app(su, at(.35)), { size: 44, edge: GRN });
      pylon(c, 980, 1150, 1.1); label(c, 'กลางคืน: ไม่มีแดด', 540, 380, app(su, .4), { size: 48 });
      label(c, 'หรือใช้ไฟจากสายส่ง', 540, 500, app(su, at(.2)), { size: 42, edge: '#7cc6ff' });
    } else {
      dayBg(c); ground(c, 1000);
      // sun path arc leaning south (right)
      c.save(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.setLineDash([16, 14]); c.lineWidth = 5; c.beginPath(); c.ellipse(560, 1000, 430, 650, .35, PI * 1.08, PI * 1.92); c.stroke(); c.restore();
      const p = (su / D()) * .8 + .1, ang = PI * 1.08 + (PI * .84) * p; const ex = 430 * Math.cos(ang), ey = 650 * Math.sin(ang), sx = 560 + ex * Math.cos(.35) - ey * Math.sin(.35), sy = 1000 + ex * Math.sin(.35) + ey * Math.cos(.35);
      sun(c, sx, sy, 60, u, 1);
      // tilted panel side view facing right (south)
      c.save(); c.translate(540, 960); c.rotate(-.26); c.fillStyle = '#1f4aa8'; c.fillRect(-220, -18, 440, 36); c.strokeStyle = '#cfd8e2'; c.lineWidth = 4; c.strokeRect(-220, -18, 440, 36); c.restore();
      c.strokeStyle = '#9aa4ad'; c.lineWidth = 10; c.beginPath(); c.moveTo(380, 1000); c.lineTo(370, 1000); c.moveTo(700, 1000); c.lineTo(700, 910); c.moveTo(380, 1000); c.lineTo(380, 990); c.stroke();
      c.save(); c.globalAlpha = app(su, at(.45)); c.strokeStyle = C.yellow; c.lineWidth = 5; c.beginPath(); c.arc(340, 1000, 160, -.26, 0); c.stroke(); txt(c, '≈ 10–15°', 600, 1060, 38, C.yellow); c.restore();
      label(c, 'ทิศใต้', 960, 1080, app(su, .3), { size: 44 }); label(c, 'ทิศเหนือ', 120, 1080, app(su, .3), { size: 44, edge: '#7cc6ff' });
      label(c, 'หันหน้าแผงไปทางทิศใต้', 540, 170, app(su, at(.25)), { size: 48 });
      label(c, 'วางเอียงเล็กน้อย', 540, 1200, app(su, at(.45)), { size: 46, edge: GRN });
    }
  };

  // ───────────────────────── types: 0 overview, 1 solar farm, 2 floating, 3 solar thermal tower
  T.sTypes = function (c, u, stage, su) {
    if (stage === 0) {
      blueBg(c); label(c, 'รูปแบบการผลิตไฟฟ้า', 540, 160, app(su, .3), { size: 54 });
      const items = [['บนหลังคา', '#e9a84a'], ['โซลาร์ฟาร์ม', GRN], ['ลอยน้ำ', '#7cc6ff'], ['ความร้อนแสงอาทิตย์', ORG]];
      items.forEach(([s, col], i) => { const x = i % 2 ? 790 : 290, y = 470 + Math.floor(i / 2) * 470;
        if (card(c, x, y, 460, 420, app(su, .6 + i * at(.12)), col)) {
          if (i === 0) house(c, 0, 60, 1.3, .3, 1, (u * .3) % 1.2);
          if (i === 1) for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) tilted(c, -120 + k * 120 + r * 20, -40 + r * 70, 100, 50, 2, 4, -1, -.3, .6);
          if (i === 2) { c.fillStyle = '#2f8fd8'; c.fillRect(-180, 0, 360, 120); for (let k = 0; k < 3; k++) tilted(c, -110 + k * 110, 20 + Math.sin(u * 2 + k) * 4, 90, 50, 2, 3, -1, -.3, .6); }
          if (i === 3) { c.fillStyle = '#c9d2dc'; c.fillRect(-14, -120, 28, 200); c.fillStyle = '#fff2a8'; c.beginPath(); c.arc(0, -130, 26, 0, PI * 2); c.fill(); for (let k = -2; k <= 2; k++) if (k) { c.fillStyle = '#9fd3ff'; c.fillRect(k * 70 - 25, 60, 50, 14); } }
          txt(c, s, 0, 160, 40, col); c.restore(); } });
    } else if (stage === 1) {
      dayBg(c); sun(c, 880, 200, 70, u, 1); hills(c, 640, '#5a9a5a', 40, .008, 1); ground(c, 640, '#8ab86a', '#5a8a4a');
      for (let r = 0; r < 5; r++) { const y = 690 + r * 95, s = .38 + r * .13; for (let k = -6; k <= 6; k++) tilted(c, 540 + k * 210 * s, y, 190 * s, 110 * s, 2, 5, ((u * .25 + k * .05 + r * .1) % 1.6), -.3, .5); }
      label(c, 'โซลาร์ฟาร์ม', 540, 380, app(su, .4), { size: 56 });
      const ha = app(su, at(.55)); if (card(c, 540, 1180, 700, 130, ha, GRN)) { for (let k = 0; k < 6; k++) house(c, -260 + k * 70, 40, .3, 1, 0); txt(c, 'หลายหมื่นครัวเรือน', 140, 0, 42); c.restore(); }
    } else if (stage === 2) {
      dayBg(c); sun(c, 160, 200, 70, u, 1); hills(c, 560, '#4f8a55', 70, .006, 2);
      waves(c, 600, 0, W, u, '#2a78bf', 8); waves(c, 620, 0, W, u * 1.2 + 1, '#2f8fd8', 6);
      for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) { const x = 160 + k * 190 + r * 30, y = 720 + r * 110 + Math.sin(u * 1.5 + k + r) * 5; c.fillStyle = '#e8eef4'; c.fillRect(x - 80, y + 18, 160, 14); tilted(c, x, y, 150, 70, 2, 4, ((u * .3 + k * .1) % 1.6), -.3, .55); }
      const ca = app(su, at(.55)); if (ca > 0) for (let k = 0; k < 4; k++) { const p = (u * .4 + k / 4) % 1; c.save(); c.globalAlpha = ca * Math.sin(p * PI); c.strokeStyle = '#bfe6ff'; c.lineWidth = 6; c.beginPath(); c.arc(260 + k * 180, 1200 - 300 * p, 18, 0, PI * 2); c.stroke(); c.restore(); }
      label(c, 'โซลาร์ลอยน้ำ', 540, 380, app(su, .4), { size: 56, edge: '#7cc6ff' });
      label(c, 'น้ำช่วยระบายความร้อน', 540, 1210, ca, { size: 46, edge: '#7cc6ff' });
    } else {
      sky(c, '#3a7fc4', '#f2c48a'); sun(c, 160, 200, 70, u, 1); ground(c, 1000, '#d9b27a', '#a4804e');
      const tx = 600, ty = 380; c.fillStyle = '#c9d2dc'; c.fillRect(tx - 26, ty, 52, 620);
      const gl = .7 + .3 * Math.sin(u * 5); const g = c.createRadialGradient(tx, ty, 10, tx, ty, 160); g.addColorStop(0, `rgba(255,250,200,${gl})`); g.addColorStop(1, 'rgba(255,200,80,0)'); c.fillStyle = g; c.fillRect(tx - 160, ty - 160, 320, 320); c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(tx, ty, 40, 0, PI * 2); c.fill();
      const ra = app(su, at(.2));
      for (let r = 0; r < 3; r++) for (let k = -3; k <= 3; k++) { if (!k) continue; const mx = tx + k * 140 + (r % 2) * 40, my = 1050 + r * 60;
        c.save(); c.translate(mx, my); c.rotate(Math.atan2(ty - my, tx - mx) / 2 + PI / 4); c.fillStyle = '#bfe3ff'; c.fillRect(-40, -6, 80, 12); c.restore();
        if (ra > 0 && (k + r) % 2 === 0) { c.save(); c.globalAlpha = ra * .45; c.strokeStyle = '#fff1a0'; c.lineWidth = 3; c.beginPath(); c.moveTo(mx, my); c.lineTo(tx, ty); c.stroke(); c.restore(); } }
      label(c, 'กระจกรวมแสงไปที่หอคอย', 540, 170, app(su, at(.15)), { size: 46 });
      const sa = app(su, at(.55)); if (sa > 0) { c.save(); c.globalAlpha = sa; c.fillStyle = '#e0e4e8'; rr(c, 820, 700, 200, 220, 16); c.fill(); gear(c, 920, 810, 50, u * 4, '#9aa4ad');
        c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 7; for (let k = 0; k < 3; k++) { c.beginPath(); for (let j = 0; j < 10; j++) c.lineTo(860 + k * 40 + Math.sin(j + u * 3) * 10, 690 - j * 14 - ((u * 30) % 20)); c.stroke(); } c.restore();
        c.strokeStyle = '#c0392b'; c.lineWidth = 12; c.beginPath(); c.moveTo(tx + 26, 760); c.lineTo(820, 760); c.stroke(); }
      label(c, 'ไอน้ำหมุนกังหัน', 880, 580, sa, { size: 42, edge: ORG });
    }
  };

  // ───────────────────────── Thailand & world: 0 equator, 1 Sirindhorn hybrid, 2 share 7%, 3 cost -90%
  T.sThai = function (c, u, stage, su) {
    if (stage === 0) {
      spaceBg(c); globe(c, 540, 700, 380, u);
      c.save(); c.setLineDash([18, 12]); c.strokeStyle = 'rgba(255,216,58,.9)'; c.lineWidth = 6; c.beginPath(); c.ellipse(540, 700, 380, 60, 0, 0, PI); c.stroke(); c.restore();
      label(c, 'เส้นศูนย์สูตร', 860, 820, app(su, at(.15)), { size: 40 });
      const pa = app(su, at(.25)); if (pa > 0) { c.save(); c.globalAlpha = pa; c.fillStyle = '#ff4d5a'; c.beginPath(); c.arc(600, 560, 22, 0, PI * 2); c.fill(); c.beginPath(); c.moveTo(582, 572); c.lineTo(600, 610); c.lineTo(618, 572); c.fill(); c.restore(); }
      label(c, 'ประเทศไทย', 600, 480, pa, { size: 46 });
      sun(c, 540, 170, 70, u, 1); rays(c, 540, 240, 600, 520, 4, u, app(su, at(.3)), 120);
      label(c, 'แดดแรงเกือบทั้งปี', 540, 1180, app(su, at(.5)), { size: 50, edge: GRN });
    } else if (stage === 1) {
      const night = .5 - .5 * Math.cos(cl(su / D()) * PI * 2 * .999 - 0); const isN = su > D() * .5;
      const dn = isN ? app(su, D() * .5, 1) : 0;
      sky(c, '#2a6fb8', '#9fd0f0'); c.save(); c.globalAlpha = dn; nightBg(c); c.restore();
      sun(c, 180, 220, 70, u, 1 - dn); moon(c, 180, 220, 60, dn);
      hills(c, 560, '#3f7a4a', 60, .007, 1);
      waves(c, 600, 0, 760, u, '#2a78bf', 6); c.fillStyle = '#2a78bf'; c.fillRect(0, 610, 760, 640);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) tilted(c, 110 + k * 160 + r * 20, 700 + r * 100 + Math.sin(u + k) * 4, 130, 60, 2, 4, dn > .5 ? -1 : ((u * .3 + k * .1) % 1.6), -.3, .55);
      c.fillStyle = C.concrete; c.beginPath(); c.moveTo(760, 560); c.lineTo(820, 560); c.lineTo(900, 1250); c.lineTo(760, 1250); c.closePath(); c.fill();
      c.fillStyle = '#d9dde2'; rr(c, 900, 1060, 160, 120, 14); c.fill(); if (dn > .3) { c.save(); c.globalAlpha = dn; c.strokeStyle = '#6cc4ff'; c.lineWidth = 22; c.beginPath(); c.moveTo(800, 900); c.quadraticCurveTo(860, 1100, 960, 1110); c.stroke(); c.restore(); }
      label(c, 'เขื่อนสิรินธร จ.อุบลราชธานี', 540, 150, app(su, .3), { size: 46 });
      if (card(c, 760, 360, 360, 150, app(su, at(.3)), C.yellow)) { txt(c, '45 MW', 0, 4, 78, C.yellow, 'KB'); c.restore(); }
      label(c, 'กลางวัน: แสงแดด', 400, 1180, (1 - dn) * app(su, at(.55)), { size: 44 });
      label(c, 'กลางคืน: พลังน้ำ', 540, 1180, dn, { size: 44, edge: '#7cc6ff' });
    } else if (stage === 2) {
      blueBg(c); const data = [[2015, 1.1], [2016, 1.4], [2017, 1.8], [2018, 2.2], [2019, 2.7], [2020, 3.2], [2021, 3.7], [2022, 4.5], [2023, 5.4], [2024, 6.9]];
      c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 1100); c.lineTo(990, 1100); c.stroke();
      data.forEach(([y, v], i) => { const a = app(su, .5 + i * at(.04), .5), h = v / 7 * 650 * a, x = 140 + i * 85; c.fillStyle = i === 9 ? C.yellow : '#e8a93a'; rr(c, x, 1100 - h, 60, h, 10); c.fill(); if (i % 3 === 0 || i === 9) txt(c, String(y), x + 30, 1140, 28, 'rgba(255,255,255,.7)'); });
      label(c, 'สัดส่วนไฟฟ้าจากแสงอาทิตย์ทั่วโลก', 540, 170, app(su, .3), { size: 42 });
      if (card(c, 760, 360, 360, 160, app(su, at(.5)), C.yellow)) { txt(c, '≈ 7%', 0, 4, 84, C.yellow, 'KB'); c.restore(); }
      label(c, 'โตเร็วที่สุดในโลก', 380, 520, app(su, at(.7)), { size: 44, edge: GRN });
    } else {
      blueBg(c); const pts = []; for (let i = 0; i <= 13; i++) pts.push([140 + i * 62, 1100 - 650 * (0.1 + 0.9 * Math.exp(-i / 4.2))]);
      c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 1100); c.lineTo(990, 1100); c.moveTo(110, 1100); c.lineTo(110, 400); c.stroke();
      const p = cl((su - .5) / (D() * .45)), n = Math.max(1, Math.floor(p * 13) + 1);
      c.strokeStyle = GRN; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; poly(c, pts.slice(0, n + 1)); c.stroke();
      const [lx, ly] = pts[Math.min(n, 13)]; c.fillStyle = GRN; c.beginPath(); c.arc(lx, ly, 16, 0, PI * 2); c.fill();
      txt(c, 'ค.ศ. 2010', 170, 1140, 28, 'rgba(255,255,255,.7)'); txt(c, '2023', 940, 1140, 28, 'rgba(255,255,255,.7)');
      label(c, 'ต้นทุนไฟฟ้าจากแสงอาทิตย์', 540, 170, app(su, .3), { size: 46 });
      if (card(c, 720, 420, 380, 160, app(su, at(.45)), GRN)) { txt(c, '−90%', 0, 4, 84, GRN, 'KB'); c.restore(); }
      label(c, 'ถูกที่สุดในหลายประเทศ', 540, 1220, app(su, at(.7)), { size: 44 });
    }
  };

  // ───────────────────────── pros 0..3
  T.sPros = function (c, u, stage, su) {
    const hdr = ['1. พลังงานหมุนเวียน', '2. สะอาด เงียบ', '3. ติดตั้งได้แทบทุกที่', '4. ดูแลง่าย อายุยาว'];
    if (stage === 0) {
      sky(c, '#0e3a1e', '#2f7a42');
      const a = (u * .6) % (PI * 2), x = 540 + Math.cos(a) * 300, y = 620 + Math.sin(a) * 300; c.save(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 6; c.setLineDash([16, 14]); c.beginPath(); c.arc(540, 620, 300, 0, PI * 2); c.stroke(); c.restore();
      sun(c, x, y, 70, u, 1); globe(c, 540, 620, 140, u);
      label(c, 'มีให้ใช้ทุกวัน ไม่มีวันหมด', 540, 1080, app(su, at(.45)), { size: 46 });
    } else if (stage === 1) {
      sky(c, '#0e3a1e', '#2f7a42');
      if (card(c, 290, 640, 460, 600, app(su, .4), '#ff7a7a')) { c.fillStyle = '#6f7a84'; c.fillRect(-150, -20, 300, 200); c.fillRect(60, -200, 50, 190); for (let k = 0; k < 5; k++) { const p = (u * .4 + k / 5) % 1; c.fillStyle = `rgba(80,80,80,${.7 * (1 - p)})`; c.beginPath(); c.arc(85 + 40 * p, -220 - 200 * p, 30 + 40 * p, 0, PI * 2); c.fill(); }
        txt(c, 'โรงไฟฟ้าเชื้อเพลิง', 0, 240, 38); c.restore(); }
      cross(c, 290, 560, 120, app(su, at(.25)));
      if (card(c, 790, 640, 460, 600, app(su, at(.2)), GRN)) { panel(c, 0, -40, 320, 210, 4, 6, (su * .4) % 1.5); txt(c, 'แผงโซลาร์', 0, 240, 38); c.restore(); }
      label(c, 'ไม่ปล่อยควัน ไม่มีเสียงดัง', 540, 1130, app(su, at(.5)), { size: 46, edge: GRN });
    } else if (stage === 2) {
      dayBg(c); sun(c, 900, 180, 60, u, 1); hills(c, 760, '#4f8a55', 160, .004, 1.2); ground(c, 1100);
      house(c, 200, 1080, 1.3, .3, 1, (u * .3) % 1.2);
      c.strokeStyle = '#55626e'; c.lineWidth = 12; c.beginPath(); c.moveTo(540, 1100); c.lineTo(540, 760); c.lineTo(620, 740); c.stroke(); tilted(c, 540, 700, 120, 70, 2, 3, (u * .3) % 1.5, -.3, .6);
      const lg = .5 + .5 * Math.sin(u * 2); const g = c.createRadialGradient(620, 760, 5, 620, 760, 120); g.addColorStop(0, `rgba(255,240,160,${.5 * lg})`); g.addColorStop(1, 'rgba(255,240,160,0)'); c.fillStyle = g; c.fillRect(500, 640, 240, 240);
      c.save(); c.translate(840, 640); c.fillStyle = '#8a5a30'; c.fillRect(-70, -30, 140, 90); c.fillStyle = '#c9a050'; c.beginPath(); c.moveTo(-90, -25); c.lineTo(0, -90); c.lineTo(90, -25); c.closePath(); c.fill(); c.restore(); tilted(c, 830, 570, 90, 50, 2, 3, (u * .3 + .3) % 1.5, -.3, .6);
      label(c, 'หลังคาบ้าน', 200, 1180, app(su, at(.3)), { size: 38 }); label(c, 'ไฟถนน', 540, 1180, app(su, at(.45)), { size: 38 }); label(c, 'หมู่บ้านบนดอย', 840, 480, app(su, at(.6)), { size: 38 });
    } else {
      sky(c, '#0e3a1e', '#2f7a42'); panel(c, 540, 560, 600, 400, 6, 10, (su * .3) % 1.5);
      const yrs = Math.min(25, Math.floor(cl((su - at(.4)) / 2.5) * 25)); if (card(c, 540, 1000, 520, 200, app(su, at(.4)), GRN)) { txt(c, yrs + (yrs >= 25 ? '+' : '') + ' ปี', 0, 6, 100, GRN, 'KB'); c.restore(); }
      label(c, 'แทบไม่มีชิ้นส่วนเคลื่อนไหว', 540, 260, app(su, at(.1)), { size: 44 });
    }
    label(c, hdr[stage], 540, 150, 1, { size: 50, edge: GRN });
  };

  // ───────────────────────── cons 0..4
  T.sCons = function (c, u, stage, su) {
    const hdr = ['1. ผลิตได้เฉพาะตอนมีแดด', '2. ใช้พื้นที่มาก', '3. แบตเตอรี่ยังแพง', '4. ฝุ่นบังแสง', '5. ต้องรีไซเคิลแผงเก่า'];
    sky(c, '#2a1016', '#5a2430');
    if (stage === 0) {
      c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 1050); c.lineTo(990, 1050); c.stroke();
      const p = cl((su - .3) / (D() * .6)); c.save(); c.beginPath(); c.rect(110, 300, 880 * p, 760); c.clip();
      c.fillStyle = 'rgba(255,216,58,.35)'; c.strokeStyle = C.yellow; c.lineWidth = 8; c.beginPath(); c.moveTo(110, 1050);
      for (let i = 0; i <= 96; i++) { const h = i / 4, x = 110 + 880 * i / 96; let v = h > 6 && h < 18.5 ? Math.sin((h - 6) / 12.5 * PI) : 0; v *= 1 - .55 * Math.exp(-((h - 14) ** 2) / 1.1); c.lineTo(x, 1050 - v * 560); } c.lineTo(990, 1050); c.fill(); c.stroke(); c.restore();
      moon(c, 170, 960, 34, 1); moon(c, 930, 960, 34, 1); sun(c, 540, 380, 40, u, 1); cloud(c, 690, 560, .8, app(su, at(.55)), 1);
      ['00:00', '06:00', '12:00', '18:00', '24:00'].forEach((s, i) => txt(c, s, 110 + i * 220, 1090, 28, 'rgba(255,255,255,.7)'));
      label(c, 'กลางคืน = 0', 200, 880, app(su, at(.35)), { size: 38, edge: '#ff7a7a' }); label(c, 'ฟ้าครึ้ม ผลิตได้น้อยลง', 700, 420, app(su, at(.6)), { size: 38, edge: '#ff7a7a' });
    } else if (stage === 1) {
      const a = app(su, at(.25));
      if (card(c, 260, 700, 360, 520, app(su, .3), '#ff7a7a')) { c.fillStyle = '#6f7a84'; c.fillRect(-60, -40, 120, 140); c.fillRect(20, -140, 30, 100); txt(c, 'โรงไฟฟ้าทั่วไป', 0, 200, 34); c.restore(); }
      if (card(c, 740, 700, 520, 720, a, C.yellow)) { for (let r = 0; r < 9; r++) for (let k = 0; k < 5; k++) { c.fillStyle = (r * 5 + k) / 45 < cl((su - at(.25)) / 2) ? '#2a56b8' : 'rgba(255,255,255,.08)'; c.fillRect(-210 + k * 86, -310 + r * 62, 76, 52); } txt(c, 'โซลาร์ฟาร์ม', 0, 320, 36); c.restore(); }
      label(c, 'ผลิตไฟเท่ากัน', 540, 1160, a, { size: 44 });
    } else if (stage === 2) {
      battery(c, 400, 660, 1.7, .5 + .4 * Math.sin(u));
      const ta = app(su, at(.35)); if (ta > 0) { c.save(); c.globalAlpha = ta; c.translate(760, 560); c.rotate(.2 + Math.sin(u * 2) * .05); c.fillStyle = '#f2c230'; rr(c, -130, -70, 260, 140, 20); c.fill(); c.fillStyle = '#7a5a10'; txt(c, '฿฿฿', 0, 6, 70, '#7a5a10', 'KB'); c.restore(); }
      label(c, 'เก็บไฟไว้ใช้ตอนกลางคืน', 540, 1080, app(su, at(.15)), { size: 44 }); label(c, 'ราคายังสูง', 760, 760, ta, { size: 44, edge: '#ff7a7a' });
    } else if (stage === 3) {
      const clean = app(su, at(.6), 1.2), dirt = cl((su - .3) / (D() * .45)) * (1 - clean);
      panel(c, 540, 600, 700, 440, 6, 10, -1);
      c.save(); c.beginPath(); c.rect(190, 380, 700 * (1 - clean) + 0.01, 440); c.clip(); for (let i = 0; i < 160; i++) { if (i / 160 > dirt) break; c.fillStyle = `rgba(150,120,80,.55)`; c.beginPath(); c.arc(200 + (i * 97) % 680, 390 + (i * 53) % 420, 10 + (i % 4) * 6, 0, PI * 2); c.fill(); } c.restore();
      if (clean > 0 && clean < 1) { c.fillStyle = 'rgba(190,230,255,.8)'; c.fillRect(190 + 700 * (1 - clean) - 10, 380, 20, 440); }
      const out = 1 - .45 * dirt; if (card(c, 540, 1040, 620, 150, 1, out > .8 ? GRN : '#ff7a7a')) { rr(c, -260, -24, 520, 48, 24); c.fillStyle = 'rgba(255,255,255,.12)'; c.fill(); rr(c, -260, -24, 520 * out, 48, 24); c.fillStyle = out > .8 ? GRN : '#ff7a7a'; c.fill(); c.restore(); }
      label(c, 'ไฟที่ผลิตได้', 540, 1160, 1, { size: 38 }); label(c, 'ทำความสะอาดเสมอ', 540, 290, clean, { size: 44, edge: GRN });
    } else {
      const sp = app(su, at(.25), 1); panel(c, 540, 520 - 80 * sp, 520, 320, 5, 8, -1);
      const it = [['แก้ว', '#bfe6ff'], ['อะลูมิเนียม', '#c9d2dc'], ['ซิลิคอน', '#7d8fa8']];
      it.forEach(([s, col], i) => { const a = app(su, at(.3) + i * .4, .5), x = 220 + i * 320; if (card(c, x, 960, 280, 180, a, col)) { txt(c, s, 0, 4, 42, col); c.restore(); } arrow(c, 540, 690, x, 860, col, 8, a); });
      c.save(); c.globalAlpha = app(su, at(.6)); c.translate(540, 1170); c.rotate(u); c.strokeStyle = GRN; c.lineWidth = 10; for (let k = 0; k < 3; k++) { c.rotate(PI * 2 / 3); c.beginPath(); c.arc(0, 0, 50, 0, 1.5); c.stroke(); } c.restore();
    }
    label(c, hdr[stage], 540, 150, 1, { size: 48, edge: '#ff7a7a' });
  };

  // ───────────────────────── recap chain, quiz, end
  T.sRecap = function (c, u, stage, su) {
    blueBg(c);
    const items = [['โฟตอนจากแสงแดด', C.yellow], ['เซลล์ซิลิคอน', NCOL], ['ไฟฟ้ากระแสตรง (DC)', '#ffb347'], ['อินเวอร์เตอร์', '#c9d2dc'], ['ไฟกระแสสลับ ใช้ในบ้าน', GRN]];
    items.forEach(([s, col], i) => { const t0 = .4 + i * D() * .17, a = app(su, t0, .5), y = 230 + i * 215; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y); rr(c, -420, -80, 840, 160, 40); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      c.save(); c.translate(-320, 0);
      if (i === 0) photon(c, 0, 0, 22, 1, 1.2);
      if (i === 1) { c.fillStyle = '#2a56b8'; c.fillRect(-50, -50, 100, 100); c.strokeStyle = 'rgba(200,220,255,.6)'; c.lineWidth = 3; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(k * 25, -50); c.lineTo(k * 25, 50); c.stroke(); } }
      if (i === 2) wave(c, -55, 20, 110, 30, 'dc', u, col);
      if (i === 3) { c.fillStyle = col; rr(c, -50, -55, 100, 110, 12); c.fill(); txt(c, '~', 0, 0, 60, '#0f1b2d', 'KB'); }
      if (i === 4) house(c, 0, 30, .5, 1, 1);
      c.restore(); txt(c, s, 40, 4, 52, '#fff'); c.restore();
      if (i < items.length - 1) arrow(c, 540, y + 88, 540, y + 128, col, 10, app(su, .4 + (i + 1) * D() * .17 - .3, .4)); });
  };
  T.sQuiz = function (c, u, stage, su) {
    sky(c, '#1b1240', '#3a2a7a'); soil(c);
    label(c, 'คำถามท้ายบท', 540, 160, 1, { size: 50 });
    if (card(c, 540, 430, 920, 280, app(su, .4), C.yellow)) { txt(c, 'บ้านที่ติดโซลาร์เซลล์', 0, -50, 52); txt(c, 'ทำไมต้องมีอินเวอร์เตอร์?', 0, 40, 56, C.yellow); c.restore(); }
    const opts = [['แผงผลิตไฟ DC แต่บ้านใช้ AC', true], ['เพื่อเพิ่มแสงแดด', false], ['เพื่อทำความสะอาดแผง', false], ['เพื่อให้แผงเย็นลง', false]];
    const rev = su > D() * .62;
    opts.forEach(([o, ok], i) => { const y = 700 + i * 140, a = app(su, 1.2 + i * .3, .4);
      if (card(c, 540, y, 860, 115, a, rev ? (ok ? GRN : '#555') : '#7cc6ff', rev && ok ? 'rgba(40,90,40,.95)' : 'rgba(10,22,40,.92)')) { c.globalAlpha *= rev && !ok ? .45 : 1; txt(c, o, 0, 4, 44); if (rev && ok) txt(c, '✓', 370, 0, 60, GRN, 'KB'); c.restore(); } });
  };
  T.sEnd = function (c, u, stage, su) {
    const p = cl(su / (D() * .8));
    sky(c, '#1a2a50', '#f0a868'); sun(c, 160, 260, 80, u, 1); hills(c, 1000, '#3a5a40', 50, .006, 2); ground(c, 1100, '#3f6a3f', '#243f26');
    const lit = app(su, D() * .78, .6); house(c, 760, 1060, 2.2, lit, 1, p > .55 && p < .8 ? (p - .55) * 4 : -1);
    if (lit > 0) { const g = c.createRadialGradient(760, 980, 20, 760, 980, 380); g.addColorStop(0, `rgba(255,214,120,${.45 * lit})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(380, 600, 760, 760); }
    const pts = [[160, 260], [580, 760], [700, 840], [760, 990]];
    c.save(); c.strokeStyle = 'rgba(255,216,58,.5)'; c.lineWidth = 6; c.setLineDash([16, 14]); poly(c, pts); c.stroke(); c.restore();
    const [x, y] = along(pts, Math.min(.999, p)); photon(c, x, y, 18, p < 1 ? 1 : 0, .9);
    label(c, 'แสงเดินทาง 8 นาที', 540, 170, app(su, .5), { size: 50 });
    label(c, '→ แสงสว่างในบ้านคุณ', 600, 1210, lit, { size: 48, edge: GRN });
  };
  window.SK = { D, at, txt, card, dayBg, blueBg, nightBg, spaceBg, ground, hills, panel, tilted, house, photon, electron, poly, along, wire, bolt, rays, wave, gear, cross, year, globe, battery, pylon, GRN, ORG, NCOL, PCOL };
})();
