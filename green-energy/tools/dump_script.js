// node tools/dump_script.js > script.json : narration text + base durations for every scene
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, '../index.html'));
  const out = await p.evaluate(() => VIDEOS.map((v, i) => ({ slug: v.slug, scenes: voScript(i).map((t, k) => ({ text: t, d: v.scenes[k].d })) })));
  console.log(JSON.stringify(out, null, 1)); await b.close();
})();
