/* ALKIMIA — სტატიკური საიტის გენერატორი.  გაშვება:  node build.mjs  */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/data/site.mjs';
import { products } from './src/data/products.mjs';
import { posts } from './src/data/content.mjs';
import * as P from './src/templates/pages.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const out = [];

function emit(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html, 'utf8');
  out.push(rel);
}

emit('index.html', P.home());
emit('products.html', P.catalog());
emit('ingredients.html', P.ingredientsPage());
emit('about.html', P.about());
emit('blog.html', P.blogIndex());
emit('faq.html', P.faqPage());
emit('contact.html', P.contact());
emit('cart.html', P.cart());
emit('terms.html', P.terms());
emit('404.html', P.notFound());
products.forEach(p => emit(`products/${p.slug}.html`, P.product(p)));
posts.forEach(p => emit(`blog/${p.slug}.html`, P.post(p)));

/* sitemap + robots */
const today = new Date().toISOString().slice(0, 10);
const urls = out.filter(f => f !== '404.html').map(f => {
  const loc = `${site.url}/${f === 'index.html' ? '' : f}`;
  const pr = f === 'index.html' ? '1.0' : f.startsWith('products/') ? '0.8' : '0.6';
  return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`;
}).join('\n');
emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
emit('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`✔ აიგო ${out.length} ფაილი (${products.length} პროდუქტი, ${posts.length} სტატია)`);
