"""Builds the price block on the home page and the sub-pages from data/prices-2026.xlsx.

Run from the repository root:  python3 tools/build_pages.py
Prices are read from the workbook, never typed here, so a new workbook + one run updates every page.
"""
import html, json, re, urllib.parse
from pathlib import Path
import openpyxl, hashlib

ROOT = Path(__file__).resolve().parent.parent
V = hashlib.sha1((ROOT / 'assets/site.css').read_bytes() + (ROOT / 'assets/site.js').read_bytes()).hexdigest()[:8]
def stamp(html):
    """Version the shared CSS/JS so browsers never pair new HTML with an old cached stylesheet."""
    return re.sub(r'(assets/site\.(?:css|js))(?:\?v=\w+)?', rf'\1?v={V}', html)
WA = 'https://wa.me/995500500256?text='
def wa(text): return WA + urllib.parse.quote(text)
def esc(t): return html.escape(str(t), quote=True)
def money(v): return f'{float(v):.2f}'

# ---------------------------------------------------------------- prices
ws = openpyxl.load_workbook(ROOT / 'data/prices-2026.xlsx', data_only=True)['PriceList']
EN_FIX = {'Waist Coat': 'Waistcoat', 'bathrob': 'Bathrobe', 'towels': 'Towels', 'pajams': 'Pajamas', 'blanket': 'Blanket',
          'plaid': 'Plaid', 'runner': 'Table runner', 'Short': 'Shorts', 'Overall': 'Trouser suit', 'Brassiere': 'Bra',
          'Socks (pair )': 'Socks (pair)'}
def split(name):
    ka, _, en = str(name).partition('/')
    ka = ' '.join(ka.split()).replace('( ', '(').replace(' )', ')')
    en = EN_FIX.get(' '.join(en.split()), ' '.join(en.split()))
    return ka, en[:1].upper() + en[1:]
LINEN, GUEST = [], []
for r in range(8, ws.max_row + 1):
    if ws[f'L{r}'].value:
        ka, en = split(ws[f'L{r}'].value); LINEN.append(dict(ka=ka, en=en, price=ws[f'O{r}'].value))
    if ws[f'D{r}'].value:
        ka, en = split(ws[f'D{r}'].value); GUEST.append(dict(ka=ka, en=en, wash=ws[f'G{r}'].value, iron=ws[f'H{r}'].value))
BY_EN = {i['en']: i for i in LINEN}

# ---------------------------------------------------------------- line icons (drawn in on reveal)
ICONS = {
    'Linens': '<path d="M3 8.5h18v3.5H3zM3 14.5h18v3.5H3z"/><path d="M6 8.5V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1.5M7 12v2.5M17 12v2.5"/>',
    'Bathrobe': '<path d="M9 3l3 3 3-3 5 3-2 4.5-2-1V21H8V9.5l-2 1L4 6z"/><path d="M12 6v15M8 14h8"/>',
    'Towels': '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 9.5h16M4 14.5h16"/>',
    'Pillow': '<path d="M4 8c0-2 2-3 4-2 2.5 1 5.5 1 8 0 2-1 4 0 4 2v8c0 2-2 3-4 2-2.5-1-5.5-1-8 0-2 1-4 0-4-2z"/><path d="M8 11c2 1 6 1 8 0"/>',
    'Mattress pad': '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7.5 8v8M12 8v8M16.5 8v8M5 16v2.5M19 16v2.5"/>',
    'Curtains (thick)': '<path d="M3 4h18"/><path d="M5 4c0 6 1 12 4 16H5zM19 4c0 6-1 12-4 16h4z"/>',
    'Curtains (thin)': '<path d="M3 4h18"/><path d="M6 4c-1 5 1 10 0 16M10 4c-1 5 1 10 0 16M14 4c-1 5 1 10 0 16M18 4c-1 5 1 10 0 16"/>',
    'Tablecloth': '<path d="M3 9h18l-2.5 6h-13z"/><path d="M6.5 15v5M17.5 15v5M8 6h8"/>',
    'Blanket': '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 11c3-2 6 2 9 0s6 2 9 0"/>',
    'Plaid': '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9.5 4v16M14.5 4v16M4 9.5h16M4 14.5h16"/>',
    'Table runner': '<rect x="2" y="9" width="20" height="6" rx="1"/><path d="M5 15v3M8 15v3M16 15v3M19 15v3"/>',
    'napkin': '<path d="M5 5h14v14H5z"/><path d="M5 5l14 14M12 5v4"/>',
    'dumbbell': '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
    'school': '<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5M21 9v6"/>',
    'office': '<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>',
    'public': '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M3 18h18"/>',
    'person': '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
    'uniform': '<path d="M8 3l4 2 4-2 5 4-3 3-2-1v12H8V9l-2 1-3-3z"/><path d="M12 5v6"/>',
    'van': '<path d="M2 7h12v9H2zM14 10h4l3 3v3h-7z"/><path d="M6 19a1.6 1.6 0 1 0 0-.01M17 19a1.6 1.6 0 1 0 0-.01"/>',
    'calendar': '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
    'pin': '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><path d="M12 7.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
    'loop': '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    'box': '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
    'drop': '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
    'check': '<path d="M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
    'free': '<path d="M4 12h16M12 4v16"/><circle cx="12" cy="12" r="9"/>',
}
def icon(key, cls='ic'):
    body = re.sub(r'<(path|rect|circle)', r'<\1 pathLength="100"', ICONS[key])
    return f'<svg class="{cls}" viewBox="0 0 24 24" aria-hidden="true">{body}</svg>'

# ---------------------------------------------------------------- shared page chrome (taken from the home page)
INDEX = (ROOT / 'index.html').read_text(encoding='utf8')
def grab(pattern): return re.search(pattern, INDEX, re.S).group(0)
SPRITE = grab(r'<svg class="sprite".*?</svg>\n')
HEADER = grab(r'<header class="site-header">.*?</header>')
FOOTER = grab(r'<footer>.*?</footer>')
CALLBAR = grab(r'<nav class="callbar".*?</nav>')
HEAD_LINKS = grab(r'<link rel="icon".*?rel="stylesheet">')

