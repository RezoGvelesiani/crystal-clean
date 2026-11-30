import { site } from '../data/site.mjs';
import { products, categories } from '../data/products.mjs';
import { values, steps, ingredients, faq, posts, testimonials } from '../data/content.mjs';
import { layout, productCard, priceHtml, esc, icons, up } from './ui.mjs';

const featured = products.filter(p => p.featured);
const bySlug = s => products.find(p => p.slug === s);

const secHead = (eyebrow, title, text) => `<div class="sec-head">
  <span class="divider-leaf">${icons.sprig}</span>
  ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}
  <h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}
</div>`;

const orgLd = {
  '@context': 'https://schema.org', '@type': 'HealthAndBeautyBusiness',
  name: site.brand, description: site.description, url: site.url,
  image: `${site.url}/assets/img/og-image.jpg`,
  telephone: site.phone, email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'თბილისი', addressCountry: 'GE' },
  founder: { '@type': 'Person', name: site.founder },
  sameAs: [site.facebook, site.instagram].filter(Boolean),
};

/* ───────────────────────── მთავარი ───────────────────────── */
export function home() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow">ხელნაკეთი · საქართველო</span>
      <h1>ნატურალური კოსმეტიკა, რომელსაც <em>შემადგენლობით</em> ირჩევ</h1>
      <p class="lead">კოენზიმი Q10, შაფრანი, შავი მარგალიტი, ბროწეული და პეპტიდები — ფორმულები, რომლებიც მცირე პარტიებად მზადდება და თითოეული კომპონენტი ახსნილია.</p>
      <div class="hero-actions">
        <a class="btn btn--primary" href="products.html">პროდუქციის ნახვა</a>
        <a class="btn btn--ghost" href="ingredients.html">რისგან შედგება</a>
      </div>
      <div class="hero-usp">
        <span>${icons.check} პარაბენების გარეშე</span>
        <span>${icons.check} მცირე პარტიები</span>
        <span>${icons.check} სრული შემადგენლობა</span>
      </div>
    </div>
    <div class="hero-media">
      <picture>
        <source srcset="assets/img/products/hero-texture.webp" type="image/webp">
        <img src="assets/img/products/hero-texture.jpg" alt="ხელნაკეთი კრემი და შრატი" width="1000" height="1250" fetchpriority="high">
      </picture>
      <div class="hero-badge">
        ${icons.flask}
        <span><b>ლიცენზირებული წარმოება</b><span>ხარისხის კონტროლი და პარტიის აღრიცხვა</span></span>
      </div>
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="wrap">
    ${secHead('რატომ ჩვენ', 'ოთხი რამ, რაც ჩვენს კრემებს განასხვავებს')}
    <div class="grid grid-4">
      ${values.map(v => `<div class="value"><div class="ic">${icons[v.icon]}</div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${secHead('ბესტსელერები', 'პოპულარული პროდუქცია', 'ყველაზე ხშირად შეკვეთილი კრემები და შრატები ჩვენი ფეისბუქ ჯგუფის წევრებისგან.')}
    <div class="grid grid-4">${featured.slice(0, 8).map(p => productCard(p)).join('')}</div>
    <p class="center" style="margin-top:2.4rem"><a class="btn btn--ghost" href="products.html">სრული კატალოგი</a></p>
  </div>
</section>

<section class="section bg-forest">
  <div class="wrap">
    ${secHead('შეკვეთა', 'ოთხი ნაბიჯი შენამდე')}
    <div class="grid grid-4">
      ${steps.map(s => `<div class="step"><b>${s.n}</b><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="wrap">
    ${secHead('ინგრედიენტები', 'რას აკეთებს თითოეული კომპონენტი', 'ჩვენ არ ვმალავთ შემადგენლობას — პირიქით, ვხსნით რატომ არის ის ფორმულაში.')}
    <div class="grid grid-3">
      ${ingredients.slice(0, 6).map(i => `<div class="ingr"><span class="tag">${esc(i.tag)}</span><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p></div>`).join('')}
    </div>
    <p class="center" style="margin-top:2.4rem"><a class="btn btn--ghost" href="ingredients.html">ყველა ინგრედიენტი</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${secHead('შეფასებები', 'რას ამბობენ მომხმარებლები')}
    <div class="grid grid-3">
      ${testimonials.map(t => `<div class="quote"><div class="stars">★★★★★</div><p>${esc(t.text)}</p><b>${esc(t.author)}</b></div>`).join('')}
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="wrap">
    ${secHead('ბლოგი', 'კანის მოვლა — გასაგებად')}
    <div class="grid grid-3">${posts.slice(0, 3).map(postCard).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="cta">
      <h2>არ იცი რომელი პროდუქტი მოგერგება?</h2>
      <p>მოგვწერე კანის ტიპი და ასაკი — დაგეხმარებით შერჩევაში უფასოდ, ყოველგვარი ვალდებულების გარეშე.</p>
      <a class="btn btn--light" href="contact.html">კონსულტაციის მიღება</a>
    </div>
  </div>
</section>`;
  return layout({
    title: `${site.brand} — ${site.tagline} | ნატურალური სახის კრემები`,
    description: site.description, body, active: 'index.html',
    jsonld: [orgLd, { '@context': 'https://schema.org', '@type': 'WebSite', name: site.brand, url: site.url }],
  });
}

function postCard(p, d = 0) {
  const u = up(d);
  return `<article class="card">
    <a class="card-media" href="${u}blog/${p.slug}.html">
      <picture><source srcset="${u}assets/img/products/${p.img}.webp" type="image/webp">
      <img src="${u}assets/img/products/${p.img}.jpg" alt="${esc(p.title)}" loading="lazy" width="1000" height="1000"></picture>
    </a>
    <div class="card-body">
      <div class="post-date">${esc(p.date)}</div>
      <h3 style="margin-top:.3rem"><a href="${u}blog/${p.slug}.html" style="text-decoration:none">${esc(p.title)}</a></h3>
      <p class="sub">${esc(p.excerpt)}</p>
      <a class="btn btn--ghost btn--sm" style="margin-top:auto;align-self:flex-start" href="${u}blog/${p.slug}.html">წაკითხვა</a>
    </div>
  </article>`;
}

/* ───────────────────────── კატალოგი ───────────────────────── */
export function catalog() {
  const body = `
<section class="section--tight" style="padding-top:2.6rem">
  <div class="wrap center">
    <span class="eyebrow">კატალოგი</span>
    <h1>ჩვენი პროდუქცია</h1>
    <p class="lead narrow" style="margin-inline:auto">ყველა პროდუქტი მზადდება მცირე პარტიებად. თითოეულ გვერდზე ნახავ სრულ შემადგენლობას, გამოყენების წესს და კანის ტიპს.</p>
  </div>
</section>
<section class="section" style="padding-top:1.5rem">
  <div class="wrap">
    <div class="filters">
      ${categories.map((c, i) => `<button class="filter${i === 0 ? ' active' : ''}" data-cat="${c.id}">${esc(c.label)}</button>`).join('')}
    </div>
    <div class="grid grid-4">${products.map(p => productCard(p)).join('')}</div>
  </div>
</section>
<section class="section--tight" style="padding-bottom:4rem">
  <div class="wrap"><div class="cta">
    <h2>გჭირდება რჩევა?</h2>
    <p>მოგვწერე Messenger-ში — დაგეხმარებით პროდუქტის შერჩევაში კანის ტიპისა და ასაკის მიხედვით.</p>
    <a class="btn btn--light" href="contact.html">დაგვიკავშირდი</a>
  </div></div>
</section>`;
  return layout({
    title: `პროდუქცია — ${site.brand}`,
    description: 'ნატურალური სახის კრემები, თვალის კრემები, შრატები და ნაკრებები — კოენზიმ Q10, შაფრანი, შავი მარგალიტი, ბროწეული და პეპტიდები.',
    body, active: 'products.html',
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'ItemList',
      itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${site.url}/products/${p.slug}.html` })),
    }],
  });
}

