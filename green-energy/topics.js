// Content for the 5 videos: Chapter 8 "Green Energy" (พลังงานสีเขียว).
// Caption syntax: chunks split by "|", *keyword* turns yellow when spoken.

C.boiler = () => `<rect x="-110" y="-150" width="220" height="260" rx="40" fill="#8aa0cc" stroke="${NAVY}" stroke-width="7"/><rect x="-30" y="-190" width="60" height="45" fill="#6b7aa8" stroke="${NAVY}" stroke-width="6"/><text y="-10" text-anchor="middle" font-size="40" font-weight="700" fill="${NAVY}">หม้อไอน้ำ</text><circle cx="0" cy="50" r="28" fill="#fff" stroke="${NAVY}" stroke-width="5"/><line x1="0" y1="50" x2="14" y2="36" stroke="#ef4b4b" stroke-width="5"/>`;

// ------------------------------------------------------------ shared art
function damLand(t, o = {}) {
  const wave = (y0, x0, x1) => { let d = `M${x0},1220 L${x0},${y0}`; for (let x = x0; x <= x1; x += 20) d += ` L${x},${(y0 + Math.sin(x / 40 + t * 3) * 7).toFixed(1)}`; return d + ` L${x1},1220Z`; };
  let s = '';
  s += `<path d="M60,720 L220,540 L360,650 L520,500 L700,650 L860,540 L1020,640 L1020,1220 L60,1220Z" fill="#9dc6a8"/>`;
  s += G(C.cloud(.7), { x: 300 + (t * 20) % 200, y: 450 });
  s += `<path d="${wave(660, 60, 580)}" fill="#3f8de0" stroke="${NAVY}" stroke-width="5"/>`;
  s += `<path d="M560,1010 L1020,1010 L1020,1220 L560,1220Z" fill="#7cc46a" stroke="${NAVY}" stroke-width="5"/>`;
  s += `<path d="M700,1160 L1020,1140 L1020,1220 L700,1220Z" fill="#3f8de0"/>`;
  s += `<path d="M560,600 L630,600 L760,1220 L560,1220Z" fill="#c4ccd9" stroke="${NAVY}" stroke-width="7" stroke-linejoin="round"/>`;
  s += C.pipe('M575,900 L800,1070', 36, '#6b7aa8');
  if (o.flow) s += C.flow('M575,900 L800,1070', t, '#bfe8ff', 16, 220) + C.flow('M955,1125 L1010,1165', t, '#bfe8ff', 14, 200);
  s += `<rect x="770" y="1010" width="190" height="120" fill="#eef2fb" stroke="${NAVY}" stroke-width="6"/><path d="M758,1012 L972,1012 L942,972 L788,972Z" fill="#e5533d" stroke="${NAVY}" stroke-width="6" stroke-linejoin="round"/><rect x="800" y="1045" width="40" height="40" fill="${YEL}" stroke="${NAVY}" stroke-width="4"/>`;
  if (o.h) s += `<g opacity="${P(t, .6, .4)}">${C.arrow(170, 930, 170, 680, '#fff', 10)}${C.arrow(170, 930, 170, 1190, '#fff', 10)}${C.pill(330, 800, 'พลังงานศักย์', { size: 40 })}</g>`;
  if (o.flow && o.labels) s += `<g opacity="${P(t, .8, .4)}">${C.pill(700, 880, 'ท่อส่งน้ำ', { size: 38, bg: '#fff' })}${C.pill(865, 1180, 'โรงไฟฟ้า', { size: 34, bg: '#fff' })}</g>`;
  return C.frame(s);
}
function genArt(t) {
  let o = pop(t, .1, 540, 740, `<g transform="scale(1.45)">${C.generator(t, 320)}</g>`);
  [[300, 500, -20], [800, 490, 15], [280, 990, 25], [810, 990, -10]].forEach((p, i) => { if (t > .6 && Math.sin(t * 7 + i * 1.7) > .35) o += G(C.bolt(.7), { x: p[0], y: p[1], r: p[2] }); });
  o += `<g opacity="${P(t, .8, .4)}">${C.pill(300, 1110, 'แม่เหล็กหมุน', { size: 40, bg: '#fff' })}${C.pill(790, 1110, 'ขดลวดทองแดง', { size: 40, bg: '#e9903e' })}</g>`;
  return o;
}
function gridArt(t, lit0 = 1.4) {
  const wire = [[170, 700], [400, 676], [680, 676], [870, 830]];
  let o = `<circle cx="170" cy="760" r="90" fill="#26366b" stroke="${NAVY}" stroke-width="7"/>` + G(C.bolt(1), { x: 170, y: 760 });
  o += pop(t, .1, 400, 820, C.pylon(.9)) + pop(t, .25, 680, 820, C.pylon(.9));
  o += `<path d="${polyD(wire)}" fill="none" stroke="#c9d3ee" stroke-width="5"/>`;
  o += C.dots(wire, t, 7, YEL, 11, .4);
  o += pop(t, .5, 870, 930, C.house(t > lit0, .8)) + pop(t, .65, 700, 1100, C.house(t > lit0 + .3, .7)) + pop(t, .8, 920, 1140, C.house(t > lit0 + .6, .6));
  o += `<path d="M870,830 L700,1010 M870,830 L920,1062" stroke="#c9d3ee" stroke-width="4" fill="none"/>`;
  return o;
}
const dropIcon = t => `${C.drop(2.6)}<g transform="translate(120 70)">${C.bolt(1.4)}</g>`;
const sunIcon = t => `<g transform="translate(-70 -90)">${C.sun(t, 110)}</g><g transform="translate(90 120) skewX(-10)">${C.panel(300, 200, 4, 3)}</g>`;
const windIcon = t => `<g transform="scale(.75) translate(0 -230)">${C.wind(t * 140, 520)}</g>`;
const bioIcon = t => `<g transform="translate(0 120) scale(.95)">${C.plant(t)}</g><g transform="translate(190 0)">${C.flame(t, .55)}</g>`;
const geoIcon = t => {
  return `<circle r="230" fill="#ff8a3d" stroke="${NAVY}" stroke-width="8"/><circle r="140" fill="#ff5a36"/><circle r="${70 + Math.sin(t * 4) * 6}" fill="${YEL}"/><path d="M0,0 L230,0 A230,230 0 1 1 0,-230Z" fill="#3f8de0" stroke="${NAVY}" stroke-width="8"/><path d="M-160,60 C-120,0 -60,40 -80,100 C-110,150 -170,120 -160,60Z" fill="#5fd07a" stroke="${NAVY}" stroke-width="5"/>${C.steam(t, 120, -120, 5, 15, 200, .8)}`;
};