def localise(block, pre='../'):
    """Point home-page links at the home page from a sub-page."""
    block = re.sub(r'(<a\b[^>]*?\shref=")#', rf'\g<1>{pre}#', block)
    block = re.sub(r'href="(prices|logistics|hotels|restaurants|organizations)/"', rf'href="{pre}\1/"', block)
    block = block.replace('src="assets/', f'src="{pre}assets/')
    return block.replace('href="assets/', f'href="{pre}assets/').replace('href="favicon', f'href="{pre}favicon')

def page(slug, title, desc, body, current, schema=None):
    url = f'https://rezogvelesiani.github.io/crystal-clean/{slug}/'
    header = localise(HEADER).replace(f'href="../{current}/"', f'href="../{current}/" aria-current="page"')
    ld = f'<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>\n' if schema else ''
    return f'''<!DOCTYPE html>
<html lang="ka">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#2a8a84">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ka_GE">
<meta property="og:site_name" content="Crystal Clean Tbilisi">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="https://rezogvelesiani.github.io/crystal-clean/assets/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
{localise(HEAD_LINKS)}
<script>document.documentElement.className+=" js"</script>
{ld}<link rel="stylesheet" href="../assets/site.css?v={V}">
</head>
<body id="top" class="sub">
{localise(SPRITE)}<a class="skip" href="#main">გადასვლა შინაარსზე</a>

{header}

<main id="main" tabindex="-1">
{body}
</main>

{localise(FOOTER)}

{CALLBAR}
<script src="../assets/site.js?v={V}" defer></script>
</body>
</html>
'''

HEAD_RE = re.compile(r'<div class="head reveal">\s*<p class="eyebrow">(.*?)</p>\s*<h2 id="([^"]+)">(.*?)</h2>\s*<p>(.*?)</p>\s*</div>', re.S)
def split_heads(html):
    def sub(m):
        if 'faq' in m.group(2): return m.group(0)
        return (f'<div class="head head-split reveal"><div><p class="eyebrow">{m.group(1)}</p>'
                f'<h2 id="{m.group(2)}">{m.group(3)}</h2></div><p>{m.group(4)}</p></div>')
    return HEAD_RE.sub(sub, html)

def crumbs(name):
    return f'<nav class="crumbs" aria-label="ნავიგაციის ზოლი"><a href="../">მთავარი</a><span aria-hidden="true">›</span><span aria-current="page">{name}</span></nav>'

def photo(name, alt, eager=False):
    load = 'fetchpriority="high" decoding="async"' if eager else 'loading="lazy" decoding="async"'
    return (f'<img src="../assets/photos/{name}.webp" srcset="../assets/photos/{name}-sm.webp 560w, ../assets/photos/{name}.webp 1040w" '
            f'sizes="(max-width:600px) 92vw, 520px" width="1040" height="780" {load} alt="{esc(alt)}">')

def page_hero(name, eyebrow, h1, lead, buttons, chips, art):
    chip_li = ''.join(f'<li>{c}</li>' for c in chips)
    return f'''<section class="hero sub-hero" aria-labelledby="page-title">
  <div class="wrap sub-grid">
    <div class="sub-copy">
      {crumbs(name)}
      <p class="eyebrow">{eyebrow}</p>
      <h1 id="page-title">{h1}</h1>
      <p class="lead">{lead}</p>
      <div class="cta">{buttons}</div>
      <ul class="chips" aria-label="მთავარი">{chip_li}</ul>
    </div>
    <div class="sub-art">{art}</div>
  </div>
</section>'''

def btn_wa(text, label='მოგვწერეთ WhatsApp-ზე', cls='btn btn-gold'):
    return f'<a class="{cls}" href="{wa(text)}" target="_blank" rel="noopener noreferrer">{label} <span aria-hidden="true">→</span></a>'
BTN_CALL = '<a class="btn btn-line" href="tel:+995500500256">დარეკვა: 500 500 256</a>'

def facts(items):
    return '<ul class="facts">' + ''.join(
        f'<li class="reveal">{icon(k)}<b>{t}</b><span>{d}</span></li>' for k, t, d in items) + '</ul>'

def steps(items):
    return f'<ol class="steps steps-sub reveal" style="--n:{len(items)}">' + ''.join(f'<li><h3>{t}</h3><p>{d}</p></li>' for t, d in items) + '</ol>'

def faq(items):
    rows = ''.join(f'<details{" open" if i == 0 else ""}><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(items))
    schema = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': re.sub('<[^>]+>', '', q), 'acceptedAnswer': {'@type': 'Answer', 'text': re.sub('<[^>]+>', '', a)}}
        for q, a in items]}
    return f'<div class="faq faq-sub reveal">{rows}</div>', schema

def cta_band(title, text, wa_text):
    return f'''<section class="cta-band" aria-labelledby="cta-title">
  <div class="wrap cta-band-in reveal">
    <div><h2 id="cta-title">{title}</h2><p>{text}</p></div>
    <div class="cta">{btn_wa(wa_text)}{BTN_CALL}</div>
  </div>
</section>'''

def price_tile(item, unit='/ კგ', big=False):
    cls = 'ptile big' if big else 'ptile'
    return (f'<li class="{cls} reveal"><span class="pt-ic">{icon(item["en"])}</span>'
            f'<span class="pt-name"><b>{esc(item["ka"])}</b><small>{esc(item["en"])}</small></span>'
            f'<span class="pt-price"><b>{money(item["price"])} ₾</b><small>{unit}</small></span></li>')

TOP3 = ['Linens', 'Towels', 'Bathrobe']
CALC_ITEMS = ['Linens', 'Towels', 'Bathrobe', 'Pillow', 'Blanket', 'Tablecloth']

