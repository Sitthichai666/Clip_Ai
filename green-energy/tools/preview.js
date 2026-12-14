// node tools/preview.js <video> <out.png> [scene-mid-times...] -> contact sheet of one frame per scene
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [v, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage((process.env.LAND ? { viewport: { width: 1920, height: 1080 } } : { viewport: { width: 1080, height: 1920 } }));
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + path.resolve(__dirname, process.env.LAND ? '../index16.html' : '../index.html'));
  await p.evaluate(() => document.fonts.ready);
  const starts = await p.evaluate(v => { setup(v); return V.scenes.map(s => [s.start, s.d]); }, +v);
  let i = 0;
  for (const [s, d] of starts) {
    await p.evaluate(async t => { draw(t); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); }, s + d * 0.8);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${out}_${String(i++).padStart(2, '0')}.png` });
  }
  console.log('scenes', starts.length, 'total', starts.reduce((a, x) => a + x[1], 0).toFixed(1), 'errors', JSON.stringify(errs));
  await b.close();
})();
