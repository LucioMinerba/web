// Rigenera immagini social e icone (richiede Playwright). Uso: node src/social.cjs
const { chromium } = require('playwright'), path = require('path'), { pathToFileURL } = require('url');
(async () => {
  const dir = path.join(__dirname, 'assets'), { art, stitch, mark, stitchTile } = await import(pathToFileURL(path.join(__dirname, 'art.mjs')));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto(pathToFileURL(path.join(dir, 'style.css')).href);
  const css = require('fs').readFileSync(path.join(dir, 'style.css'), 'utf8').replace(/url\(fonts\/([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${require('fs').readFileSync(path.join(dir, 'fonts', f)).toString('base64')})`);
  for (const l of ['en', 'it', 'de']) {
    const t = (await import(pathToFileURL(path.join(__dirname, 'i18n', l + '.mjs')))).default;
    await p.setContent(`<style>${css} body{margin:0}.hero{height:630px;grid-template-rows:1fr 60px}.hero .wrap{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;min-height:0;padding:0;gap:34px;width:1060px}h1{font-size:64px;max-width:640px}.logo{font-size:40px}.logo .mark{width:56px;height:56px;background:#fff;padding:4px;border-radius:4px}.sew{animation:none}</style><section class="hero"><div class="scene">${art.hero()}</div><div class="wrap"><span class="logo">${mark()}Rosaest</span><h1>${t.hero.h1}</h1></div>${stitch('s', 'sew')}</section>`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(dir, `og-${l}.jpg`), type: 'jpeg', quality: 84 });
  }
  for (const s of [180, 512]) { await p.setViewportSize({ width: s, height: s }); await p.setContent(`<body style="margin:0"><svg width="${s}" height="${s}" viewBox="-2 -2 27 27"><rect x="-2" y="-2" width="27" height="27" fill="#fff"/>${stitchTile().replace(/var\(--st\d,(#\w+)\)/g, '$1')}</svg>`); await p.screenshot({ path: path.join(dir, `icon-${s}.png`) }); }
  await b.close();
})();
