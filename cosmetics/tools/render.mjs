/* ქილების რენდერი სურათებად:  node tools/render.mjs  */
import pw from '/opt/node-tools/node_modules/playwright/index.js';
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, products } from './mockup.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets/img/products');
const TMP = process.env.TMPDIR || '/tmp';
mkdirSync(OUT, { recursive: true });

const browser = await pw.chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 });
const pg = await ctx.newPage();

for (const p of products) {
  const png = join(TMP, `mock-${p.slug}.png`);
  await pg.setContent(page(p), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(150);
  await pg.screenshot({ path: png });
  execFileSync('convert', [png, '-resize', '900x900', '-quality', '88', join(OUT, `${p.slug}.jpg`)]);
  execFileSync('convert', [join(OUT, `${p.slug}.jpg`), '-quality', '82', join(OUT, `${p.slug}.webp`)]);
  execFileSync('convert', [join(OUT, `${p.slug}.jpg`), '-resize', '560x560', '-quality', '80', join(OUT, `${p.slug}@sm.webp`)]);
  console.log('✔', p.slug);
}
await browser.close();