def calc_block(idp):
    """Price calculator: kg steppers per item, animated total, monthly estimate, send to WhatsApp."""
    rows = ''.join(
        f'<li class="calc-row" data-name="{esc(BY_EN[k]["ka"])}" data-price="{money(BY_EN[k]["price"])}">'
        f'<span class="pt-ic">{icon(k)}</span>'
        f'<span class="calc-name"><b>{esc(BY_EN[k]["ka"])}</b><small>{money(BY_EN[k]["price"])} ₾ / კგ</small></span>'
        f'<span class="stepper"><button type="button" data-step="-5" aria-label="{esc(BY_EN[k]["ka"])}: 5 კგ-ით ნაკლები">−</button>'
        f'<input id="{idp}-{i}" type="number" inputmode="decimal" min="0" step="1" value="{20 if i == 0 else (10 if i == 1 else 0)}" aria-label="{esc(BY_EN[k]["ka"])} — კგ">'
        f'<button type="button" data-step="5" aria-label="{esc(BY_EN[k]["ka"])}: 5 კგ-ით მეტი">+</button></span></li>'
        for i, k in enumerate(CALC_ITEMS))
    return f'''<div class="calc reveal" data-calc>
      <div class="calc-main">
        <div class="calc-top"><h3>გამოთვალეთ ღირებულება</h3><p>მიუთითეთ სავარაუდო წონა (კგ) ერთ მიტანაზე.</p></div>
        <ul class="calc-rows">{rows}</ul>
      </div>
      <aside class="calc-sum" aria-live="polite">
        <p class="pc-label">ერთი მიტანის ღირებულება</p>
        <p class="calc-total"><b>0.00</b> <span>₾</span></p>
        <label class="calc-flabel" for="{idp}-freq">სიხშირე</label>
        <select class="calc-freq" id="{idp}-freq"><option value="1">ერთჯერადად</option><option value="4.3">კვირაში ერთხელ</option><option value="13">კვირაში 3-ჯერ</option><option value="30" selected>ყოველდღიურად</option></select>
        <p class="calc-month"></p>
        <a class="btn btn-gold calc-send" href="{wa('გამარჯობა!')}" target="_blank" rel="noopener noreferrer">გაგზავნეთ გათვლა WhatsApp-ზე</a>
        <p class="calc-note">სავარაუდო გათვლა ფასების სიის მიხედვით. უფასო წაღება-მიტანა შედის.</p>
      </aside>
    </div>'''


# ---------------------------------------------------------------- 1. home page price block
home_tiles = ''.join(price_tile(BY_EN[k], big=True) for k in TOP3)
HOME_PRICES = f'''<!-- PRICES:START -->
<section id="prices" aria-labelledby="prices-title">
  <div class="wrap">
    <div class="head reveal">
      <p class="eyebrow">ფასები</p>
      <h2 id="prices-title">გამჭვირვალე ფასები</h2>
      <p>რეცხვა და დაუთოება — ფასი 1 კგ-ზე. წაღება და მიტანა თბილისში — უფასოდ.</p>
    </div>
    <ul class="ptiles ptiles-home">{home_tiles}</ul>
    {calc_block('hc')}
    <div class="prices-actions reveal">
      <a class="btn btn-teal" href="prices/">ყველა ფასი <span aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href="assets/docs/Crystal-Clean-Price-List-2026.pdf" download>ფასების სია (PDF)</a>
    </div>
  </div>
</section>
<!-- PRICES:END -->'''
home = re.sub(r'<!-- PRICES:START -->.*?<!-- PRICES:END -->', lambda m: HOME_PRICES, INDEX, flags=re.S)
# FAQ schema on the home page, built from its own questions
qa = re.findall(r'<details(?: open)?><summary>(.*?)</summary><p>(.*?)</p></details>', home, re.S)
home_faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
    {'@type': 'Question', 'name': re.sub('<[^>]+>', '', q), 'acceptedAnswer': {'@type': 'Answer', 'text': re.sub('<[^>]+>', '', a)}} for q, a in qa]}
faq_tag = '<script type="application/ld+json" id="faq-ld">' + json.dumps(home_faq, ensure_ascii=False) + '</script>'
home = re.sub(r'<script type="application/ld\+json" id="faq-ld">.*?</script>\n?', '', home, flags=re.S)
home = home.replace('<link rel="stylesheet" href="assets/site.css">', faq_tag + '\n<link rel="stylesheet" href="assets/site.css">', 1)
(ROOT / 'index.html').write_text(stamp(split_heads(home)), encoding='utf8')

# ---------------------------------------------------------------- 2. /prices/
rest = [i for i in LINEN if i['en'] not in TOP3]
guest_row_list = [
    f'<tr><td><b>{esc(g["ka"])}</b><small>{esc(g["en"])}</small></td>'
    f'<td class="num" data-label="რეცხვა">{money(g["wash"])} ₾</td>'
    f'<td class="num" data-label="დაუთოება">{money(g["iron"]) + " ₾" if g["iron"] not in (None, "") else "—"}</td></tr>'
    for g in GUEST]
_mid = (len(guest_row_list) + 1) // 2
guest_halves = [''.join(guest_row_list[:_mid]), ''.join(guest_row_list[_mid:])]
prices_body = page_hero(
    'ფასები', 'ფასები 2026', 'სამრეცხაოს ფასები', 'რეცხვა და დაუთოება — ფასი 1 კგ-ზე ბიზნესისთვის და ცალზე სტუმრის ტანსაცმლისთვის. წაღება და მიტანა თბილისში — უფასოდ.',
    '<a class="btn btn-gold" href="../assets/docs/Crystal-Clean-Price-List-2026.pdf" download>ფასების სია (PDF)</a>'
    + btn_wa('გამარჯობა! ფასებთან დაკავშირებით მაქვს კითხვა.', 'კითხვა WhatsApp-ზე', 'btn btn-line'),
    ['უფასო მიტანა', 'ECOLAB', 'ფასი 1 კგ-ზე'],
    f'''<div class="price-card reveal">
      <p class="pc-label">საწოლის თეთრეული · პირსახოცები · ხალათები</p>
      <p class="pc-price"><b>{money(BY_EN['Linens']['price'])} ₾</b><span>/ კგ</span></p>
      <p class="pc-sub">რეცხვა და დაუთოება ერთ ფასში</p>
      <ul class="pc-list"><li>{icon('van')}უფასო წაღება-მიტანა</li><li>{icon('drop')}ECOLAB-ის საშუალებები</li><li>{icon('box')}მარკირებული შეფუთვა</li></ul>
    </div>''') + f'''
<section class="soft" aria-labelledby="biz-title">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">ბიზნესისთვის · ფასი 1 კგ-ზე</p><h2 id="biz-title">თეთრეული და ტექსტილი</h2>
      <p>სასტუმრო, რესტორანი, ფიტნეს ცენტრი, სპორტული სკოლა — რეცხვა და დაუთოება ერთ ფასში.</p></div>
    <ul class="ptiles ptiles-top">{''.join(price_tile(BY_EN[k], big=True) for k in TOP3)}</ul>
    <ul class="ptiles ptiles-list">{''.join(price_tile(i) for i in rest)}</ul>
    {calc_block('pc')}
    {facts([('drop', 'ECOLAB-ის საშუალებები', 'ქსოვილის ტიპის მიხედვით'), ('van', 'უფასო წაღება-მიტანა', 'თბილისის მასშტაბით'), ('box', 'მარკირებული შეფუთვა', 'ტიპი და რაოდენობა')])}
  </div>
</section>
<section id="guest" aria-labelledby="guest-title">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">სტუმრებისა და კერძო პირებისთვის · ფასი ცალზე</p><h2 id="guest-title">ტანსაცმელი და ფორმები</h2>
      <p>სასტუმროს სტუმრების, კერძო პირებისა და ორგანიზაციების ტანსაცმლის რეცხვა და დაუთოება — ფასი ცალზე.</p></div>
    <div class="ptable-grid">{''.join(f'<div class="ptable-wrap reveal"><table class="ptable"><thead><tr><th scope="col">დასახელება</th><th scope="col" class="num">რეცხვა</th><th scope="col" class="num">დაუთოება</th></tr></thead><tbody>{half}</tbody></table></div>' for half in guest_halves)}</div>
    <p class="fine-note reveal">ფასები მითითებულია ლარში. რეგულარული და დიდი მოცულობისას — ინდივიდუალური პირობები.</p>
  </div>
</section>
{cta_band('გჭირდებათ ფასი თქვენი მოცულობისთვის?', 'მოგვწერეთ ოთახების ან მაგიდების რაოდენობა — მოგიმზადებთ შეთავაზებას.', 'გამარჯობა! მაინტერესებს ფასი ჩემი მოცულობისთვის.')}'''
offers = [{'@type': 'Offer', 'name': i['ka'], 'price': money(i['price']), 'priceCurrency': 'GEL',
           'unitText': 'კგ'} for i in LINEN]
