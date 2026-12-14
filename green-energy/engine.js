// Frame engine: draw(t) paints one frame of the current video into #stage.
// Style: vertical 9:16 explainer, navy grid background, top label chip,
// flat SVG illustration in the middle, karaoke Thai caption with a yellow
// keyword + small English subtitle, mascot in the lower right.

const W = 1080, H = 1920;
const VO_DELAY = .3; // narration starts this long after each scene cut
const NAVY = '#1d2b4f', YEL = '#ffd23f';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, s, d) => clamp((t - s) / d);
const ease = {
  out: t => 1 - Math.pow(1 - t, 3),
  back: t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
};
const B = (t, s, d = .45) => (t < s ? 0 : ease.back(P(t, s, d)));
const G = (inner, { x = 0, y = 0, s = 1, r = 0, o = 1 } = {}) =>
  `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${Math.max(s, 0.0001).toFixed(4)})" opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const pop = (t, s, x, y, inner, d = .45) => { const k = B(t, s, d); return k <= 0 ? '' : G(inner, { x, y, s: k, o: k * 2 }); };
const txtW = (s, size) => s.replace(/[ัิ-ฺ็-๎]/g, '').length * size * 0.56;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function alongPoly(pts, u) {
  let L = 0; const seg = [];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let d = ((u % 1) + 1) % 1 * L;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) { const k = d / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
}
const polyD = pts => 'M' + pts.map(p => p.join(',')).join(' L');

// ---------------------------------------------------------------- components
const C = {};
C.sun = (t, r = 110) => {
  let rays = '';
  for (let i = 0; i < 12; i++) rays += `<line x1="0" y1="${-r * 1.28}" x2="0" y2="${-r * 1.62}" stroke="#ffc93c" stroke-width="${r * .14}" stroke-linecap="round" transform="rotate(${i * 30 + t * 25})"/>`;
  return `<circle r="${r * 2}" fill="${YEL}" opacity=".10"/>${rays}<circle r="${r}" fill="${YEL}" stroke="#f2a516" stroke-width="${r * .08}"/><circle cx="${-r * .35}" cy="${-r * .35}" r="${r * .25}" fill="#fff4b8" opacity=".85"/>`;
};
C.cloud = (s = 1) => `<g transform="scale(${s})" fill="#fff"><ellipse cx="0" cy="0" rx="95" ry="42"/><circle cx="-40" cy="-22" r="44"/><circle cx="28" cy="-36" r="54"/></g>`;
C.drop = (s = 1, fill = '#4fb3ff') => `<g transform="scale(${s})"><path d="M0,-62 C25,-25 46,0 46,22 A46,46 0 0 1 -46,22 C-46,0 -25,-25 0,-62Z" fill="${fill}" stroke="${NAVY}" stroke-width="6"/><ellipse cx="-16" cy="16" rx="9" ry="16" fill="#fff" opacity=".7"/></g>`;
C.bolt = (s = 1) => `<path transform="scale(${s})" d="M10,-60 L-30,8 L-2,8 L-12,60 L32,-12 L4,-12Z" fill="${YEL}" stroke="${NAVY}" stroke-width="6" stroke-linejoin="round"/>`;
C.pill = (x, y, txt, { size = 38, bg = YEL, fg = NAVY } = {}) => {
  const w = txtW(txt, size) + size * 1.3;
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-size * .95}" width="${w}" height="${size * 1.75}" rx="${size * .5}" fill="${bg}" stroke="${NAVY}" stroke-width="5"/><text y="${size * .38}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${fg}">${esc(txt)}</text></g>`;
};
C.text = (x, y, txt, { size = 44, fill = '#fff', w = 700, anchor = 'middle' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}">${esc(txt)}</text>`;
C.wheel = (ang, r = 120, col = '#9fc4ff') => {
  let b = '';
  for (let i = 0; i < 8; i++) b += `<path d="M0,0 Q${r * .5},${-r * .3} ${r * .97},${-r * .08} L${r * .97},${r * .2} Q${r * .45},${r * .08} 0,0Z" fill="${col}" stroke="${NAVY}" stroke-width="5" transform="rotate(${i * 45})"/>`;
  return `<g transform="rotate(${ang})"><circle r="${r}" fill="#2a3d7a" stroke="${NAVY}" stroke-width="8"/>${b}</g><circle r="${r * .2}" fill="${YEL}" stroke="${NAVY}" stroke-width="6"/>`;
};
C.gear = (ang, r = 70, teeth = 10, col = '#b9c6e4') => {
  let tt = '';
  for (let i = 0; i < teeth; i++) tt += `<rect x="${-r * .14}" y="${-r - r * .22}" width="${r * .28}" height="${r * .4}" rx="4" fill="${col}" stroke="${NAVY}" stroke-width="4" transform="rotate(${i * 360 / teeth})"/>`;
  return `<g transform="rotate(${ang})">${tt}<circle r="${r}" fill="${col}" stroke="${NAVY}" stroke-width="5"/><circle r="${r * .3}" fill="#6b7aa8" stroke="${NAVY}" stroke-width="4"/></g>`;
};
C.generator = (t, spin = 360) => {
  let coil = '';
  for (let i = 0; i < 10; i++) coil += `<rect x="${-118 + i * 24}" y="-98" width="15" height="196" rx="6" fill="#e9903e" stroke="#8a4a14" stroke-width="3"/>`;
  return `<rect x="-165" y="-125" width="330" height="250" rx="34" fill="#3b4f8f" stroke="${NAVY}" stroke-width="8"/>${coil}
  <circle r="80" fill="#24346a" stroke="${NAVY}" stroke-width="6"/>
  <g transform="rotate(${t * spin})"><rect x="-64" y="-23" width="64" height="46" fill="#ef4b4b" stroke="${NAVY}" stroke-width="5"/><rect x="0" y="-23" width="64" height="46" fill="#4b7bef" stroke="${NAVY}" stroke-width="5"/>
  <text x="-32" y="13" font-size="34" fill="#fff" text-anchor="middle" font-weight="700">N</text><text x="32" y="13" font-size="34" fill="#fff" text-anchor="middle" font-weight="700">S</text></g>`;
};
C.pylon = (s = 1) => `<g transform="scale(${s})" stroke="#c9d3ee" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M-60,200 L-18,-160 L18,-160 L60,200 M-50,120 L50,120 M-38,40 L38,40 M-27,-60 L27,-60 M-50,120 L38,40 M50,120 L-38,40 M-38,40 L27,-60 M38,40 L-27,-60 M-95,-120 L95,-120 M-75,-70 L75,-70 M-18,-160 L-95,-120 M18,-160 L95,-120"/></g>`;
C.house = (lit, s = 1) => `<g transform="scale(${s})">${lit ? `<circle cx="-35" cy="22" r="80" fill="${YEL}" opacity=".22"/>` : ''}<rect x="-90" y="-40" width="180" height="140" fill="#f6efe2" stroke="${NAVY}" stroke-width="7"/><path d="M-115,-35 L0,-130 L115,-35Z" fill="#e5533d" stroke="${NAVY}" stroke-width="7" stroke-linejoin="round"/><rect x="-62" y="0" width="52" height="46" fill="${lit ? YEL : '#6b7aa8'}" stroke="${NAVY}" stroke-width="6"/><rect x="15" y="22" width="46" height="78" fill="#8a5a3c" stroke="${NAVY}" stroke-width="6"/></g>`;
C.bulb = (on, s = 1) => `<g transform="scale(${s})">${on ? `<circle cy="-20" r="120" fill="${YEL}" opacity=".25"/><circle cy="-20" r="80" fill="${YEL}" opacity=".3"/>` : ''}<circle cy="-20" r="58" fill="${on ? '#fff3a6' : '#cfd6ea'}" stroke="${NAVY}" stroke-width="7"/><path d="M-14,0 L-6,-30 L6,-10 L14,-30 L14,0" fill="none" stroke="${on ? '#f2a516' : '#8a93b8'}" stroke-width="5"/><rect x="-30" y="34" width="60" height="44" rx="8" fill="#8a93b8" stroke="${NAVY}" stroke-width="6"/></g>`;
C.flow = (d, t, col = '#7fd3ff', w = 14, speed = 140) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${w * 1.6} ${w * 1.5}" stroke-dashoffset="${(-t * speed).toFixed(1)}"/>`;
C.pipe = (d, w = 34, col = '#6b7aa8') => `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="${w + 12}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
C.arrow = (x1, y1, x2, y2, col = '#fff', w = 12) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.6;
  const bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h;
  const p1 = [bx + Math.cos(a + Math.PI / 2) * h * .7, by + Math.sin(a + Math.PI / 2) * h * .7], p2 = [bx - Math.cos(a + Math.PI / 2) * h * .7, by - Math.sin(a + Math.PI / 2) * h * .7];
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2},${y2} L${p1} L${p2}Z" fill="${col}"/>`;
};
C.dots = (pts, t, n = 8, col = YEL, r = 13, speed = .35) => {
  let o = '';
  for (let i = 0; i < n; i++) { const [x, y] = alongPoly(pts, t * speed + i / n); o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}" stroke="${NAVY}" stroke-width="3"/>`; }
  return o;
};
C.wind = (ang, h = 520) => {
  let bl = '';
  for (let i = 0; i < 3; i++) bl += `<path d="M0,0 C20,-60 15,-${h * .38} 0,-${h * .58} C-12,-${h * .38} -17,-60 0,0Z" fill="#fff" stroke="${NAVY}" stroke-width="5" transform="rotate(${ang + i * 120})"/>`;
  return `<path d="M-11,0 L-24,${h} L24,${h} L11,0Z" fill="#eef2fb" stroke="${NAVY}" stroke-width="5"/><rect x="-30" y="-20" width="82" height="40" rx="15" fill="#dfe6f6" stroke="${NAVY}" stroke-width="5"/>${bl}<circle r="17" fill="#dfe6f6" stroke="${NAVY}" stroke-width="5"/>`;
};
C.panel = (w = 420, h = 280, cols = 6, rows = 4) => {
  let g = '';
  for (let i = 1; i < cols; i++) g += `<line x1="${-w / 2 + i * w / cols}" y1="${-h / 2}" x2="${-w / 2 + i * w / cols}" y2="${h / 2}" stroke="#9cc3ff" stroke-width="3" opacity=".7"/>`;
  for (let j = 1; j < rows; j++) g += `<line x1="${-w / 2}" y1="${-h / 2 + j * h / rows}" x2="${w / 2}" y2="${-h / 2 + j * h / rows}" stroke="#9cc3ff" stroke-width="3" opacity=".7"/>`;
  return `<rect x="${-w / 2 - 12}" y="${-h / 2 - 12}" width="${w + 24}" height="${h + 24}" rx="10" fill="#d7deef" stroke="${NAVY}" stroke-width="6"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#1f4fa8"/>${g}<path d="M${-w / 2},${-h / 2} L${-w / 2 + w * .32},${-h / 2} L${-w / 2},${-h / 2 + h * .6}Z" fill="#fff" opacity=".16"/>`;
};
C.flame = (t, s = 1) => {
  const f = 1 + .08 * Math.sin(t * 18) + .05 * Math.sin(t * 31);
  return `<g transform="scale(${s} ${(s * f).toFixed(3)})"><path d="M0,-150 C50,-90 90,-50 80,10 C72,60 40,80 0,80 C-40,80 -75,60 -80,10 C-88,-40 -40,-70 -30,-120 C-10,-90 -5,-80 0,-150Z" fill="#ff7a2f" stroke="${NAVY}" stroke-width="6"/><path d="M0,-60 C30,-20 45,10 38,35 C30,60 -30,60 -38,35 C-45,10 -20,-20 0,-60Z" fill="${YEL}"/></g>`;
};
C.steam = (t, x, y, n = 6, spread = 30, rise = 260, size = 1) => {
  let o = '';
  for (let i = 0; i < n; i++) { const p = (t * .55 + i / n) % 1; o += `<circle cx="${(x + Math.sin(p * 6 + i) * spread).toFixed(1)}" cy="${(y - p * rise).toFixed(1)}" r="${((18 + p * 42) * size).toFixed(1)}" fill="#fff" opacity="${(.8 * (1 - p)).toFixed(3)}"/>`; }
  return o;
};
C.logs = () => `<g stroke="${NAVY}" stroke-width="6"><rect x="-130" y="-22" width="260" height="44" rx="22" fill="#a86a3c" transform="rotate(-12)"/><rect x="-130" y="-22" width="260" height="44" rx="22" fill="#94582e" transform="rotate(12)"/></g>`;
C.cow = (s = 1) => `<g transform="scale(${s})" stroke="${NAVY}" stroke-width="6" stroke-linejoin="round">
  <rect x="-80" y="40" width="26" height="70" rx="8" fill="#fff"/><rect x="-40" y="40" width="26" height="70" rx="8" fill="#fff"/><rect x="40" y="40" width="26" height="70" rx="8" fill="#fff"/><rect x="74" y="40" width="26" height="70" rx="8" fill="#fff"/>
  <rect x="-110" y="-60" width="230" height="125" rx="50" fill="#fff"/>
  <path d="M-60,-55 C-30,-50 -20,-10 -50,10 C-80,20 -105,-10 -100,-40Z" fill="${NAVY}"/><ellipse cx="55" cy="20" rx="32" ry="24" fill="${NAVY}"/>
  <path d="M-110,-20 C-150,0 -150,40 -140,60" fill="none"/>
  <g transform="translate(130 -70)"><ellipse rx="58" ry="50" fill="#fff"/><ellipse cx="18" cy="22" rx="40" ry="26" fill="#f6b7c1"/><circle cx="4" cy="22" r="5" fill="${NAVY}"/><circle cx="32" cy="22" r="5" fill="${NAVY}"/><circle cx="-14" cy="-12" r="7" fill="${NAVY}" stroke="none"/><circle cx="24" cy="-14" r="7" fill="${NAVY}" stroke="none"/><path d="M-40,-40 L-62,-62 M40,-44 L58,-66" stroke-width="10" stroke-linecap="round"/></g></g>`;
