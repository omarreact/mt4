/* MT4GreyLabel theme: the few things WordPress needs on top of the HTML site's main.js. No styles of its own. */
(() => {
  const cfg = window.fglWp || {};
  const home = cfg.home || '/';
  // Path of a URL inside the site, e.g. "/about-us/why-choose-us/".
  const sitePath = url => {
    try {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin) return null;
      let p = u.pathname.startsWith(home) ? '/' + u.pathname.slice(home.length) : u.pathname;
      return p.endsWith('/') ? p : p + '/';
    } catch (e) { return null; }
  };

  // Menu state of the current page, as each page of the HTML site writes it (current item, open sub-menu...).
  // Recorded from the HTML site by the theme builder: [region, element number, attribute, value or null].
  const NAV = {"count":[121,102],"routes":{"/":[[0,32,"class","px-3 py-2 text-brand"],[0,81,"class","block px-5 py-3.5 border-b border-white/5 text-brand font-semibold"]],"/about-us/":[[0,64,"aria-current","page"],[0,64,"class","px-3 py-2 text-brand"],[0,118,"class","block px-5 py-3.5 border-b border-white/5 text-brand font-semibold"]],"/about-us/why-choose-us/":[[0,64,"class","px-3 py-2 text-brand"]],"/about-us/testimonials/":[[0,64,"class","px-3 py-2 text-brand"]],"/forex-white-label/":[[0,44,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,49,"aria-current","page"],[0,49,"class","block px-4 py-2 text-brand"],[0,95,"class","flex-1 px-5 py-3.5 text-brand font-semibold"],[0,96,"aria-expanded","true"],[0,97,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,99,"class","bg-white/[0.03] pb-2"],[0,100,"aria-current","page"],[0,100,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-white-label/mt4-white-label/":[[0,44,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,50,"aria-current","page"],[0,50,"class","block px-4 py-2 text-brand"],[0,96,"aria-expanded","true"],[0,97,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,99,"class","bg-white/[0.03] pb-2"],[0,101,"aria-current","page"],[0,101,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-white-label/mt5-white-label/":[[0,44,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,51,"aria-current","page"],[0,51,"class","block px-4 py-2 text-brand"],[0,96,"aria-expanded","true"],[0,97,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,99,"class","bg-white/[0.03] pb-2"],[0,102,"aria-current","page"],[0,102,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-white-label/pricing/":[[0,44,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,52,"aria-current","page"],[0,52,"class","block px-4 py-2 text-brand"],[0,96,"aria-expanded","true"],[0,97,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,99,"class","bg-white/[0.03] pb-2"],[0,103,"aria-current","page"],[0,103,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-white-label/vs-grey-label/":[[0,44,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,96,"aria-expanded","true"],[0,97,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,99,"class","bg-white/[0.03] pb-2"]],"/forex-grey-label/":[[0,34,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,39,"aria-current","page"],[0,39,"class","block px-4 py-2 text-brand"],[0,84,"class","flex-1 px-5 py-3.5 text-brand font-semibold"],[0,85,"aria-expanded","true"],[0,86,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,88,"class","bg-white/[0.03] pb-2"],[0,89,"aria-current","page"],[0,89,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-grey-label/mt4-grey-label/":[[0,34,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,40,"aria-current","page"],[0,40,"class","block px-4 py-2 text-brand"],[0,85,"aria-expanded","true"],[0,86,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,88,"class","bg-white/[0.03] pb-2"],[0,90,"aria-current","page"],[0,90,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-grey-label/mt5-grey-label/":[[0,34,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,41,"aria-current","page"],[0,41,"class","block px-4 py-2 text-brand"],[0,85,"aria-expanded","true"],[0,86,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,88,"class","bg-white/[0.03] pb-2"],[0,91,"aria-current","page"],[0,91,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-grey-label/pricing/":[[0,34,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,42,"aria-current","page"],[0,42,"class","block px-4 py-2 text-brand"],[0,85,"aria-expanded","true"],[0,86,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,88,"class","bg-white/[0.03] pb-2"],[0,92,"aria-current","page"],[0,92,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-grey-label/upgrade-to-admin/":[[0,34,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,85,"aria-expanded","true"],[0,86,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,88,"class","bg-white/[0.03] pb-2"]],"/mt-admin-license/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,59,"aria-current","page"],[0,59,"class","block px-4 py-2 text-brand"],[0,107,"aria-expanded","true"],[0,108,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,110,"class","bg-white/[0.03] pb-2"],[0,111,"aria-current","page"],[0,111,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/mt-admin-license/mt4-admin/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/mt-admin-license/mt5-admin/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-broker-turnkey/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,60,"aria-current","page"],[0,60,"class","block px-4 py-2 text-brand"],[0,106,"class","flex-1 px-5 py-3.5 text-brand font-semibold"],[0,107,"aria-expanded","true"],[0,108,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,110,"class","bg-white/[0.03] pb-2"],[0,112,"aria-current","page"],[0,112,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-broker-turnkey/packages/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,107,"aria-expanded","true"],[0,108,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,110,"class","bg-white/[0.03] pb-2"]],"/forex-broker-turnkey/how-it-works/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,61,"aria-current","page"],[0,61,"class","block px-4 py-2 text-brand"],[0,107,"aria-expanded","true"],[0,108,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,110,"class","bg-white/[0.03] pb-2"],[0,113,"aria-current","page"],[0,113,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-liquidity/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,63,"aria-current","page"],[0,63,"class","block px-4 py-2 text-brand"],[0,107,"aria-expanded","true"],[0,108,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,110,"class","bg-white/[0.03] pb-2"],[0,115,"aria-current","page"],[0,115,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-liquidity/a-book-b-book/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-liquidity/liquidity-bridge/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-liquidity/prime-of-prime/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-crm/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"],[0,62,"aria-current","page"],[0,62,"class","block px-4 py-2 text-brand"],[0,107,"aria-expanded","true"],[0,108,"class","w-4 h-4 transition-transform duration-300 rotate-180"],[0,110,"class","bg-white/[0.03] pb-2"],[0,114,"aria-current","page"],[0,114,"class","block pl-9 pr-5 py-3 text-sm text-brand font-semibold hover:text-white"]],"/forex-crm/traders-room/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-crm/ib-portal/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-crm/back-office/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-crm/kyc/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/forex-crm/payments-automation/":[[0,54,"class","px-3 py-2 text-brand inline-flex items-center gap-1"]],"/trading-platforms/":[[0,116,"class","block px-5 py-3.5 border-b border-white/5 text-brand font-semibold"]],"/pricing/":[[0,65,"aria-current","page"],[0,65,"class","px-3 py-2 text-brand"],[0,117,"class","block px-5 py-3.5 border-b border-white/5 text-brand font-semibold"]],"/contact/":[[0,66,"aria-current","page"],[0,66,"class","px-3 py-2 text-brand"],[0,119,"class","block px-5 py-3.5 border-b border-white/5 text-brand font-semibold"]]}};
  const REGIONS = ["body > .wp-site-blocks > a[href=\"#main\"], #site-header, .wp-site-blocks > div.hidden.lg\\:block", ".wp-site-blocks > footer, #back-top"];
  const here = sitePath(location.href) || '/';
  const changes = NAV.routes[here];
  if (changes) {
    const lists = REGIONS.map(sel => {
      const out = [];
      document.querySelectorAll(sel).forEach(n => { out.push(n, ...n.querySelectorAll('*')); });
      return out;
    });
    if (lists.every((l, i) => l.length === NAV.count[i])) {
      changes.forEach(([r, i, name, value]) => {
        const el = lists[r][i];
        if (value === null) el.removeAttribute(name); else el.setAttribute(name, value);
      });
    }
  }

  // Logged in: the WordPress toolbar sits on top of the page, so the sticky header starts below it.
  const header = document.querySelector("#site-header");
  const bar = document.getElementById('wpadminbar');
  if (header && bar) {
    const place = () => { header.style.top = getComputedStyle(bar).position === 'fixed' ? bar.offsetHeight + 'px' : ''; };
    place();
    addEventListener('resize', place);
  }
})();

/* Sitemap page: the filter box, as on the HTML site's /sitemap/ page. */
(() => {
  const input = document.querySelector('[data-sm-filter]');
  if (!input) return;
  const cols = document.querySelectorAll('.sm-col');
  const status = document.querySelector('[data-sm-status]');
  const empty = document.querySelector('[data-sm-empty]');
  const total = document.querySelectorAll('.sm-list li').length;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    cols.forEach(col => {
      let n = 0;
      col.querySelectorAll('li').forEach(li => {
        const ok = !q || li.textContent.toLowerCase().includes(q);
        li.hidden = !ok;
        if (ok) { n++; shown++; }
      });
      col.hidden = !n;
    });
    if (status) status.textContent = q ? shown + ' of ' + total + ' pages' : '';
    if (empty) empty.hidden = !!shown || !q;
  });
})();
