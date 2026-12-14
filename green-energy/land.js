// 16:9 "AI illustration" layout: each scene shows a generated picture (ai/img/<key>.jpg)
// with a slow zoom/pan, a numbered step label, and subtitles. Diagram scenes (lists, chains)
// reuse the vertical-layout SVG builders inside a side panel over the picture.
// mode: img (picture only) | title | hook | panel (picture + right panel) | place (picture + location card)
const LAND = {
  0: [
    { img: 'h0', mode: 'hook', q: 'น้ำนิ่งๆ ในเขื่อน ผลิตไฟฟ้าได้ยังไง?' },
    { img: 'h1', mode: 'title', th: 'พลังงานน้ำ', en: 'Hydropower' },
    { img: 'h2' }, { img: 'h3' }, { img: 'h4' }, { img: 'h5' }, { img: 'h6' },
    { img: 'h1', mode: 'panel' },
    { img: 'h8', mode: 'place', name: 'เขื่อนภูมิพล', sub: 'อ.สามเงา จ.ตาก' },
    { img: 'h9', mode: 'panel' }, { img: 'h10', mode: 'panel' }, { img: 'h1', mode: 'panel' },
  ],
  1: [
    { img: 's0', mode: 'hook', q: 'แผ่นสีน้ำเงินบนหลังคา เปลี่ยนแดดเป็นไฟได้ยังไง?' },
    { img: 's1', mode: 'title', th: 'พลังงานแสงอาทิตย์', en: 'Solar Energy' },
    { img: 's2' }, { img: 's3' }, { img: 's4' }, { img: 's5' }, { img: 's6' }, { img: 's7' },
    { img: 's1', mode: 'panel' }, { img: 's9', mode: 'panel' }, { img: 's10', mode: 'panel' }, { img: 's11', mode: 'panel' }, { img: 's1', mode: 'panel' },
  ],
  2: [
    { img: 'w0', mode: 'hook', q: 'ลมที่มองไม่เห็น หมุนใบพัดยักษ์เป็นไฟฟ้าได้ยังไง?' },
    { img: 'w1', mode: 'title', th: 'พลังงานลม', en: 'Wind Energy' },
    { img: 'w2' }, { img: 'w3' }, { img: 'w4' }, { img: 'w5' }, { img: 'h5' },
    { img: 'w1', mode: 'panel' }, { img: 'w8' },
    { img: 'w9', mode: 'place', name: 'กังหันลมลำตะคอง', sub: 'อ.สีคิ้ว จ.นครราชสีมา' },
    { img: 'w10', mode: 'panel' }, { img: 'w11', mode: 'panel' }, { img: 'w1', mode: 'panel' },
  ],
  3: [
    { img: 'b0', mode: 'hook', q: 'แกลบ ชานอ้อย มูลวัว ผลิตไฟฟ้าได้จริงเหรอ?' },
    { img: 'b1', mode: 'title', th: 'พลังงานชีวมวล', en: 'Biomass Energy' },
    { img: 'b2', mode: 'panel' }, { img: 'b3' }, { img: 'b4' }, { img: 'b5' }, { img: 'b6' }, { img: 'b7' },
    { img: 'b1', mode: 'panel' }, { img: 'b9', mode: 'panel' }, { img: 'b10', mode: 'panel' }, { img: 'b1', mode: 'panel' },
  ],
  4: [
    { img: 'g0', mode: 'hook', q: 'ลึกลงไปใต้เท้าเรา ร้อนพอจะผลิตไฟฟ้าได้!' },
    { img: 'g1', mode: 'title', th: 'พลังงานความร้อนใต้พิภพ', en: 'Geothermal Energy' },
    { img: 'g2' }, { img: 'g3' }, { img: 'g4' }, { img: 'g5' }, { img: 'b5' }, { img: 'g7' },
    { img: 'g8', mode: 'place', name: 'โรงไฟฟ้าฝาง (ความร้อนใต้พิภพ)', sub: 'อ.ฝาง จ.เชียงใหม่ · ของ กฟผ.' },
    { img: 'g1', mode: 'panel' }, { img: 'g10', mode: 'panel' }, { img: 'g11', mode: 'panel' }, { img: 'g12', mode: 'panel' }, { img: 'g1', mode: 'panel' },
  ],
};