/* ───────────────────── პროდუქტის გვერდი ───────────────────── */
export function product(p) {
  const addData = esc(JSON.stringify({ slug: p.slug, name: p.name, price: p.price, img: p.img, volume: p.volume }));
  const related = products.filter(x => x.slug !== p.slug && (x.category === p.category || (p.includes || []).includes(x.slug))).slice(0, 4);
  const body = `
<div class="wrap crumbs"><a href="../index.html">მთავარი</a> › <a href="../products.html">პროდუქცია</a> › ${esc(p.name)}</div>
<section class="wrap pdp">
  <div class="pdp-media">
    <picture><source srcset="../assets/img/products/${p.img}.webp" type="image/webp">
    <img src="../assets/img/products/${p.img}.jpg" alt="${esc(p.name)} — ${esc(p.subtitle)}" width="1000" height="1000" fetchpriority="high"></picture>
  </div>
  <div>
    <span class="eyebrow">${esc((p.badges || []).join(' · ') || 'ნატურალური კოსმეტიკა')}</span>
    <h1>${esc(p.name)}</h1>
    <p class="sub">${esc(p.subtitle)}</p>
    <p>${esc(p.tagline)}</p>
    ${priceHtml(p, true)}
    <div class="vol">მოცულობა: ${esc(p.volume)}</div>
    <div class="buy-row">
      <span class="qty" id="pdp-qty-box">
        <button type="button" data-q="-" aria-label="შემცირება">−</button>
        <input id="pdp-qty" value="1" inputmode="numeric" style="width:42px;border:0;text-align:center;font:inherit;font-weight:600;background:none" aria-label="რაოდენობა">
        <button type="button" data-q="+" aria-label="გაზრდა">+</button>
      </span>
      <button class="btn btn--primary" data-add="${addData}">კალათაში დამატება</button>
      <a class="btn btn--ghost" href="../cart.html">კალათა</a>
    </div>
    <ul class="keylist">${(p.key || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul>
    <p>${esc(p.short)}</p>
    <dl class="spec">
      <dt>კანის ტიპი</dt><dd>${esc(p.skin)}</dd>
      <dt>მოცულობა</dt><dd>${esc(p.volume)}</dd>
      <dt>ვარგისიანობა</dt><dd>12 თვე დახურული · 6 თვე გახსნის შემდეგ</dd>
      <dt>წარმოება</dt><dd>ხელნაკეთი, მცირე პარტიებად · საქართველო</dd>
    </dl>
  </div>
</section>

<section class="section" style="padding-top:1rem">
  <div class="wrap grid grid-2">
    <div class="panel">
      <h3 class="mt-0">რას აკეთებს</h3>
      <ul>${(p.benefits || []).map(b => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>
    <div class="panel">
      <h3 class="mt-0">როგორ გამოვიყენოთ</h3>
      <ul>${(p.usage || []).map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      <h3 style="margin-top:1.4rem">შემადგენლობა</h3>
      <p style="font-size:.93rem;margin:0;color:var(--ink-soft)">${esc(p.ingredients)}</p>
    </div>
  </div>
</section>

${related.length ? `<section class="section bg-white">
  <div class="wrap">
    ${secHead('', 'იხილე ასევე')}
    <div class="grid grid-4">${related.map(r => productCard(r, 1)).join('')}</div>
  </div>
</section>` : ''}

<section class="section--tight" style="padding-bottom:4rem">
  <div class="wrap"><div class="cta">
    <h2>კითხვა გაქვს ამ პროდუქტზე?</h2>
    <p>მოგვწერე — გიპასუხებთ შემადგენლობაზე, გამოყენებაზე ან კანის ტიპთან თავსებადობაზე.</p>
    <a class="btn btn--light" href="../contact.html">დაგვიკავშირდი</a>
  </div></div>
</section>`;
  return layout({
    title: `${p.name} — ${p.subtitle} | ${site.brand}`,
    description: p.short.slice(0, 180),
    body, active: `products/${p.slug}.html`, depth: 1,
    ogImage: `${site.url}/assets/img/products/${p.img}.jpg`,
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name, description: p.short, sku: p.slug,
      image: [`${site.url}/assets/img/products/${p.img}.jpg`],
      brand: { '@type': 'Brand', name: site.brand },
      offers: {
        '@type': 'Offer', url: `${site.url}/products/${p.slug}.html`,
        priceCurrency: 'GEL', availability: 'https://schema.org/InStock',
        ...(typeof p.price === 'number' ? { price: p.price } : {}),
      },
    }, {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'მთავარი', item: `${site.url}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'პროდუქცია', item: `${site.url}/products.html` },
        { '@type': 'ListItem', position: 3, name: p.name },
      ],
    }],
  });
}

/* ───────────────────── ინგრედიენტები ───────────────────── */
export function ingredientsPage() {
  const body = `
<section class="section--tight" style="padding-top:2.6rem">
  <div class="wrap center">
    <span class="eyebrow">გამჭვირვალობა</span>
    <h1>ინგრედიენტების ლექსიკონი</h1>
    <p class="lead narrow" style="margin-inline:auto">რას აკეთებს თითოეული კომპონენტი და რატომ არის ის ჩვენს ფორმულებში. უბრალო ენაზე, გადაჭარბებული დაპირებების გარეშე.</p>
  </div>
</section>
<section class="section" style="padding-top:1.5rem">
  <div class="wrap grid grid-3">
    ${ingredients.map(i => `<div class="ingr"><span class="tag">${esc(i.tag)}</span><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p></div>`).join('')}
  </div>
</section>
<section class="section bg-white">
  <div class="wrap narrow">
    <h2>რას არ ვიყენებთ</h2>
    <ul>
      <li>პარაბენები</li>
      <li>მინერალური ზეთი და პარაფინი</li>
      <li>SLS / SLES სულფატები</li>
      <li>ხელოვნური საღებავები</li>
      <li>ფორმალდეჰიდის გამომყოფი კონსერვანტები</li>
    </ul>
    <p class="muted" style="font-size:.93rem">კონსერვანტს კი ვიყენებთ — ეკო-სერტიფიცირებულს და მინიმალურ საჭირო კონცენტრაციაში. წყლის შემცველი კრემი კონსერვანტის გარეშე რამდენიმე კვირაში ბაქტერიებისა და ობის გარემო ხდება, რაც კანისთვის გაცილებით მეტ რისკს ქმნის.</p>
  </div>
</section>`;
  return layout({
    title: `ინგრედიენტები — ${site.brand}`,
    description: 'კოენზიმი Q10, შაფრანი, შავი მარგალიტი, ბროწეული, ასკილი, ნიაცინამიდი, პეპტიდები, სქვალანი — რას აკეთებს თითოეული კომპონენტი კანისთვის.',
    body, active: 'ingredients.html',
  });
}

/* ───────────────────── ჩვენ შესახებ ───────────────────── */
export function about() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow">ჩვენი ისტორია</span>
      <h1>ყველაფერი დაიწყო ერთი კითხვით: <em>რა წერია ეტიკეტზე?</em></h1>
      <p class="lead">${esc(site.brand)} ${esc(site.founder)}-ის ლაბორატორიაა. აქ ყოველი ფორმულა იწერება ხელით, მოწმდება მცირე პარტიაზე და მხოლოდ შემდეგ ხვდება მომხმარებელთან.</p>
      <div class="hero-actions">
        <a class="btn btn--primary" href="products.html">პროდუქციის ნახვა</a>
        <a class="btn btn--ghost" href="contact.html">დაგვიკავშირდი</a>
      </div>
    </div>
    <div class="hero-media">
      <picture><source srcset="assets/img/products/set-margaliti.webp" type="image/webp">
      <img src="assets/img/products/set-margaliti.jpg" alt="ხელნაკეთი კრემები" width="1000" height="1000"></picture>
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="wrap narrow">
    <h2>როგორ ვმუშაობთ</h2>
    <p>ჩვენი მიდგომა მარტივია: კარგი კრემი იწყება კარგი შემადგენლობით და მთავრდება გულწრფელი კომუნიკაციით. ამიტომ თითოეული პროდუქტის გვერდზე წერია სრული შემადგენლობა, გამოყენების წესი და ის, რასაც პროდუქტი ნამდვილად აკეთებს — და არა ის, რაც უბრალოდ კარგად ჟღერს.</p>
    <h3>მცირე პარტიები</h3>
    <p>დიდი წარმოება ნიშნავს თვეობით საწყობში დგომას. ჩვენ ვამზადებთ მცირე პარტიებად — ეს ნიშნავს, რომ შენამდე მოდის ახალი პროდუქტი, რომელშიც აქტიური ინგრედიენტები ჯერ კიდევ სრულად მუშაობს.</p>
    <h3>ლიცენზირებული პირობები და ხარისხის კონტროლი</h3>
    <p>წარმოება ხდება ლიცენზირებულ პირობებში. თითოეულ პარტიას აქვს თავისი ნომერი და დამზადების თარიღი — თუ რაიმე კითხვა გაჩნდება, ყოველთვის შეგვიძლია კონკრეტული პარტიის ისტორიის ნახვა.</p>
    <h3>კონსულტაცია უფასოა</h3>
    <p>არ გვინდა, რომ იყიდო პროდუქტი, რომელიც არ მოგერგება. მოგვწერე კანის ტიპი, ასაკი და რა გაწუხებს — ჩვენ გირჩევთ (ან გეტყვით, რომ ჩვენს ასორტიმენტში სწორი პროდუქტი არ არის).</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${secHead('ღირებულებები', 'რაზე ვდგავართ')}
    <div class="grid grid-4">
      ${values.map(v => `<div class="value"><div class="ic">${icons[v.icon]}</div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section--tight" style="padding-bottom:4rem">
  <div class="wrap"><div class="cta">
    <h2>შემოგვიერთდი ფეისბუქ ჯგუფში</h2>
    <p>იქ ვდებთ ახალ ფორმულებს, აქციებს და მომხმარებლების რეალურ გამოცდილებას.</p>
    <a class="btn btn--light" href="${site.facebook}" target="_blank" rel="noopener">ჯგუფზე გადასვლა</a>
  </div></div>
</section>`;
  return layout({
    title: `ჩვენ შესახებ — ${site.brand}`,
    description: `${site.brand} — ${site.founder}-ის ხელნაკეთი ნატურალური კოსმეტიკის ლაბორატორია. მცირე პარტიები, ლიცენზირებული წარმოება, სრული შემადგენლობა.`,
    body, active: 'about.html', jsonld: [orgLd],
  });
}

/* ───────────────────────── ბლოგი ───────────────────────── */
export function blogIndex() {
  const body = `
<section class="section--tight" style="padding-top:2.6rem">
  <div class="wrap center">
    <span class="eyebrow">ბლოგი</span>
    <h1>კანის მოვლა — გასაგებად</h1>
    <p class="lead narrow" style="margin-inline:auto">სტატიები ინგრედიენტებზე, რიტუალებზე და იმაზე, რა მუშაობს სინამდვილეში.</p>
  </div>
</section>
<section class="section" style="padding-top:1.5rem">
  <div class="wrap grid grid-3">${posts.map(p => postCard(p)).join('')}</div>
</section>`;
  return layout({ title: `ბლოგი — ${site.brand}`, description: 'სტატიები კანის მოვლაზე: კოენზიმი Q10, შრატი თუ კრემი, შემადგენლობის კითხვა, ზამთრის მოვლა.', body, active: 'blog.html' });
}

export function post(p) {
  const html = p.body.map(([t, v]) =>
    t === 'h2' ? `<h2>${esc(v)}</h2>`
    : t === 'ul' ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`
    : `<p>${esc(v)}</p>`).join('\n');
  const body = `
<div class="wrap crumbs"><a href="../index.html">მთავარი</a> › <a href="../blog.html">ბლოგი</a> › ${esc(p.title)}</div>
<article class="wrap narrow post-head">
  <div class="post-date">${esc(p.date)}</div>
  <h1>${esc(p.title)}</h1>
  <p class="lead">${esc(p.excerpt)}</p>
  <picture><source srcset="../assets/img/products/${p.img}.webp" type="image/webp">
  <img class="post-hero" src="../assets/img/products/${p.img}.jpg" alt="${esc(p.title)}" width="1000" height="1000"></picture>
  <div class="post-body">${html}</div>
  <hr>
  <p><a class="btn btn--ghost" href="../blog.html">← ყველა სტატია</a></p>
</article>
<section class="section bg-white">
  <div class="wrap">
    ${secHead('', 'პროდუქცია ამ თემაზე')}
    <div class="grid grid-4">${featured.slice(0, 4).map(x => productCard(x, 1)).join('')}</div>
  </div>
</section>`;
  return layout({
    title: `${p.title} — ${site.brand}`, description: p.excerpt, body,
    active: `blog/${p.slug}.html`, depth: 1,
    ogImage: `${site.url}/assets/img/products/${p.img}.jpg`,
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'Article', headline: p.title,
      description: p.excerpt, datePublished: p.date, inLanguage: 'ka',
      image: [`${site.url}/assets/img/products/${p.img}.jpg`],
      author: { '@type': 'Person', name: site.founder },
      publisher: { '@type': 'Organization', name: site.brand },
    }],
  });
}