prices_schema = {'@context': 'https://schema.org', '@type': 'OfferCatalog', 'name': 'Crystal Clean — ფასები 2026', 'itemListElement': offers}

# ---------------------------------------------------------------- 3. /hotels/
H_TEXT = 'გამარჯობა! მაინტერესებს სასტუმროს თეთრეულის რეცხვა.'
hotel_items = [BY_EN[k] for k in ['Linens', 'Towels', 'Bathrobe', 'Pillow', 'Blanket', 'Curtains (thick)']]
hotel_faq, hotel_faq_ld = faq([
    ('რა სიხშირით აგროვებთ თეთრეულს?', 'ყოველდღიურად ან თქვენი მოთხოვნით — თბილისის მასშტაბით. მიწოდება უწყვეტია, წაღება და მიტანა უფასოა.'),
    ('რა ღირს?', 'საწოლის თეთრეულის, პირსახოცებისა და ხალათების რეცხვა და დაუთოება — 3.00 ₾ 1 კგ-ზე. სრული სია — <a href="../prices/">ფასების გვერდზე</a>.'),
    ('როგორ ხდება დათვლა?', 'შეფუთვაზე ვუთითებთ ტექსტილის ტიპსა და რაოდენობას, ჩაბარებისას კი ერთად ვითვლით.'),
    ('სტუმრების ტანსაცმელსაც რეცხავთ?', 'დიახ — ფასი ცალზე. იხილეთ <a href="../prices/#guest">სტუმრის ტანსაცმლის ფასები</a>.'),
])
hotels_body = page_hero(
    'სასტუმროები', 'სასტუმროებისთვის', 'სასტუმროს თეთრეულის რეცხვა <em>თბილისში</em>',
    'ყოველდღიური მიწოდება ან თქვენი მოთხოვნით — თბილისის მასშტაბით. რეცხვა ECOLAB-ის საშუალებებით, დაუთოება და მარკირებული შეფუთვა.',
    btn_wa(H_TEXT) + '<a class="btn btn-line" href="../prices/">ფასები</a>',
    ['ყოველდღიურად', 'უფასო მიტანა', '3.00 ₾ / კგ'],
    '<div class="frame">' + photo('ironer-hero', 'სამრეწველო უთო, რომელზეც სასტუმროს ზეწრები და საბნის პირები იუთოვება', True) + '</div>') + f'''
<section class="soft" aria-labelledby="h-items">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">რას ვრეცხავთ</p><h2 id="h-items">სასტუმროს მთელი ტექსტილი</h2><p>ფასი 1 კგ-ზე — რეცხვა და დაუთოება ერთად. ზეწრები, ბალიშის პირები და პირსახოცები ბრუნდება დაკეცილი და შეფუთული.</p></div>
    <div class="items-split">
      <figure class="items-photo reveal">{photo('hotel-linen', 'დაკეცილი თეთრი ზეწრები, ბალიშის პირი და პირსახოცები')}</figure>
      <ul class="ptiles ptiles-2">{''.join(price_tile(i) for i in hotel_items)}</ul>
    </div>
  </div>
</section>
<section aria-labelledby="h-how">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">როგორ ვმუშაობთ</p><h2 id="h-how">სასტუმროსთან თანამშრომლობა</h2><p>ოთხი ნაბიჯი — შეთანხმებიდან ჩაბარებამდე.</p></div>
    {steps([('გრაფიკი', 'ვთანხმდებით სიხშირეზე: ყოველდღიურად ან თქვენი მოთხოვნით.'), ('წაღება', 'თეთრეულს ვიღებთ თქვენი ობიექტიდან — უფასოდ.'),
            ('რეცხვა და დაუთოება', 'ECOLAB-ის საშუალებები, სამრეწველო უთო, დაკეცვა.'), ('ჩაბარება', 'მარკირებული შეფუთვა, ერთად ვითვლით.')])}
  </div>
</section>
<section class="soft" aria-labelledby="h-faq">
  <div class="wrap faq-layout">
    <div class="head reveal"><p class="eyebrow">კითხვები</p><h2 id="h-faq">ხშირი კითხვები</h2><p>ვერ იპოვეთ პასუხი? <a href="tel:+995500500256">დაგვირეკეთ</a>.</p></div>
    {hotel_faq}
  </div>
</section>
{cta_band('ვცადოთ თქვენს სასტუმროსთან?', 'მოგვწერეთ ნომრების რაოდენობა და სასურველი გრაფიკი.', H_TEXT)}'''