C.plant = (t, s = 1) => {
  const sw = Math.sin(t * 2.4) * 4;
  return `<g transform="scale(${s})"><path d="M-110,0 L110,0 L85,130 L-85,130Z" fill="#c8673b" stroke="${NAVY}" stroke-width="7" stroke-linejoin="round"/><rect x="-125" y="-20" width="250" height="40" rx="10" fill="#de7b4a" stroke="${NAVY}" stroke-width="7"/>
  <g transform="rotate(${sw})"><path d="M0,-20 C0,-120 0,-200 0,-260" stroke="#2f8f57" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M0,-90 C-70,-110 -150,-80 -170,-20 C-100,-10 -40,-40 0,-90Z" fill="#5fd07a" stroke="${NAVY}" stroke-width="6"/>
  <path d="M0,-150 C70,-180 150,-150 170,-90 C100,-80 40,-100 0,-150Z" fill="#7ee08f" stroke="${NAVY}" stroke-width="6"/>
  <path d="M0,-250 C-50,-300 -110,-290 -120,-240 C-70,-220 -30,-230 0,-250Z" fill="#7ee08f" stroke="${NAVY}" stroke-width="6"/>
  <path d="M0,-260 C40,-320 100,-320 115,-280 C80,-250 40,-250 0,-260Z" fill="#5fd07a" stroke="${NAVY}" stroke-width="6"/></g></g>`;
};
C.rice = (x, y, s = 1, t = 0) => {
  const sw = Math.sin(t * 2 + x) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${sw})" fill="none" stroke-linecap="round"><path d="M0,0 C0,-60 -5,-120 -10,-170 M0,0 C5,-50 25,-110 40,-150 M0,0 C-10,-50 -35,-100 -50,-130" stroke="#5fae4a" stroke-width="9"/><path d="M-10,-170 C10,-190 40,-180 55,-150" stroke="#e8c25a" stroke-width="12"/><circle cx="20" cy="-178" r="9" fill="#f3d36d" stroke="#b98a24" stroke-width="3"/><circle cx="38" cy="-168" r="9" fill="#f3d36d" stroke="#b98a24" stroke-width="3"/><circle cx="50" cy="-152" r="9" fill="#f3d36d" stroke="#b98a24" stroke-width="3"/></g>`;
};
C.cane = (x, y, h = 300, t = 0) => {
  let seg = '';
  for (let i = 0; i < 5; i++) seg += `<line x1="-13" y1="${-i * h / 5}" x2="13" y2="${-i * h / 5}" stroke="#2e6b2e" stroke-width="5"/>`;
  const sw = Math.sin(t * 2 + x) * 3;
  return `<g transform="translate(${x} ${y}) rotate(${sw})"><rect x="-13" y="${-h}" width="26" height="${h}" rx="10" fill="#8ccf5a" stroke="${NAVY}" stroke-width="5"/>${seg}<path d="M0,${-h} C-40,${-h - 40} -90,${-h - 30} -120,${-h + 20} M0,${-h} C40,${-h - 50} 90,${-h - 40} 120,${-h + 10} M0,${-h} C0,${-h - 60} 10,${-h - 100} 20,${-h - 130}" stroke="#4fae4a" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
};
C.earthSmall = (r = 120, t = 0) => `<circle r="${r}" fill="#3f8de0" stroke="${NAVY}" stroke-width="7"/><path d="M${-r * .6},${-r * .5} C${-r * .2},${-r * .7} ${r * .1},${-r * .3} ${-r * .1},0 C${-r * .3},${r * .3} ${-r * .7},${r * .1} ${-r * .6},${-r * .5}Z" fill="#5fd07a" stroke="${NAVY}" stroke-width="5"/><path d="M${r * .25},${r * .15} C${r * .6},0 ${r * .8},${r * .35} ${r * .55},${r * .65} C${r * .3},${r * .75} ${r * .15},${r * .45} ${r * .25},${r * .15}Z" fill="#5fd07a" stroke="${NAVY}" stroke-width="5"/>`;
C.thermo = (level, h = 520) => `<rect x="-34" y="${-h}" width="68" height="${h}" rx="34" fill="#fff" stroke="${NAVY}" stroke-width="7"/><rect x="-18" y="${-h * level}" width="36" height="${h * level}" rx="18" fill="#ef4b4b"/><circle cy="40" r="62" fill="#ef4b4b" stroke="${NAVY}" stroke-width="7"/>`;

// Rounded "window" holding a landscape, used for outdoor scenes on the navy background.
let clipN = 0;
C.frame = (inner, { x = 60, y = 340, w = 960, h = 880, sky = ['#8fd3ff', '#dff4ff'] } = {}) => {
  const id = 'cf' + (clipN++);
  return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="44"/></clipPath><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
  <rect x="${x + 10}" y="${y + 14}" width="${w}" height="${h}" rx="44" fill="#000" opacity=".25"/>
  <g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}s)"/>${inner}</g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="44" fill="none" stroke="${NAVY}" stroke-width="10"/>`;
};
C.card = (x, y, w, h, inner = '', fill = '#fff') => `<rect x="${x + 8}" y="${y + 12}" width="${w}" height="${h}" rx="34" fill="#000" opacity=".28"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" fill="${fill}" stroke="${NAVY}" stroke-width="6"/>${inner}`;

