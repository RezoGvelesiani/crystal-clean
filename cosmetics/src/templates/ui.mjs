import { site, nav } from '../data/site.mjs';

export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const up = (d) => (d ? '../'.repeat(d) : '');

export const icons = {
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6.5L4.6 18A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M7.5 15h9"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 13V5a1.5 1.5 0 0 1 3 0v6"/><path d="M14 11V4.5a1.5 1.5 0 0 1 3 0V12"/><path d="M17 12V7.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-2a7 7 0 0 1-7-7v-3a1.5 1.5 0 0 1 3 0v2"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.4 3-5.5A4.5 4.5 0 0 0 12 6a4.5 4.5 0 0 0-10 2.5C2 12 6 15.5 12 21c2.3-2.1 4.4-4.1 7-7Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.9L3 21l1.9-5A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2.2l2.3 12.2a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 2-1.6L21 7H5.3"/></svg>',
  burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  sprig: '<svg viewBox="0 0 60 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M4 12h52"/><path d="M30 12c-2.6-3.6-2.6-7.4 0-11 2.6 3.6 2.6 7.4 0 11Z"/><path d="M22 12c-1.6 2.4-4 3.4-7 3 .6-2.6 2.8-4.4 7-3Z"/><path d="M38 12c1.6 2.4 4 3.4 7 3-.6-2.6-2.8-4.4-7-3Z"/></svg>',
};

export const logoMark = `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".4"/><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M50 22c10 13 18 23 18 32a18 18 0 1 1-36 0c0-9 8-19 18-32z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M50 38v34" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".7"/><path d="M50 52c-4-3-8-3.6-11-3 1 3.4 4 6.4 8 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".7"/><path d="M50 62c4-3 8-3.6 11-3-1 3.4-4 6.4-8 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".7"/></svg>`;

export function priceHtml(p, big) {
  const cls = big ? 'pdp-price' : 'price';
  if (typeof p.price !== 'number') {
    return `<div class="${big ? 'pdp-price' : 'price-ask'}">${big ? 'ფასი — დაგვიკავშირდით' : 'ფასი — დაგვიკავშირდით'}</div>`;
  }
  const old = typeof p.oldPrice === 'number' ? `<s>${p.oldPrice} ${site.currency}</s>` : '';
  return `<div class="${cls}">${p.price} ${site.currency}${old}</div>`;
}

export function productCard(p, d = 0) {
  const u = up(d);
  const badges = (p.badges || []).map((b, i) =>
    `<span class="badge${i === 0 && /ბესტსელერი|ახალი|-?\d+%/.test(b) ? ' badge--gold' : ''}">${esc(b)}</span>`).join('');
  const addData = esc(JSON.stringify({ slug: p.slug, name: p.name, price: p.price, img: p.img, volume: p.volume }));
  return `<article class="card" data-product-card data-cat="${p.category}">
  <a class="card-media" href="${u}products/${p.slug}.html" aria-label="${esc(p.name)}">
    <picture>
      <source srcset="${u}assets/img/products/${p.img}.webp" type="image/webp">
      <img src="${u}assets/img/products/${p.img}.jpg" alt="${esc(p.name)} — ${esc(p.subtitle)}" loading="lazy" width="1000" height="1000">
    </picture>
    ${badges ? `<div class="badges">${badges}</div>` : ''}
  </a>
  <div class="card-body">
    <h3><a href="${u}products/${p.slug}.html" style="text-decoration:none">${esc(p.name)}</a></h3>
    <p class="sub">${esc(p.subtitle)} · ${esc(p.volume)}</p>
    ${priceHtml(p)}
    <div class="card-actions">
      <button class="btn btn--primary btn--sm" data-add="${addData}">კალათაში</button>
      <a class="btn btn--ghost btn--sm" href="${u}products/${p.slug}.html">დეტალები</a>
    </div>
  </div>
</article>`;
}

function navHtml(active, d) {
  const u = up(d);
  return nav.map(n => `<a href="${u}${n.href}"${n.href === active ? ' class="active" aria-current="page"' : ''}>${n.label}</a>`).join('');
}

export function layout({ title, description, body, active = '', depth = 0, jsonld = [], ogImage }) {
  const u = up(depth);
  const canonical = `${site.url}/${active || 'index.html'}`;
  const og = ogImage || `${site.url}/assets/img/og-image.jpg`;
  return `<!DOCTYPE html>
<html lang="ka">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#2F4A3B">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ka_GE">
<meta property="og:site_name" content="${esc(site.brand)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${og}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${u}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${u}assets/img/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;600;700&family=Noto+Serif+Georgian:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${u}assets/css/style.css">
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
${site.promo.active ? `<div class="promo">${esc(site.promo.text)} · <a href="${u}${site.promo.href}">${esc(site.promo.cta)}</a></div>` : ''}
<header class="site">
  <div class="wrap navbar">
    <a class="logo" href="${u}index.html">
      ${logoMark}
      <span><b>${esc(site.brand)}</b><small>${esc(site.tagline)}</small></span>
    </a>
    <nav class="nav" aria-label="მთავარი ნავიგაცია">${navHtml(active, depth)}</nav>
    <div class="nav-actions">
      <a class="cart-btn" href="${u}cart.html" aria-label="კალათა">
        ${icons.cart}<span class="cart-count" data-cart-count style="display:none">0</span>
      </a>
    </div>
    <button class="burger" aria-label="მენიუ" aria-expanded="false">${icons.burger}</button>
  </div>
</header>
<main>
${body}
</main>
<footer class="site">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="foot-logo">${logoMark}<b>${esc(site.brand)}</b></div>
        <p class="foot-note">${esc(site.description)}</p>
        <div class="social">
          ${site.facebook ? `<a href="${site.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icons.fb}</a>` : ''}
          ${site.instagram ? `<a href="${site.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icons.ig}</a>` : ''}
          ${site.messenger ? `<a href="${site.messenger}" target="_blank" rel="noopener" aria-label="Messenger">${icons.chat}</a>` : ''}
        </div>
      </div>
      <div>
        <h4>პროდუქცია</h4>
        <ul>
          <li><a href="${u}products.html#face">სახის კრემები</a></li>
          <li><a href="${u}products.html#eye">თვალის კრემები</a></li>
          <li><a href="${u}products.html#serum">შრატები</a></li>
          <li><a href="${u}products.html#set">ნაკრებები</a></li>
        </ul>
      </div>
      <div>
        <h4>ინფორმაცია</h4>
        <ul>
          <li><a href="${u}about.html">ჩვენ შესახებ</a></li>
          <li><a href="${u}ingredients.html">ინგრედიენტები</a></li>
          <li><a href="${u}blog.html">ბლოგი</a></li>
          <li><a href="${u}faq.html">კითხვები</a></li>
          <li><a href="${u}terms.html">წესები და მიწოდება</a></li>
        </ul>
      </div>
      <div>
        <h4>კონტაქტი</h4>
        <ul>
          <li><a href="tel:${site.phoneHref}">${esc(site.phone)}</a></li>
          <li><a href="mailto:${site.email}">${esc(site.email)}</a></li>
          <li>${esc(site.city)}</li>
          <li>${esc(site.workingHours)}</li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© ${new Date().getFullYear()} ${esc(site.brand)} · ${esc(site.legal)}</span>
      <span>ხელნაკეთი საქართველოში</span>
    </div>
  </div>
</footer>
<script>window.SITE=${JSON.stringify({ brand: site.brand, currency: site.currency, messenger: site.messenger, whatsapp: site.whatsapp })};</script>
<script src="${u}assets/js/app.js" defer></script>
</body>
</html>`;
}
