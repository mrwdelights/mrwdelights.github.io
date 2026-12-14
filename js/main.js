(() => {
  'use strict';
  // anti-clickjacking: GitHub Pages can't send frame-ancestors / X-Frame-Options, so refuse to run inside a frame
  if (window.top !== window.self) {
    document.documentElement.hidden = true;
    try { window.top.location.replace(window.location.href); } catch { /* sandboxed frame: stay hidden */ }
    return;
  }
  const M = window.MRW_MENU;
  const MAX_QTY = 30, MAX_LINES = 40;

  /* ---------------- social links: open the Instagram / TikTok app on phones ----------------
     A link opened in a new tab (target=_blank / window.open) stays in the browser, which then asks
     the visitor to log in. On phones we navigate in the same tab, which lets iOS universal links
     open the app; on Android we use an intent:// link that opens the app if it is installed and
     falls back to the normal web page otherwise. Desktop keeps the new-tab behaviour. */
  const UA = navigator.userAgent;
  const IS_ANDROID = /Android/i.test(UA);
  const IS_MOBILE = IS_ANDROID || /iPhone|iPad|iPod/i.test(UA) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(UA));
  const SOCIAL = {
    'ig':     { url: 'https://www.instagram.com/' + M.instagram + '/', host: 'instagram.com/_u/' + M.instagram + '/', pkg: 'com.instagram.android' },
    'ig-dm':  { url: 'https://ig.me/m/' + M.instagram,                 host: 'ig.me/m/' + M.instagram,                 pkg: 'com.instagram.android' },
    'tiktok': { url: 'https://www.tiktok.com/@' + M.instagram,         host: 'www.tiktok.com/@' + M.instagram,         pkg: 'com.zhiliaoapp.musically' }
  };
  const socialHref = kind => {
    const s = SOCIAL[kind];
    if (!IS_ANDROID) return s.url;
    return `intent://${s.host}#Intent;scheme=https;package=${s.pkg};S.browser_fallback_url=${encodeURIComponent(s.url)};end`;
  };
  const openSocial = kind => {
    if (IS_MOBILE) window.location.href = socialHref(kind);
    else window.open(SOCIAL[kind].url, '_blank', 'noopener');
  };
  document.querySelectorAll('a[data-social]').forEach(a => {
    const kind = a.dataset.social; if (!SOCIAL[kind]) return;
    if (IS_MOBILE) { a.href = socialHref(kind); a.removeAttribute('target'); }
    else a.href = SOCIAL[kind].url;
  });
  const PREFIX = ['sushi', 'onigiri', 'gyoza'];          // names that need their category to be clear
  const KEY = 'mrw-cart-v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => n.toLocaleString('en-US') + ' ' + M.currency;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- menu rendering ---------------- */
  const crispy = {};                                       // category id -> boolean
  const tabs = $('#tabs'), panels = $('#panels');
  // [height of the 600px version, width of the large version]
  const IMG = { california: [1061, 792], gyoza: [1066, 788], 'tasty-bowls': [1333, 630], 'sushi-cake': [800, 1050], 'sushi-cake-2': [450, 1200],
    pancakes: [387, 1200], cinnamon: [827, 1016], assortiment: [569, 1200], 'crispy-box': [1066, 788], 'sushi-long': [1066, 788],
    onigiri: [450, 1200], 'red-velvet-slice': [450, 1200], crunchy: [450, 700], 'red-velvet': [1066, 788] };
  const imgTag = (name, alt, sizes) => {
    const d = IMG[name] || [450, 600];
    return `<img src="img/${name}-600.webp" srcset="img/${name}-600.webp 600w, img/${name}-1200.webp ${d[1]}w" sizes="${sizes}" width="600" height="${d[0]}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  };
  const optsHtml = (cat, it) => '<div class="opts">' + it.options.map(([label, price], oi) => {
    const data = `data-add="${cat.id}|${esc(it.name)}|${oi}"`;
    const aria = esc(`Add ${it.name}${label ? ' ' + label : ''} to my order`);
    if (price == null) return `<button class="opt ask" type="button" ${data} aria-label="${aria}"><span>${label ? esc(label) : 'Price'}<b>by DM</b></span><span class="plus" aria-hidden="true">+</span></button>`;
    return `<button class="opt" type="button" ${data} data-base="${price}" aria-label="${aria}"><span>${esc(label)}<b>${fmt(price)}</b></span><span class="plus" aria-hidden="true">+</span></button>`;
  }).join('') + '</div>';
  const nice = s => s.charAt(0) + s.slice(1).toLowerCase();

  M.categories.forEach((cat, ci) => {
    const t = document.createElement('button');
    t.className = 'tab'; t.type = 'button'; t.setAttribute('role', 'tab');
    t.id = 'tab-' + cat.id; t.setAttribute('aria-controls', 'panel-' + cat.id);
    t.setAttribute('aria-selected', ci === 0 ? 'true' : 'false'); t.tabIndex = ci === 0 ? 0 : -1;
    t.textContent = cat.title;
    tabs.appendChild(t);

    const p = document.createElement('div');
    p.className = 'panel'; p.id = 'panel-' + cat.id;
    p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id);
    if (ci) p.hidden = true;

    let html = `<div class="panel-top"><p class="script">${esc(cat.kicker || '')}</p>`;
    if (cat.crispy) html += `<label class="switch"><input type="checkbox" data-crispy="${cat.id}"> Crispy <span class="plus-p">+${M.crispyExtra} DA</span></label>`;
    html += '</div>';
    cat.groups.forEach(g => {
      const ownPhotos = g.items.some(it => 'photo' in it);
      if (ownPhotos) {                                     // one card per item, each with its own picture
        html += '<div class="pgrid">' + g.items.map(it => `<article class="pcard"><div class="pc-img">${
          it.photo ? imgTag(it.photo, it.name, '(min-width: 900px) 360px, (min-width: 600px) 46vw, 92vw')
                   : `<div class="ph-empty"><img src="img/logo-192.webp" width="192" height="192" alt="" loading="lazy">Photo coming soon</div>`
        }</div><div class="pc-body"><h3>${esc(it.name)}</h3>${it.desc ? `<span class="row-desc">${esc(it.desc)}</span>` : ''}${optsHtml(cat, it)}</div></article>`).join('') + '</div>';
      } else {                                             // family card: one big picture, every flavour next to it
        const title = cat.groups.length > 1 ? nice(g.name) : cat.title;
        html += `<article class="fam"><div class="fam-photo">${g.photo ? imgTag(g.photo, title, '(min-width: 900px) 560px, 92vw') : ''}<span class="tag">${esc(title)}</span></div><div class="fam-body"><h3>${esc(title)}</h3>`;
        g.items.forEach(it => {
          html += `<div class="row"><div class="row-name">${esc(it.name)}${it.desc ? `<span class="row-desc">${esc(it.desc)}</span>` : ''}</div>${optsHtml(cat, it)}</div>`;
        });
        html += '</div></article>';
      }
    });
    p.innerHTML = html;
    panels.appendChild(p);
  });

  const selectTab = (id, focus) => {
    $$('.tab', tabs).forEach(t => {
      const on = t.id === 'tab-' + id;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      if (on) { t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); if (focus) t.focus(); }
    });
    $$('.panel', panels).forEach(p => p.hidden = p.id !== 'panel-' + id);
  };
  tabs.addEventListener('click', e => {
    const t = e.target.closest('.tab'); if (!t) return;
    selectTab(t.id.slice(4));
    if ($('#panels').getBoundingClientRect().top < 0) $('#menu-title').scrollIntoView({ behavior: 'smooth' });
  });
  tabs.addEventListener('keydown', e => {
    const list = $$('.tab', tabs), i = list.indexOf(document.activeElement);
    if (i < 0) return;
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % list.length;
    if (e.key === 'ArrowLeft') j = (i - 1 + list.length) % list.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = list.length - 1;
    if (j != null) { e.preventDefault(); selectTab(list[j].id.slice(4), true); }
  });
  $$('[data-goto]').forEach(a => a.addEventListener('click', () => selectTab(a.dataset.goto)));

  panels.addEventListener('change', e => {
    const c = e.target.closest('[data-crispy]'); if (!c) return;
    crispy[c.dataset.crispy] = c.checked;
    $$(`#panel-${c.dataset.crispy} .opt[data-base]`).forEach(b => {
      b.querySelector('b').textContent = fmt(+b.dataset.base + (c.checked ? M.crispyExtra : 0));
    });
  });

  /* ---------------- cart ---------------- */
  const find = (catId, name) => {
    const cat = M.categories.find(c => c.id === catId); if (!cat) return null;
    for (const g of cat.groups) { const it = g.items.find(i => i.name === name); if (it) return { cat, g, it }; }
    return null;
  };
  // never trust what is stored on the device: keep only lines that exist in the menu, with sane values.
  // Prices are never stored, they always come from menu.js.
  const clean = raw => {
    if (!Array.isArray(raw)) return [];
    const out = [];
    for (const l of raw.slice(0, MAX_LINES)) {
      if (!l || typeof l !== 'object' || typeof l.cat !== 'string' || typeof l.name !== 'string') continue;
      const f = find(l.cat, l.name); if (!f) continue;
      const opt = l.opt, qty = l.qty;
      if (!Number.isInteger(opt) || opt < 0 || opt >= f.it.options.length) continue;
      if (!Number.isInteger(qty) || qty < 1) continue;
      out.push({ cat: l.cat, name: l.name, opt, crispy: l.crispy === true && !!f.cat.crispy, qty: Math.min(qty, MAX_QTY) });
    }
    return out;
  };
  let cart = [];
  try { cart = clean(JSON.parse(localStorage.getItem(KEY))); } catch { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };
  save();                                                  // overwrite whatever was stored with the cleaned version
  const lineInfo = l => {
    const f = find(l.cat, l.name); if (!f) return null;
    const [label, base] = f.it.options[l.opt] || [];
    const label2 = [label, l.crispy ? 'Crispy' : ''].filter(Boolean).join(', ');
    const unit = base == null ? null : base + (l.crispy ? M.crispyExtra : 0);
    // "Gyoza · Poulet", "Onigiri · Thon + Avocat + Fromage", "Sushi · Avocat" but "Avocat + Saumon" stays as is
    const needPrefix = PREFIX.includes(l.cat) && !(l.cat === 'sushi' && l.name.includes('+'));
    return { title: needPrefix ? `${f.cat.title} · ${l.name}` : l.name, label: label2, unit, photo: f.it.photo || f.g.photo || null };
  };

  const add = (catId, name, opt, btn) => {
    const f = find(catId, name);
    if (!f || !Number.isInteger(opt) || opt < 0 || opt >= f.it.options.length) return;
    const isCrispy = !!crispy[catId] && !!f.cat.crispy;
    const ex = cart.find(l => l.cat === catId && l.name === name && l.opt === opt && !!l.crispy === isCrispy);
    if (ex) { if (ex.qty >= MAX_QTY) { toast(`Max ${MAX_QTY} per item: DM me for bigger orders`); return; } ex.qty++; }
    else { if (cart.length >= MAX_LINES) { toast('Your order is full: DM me for bigger orders'); return; } cart.push({ cat: catId, name, opt, crispy: isCrispy, qty: 1 }); }
    save(); render();
    if (btn) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
    const bc = $('#bar-cart'); bc.classList.remove('bump'); void bc.offsetWidth; bc.classList.add('bump');
    const info = lineInfo({ cat: catId, name, opt, crispy: isCrispy });
    toast(`Added: ${info.title}${info.label ? ' (' + info.label + ')' : ''} ✨`);
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const [c, n, o] = b.dataset.add.split('|');
    add(c, n.replace(/&amp;/g, '&'), +o, b);
  });

  const totals = () => {
    let sum = 0, count = 0, tbd = false;
    cart.forEach(l => { const i = lineInfo(l); if (!i) return; count += l.qty; if (i.unit == null) tbd = true; else sum += i.unit * l.qty; });
    return { sum, count, tbd };
  };

  const message = () => {
    const { sum, tbd } = totals();
    const rows = cart.map(l => {
      const i = lineInfo(l); if (!i) return '';
      return `• ${l.qty}× ${i.title}${i.label ? ' (' + i.label + ')' : ''} : ${i.unit == null ? 'price by DM' : fmt(i.unit * l.qty)}`;
    }).filter(Boolean);
    const deliv = ($('input[name="deliv"]:checked') || {}).value || '';
    const note = $('#note').value.replace(/[\u0000-\u0009\u000B-\u001F\u007F‪-‮⁦-⁩]/g, '').trim().slice(0, 300);
    return [
      "Hi! 🌷 I'd like to order:",
      ...rows,
      '',
      `Total: ${fmt(sum)}${tbd ? ' (+ items to confirm)' : ''}`,
      `Delivery: ${deliv}`,
      note ? `Note: ${note}` : '',
      'Thank you! 💜'
    ].filter((x, i, a) => x !== '' || (i > 0 && a[i - 1] !== '')).join('\n');
  };

  const render = () => {
    const { sum, count, tbd } = totals();
    const empty = count === 0;
    $('#orderbar').hidden = empty; document.body.classList.toggle('has-cart', !empty);
    $('#bar-cart').hidden = empty;
    $('#bar-count').textContent = count + (count > 1 ? ' items' : ' item');
    $('#bar-total').textContent = fmt(sum) + (tbd ? '+' : '');
    $('#drawer-total').textContent = fmt(sum) + (tbd ? ' +' : '');
    $('#tbd-note').hidden = !tbd;
    $('#lines').innerHTML = cart.map((l, idx) => {
      const i = lineInfo(l); if (!i) return '';
      const img = `<img class="line-img" src="img/${i.photo ? i.photo + '-600.webp' : 'logo-192.webp'}" width="52" height="52" alt="">`;
      return `<li class="line">${img}<div class="line-name">${esc(i.title)}${i.label ? `<small>${esc(i.label)}</small>` : ''}</div>
        <div class="line-price">${i.unit == null ? 'price by DM' : fmt(i.unit * l.qty)}</div>
        <div class="qty"><button type="button" data-dec="${idx}" aria-label="Remove one ${esc(i.title)}">−</button><span>${l.qty}</span><button type="button" data-inc="${idx}" aria-label="Add one ${esc(i.title)}">+</button></div></li>`;
    }).join('');
    $('#msg').textContent = message();
    if (empty && !$('#drawer').hidden) closeDrawer();
  };

  $('#lines').addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (inc) { const l = cart[+inc.dataset.inc]; if (l.qty < MAX_QTY) l.qty++; else toast(`Max ${MAX_QTY} per item: DM me for bigger orders`); }
    else if (dec) { const l = cart[+dec.dataset.dec]; if (--l.qty <= 0) cart.splice(+dec.dataset.dec, 1); }
    else return;
    save(); render();
  });
  $('#note').addEventListener('input', () => $('#msg').textContent = message());
  $$('input[name="deliv"]').forEach(r => r.addEventListener('change', () => $('#msg').textContent = message()));
  $('#clear').addEventListener('click', () => { cart = []; save(); render(); toast('Order emptied'); });

  /* drawer */
  let lastFocus = null;
  const openDrawer = () => {
    lastFocus = document.activeElement;
    $('#scrim').hidden = false; $('#drawer').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#drawer-close').focus();
  };
  const closeDrawer = () => {
    $('#scrim').hidden = true; $('#drawer').hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  $('#bar-cart').addEventListener('click', openDrawer);
  $('#drawer-close').addEventListener('click', closeDrawer);
  $('#scrim').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => {
    if ($('#drawer').hidden) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'Tab') {
      const f = $$('#drawer button, #drawer input, #drawer textarea, #drawer summary').filter(x => x.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* copy & open Instagram (sync copy first so the new tab doesn't steal focus before it happens) */
  const copySync = text => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  };
  let sendRetry = false;
  $('#send').addEventListener('click', () => {
    const text = message();
    const ok = copySync(text);
    // navigate inside the tap itself: phones only hand a link to the Instagram app during a user gesture
    if (ok || sendRetry) { toast('Message copied! Paste it in my DMs 💌'); sendRetry = false; openSocial('ig-dm'); return; }
    // copy blocked: show the message so it can be copied by hand; the next tap opens Instagram
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Message copied! Tap again to open Instagram 💌')).catch(() => {});
    $('.preview').open = true;
    toast('Copy the message above, then tap again to open Instagram');
    sendRetry = true;
  });

  /* toast */
  let tt;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };

  /* reveal on scroll */
  const rv = $$('.sec-head, .occ-card, .steps li, .deliv-card, .faq details');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // anything that is in view or already scrolled past gets revealed (robust to fast scrolls and anchor jumps)
    let pending = rv.slice(), ticking = false;
    rv.forEach(el => el.classList.add('reveal'));
    const check = () => {
      ticking = false;
      const limit = innerHeight * 0.92;
      pending = pending.filter(el => { if (el.getBoundingClientRect().top < limit) { el.classList.add('in'); return false; } return true; });
      if (!pending.length) removeEventListener('scroll', onScroll);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(check); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    check();
  }

  /* menu tabs: fade the edge where more tabs are hidden */
  const edges = () => {
    const max = tabs.scrollWidth - tabs.clientWidth;
    tabs.classList.toggle('more-l', tabs.scrollLeft > 4);
    tabs.classList.toggle('more-r', tabs.scrollLeft < max - 4);
  };
  tabs.addEventListener('scroll', edges, { passive: true });
  addEventListener('resize', edges);
  edges();

  /* share the menu: the phone's share sheet (WhatsApp, Instagram, Messenger…), or copy the link */
  const SHARE = { title: 'MRW Delights', text: 'Homemade sushi & sweets by Marwa, free delivery at “la Fac centrale” 🍣💜', url: 'https://mrwdelights.github.io/' };
  $$('[data-share]').forEach(b => b.addEventListener('click', async () => {
    if (navigator.share) { try { await navigator.share(SHARE); } catch {} return; }
    const ok = copySync(SHARE.url);
    toast(ok ? 'Link copied! Send it to a friend 💌' : SHARE.url);
  }));

  /* the menu for search engines (schema.org), built from data/menu.js so it never gets out of date */
  try {
    const ld = {
      '@context': 'https://schema.org', '@type': 'Menu', name: 'MRW Delights menu', inLanguage: 'en',
      url: 'https://mrwdelights.github.io/#menu',
      hasMenuSection: M.categories.map(cat => ({
        '@type': 'MenuSection', name: cat.title,
        hasMenuItem: cat.groups.flatMap(g => g.items.map(it => {
          const item = { '@type': 'MenuItem', name: (PREFIX.includes(cat.id) ? cat.title + ' ' : '') + it.name };
          const photo = it.photo || g.photo;
          if (photo) item.image = 'https://mrwdelights.github.io/img/' + photo + '-600.webp';
          if (it.desc) item.description = it.desc;
          const offers = it.options.filter(([, price]) => price != null)
            .map(([label, price]) => ({ '@type': 'Offer', name: label || it.name, price, priceCurrency: 'DZD' }));
          if (offers.length) item.offers = offers;
          return item;
        }))
      }))
    };
    const tag = document.createElement('script');
    tag.type = 'application/ld+json'; tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  } catch {}

  /* installable app + offline reading (sw.js) */
  if ('serviceWorker' in navigator) addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });

  $('#year').textContent = new Date().getFullYear();
  render();
})();