// ----------------------------------------------------------- scene builders
const S = {};
const sfx = (f, times) => { f.sfx = times; return f; };
// Opening hook: a question card, like a reply-to-comment card.
S.question = (lines, icon) => (t, d) => {
  let tx = '';
  lines.forEach((l, i) => tx += `<text x="120" y="${190 + i * 78}" font-size="62" font-weight="700" fill="${NAVY}">${esc(l)}</text>`);
  const card = C.card(60, 0, 960, 180 + lines.length * 78, `${C.pill(260, 82, 'คำถามชวนคิด', { size: 40, bg: '#ef4b4b', fg: '#fff' })}${tx}`);
  const qb = Math.sin(t * 3) * 10;
  return pop(t, .05, 0, 420, card, .5) + (icon ? pop(t, .7, 540, 1010 + qb, icon(t)) : '') + pop(t, 1.0, 880, 900 - qb, `<text font-size="150" font-weight="800" fill="${YEL}" text-anchor="middle" stroke="${NAVY}" stroke-width="6">?</text>`);
};
// Title card in the style of "HOW IT WORKS / Topic."
S.title = (th, en, ep, icon) => (t, d) => {
  const bob = Math.sin(t * 2.5) * 12;
  const k = ease.out(P(t, .5, .5)), k2 = ease.out(P(t, .8, .5));
  return pop(t, .1, 540, 640 + bob, icon(t), .6) +
    `<g opacity="${k}" transform="translate(0 ${(1 - k) * 40})"><text x="540" y="1060" text-anchor="middle" font-size="40" font-weight="600" fill="${YEL}" letter-spacing="4">พลังงานสีเขียว · ตอนที่ ${ep}/5</text>
    <text x="540" y="${th.length > 12 ? 1200 : 1215}" text-anchor="middle" font-size="${th.length > 14 ? 92 : th.length > 10 ? 110 : 140}" font-weight="800" fill="#fff">${esc(th)}<tspan fill="${YEL}">.</tspan></text></g>
    <g opacity="${k2}"><text x="540" y="1300" text-anchor="middle" font-size="54" font-weight="600" fill="#b8c3ea">${esc(en)}</text></g>`;
};
S.list = (title, items, type) => sfx((t, d) => {
  const good = type === 'pro';
  const col = good ? '#2ecc71' : '#ef4b4b';
  let o = pop(t, .05, 540, 420, C.pill(0, 0, title, { size: 64, bg: col, fg: '#fff' }));
  const gap = Math.min(1.0, (d - 1.6) / items.length);
  items.forEach((it, i) => {
    const size = Math.min(52, 640 / Math.max(1, txtW(it, 1)));
    const card = C.card(-450, -95, 900, 190,
      `<circle cx="-345" cy="0" r="56" fill="${col}" stroke="${NAVY}" stroke-width="6"/><text x="-345" y="${good ? 24 : 22}" text-anchor="middle" font-size="68" font-weight="800" fill="#fff">${good ? '✓' : '✕'}</text><text x="-260" y="${size * .36}" font-size="${size}" font-weight="700" fill="${NAVY}">${esc(it)}</text>`);
    o += pop(t, .5 + i * gap, 540, 640 + i * 230, card);
  });
  return o;
}, d => items.map((_, i) => .5 + i * Math.min(1.0, (d - 1.6) / items.length)));
S.chain = (items, title) => sfx((t, d) => {
  const n = items.length, step = n > 4 ? 172 : 205, y0 = title ? 520 : 440;
  const gap = Math.min(1.0, (d - 1.2) / n);
  let o = title ? pop(t, .05, 540, 400, C.pill(0, 0, title, { size: 46 })) : '';
  items.forEach((it, i) => {
    const y = y0 + i * step, s0 = .3 + i * gap;
    if (i > 0 && t > s0 - .25) o += `<g opacity="${P(t, s0 - .25, .25)}">${C.flow(`M540,${y - step + 62} L540,${y - 62}`, t, YEL, 12, 90)}</g>`;
    const hl = i === n - 1;
    const card = C.card(-330, -58, 660, 116,
      `<text x="-250" y="24" text-anchor="middle" font-size="66">${it[0]}</text><text x="30" y="17" text-anchor="middle" font-size="${it[1].length > 16 ? 40 : 48}" font-weight="700" fill="${NAVY}">${esc(it[1])}</text>`, hl ? YEL : '#fff');
    o += pop(t, s0, 540, y, card);
  });
  return o;
}, d => items.map((_, i) => .3 + i * Math.min(1.0, (d - 1.2) / items.length)));
S.grid = (items, title) => sfx((t, d) => {
  let o = title ? pop(t, .05, 540, 410, C.pill(0, 0, title, { size: 48 })) : '';
  items.forEach((it, i) => {
    const x = 300 + (i % 2) * 480, y = 680 + Math.floor(i / 2) * 400;
    const bob = Math.sin(t * 3 + i) * 6;
    o += pop(t, .35 + i * .45, x, y + bob, C.card(-210, -170, 420, 340, `<text y="10" text-anchor="middle" font-size="150">${it[0]}</text><text y="120" text-anchor="middle" font-size="${it[1].length > 11 ? 40 : 48}" font-weight="700" fill="${NAVY}">${esc(it[1])}</text>`));
  });
  return o;
}, d => items.map((_, i) => .35 + i * .45));
S.place = (name, sub, art) => (t, d) => {
  const pin = `<path d="M0,40 C-30,0 -50,-20 -50,-50 A50,50 0 0 1 50,-50 C50,-20 30,0 0,40Z" fill="#ef4b4b" stroke="${NAVY}" stroke-width="6"/><circle cy="-50" r="18" fill="#fff"/>`;
  const sz = name.length > 22 ? 44 : name.length > 16 ? 50 : 60;
  const card = C.card(-460, -110, 920, 220, `<g transform="translate(-370 10)">${pin}</g><text x="-290" y="-12" font-size="${sz}" font-weight="800" fill="${NAVY}">${esc(name)}</text><text x="-290" y="60" font-size="40" font-weight="600" fill="#5a6690">${esc(sub)}</text>`);
  return (art ? art(t, d) : '') + pop(t, .6, 540, 1100, card);
};
S.recap = (items) => sfx((t, d) => {
  let o = pop(t, .05, 540, 400, C.pill(0, 0, 'สรุป 5 พลังงานสีเขียว', { size: 50 }));
  items.forEach((it, i) => {
    o += pop(t, .4 + i * .35, 540, 560 + i * 150, C.card(-400, -60, 800, 120, `<text x="-320" y="24" text-anchor="middle" font-size="64">${it[0]}</text><text x="-240" y="18" font-size="50" font-weight="700" fill="${NAVY}">${esc(it[1])}</text><text x="360" y="18" text-anchor="end" font-size="34" font-weight="600" fill="#5a6690">${esc(it[2])}</text>`));
  });
  return o;
}, d => items.map((_, i) => .4 + i * .35));
S.cta = (next) => (t, d) => {
  let o = pop(t, .1, 540, 420, C.card(-430, -110, 860, 220, `<text y="-20" text-anchor="middle" font-size="42" font-weight="600" fill="#5a6690">${next ? 'ตอนต่อไป' : 'จบซีรีส์แล้ว'}</text><text y="60" text-anchor="middle" font-size="${next && next.length > 16 ? 56 : 66}" font-weight="800" fill="${NAVY}">${esc(next || 'ขอบคุณที่ดูจนจบ!')}</text>`));
  o += pop(t, .7, 540, 650, C.pill(0, 0, '💬 สงสัยตรงไหน คอมเมนต์ได้เลย', { size: 44, bg: '#ef4b4b', fg: '#fff' }));
  o += pop(t, 1.1, 540, 770, C.pill(0, 0, '🔔 กดติดตาม ไม่พลาดตอนใหม่', { size: 44, bg: '#fff' }));
  return o;
};
// steam/pressure -> turbine -> generator -> bulb, shared by biomass & geothermal
S.steamTurbine = (srcLabel, srcIcon) => (t, d) => {
  const sp = t * (120 + t * 60);
  let o = '';
  o += C.pipe('M230,980 L230,760 L430,760', 44, '#8aa0cc');
  o += C.flow('M230,960 L230,760 L430,760', t, '#ffffff', 16, 160);
  o += pop(t, .05, 230, 1040, srcIcon(t));
  o += C.pill(230, 1220, srcLabel, { size: 40 });
  o += pop(t, .4, 540, 760, C.wheel(sp, 120, '#cfe3ff'));
  o += `<g opacity="${P(t, .9, .3)}"><rect x="640" y="745" width="90" height="30" fill="#b9c6e4" stroke="${NAVY}" stroke-width="5"/></g>`;
  o += pop(t, .9, 830, 760, `<g transform="scale(.6)">${C.generator(t, 240)}</g>`);
  o += C.pill(540, 950, 'กังหัน', { size: 40, bg: '#fff' }) + (t > .9 ? C.pill(830, 950, 'เครื่องกำเนิดไฟฟ้า', { size: 36, bg: '#fff' }) : '');
  if (t > 1.6) {
    o += `<g opacity="${P(t, 1.6, .3)}">${C.flow('M830,680 L830,560 L560,560 L560,520', t, YEL, 12, 120)}</g>`;
    o += pop(t, 1.9, 470, 470, C.bulb(t > 2.1, .8));
  }
  o += C.steam(t, 230, 720, 4, 20, 160, .7);
  return o;
};