// -------------------------------------------------------------- videos
const VIDEOS = [
  // 1 ─ Hydropower
  { ep: 1, slug: '01-hydropower', scenes: [
    { d: 4.2, m: 'think', art: S.question(['น้ำนิ่งๆ ในเขื่อน', 'ผลิตไฟฟ้าได้ยังไง?'], dropIcon), cap: 'เคยสงสัยไหม|ว่า|*น้ำ*|ผลิต|*ไฟฟ้า*|ได้ยังไง?', en: 'Ever wondered how water makes electricity?' },
    { d: 3.4, m: 'wave', art: S.title('พลังงานน้ำ', 'Hydropower', 1, dropIcon) },
    { d: 4.6, tag: 'พลังงานศักย์', m: 'point', art: t => damLand(t, { h: true }), cap: 'น้ำที่กักเก็บไว้|*ที่สูง*|มี|*พลังงานศักย์*|สะสมอยู่', en: 'Water stored up high holds potential energy' },
    { d: 4.6, chip: ['1', 'ปล่อยน้ำลงมา'], art: t => damLand(t, { flow: true, labels: true }), cap: 'เปิดประตูน้ำ|น้ำจะไหลลง|*ท่อส่งน้ำ*|อย่างแรง', en: 'Open the gate and water rushes down the penstock' },
    { d: 4.6, chip: ['2', 'หมุนกังหัน'], m: 'wow', art: t => C.flow('M90,400 C250,410 330,480 390,590', t, '#7fd3ff', 30, 280) + C.flow('M90,520 C220,540 300,600 360,680', t, '#7fd3ff', 22, 280) + pop(t, .1, 540, 760, C.wheel(t * (160 + t * 60), 250)) + C.pill(540, 1110, 'กังหันน้ำ', { size: 46 }) + pop(t, .8, 260, 360, C.pill(0, 0, 'พลังงานจลน์', { size: 40, bg: '#7fd3ff' })), cap: 'น้ำที่ไหลเร็วมี|*พลังงานจลน์*|ไปหมุน|*กังหันน้ำ*', en: "Fast-moving water's kinetic energy spins the turbine" },
    { d: 4.8, chip: ['3', 'เครื่องกำเนิดไฟฟ้า'], art: genArt, cap: 'กังหันหมุน|*แม่เหล็ก*|ใน|*ขดลวด*|เกิดเป็น|*กระแสไฟฟ้า*', en: 'The turbine spins magnets inside coils, making current' },
    { d: 4.2, chip: ['4', 'ส่งไฟถึงบ้าน'], m: 'wave', art: t => gridArt(t), cap: 'ไฟฟ้าถูกส่งผ่าน|*สายส่ง*|มาถึง|*บ้านเรา*', en: 'Power lines carry it to our homes' },
    { d: 5.2, m: 'point', art: S.chain([['💧', 'พลังงานศักย์'], ['🌊', 'พลังงานจลน์'], ['⚙️', 'พลังงานกล'], ['⚡', 'พลังงานไฟฟ้า']], 'การเปลี่ยนรูปพลังงาน'), cap: 'พลังงาน|*ศักย์*| → |*จลน์*| → |*กล*| → |*ไฟฟ้า*', en: 'Potential → kinetic → mechanical → electrical' },
    { d: 5.0, tag: 'ตัวอย่างในไทย', art: S.place('เขื่อนภูมิพล', 'อ.สามเงา จ.ตาก', t => G(damLand(t, { flow: true }), { x: 108, y: -30, s: .8 })), cap: 'เช่น|*เขื่อนภูมิพล*|เขื่อนอเนกประสงค์|แห่งแรกของไทย', en: "Like Bhumibol Dam, Thailand's first multipurpose dam" },
    { d: 4.6, m: 'wow', art: S.list('ข้อดี', ['ไม่ปล่อยควันและมลพิษ', 'น้ำหมุนเวียนใช้ได้ไม่หมด', 'เก็บน้ำไว้ใช้ทำการเกษตร'], 'pro'), cap: 'ข้อดีคือ|*สะอาด*|และเป็น|*พลังงานหมุนเวียน*', en: 'Pros: clean and renewable' },
    { d: 4.6, m: 'think', art: S.list('ข้อจำกัด', ['ป่าไม้ถูกน้ำท่วม', 'กระทบสัตว์และชุมชน', 'ค่าก่อสร้างสูงมาก'], 'con'), cap: 'แต่การสร้างเขื่อน|อาจกระทบ|*ป่าไม้*|และ|*ชุมชน*', en: 'But dams can flood forests and affect communities' },
    { d: 4.4, bg: 'room', m: 'wave', mpos: [540, 1010, 1.45], art: S.cta('☀️ พลังงานแสงอาทิตย์', 1), cap: 'ตอนหน้า|เราจะไปเรียนเรื่อง|*พลังงานแสงอาทิตย์*|กันต่อ', en: 'Next lesson: solar energy' },
  ] },

  // 2 ─ Solar
  { ep: 2, slug: '02-solar', scenes: [
    { d: 4.2, m: 'think', art: S.question(['แผ่นสีน้ำเงินบนหลังคา', 'เปลี่ยนแดดเป็นไฟได้ยังไง?'], t => G(C.panel(360, 230, 5, 3), { s: 1 })), cap: 'แผงบน|*หลังคา*|เปลี่ยน|*แสงแดด*|เป็นไฟฟ้าได้ยังไง?', en: 'How do rooftop panels turn sunlight into power?' },
    { d: 3.4, m: 'wave', art: S.title('พลังงานแสงอาทิตย์', 'Solar Energy', 2, sunIcon) },
    { d: 4.2, tag: 'แหล่งพลังงาน', m: 'point', art: t => pop(t, .05, 260, 520, C.sun(t, 120)) + pop(t, .4, 790, 1010, C.earthSmall(170, t)) + [0, 1, 2].map(i => C.flow(`M${360 + i * 10},${600 + i * 40} L${660 - i * 20},${880 + i * 40}`, t, YEL, 12, 160)).join('') + pop(t, 1.2, 820, 720, C.pill(0, 0, 'ฟรีทุกวัน!', { size: 44 })), cap: 'ดวงอาทิตย์ส่ง|*พลังงานแสง*|มายังโลก|ทุกวัน', en: 'The Sun sends light energy to Earth every day' },
    { d: 4.6, tag: 'เซลล์สุริยะ', art: t => pop(t, .05, 500, 680, `<g transform="skewX(-10)">${C.panel(640, 420, 6, 4)}</g>`) + pop(t, .7, 800, 1020, `<line x1="-100" y1="100" x2="-170" y2="170" stroke="${NAVY}" stroke-width="26" stroke-linecap="round"/><circle r="150" fill="#1f4fa8" stroke="#fff" stroke-width="14"/><text y="40" text-anchor="middle" font-size="120" font-weight="800" fill="#9cc3ff">Si</text>`) + pop(t, 1.2, 330, 1110, C.pill(0, 0, 'ซิลิคอน (Si)', { size: 42, bg: '#fff' })), cap: 'แผงโซลาร์ประกอบด้วย|*เซลล์สุริยะ*|ทำจาก|*ซิลิคอน*', en: 'Solar panels are made of silicon solar cells' },
    { d: 3.8, chip: ['1', 'แสงตกกระทบ'], m: 'point', art: t => cellArt(t, 1), cap: 'เมื่อ|*แสง*|ตกกระทบ|*เซลล์สุริยะ*', en: 'When light hits the solar cell' },
    { d: 4.4, chip: ['2', 'อิเล็กตรอนเคลื่อนที่'], art: t => cellArt(t, 2), cap: '*อิเล็กตรอน*|ได้รับพลังงาน|แล้ว|*เคลื่อนที่*|ออกไป', en: 'Electrons gain energy and start to move' },
    { d: 4.4, chip: ['3', 'เกิดกระแสไฟฟ้า'], m: 'wow', art: t => cellArt(t, 3), cap: 'การไหลนี้คือ|*ไฟฟ้ากระแสตรง*|(DC)', en: 'This flow is direct current (DC)' },
    { d: 4.8, chip: ['4', 'อินเวอร์เตอร์'], art: invArt, cap: '*อินเวอร์เตอร์*|แปลงเป็น|*ไฟฟ้ากระแสสลับ*|ใช้ในบ้าน', en: 'An inverter converts it to AC for home use' },
    { d: 4.2, m: 'point', art: S.chain([['☀️', 'พลังงานแสง'], ['🔆', 'เซลล์สุริยะ'], ['⚡', 'พลังงานไฟฟ้า']], 'ไม่ต้องหมุนกังหันเลย!'), cap: 'เปลี่ยน|*พลังงานแสง*|เป็น|*พลังงานไฟฟ้า*|โดยตรง', en: 'Light energy becomes electrical energy directly' },
    { d: 4.6, art: S.grid([['🏠', 'หลังคาบ้าน'], ['💡', 'ไฟถนน'], ['🧮', 'เครื่องคิดเลข'], ['🛰️', 'ดาวเทียม']], 'ใช้ที่ไหนบ้าง'), m: null, cap: 'ใช้ได้ตั้งแต่|*หลังคาบ้าน*|ไปจนถึง|*ดาวเทียม*', en: 'From rooftops all the way to satellites' },
    { d: 4.6, m: 'wow', art: S.list('ข้อดี', ['ไม่มีเสียง ไม่มีมลพิษ', 'แสงแดดมีให้ใช้ทุกวัน', 'ติดตั้งบนหลังคาได้เลย'], 'pro'), cap: 'ข้อดีคือ|*เงียบ*|*สะอาด*|และ|*ไม่มีวันหมด*', en: 'Pros: quiet, clean and never runs out' },
    { d: 4.6, m: 'think', art: S.list('ข้อจำกัด', ['ผลิตได้เฉพาะตอนมีแดด', 'ต้องมีแบตเตอรี่เก็บไฟ', 'ค่าติดตั้งเริ่มต้นสูง'], 'con'), cap: 'แต่|*กลางคืน*|หรือ|*วันฟ้าครึ้ม*|ผลิตไฟได้น้อย', en: 'But output drops at night or on cloudy days' },
    { d: 4.4, bg: 'room', m: 'wave', mpos: [540, 1010, 1.45], art: S.cta('🌬️ พลังงานลม', 2), cap: 'ตอนหน้า|เราจะไปเรียนเรื่อง|*พลังงานลม*|กันต่อ', en: 'Next lesson: wind energy' },
  ] },

  // 3 ─ Wind
  { ep: 3, slug: '03-wind', scenes: [
    { d: 4.2, m: 'think', art: S.question(['ลมที่มองไม่เห็น', 'หมุนใบพัดยักษ์เป็นไฟฟ้าได้ไง?'], t => G(windIcon(t), { s: .55 })), cap: 'ลมที่|*มองไม่เห็น*|ผลิต|*ไฟฟ้า*|ได้ยังไง?', en: 'How does invisible wind make electricity?' },
    { d: 3.4, m: 'wave', art: S.title('พลังงานลม', 'Wind Energy', 3, windIcon) },
    { d: 5.0, tag: 'ลมเกิดจากอะไร', m: null, art: seaBreeze, cap: '*ลม*|เกิดเมื่อดวงอาทิตย์|ทำให้อากาศ|*ร้อนไม่เท่ากัน*', en: 'Wind forms when the Sun heats air unevenly' },
    { d: 4.0, tag: 'พลังงานจลน์', m: 'wow', art: windLines, cap: 'อากาศที่เคลื่อนที่|มี|*พลังงานจลน์*', en: 'Moving air carries kinetic energy' },
    { d: 4.6, chip: ['1', 'ใบพัดรับลม'], art: t => C.frame(`<path d="M60,1050 C300,960 700,980 1020,1060 L1020,1220 L60,1220Z" fill="#7cc46a" stroke="${NAVY}" stroke-width="5"/>` + G(C.wind(t * (90 + t * 30), 560), { x: 600, y: 520, s: .95 }) + [0, 1, 2, 3].map(i => C.flow(`M60,${470 + i * 120} C200,${450 + i * 120} 300,${500 + i * 120} 420,${470 + i * 120}`, t, '#ffffff', 8, 220)).join('')) + pop(t, .9, 330, 1150, C.pill(0, 0, 'ใบพัดยาวหลายสิบเมตร', { size: 38 })), cap: 'ลมพัด|*ใบพัด*|ให้หมุน|ใบพัดยาว|*หลายสิบเมตร*', en: 'Wind turns the blades, each tens of metres long' },
    { d: 4.6, chip: ['2', 'แกนหมุนและเกียร์'], m: 'point', art: nacelle, cap: 'แกนหมุนต่อเข้า|*ชุดเกียร์*|เพื่อ|*เพิ่มรอบ*|ให้เร็วขึ้น', en: 'The shaft drives a gearbox to raise the speed' },
    { d: 4.6, chip: ['3', 'เครื่องกำเนิดไฟฟ้า'], art: genArt, cap: '*เครื่องกำเนิดไฟฟ้า*|เปลี่ยน|พลังงานกลเป็น|*ไฟฟ้า*', en: 'The generator turns mechanical energy into electricity' },
    { d: 4.6, m: 'point', art: S.chain([['🌬️', 'พลังงานจลน์ของลม'], ['⚙️', 'พลังงานกล'], ['⚡', 'พลังงานไฟฟ้า']], 'การเปลี่ยนรูปพลังงาน'), cap: 'พลังงาน|*จลน์*|ของลม| → |*กล*| → |*ไฟฟ้า*', en: 'Kinetic energy of wind → mechanical → electrical' },
    { d: 4.8, tag: 'ทำเลที่เหมาะ', art: windFarm, cap: 'ต้องตั้งในที่|*ลมแรงสม่ำเสมอ*|เช่น|*ภูเขา*|และ|*ชายฝั่ง*', en: 'Best where wind is strong and steady: hills and coasts' },
    { d: 5.0, tag: 'ตัวอย่างในไทย', art: S.place('กังหันลมลำตะคอง', 'อ.สีคิ้ว จ.นครราชสีมา', t => G(windFarm(t), { x: 108, y: -30, s: .8 })), cap: 'เช่น|*กังหันลมลำตะคอง*|จังหวัด|*นครราชสีมา*', en: 'Like the Lam Takhong wind turbines in Nakhon Ratchasima' },
    { d: 4.6, m: 'wow', art: S.list('ข้อดี', ['สะอาด ไม่ใช้เชื้อเพลิง', 'ลมใช้ได้ไม่มีวันหมด', 'ใช้พื้นที่ร่วมกับเกษตรได้'], 'pro'), cap: 'ข้อดีคือ|*ไม่ต้องใช้เชื้อเพลิง*|และ|*ไม่มีวันหมด*', en: 'Pros: no fuel needed, never runs out' },
    { d: 4.6, m: 'think', art: S.list('ข้อจำกัด', ['ลมแรงไม่สม่ำเสมอ', 'มีเสียงรบกวน', 'อาจกระทบนกบางชนิด'], 'con'), cap: 'แต่|*ลมไม่แรงตลอดเวลา*|และอาจมี|*เสียงรบกวน*', en: "But wind isn't always strong, and turbines make noise" },
    { d: 4.4, bg: 'room', m: 'wave', mpos: [540, 1010, 1.45], art: S.cta('🌾 พลังงานชีวมวล', 3), cap: 'ตอนหน้า|เราจะไปเรียนเรื่อง|*พลังงานชีวมวล*|กันต่อ', en: 'Next lesson: biomass energy' },
  ] },

  // 4 ─ Biomass
  { ep: 4, slug: '04-biomass', scenes: [
    { d: 4.2, m: 'think', art: S.question(['แกลบ ชานอ้อย มูลวัว', 'ผลิตไฟฟ้าได้จริงเหรอ?'], t => `<text y="40" text-anchor="middle" font-size="170">🌾</text>`), cap: '*ของเหลือทิ้ง*|จากฟาร์ม|ผลิต|*ไฟฟ้า*|ได้จริงเหรอ?', en: 'Can farm leftovers really make electricity?' },
    { d: 3.4, m: 'wave', art: S.title('พลังงานชีวมวล', 'Biomass Energy', 4, bioIcon) },
    { d: 4.8, m: null, art: S.grid([['🌾', 'แกลบ ฟางข้าว'], ['🌽', 'ซังข้าวโพด'], ['🪵', 'เศษไม้'], ['🐄', 'มูลสัตว์']], 'ชีวมวลคืออะไร'), cap: '*ชีวมวล*|คือสารอินทรีย์จาก|*พืชและสัตว์*|ที่ใช้เป็นพลังงานได้', en: 'Biomass is organic matter from plants and animals' },
    { d: 4.8, tag: 'ที่มาของพลังงาน', m: 'point', art: photo, cap: 'พืชเก็บพลังงานแสงด้วย|*การสังเคราะห์ด้วยแสง*|เป็น|*พลังงานเคมี*', en: 'Plants store sunlight as chemical energy via photosynthesis' },
    { d: 4.4, chip: ['1', 'เผาให้ความร้อน'], art: burn, cap: 'วิธีแรก|นำไป|*เผา*|ให้ความร้อนกับ|*หม้อไอน้ำ*', en: 'Method 1: burn it to heat a boiler' },
    { d: 4.6, chip: ['2', 'ไอน้ำหมุนกังหัน'], m: 'wow', art: S.steamTurbine('หม้อไอน้ำ', t => `<g transform="scale(.5)">${C.boiler()}</g>${G(C.flame(t, .3), { y: 100 })}`), cap: '*ไอน้ำ*|แรงดันสูง|ไปหมุน|*กังหัน*|ผลิตไฟฟ้า', en: 'High-pressure steam spins a turbine to make power' },
    { d: 4.8, chip: ['3', 'ก๊าซชีวภาพ'], art: biogas, cap: 'วิธีที่สอง|หมัก|*มูลสัตว์*|ได้|*ก๊าซชีวภาพ*|ใช้เป็นเชื้อเพลิง', en: 'Method 2: ferment manure into biogas (mostly methane)' },
    { d: 4.6, tag: 'ไทยมีวัตถุดิบเยอะ', art: farm, cap: 'ไทยเป็นประเทศเกษตร|มี|*แกลบ*|และ|*ชานอ้อย*|เหลือใช้มาก', en: 'Thailand has plenty of rice husk and sugarcane bagasse' },
    { d: 5.4, m: null, art: S.chain([['☀️', 'พลังงานแสง'], ['🌿', 'พลังงานเคมีในพืช'], ['🔥', 'พลังงานความร้อน'], ['⚙️', 'พลังงานกล'], ['⚡', 'พลังงานไฟฟ้า']], 'การเปลี่ยนรูปพลังงาน'), cap: '*แสง*| → |*เคมี*| → |*ความร้อน*| → |*กล*| → |*ไฟฟ้า*', en: 'Light → chemical → heat → mechanical → electrical' },
    { d: 4.6, m: 'wow', art: S.list('ข้อดี', ['ใช้ของเหลือทิ้งให้คุ้มค่า', 'ปลูกทดแทนใหม่ได้', 'ลดขยะจากการเกษตร'], 'pro'), cap: 'ข้อดีคือเปลี่ยน|*ขยะการเกษตร*|ให้เป็น|*พลังงาน*', en: 'Pros: turns farm waste into energy' },
    { d: 4.6, m: 'think', art: S.list('ข้อจำกัด', ['การเผาอาจเกิดฝุ่นควัน', 'ต้องขนวัตถุดิบปริมาณมาก', 'ต้องจัดการเถ้าที่เหลือ'], 'con'), cap: 'แต่ต้อง|*ควบคุมฝุ่นควัน*|และใช้|*วัตถุดิบปริมาณมาก*', en: 'But smoke must be controlled and lots of fuel is needed' },
    { d: 4.4, bg: 'room', m: 'wave', mpos: [540, 1010, 1.45], art: S.cta('🌋 ความร้อนใต้พิภพ', 4), cap: 'ตอนหน้า|เราจะไปเรียนเรื่อง|*พลังงานความร้อนใต้พิภพ*|กันต่อ', en: 'Next lesson: geothermal energy' },
  ] },

  // 5 ─ Geothermal
  { ep: 5, slug: '05-geothermal', scenes: [
    { d: 4.2, m: 'think', art: S.question(['ลึกลงไปใต้เท้าเรา', 'ร้อนพอจะผลิตไฟฟ้าได้!'], t => G(geoIcon(t), { s: .55 })), cap: 'ใต้เท้าเราลึกลงไป|*ร้อนพอ*|จะผลิต|*ไฟฟ้า*|ได้!', en: "Deep under our feet, it's hot enough to make power!" },
    { d: 3.4, m: 'wave', art: S.title('ความร้อนใต้พิภพ', 'Geothermal Energy', 5, geoIcon) },
    { d: 4.6, tag: 'ภายในโลก', m: null, art: earthCut, cap: 'ใต้|*เปลือกโลก*|มี|*หินหนืดร้อน*|อยู่ลึกลงไป', en: 'Beneath the crust lies hot molten rock' },
    { d: 4.6, tag: 'ยิ่งลึกยิ่งร้อน', art: depth, cap: 'ยิ่งลึก|*อุณหภูมิยิ่งสูง*|ราว|*25–30 °C*|ต่อ 1 กิโลเมตร', en: 'It gets about 25–30 °C hotter per kilometre down' },
    { d: 4.4, tag: 'น้ำพุร้อน', m: 'wow', art: spring, cap: 'น้ำใต้ดินถูกทำให้ร้อน|เกิดเป็น|*น้ำพุร้อน*|และ|*ไอน้ำ*', en: 'Groundwater heats up into hot springs and steam' },
    { d: 4.6, chip: ['1', 'เจาะบ่อ'], art: t => geoSchem(t, false), cap: '*เจาะบ่อ*|ลงไป|นำ|*น้ำร้อนและไอน้ำ*|ขึ้นมา', en: 'Wells bring hot water and steam to the surface' },
    { d: 4.6, chip: ['2', 'หมุนกังหัน'], m: 'wow', art: S.steamTurbine('ไอน้ำจากใต้ดิน', t => `<rect x="-90" y="-10" width="180" height="90" rx="12" fill="#b07a4a" stroke="${NAVY}" stroke-width="6"/><rect x="-90" y="50" width="180" height="30" fill="#e0573a"/>`), cap: '*ไอน้ำ*|ไปหมุน|*กังหัน*|และ|*เครื่องกำเนิดไฟฟ้า*', en: 'Steam spins the turbine and generator' },
    { d: 4.6, chip: ['3', 'อัดน้ำกลับ'], art: t => geoSchem(t, true), cap: 'น้ำที่เย็นลงถูก|*อัดกลับ*|ลงใต้ดิน|เพื่อ|*ใช้ซ้ำ*', en: 'Cooled water is pumped back underground to reuse' },
    { d: 5.0, tag: 'ตัวอย่างในไทย', art: S.place('โรงไฟฟ้าฝาง (ความร้อนใต้พิภพ)', 'อ.ฝาง จ.เชียงใหม่ · ของ กฟผ.', t => G(geoSchem(t, true), { x: 108, y: -30, s: .8 })), cap: 'ในไทยมี|*โรงไฟฟ้าฝาง*|จังหวัด|*เชียงใหม่*', en: 'Thailand has the Fang geothermal plant in Chiang Mai' },
    { d: 4.6, m: 'point', art: S.chain([['🌋', 'ความร้อนใต้พิภพ'], ['💨', 'ไอน้ำร้อน'], ['⚙️', 'พลังงานกล'], ['⚡', 'พลังงานไฟฟ้า']], 'การเปลี่ยนรูปพลังงาน'), cap: '*ความร้อน*| → |*กล*| → |*ไฟฟ้า*', en: 'Heat → mechanical → electrical' },
    { d: 4.6, m: 'wow', art: S.list('ข้อดี', ['ผลิตได้ตลอด 24 ชั่วโมง', 'ปล่อยก๊าซเรือนกระจกน้อย', 'ใช้พื้นที่น้อย'], 'pro'), cap: 'ข้อดีคือผลิตได้|*ทั้งวันทั้งคืน*|ไม่ขึ้นกับสภาพอากาศ', en: "Pros: runs day and night, whatever the weather" },
    { d: 4.6, m: 'think', art: S.list('ข้อจำกัด', ['มีได้เฉพาะบางพื้นที่', 'อาจมีก๊าซไข่เน่า (H₂S)', 'ค่าเจาะสำรวจสูง'], 'con'), cap: 'แต่สร้างได้|*เฉพาะบางพื้นที่*|ที่มีแหล่งความร้อน', en: 'But it only works where underground heat is near' },
    { d: 5.2, m: null, art: S.recap([['💧', 'พลังงานน้ำ', 'เขื่อน'], ['☀️', 'แสงอาทิตย์', 'โซลาร์เซลล์'], ['🌬️', 'พลังงานลม', 'กังหันลม'], ['🌾', 'ชีวมวล', 'แกลบ ชานอ้อย'], ['🌋', 'ความร้อนใต้พิภพ', 'น้ำพุร้อน']]), cap: 'ทั้งหมดคือ|*พลังงานหมุนเวียน*|ที่ช่วย|*ลดโลกร้อน*', en: 'All five are renewable and help fight climate change' },
    { d: 4.4, bg: 'room', m: 'wave', mpos: [540, 1010, 1.45], art: S.cta(null, 5), cap: 'จบบทที่ 8|*พลังงานสีเขียว*|แล้ว|อย่าลืมทบทวนด้วย|*แบบฝึกหัดท้ายบทเรียน*', en: 'End of Chapter 8. Review with the end-of-chapter exercises' },
  ] },
];