const LW = 1920, LH = 1080, XF = .45; // crossfade seconds
function kb(k, lt, d) { // Ken Burns transform for scene k
  const p = clamp(lt / (d + XF)), dir = k % 4;
  const s = 1.06 + .08 * (dir % 2 ? 1 - p : p);
  const dx = [-1, 1, 0, 0][dir] * 40 * (p - .5), dy = [0, 0, -1, 1][dir] * 25 * (p - .5);
  return `transform:translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${s.toFixed(4)})`;
}
function imgLayer(key, k, lt, d, op, blur) {
  return `<img class="bg" src="ai/img/${key}.jpg" style="${kb(k, lt, d)};opacity:${op.toFixed(3)}${blur ? ';filter:blur(0px)' : ''}">`;
}
function labelHTML(sc, L, lt) {
  const txt = sc.chip ? `${sc.chip[0]}. ${sc.chip[1]}` : sc.tag;
  if (!txt) return '';
  const k = ease.out(P(lt, .15, .5));
  return `<div class="lbl" style="opacity:${k};transform:translateX(${(-40 * (1 - k)).toFixed(1)}px)">${esc(txt)}</div>`;
}
function draw16(t) {
  clipN = 0;
  const idx = V.scenes.findIndex(s => t >= s.start && t < s.start + s.d);
  const k = idx < 0 ? V.scenes.length - 1 : idx;
  const sc = V.scenes[k], L = LAND[V.i][k], lt = t - sc.start, d = sc.d;
  let h = '<div class="pics">';
  if (k > 0 && lt < XF) { const pk = k - 1, ps = V.scenes[pk]; h += imgLayer(LAND[V.i][pk].img, pk, t - ps.start, ps.d, 1, false); }
  h += imgLayer(L.img, k, lt, d, k > 0 ? clamp(lt / XF) : 1, false) + '</div>';
  h += `<div class="shade m-${L.mode || 'img'}"></div>`;
  h += `<div class="hdr16">บทที่ 8 พลังงานสีเขียว <b>ตอนที่ ${V.ep}/5</b></div>`;
  if (L.mode === 'title') {
    const a = ease.out(P(lt, .2, .6)), b = ease.out(P(lt, .6, .6));
    h += `<div class="ttl" style="opacity:${a};transform:translateY(${(30 * (1 - a)).toFixed(1)}px)"><div class="kick">บทที่ 8 พลังงานสีเขียว · ตอนที่ ${V.ep}/5</div><div class="big">${esc(L.th)}</div><div class="sub" style="opacity:${b}">${esc(L.en)}</div></div>`;
  } else if (L.mode === 'hook') {
    const a = B(lt, .2, .5);
    h += `<div class="hook" style="transform:scale(${a.toFixed(3)})"><span class="q">?</span>${esc(L.q)}</div>`;
  } else if (L.mode === 'panel' && sc.art) {
    const a = ease.out(P(lt, 0, .4));
    h += `<div class="panel" style="opacity:${a};transform:translateX(${(60 * (1 - a)).toFixed(1)}px)"><svg width="800" height="820" viewBox="0 0 800 820"><g transform="translate(400 18) scale(.78) translate(-540 -330)">${sc.art(lt, d)}</g></svg></div>`;
  } else if (L.mode === 'place') {
    const pin = `<path d="M0,40 C-30,0 -50,-20 -50,-50 A50,50 0 0 1 50,-50 C50,-20 30,0 0,40Z" fill="#ef4b4b" stroke="${NAVY}" stroke-width="6"/><circle cy="-50" r="18" fill="#fff"/>`;
    const sz = L.name.length > 22 ? 44 : L.name.length > 16 ? 50 : 60;
    const card = C.card(-460, -110, 920, 220, `<g transform="translate(-370 10)">${pin}</g><text x="-290" y="-12" font-size="${sz}" font-weight="800" fill="${NAVY}">${esc(L.name)}</text><text x="-290" y="60" font-size="40" font-weight="600" fill="#5a6690">${esc(L.sub)}</text>`);
    h += `<svg class="ov" width="1920" height="1080">${pop(lt, .5, 560, 760, card)}</svg>`;
  }
  if (L.mode !== 'title') h += labelHTML(sc, L, lt);
  if (sc.cap) h += capHTML(sc.cap, sc.en, lt, d, false, sc.vo).replace('class="capbox"', 'class="capbox cap16"');
  h += `<div class="prog16"><div style="width:${(t / V.total * 100).toFixed(2)}%"></div></div>`;
  document.getElementById('stage').innerHTML = h;
}