# ---------------------------------------------------------------- 4. /restaurants/
R_TEXT = 'გამარჯობა! მაინტერესებს რესტორნის სუფრებისა და ხელსახოცების რეცხვა.'
resto_tiles = (price_tile(BY_EN['Tablecloth']) + price_tile(BY_EN['Table runner'])
    + f'<li class="ptile reveal"><span class="pt-ic">{icon("napkin")}</span><span class="pt-name"><b>ხელსახოცები</b><small>Napkins</small></span><span class="pt-price"><b class="ask">შეთანხმებით</b></span></li>'
    + f'<li class="ptile reveal"><span class="pt-ic">{icon("uniform")}</span><span class="pt-name"><b>სამზარეულოს ფორმები</b><small>Kitchen uniforms</small></span><span class="pt-price"><b class="ask">შეთანხმებით</b></span></li>')
resto_faq, resto_faq_ld = faq([
    ('ცხიმიან ლაქებს აშორებთ?', 'ცხიმიანი და ზეთოვანი ჭუჭყისთვის ვიყენებთ ECOLAB Booster Plus-ს, პროცესს კი ქსოვილისა და ლაქის მიხედვით ვარჩევთ. შედეგი დამოკიდებულია ლაქის ასაკსა და ქსოვილის მდგომარეობაზე.'),
    ('რა სიხშირით მოგაქვთ?', 'თბილისის მასშტაბით — ყოველდღიურად ან თქვენი მოთხოვნით. წაღება და მიტანა უფასოა.'),
    ('რა ღირს?', 'მაგიდის სუფრა — 5.50 ₾/კგ, რანერი — 4.90 ₾/კგ. ხელსახოცებსა და ფორმებზე ფასს ვთანხმდებით. სრული სია — <a href="../prices/">ფასების გვერდზე</a>.'),
])
restaurants_body = page_hero(
    'რესტორნები', 'რესტორნებისთვის', 'რესტორნის სუფრებისა და ხელსახოცების რეცხვა',
    'სუფრები, ხელსახოცები და სამზარეულოს ფორმები — ცხიმიანი ლაქების სწორი დამუშავებით. მიწოდება თბილისის მასშტაბით, უფასოდ.',
    btn_wa(R_TEXT) + '<a class="btn btn-line" href="../prices/">ფასები</a>',
    ['ცხიმიანი ლაქები', 'უფასო მიტანა', '5.50 ₾ / კგ'],
    '<div class="frame">' + photo('restaurant-linen', 'გარეცხილი და დაკეცილი რესტორნის სუფრები და ხელსახოცები', True) + '</div>') + f'''
<section class="soft" aria-labelledby="r-items">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">რას ვრეცხავთ</p><h2 id="r-items">რესტორნის ტექსტილი</h2><p>რეცხვა და დაუთოება — ფასი 1 კგ-ზე ან შეთანხმებით.</p></div>
    <ul class="ptiles ptiles-4">{resto_tiles}</ul>
  </div>
</section>
<section aria-labelledby="r-how">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">როგორ ვმუშაობთ</p><h2 id="r-how">რესტორანთან თანამშრომლობა</h2><p>თქვენი სერვისის რიტმზე მორგებული გრაფიკით.</p></div>
    {steps([('გრაფიკი', 'ვთანხმდებით სიხშირეზე — თქვენი სერვისის რიტმით.'), ('წაღება', 'სუფრებს და ხელსახოცებს ვიღებთ უფასოდ.'),
            ('ლაქები და რეცხვა', 'ცხიმიანი ლაქები — ECOLAB Booster Plus, შემდეგ დაუთოება.'), ('ჩაბარება', 'დაკეცილი, მარკირებული შეფუთვით.')])}
  </div>
</section>
<section class="soft" aria-labelledby="r-faq">
  <div class="wrap faq-layout">
    <div class="head reveal"><p class="eyebrow">კითხვები</p><h2 id="r-faq">ხშირი კითხვები</h2><p>ვერ იპოვეთ პასუხი? <a href="tel:+995500500256">დაგვირეკეთ</a>.</p></div>
    {resto_faq}
  </div>
</section>
{cta_band('სუფთა სუფრები ყოველ სერვისზე', 'მოგვწერეთ მაგიდების რაოდენობა და სასურველი გრაფიკი.', R_TEXT)}'''