/* ───────────────────────── FAQ ───────────────────────── */
export function faqPage() {
  const body = `
<section class="section--tight" style="padding-top:2.6rem">
  <div class="wrap center">
    <span class="eyebrow">დახმარება</span>
    <h1>ხშირად დასმული კითხვები</h1>
  </div>
</section>
<section class="section" style="padding-top:1rem">
  <div class="wrap narrow">
    ${faq.map(f => `<details class="acc"><summary>${esc(f.q)}</summary><div class="acc-body">${esc(f.a)}</div></details>`).join('')}
    <div class="cta" style="margin-top:2.6rem">
      <h2>პასუხი ვერ იპოვე?</h2>
      <p>დაგვიკავშირდი — გიპასუხებთ იმავე დღეს.</p>
      <a class="btn btn--light" href="contact.html">კითხვის დასმა</a>
    </div>
  </div>
</section>`;
  return layout({
    title: `კითხვები — ${site.brand}`, description: 'პასუხები ხშირ კითხვებზე: შემადგენლობა, ვარგისიანობა, ალერგია, შეკვეთა, მიწოდება და დაბრუნება.',
    body, active: 'faq.html',
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }],
  });
}

/* ───────────────────────── კონტაქტი ───────────────────────── */
export function contact() {
  const card = (icon, title, sub, href) =>
    `<a class="contact-card" href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>
      <span class="ic">${icons[icon]}</span><span><b>${esc(title)}</b><span>${esc(sub)}</span></span></a>`;
  const body = `
<section class="section--tight" style="padding-top:2.6rem">
  <div class="wrap center">
    <span class="eyebrow">კონტაქტი</span>
    <h1>დაგვიკავშირდი</h1>
    <p class="lead narrow" style="margin-inline:auto">შეკვეთა, კონსულტაცია კანის ტიპზე ან კითხვა შემადგენლობაზე — გიპასუხებთ სამუშაო საათებში.</p>
  </div>
</section>
<section class="section" style="padding-top:1.5rem">
  <div class="wrap grid grid-2" style="align-items:start">
    <div class="grid" style="gap:1rem">
      ${card('phone', site.phone, 'დარეკე ან მოგვწერე SMS', `tel:${site.phoneHref}`)}
      ${site.messenger ? card('chat', 'Messenger', 'ყველაზე სწრაფი პასუხი', site.messenger) : ''}
      ${site.facebook ? card('fb', site.facebookLabel, 'სიახლეები, აქციები, შეფასებები', site.facebook) : ''}
      ${card('mail', site.email, 'ელფოსტა', `mailto:${site.email}`)}
      ${card('pin', site.city, 'მიწოდება მთელ საქართველოში', '#')}
      ${card('clock', site.workingHours, 'სამუშაო საათები', '#')}
    </div>
    <div class="panel">
      <h3 class="mt-0">მოგვწერე</h3>
      <p class="muted" style="font-size:.92rem">შეავსე ფორმა და დააჭირე „შეტყობინების მომზადებას“ — ტექსტი ავტომატურად ჩამოყალიბდება და გაიგზავნება Messenger-ში ან WhatsApp-ში.</p>
      <form id="order-form" onsubmit="return false">
        <div class="field"><label for="f-name">სახელი</label><input id="f-name" name="name" autocomplete="name"></div>
        <div class="field"><label for="f-phone">ტელეფონი</label><input id="f-phone" name="phone" inputmode="tel" autocomplete="tel"></div>
        <div class="field"><label for="f-city">ქალაქი</label><input id="f-city" name="city"></div>
        <div class="field"><label for="f-note">შეტყობინება</label><textarea id="f-note" name="note" placeholder="კანის ტიპი, ასაკი, რა გაწუხებს ან რომელი პროდუქტი გაინტერესებს"></textarea></div>
        <div class="stack">
          ${site.messenger ? `<a class="btn btn--primary btn--block" id="send-messenger" href="#">Messenger-ით გაგზავნა</a>` : ''}
          ${site.whatsapp ? `<a class="btn btn--gold btn--block" id="send-whatsapp" href="#">WhatsApp-ით გაგზავნა</a>` : ''}
          <button class="btn btn--ghost btn--block" id="copy-order" type="button">ტექსტის კოპირება</button>
        </div>
      </form>
    </div>
  </div>
</section>
<script>document.addEventListener('DOMContentLoaded',function(){
  var f=document.getElementById('order-form');
  function txt(){var g=function(n){var e=f.querySelector('[name="'+n+'"]');return e?e.value.trim():''};
    return ['შეტყობინება — ${site.brand}','სახელი: '+g('name'),'ტელეფონი: '+g('phone'),'ქალაქი: '+g('city'),'',g('note')].join('\\n');}
  var m=document.getElementById('send-messenger'); if(m)m.addEventListener('click',function(e){e.preventDefault();
    navigator.clipboard&&navigator.clipboard.writeText(txt()); window.open('${site.messenger}','_blank','noopener');});
  var w=document.getElementById('send-whatsapp'); if(w)w.addEventListener('click',function(e){e.preventDefault();
    window.open('https://wa.me/${site.whatsapp}?text='+encodeURIComponent(txt()),'_blank','noopener');});
  var c=document.getElementById('copy-order'); if(c)c.addEventListener('click',function(){
    navigator.clipboard&&navigator.clipboard.writeText(txt());});
});</script>`;
  return layout({ title: `კონტაქტი — ${site.brand}`, description: `დაგვიკავშირდი: ${site.phone}, ${site.email}. კონსულტაცია კანის ტიპზე და შეკვეთა Messenger-ით ან WhatsApp-ით.`, body, active: 'contact.html', jsonld: [orgLd] });
}

