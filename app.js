// Onionskin shop. Plain JavaScript, no build step.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const product = id => PRODUCTS.find(p => p.id === id);
const category = id => CATEGORIES.find(c => c.id === id);
const param = k => new URLSearchParams(location.search).get(k);
const img = n => `img/${n}.jpg`;
const productUrl = id => `product.html?item=${id}`;
const shopUrl = id => id ? `shop.html?category=${id}` : 'shop.html';
const page = document.body.dataset.page;
const main = $('#main');

/* ---------- storage ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode, cart lasts for this page only */ } },
};
let cart = store.get('onionskin-cart', []);
if (!Array.isArray(cart)) cart = [];
cart = cart.filter(l => l && product(l.id) && l.qty > 0);
const saveCart = () => { store.set('onionskin-cart', cart); $$('[data-count]').forEach(e => { e.textContent = count(); }); $$('[data-cart-link]').forEach(e => e.setAttribute('aria-label', cartLabel())); };
const count = () => cart.reduce((n, l) => n + l.qty, 0);
const cartLabel = () => `Cart, ${count()} ${count() === 1 ? 'item' : 'items'}`;
const subtotal = lines => lines.reduce((n, l) => n + product(l.id).price * l.qty, 0);
const deliveryCost = (sum, speed) => speed === 'express' ? DELIVERY.express : sum >= DELIVERY.freeOver ? 0 : DELIVERY.standard;
const money = n => n === 0 ? 'Free' : `$${n}`;
// Only show choices the customer made, otherwise the short product line.
const lineDetail = l => {
  const p = product(l.id);
  const picked = Object.entries(l.options || {}).filter(([k]) => (p.options[k] || []).length > 1).map(([, v]) => v);
  return picked.length ? picked.join(', ') : p.short;
};

/* ---------- icons ---------- */
const svg = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  search: svg('<circle cx="10.5" cy="10.5" r="6.75"/><path d="M15.5 15.5 21 21"/>'),
  account: svg('<circle cx="12" cy="7.5" r="4.25"/><path d="M3.5 21c0-4.1 3.7-6.5 8.5-6.5s8.5 2.4 8.5 6.5Z"/>'),
  cart: svg('<path d="M4.5 8h15v11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2Z"/><path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>'),
  menu: svg('<path d="M3 8h18M3 16h18"/>'),
  close: svg('<path d="m5.5 5.5 13 13M18.5 5.5l-13 13"/>'),
  minus: svg('<path d="M4 12h16"/>'),
  plus: svg('<path d="M4 12h16M12 4v16"/>'),
  pause: svg('<path d="M9 7v10M15 7v10"/>'),
  play: svg('<path d="M9 7v10l8-5Z"/>'),
};

/* ---------- shared pieces ---------- */
const card = (id, heading = 'h3') => {
  const p = product(id);
  return `<a class="card" href="${productUrl(id)}">
    <span class="tile"><img src="${img(p.photo)}" alt="" width="1024" height="1024" loading="lazy"></span>
    <span class="card-text"><span class="card-name"><${heading}>${p.name}</${heading}><small>${p.short}</small></span><span class="card-price">$${p.price}</span></span>
  </a>`;
};
const grid = (ids, cls = '', heading) => `<div class="grid ${cls}">${ids.map(i => card(i, heading)).join('')}</div>`;
const quantity = (n, label) => `<div class="qty" role="group" aria-label="Quantity of ${esc(label)}">
  <button type="button" data-step="-1" aria-label="One less"${n <= 1 ? ' disabled' : ''}>${ICON.minus}</button>
  <output aria-live="polite">${n}</output>
  <button type="button" data-step="1" aria-label="One more"${n >= 20 ? ' disabled' : ''}>${ICON.plus}</button></div>`;