// ---------------------------------------------------------------- mascot
function mascot(pose, t, x, y, s = 1) {
  const bob = Math.sin(t * 4) * 6, blink = (t % 3.3) < .12 ? .12 : 1, sway = Math.sin(t * 3) * 9;
  const st = `stroke="${NAVY}" stroke-width="11" stroke-linecap="round" fill="none"`;
  let armL = `M-72,15 Q-105,45 -100,85`, armR = `M72,15 Q105,45 100,85`, hl = [-100, 85], hr = [100, 85], extra = '', mouth = `<path d="M-20,28 Q0,46 20,28" ${st} stroke-width="7"/>`;
  if (pose === 'wave') { const a = Math.sin(t * 9) * 14; armR = `M72,5 Q120,-30 ${125 + a * .3},${-85 - a}`; hr = [125 + a * .3, -85 - a]; }
  if (pose === 'point') { armL = `M-72,0 Q-120,-20 -160,-60`; hl = [-160, -60]; }
  if (pose === 'think') { armR = `M72,20 Q80,70 30,62`; hr = [30, 62]; extra = `<g transform="translate(110 -170)"><circle r="52" fill="#fff" stroke="${NAVY}" stroke-width="6"/><text y="26" text-anchor="middle" font-size="72" font-weight="800" fill="#f2a516">?</text></g>`; mouth = `<path d="M-14,32 L14,30" ${st} stroke-width="7"/>`; }
  if (pose === 'wow') { const a = Math.sin(t * 10) * 6; armL = `M-72,0 Q-120,-40 -125,${-95 + a}`; hl = [-125, -95 + a]; armR = `M72,0 Q120,-40 125,${-95 - a}`; hr = [125, -95 - a]; mouth = `<ellipse cy="34" rx="15" ry="19" fill="${NAVY}"/>`; extra = `<text x="120" y="-130" font-size="90" font-weight="800" fill="${YEL}" stroke="${NAVY}" stroke-width="5">!</text>`; }
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${s})">
  <ellipse cy="${128 - bob}" rx="70" ry="13" fill="#000" opacity=".25"/>
  <path d="M-30,70 L-34,115 M30,70 L34,115" ${st}/>
  <path d="${armL}" ${st}/><path d="${armR}" ${st}/>
  <circle cx="${hl[0]}" cy="${hl[1]}" r="14" fill="#4cc77f" stroke="${NAVY}" stroke-width="5"/><circle cx="${hr[0]}" cy="${hr[1]}" r="14" fill="#4cc77f" stroke="${NAVY}" stroke-width="5"/>
  <circle r="82" fill="#4cc77f" stroke="${NAVY}" stroke-width="7"/><ellipse cy="38" rx="48" ry="30" fill="#8ee6a8" opacity=".6"/>
  <g transform="translate(0 -80) rotate(${sway.toFixed(1)})"><path d="M0,4 L0,-40" stroke="#2f8f57" stroke-width="9" stroke-linecap="round"/><path d="M0,-38 C-40,-72 -74,-44 -64,-24 C-42,-18 -16,-24 0,-38Z" fill="#7ee08f" stroke="${NAVY}" stroke-width="5"/><path d="M0,-38 C36,-78 72,-52 60,-32 C42,-24 16,-28 0,-38Z" fill="#7ee08f" stroke="${NAVY}" stroke-width="5"/></g>
  <g transform="translate(-28 -10) scale(1 ${blink})"><ellipse rx="19" ry="23" fill="#fff" stroke="${NAVY}" stroke-width="5"/><circle cx="3" cy="3" r="10" fill="${NAVY}"/></g>
  <g transform="translate(28 -10) scale(1 ${blink})"><ellipse rx="19" ry="23" fill="#fff" stroke="${NAVY}" stroke-width="5"/><circle cx="3" cy="3" r="10" fill="${NAVY}"/></g>
  <ellipse cx="-52" cy="20" rx="13" ry="8" fill="#ff8fa3" opacity=".8"/><ellipse cx="52" cy="20" rx="13" ry="8" fill="#ff8fa3" opacity=".8"/>
  ${mouth}${extra}</g>`;
}

// ---------------------------------------------------------------- backgrounds
function bgSVG(kind) {
  if (kind === 'room') return `<svg width="1080" height="1920"><rect width="1080" height="1920" fill="#f4e4c8"/>
    <g transform="translate(90 880)"><rect width="300" height="330" fill="#bfe6ff" stroke="#8a5a3c" stroke-width="14"/><circle cx="220" cy="80" r="45" fill="${YEL}"/>${G(C.cloud(.6), { x: 110, y: 160 })}<line x1="150" y1="0" x2="150" y2="330" stroke="#8a5a3c" stroke-width="10"/><line x1="0" y1="165" x2="300" y2="165" stroke="#8a5a3c" stroke-width="10"/></g>
    <rect y="1520" width="1080" height="400" fill="#c98d5a"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${i * 220 - 60}" y1="1520" x2="${i * 220 - 160}" y2="1920" stroke="#a8714a" stroke-width="6"/>`).join('')}<rect y="1510" width="1080" height="16" fill="#8a5a3c"/></svg>`;
  return `<svg width="1080" height="1920"><defs><radialGradient id="bgg" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="#22327f"/><stop offset="1" stop-color="#0a1136"/></radialGradient>
  <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60,0 L0,0 0,60" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="2"/></pattern></defs>
  <rect width="1080" height="1920" fill="url(#bgg)"/><rect width="1080" height="1920" fill="url(#grid)"/></svg>`;
}