# ---------------------------------------------------------------- 5. /logistics/
L_TEXT = 'გამარჯობა! მაინტერესებს წაღება-მიტანის გრაფიკი.'
ROUTE = '''<figure class="route reveal" aria-label="თეთრეულის ციკლი: წაღება თქვენი ობიექტიდან, რეცხვა სამრეცხაოში, სუფთა თეთრეულის დაბრუნება — ყოველდღიურად, უფასოდ">
<svg class="rt-h" viewBox="0 0 960 330" aria-hidden="true">
  <defs>
    <linearGradient id="rt-teal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a8a84"/><stop offset="1" stop-color="#1b5e5a"/></linearGradient>
    <linearGradient id="rt-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d48a"/><stop offset="1" stop-color="#c79b3c"/></linearGradient>
  </defs>
  <!-- loop track -->
  <path d="M175 95 H785 A70 70 0 0 1 785 235 H175 A70 70 0 0 1 175 95 Z" fill="none" stroke="#e5f5f3" stroke-width="46"/>
  <path class="rt-dash" d="M175 95 H785" fill="none" stroke="#2a8a84" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round"/>
  <path class="rt-dash rt-back" d="M785 235 H175" fill="none" stroke="#c79b3c" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round"/>
  <path d="M770 83l18 12-18 12" fill="none" stroke="#2a8a84" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M190 223l-18 12 18 12" fill="none" stroke="#c79b3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- lane labels -->
  <g font-weight="700" text-anchor="middle">
    <rect x="365" y="28" width="230" height="34" rx="17" fill="url(#rt-teal)"/><text x="480" y="51" font-size="15" fill="#fff">წაღება · ყოველდღიურად</text>
    <rect x="345" y="270" width="270" height="34" rx="17" fill="url(#rt-gold)"/><text x="480" y="293" font-size="15" fill="#2a1f05">სუფთა და შეფუთული · უფასოდ</text>
  </g>
  <!-- vans -->
  <g class="rt-van rt-go"><rect x="-34" y="-18" width="44" height="28" rx="6" fill="url(#rt-teal)"/><path d="M10 -10h11l10 11v9H10z" fill="url(#rt-teal)"/><path d="M14 -6h6l7 7h-13z" fill="#d7f0ec"/><circle cx="-20" cy="12" r="6.5" fill="#0e3b39"/><circle cx="20" cy="12" r="6.5" fill="#0e3b39"/><circle cx="-20" cy="12" r="2.5" fill="#e3c264"/><circle cx="20" cy="12" r="2.5" fill="#e3c264"/></g>
  <g class="rt-van rt-ret"><g transform="scale(-1,1)"><rect x="-34" y="-18" width="44" height="28" rx="6" fill="#c79b3c"/><path d="M10 -10h11l10 11v9H10z" fill="#c79b3c"/><path d="M14 -6h6l7 7h-13z" fill="#d7f0ec"/><circle cx="-20" cy="12" r="6.5" fill="#0e3b39"/><circle cx="20" cy="12" r="6.5" fill="#0e3b39"/><circle cx="-20" cy="12" r="2.5" fill="#e3c264"/><circle cx="20" cy="12" r="2.5" fill="#e3c264"/></g></g>
  <!-- client -->
  <g transform="translate(105 165)">
    <circle r="86" fill="#fff" stroke="url(#rt-teal)" stroke-width="6"/>
    <g transform="translate(-34 -58)"><rect width="68" height="74" rx="8" fill="#e5f5f3" stroke="#2a8a84" stroke-width="3"/><g fill="#9fd3cc"><rect x="10" y="12" width="12" height="12" rx="2"/><rect x="28" y="12" width="12" height="12" rx="2"/><rect x="46" y="12" width="12" height="12" rx="2"/><rect x="10" y="32" width="12" height="12" rx="2"/><rect x="46" y="32" width="12" height="12" rx="2"/></g><rect x="26" y="50" width="16" height="24" rx="2" fill="#2a8a84"/></g>
    <text y="46" text-anchor="middle" font-size="16" font-weight="700" fill="#0e3b39"><tspan x="0">თქვენი</tspan><tspan x="0" dy="19">ობიექტი</tspan></text>
  </g>
  <!-- laundry -->
  <g transform="translate(855 165)">
    <circle r="86" fill="#fff" stroke="url(#rt-gold)" stroke-width="6"/>
    <use href="#cc-emblem" x="-30" y="-62" width="60" height="86"/>
    <text y="50" text-anchor="middle" font-size="16" font-weight="700" fill="#0e3b39">სამრეცხაო</text>
  </g>
  <!-- what happens in the laundry -->
  <g font-size="14" font-weight="600" fill="#1b5e5a" text-anchor="middle">
    <text x="480" y="140">რეცხვა · გაშრობა · დაუთოება</text>
    <text x="480" y="200">დაკეცვა · მარკირება · შეფუთვა</text>
  </g>
</svg>
<svg class="rt-v" viewBox="0 0 360 640" aria-hidden="true">
  <path d="M95 175 V465 M265 465 V175" stroke="#e5f5f3" stroke-width="44" stroke-linecap="round"/>
  <path class="rt-dash" d="M95 180 V455" stroke="#2a8a84" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round"/>
  <path class="rt-dash rt-back" d="M265 455 V180" stroke="#c79b3c" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round"/>
  <path d="M83 440l12 18 12-18" fill="none" stroke="#2a8a84" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M253 195l12-18 12 18" fill="none" stroke="#c79b3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <g font-weight="700" text-anchor="middle">
    <rect x="25" y="300" width="140" height="30" rx="15" fill="#237a74"/><text x="95" y="320" font-size="14" fill="#fff">წაღება</text>
    <rect x="185" y="300" width="160" height="30" rx="15" fill="#e3c264"/><text x="265" y="320" font-size="14" fill="#2a1f05">სუფთა · უფასოდ</text>
  </g>
  <g transform="translate(180 90)">
    <circle r="78" fill="#fff" stroke="#2a8a84" stroke-width="6"/>
    <g transform="translate(-30 -54)"><rect width="60" height="64" rx="7" fill="#e5f5f3" stroke="#2a8a84" stroke-width="3"/><g fill="#9fd3cc"><rect x="9" y="10" width="11" height="11" rx="2"/><rect x="25" y="10" width="11" height="11" rx="2"/><rect x="41" y="10" width="11" height="11" rx="2"/><rect x="9" y="28" width="11" height="11" rx="2"/><rect x="41" y="28" width="11" height="11" rx="2"/></g><rect x="23" y="43" width="14" height="21" rx="2" fill="#2a8a84"/></g>
    <text y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0e3b39"><tspan x="0">თქვენი</tspan><tspan x="0" dy="17">ობიექტი</tspan></text>
  </g>
  <g transform="translate(180 550)">
    <circle r="78" fill="#fff" stroke="#d4a94a" stroke-width="6"/>
    <use href="#cc-emblem" x="-26" y="-60" width="52" height="74"/>
    <text y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#0e3b39">სამრეცხაო</text>
  </g>
  <g font-size="13" font-weight="600" fill="#1b5e5a" text-anchor="middle">
    <text x="180" y="235">რეცხვა</text><text x="180" y="258">გაშრობა</text><text x="180" y="281">დაუთოება</text>
    <text x="180" y="365">დაკეცვა</text><text x="180" y="388">მარკირება</text><text x="180" y="411">შეფუთვა</text>
  </g>
</svg>
</figure>'''
logi_faq, logi_faq_ld = faq([
    ('რომელ რაიონებს ემსახურებით?', 'თბილისის მასშტაბით.'),
    ('რა სიხშირით მოდიხართ?', 'სასტუმროებს — ყოველდღიურად ან კლიენტის მოთხოვნის შესაბამისად. მიწოდება უწყვეტია.'),
    ('წაღება-მიტანა ფასიანია?', 'არა — წაღება და მიტანა თბილისში უფასოა.'),
    ('როგორ ითვლება თეთრეული?', 'შეფუთვაზე ვუთითებთ ტექსტილის ტიპსა და რაოდენობას, ჩაბარებისას კი ერთად ვითვლით.'),
])
logistics_body = page_hero(
    'მიწოდება', 'წაღება და მიტანა', 'წაღება და მიტანა <em>თბილისის მასშტაბით</em>',
    'ყოველდღიურად ან თქვენი მოთხოვნით — უწყვეტი მიწოდება, უფასოდ.',
    btn_wa(L_TEXT, 'გრაფიკის შეთანხმება') + BTN_CALL,
    ['თბილისის მასშტაბით', 'ყოველდღიურად', 'უფასოდ'],
    '<div class="frame">' + photo('delivery-van', 'მიტანის მანქანა სუფთა თეთრეულით ძველი თბილისის ქუჩაზე', True) + '</div>') + f'''
<section class="soft" aria-labelledby="l-facts">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">მთავარი</p><h2 id="l-facts">როგორ მუშაობს მიწოდება</h2><p>ერთი მანქანა, მუდმივი მარშრუტი: თქვენი ობიექტიდან სამრეცხაომდე და უკან.</p></div>
    <ol class="pstrip">
      <li class="reveal"><img src="../assets/photos/delivery-van-sm.webp" srcset="../assets/photos/delivery-van-sm.webp 560w, ../assets/photos/delivery-van.webp 960w" sizes="(max-width:900px) 46vw, 280px" width="560" height="420" loading="lazy" decoding="async" alt="მიტანის მანქანა"><b><i>1</i>წაღება</b></li>
      <li class="reveal"><img src="../assets/photos/washers-sm.webp" srcset="../assets/photos/washers-sm.webp 560w, ../assets/photos/washers.webp 960w" sizes="(max-width:900px) 46vw, 280px" width="560" height="420" loading="lazy" decoding="async" alt="სარეცხი მანქანები სამრეცხაოში"><b><i>2</i>რეცხვა</b></li>
      <li class="reveal"><img src="../assets/photos/ironer-sm.webp" srcset="../assets/photos/ironer-sm.webp 560w, ../assets/photos/ironer.webp 960w" sizes="(max-width:900px) 46vw, 280px" width="560" height="420" loading="lazy" decoding="async" alt="თეთრეულის დაუთოება"><b><i>3</i>დაუთოება და შეფუთვა</b></li>
      <li class="reveal"><img src="../assets/photos/hotel-linen-sm.webp" srcset="../assets/photos/hotel-linen-sm.webp 560w, ../assets/photos/hotel-linen.webp 960w" sizes="(max-width:900px) 46vw, 280px" width="560" height="420" loading="lazy" decoding="async" alt="სუფთა თეთრეული სასტუმროში"><b><i>4</i>მიტანა</b></li>
    </ol>
    {facts([('pin', 'თბილისის მასშტაბით', 'ყველა რაიონში'), ('calendar', 'ყოველდღიურად', 'ან თქვენი მოთხოვნით'), ('loop', 'უწყვეტი მიწოდება', 'სუფთა თეთრეული მუდმივად'), ('van', 'უფასოდ', 'წაღებაც და მიტანაც')])}
  </div>
</section>
<section aria-labelledby="l-steps">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">ეტაპები</p><h2 id="l-steps">თეთრეულის გზა</h2><p>ხუთი ეტაპი — თითოეული ჩვენი პასუხისმგებლობით.</p></div>
    {steps([('შეთანხმება', 'ვთანხმდებით გრაფიკზე: ყოველდღიურად ან მოთხოვნისამებრ.'), ('წაღება', 'ვიღებთ თქვენი ობიექტიდან.'),
            ('რეცხვა', 'რეცხვა, გაშრობა, დაუთოება, დაკეცვა.'), ('შეფუთვა', 'ტიპი და რაოდენობა თითოეულ შეფუთვაზე.'), ('მიტანა', 'ჩაბარებისას ერთად ვითვლით.')])}
  </div>
</section>
<section class="soft" aria-labelledby="l-faq">
  <div class="wrap faq-layout">
    <div class="head reveal"><p class="eyebrow">კითხვები</p><h2 id="l-faq">ხშირი კითხვები</h2><p>ვერ იპოვეთ პასუხი? <a href="tel:+995500500256">დაგვირეკეთ</a>.</p></div>
    {logi_faq}
  </div>
</section>
{cta_band('შევათანხმოთ გრაფიკი?', 'მოგვწერეთ მისამართი და სასურველი სიხშირე.', L_TEXT)}'''

