/* ჰეროს ვიზუალი — სამი პროდუქტი ერთად:  node tools/render-hero.mjs */
import pw from '/opt/node-tools/node_modules/playwright/index.js';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, products } from './mockup.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets/img/products');
const TMP = process.env.TMPDIR || '/tmp';
const trio = products.find(p => p.slug === 'set-q10');

const browser = await pw.chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1000, height: 1250 }, deviceScaleFactor: 2 });
const pg = await ctx.newPage();
let html = page(trio)
  .replace('width:900px;height:900px;overflow:hidden', 'width:1000px;height:1250px;overflow:hidden')
  .replace('.stage{\n  width:900px;height:900px;', '.stage{\n  width:1000px;height:1250px;')
  .replace('scale(1.56)', 'scale(1.18)');
await pg.setContent(html, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
await pg.waitForTimeout(200);
const png = join(TMP, 'mock-hero.png');
await pg.screenshot({ path: png });
execFileSync('convert', [png, '-resize', '1000x1250', '-quality', '88', join(OUT, 'hero-texture.jpg')]);
execFileSync('convert', [join(OUT, 'hero-texture.jpg'), '-quality', '82', join(OUT, 'hero-texture.webp')]);
await browser.close();
console.log('✔ hero');