/* ───────────────────────── კალათა ───────────────────────── */
export function cart() {
  const body = `
<section class="section--tight" style="padding-top:2.6rem">
  <div class="wrap"><span class="eyebrow">შეკვეთა</span><h1>კალათა</h1></div>
</section>
<section class="section" style="padding-top:1rem">
  <div class="wrap cart-layout">
    <div>
      <div id="cart-root"></div>
      <div class="panel" style="margin-top:1.6rem">
        <h3 class="mt-0">მიმღების მონაცემები</h3>
        <form id="order-form" onsubmit="return false">
          <div class="grid grid-2" style="gap:0 1rem">
            <div class="field"><label for="c-name">სახელი და გვარი</label><input id="c-name" name="name" autocomplete="name"></div>
            <div class="field"><label for="c-phone">ტელეფონი</label><input id="c-phone" name="phone" inputmode="tel" autocomplete="tel"></div>
            <div class="field"><label for="c-city">ქალაქი</label><input id="c-city" name="city"></div>
            <div class="field"><label for="c-address">მისამართი</label><input id="c-address" name="address"></div>
          </div>
          <div class="field"><label for="c-note">კომენტარი</label><textarea id="c-note" name="note" placeholder="სასურველი მიწოდების დრო, დამატებითი კითხვა"></textarea></div>
        </form>
        <p class="hint">მონაცემები არსად იგზავნება ავტომატურად — ისინი მხოლოდ შეკვეთის ტექსტს ქმნის, რომელსაც შენ თავად აგზავნი Messenger-ში ან WhatsApp-ში.</p>
      </div>
    </div>
    <div id="cart-side"></div>
  </div>
</section>
<section class="section--tight bg-white" style="padding-bottom:3.4rem">
  <div class="wrap grid grid-3">
    <div class="value"><div class="ic">${icons.check}</div><h3>მიწოდება თბილისში</h3><p>${esc(site.delivery.tbilisi)}</p></div>
    <div class="value"><div class="ic">${icons.check}</div><h3>რეგიონები</h3><p>${esc(site.delivery.regions)}</p></div>
    <div class="value"><div class="ic">${icons.check}</div><h3>უფასო მიწოდება</h3><p>${esc(site.delivery.free)}</p></div>
  </div>
</section>
`;
  return layout({ title: `კალათა — ${site.brand}`, description: 'შენი შეკვეთა — დაამატე პროდუქცია და გამოგვიგზავნე Messenger-ით ან WhatsApp-ით.', body, active: 'cart.html' });
}