O_TEXT = 'გამარჯობა! მაინტერესებს ორგანიზაციის ტექსტილის/ფორმების რეცხვა.'
BY_EN_G = {g['en']: g for g in GUEST}
def table_rows(items):
    return [f'<tr><td><b>{esc(g["ka"])}</b><small>{esc(g["en"])}</small></td><td class="num" data-label="რეცხვა">{money(g["wash"])} ₾</td>'
            f'<td class="num" data-label="დაუთოება">{money(g["iron"]) + " ₾" if g["iron"] not in (None, "") else "—"}</td></tr>' for g in items]
_uni = table_rows([BY_EN_G[k] for k in ['Suit', 'Jacket', 'Trousers', 'Waistcoat', 'Shirt', 'T-shirt', 'Sweater', 'Overcoat']])
_th = '<thead><tr><th scope="col">დასახელება</th><th scope="col" class="num">რეცხვა</th><th scope="col" class="num">დაუთოება</th></tr></thead>'
uni_tables = ''.join(f'<div class="ptable-wrap reveal"><table class="ptable">{_th}<tbody>{"".join(h)}</tbody></table></div>' for h in (_uni[:4], _uni[4:]))
AUD = [('dumbbell', 'ფიტნეს ცენტრები და სპა'), ('school', 'სკოლები და საბავშვო ბაღები'), ('dumbbell', 'სპორტული სკოლები'),
       ('office', 'ოფისები და კომპანიები'), ('public', 'საჯარო დაწესებულებები'), ('person', 'კერძო პირები')]
aud_card = ('<div class="price-card aud-card reveal"><p class="pc-label">ვის ვემსახურებით</p><ul class="pc-list aud-list">'
            + ''.join(f'<li>{icon(k)}{t}</li>' for k, t in AUD) + '</ul></div>')
