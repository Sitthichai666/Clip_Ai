// node tools/render.js <video-index> <out-dir> [fps] [voice-dir]  (voice-dir holds <slug>.timing.json from tts.py)
// Renders every frame in headless Chromium, pipes JPEGs to ffmpeg, writes <slug>.silent.mp4 and <slug>.events.json
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
(async () => {
  const v = +process.argv[2], outDir = process.argv[3], fps = +(process.argv[4] || 30), voDir = process.argv[5];
  const b = await chromium.launch();
  const p = await b.newPage((process.env.LAND ? { viewport: { width: 1920, height: 1080 } } : { viewport: { width: 1080, height: 1920 } }));
  await p.goto('file://' + path.resolve(__dirname, process.env.LAND ? '../index16.html' : '../index.html'));
  await p.evaluate(() => document.fonts.ready);
  const slug = await p.evaluate(v => VIDEOS[v].slug, v);
  const tf = voDir && path.join(voDir, slug + '.timing.json');
  const timing = tf && fs.existsSync(tf) ? JSON.parse(fs.readFileSync(tf)) : null;
  const info = await p.evaluate(([v, timing]) => { setup(v, timing); return { slug: V.slug, ...events() }; }, [v, timing]);
  fs.writeFileSync(path.join(outDir, info.slug + '.events.json'), JSON.stringify(info));
  const out = path.join(outDir, info.slug + '.silent.mp4');
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(info.total * fps);
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    await p.evaluate(async t => { draw(t); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); }, f / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 60 === 0) console.log(info.slug, f, '/', n, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await b.close();
  console.log('done', out);
})();
