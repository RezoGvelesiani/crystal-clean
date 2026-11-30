/* ALKIMIA — ინტერფეისი: ნავიგაცია, ფილტრი, კალათა, შეკვეთა */
(function () {
  'use strict';

  var KEY = 'alkimia_cart_v1';
  var CFG = window.SITE || {};

  /* ── კალათის მონაცემები ─────────────────────────────── */
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    paintCount();
  }
  function add(p, qty) {
    var items = read();
    var hit = items.filter(function (i) { return i.slug === p.slug; })[0];
    if (hit) hit.qty += (qty || 1);
    else items.push({ slug: p.slug, name: p.name, price: p.price, img: p.img, volume: p.volume, qty: qty || 1 });
    write(items);
  }
  function setQty(slug, qty) {
    var items = read().map(function (i) { if (i.slug === slug) i.qty = qty; return i; })
                      .filter(function (i) { return i.qty > 0; });
    write(items);
  }
  function remove(slug) { write(read().filter(function (i) { return i.slug !== slug; })); }
  function count() { return read().reduce(function (s, i) { return s + i.qty; }, 0); }
  function total() { return read().reduce(function (s, i) { return s + (i.price || 0) * i.qty; }, 0); }
  function hasPrices() { return read().every(function (i) { return typeof i.price === 'number'; }); }

  function paintCount() {
    var n = count();
    [].forEach.call(document.querySelectorAll('[data-cart-count]'), function (el) {
      el.textContent = n;
      el.style.display = n ? '' : 'none';
    });
  }

  /* ── ტოსტი ──────────────────────────────────────────── */
  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span></span>';
      document.body.appendChild(toastEl);
    }
    toastEl.querySelector('span').textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ── ნავიგაცია ──────────────────────────────────────── */
  function initNav() {
    var burger = document.querySelector('.burger');
    var nav = document.querySelector('.nav');
    if (!burger || !nav) return;
    var back = document.createElement('div');
    back.className = 'nav-backdrop';
    document.body.appendChild(back);
    var close = document.createElement('button');
    close.className = 'nav-close';
    close.setAttribute('aria-label', 'მენიუს დახურვა');
    close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    nav.insertBefore(close, nav.firstChild);
    close.addEventListener('click', function () { toggle(false); });
    function toggle(open) {
      nav.classList.toggle('open', open);
      back.classList.toggle('show', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () { toggle(!nav.classList.contains('open')); });
    back.addEventListener('click', function () { toggle(false); });
    [].forEach.call(nav.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { toggle(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  }

  /* ── ფილტრი კატალოგში ───────────────────────────────── */
  function initFilters() {
    var btns = document.querySelectorAll('.filter');
    if (!btns.length) return;
    [].forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        var cat = b.dataset.cat;
        [].forEach.call(btns, function (x) { x.classList.toggle('active', x === b); });
        [].forEach.call(document.querySelectorAll('[data-product-card]'), function (card) {
          card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
        });
        history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat);
      });
    });
    var hash = location.hash.replace('#', '');
    if (hash) {
      var target = document.querySelector('.filter[data-cat="' + hash + '"]');
      if (target) target.click();
    }
  }

  /* ── „კალათაში დამატება“ ────────────────────────────── */
  function initAdd() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-add]');
      if (!btn) return;
      e.preventDefault();
      var qtyInput = document.querySelector('#pdp-qty');
      var qty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
      add(JSON.parse(btn.dataset.add), qty);
      toast('დაემატა კალათაში');
    });
  }

  /* ── კალათის გვერდი ─────────────────────────────────── */
  function money(v) { return v.toFixed(0) + ' ' + (CFG.currency || '₾'); }

  function renderCart() {
    var host = document.querySelector('#cart-root');
    if (!host) return;
    var items = read();
    if (!items.length) {
      host.innerHTML =
        '<div class="empty"><h2 class="mt-0">კალათა ცარიელია</h2>' +
        '<p class="muted">დაათვალიერე კატალოგი და აირჩიე შენთვის სწორი პროდუქტი.</p>' +
        '<a class="btn btn--primary" href="products.html">პროდუქციაზე გადასვლა</a></div>';
      var side = document.querySelector('#cart-side'); if (side) side.innerHTML = '';
      return;
    }
    var rows = items.map(function (i) {
      return '<tr>' +
        '<td><img src="assets/img/products/' + i.img + '@sm.webp" alt="" loading="lazy"></td>' +
        '<td><b>' + i.name + '</b><div class="muted" style="font-size:.84rem">' + (i.volume || '') + '</div></td>' +
        '<td>' + (typeof i.price === 'number' ? money(i.price) : '<span class="muted">—</span>') + '</td>' +
        '<td><span class="qty"><button data-dec="' + i.slug + '" aria-label="შემცირება">−</button>' +
        '<span>' + i.qty + '</span><button data-inc="' + i.slug + '" aria-label="გაზრდა">+</button></span></td>' +
        '<td><b>' + (typeof i.price === 'number' ? money(i.price * i.qty) : '—') + '</b></td>' +
        '<td><button class="link-del" data-del="' + i.slug + '">წაშლა</button></td>' +
        '</tr>';
    }).join('');

    host.innerHTML =
      '<table class="cart-table"><thead><tr><th colspan="2">პროდუქტი</th><th>ფასი</th>' +
      '<th>რაოდ.</th><th>ჯამი</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>';

    var side = document.querySelector('#cart-side');
    if (side) {
      var sum = total();
      var priced = hasPrices();
      side.innerHTML =
        '<div class="summary"><h3 class="mt-0">შეკვეთის შეჯამება</h3>' +
        '<div class="row"><span>პროდუქცია (' + count() + ')</span><span>' + (priced ? money(sum) : 'დაზუსტდება') + '</span></div>' +
        '<div class="row"><span>მიწოდება</span><span>' + (priced && sum >= 150 ? 'უფასო' : 'დაზუსტდება') + '</span></div>' +
        '<div class="row total"><span>ჯამი</span><span>' + (priced ? money(sum) : 'დაზუსტდება') + '</span></div>' +
        (priced ? '' : '<p class="hint">ფასს დაგიზუსტებთ შეკვეთის მიღებისთანავე.</p>') +
        '<div class="stack" style="margin-top:1.2rem">' +
        (CFG.messenger ? '<a class="btn btn--primary btn--block" id="send-messenger" href="#">Messenger-ით გაგზავნა</a>' : '') +
        (CFG.whatsapp ? '<a class="btn btn--gold btn--block" id="send-whatsapp" href="#">WhatsApp-ით გაგზავნა</a>' : '') +
        '<button class="btn btn--ghost btn--block" id="copy-order">ტექსტის კოპირება</button>' +
        '</div></div>';
      wireSend();
    }
  }

  function orderText() {
    var form = document.querySelector('#order-form');
    var g = function (n) { var el = form && form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
    var lines = ['ახალი შეკვეთა — ' + (CFG.brand || '')];
    read().forEach(function (i, n) {
      lines.push((n + 1) + '. ' + i.name + ' · ' + (i.volume || '') + ' × ' + i.qty +
        (typeof i.price === 'number' ? ' — ' + money(i.price * i.qty) : ''));
    });
    if (hasPrices()) lines.push('ჯამი: ' + money(total()));
    lines.push('');
    if (g('name')) lines.push('სახელი: ' + g('name'));
    if (g('phone')) lines.push('ტელეფონი: ' + g('phone'));
    if (g('city')) lines.push('ქალაქი: ' + g('city'));
    if (g('address')) lines.push('მისამართი: ' + g('address'));
    if (g('note')) lines.push('კომენტარი: ' + g('note'));
    return lines.join('\n');
  }

  function wireSend() {
    var m = document.querySelector('#send-messenger');
    if (m) m.addEventListener('click', function (e) {
      e.preventDefault();
      copy(orderText());
      toast('ტექსტი დაკოპირდა — ჩასვი ჩატში');
      window.open(CFG.messenger, '_blank', 'noopener');
    });
    var w = document.querySelector('#send-whatsapp');
    if (w) w.addEventListener('click', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(orderText()), '_blank', 'noopener');
    });
    var c = document.querySelector('#copy-order');
    if (c) c.addEventListener('click', function () {
      copy(orderText());
      toast('შეკვეთის ტექსტი დაკოპირდა');
    });
  }

  function copy(text) {
    if (navigator.clipboard) { navigator.clipboard.writeText(text).catch(function () { fallback(text); }); }
    else fallback(text);
    function fallback(t) {
      var ta = document.createElement('textarea');
      ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function initCartEvents() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t.dataset && t.dataset.inc) { var i = read().filter(function (x) { return x.slug === t.dataset.inc; })[0]; setQty(t.dataset.inc, i.qty + 1); renderCart(); }
      else if (t.dataset && t.dataset.dec) { var j = read().filter(function (x) { return x.slug === t.dataset.dec; })[0]; setQty(t.dataset.dec, j.qty - 1); renderCart(); }
      else if (t.dataset && t.dataset.del) { remove(t.dataset.del); renderCart(); toast('პროდუქტი წაიშალა'); }
    });
  }

  /* ── რაოდენობის ველი პროდუქტის გვერდზე ───────────────── */
  function initPdpQty() {
    var box = document.querySelector('#pdp-qty-box');
    if (!box) return;
    var inp = box.querySelector('#pdp-qty');
    box.querySelector('[data-q="-"]').addEventListener('click', function () { inp.value = Math.max(1, (+inp.value || 1) - 1); });
    box.querySelector('[data-q="+"]').addEventListener('click', function () { inp.value = (+inp.value || 1) + 1; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    paintCount(); initNav(); initFilters(); initAdd(); initCartEvents(); initPdpQty(); renderCart();
  });
})();