/* ───────────────────── წესები და მიწოდება ───────────────────── */
export function terms() {
  const body = `
<section class="section--tight" style="padding-top:2.6rem">
  <div class="wrap center"><span class="eyebrow">ინფორმაცია</span><h1>წესები, მიწოდება და დაბრუნება</h1></div>
</section>
<section class="section" style="padding-top:1rem">
  <div class="wrap narrow">
    <h2>მიწოდება</h2>
    <ul>
      <li>${esc(site.delivery.tbilisi)}</li>
      <li>${esc(site.delivery.regions)}</li>
      <li>${esc(site.delivery.free)}</li>
    </ul>
    <p>შეკვეთა მუშავდება სამუშაო დღეებში. შაბათ-კვირას მიღებული შეკვეთა იგზავნება ორშაბათს.</p>

    <h2>გადახდა</h2>
    <p>გადახდა შესაძლებელია საბანკო გადარიცხვით ან ნაღდი ანგარიშსწორებით კურიერთან ადგილზე. გადარიცხვის რეკვიზიტებს მიიღებთ შეკვეთის დადასტურების შემდეგ.</p>

    <h2>დაბრუნება და გაცვლა</h2>
    <p>ჰიგიენური მიზეზების გამო გახსნილი კოსმეტიკური პროდუქცია არ ექვემდებარება დაბრუნებას. თუ პროდუქტი მიიღეთ დაზიანებული, არასწორი ან ვადაგასული, გთხოვთ დაგვიკავშირდეთ მიღებიდან 48 საათის განმავლობაში — შევცვლით პროდუქტს ან სრულად დაგიბრუნებთ თანხას.</p>

    <h2>შენახვის პირობები</h2>
    <p>შეინახეთ ოთახის ტემპერატურაზე (5–25 °C), პირდაპირი მზის სხივებისგან დაცულ ადგილას. აიღეთ სუფთა სპატულით ან დაბანილი ხელით. დახურული პროდუქტი ინახება 12 თვე, გახსნის შემდეგ — 6 თვე.</p>

    <h2>უსაფრთხოება</h2>
    <p>პროდუქცია განკუთვნილია მხოლოდ გარეგანი გამოყენებისთვის. მოერიდეთ თვალში მოხვედრას. პირველი გამოყენებისას რეკომენდებულია ტესტი მაჯაზე ან ყურის უკან, 24 საათის განმავლობაში. გაღიზიანების შემთხვევაში შეწყვიტეთ გამოყენება. ორსულობის, ძუძუთი კვების ან კანის დაავადების დროს გაიარეთ კონსულტაცია ექიმთან. კოსმეტიკური საშუალება არ არის მედიკამენტი და არ არის განკუთვნილი დაავადების სამკურნალოდ.</p>

    <h2>პერსონალური მონაცემები</h2>
    <p>ვიყენებთ მხოლოდ იმ მონაცემებს, რომლებსაც თავად გვიზიარებთ შეკვეთისას (სახელი, ტელეფონი, მისამართი) — მხოლოდ შეკვეთის დასამუშავებლად და მისაწოდებლად. მესამე პირებს არ გადავცემთ. საიტზე შევსებული ფორმა ავტომატურად არსად არ იგზავნება — ის მხოლოდ ტექსტს ქმნის, რომელსაც თქვენ თავად აგზავნით.</p>

    <h2>კონტაქტი</h2>
    <p>${esc(site.legal)} · ${esc(site.phone)} · ${esc(site.email)}</p>
  </div>
</section>`;
  return layout({ title: `წესები და მიწოდება — ${site.brand}`, description: 'მიწოდების პირობები, გადახდა, დაბრუნება, შენახვა და უსაფრთხოება.', body, active: 'terms.html' });
}

export function notFound() {
  const body = `<section class="section center" style="padding:6rem 0">
  <div class="wrap narrow">
    <span class="divider-leaf">${icons.sprig}</span>
    <h1>გვერდი ვერ მოიძებნა</h1>
    <p class="lead">შესაძლოა ბმული შეიცვალა. დაბრუნდი მთავარზე ან დაათვალიერე კატალოგი.</p>
    <p><a class="btn btn--primary" href="index.html">მთავარი</a> <a class="btn btn--ghost" href="products.html">პროდუქცია</a></p>
  </div></section>`;
  return layout({ title: `გვერდი ვერ მოიძებნა — ${site.brand}`, description: '404', body, active: '404.html' });
}