const totals = (sum, speed) => { const d = deliveryCost(sum, speed); return `<dl class="totals"><div><dt>Items</dt><dd>$${sum}</dd></div><div><dt>Delivery</dt><dd>${money(d)}</dd></div><div class="total"><dt>Total</dt><dd>$${sum + d}</dd></div></dl>`; };
const catRows = (list, withNote) => list.map(c => `<li><a href="${shopUrl(c.id)}"><span>${esc(c.name)}</span>${withNote ? `<small>${c.note}</small>` : ''}<img src="${img(c.photo)}" alt="" width="1024" height="1024" loading="lazy"></a></li>`).join('');

/* ---------- header, menu, search, footer ---------- */
function chrome() {
  const current = page === 'shop' ? param('category') : page === 'product' ? product(param('item'))?.category : null;
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="skip" href="#main">Skip to content</a>
  <header class="header">
    <button class="icon menu-button" type="button" aria-label="Open menu" aria-haspopup="dialog">${ICON.menu}</button>
    <nav aria-label="Categories">${CATEGORIES.map(c => `<a href="${shopUrl(c.id)}"${c.id === current ? ' aria-current="page"' : ''}>${esc(c.name)}</a>`).join('')}</nav>
    <a class="logo" href="index.html" aria-label="Onionskin home">Onionskin</a>
    <div class="actions">
      <button class="icon" type="button" data-search aria-label="Search" aria-haspopup="dialog">${ICON.search}</button>
      <a class="icon account" href="info.html?page=account" aria-label="My account">${ICON.account}</a>
      <a class="icon cart-link" href="cart.html" data-cart-link aria-label="${cartLabel()}">${ICON.cart}<span data-count>${count()}</span></a>
    </div>
  </header>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="footer"><div>
    <div class="about"><b>Onionskin</b><p>A student project. Nothing here is for sale.</p><a href="project.html">About this project</a></div>
    <ul>${CATEGORIES.map(c => `<li><a href="${shopUrl(c.id)}">${esc(c.name)}</a></li>`).join('')}</ul>
    <ul><li><a href="info.html?page=delivery">Delivery</a></li><li><a href="info.html?page=returns">Returns</a></li><li><a href="info.html?page=contact">Contact</a></li></ul>
  </div></footer>
  <dialog class="menu" aria-label="Menu">
    <div class="header"><button class="icon menu-button" type="button" data-close aria-label="Close menu">${ICON.close}</button><a class="logo" href="index.html" aria-label="Onionskin home">Onionskin</a>
      <div class="actions"><button class="icon" type="button" data-search aria-label="Search">${ICON.search}</button><a class="icon cart-link" href="cart.html" data-cart-link aria-label="${cartLabel()}">${ICON.cart}<span data-count>${count()}</span></a></div></div>
    <ul class="rows big">${catRows(CATEGORIES)}<li><a href="shop.html"><span>All products</span></a></li></ul>
    <ul class="more"><li><a href="info.html?page=account">My account</a></li><li><a href="info.html?page=delivery">Delivery</a></li><li><a href="info.html?page=returns">Returns</a></li><li><a href="info.html?page=contact">Contact</a></li></ul>
  </dialog>
  <dialog class="search" aria-label="Search">
    <form role="search"><label class="sr" for="q">Search products</label>${ICON.search}<input id="q" type="search" placeholder="Search products" autocomplete="off"><button class="icon" type="button" data-close aria-label="Close search">${ICON.close}</button></form>
    <p class="search-status" role="status"></p><ul class="results"></ul>
  </dialog>`);

  const menu = $('dialog.menu'), search = $('dialog.search'), input = $('#q');
  $('.header .menu-button').addEventListener('click', () => menu.showModal());
  $$('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
  $$('[data-search]').forEach(b => b.addEventListener('click', () => { menu.close(); search.showModal(); input.focus(); find(); }));
  search.addEventListener('click', e => { if (e.target === search) search.close(); });
  matchMedia('(min-width: 1180px)').addEventListener('change', e => { if (e.matches) menu.close(); });

  function find() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const hits = !words.length ? [] : PRODUCTS.filter(p => {
      const names = CATEGORIES.filter(c => c.items.includes(p.id)).map(c => c.name).join(' ');
      const hay = `${p.name} ${p.short} ${names}`.toLowerCase();
      return words.every(w => hay.includes(w));
    });
    $('.search-status').textContent = !words.length ? 'Try pen, notebook or envelopes.' : hits.length ? `${hits.length} ${hits.length === 1 ? 'product' : 'products'}` : `Nothing matches "${input.value.trim()}". Try a shorter word.`;
    $('.results').innerHTML = hits.map(p => `<li><a href="${productUrl(p.id)}"><img src="${img(p.photo)}" alt="" width="1024" height="1024"><span>${p.name}<small>${p.short}</small></span><span>$${p.price}</span></a></li>`).join('');
  }
  input.addEventListener('input', find);
  $('form', search).addEventListener('submit', e => { e.preventDefault(); $('.results a')?.click(); });
}

/* ---------- pages ---------- */
const pages = {
  home() {
    main.innerHTML = `
    <h1 class="sr">Onionskin stationery</h1>
    <section class="hero" aria-roledescription="carousel" aria-label="New products">
      <div class="slides">${SLIDES.map((s, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}">
        <img src="${img(s.photo)}" alt="" width="1536" height="864"${i ? '' : ' fetchpriority="high"'}>
        <div class="slide-copy"><h2>${s.title}</h2><p>${s.text}</p><a class="button" href="${productUrl(s.product)}">${s.button}</a></div></div>`).join('')}</div>
      <div class="dots"><button type="button" class="play"></button>${SLIDES.map((_, i) => `<button type="button" class="dot" aria-label="Show slide ${i + 1}"></button>`).join('')}</div>
    </section>
    <section class="by-category"><div><h2>Shop by category</h2><ul class="rows">${catRows(CATEGORIES)}</ul></div><div class="stage" aria-hidden="true">${CATEGORIES.map((c, i) => `<img src="${img(c.photo)}" alt="" width="1024" height="1024"${i ? '' : ' class="on"'}>`).join('')}</div></section>
    <section class="block featured"><h2>Featured Collection</h2>${grid(FEATURED)}<p class="center"><a class="button outline" href="shop.html">View all</a></p></section>`;

    // Slides
    const slides = $$('.slide'), dots = $$('.dot'), play = $('.play'), hero = $('.hero');
    let at = 0, timer, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, held = false;
    const show = i => { at = (i + slides.length) % slides.length; slides.forEach((s, k) => { s.classList.toggle('on', k === at); s.inert = k !== at; }); dots.forEach((d, k) => d.setAttribute('aria-current', k === at)); };
    const run = () => { clearInterval(timer); if (playing && !held) timer = setInterval(() => show(at + 1), 5000); play.innerHTML = playing ? ICON.pause : ICON.play; play.setAttribute('aria-label', playing ? 'Pause slides' : 'Play slides'); };
    play.addEventListener('click', () => { playing = !playing; run(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { show(i); run(); }));
    // Do not move the slide while someone is using the button inside it.
    hero.addEventListener('focusin', e => { if (e.target.closest('.slide')) { held = true; run(); } });
    hero.addEventListener('focusout', () => { held = false; run(); });
    show(0); run();

    // Category names change the photo
    const rows = $$('.by-category .rows a'), shots = $$('.stage img');
    const pick = i => { rows.forEach((r, k) => r.classList.toggle('on', k === i)); shots.forEach((s, k) => s.classList.toggle('on', k === i)); };
    rows.forEach((r, i) => ['mouseenter', 'focus'].forEach(e => r.addEventListener(e, () => pick(i))));
    pick(0);
  },

  shop() {
    const id = param('category'), c = category(id);
    if (id && !c) return notFound('We could not find that category.');
    const ids = c ? c.items : PRODUCTS.map(p => p.id);
    const title = c ? esc(c.name) : 'All products';
    document.title = `${c ? c.name : 'All products'} | Onionskin`;
    main.innerHTML = `
    <div class="intro"><h1>${title}</h1><p>${c ? c.intro : 'Everything we carry, newest first.'}</p></div>
    <div class="filters${c ? '' : ' all'}">
      ${c ? `<span>${ids.length} products</span>` : `<span class="only-small">${ids.length} products</span><button type="button" class="only-small filter-toggle" aria-expanded="false" aria-controls="filters">Filter and sort</button>`}
      <div class="filter-panel" id="filters">${c ? '' : `<nav aria-label="Filter"><a href="shop.html" aria-current="page">All</a>${CATEGORIES.map(k => `<a href="${shopUrl(k.id)}">${esc(k.name)}</a>`).join('')}</nav>`}
      <label class="sort"><span class="sr">Sort products</span><select><option value="default">Sort by ${c ? 'featured' : 'newest'}</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="name">Name, A to Z</option></select></label></div>
    </div>
    <div class="list">${grid(ids, c ? '' : 'three', 'h2')}</div>
    ${c ? `<section class="block other"><h2>More categories</h2><ul class="rows">${catRows(CATEGORIES.filter(k => k !== c), true)}</ul></section>` : ''}`;
    $('.sort select').addEventListener('change', e => {
      const by = { default: () => 0, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name) }[e.target.value];
      $('.list').innerHTML = grid(ids.map(product).sort(by).map(p => p.id), c ? '' : 'three', 'h2');
    });
    $('.filter-toggle')?.addEventListener('click', e => { const open = e.target.getAttribute('aria-expanded') !== 'true'; e.target.setAttribute('aria-expanded', open); $('.filter-panel').classList.toggle('open', open); });
  },

  product() {
    const p = product(param('item'));
    if (!p) return notFound('We could not find that product.');
    document.title = `${p.name} | Onionskin`;
    let qty = 1;
    main.innerHTML = `
    <div class="product">
      <form class="buy" novalidate>
        <h1>${p.name}</h1><p class="price">$${p.price}.00</p><p class="text">${p.text}</p>
        ${Object.entries(p.options).map(([k, v]) => v.length === 1
          ? `<div class="option"><span class="option-name">${k}</span><span class="fixed">${v[0]}</span></div>`
          : `<div class="option"><label class="option-name" for="o-${k}">${k}</label><span class="select"><select id="o-${k}" name="${k}" required aria-describedby="e-${k}"><option value="">Select ${k.toLowerCase()}</option>${v.map(o => `<option>${o}</option>`).join('')}</select></span><span class="error" id="e-${k}" role="alert"></span></div>`).join('')}
        <div class="buy-row">${quantity(1, p.name)}<button class="add" type="submit">Add To Cart</button></div>
      </form>
      <div class="shot"><img src="${img(p.photo)}" alt="${p.name}" width="1024" height="1024" fetchpriority="high"></div>
    </div>
    <section class="block goes"><h2>Goes well with it</h2>${grid(p.goesWith)}</section>`;
    const form = $('.buy');
    const step = () => { $('.qty output').textContent = qty; $('[data-step="-1"]').disabled = qty <= 1; $('[data-step="1"]').disabled = qty >= 20; };
    $$('[data-step]').forEach(b => b.addEventListener('click', () => { qty = Math.min(20, Math.max(1, qty + +b.dataset.step)); step(); }));
    const mark = (s, bad) => { s.setAttribute('aria-invalid', bad); $(`#e-${s.name}`).textContent = bad ? `Choose a ${s.name.toLowerCase()} first.`.replace('a ink', 'an ink') : ''; };
    $$('select', form).forEach(s => s.addEventListener('change', () => { s.classList.toggle('picked', !!s.value); mark(s, false); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const missing = $$('select', form).filter(s => !s.value);
      missing.forEach(s => mark(s, true));
      if (missing.length) return missing[0].focus();
      const options = Object.fromEntries(Object.entries(p.options).map(([k, v]) => [k, v.length === 1 ? v[0] : form.elements[k].value]));
      const same = cart.find(l => l.id === p.id && JSON.stringify(l.options) === JSON.stringify(options));
      if (same) same.qty = Math.min(20, same.qty + qty); else cart.push({ id: p.id, options, qty });
      saveCart();
      location.href = 'cart.html';
    });
  },

  cart() {
    const draw = () => {
      if (!cart.length) { main.innerHTML = `<div class="message"><h1>Your cart is empty</h1><p>Add something and it will wait for you here.</p><a class="button" href="shop.html">See all products</a></div>`; return; }
      const sum = subtotal(cart), left = DELIVERY.freeOver - sum;
      main.innerHTML = `<div class="cart"><div class="cart-items"><h1>Cart</h1><ul class="lines">${cart.map((l, i) => { const p = product(l.id); return `<li data-line="${i}">
        <a class="line-photo" href="${productUrl(p.id)}" tabindex="-1" aria-hidden="true"><img src="${img(p.photo)}" alt="" width="1024" height="1024"></a>
        <div class="line-info"><a href="${productUrl(p.id)}">${p.name}</a><small>${lineDetail(l)}</small></div>
        <button type="button" class="remove" aria-label="Remove ${p.name}">Remove</button>
        ${quantity(l.qty, p.name)}<span class="line-price">$${p.price * l.qty}</span></li>`; }).join('')}</ul></div>
        <aside class="summary" aria-label="Order summary">${totals(sum)}${left > 0 ? `<p class="hint">Add $${left} more for free delivery.</p>` : ''}<a class="button" href="checkout.html">Go to checkout</a><a class="button outline" href="shop.html">Keep shopping</a></aside></div>`;
    };
    main.addEventListener('click', e => {
      const li = e.target.closest('[data-line]'); if (!li) return;
      const i = +li.dataset.line, step = e.target.closest('[data-step]');
      if (e.target.closest('.remove')) { cart.splice(i, 1); saveCart(); draw(); const h = $('h1'); h.tabIndex = -1; h.focus(); }
      else if (step) { cart[i].qty = Math.min(20, Math.max(1, cart[i].qty + +step.dataset.step)); saveCart(); draw(); const b = $(`[data-line="${i}"] [data-step="${step.dataset.step}"]`); (b.disabled ? $(`[data-line="${i}"] [data-step]:not(:disabled)`) : b).focus(); }
    });
    draw();
  },

  checkout() {
    if (!cart.length) { main.innerHTML = `<div class="message"><h1>Nothing to check out yet</h1><p>Your cart is empty.</p><a class="button" href="shop.html">See all products</a></div>`; return; }
    const sum = subtotal(cart);
    const field = (id, label, value, extra = '') => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" value="${value}" required ${extra} aria-describedby="e-${id}"><span class="error" id="e-${id}" role="alert"></span></div>`;
    main.innerHTML = `<div class="checkout">
      <form novalidate><h1>Checkout</h1><p class="strip"><span></span><b></b></p>
        <fieldset><legend>Contact</legend>${field('email', 'Email', 'hana@example.com', 'type="email" autocomplete="email"')}</fieldset>
        <fieldset><legend>Delivery</legend>${field('name', 'Full name', 'Hana Lee', 'autocomplete="name"')}${field('address', 'Address', '209 E 23rd St', 'autocomplete="street-address"')}
          <div class="three-up">${field('city', 'City', 'New York', 'autocomplete="address-level2"')}${field('state', 'State', 'NY', 'autocomplete="address-level1"')}${field('zip', 'ZIP code', '10010', 'inputmode="numeric" pattern="[0-9]{5}" autocomplete="postal-code"')}</div>
          <div class="speed" role="radiogroup" aria-label="Delivery speed">
            <label><input type="radio" name="speed" value="standard" checked><span>Standard<small>3 to 5 days</small></span><span>${money(deliveryCost(sum, 'standard'))}</span></label>
            <label><input type="radio" name="speed" value="express"><span>Express<small>Next working day</small></span><span>${money(DELIVERY.express)}</span></label></div></fieldset>
        <fieldset><legend>Payment</legend><p class="hint">This is a sample card. No payment is taken.</p>
          <div class="field"><label for="card">Card number</label><input id="card" value="4242 4242 4242 4242" readonly></div>
          <div class="two-up"><div class="field"><label for="exp">Expiry</label><input id="exp" value="12 / 28" readonly></div><div class="field"><label for="cvc">CVC</label><input id="cvc" value="123" readonly></div></div></fieldset>
        <button class="button wide" type="submit"></button>
      </form>
      <aside class="order" aria-label="Your order"><ul>${cart.map(l => { const p = product(l.id); return `<li><img src="${img(p.photo)}" alt="" width="1024" height="1024"><span>${p.name}<small>${lineDetail(l)}${l.qty > 1 ? `, ${l.qty} of them` : ''}</small></span><span>$${p.price * l.qty}</span></li>`; }).join('')}</ul><div class="order-totals"></div></aside></div>`;
    const form = $('form', main), speed = () => form.elements.speed.value;
    const update = () => { $('.order-totals').innerHTML = totals(sum, speed()); const d = deliveryCost(sum, speed()); $('.strip span').textContent = `${count()} ${count() === 1 ? 'item' : 'items'}, ${d ? `$${d}` : 'free'} delivery`; $('.strip b').textContent = `$${sum + d}`; $('.button.wide').textContent = `Place order, $${sum + deliveryCost(sum, speed())}`; };
    $$('[name=speed]').forEach(r => r.addEventListener('change', update)); update();
    const inputs = $$('input[required]', form);
    const check = i => {
      const v = i.value.trim(), name = $(`label[for=${i.id}]`).textContent.toLowerCase().replace('zip', 'ZIP');
      const msg = !v ? `Enter your ${name}.` : i.id === 'email' && !/^\S+@\S+\.\S+$/.test(v) ? 'Enter an email like name@example.com.' : i.id === 'zip' && !/^\d{5}$/.test(v) ? 'Enter a 5 digit ZIP code.' : '';
      i.setAttribute('aria-invalid', !!msg); $(`#e-${i.id}`).textContent = msg; return !msg;
    };
    inputs.forEach(i => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') check(i); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = inputs.filter(i => !check(i));
      if (bad.length) return bad[0].focus();
      store.set('onionskin-order', { name: form.elements.name.value.trim().split(/\s+/)[0], email: form.elements.email.value.trim(), speed: speed(), lines: cart });
      cart = []; saveCart(); location.href = 'confirmed.html';
    });
  },

  confirmed() {
    const o = store.get('onionskin-order', null);
    if (!o || !Array.isArray(o.lines) || !o.lines.length) return notFound('There is no recent order to show.');
    const sum = subtotal(o.lines), d = deliveryCost(sum, o.speed);
    main.innerHTML = `<div class="confirmed"><div><h1>Thank you, ${esc(o.name)}.</h1><p>Order 1047 goes out tomorrow and should reach you ${o.speed === 'express' ? 'the next working day' : 'in 3 to 5 days'}. We sent the details to ${esc(o.email)}.</p><a class="button" href="index.html">Keep shopping</a></div>
      <dl class="totals receipt">${o.lines.map(l => `<div><dt>${product(l.id).name}${l.qty > 1 ? `, ${l.qty}` : ''}</dt><dd>$${product(l.id).price * l.qty}</dd></div>`).join('')}${d ? `<div><dt>Delivery</dt><dd>$${d}</dd></div>` : ''}<div class="total"><dt>Total</dt><dd>$${sum + d}</dd></div></dl></div>`;
  },

  info() {
    const i = INFO[param('page')];
    if (!i) return notFound('We could not find that page.');
    document.title = `${i.title} | Onionskin`;
    main.innerHTML = `<div class="message"><h1>${i.title}</h1>${i.text.map(t => `<p>${t}</p>`).join('')}<a class="button" href="shop.html">See all products</a></div>`;
  },

  project() {
    const P = PROJECT, link = (href, text) => href ? `<a href="${href}">${text}</a>` : `<span>${text}</span>`;
    const branches = [
      { name: 'All products', href: shopUrl(), note: `Links to all ${PRODUCTS.length} products` },
      ...CATEGORIES.map(c => ({ name: esc(c.name), href: shopUrl(c.id), items: c.items.map(id => [product(id).name, productUrl(id)]) })),
      { name: 'Cart', href: 'cart.html', steps: true, items: [['Checkout', 'checkout.html'], ['Order confirmed']] },
      { name: 'Help', group: true, items: Object.entries(INFO).map(([k, i]) => [i.title, `info.html?page=${k}`]) },
    ];
    const pageCount = 2 + CATEGORIES.length + PRODUCTS.length + 3 + Object.keys(INFO).length; // Home and All products, then cart, checkout, confirmed
    main.innerHTML = `
    <section class="about-project"><h1>${P.title}</h1><p>${P.intro}</p>
      <p class="buttons"><a class="button" href="index.html">Open the store</a><a class="button outline" href="${P.figma}" target="_blank" rel="noopener">See the Figma file</a></p>
      <nav aria-label="On this page"><a href="#site-map">Site map</a><a href="#color-palette">Color palette</a><a href="#responsive-designs">Responsive designs</a></nav></section>
    <section class="block" id="site-map"><h2>Site map</h2><p class="lead">The store has ${pageCount} pages. Every product is two clicks or less from Home.</p>
      <div class="map"><a class="map-home" href="index.html">Home</a><ul>${branches.map(b => `<li class="${b.steps ? 'steps' : ''}${b.group ? 'group' : ''}">${link(b.href, b.name)}${b.items ? `<ul>${b.items.map(([t, h]) => `<li>${link(h, t)}</li>`).join('')}</ul>` : `<small>${b.note}</small>`}</li>`).join('')}</ul></div>
      <ul class="notes">${P.mapNotes.map(n => `<li>${n}</li>`).join('')}</ul></section>
    <section class="block" id="color-palette"><h2>Color palette</h2><p class="lead">The page stays quiet, so the products bring the color.</p>
      ${P.palette.map(g => `<h3>${g.name}</h3><p class="lead">${g.note}</p><ul class="swatches">${g.colors.map(([n, hex, use]) => `<li><i style="background:${hex}"></i><b>${n}</b><span>${hex}</span><small>${use}</small></li>`).join('')}</ul>`).join('')}</section>
    <section class="block" id="responsive-designs"><h2>Responsive designs</h2><p class="lead">Each page was designed for desktop at 1440 pixels and for mobile at 390 pixels.</p>
      ${P.screens.map(s => `<article class="screen"><div><h3>${s.name}</h3><p>${s.text}</p></div><div class="pair">
        ${[['desktop', 1440, s.desktop, 1440], ['mobile', 780, s.mobile * 2, 390]].map(([d, w, h, at]) => `<figure><img src="img/project/${s.id}-${d}.jpg" alt="${s.name} page on ${d}" width="${w}" height="${h}" loading="lazy"><figcaption>${d === 'desktop' ? 'Desktop' : 'Mobile'}, ${at} px</figcaption></figure>`).join('')}</div></article>`).join('')}</section>`;
  },
};
function notFound(text) { main.innerHTML = `<div class="message"><h1>Not here</h1><p>${text}</p><a class="button" href="shop.html">See all products</a></div>`; }

chrome();
pages[page]();
// Coming back with the browser's Back button should show the current cart.
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