function capHTML(cap, en, lt, d, light, vo) {
  if (!cap) return '';
  const chunks = cap.split('|');
  const lens = chunks.map(c => Math.max(1, c.replace(/\*/g, '').length));
  const tot = lens.reduce((a, b) => a + b, 0);
  const t0 = vo ? VO_DELAY : .15, t1 = vo ? VO_DELAY + vo * .92 : Math.max(t0 + .4, d * .72);
  let acc = 0, out = '';
  chunks.forEach((c, i) => {
    const at = t0 + (t1 - t0) * acc / tot; acc += lens[i];
    const kw = c.startsWith('*');
    const on = lt >= at;
    const col = on ? (kw ? YEL : '#fff') : 'rgba(205,212,240,.38)';
    out += `<span style="white-space:nowrap;color:${col}">${esc(c.replace(/\*/g, ''))}</span>`;
  });
  const fs = cap.replace(/[|*]/g, '').length > 44 ? 58 : 66;
  return `<div class="capbox"><div class="cap" style="font-size:${fs}px">${out}</div>${en ? `<div class="en${light ? ' lt' : ''}">${esc(en)}</div>` : ''}</div>`;
}

function chipHTML(sc, lt) {
  if (!sc.chip && !sc.tag) return '';
  const k = B(lt, .05, .4);
  const tr = `transform:translateX(-50%) scale(${k.toFixed(3)})`;
  if (sc.chip) return `<div class="chip" style="${tr}"><span class="num">${sc.chip[0]}</span>${esc(sc.chip[1])}</div>`;
  return `<div class="tag" style="${tr}">${esc(sc.tag)}</div>`;
}

