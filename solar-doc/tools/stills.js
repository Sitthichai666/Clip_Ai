// node tools/stills.js plan.json outdir t1 t2 ...
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const [pl, out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const plan = JSON.parse(fs.readFileSync(pl));
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await p.evaluate(pl => setup(pl), plan);
  for (const t of ts) { await p.evaluate(t => draw(t), +t); await p.screenshot({ path: `${out}/s_${t}.jpg`, type: 'jpeg', quality: 80 }); }
  await b.close();
})();