org_faq, org_faq_ld = faq([
    ('ვის ემსახურებით?', 'ფიტნეს ცენტრებს, სპა-ცენტრებს, სკოლებს, საბავშვო ბაღებს, სპორტულ სკოლებს, ოფისებს, საჯარო დაწესებულებებსა და კერძო პირებს.'),
    ('მუშაობთ ხელშეკრულებით და ინვოისით?', 'დიახ — ორგანიზაციებთან, მათ შორის საჯარო დაწესებულებებთან, ვმუშაობთ ხელშეკრულებითა და ინვოისით.'),
    ('რა ღირს?', 'პირსახოცები, ფარდები, საბნები — ფასი 1 კგ-ზე; ფორმები და ტანსაცმელი — ფასი ცალზე. ყველა ფასი — <a href="../prices/">ფასების გვერდზე</a>.'),
    ('რა სიხშირით მოგაქვთ?', 'თბილისის მასშტაბით — ყოველდღიურად ან თქვენი მოთხოვნით. წაღება და მიტანა უფასოა.'),
])
organizations_body = page_hero(
    'ორგანიზაციები', 'ორგანიზაციებისთვის', 'ორგანიზაციების ტექსტილისა და <em>ფორმების</em> რეცხვა',
    'ფიტნეს ცენტრები, სკოლები, საბავშვო ბაღები, ოფისები და საჯარო დაწესებულებები — პირსახოცები, ფარდები, საბნები და ფორმები. ხელშეკრულებით და ინვოისით.',
    btn_wa(O_TEXT) + '<a class="btn btn-line" href="../prices/">ფასები</a>',
    ['ხელშეკრულება და ინვოისი', 'უფასო მიტანა', 'ფორმები ცალზე'],
    aud_card) + f'''
<section class="soft" aria-labelledby="o-items">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">ტექსტილი · ფასი 1 კგ-ზე</p><h2 id="o-items">პირსახოცები, ფარდები, საბნები</h2><p>რეცხვა და დაუთოება ერთ ფასში — ფიტნესის, სკოლისა და ოფისის ტექსტილი.</p></div>
    <ul class="ptiles ptiles-6">{''.join(price_tile(BY_EN[k]) for k in ['Towels', 'Bathrobe', 'Curtains (thick)', 'Curtains (thin)', 'Blanket', 'Plaid'])}</ul>
  </div>
</section>
<section aria-labelledby="o-uni">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">ფორმები და ტანსაცმელი · ფასი ცალზე</p><h2 id="o-uni">სამუშაო და სასკოლო ფორმები</h2><p>პიჯაკები, შარვლები, პერანგები, ჟილეტები — რეცხვა და დაუთოება ცალობით. სრული სია — <a href="../prices/#guest">ფასების გვერდზე</a>.</p></div>
    <div class="ptable-grid">{uni_tables}</div>
  </div>
</section>
<section class="soft" aria-labelledby="o-how">
  <div class="wrap">
    <div class="head reveal"><p class="eyebrow">როგორ ვმუშაობთ</p><h2 id="o-how">ორგანიზაციასთან თანამშრომლობა</h2><p>ხელშეკრულება, გრაფიკი და ინვოისი — ყველაფერი გამჭვირვალედ.</p></div>
    {steps([('ხელშეკრულება', 'ვთანხმდებით მოცულობაზე, ფასზე და გრაფიკზე.'), ('წაღება', 'ტექსტილსა და ფორმებს ვიღებთ თქვენი ობიექტიდან — უფასოდ.'),
            ('რეცხვა და დაუთოება', 'ECOLAB-ის საშუალებები, დაკეცვა და მარკირება.'), ('ჩაბარება და ინვოისი', 'ერთად ვითვლით, ინვოისს ვაგზავნით შეთანხმებით.')])}
  </div>
</section>
<section aria-labelledby="o-faq">
  <div class="wrap faq-layout">
    <div class="head reveal"><p class="eyebrow">კითხვები</p><h2 id="o-faq">ხშირი კითხვები</h2><p>ვერ იპოვეთ პასუხი? <a href="tel:+995500500256">დაგვირეკეთ</a>.</p></div>
    {org_faq}
  </div>
</section>
{cta_band('მოგამზადოთ შეთავაზება?', 'მოგვწერეთ ორგანიზაციის ტიპი და სავარაუდო მოცულობა.', O_TEXT)}'''

PAGES = [
    ('prices', 'ფასები — თეთრეულის რეცხვა და დაუთოება | Crystal Clean', 'სამრეცხაოს ფასები 2026: თეთრეული, პირსახოცები, ხალათები — 3.00 ₾/კგ. სტუმრის ტანსაცმელი — ფასი ცალზე. უფასო წაღება-მიტანა თბილისში.', prices_body, prices_schema),
    ('hotels', 'სასტუმროს თეთრეულის რეცხვა თბილისში | Crystal Clean', 'სასტუმროს თეთრეულის, პირსახოცებისა და ხალათების რეცხვა თბილისში. ყოველდღიური მიწოდება, ECOLAB, 3.00 ₾/კგ.', hotels_body, hotel_faq_ld),
    ('restaurants', 'რესტორნის სუფრებისა და ხელსახოცების რეცხვა | Crystal Clean', 'რესტორნის სუფრების, ხელსახოცებისა და ფორმების რეცხვა თბილისში. ცხიმიანი ლაქები, უფასო მიტანა. სუფრა — 5.50 ₾/კგ.', restaurants_body, resto_faq_ld),
    ('organizations', 'ტექსტილისა და ფორმების რეცხვა ორგანიზაციებისთვის | Crystal Clean', 'პირსახოცების, ფარდების, საბნებისა და ფორმების რეცხვა ფიტნეს ცენტრების, სკოლების, ბაღების, ოფისებისა და საჯარო დაწესებულებებისთვის თბილისში.', organizations_body, org_faq_ld),
    ('logistics', 'წაღება და მიტანა თბილისში — უფასოდ | Crystal Clean', 'თეთრეულის წაღება და მიტანა თბილისის მასშტაბით: ყოველდღიურად ან მოთხოვნით, უწყვეტი მიწოდება, უფასოდ.', logistics_body, logi_faq_ld),
]
for slug, title, desc, body, schema in PAGES:
    (ROOT / slug).mkdir(exist_ok=True)
    (ROOT / slug / 'index.html').write_text(stamp(split_heads(page(slug, title, desc, body, slug, schema))), encoding='utf8')

# ---------------------------------------------------------------- sitemap
base = 'https://rezogvelesiani.github.io/crystal-clean/'
urls = [base] + [base + s + '/' for s, *_ in PAGES]
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'  <url><loc>{u}</loc></url>\n' for u in urls) + '</urlset>\n', encoding='utf8')
print('built:', ', '.join(['index'] + [s for s, *_ in PAGES]), '|', len(LINEN), 'linen,', len(GUEST), 'guest items')