let V = null;
// timing (optional): [{d, vo}] per scene from the narration track; vo = seconds of speech.
function setup(i, timing) {
  V = VIDEOS[i]; let acc = 0;
  V.scenes.forEach((s, k) => { if (timing) { s.d = timing[k].d; s.vo = timing[k].vo; } s.start = acc; acc += s.d; });
  V.total = acc; return acc;
}
function draw(t) {
  clipN = 0;
  const sc = V.scenes.find(s => t >= s.start && t < s.start + s.d) || V.scenes[V.scenes.length - 1];
  const lt = t - sc.start, d = sc.d;
  const light = sc.bg === 'room';
  const k = ease.out(P(lt, 0, .3));
  let h = bgSVG(sc.bg);
  h += `<svg width="1080" height="1920" viewBox="0 0 1080 1920"><g opacity="${k.toFixed(3)}" transform="translate(540 800) scale(${(.95 + .05 * k).toFixed(4)}) translate(-540 -800)">${sc.art ? sc.art(lt, d) : ''}</g>`;
  if (sc.m !== null) {
    const [mx, my, ms] = sc.mpos || [905, 1700, .95];
    h += pop(lt, .25, mx, my, mascot(sc.m || 'idle', t, 0, 0, ms));
  }
  h += `</svg>`;
  h += `<div class="hdr ${light ? 'dark' : ''}"><span>บทที่ 8 · พลังงานสีเขียว</span><span class="ep">EP ${V.ep}/5</span></div>`;
  h += `<div class="prog"><div style="width:${(t / V.total * 100).toFixed(2)}%"></div></div>`;
  h += chipHTML(sc, lt);
  h += capHTML(sc.cap, sc.en, lt, d, light, sc.vo);
  document.getElementById('stage').innerHTML = h;
}
// Sound cue list for the audio mixer: scene changes, label chips, items popping in.
function events() {
  const ev = [];
  V.scenes.forEach((s, i) => {
    if (i > 0) ev.push({ t: s.start, type: 'whoosh' });
    if (s.chip || s.tag) ev.push({ t: s.start + .08, type: 'ding' });
    if (s.vo) ev.push({ t: s.start + VO_DELAY, type: 'voice', i });
    if (s.art && s.art.sfx) s.art.sfx(s.d).forEach(x => ev.push({ t: s.start + x, type: 'pop' }));
  });
  return { total: V.total, events: ev };
}
if (typeof module !== 'undefined') module.exports = {};