// ------------------------------------------------------------ solar art
function cellArt(t, stage) {
  let o = '';
  o += `<rect x="160" y="690" width="740" height="130" fill="#7fb5ff" stroke="${NAVY}" stroke-width="6"/><rect x="160" y="820" width="740" height="140" fill="#ff9fb0" stroke="${NAVY}" stroke-width="6"/><rect x="160" y="960" width="740" height="30" fill="#9aa3bd" stroke="${NAVY}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) o += `<rect x="${200 + i * 120}" y="676" width="40" height="16" fill="#c9d3ee" stroke="${NAVY}" stroke-width="4"/>`;
  o += C.text(250, 770, 'ชนิด n', { size: 40, fill: NAVY, anchor: 'start' }) + C.text(250, 905, 'ชนิด p', { size: 40, fill: NAVY, anchor: 'start' });
  for (let i = 0; i < 6; i++) {
    const p = (t * 1.1 + i * .37) % 1, x = 230 + i * 115, y = 340 + p * 340;
    o += `<line x1="${x - 30}" y1="${y - 60}" x2="${x}" y2="${y}" stroke="${YEL}" stroke-width="6" opacity=".6"/><circle cx="${x}" cy="${y}" r="16" fill="${YEL}" stroke="#f2a516" stroke-width="4"/>`;
  }
  o += pop(t, .4, 160, 330, C.pill(0, 0, 'แสง (โฟตอน)', { size: 36 }));
  if (stage >= 2) {
    for (let i = 0; i < 7; i++) { const x = 330 + i * 80 + Math.sin(t * 9 + i) * 14, y = 750 + Math.cos(t * 7 + i * 2) * 22; o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#fff" stroke="${NAVY}" stroke-width="4"/><text x="${x.toFixed(1)}" y="${(y + 9).toFixed(1)}" text-anchor="middle" font-size="26" font-weight="800" fill="${NAVY}">−</text>`; }
    const wire = [[900, 750], [990, 750], [990, 1080], [540, 1080], [540, 990]];
    o += `<path d="${polyD(wire)}" fill="none" stroke="#c9d3ee" stroke-width="10" stroke-linejoin="round"/>`;
    o += C.dots(wire, t, 8, '#fff', 12, .45);
    o += pop(t, .3, 990, 600, C.pill(0, 0, 'e⁻', { size: 40, bg: '#fff' }));
  }
  if (stage >= 3) {
    o += pop(t, .2, 990, 920, C.bulb(t > .5, .7));
    o += pop(t, .9, 700, 1160, C.pill(0, 0, 'ไฟฟ้ากระแสตรง (DC)', { size: 38 }));
  }
  return o;
}
function invArt(t) {
  let o = '';
  o += pop(t, .05, 180, 760, C.panel(220, 150, 4, 3));
  o += `<g opacity="${P(t, .4, .3)}">${C.flow('M310,760 L400,760', t, YEL, 12, 120)}</g>`;
  o += pop(t, .5, 560, 760, `<rect x="-150" y="-110" width="300" height="220" rx="24" fill="#3b4f8f" stroke="${NAVY}" stroke-width="7"/><text y="-20" text-anchor="middle" font-size="40" font-weight="700" fill="#fff">อินเวอร์เตอร์</text><text y="50" text-anchor="middle" font-size="44" font-weight="800" fill="${YEL}">DC → AC</text>`);
  o += `<g opacity="${P(t, 1.1, .3)}">${C.flow('M720,760 L800,760', t, YEL, 12, 120)}</g>`;
  o += pop(t, 1.3, 900, 780, C.house(t > 1.6, .75));
  const dc = C.card(-140, -80, 280, 160, `<line x1="-110" y1="10" x2="110" y2="10" stroke="${NAVY}" stroke-width="3" opacity=".3"/><line x1="-110" y1="-20" x2="110" y2="-20" stroke="#ef4b4b" stroke-width="8"/><text x="-110" y="60" font-size="32" font-weight="700" fill="${NAVY}">DC กระแสตรง</text>`);
  let sine = 'M-110,-10'; for (let x = -110; x <= 110; x += 5) sine += ` L${x},${(-10 + Math.sin((x + t * 120) / 22) * 30).toFixed(1)}`;
  const ac = C.card(-140, -80, 280, 160, `<path d="${sine}" fill="none" stroke="#2ecc71" stroke-width="8"/><text x="-110" y="60" font-size="32" font-weight="700" fill="${NAVY}">AC กระแสสลับ</text>`);
  o += pop(t, .8, 300, 1040, dc) + pop(t, 1.4, 780, 1040, ac);
  o += `<g opacity="${P(t, 1.4, .3)}">${C.arrow(460, 1040, 610, 1040, '#fff', 10)}</g>`;
  return o;
}
// ------------------------------------------------------------- wind art
function seaBreeze(t) {
  let s = `<path d="M60,960 L560,960 L560,1220 L60,1220Z" fill="#c9a06a" stroke="${NAVY}" stroke-width="5"/><path d="M60,960 L560,960 L560,990 L60,990Z" fill="#7cc46a"/>`;
  let w = 'M560,980'; for (let x = 560; x <= 1020; x += 20) w += ` L${x},${(980 + Math.sin(x / 30 + t * 3) * 8).toFixed(1)}`; s += `<path d="${w} L1020,1220 L560,1220Z" fill="#3f8de0" stroke="${NAVY}" stroke-width="5"/>`;
  s += G(C.sun(t, 70), { x: 880, y: 470 });
  s += C.flow('M300,920 L300,600', t, '#ff7a5a', 18, 140) + C.flow('M330,560 L760,560', t, '#ffffff', 12, 140) + C.flow('M800,600 L800,900', t, '#9cc3ff', 14, 140) + C.flow('M780,920 L340,920', t, '#5fb7ff', 18, 140);
  s += `<g opacity="${P(t, .5, .4)}">${C.pill(330, 450, 'อากาศร้อนลอยตัวขึ้น', { size: 34, bg: '#ff9f7a' })}${C.pill(560, 860, 'ลมเย็นพัดเข้าแทนที่', { size: 34, bg: '#bfe8ff' })}${C.pill(310, 1110, 'พื้นดินร้อนเร็ว', { size: 34, bg: '#fff' })}${C.pill(790, 1110, 'ทะเลร้อนช้า', { size: 34, bg: '#fff' })}</g>`;
  return C.frame(s, { sky: ['#9ad8ff', '#e6f7ff'] });
}
function windLines(t) {
  let o = '';
  for (let i = 0; i < 6; i++) { const y = 420 + i * 130; o += C.flow(`M40,${y} C300,${y - 60} 600,${y + 60} 1040,${y}`, t + i * .3, i % 2 ? '#9cc3ff' : '#ffffff', 10, 300); }
  for (let i = 0; i < 5; i++) { const p = (t * .35 + i / 5) % 1; o += G(`<path d="M0,-22 C24,-22 34,0 0,22 C-34,0 -24,-22 0,-22Z" fill="#7ee08f" stroke="${NAVY}" stroke-width="4"/>`, { x: -60 + p * 1200, y: 480 + i * 140 + Math.sin(p * 12) * 40, r: p * 720 }); }
  o += pop(t, .6, 540, 1150, C.pill(0, 0, 'อากาศเคลื่อนที่ = ลม', { size: 44 }));
  return o;
}
function nacelle(t) {
  const sp = t * 200;
  let o = `<rect x="500" y="880" width="80" height="360" fill="#eef2fb" stroke="${NAVY}" stroke-width="6"/>`;
  o += `<rect x="150" y="560" width="820" height="330" rx="70" fill="#eef2fb" stroke="${NAVY}" stroke-width="8"/>`;
  o += G(`<g transform="rotate(${sp})">${[0, 1, 2].map(i => `<path d="M0,0 C24,-80 18,-250 0,-330 C-14,-250 -20,-80 0,0Z" fill="#fff" stroke="${NAVY}" stroke-width="6" transform="rotate(${i * 120})"/>`).join('')}</g><circle r="44" fill="#dfe6f6" stroke="${NAVY}" stroke-width="6"/>`, { x: 120, y: 725, s: .9 });
  o += `<rect x="170" y="708" width="260" height="34" fill="#b9c6e4" stroke="${NAVY}" stroke-width="5"/>`;
  for (let i = 0; i < 6; i++) { const x = 180 + ((i * 45 + t * 140) % 250); o += `<line x1="${x}" y1="712" x2="${x}" y2="738" stroke="${NAVY}" stroke-width="5" opacity=".5"/>`; }
  o += `<rect x="430" y="620" width="190" height="210" rx="16" fill="#d7deef" stroke="${NAVY}" stroke-width="6"/>`;
  o += G(C.gear(sp, 62, 10), { x: 490, y: 760 }) + G(C.gear(-sp * 2.4, 36, 7, '#ffd23f'), { x: 570, y: 680 });
  o += `<rect x="620" y="712" width="80" height="26" fill="#b9c6e4" stroke="${NAVY}" stroke-width="5"/>`;
  o += G(`<g transform="scale(.6)">${C.generator(t, 600)}</g>`, { x: 815, y: 725 });
  o += `<g opacity="${P(t, .5, .4)}">${C.pill(160, 1020, 'ใบพัด', { size: 38, bg: '#fff' })}${C.pill(525, 520, 'ชุดเกียร์', { size: 38 })}${C.pill(820, 1020, 'เครื่องกำเนิดไฟฟ้า', { size: 34, bg: '#fff' })}</g>`;
  return o;
}
function windFarm(t) {
  let s = `<path d="M60,820 C250,700 420,720 560,820 C700,720 860,700 1020,780 L1020,1220 L60,1220Z" fill="#9dc6a8"/>`;
  s += `<path d="M60,980 C300,900 600,940 760,1000 L760,1220 L60,1220Z" fill="#7cc46a" stroke="${NAVY}" stroke-width="5"/>`;
  let w = 'M700,1080'; for (let x = 700; x <= 1020; x += 20) w += ` L${x},${(1080 + Math.sin(x / 30 + t * 3) * 7).toFixed(1)}`; s += `<path d="${w} L1020,1220 L700,1220Z" fill="#3f8de0" stroke="${NAVY}" stroke-width="5"/>`;
  [[250, 600, .55, 0], [430, 640, .45, 40], [640, 560, .5, 80], [880, 700, .42, 20]].forEach(([x, y, s2, ph]) => s += G(C.wind(t * 120 + ph, 520), { x, y, s: s2 }));
  s += G(C.cloud(.7), { x: 200 + (t * 25) % 300, y: 430 });
  return C.frame(s);
}
// ----------------------------------------------------------- biomass art
function photo(t) {
  let o = pop(t, .05, 230, 470, C.sun(t, 90));
  o += [0, 1, 2].map(i => `<g opacity="${P(t, .4, .3)}">${C.flow(`M${320 + i * 20},${540 + i * 25} L${480 + i * 30},${720 + i * 20}`, t, YEL, 10, 150)}</g>`).join('');
  o += pop(t, .3, 600, 1020, C.plant(t, 1.05));
  o += pop(t, .8, 900, 600, C.pill(0, 0, 'CO₂', { size: 44, bg: '#c9d3ee' })) + `<g opacity="${P(t, .8, .3)}">${C.arrow(880, 650, 790, 740, '#c9d3ee', 8)}</g>`;
  o += pop(t, 1.0, 900, 1050, C.pill(0, 0, 'H₂O', { size: 44, bg: '#7fd3ff' })) + `<g opacity="${P(t, 1.0, .3)}">${C.arrow(860, 1050, 740, 1080, '#7fd3ff', 8)}</g>`;
  o += pop(t, 1.6, 600, 1200, C.pill(0, 0, 'เก็บไว้เป็นพลังงานเคมี', { size: 40 }));
  return o;
}
function burn(t) {
  let o = pop(t, .05, 540, 640, `<g transform="scale(1.3)">${C.boiler()}</g>`);
  o += C.pipe('M540,420 L540,380 L800,380', 30, '#8aa0cc') + C.steam(t, 820, 380, 6, 25, 200, 1);
  o += pop(t, .3, 540, 1080, C.logs()) + pop(t, .3, 540, 1050, C.flame(t, 1));
  o += pop(t, 1.0, 830, 960, C.pill(0, 0, 'ความร้อน', { size: 42, bg: '#ff7a5a', fg: '#fff' })) + pop(t, 1.3, 830, 520, C.pill(0, 0, 'ไอน้ำ', { size: 42, bg: '#fff' }));
  return o;
}
function biogas(t) {
  let o = `<line x1="80" y1="1080" x2="1000" y2="1080" stroke="#7cc46a" stroke-width="12" stroke-linecap="round"/>`;
  o += pop(t, .05, 210, 960, C.cow(.75));
  o += `<g opacity="${P(t, .5, .3)}">${C.flow('M320,1030 L390,1030', t, '#a86a3c', 14, 100)}</g>`;
  o += pop(t, .5, 560, 1080, `<path d="M-170,0 A170,170 0 0 1 170,0Z" fill="#5fae4a" stroke="${NAVY}" stroke-width="7"/>${[0, 1, 2, 3].map(i => { const p = (t * .6 + i / 4) % 1; return `<circle cx="${-80 + i * 50}" cy="${-20 - p * 110}" r="${8 + p * 8}" fill="#c9f2c0" opacity="${1 - p}"/>`; }).join('')}`);
  o += `<g opacity="${P(t, 1.0, .3)}">${C.pipe('M560,910 L560,800 L880,800 L880,860', 26, '#8aa0cc')}${C.flow('M560,900 L560,800 L880,800 L880,850', t, '#c9f2c0', 10, 120)}</g>`;
  o += pop(t, 1.3, 880, 1000, C.flame(t, .7));
  o += pop(t, 1.6, 880, 660, C.pill(0, 0, 'มีเทน (CH₄)', { size: 42 })) + pop(t, .9, 560, 1180, C.pill(0, 0, 'บ่อหมักก๊าซชีวภาพ', { size: 38, bg: '#fff' }));
  return o;
}
function farm(t) {
  let s = `<path d="M60,900 L1020,900 L1020,1220 L60,1220Z" fill="#a8d878" stroke="${NAVY}" stroke-width="5"/>`;
  s += G(C.sun(t, 60), { x: 880, y: 450 });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) s += C.rice(110 + i * 80 + r * 40, 1000 + r * 130, .9, t);
  for (let i = 0; i < 4; i++) s += C.cane(700 + i * 85, 1200, 280 + (i % 2) * 40, t);
  s += `<g opacity="${P(t, .6, .4)}">${C.pill(330, 560, 'แกลบ · ฟางข้าว', { size: 40 })}${C.pill(820, 650, 'ชานอ้อย', { size: 40 })}</g>`;
  return C.frame(s);
}
// -------------------------------------------------------- geothermal art
function earthCut(t) {
  const cx = 540, cy = 790, r = 360;
  let o = `<g transform="translate(${cx} ${cy})"><circle r="${r + 40}" fill="#ff8a3d" opacity="${.12 + .05 * Math.sin(t * 3)}"/><circle r="${r}" fill="#a0703c" stroke="${NAVY}" stroke-width="8"/><circle r="${r - 34}" fill="#ff8a3d"/><circle r="${r - 160}" fill="#ff5a36"/><circle r="${100 + Math.sin(t * 4) * 6}" fill="${YEL}"/>`;
  o += `<path d="M0,0 L${r},0 A${r},${r} 0 1 1 0,${-r}Z" fill="#3f8de0" stroke="${NAVY}" stroke-width="8" stroke-linejoin="round"/>`;
  o += `<path d="M-250,60 C-200,-40 -100,20 -130,120 C-160,200 -260,170 -250,60Z" fill="#5fd07a" stroke="${NAVY}" stroke-width="5"/><path d="M40,180 C120,140 200,200 160,270 C110,320 30,280 40,180Z" fill="#5fd07a" stroke="${NAVY}" stroke-width="5"/></g>`;
  o += `<g opacity="${P(t, .5, .4)}">${C.pill(880, 400, 'เปลือกโลก', { size: 36, bg: '#fff' })}${C.pill(800, 560, 'แมนเทิล', { size: 36, bg: '#fff' })}${C.pill(680, 730, 'แก่นโลก', { size: 36, bg: '#fff' })}</g>`;
  return o;
}
function depth(t) {
  const k = ease.inOut(P(t, .3, 3.2)), tipY = 440 + k * 740;
  let s = `<rect x="60" y="340" width="960" height="80" fill="#9ad8ff"/>`;
  const cols = ['#b07a4a', '#9a6a44', '#8a5a3c', '#a2493a', '#c8483a'];
  cols.forEach((c, i) => s += `<rect x="60" y="${420 + i * 160}" width="960" height="160" fill="${c}"/>`);
  s += `<rect x="60" y="1060" width="960" height="160" fill="#e0573a" opacity="${.5 + .3 * Math.sin(t * 4)}"/>`;
  ['0 กม.', '1 กม.', '2 กม.', '3 กม.'].forEach((l, i) => s += `<line x1="60" y1="${440 + i * 240}" x2="160" y2="${440 + i * 240}" stroke="#fff" stroke-width="5"/>` + C.text(180, 454 + i * 240, l, { size: 38, anchor: 'start' }));
  s += `<line x1="540" y1="420" x2="540" y2="${tipY}" stroke="#d7deef" stroke-width="22"/><path d="M522,${tipY} L558,${tipY} L540,${tipY + 34}Z" fill="#d7deef"/>`;
  const km = (tipY - 440) / 240, temp = Math.round(30 + km * 28);
  s += C.pill(720, tipY, `≈ ${temp} °C`, { size: 44, bg: temp > 80 ? '#ff7a5a' : YEL });
  s += G(C.thermo(.15 + .8 * k, 460), { x: 930, y: 900 });
  return C.frame(s);
}
function spring(t) {
  let s = `<path d="M60,950 L1020,950 L1020,1220 L60,1220Z" fill="#b07a4a" stroke="${NAVY}" stroke-width="5"/><rect x="60" y="1150" width="960" height="70" fill="#e0573a" opacity="${.6 + .3 * Math.sin(t * 4)}"/>`;
  for (let i = 0; i < 5; i++) s += C.flow(`M${200 + i * 170},1150 C${180 + i * 170},1100 ${220 + i * 170},1060 ${200 + i * 170},1010`, t, '#ff9f7a', 8, -80);
  s += `<ellipse cx="540" cy="955" rx="300" ry="60" fill="#5fc8ff" stroke="${NAVY}" stroke-width="6"/>`;
  [[250, 935], [830, 935], [330, 975], [760, 980]].forEach(([x, y]) => s += `<ellipse cx="${x}" cy="${y}" rx="44" ry="28" fill="#8a93b8" stroke="${NAVY}" stroke-width="5"/>`);
  const jet = Math.max(0, Math.sin(t * 1.8)) * 420;
  if (jet > 5) s += `<path d="M515,950 C510,${950 - jet * .6} 525,${950 - jet} 540,${950 - jet} C555,${950 - jet} 570,${950 - jet * .6} 565,950Z" fill="#bfe8ff" stroke="${NAVY}" stroke-width="5"/>`;
  s += C.steam(t, 540, 900, 7, 140, 420, 1.2);
  return C.frame(s, { sky: ['#9ad8ff', '#e6f7ff'] });
}
function geoSchem(t, reinject) {
  let s = `<path d="M60,560 L1020,560 L1020,1220 L60,1220Z" fill="#b07a4a"/><rect x="60" y="760" width="960" height="250" fill="#8a6a5a"/><rect x="60" y="1010" width="960" height="210" fill="#e0573a" opacity="${.75 + .2 * Math.sin(t * 4)}"/>`;
  s += C.text(880, 1180, 'หินร้อน', { size: 40, anchor: 'middle' });
  s += `<rect x="420" y="440" width="270" height="120" fill="#eef2fb" stroke="${NAVY}" stroke-width="6"/><path d="M760,560 L780,420 L860,420 L880,560Z" fill="#d7deef" stroke="${NAVY}" stroke-width="6"/>` + C.steam(t, 820, 420, 5, 20, 160, .8);
  s += C.text(555, 515, 'โรงไฟฟ้า', { size: 36, fill: NAVY });
  const grow = reinject ? 1 : ease.out(P(t, .2, 1.6)), yEnd = 560 + (1090 - 560) * grow;
  s += C.pipe(`M470,560 L470,${yEnd}`, 30, '#c9d3ee');
  if (grow > .95) s += C.dots([[470, 1080], [470, 570]], t, 6, '#ff7a5a', 12, .5);
  if (reinject) { s += C.pipe('M640,560 L640,1090', 30, '#c9d3ee') + C.dots([[640, 570], [640, 1080]], t, 6, '#5fb7ff', 12, .5); }
  s += `<g opacity="${P(t, .8, .4)}">${C.pill(260, 700, 'บ่อผลิต (น้ำร้อน)', { size: 34, bg: '#ff9f7a' })}${reinject ? C.pill(840, 860, 'บ่ออัดกลับ (น้ำเย็น)', { size: 34, bg: '#bfe8ff' }) : ''}</g>`;
  return C.frame(s);
}
