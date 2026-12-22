// Explainer animations drawn on a 2D canvas. Every function is a pure function of time.
// TOON[name](ctx, u, stage, su) : u = seconds since the animation group began, stage = scene index in the group,
// su = seconds since the current stage began.
(function () {
  const W = 1080, H = 1920, PI = Math.PI;
  const C = { ink: '#0f1b2d', sky1: '#0b2a4a', sky2: '#1f5f8f', water: '#2f8fd8', water2: '#1d6fb3', foam: '#cfeeff',
    rock: '#5b4a3c', rock2: '#7a6552', grass: '#3f8f4a', concrete: '#9aa4ad', concrete2: '#6f7a84', yellow: '#FFD83A',
    copper: '#d9823b', red: '#e2463d', blue: '#3a6fe0', white: '#f4f7fb' };
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  const app = (u, t0, d = .6) => ease((u - t0) / d);
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function label(c, txt, x, y, a = 1, opt = {}) {
    if (a <= 0) return; const fs = opt.size || 44; c.save(); c.globalAlpha *= a; c.font = `${fs}px K`;
    const w = c.measureText(txt).width + fs * 1.3, h = fs * 1.6;
    x = Math.max(w / 2 + 24, Math.min(W - w / 2 - 24, x));
    c.translate(x, y + (1 - a) * 24);
    c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 22; c.shadowOffsetY = 6;
    rr(c, -w / 2, -h / 2, w, h, 16); c.fillStyle = opt.bg || 'rgba(12,20,32,.78)'; c.fill();
    c.shadowColor = 'transparent'; c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.18)'; c.stroke();
    c.fillStyle = opt.edge || C.yellow; rr(c, -w / 2, -h / 2, fs * .22, h, 6); c.fill();
    c.fillStyle = opt.color || C.white; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, fs * .12, fs * .06); c.restore();
  }
  function arrow(c, x1, y1, x2, y2, col, lw = 10, a = 1) {
    if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'round';
    const ang = Math.atan2(y2 - y1, x2 - x1), hl = lw * 3;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(ang) * hl * .6, y2 - Math.sin(ang) * hl * .6); c.stroke();
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - Math.cos(ang - .45) * hl, y2 - Math.sin(ang - .45) * hl); c.lineTo(x2 - Math.cos(ang + .45) * hl, y2 - Math.sin(ang + .45) * hl); c.closePath(); c.fill(); c.restore();
  }
  function sky(c, top, bot) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function sun(c, x, y, r, u, a = 1) {
    c.save(); c.globalAlpha *= a; const g = c.createRadialGradient(x, y, r * .3, x, y, r * 3); g.addColorStop(0, 'rgba(255,220,120,.55)'); g.addColorStop(1, 'rgba(255,220,120,0)');
    c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    c.translate(x, y); c.rotate(u * .25); c.strokeStyle = '#ffd25a'; c.lineWidth = 9; c.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a2 = i * PI / 6, l = r * (1.35 + .12 * Math.sin(u * 3 + i)); c.beginPath(); c.moveTo(Math.cos(a2) * r * 1.15, Math.sin(a2) * r * 1.15); c.lineTo(Math.cos(a2) * l, Math.sin(a2) * l); c.stroke(); }
    c.beginPath(); c.arc(0, 0, r, 0, PI * 2); c.fillStyle = '#ffcc3d'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#f0a020'; c.stroke(); c.restore();
  }
  function moon(c, x, y, r, a = 1) { c.save(); c.globalAlpha *= a; c.fillStyle = '#f3f0d8'; c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.fill(); c.fillStyle = '#0a1630'; c.beginPath(); c.arc(x + r * .45, y - r * .2, r * .9, 0, PI * 2); c.fill(); c.restore(); }
  function stars(c, a) { if (a <= 0) return; c.save(); c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { const x = (i * 397) % W, y = (i * 211) % 700 + 60; c.globalAlpha = a * (.4 + .6 * ((i * 37) % 10) / 10); c.fillRect(x, y, 4, 4); } c.restore(); }
  function cloud(c, x, y, s, a = 1, dark = 0) {
    if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
    const col = dark ? '#8fa3b8' : '#f2f7fc'; c.fillStyle = col; c.strokeStyle = dark ? '#5d7088' : '#b8cde0'; c.lineWidth = 5;
    c.beginPath(); for (const [cx, cy, r] of [[-70, 10, 50], [-20, -25, 65], [45, -10, 55], [90, 15, 40], [10, 25, 50]]) { c.moveTo(cx + r, cy); c.arc(cx, cy, r, 0, PI * 2); } c.fill(); c.restore();
  }
  function waves(c, y0, x0, x1, u, col, amp = 10) {
    c.beginPath(); c.moveTo(x0, H); c.lineTo(x0, y0); for (let x = x0; x <= x1; x += 12) c.lineTo(x, y0 + Math.sin(x * .025 + u * 2.2) * amp + Math.sin(x * .061 - u * 1.3) * amp * .4);
    c.lineTo(x1, H); c.closePath(); c.fillStyle = col; c.fill();
  }
  function bulb(c, x, y, glow) {
    c.save(); if (glow > 0) { const g = c.createRadialGradient(x, y, 10, x, y, 220); g.addColorStop(0, `rgba(255,230,120,${.75 * glow})`); g.addColorStop(1, 'rgba(255,230,120,0)'); c.fillStyle = g; c.fillRect(x - 220, y - 220, 440, 440); }
    c.beginPath(); c.arc(x, y, 62, 0, PI * 2); c.fillStyle = `rgb(${120 + 135 * glow},${120 + 110 * glow},${90 + 30 * glow})`; c.fill(); c.lineWidth = 6; c.strokeStyle = '#2a2a2a'; c.stroke();
    c.fillStyle = '#8b96a0'; rr(c, x - 32, y + 52, 64, 50, 8); c.fill(); c.stroke();
    c.strokeStyle = glow > .2 ? '#fff4b0' : '#666'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 14, y + 42); c.lineTo(x - 14, y + 5); c.moveTo(x + 14, y + 42); c.lineTo(x + 14, y + 5); c.stroke(); c.beginPath(); for (let k = 0; k <= 12; k++) { const xx = x - 14 + k * 28 / 12; c.lineTo(xx, y + 5 - Math.abs(Math.sin(k * PI / 3)) * 10); } c.stroke(); c.restore();
  }

  function soil(c, seaTo = 0) {
    const g = c.createLinearGradient(0, 1240, 0, H); g.addColorStop(0, '#3b2e24'); g.addColorStop(1, '#120d0a'); c.fillStyle = g; c.fillRect(seaTo, 1240, W - seaTo, H - 1240);
    if (seaTo) { const s = c.createLinearGradient(0, 1240, 0, H); s.addColorStop(0, '#0b3e66'); s.addColorStop(1, '#04101e'); c.fillStyle = s; c.fillRect(0, 1240, seaTo, H - 1240); }
    c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 3; for (let y = 1300; y < H; y += 70) { c.beginPath(); c.moveTo(seaTo, y); for (let x = seaTo; x <= W; x += 60) c.lineTo(x, y + Math.sin(x * .02 + y) * 8); c.stroke(); }
  }
  // 1. Water cycle ------------------------------------------------------------
  function cycle(c, u, stage, su) {
    sky(c, '#0d3358', '#3d86b8');
    sun(c, 210, 330, 85, u, 1);
    // mountain
    c.fillStyle = C.rock; c.beginPath(); c.moveTo(470, 1100); c.lineTo(840, 520); c.lineTo(1080, 760); c.lineTo(1080, 1100); c.closePath(); c.fill();
    c.fillStyle = C.rock2; c.beginPath(); c.moveTo(840, 520); c.lineTo(1080, 760); c.lineTo(1080, 1100); c.lineTo(900, 1100); c.closePath(); c.fill();
    c.fillStyle = '#eef4fa'; c.beginPath(); c.moveTo(840, 520); c.lineTo(760, 645); c.lineTo(800, 625); c.lineTo(840, 660); c.lineTo(880, 620); c.lineTo(920, 600); c.closePath(); c.fill();
    c.fillStyle = C.grass; c.beginPath(); c.moveTo(380, 1230); c.quadraticCurveTo(620, 1040, 1080, 1080); c.lineTo(1080, 1250); c.lineTo(380, 1250); c.closePath(); c.fill();
    // river from mountain to sea
    const rv = [[850, 700], [800, 830], [860, 950], [720, 1060], [560, 1130], [420, 1170]];
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = C.water2; c.lineWidth = 34; c.beginPath(); rv.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke();
    c.strokeStyle = C.foam; c.lineWidth = 8; c.setLineDash([26, 34]); c.lineDashOffset = -u * 120; c.globalAlpha = stage >= 2 ? 1 : .55; c.stroke(); c.restore();
    // ocean
    waves(c, 1150, 0, 520, u, C.water2, 9); waves(c, 1175, 0, 520, u * 1.3 + 2, C.water, 7);
    soil(c, 470);
    // evaporation
    const ev = stage === 0 ? 1 : .45;
    for (let i = 0; i < 6; i++) {
      const x = 90 + i * 70, ph = ((u * .45 + i * .37) % 1), y = 1120 - ph * 430;
      c.save(); c.globalAlpha = ev * Math.sin(ph * PI); c.strokeStyle = '#d8f1ff'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
      for (let k = 0; k < 8; k++) c.lineTo(x + Math.sin(k * 1.1 + u * 3 + i) * 10, y + 70 - k * 10); c.stroke(); c.restore();
    }
    // clouds drift from sea toward mountain
    const cf = stage >= 1 ? ease(su / 4 + (stage > 1 ? 1 : 0)) : 0;
    const cx = 300 + cf * 470, cy = 560 - cf * 40;
    cloud(c, 240 + Math.sin(u * .3) * 15, 640, 1.0, stage === 0 ? app(u, 4, 2) * .9 : 0);
    cloud(c, cx, cy, 1.25, stage >= 1 ? 1 : 0, stage >= 1 && cf > .7 ? 1 : 0);
    // rain over mountain
    if (stage >= 1) {
      const ra = stage === 1 ? app(su, 4.5, .8) : 1;
      c.save(); c.globalAlpha = ra; c.strokeStyle = '#a9dcff'; c.lineWidth = 5; c.lineCap = 'round';
      for (let i = 0; i < 26; i++) { const x = cx - 110 + (i * 53) % 230, ph = (u * 1.6 + i * .23) % 1, y = cy + 60 + ph * 300; c.beginPath(); c.moveTo(x - ph * 10, y); c.lineTo(x - ph * 10 - 6, y + 30); c.stroke(); }
      c.restore();
    }
    // loop arrow hint
    arrow(c, 470, 820, 610, 600, 'rgba(255,216,58,.9)', 9, stage === 0 ? app(su, 5, .6) : 0);
    // labels
    label(c, 'น้ำระเหยเป็นไอ', 290, 860, stage === 0 ? app(su, 2.2) : 0);
    label(c, 'ควบแน่นเป็นเมฆ', cx, cy - 150, stage === 1 ? app(su, 1) : 0);
    label(c, 'ฝนตกบนภูเขา', 820, 1000, stage === 1 ? app(su, 5) : 0);
    label(c, 'ไหลกลับสู่ทะเล', 620, 1000, stage === 2 ? app(su, .8) : 0);
    label(c, 'วัฏจักรน้ำ', 540, 170, stage === 2 ? app(su, 3.5) : stage === 3 ? 1 : 0, { size: 64 });
    if (stage === 3) {
      const a = app(su, .5, 1); c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(255,210,90,.85)'; c.lineWidth = 14; c.lineCap = 'round';
      for (let k = 0; k < 3; k++) { const a0 = u * .6 + k * 2.094; c.beginPath(); c.arc(540, 820, 300, a0, a0 + 1.6); c.stroke();
        const ax = 540 + Math.cos(a0 + 1.6) * 300, ay = 820 + Math.sin(a0 + 1.6) * 300, d = a0 + 1.6 + PI / 2;
        c.beginPath(); c.moveTo(ax + Math.cos(d) * 34, ay + Math.sin(d) * 34); c.lineTo(ax + Math.cos(d + 2.3) * 30, ay + Math.sin(d + 2.3) * 30); c.lineTo(ax + Math.cos(d - 2.3) * 30, ay + Math.sin(d - 2.3) * 30); c.closePath(); c.fillStyle = 'rgba(255,210,90,.85)'; c.fill(); }
      c.restore();
      label(c, 'พลังงานมาจากดวงอาทิตย์', 540, 330, app(su, 1.5), { size: 50 });
      label(c, 'หมุนเวียนไม่มีวันหมด', 540, 1080, app(su, 6), { size: 46, edge: '#9fe870' });
    }
  }

  // 2. Potential -> kinetic -----------------------------------------------------
  function energy(c, u, S, su) {
    const stage = S === 0 ? -1 : S >= 2 ? 1 : 0; if (S === 3) su += 20;
    sky(c, '#0b2440', '#2a6a96');
    // ground and gorge
    c.fillStyle = C.rock; c.beginPath(); c.moveTo(0, 380); c.lineTo(0, 1250); c.lineTo(1080, 1250); c.lineTo(1080, 1130); c.lineTo(560, 1130); c.lineTo(560, 380); c.closePath(); c.fill();
    // reservoir water
    const g = c.createLinearGradient(0, 430, 0, 1100); g.addColorStop(0, '#3aa0e8'); g.addColorStop(1, '#14507f');
    const lvl = S === 0 ? .35 + .65 * ease((su - .5) / 6) : 1, top = 1130 - 690 * lvl;
    c.fillStyle = g; c.fillRect(0, top, 470, 1130 - top);
    for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(40 + ((i * 120 + u * 30) % 380), top + 15 + i * 6, 60, 5); }
    // dam
    c.fillStyle = C.concrete; c.beginPath(); c.moveTo(470, 400); c.lineTo(540, 400); c.lineTo(600, 1130); c.lineTo(470, 1130); c.closePath(); c.fill();
    c.strokeStyle = C.concrete2; c.lineWidth = 6; c.stroke();
    // height arrow
    const ha = stage < 0 ? 0 : stage === 0 ? app(su, 1.5) : 1;
    c.save(); c.globalAlpha = ha; c.setLineDash([16, 14]); c.strokeStyle = C.yellow; c.lineWidth = 5; c.beginPath(); c.moveTo(700, 440); c.lineTo(1000, 440); c.stroke(); c.restore();
    arrow(c, 860, 1110, 860, 460, C.yellow, 9, ha); arrow(c, 860, 470, 860, 1120, C.yellow, 9, ha);
    label(c, 'ความสูง', 960, 780, ha, { size: 40 });
    // falling water (stage 1)
    const op = stage >= 1 ? app(su, .3, 1) : 0;
    if (op > 0) {
      c.save(); c.globalAlpha = op; c.strokeStyle = '#6cc4ff'; c.lineWidth = 40; c.lineCap = 'round';
      c.beginPath(); c.moveTo(600, 470); c.quadraticCurveTo(700, 520, 740, 1120); c.stroke();
      c.strokeStyle = C.foam; c.lineWidth = 8; c.setLineDash([30, 40]); c.lineDashOffset = -u * 400; c.stroke();
      c.setLineDash([]); for (let i = 0; i < 10; i++) { const p = (u * 1.4 + i * .17) % 1; c.fillStyle = 'rgba(220,245,255,.8)'; c.beginPath(); c.arc(740 + Math.sin(i * 3) * 50 * p, 1120 - p * 40, 10 + 14 * p, 0, PI * 2); c.fill(); }
      // speed lines
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 5; for (let i = 0; i < 3; i++) { const y = 700 + i * 140 + ((u * 220) % 140); c.beginPath(); c.moveTo(800, y); c.lineTo(800, y + 60); c.stroke(); }
      c.restore();
    }
    // energy bars
    const pe = stage < 0 ? .5 * lvl * app(su, 6, 1) : stage === 0 ? .35 + .65 * app(su, 3, 2) : 1 - ease(su / 7), ke = stage <= 0 ? 0 : ease(su / 7);
    const bx = 120, by = 180;
    c.save(); rr(c, 60, 120, 960, 230, 28); c.fillStyle = 'rgba(8,18,32,.78)'; c.fill();
    c.font = '40px K'; c.fillStyle = C.white; c.textBaseline = 'middle';
    c.fillText('พลังงานศักย์', bx - 20, by + 10); c.fillText('พลังงานจลน์', bx - 20, by + 110);
    rr(c, 420, by - 15, 540, 50, 25); c.fillStyle = '#26364a'; c.fill(); rr(c, 420, by + 85, 540, 50, 25); c.fill();
    if (pe > .01) { rr(c, 420, by - 15, 540 * pe, 50, 25); c.fillStyle = '#3aa0e8'; c.fill(); }
    if (ke > .01) { rr(c, 420, by + 85, 540 * ke, 50, 25); c.fillStyle = '#ff9f2e'; c.fill(); }
    c.restore();
    if (S === 3) { c.fillStyle = '#3d4b58'; c.beginPath(); c.arc(760, 1140, 92, 0, PI * 2); c.fill(); turbine(c, 760, 1140, 84, u * 5); }
    soil(c);
    label(c, 'แรงโน้มถ่วง', 640, 1040, stage >= 1 && S !== 3 ? app(su, 2) : 0, { size: 40 });
    label(c, 'น้ำถูกกักไว้หลังเขื่อน', 260, 560, S === 0 ? app(su, 1) : 0, { size: 42 });
    label(c, 'สะสมพลังงาน', 260, 900, S === 0 ? app(su, 6.5) : 0, { size: 48 });
    label(c, 'จับพลังงานด้วยกังหัน', 760, 960, S === 3 ? app(su - 20, 3) : 0, { size: 44 });
  }

  // 3. Plant cross-section --------------------------------------------------------
  const PATH = [[330, 940], [430, 940], [470, 960], [700, 1120], [760, 1150], [800, 1170], [900, 1190], [1080, 1190]];
  function along(t) { let L = []; let tot = 0; for (let i = 1; i < PATH.length; i++) { const d = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); L.push(d); tot += d; }
    let s = t * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i]) { const k = s / L[i]; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * k, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * k]; } s -= L[i]; } return PATH[PATH.length - 1]; }
  function turbine(c, x, y, r, ang) { c.save(); c.translate(x, y); c.rotate(ang); for (let i = 0; i < 8; i++) { c.rotate(PI / 4); c.fillStyle = '#c9d2da'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * .6, -r * .3, r, 0); c.quadraticCurveTo(r * .6, r * .15, 0, 0); c.fill(); }
    c.beginPath(); c.arc(0, 0, r * .25, 0, PI * 2); c.fillStyle = '#7d8a96'; c.fill(); c.restore(); }
  function glow(c, x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = C.yellow; c.lineWidth = 8; c.setLineDash([18, 12]); c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.stroke(); c.restore(); }
  function section(c, u, S, su) {
    const stage = S - 1;
    sky(c, '#0a1e36', '#24597f');
    // ground
    c.fillStyle = '#4a3b2f'; c.fillRect(0, 1000, W, 260); c.fillStyle = C.rock; c.beginPath(); c.moveTo(0, 1000); c.lineTo(380, 1000); c.lineTo(380, 520); c.lineTo(0, 520); c.closePath(); c.globalAlpha = 0; c.fill(); c.globalAlpha = 1;
    // reservoir
    const g = c.createLinearGradient(0, 560, 0, 1000); g.addColorStop(0, '#3aa0e8'); g.addColorStop(1, '#14507f'); c.fillStyle = g; c.fillRect(0, 560, 400, 440);
    for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(30 + ((i * 130 + u * 25) % 330), 575 + i * 8, 55, 5); }
    // dam wall
    c.fillStyle = C.concrete; c.beginPath(); c.moveTo(390, 500); c.lineTo(450, 500); c.lineTo(560, 1000); c.lineTo(390, 1000); c.closePath(); c.fill(); c.strokeStyle = C.concrete2; c.lineWidth = 5; c.stroke();
    // intake grate
    c.fillStyle = '#2b3a48'; c.fillRect(372, 900, 22, 80); c.strokeStyle = '#c0c8d0'; c.lineWidth = 3; for (let y = 904; y < 980; y += 12) { c.beginPath(); c.moveTo(372, y); c.lineTo(394, y); c.stroke(); }
    // penstock pipe
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#55626e'; c.lineWidth = 62; c.beginPath(); PATH.slice(0, 6).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke();
    c.strokeStyle = '#2f8fd8'; c.lineWidth = 44; c.stroke(); c.restore();
    // powerhouse
    c.fillStyle = '#d9dde2'; c.fillRect(640, 820, 330, 400); c.fillStyle = '#b9c0c8'; c.fillRect(640, 800, 330, 30); c.strokeStyle = '#8a949e'; c.lineWidth = 5; c.strokeRect(640, 820, 330, 400);
    // tailrace river
    waves(c, 1185, 860, 1080, u, C.water2, 6);
    // water particles
    const sp = stage >= 1 ? 1 : .55;
    for (let i = 0; i < 22; i++) { const p = (u * .16 * sp + i / 22) % 1; const [x, y] = along(p); c.fillStyle = 'rgba(220,245,255,.9)'; c.beginPath(); c.arc(x, y, 8, 0, PI * 2); c.fill(); }
    // turbine + generator + shaft
    const rot = u * (stage >= 2 ? 6 : 1.2);
    c.fillStyle = '#3d4b58'; c.beginPath(); c.arc(790, 1130, 78, 0, PI * 2); c.fill();
    turbine(c, 790, 1130, 70, rot);
    c.fillStyle = '#9aa6b2'; c.fillRect(778, 930, 24, 150); c.fillStyle = '#5f6c78'; for (let k = 0; k < 5; k++) { const yy = 935 + ((k * 30 + rot * 30) % 150); c.fillRect(778, yy, 24, 8); }
    c.fillStyle = '#c0582e'; rr(c, 700, 860, 180, 90, 18); c.fill(); c.strokeStyle = '#7a3418'; c.lineWidth = 5; c.stroke();
    // sparks from generator in stage 3
    if (stage >= 3) { c.save(); c.strokeStyle = C.yellow; c.lineWidth = 6; c.globalAlpha = app(su, 1); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + u * 2; c.beginPath(); c.moveTo(790 + Math.cos(a) * 110, 905 + Math.sin(a) * 60); c.lineTo(790 + Math.cos(a) * 150, 905 + Math.sin(a) * 85); c.stroke(); } c.restore(); }
    soil(c);
    label(c, 'ภายในโรงไฟฟ้าพลังน้ำ', 540, 230, 1, { size: 58 });
    // highlights & labels by stage
    const hl = stage < 0 ? null : [[383, 940, 70, 'ช่องรับน้ำ + ตะแกรง', 300, 780], [580, 1030, 95, 'ท่อส่งน้ำ', 400, 1120], [790, 1130, 105, 'กังหันน้ำ (เทอร์ไบน์)', 560, 700], [790, 905, 120, 'เครื่องกำเนิดไฟฟ้า', 540, 700]][stage];
    if (S === 0) { label(c, 'น้ำเดินทางผ่านอะไรบ้าง?', 540, 360, app(su, 3), { size: 50 }); }
    if (hl) { glow(c, hl[0], hl[1], hl[2], app(su, .5)); label(c, hl[3], hl[4], hl[5], app(su, .5), { size: 46 }); }
    if (stage === 3) label(c, 'พลังงานกล', 900, 1010, app(su, 2.5), { size: 38, edge: '#ff9f2e' });
    label(c, 'อ่างเก็บน้ำ', 190, 470, 1, { size: 40, edge: '#7cc6ff' });
    label(c, 'โรงไฟฟ้า', 805, 760, stage < 2 ? 1 : 0, { size: 40, edge: '#7cc6ff' });
  }

  // 4. Magnet & coil (induction) --------------------------------------------------
  function induction(c, u, stage, su) {
    sky(c, '#0a1424', '#1b2f4a');
    const cx = 540, cy = 800, R = 300, ang = u * 2.4;
    // stator ring with copper coils
    c.beginPath(); c.arc(cx, cy, R + 70, 0, PI * 2); c.arc(cx, cy, R - 10, 0, PI * 2, true); c.fillStyle = '#3c4754'; c.fill();
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.save(); c.translate(cx + Math.cos(a) * (R + 30), cy + Math.sin(a) * (R + 30)); c.rotate(a);
      const lit = stage >= 1 ? Math.max(0, Math.cos(a - ang)) : 0;
      c.fillStyle = C.copper; rr(c, -34, -46, 68, 92, 12); c.fill(); c.strokeStyle = '#8a4a1c'; c.lineWidth = 3; for (let k = -36; k <= 36; k += 9) { c.beginPath(); c.moveTo(-34, k); c.lineTo(34, k); c.stroke(); }
      if (lit > .3) { c.fillStyle = `rgba(255,230,90,${(lit - .3) * .8})`; rr(c, -34, -46, 68, 92, 12); c.fill(); }
      c.restore(); }
    // rotating magnet
    c.save(); c.translate(cx, cy); c.rotate(ang);
    rr(c, -230, -60, 230, 120, 18); c.fillStyle = C.red; c.fill(); rr(c, 0, -60, 230, 120, 18); c.fillStyle = C.blue; c.fill();
    c.font = '70px KB'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('N', -150, 4); c.fillText('S', 150, 4);
    // field lines
    c.strokeStyle = 'rgba(160,200,255,.35)'; c.lineWidth = 4; for (const k of [1, 1.4]) { c.beginPath(); c.ellipse(0, -70 * k, 210, 80 * k, 0, PI, 0); c.stroke(); c.beginPath(); c.ellipse(0, 70 * k, 210, 80 * k, 0, 0, PI); c.stroke(); }
    c.restore();
    c.beginPath(); c.arc(cx, cy, 26, 0, PI * 2); c.fillStyle = '#ddd'; c.fill();
    // wires to bulb
    const cur = stage >= 1 ? Math.abs(Math.sin(ang)) * app(su, .3) : 0;
    c.strokeStyle = '#c77a35'; c.lineWidth = 12; c.beginPath(); c.moveTo(cx - 60, cy - R - 70); c.lineTo(cx - 60, 380); c.lineTo(cx - 25, 330); c.stroke(); c.beginPath(); c.moveTo(cx + 60, cy - R - 70); c.lineTo(cx + 60, 380); c.lineTo(cx + 25, 330); c.stroke();
    if (stage >= 1) for (let i = 0; i < 8; i++) { const p = (u * .8 + i / 8) % 1; const y = cy - R - 70 - p * (cy - R - 70 - 380); c.fillStyle = `rgba(255,240,120,${.9 * app(su, .3)})`; c.beginPath(); c.arc(cx - 60, y, 9, 0, PI * 2); c.fill(); c.beginPath(); c.arc(cx + 60, 380 + p * (cy - R - 70 - 380), 9, 0, PI * 2); c.fill(); }
    bulb(c, cx, 250, cur);
    label(c, 'แม่เหล็ก', cx, cy + R + 125, stage === 0 ? app(su, 1) : stage === 1 ? 1 : 0, { size: 44 });
    label(c, 'ขดลวดทองแดง', 820, 470, stage === 0 ? app(su, 3) : 1, { size: 40, edge: C.copper });
    label(c, 'กระแสไฟฟ้า!', 260, 300, stage === 1 ? app(su, 1.2) : 0, { size: 44 });
    if (stage === 2) {
      const a = app(su, .2, .8); c.save(); c.globalAlpha = a * .7; c.fillStyle = '#050b16'; c.fillRect(0, 0, W, H); c.globalAlpha = a;
      c.translate(540, 760); rr(c, -420, -330, 840, 660, 40); c.fillStyle = '#f3ead6'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#b08a4e'; c.stroke();
      // portrait silhouette
      c.fillStyle = '#4a3a2a'; c.beginPath(); c.arc(0, -120, 95, 0, PI * 2); c.fill(); c.beginPath(); c.moveTo(-170, 60); c.quadraticCurveTo(0, -60, 170, 60); c.lineTo(170, 80); c.lineTo(-170, 80); c.closePath(); c.fill();
      c.fillStyle = '#6b5640'; c.beginPath(); c.arc(-80, -150, 40, 0, PI * 2); c.arc(80, -150, 40, 0, PI * 2); c.fill();
      c.font = '62px K'; c.fillStyle = '#2b1d10'; c.textAlign = 'center'; c.fillText('ไมเคิล ฟาราเดย์', 0, 160);
      c.font = '50px K'; c.fillStyle = '#9a5a1a'; c.fillText('ค.ศ. 1831', 0, 235);
      c.restore();
      label(c, 'หัวใจของโรงไฟฟ้าแทบทุกชนิด', 540, 1200, app(su, 4.5), { size: 44 });
    }
  }

  // 5. Energy chain -----------------------------------------------------------------
  function chain(c, u, stage, su) {
    sky(c, '#0b1f36', '#173d62');
    const items = [['พลังงานศักย์', '#3aa0e8'], ['พลังงานจลน์', '#5fd1c4'], ['พลังงานกล', '#ff9f2e'], ['พลังงานไฟฟ้า', C.yellow]];
    const t0 = [1.0, 3.4, 5.6, 7.6];
    items.forEach(([txt, col], i) => {
      const a = app(u, t0[i], .5), y = 250 + i * 255; if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * 120, y);
      rr(c, -400, -90, 800, 180, 40); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
      // icon
      c.save(); c.translate(-290, 0);
      if (i === 0) { c.fillStyle = col; c.fillRect(-55, -40, 80, 80); c.fillStyle = C.concrete; c.fillRect(25, -60, 22, 100); }
      if (i === 1) { c.strokeStyle = col; c.lineWidth = 16; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const yy = ((u * 80 + k * 30) % 90) - 45; c.beginPath(); c.moveTo(-40 + k * 30, yy - 15); c.lineTo(-40 + k * 30, yy + 15); c.stroke(); } }
      if (i === 2) { c.rotate(u * 3); c.fillStyle = col; for (let k = 0; k < 8; k++) { c.rotate(PI / 4); c.fillRect(-12, -62, 24, 30); } c.beginPath(); c.arc(0, 0, 40, 0, PI * 2); c.fill(); c.fillStyle = '#0a1628'; c.beginPath(); c.arc(0, 0, 14, 0, PI * 2); c.fill(); }
      if (i === 3) { c.fillStyle = col; c.beginPath(); c.moveTo(10, -65); c.lineTo(-35, 8); c.lineTo(-2, 8); c.lineTo(-14, 65); c.lineTo(38, -12); c.lineTo(4, -12); c.closePath(); c.fill(); }
      c.restore();
      c.font = '62px K'; c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(txt, -180, 6); c.restore();
      if (i < 3) arrow(c, 540, y + 100, 540, y + 160, col, 12, app(u, t0[i + 1] - .3, .4));
    });
  }

  // 6. Pumped storage -------------------------------------------------------------
  function pumped(c, u, stage, su) {
    const night = stage === 1 ? app(su, 0, 1) : stage === 2 ? 1 - app(su, 0, 1) : 0;
    sky(c, night > .5 ? '#050b1c' : '#103a63', night > .5 ? '#14284a' : '#4b8fc0');
    c.save(); c.globalAlpha = night; sky(c, '#040a1a', '#14284a'); c.restore();
    stars(c, night); moon(c, 220, 300, 70, night); sun(c, 220, 300, 75, u, stage === 2 ? app(su, .5, 1) : stage === 0 ? 1 : 0);
    // mountain with upper reservoir
    c.fillStyle = C.rock; c.beginPath(); c.moveTo(380, 1250); c.lineTo(760, 520); c.lineTo(1080, 520); c.lineTo(1080, 1250); c.closePath(); c.fill();
    // upper reservoir level
    const lvl = stage === 0 ? .5 : stage === 1 ? .5 + .4 * ease(su / 6) : .9 - .6 * ease(su / 7);
    c.fillStyle = '#2b2219'; c.fillRect(790, 460, 260, 130);
    c.fillStyle = C.water; c.fillRect(800, 580 - 110 * lvl, 240, 110 * lvl);
    // lower reservoir
    c.fillStyle = '#2b2219'; c.fillRect(0, 1060, 470, 190);
    const lv2 = 1 - (lvl - .5) * .8; c.fillStyle = C.water2; c.fillRect(0, 1250 - 170 * lv2, 470, 170 * lv2);
    // pipe
    c.save(); c.lineCap = 'round'; c.strokeStyle = '#55626e'; c.lineWidth = 46; c.beginPath(); c.moveTo(820, 560); c.lineTo(560, 1000); c.lineTo(420, 1130); c.stroke(); c.strokeStyle = '#2f8fd8'; c.lineWidth = 30; c.stroke(); c.restore();
    // powerhouse/pump
    c.fillStyle = '#d9dde2'; rr(c, 500, 930, 140, 110, 14); c.fill(); c.strokeStyle = '#8a949e'; c.lineWidth = 5; c.stroke();
    // flow particles
    const dir = stage === 1 ? -1 : stage === 2 ? 1 : 0;
    if (dir) for (let i = 0; i < 14; i++) { let p = (u * .22 + i / 14) % 1; if (dir < 0) p = 1 - p; const x = 820 + (420 - 820) * p, y = 560 + (1130 - 560) * p; c.fillStyle = '#dff4ff'; c.beginPath(); c.arc(x, y, 9, 0, PI * 2); c.fill(); }
    soil(c);
    label(c, 'อ่างบน', 920, 400, 1, { size: 42, edge: '#7cc6ff' });
    label(c, 'อ่างล่าง', 235, 990, 1, { size: 42, edge: '#7cc6ff' });
    label(c, 'กลางคืน: ใช้ไฟส่วนเกิน สูบน้ำขึ้น', 540, 170, stage === 1 ? app(su, .8) : 0, { size: 44 });
    label(c, 'ช่วงคนใช้ไฟมาก: ปล่อยน้ำผลิตไฟ', 540, 170, stage === 2 ? app(su, .8) : 0, { size: 44 });
    if (stage === 1) arrow(c, 690, 860, 760, 740, C.yellow, 12, app(su, 1.5));
    if (stage === 2) arrow(c, 690, 740, 620, 860, C.yellow, 12, app(su, 1));
    // battery
    if (stage === 2) { const a = app(su, 4, .6); c.save(); c.globalAlpha = a; c.translate(220, 640); rr(c, -90, -150, 180, 300, 24); c.fillStyle = 'rgba(10,22,40,.9)'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#9fe870'; c.stroke(); c.fillStyle = '#9fe870'; c.fillRect(-35, -175, 70, 25);
      const f = .3 + .7 * Math.abs(Math.sin(u * 1.5)); c.fillRect(-70, 130 - 260 * f, 140, 260 * f); c.restore(); label(c, 'แบตเตอรี่ยักษ์', 220, 850, a, { size: 42, edge: '#9fe870' }); }
  }

  window.TOON = { cycle, energy, section, induction, chain, pumped };
  window.TK = { W, H, PI, C, cl, ease, app, rr, label, arrow, sky, sun, moon, stars, cloud, waves, bulb, soil, turbine };
})();
