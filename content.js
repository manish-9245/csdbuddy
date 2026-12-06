/*
 * CSD Buddy: a faster way to shop the CSD AFD portal.
 * THESIS: the portal shows 12 items per page and hides eligibility behind hover; Buddy reads every page once and
 *   lets you narrow ~hundreds of products with facets the data itself suggests. Nothing is specific to one product type.
 * OWN-WORLD: Operate surface. Quiet teal-tinted neutrals, teal for selection/primary only, amber reserved for the
 *   logo tick and search-match highlight. System sans, tabular prices, one 1.125 type scale, 150ms state transitions.
 * STORY: "What can I actually buy?" is answered by the default view (eligible only); everything else is a tap away.
 * FIRST VIEWPORT: filter rail (left, 272px) | toolbar (search, sort, eligibility segmented) + active-filter chips +
 *   dense 3-column table (product, highlights, price/eligibility).
 * FORM: faceted catalogue table. Facets (category, brand, keyword tags, price) are derived from the crawled data.
 */
(() => {
  if (!document.querySelector('li.product') || window.__csdb) return;
  window.__csdb = 1;

  const TTL = 12 * 3600e3; // ponytail: fixed 12h cache; "Refresh" forces a re-crawl
  const path = location.pathname.replace(/page\/\d+\/?$/, '');
  const key = 'csdb2:' + path + location.search;
  const base = path.replace(/\/?$/, '/');
  const pageUrl = n => base + (n > 1 ? `page/${n}/` : '') + location.search;
  const lastPage = Math.max(1, ...[...document.querySelectorAll('a.page-numbers')].map(a => +a.textContent.trim()).filter(Boolean));
  const listingName = document.title.split(' – ')[0] || 'Products';

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inr = n => '₹' + n.toLocaleString('en-IN');
  const short = n => n >= 1e7 ? (n / 1e7).toFixed(1).replace('.0', '') + ' Cr' : n >= 1e5 ? (n / 1e5).toFixed(1).replace('.0', '') + ' L' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(n);
  const nice = n => { const m = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1); return Math.round(n / m) * m; };
  const title = s => s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Parse markup with DOMParser and adopt the nodes (all dynamic values are escaped by esc() before they get here).
  const put = (el, html) => {
    const tb = el.tagName === 'TBODY';
    const d = new DOMParser().parseFromString(tb ? `<table><tbody>${html}</tbody></table>` : `<body>${html}</body>`, 'text/html');
    el.replaceChildren(...(tb ? d.querySelector('tbody') : d.body).childNodes);
  };

  // ---------- crawl & parse ----------
  const parse = doc => [...doc.querySelectorAll('li.product')].map(e => {
    const name = e.querySelector('h2')?.textContent.trim() || '';
    const msg = e.querySelector('.eligible-msg')?.textContent.trim() || '';
    const cat = (e.className.match(/product_cat-(\S+)/) || [])[1] || 'other';
    return {
      name,
      price: +(e.querySelector('.amount')?.textContent.replace(/\D/g, '') || 0),
      url: e.querySelector('a.woocommerce-LoopProduct-link')?.href || '',
      sku: e.querySelector('.listsku')?.textContent.replace('SKU:', '').trim() || '',
      ok: !msg,
      why: (msg.match(/AS (?:THE )?(.+?)\./i) || [])[1]?.toLowerCase() || msg.toLowerCase(),
      msg,
      out: /outofstock/.test(e.className),
      cat: title(cat),
      brand: name.split(/\s+/)[0].toUpperCase(),
    };
  });

  const fetchPage = async n => {
    for (let t = 0; t < 2; t++) {
      try {
        const r = await fetch(pageUrl(n), { credentials: 'same-origin' });
        if (r.ok) return parse(new DOMParser().parseFromString(await r.text(), 'text/html'));
      } catch (_) { /* retry once */ }
    }
    return null;
  };

  const crawl = async onProgress => {
    const pages = [...Array(lastPage)].map((_, i) => i + 1), out = []; let done = 0, failed = 0;
    await Promise.all([0, 1, 2, 3].map(async () => { // 4 workers: slow gov server, be gentle
      for (let n; (n = pages.shift());) { const r = await fetchPage(n); r ? out.push(...r) : failed++; onProgress(++done, lastPage); }
    }));
    const seen = new Set();
    return { items: out.filter(x => !seen.has(x.sku + x.name) && seen.add(x.sku + x.name)), failed };
  };

  // Keyword vocabulary: words that appear in 3+ names but not in most (so they actually split the catalogue).
  const tokens = name => [...new Set(name.toUpperCase().split(/[\s,()/+]+/).filter(t => t.length > 1 && /[A-Z]|\d\.\d/.test(t)))];
  const buildTags = items => {
    const cnt = new Map();
    items.forEach(x => { x.toks = tokens(x.name).filter(t => t !== x.brand); x.toks.forEach(t => cnt.set(t, (cnt.get(t) || 0) + 1)); });
    const vocab = new Set([...cnt].filter(([, c]) => c >= 3 && c <= items.length * 0.6).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([t]) => t));
    items.forEach(x => { x.tags = x.toks.filter(t => vocab.has(t)); });
  };

  // ---------- shell ----------
  // Tagi, the mascot: a price tag whose eyes follow your cursor. Moods: idle | busy | happy | sad.
  const mascot = n => `<svg class="mascot" data-mood="idle" viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="g${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b8a6"/><stop offset="1" stop-color="#0b4f4a"/></linearGradient></defs><rect width="128" height="128" rx="30" fill="url(#g${n})"/><g class="body"><path d="M34 30h34c2.4 0 4.7 1 6.4 2.7l27 27a9 9 0 0 1 0 12.7L72.3 95.7a9 9 0 0 1-12.7 0l-27-27A9 9 0 0 1 30 62.3V34a4 4 0 0 1 4-4z" fill="#fff"/><circle cx="42" cy="42" r="5" fill="#0f766e"/><g class="scan"><g class="look"><g class="eye"><circle cx="60" cy="47" r="5.4" fill="#0b4f4a"/><circle cx="61.7" cy="45.3" r="1.6" fill="#fff"/></g><g class="eye"><circle cx="77" cy="47" r="5.4" fill="#0b4f4a"/><circle cx="78.7" cy="45.3" r="1.6" fill="#fff"/></g></g></g><path class="tick" d="M52 70l9 9 19-20" fill="none" stroke="#f59e0b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/><path class="frown" d="M54 82q10-10 22 0" fill="none" stroke="#0b4f4a" stroke-width="4" stroke-linecap="round"/></g><circle cx="102" cy="26" r="7" fill="#fbbf24"/></svg>`;

  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;z-index:2147483647;top:0;left:0';
  const root = host.attachShadow({ mode: 'open' });
  put(root, `<style>
    :host{--bg:#f4f7f7;--rail:#eaf0f0;--card:#fff;--ink:#14302d;--mute:#4f6563;--line:#d9e3e2;--brand:#0f766e;--brandInk:#fff;--brandSoft:#dcefed;--hl:#fde68a;--ok:#0a6b2d;--okbg:#e1f5e8;--no:#a8231a;--nobg:#fcebe9;--warn:#8a5a00;--warnbg:#fdf1d6;--shadow:0 1px 2px #0b2a2610}
    @media(prefers-color-scheme:dark){:host{--bg:#0d1514;--rail:#111c1b;--card:#15211f;--ink:#e4f1ef;--mute:#9bb3af;--line:#25383a;--brand:#2dd4bf;--brandInk:#06201c;--brandSoft:#17332f;--hl:#6b5200;--ok:#6ee79a;--okbg:#12301f;--no:#ff9b92;--nobg:#3a1a19;--warn:#f5c451;--warnbg:#3a2d0a;--shadow:none}}
    *{box-sizing:border-box;font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
    button{cursor:pointer;color:inherit}
    :focus-visible{outline:2px solid var(--brand);outline-offset:2px;border-radius:6px}
    #fab{position:fixed;right:18px;bottom:18px;display:flex;gap:10px;align-items:center;padding:6px 18px 6px 6px;border:1px solid var(--line);border-radius:28px;background:var(--card);color:var(--ink);font-weight:650;box-shadow:0 6px 20px #0b2a2630;transition:transform .15s}
    #fab:hover{transform:translateY(-2px)}#fab i{width:36px;height:36px;display:block}
    #ov{display:none;position:fixed;inset:0;background:var(--bg);color:var(--ink);grid-template-rows:auto 1fr}
    #ov.on{display:grid}
    header{display:flex;align-items:center;gap:12px;padding:0 20px;height:56px;background:#0b4f4a;color:#fff;position:relative}
    header button#mas{width:36px;height:36px;padding:0;border:0;border-radius:10px;background:none;flex:none;margin-left:-2px}header button#mas:hover{background:none}header button#mas svg{display:block;width:100%;height:100%}
    header b{font-size:16px;letter-spacing:-.01em}
    header .ctx{opacity:.8;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    header .sp{flex:1}
    header button{background:transparent;border:1px solid #ffffff55;border-radius:8px;padding:6px 12px;color:#fff;font-weight:600;transition:background .15s}
    header button:hover{background:#ffffff22}
    #prog{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#fbbf24;transform:scaleX(0);transform-origin:left;transition:transform .2s}
    #body{display:grid;grid-template-columns:272px minmax(0,1fr);min-height:0}
    #rail{background:var(--rail);border-right:1px solid var(--line);overflow:auto;padding:14px 16px 24px}
    #main{overflow:auto;padding:0 24px 28px}
    .grp{border-top:1px solid var(--line);padding:12px 0 6px}.grp:first-child{border-top:0;padding-top:0}
    .grp h3{margin:0 0 8px;font-size:12px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
    label.opt{display:flex;align-items:center;gap:9px;padding:4px 6px;margin:0 -6px;border-radius:6px;cursor:pointer}
    label.opt:hover{background:var(--brandSoft)}
    label.opt input{accent-color:var(--brand);width:16px;height:16px;margin:0;flex:none}
    label.opt span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    label.opt em{font-style:normal;color:var(--mute);font-variant-numeric:tabular-nums;font-size:13px}
    label.opt.zero{opacity:.45}
    .more{background:none;border:0;color:var(--brand);font-weight:600;padding:4px 0;margin-top:2px}
    .prices{display:flex;gap:8px;align-items:center}
    .prices input{width:100%;min-width:0;padding:7px 9px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font-variant-numeric:tabular-nums}
    .presets{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
    .btn{padding:6px 11px;border:1px solid var(--line);border-radius:8px;background:var(--card);font-weight:600;font-size:13px;transition:background .15s,border-color .15s}
    .btn:hover{border-color:var(--brand)}
    .btn.on{background:var(--brand);border-color:var(--brand);color:var(--brandInk)}
    #tb{position:sticky;top:0;z-index:2;background:var(--bg);padding:16px 0 10px;display:grid;gap:10px}
    .r1{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
    #q{flex:1;min-width:220px;padding:10px 12px 10px 38px;font-size:15px;border:1px solid var(--line);border-radius:10px;background:var(--card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' fill='none' stroke='%237a918d' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='8' cy='8' r='6'/%3E%3Cpath d='M13 13l4 4'/%3E%3C/svg%3E") 12px 50% no-repeat;color:var(--ink);box-shadow:var(--shadow)}
    #q::placeholder{color:var(--mute)}
    select{padding:9px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)}
    .seg{display:inline-flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--card)}
    .seg button{border:0;border-radius:0;padding:8px 13px;background:transparent;font-weight:600;transition:background .15s}
    .seg button+button{border-left:1px solid var(--line)}
    .seg button[aria-pressed=true]{background:var(--brand);color:var(--brandInk)}
    .chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:28px}
    .chip{display:inline-flex;gap:6px;align-items:center;padding:3px 6px 3px 10px;border-radius:14px;background:var(--brandSoft);border:0;font-weight:600;font-size:13px}
    .chip b{font:inherit;opacity:.6}
    .clear{background:none;border:0;color:var(--brand);font-weight:600;padding:3px 6px}
    #meta{color:var(--mute);font-size:13px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
    #meta b{color:var(--ink)}
    kbd{padding:0 6px;border:1px solid var(--line);border-radius:4px;font:12px ui-monospace,Menlo,monospace}
    table{width:100%;border-collapse:separate;border-spacing:0;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden}
    th,td{padding:10px 14px;text-align:left;border-bottom:1px solid var(--line);vertical-align:middle}
    tr:last-child td{border-bottom:0}
    th{position:sticky;top:0;background:var(--card);font-size:12px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
    th button{background:none;border:0;padding:0;font:inherit;color:inherit;text-transform:inherit;letter-spacing:inherit}
    th button:hover,th[aria-sort] button{color:var(--brand)}
    tbody tr{transition:background .15s}tbody tr:hover{background:var(--brandSoft)}
    td.p a{color:var(--ink);font-weight:650;text-decoration:none}td.p a:hover{color:var(--brand);text-decoration:underline}
    td.p small{display:block;color:var(--mute);font-size:12.5px}
    mark{background:var(--hl);color:inherit;border-radius:3px;padding:0 1px}
    .hi{display:flex;flex-wrap:wrap;gap:4px}
    .tag{padding:1px 8px;border-radius:10px;border:1px solid var(--line);font-size:12px;font-weight:600;color:var(--mute);white-space:nowrap}
    td.m{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
    td.m b{display:block;font-size:15px}
    .pill{display:inline-block;margin-top:3px;padding:1px 9px;border-radius:10px;font-size:12.5px;font-weight:700}
    .pill.y{background:var(--okbg);color:var(--ok)}.pill.x{background:var(--nobg);color:var(--no);cursor:help}.pill.w{background:var(--warnbg);color:var(--warn)}
    .sk td{height:58px}.sk i{display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,var(--line),var(--brandSoft),var(--line));background-size:200% 100%;animation:sh 1.2s linear infinite}
    @keyframes sh{to{background-position:-200% 0}}
    .empty{padding:56px 20px;text-align:center;color:var(--mute)}.empty b{display:block;font-size:16px;color:var(--ink);margin-bottom:4px}
    .warn{margin:0 0 10px;padding:8px 12px;border-radius:8px;background:var(--warnbg);color:var(--warn);font-weight:600}
    #fbtn{display:none}
    @media(max-width:820px){
      #body{grid-template-columns:1fr;grid-template-rows:auto 1fr}
      #rail{display:none;border-right:0;border-bottom:1px solid var(--line);max-height:55vh}
      #body.fo #rail{display:block}
      #fbtn{display:inline-block}
      #main{padding:0 14px 24px}header .ctx{display:none}
      td.h,th.h{display:none}
    }
    .mascot{display:block;width:100%;height:100%;overflow:visible}
    .mascot .eye,.mascot .body,.mascot .tick{transform-box:fill-box;transform-origin:center}
    .mascot .frown{opacity:0}
    .mascot[data-mood=idle] .eye{animation:blink 5s infinite}
    @keyframes blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
    .mascot[data-mood=busy] .body{animation:rock 1s ease-in-out infinite}
    .mascot[data-mood=busy] .scan{animation:scan 1.4s ease-in-out infinite}
    @keyframes rock{50%{transform:rotate(-5deg)}}
    @keyframes scan{0%,100%{transform:translateX(-2.5px)}50%{transform:translateX(2.5px)}}
    .mascot[data-mood=happy] .body{animation:hop .55s cubic-bezier(.25,1,.5,1)}
    .mascot[data-mood=happy] .tick{stroke-dasharray:1;animation:draw .5s ease-out}
    @keyframes hop{30%{transform:translateY(-9px) scale(1.06)}}
    @keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    .mascot[data-mood=sad] .tick{opacity:0}.mascot[data-mood=sad] .frown{opacity:1}
    .mascot[data-mood=sad] .body{animation:sag .5s ease-out forwards}
    @keyframes sag{to{transform:rotate(-3deg) translateY(1px)}}
    @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
  </style>
  <button id="fab" aria-label="Open CSD Buddy"><i>${mascot(1)}</i>CSD Buddy</button>
  <div id="ov" role="dialog" aria-modal="true" aria-label="CSD Buddy">
    <header>
      <button id="mas" title="Say hi to Tagi" aria-label="Tagi the mascot: click for a tip">${mascot(2)}</button><b>CSD Buddy</b><span class="ctx" id="say" aria-live="polite">${esc(listingName)}</span><span class="sp"></span>
      <button id="csv" title="Download the rows you are viewing">Export CSV</button>
      <button id="ref" title="Re-read every page from the portal">Refresh</button>
      <button id="x" title="Close (Esc)">Close</button>
      <div id="prog"></div>
    </header>
    <div id="body">
      <aside id="rail" aria-label="Filters"></aside>
      <main id="main">
        <div id="tb">
          <div class="r1">
            <input id="q" type="search" placeholder="Search name, brand or SKU" aria-label="Search" autocomplete="off">
            <select id="sort" aria-label="Sort by">
              <option value="price:1">Price: low to high</option><option value="price:-1">Price: high to low</option>
              <option value="name:1">Name: A to Z</option><option value="name:-1">Name: Z to A</option>
            </select>
            <div class="seg" role="group" aria-label="Eligibility">
              <button data-e="ok">Can buy</button><button data-e="no">Above limit</button><button data-e="all">All</button>
            </div>
            <button class="btn" id="fbtn">Filters</button>
          </div>
          <div class="chips" id="chips"></div>
          <div id="meta" aria-live="polite"></div>
        </div>
        <div id="warn"></div>
        <table><thead><tr>
          <th aria-sort="ascending"><button data-k="name">Product</button></th><th class="h">Highlights</th>
          <th style="text-align:right"><button data-k="price">Price</button></th></tr></thead><tbody id="rows"></tbody></table>
        <div id="empty" class="empty" hidden><b>No products match</b>Loosen a filter or clear them all.<br><button class="btn" id="clr" style="margin-top:12px">Clear all filters</button></div>
      </main>
    </div>
  </div>`);
  document.body.append(host);
  const $ = id => root.getElementById(id);

  // ---------- state ----------
  const SKEY = 'csdb2:prefs';
  const fresh = () => ({ q: '', e: 'ok', sel: { cat: [], brand: [], tag: [] }, min: '', max: '', sort: 'price:1' });
  let st = fresh(), data = [], updated = 0, failed = 0, facets = [], expanded = {}, lastFocus = null;
  try { st = { ...st, ...JSON.parse(localStorage[SKEY] || '{}') }; st.sel = { ...fresh().sel, ...st.sel }; } catch (_) { /* fresh prefs */ }

  const setFacets = () => {
    buildTags(data);
    const uniq = f => new Set(data.flatMap(f)).size;
    facets = [
      { id: 'cat', label: 'Category', get: x => [x.cat], and: false },
      { id: 'brand', label: 'Brand', get: x => [x.brand], and: false },
      { id: 'tag', label: 'Name contains', get: x => x.tags, and: true },
    ].filter(f => uniq(f.get) > 1);
  };

  // ---------- filtering ----------
  const toksQ = () => st.q.toUpperCase().split(/\s+/).filter(Boolean);
  const matches = (x, skip) => {
    if (st.e === 'ok' && !x.ok) return false;
    if (st.e === 'no' && x.ok) return false;
    if (st.min !== '' && x.price < +st.min) return false;
    if (st.max !== '' && x.price > +st.max) return false;
    const hay = (x.name + ' ' + x.sku + ' ' + x.cat).toUpperCase();
    if (!toksQ().every(w => hay.includes(w))) return false;
    return facets.every(f => {
      if (f.id === skip) return true;
      const s = st.sel[f.id]; if (!s.length) return true;
      const v = f.get(x);
      return f.and ? s.every(t => v.includes(t)) : s.some(t => v.includes(t));
    });
  };
  const view = () => {
    const [k, d] = st.sort.split(':'), dir = +d;
    return data.filter(x => matches(x)).sort((a, b) => ((a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : a.price - b.price) * dir));
  };

  // ---------- render ----------
  const hl = s => { let h = esc(s); toksQ().forEach(w => { h = h.replace(new RegExp(`(${rx(esc(w))})`, 'ig'), '<mark>$1</mark>'); }); return h; };

  const renderRail = () => {
    const ae = root.activeElement, keep = ae?.dataset?.fk, keepId = ae?.id?.startsWith('pm') ? ae.id : '';
    const prices = data.map(x => x.price).filter(Boolean).sort((a, b) => a - b);
    const q = i => nice(prices[Math.floor(prices.length * i)] || 0);
    const cuts = prices.length > 8 ? [q(0.25), q(0.5), q(0.75)] : [];
    const presets = cuts.length ? [[0, cuts[0], `Under ${short(cuts[0])}`], [cuts[0], cuts[1], `${short(cuts[0])} to ${short(cuts[1])}`], [cuts[1], cuts[2], `${short(cuts[1])} to ${short(cuts[2])}`], [cuts[2], '', `Over ${short(cuts[2])}`]] : [];
    let h = '';
    facets.forEach(f => {
      const all = new Map(), now = new Map(), pool = data.filter(x => matches(x, f.id));
      data.forEach(x => f.get(x).forEach(v => all.set(v, (all.get(v) || 0) + 1)));
      pool.forEach(x => f.get(x).forEach(v => now.set(v, (now.get(v) || 0) + 1)));
      const vals = [...all.keys()].sort((a, b) => (now.get(b) || 0) - (now.get(a) || 0) || a.localeCompare(b));
      const picked = st.sel[f.id], limit = expanded[f.id] ? 999 : 7;
      const shown = vals.filter((v, i) => i < limit || picked.includes(v));
      h += `<section class="grp"><h3>${f.label}</h3>` + shown.map(v => `<label class="opt${(now.get(v) || 0) ? '' : ' zero'}"><input type="checkbox" data-fk="${f.id}|${esc(v)}" ${picked.includes(v) ? 'checked' : ''}><span title="${esc(v)}">${esc(v)}</span><em>${now.get(v) || 0}</em></label>`).join('')
        + (vals.length > shown.length ? `<button class="more" data-more="${f.id}">Show ${vals.length - shown.length} more</button>` : expanded[f.id] && vals.length > 7 ? `<button class="more" data-more="${f.id}">Show fewer</button>` : '') + '</section>';
    });
    h += `<section class="grp"><h3>Price (₹)</h3><div class="prices"><input id="pmin" type="number" min="0" placeholder="${prices[0] || 0}" value="${esc(st.min)}" aria-label="Minimum price"><span>to</span><input id="pmax" type="number" min="0" placeholder="${prices.at(-1) || 0}" value="${esc(st.max)}" aria-label="Maximum price"></div>`
      + `<div class="presets">${presets.map(([a, b, l], i) => `<button class="btn${(st.min === String(a || '') && st.max === String(b)) ? ' on' : ''}" data-pre="${i}">${l}</button>`).join('')}</div></section>`;
    put($('rail'), h);
    $('rail').querySelectorAll('[data-pre]').forEach(b => b.onclick = () => { const [a, c] = presets[b.dataset.pre]; const on = st.min === String(a || '') && st.max === String(c); st.min = on ? '' : String(a || ''); st.max = on ? '' : String(c); render(); });
    $('pmin').oninput = e => { st.min = e.target.value; render(); };
    $('pmax').oninput = e => { st.max = e.target.value; render(); };
    if (keep) $('rail').querySelector(`[data-fk="${CSS.escape(keep)}"]`)?.focus();
    if (keepId) $(keepId).focus(); // number inputs have no caret API; focus is enough
  };

  const renderChips = () => {
    const c = [];
    if (st.q) c.push(['q', '', `“${st.q}”`]);
    facets.forEach(f => st.sel[f.id].forEach(v => c.push([f.id, v, v])));
    if (st.min !== '' || st.max !== '') c.push(['price', '', `${st.min !== '' ? inr(+st.min) : '₹0'} to ${st.max !== '' ? inr(+st.max) : 'any'}`]);
    put($('chips'), c.map(([k, v, l], i) => `<button class="chip" data-chip="${i}" aria-label="Remove filter ${esc(l)}">${esc(l)} <b>✕</b></button>`).join('') + (c.length > 1 ? '<button class="clear" id="clr2">Clear all</button>' : ''));
    $('chips').querySelectorAll('[data-chip]').forEach(b => b.onclick = () => {
      const [k, v] = c[b.dataset.chip];
      if (k === 'q') st.q = ''; else if (k === 'price') st.min = st.max = ''; else st.sel[k] = st.sel[k].filter(t => t !== v);
      render();
    });
    const c2 = $('clr2'); if (c2) c2.onclick = clearAll;
  };

  const row = x => `<tr><td class="p"><a href="${esc(x.url)}">${hl(x.name)}</a><small>${hl(x.sku ? 'SKU ' + x.sku : '')}${x.sku ? ' · ' : ''}${esc(x.cat)}</small></td>
    <td class="h"><div class="hi">${x.tags.slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></td>
    <td class="m"><b>${x.price ? inr(x.price) : 'Price n/a'}</b>${x.out ? '<span class="pill w">Out of stock</span>'
      : x.ok ? '<span class="pill y">You can buy</span>' : `<span class="pill x" title="${esc(x.msg)}">Not eligible${x.why && x.why.length < 46 ? ': ' + esc(x.why) : ''}</span>`}</td></tr>`;

  const render = skipRail => {
    const rows = view();
    put($('rows'), rows.map(row).join(''));
    $('empty').hidden = !!rows.length || !data.length;
    if (data.length && !rows.length) { mood('sad'); say('Nothing matches. Try loosening a filter.', 0); } else if (mascots[0]?.dataset.mood === 'sad') { mood('idle'); say(listingName, 0); }
    renderRail();
    renderChips();
    root.querySelectorAll('[data-e]').forEach(b => b.setAttribute('aria-pressed', b.dataset.e === st.e));
    $('sort').value = st.sort;
    const [k, d] = st.sort.split(':');
    root.querySelectorAll('th').forEach(th => { const b = th.querySelector('button'); if (!b) return; b.dataset.k === k ? th.setAttribute('aria-sort', d > 0 ? 'ascending' : 'descending') : th.removeAttribute('aria-sort'); });
    const age = updated ? ` · updated ${Math.max(1, Math.round((Date.now() - updated) / 60000))} min ago` : '';
    put($('meta'), `<span><b>${rows.length}</b> of ${data.length} products${age}</span><span><kbd>/</kbd> search · <kbd>Esc</kbd> close</span>`);
    put($('warn'), failed ? `<p class="warn">${failed} page${failed > 1 ? 's' : ''} failed to load, so some products are missing. Press Refresh to retry.</p>` : '');
    try { localStorage[SKEY] = JSON.stringify(st); } catch (_) { /* ignore */ }
  };

  const skeleton = () => { put($('rows'), Array(8).fill('<tr class="sk"><td><i style="width:60%"></i></td><td class="h"><i style="width:40%"></i></td><td><i style="width:50%;margin-left:auto"></i></td></tr>').join(''));  };

  const load = async force => {
    let c, crawled = false; try { c = JSON.parse(localStorage[key] || 'null'); } catch (_) { /* bad cache */ }
    if (!force && c && Date.now() - c.t < TTL) { data = c.data; updated = c.t; failed = 0; }
    else {
      crawled = true; skeleton(); $('rail').innerHTML = ''; $('empty').hidden = true; mood('busy'); say('Reading the portal for you…', 0);
      const r = await crawl((d, n) => { $('prog').style.transform = `scaleX(${d / n})`; say(`Reading page ${d} of ${n}…`, 0); $('meta').textContent = `Reading page ${d} of ${n}. The portal is slow, so the first load takes about a minute. Next time it is instant.`; });
      data = r.items; failed = r.failed; updated = Date.now();
      if (!failed) try { localStorage[key] = JSON.stringify({ t: updated, data }); } catch (_) { /* quota */ }
      $('prog').style.transform = 'scaleX(0)';
    }
    setFacets();
    if (crawled) { const n = data.filter(x => x.ok).length; mood('happy', 1800); say(failed ? `Some pages failed. Press Refresh to retry.` : `Found ${data.length} products, ${n} you can buy!`); }
    Object.keys(st.sel).forEach(k => { st.sel[k] = st.sel[k].filter(v => data.some(x => (facets.find(f => f.id === k)?.get(x) || []).includes(v))); });
    render();
  };

  const clearAll = () => { st = { ...fresh(), e: 'all', sort: st.sort }; $('q').value = ''; render(); };
  const csv = () => {
    const q = s => `"${String(s).replace(/"/g, '""')}"`;
    const rows = [['Name', 'SKU', 'Category', 'Price', 'Eligible', 'URL'], ...view().map(x => [x.name, x.sku, x.cat, x.price, x.ok ? 'Yes' : 'No', x.url])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' }));
    a.download = 'csd-buddy.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
  };

  // ---------- mascot behaviour ----------
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mascots = [...root.querySelectorAll('.mascot')];
  const TIPS = ['Press / to jump to search.', 'Tap a keyword on the left to narrow things down.', 'Click a column title to sort.', 'Export CSV saves exactly what you see.', 'Switch to "All" to see what is above your limit.'];
  let tip = 0, sayTimer = 0, moodTimer = 0;
  const mood = (m, ms) => { clearTimeout(moodTimer); mascots.forEach(e => { e.dataset.mood = ''; void e.getBoundingClientRect(); e.dataset.mood = m; }); if (ms) moodTimer = setTimeout(() => mood('idle'), ms); };
  const say = (msg, ms = 6000) => { const el = $('say'); el.textContent = msg; clearTimeout(sayTimer); if (ms) sayTimer = setTimeout(() => { el.textContent = listingName; }, ms); };
  let eyeRaf = 0;
  addEventListener('pointermove', ev => {
    if (reduced || eyeRaf) return;
    eyeRaf = requestAnimationFrame(() => {
      eyeRaf = 0;
      mascots.forEach(m => {
        if (m.dataset.mood === 'busy') return;
        const r = m.getBoundingClientRect(), dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120) * 3;
        const look = m.querySelector('.look'); look.setAttribute('transform', m.dataset.mood === 'sad' ? 'translate(0 2.5)' : `translate(${(dx / d * k).toFixed(2)} ${(dy / d * k).toFixed(2)})`);
      });
    });
  });

  // ---------- events ----------
  const open = () => { lastFocus = document.activeElement; $('ov').classList.add('on'); $('q').value = st.q; if (!data.length) load(); else render(); $('q').focus(); };
  const close = () => { $('ov').classList.remove('on'); lastFocus?.focus?.(); };
  $('mas').onclick = () => { mood('happy', 1200); say(TIPS[tip++ % TIPS.length]); };
  $('fab').onclick = open; $('x').onclick = close; $('ref').onclick = () => load(true); $('csv').onclick = csv; $('clr').onclick = clearAll;
  $('q').oninput = e => { st.q = e.target.value; render(); };
  $('sort').onchange = e => { st.sort = e.target.value; render(); };
  $('fbtn').onclick = () => $('body').classList.toggle('fo');
  root.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { st.e = b.dataset.e; render(); });
  root.querySelectorAll('th button').forEach(b => b.onclick = () => { const k = b.dataset.k, [ck, cd] = st.sort.split(':'); st.sort = k + ':' + (ck === k ? -cd : 1); render(); });
  $('rail').addEventListener('change', e => {
    const fk = e.target.dataset.fk; if (!fk) return;
    const [f, ...v] = fk.split('|'), val = v.join('|'), s = st.sel[f];
    st.sel[f] = e.target.checked ? [...s, val] : s.filter(t => t !== val); render();
  });
  $('rail').addEventListener('click', e => { const m = e.target.dataset.more; if (m) { expanded[m] = !expanded[m]; renderRail(); } });
  addEventListener('keydown', e => {
    if (!$('ov').classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === '/' && !['INPUT', 'SELECT'].includes(root.activeElement?.tagName)) { e.preventDefault(); $('q').focus(); }
  });
  window.__csdbHost = host;
})();
