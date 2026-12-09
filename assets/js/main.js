(function () {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  const backTop = document.getElementById('back-top');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (toggle && menu) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      const closed = menu.classList.toggle('hidden');
      toggle.setAttribute('aria-expanded', closed ? 'false' : 'true');
    });
    menu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menu.classList.add('hidden');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-msub] > div > button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      btn.querySelector('svg').classList.toggle('rotate-180', !open);
      if (panel) panel.classList.toggle('hidden', open);
    });
  });

  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 40) header.classList.add('shadow-lg');
      else header.classList.remove('shadow-lg');
    }
    if (backTop) {
      if (window.scrollY > 500) {
        backTop.classList.remove('hidden');
        backTop.classList.add('flex');
      } else {
        backTop.classList.add('hidden');
        backTop.classList.remove('flex');
      }
    }
  });

  if (backTop) {
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  }

  const reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const delay = e.target.getAttribute('data-delay') || 0;
          setTimeout(() => e.target.classList.add('visible'), Number(delay));
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  }

  const faqButtons = [];
  document.querySelectorAll('[data-faq]').forEach((item) => {
    const btn = item.querySelector('.faq-btn');
    const panel = item.querySelector('.faq-panel');
    if (!btn || !panel) return;
    faqButtons.push(btn);
    btn.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('[data-faq].open').forEach((o) => {
        o.classList.remove('open');
        o.querySelector('.faq-panel')?.classList.add('hidden');
        o.querySelector('.faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        panel.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
    btn.addEventListener('keydown', (ev) => {
      const i = faqButtons.indexOf(btn);
      let next = -1;
      if (ev.key === 'ArrowDown') next = Math.min(i + 1, faqButtons.length - 1);
      else if (ev.key === 'ArrowUp') next = Math.max(i - 1, 0);
      else if (ev.key === 'Home') next = 0;
      else if (ev.key === 'End') next = faqButtons.length - 1;
      if (next >= 0 && next !== i) {
        ev.preventDefault();
        faqButtons[next].focus();
      }
    });
  });

  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = Number(el.getAttribute('data-counter'));
        let n = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const t = setInterval(() => {
          n += step;
          if (n >= target) { n = target; clearInterval(t); }
          el.textContent = n;
        }, 30);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => cio.observe(c));
  } else {
    counters.forEach((el) => { el.textContent = el.getAttribute('data-counter') || '0'; });
  }

  const ticker = document.getElementById('ticker');
  if (ticker) ticker.innerHTML = ticker.innerHTML + ticker.innerHTML;

  function fieldMessage(el) {
    const v = el.validity;
    const label = (el.labels && el.labels[0] ? el.labels[0].textContent : el.name || 'This field').replace('*', '').trim();
    if (v.valueMissing) return el.type === 'checkbox' ? 'Please tick this box to continue.' : (el.tagName === 'SELECT' ? 'Please choose an option.' : label + ' is required.');
    if (v.typeMismatch && el.type === 'email') return 'Enter a valid email address.';
    if (v.patternMismatch || v.typeMismatch) return 'Check the format of ' + label.toLowerCase() + '.';
    if (v.tooShort) return label + ' is too short.';
    return 'Please check this field.';
  }

  function anchorOf(el) {
    if (el.type === 'checkbox') return el.closest('div, label') || el;
    return el.closest('label, .field') || el;
  }

  function setError(el, msg) {
    clearError(el);
    el.setAttribute('aria-invalid', 'true');
    el.classList.add('border-red-400');
    const p = document.createElement('p');
    p.className = 'field-error mt-1 text-xs text-red-300';
    p.id = (el.id || el.name || 'f') + '-error';
    p.textContent = msg;
    el.setAttribute('aria-describedby', p.id);
    anchorOf(el).insertAdjacentElement('afterend', p);
  }

  function clearError(el) {
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-describedby');
    el.classList.remove('border-red-400');
    const n = anchorOf(el).nextElementSibling;
    if (n && n.classList.contains('field-error')) n.remove();
  }

  function bindForm(form) {
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    form.noValidate = true;
    if (!form.querySelector('[name="website"]')) {
      const trap = document.createElement('div');
      trap.setAttribute('aria-hidden', 'true');
      trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden';
      trap.innerHTML = '<label>Leave this field empty<input type="text" name="website" tabindex="-1" autocomplete="off" /></label>';
      form.appendChild(trap);
    }
    const fields = () => [...form.querySelectorAll('input, select, textarea')].filter((el) => el.type !== 'hidden' && el.type !== 'submit' && el.name !== 'website');
    fields().forEach((el) => {
      const evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => { if (el.getAttribute('aria-invalid')) clearError(el); });
      el.addEventListener('blur', () => { if (el.value && !el.checkValidity()) setError(el, fieldMessage(el)); });
    });
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const ok = form.querySelector('.form-success');
      if (ok) { ok.classList.add('hidden'); ok.removeAttribute('role'); }
      let first = null;
      fields().forEach((el) => {
        if (!el.checkValidity()) {
          setError(el, fieldMessage(el));
          first = first || el;
        } else {
          clearError(el);
        }
      });
      if (first) { first.focus(); return; }
      const btn = form.querySelector('button[type="submit"]');
      const label = btn ? btn.textContent : '';
      const busy = (on) => {
        if (!btn) return;
        btn.disabled = on;
        btn.classList.toggle('opacity-60', on);
        btn.classList.toggle('cursor-not-allowed', on);
        btn.textContent = on ? 'Sending…' : label;
      };
      let err = form.querySelector('.form-error');
      if (!err) {
        err = document.createElement('p');
        err.className = 'form-error hidden mt-4 text-red-400 text-sm font-semibold sm:col-span-2';
        err.setAttribute('role', 'alert');
        (ok ? ok.parentNode : form).appendChild(err);
      }
      err.classList.add('hidden');
      const payload = { form: form.id };
      new FormData(form).forEach((v, k) => { payload[k] = typeof v === 'string' ? v : ''; });
      const box = form.querySelector('input[type="checkbox"][name="consent"]');
      if (box) payload.consent = box.checked;
      busy(true);
      fetch(window.MT4_FORM_ENDPOINT || '/api/send/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then((r) => r.json().catch(() => ({})).then((data) => ({ status: r.status, data })))
        .then(({ status, data }) => {
          if (data && data.ok) {
            form.reset();
            if (ok) { ok.classList.remove('hidden'); ok.setAttribute('role', 'status'); }
            return;
          }
          if (data && data.errors) {
            let firstBad = null;
            Object.keys(data.errors).forEach((name) => {
              const el = form.elements[name];
              if (el) { setError(el, data.errors[name]); firstBad = firstBad || el; }
            });
            if (firstBad) { firstBad.focus(); return; }
          }
          err.textContent = status === 429
            ? 'Too many attempts. Please wait a few minutes and try again.'
            : 'We could not send your message right now. Please try again in a moment.';
          err.classList.remove('hidden');
        })
        .catch(() => {
          err.textContent = 'We could not reach the server. Check your connection and try again.';
          err.classList.remove('hidden');
        })
        .finally(() => busy(false));
    });
  }
  ['quote-form', 'contact-form', 'home-subscribe', 'subscribe-form'].forEach((id) => bindForm(document.getElementById(id)));
  document.querySelectorAll('form[data-validate]').forEach(bindForm);

  document.querySelectorAll('.tab-set').forEach((root) => {
    const btns = root.querySelectorAll('.tab-btn');
    const panels = root.querySelectorAll('.tab-panel');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tab');
        btns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.classList.toggle('bg-brand', on);
          b.classList.toggle('text-navy-deep', on);
          b.classList.toggle('bg-white/5', !on);
          b.classList.toggle('border', !on);
          b.classList.toggle('border-white/10', !on);
          b.classList.toggle('text-white/80', !on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel') === id));
      });
    });
  });

  const tabBtns = [...document.querySelectorAll('.tab-btn')].filter((b) => !b.closest('.tab-set'));
  const panels = [...document.querySelectorAll('.tab-panel')].filter((p) => !p.closest('.tab-set'));
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => {
        b.classList.remove('active', 'bg-brand', 'text-navy-deep');
        b.classList.add('bg-white/5', 'border', 'border-white/10', 'text-white/80');
      });
      btn.classList.add('active', 'bg-brand', 'text-navy-deep');
      btn.classList.remove('bg-white/5', 'border', 'border-white/10', 'text-white/80');
      panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel') === id));
    });
  });
})();

(function () {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  if (!slides.length) return;
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  const stage = document.querySelector('.hero-section');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DURATION = 7000;
  let idx = 0;
  let timer = null;
  let paused = false;

  function show(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.classList.toggle('active', n === idx);
      s.setAttribute('aria-hidden', n === idx ? 'false' : 'true');
      s.querySelectorAll('a').forEach((a) => (a.tabIndex = n === idx ? 0 : -1));
    });
    dots.forEach((d, n) => {
      d.classList.remove('active');
      if (n === idx) { void d.offsetWidth; d.classList.add('active'); }
      d.setAttribute('aria-current', n === idx ? 'true' : 'false');
    });
    restart();
  }
  function restart() {
    clearTimeout(timer);
    if (reduce || paused) return;
    timer = setTimeout(() => show(idx + 1), DURATION);
  }

  document.getElementById('hero-next')?.addEventListener('click', () => show(idx + 1));
  document.getElementById('hero-prev')?.addEventListener('click', () => show(idx - 1));
  dots.forEach((d) => d.addEventListener('click', () => show(Number(d.dataset.go))));
  if (stage) {
    const pause = (v) => { paused = v; stage.classList.toggle('hero-paused', v); v ? clearTimeout(timer) : restart(); };
    stage.addEventListener('mouseenter', () => pause(true));
    stage.addEventListener('mouseleave', () => pause(false));
    stage.addEventListener('focusin', () => pause(true));
    stage.addEventListener('focusout', () => pause(false));
    let x0 = null;
    stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  }
  document.addEventListener('visibilitychange', () => { document.hidden ? clearTimeout(timer) : restart(); });
  show(0);

  ['mq1', 'mq2'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = el.innerHTML + el.innerHTML;
  });

  const bars = document.querySelectorAll('.progress-fill');
  if (bars.length && 'IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const w = e.target.getAttribute('data-width') || '0%';
        e.target.style.width = w;
        io.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    bars.forEach((b) => io.observe(b));
  } else {
    bars.forEach((b) => { b.style.width = b.getAttribute('data-width') || '0%'; });
  }
})();


/* ---------- Motion layer ---------- */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.classList.add('motion');
  const main = document.getElementById('main') || document.querySelector('main');
  const header = document.getElementById('site-header');
  const menu = document.getElementById('mobile-menu');

  // Scroll progress bar
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // Banner images: Ken Burns + parallax
  const first = main && main.querySelector(':scope > section');
  const kb = first ? Array.from(first.querySelectorAll('img')).filter((i) => {
    const c = i.className || '';
    return /absolute/.test(c) && /object-cover/.test(c);
  }) : [];
  kb.forEach((i) => i.setAttribute('data-kb', ''));

  // Auto-assign reveal variants
  const seen = new Set();
  function tag(el, variant, delay) {
    if (!el || seen.has(el) || el.classList.contains('reveal') || el.closest('.reveal')) return;
    if (el.closest('header, #mobile-menu, .hero-slide, [data-kb]') || /translate|absolute|fixed/.test(el.className || '')) return;
    seen.add(el);
    el.classList.add('rv', 'rv-' + variant);
    if (delay) el.setAttribute('data-rv-delay', String(delay));
  }
  if (main) {
    main.querySelectorAll('section').forEach((sec) => {
      sec.querySelectorAll(':scope h1, :scope h2, :scope h3.text-3xl, :scope .section-eyebrow').forEach((h) => {
        if (!h.closest('.grid > *')) tag(h, 'up');
      });
      sec.querySelectorAll('.grid').forEach((g) => {
        const kids = Array.from(g.children);
        const split = kids.length === 2 && /(?:^|\s)(?:lg|xl|md):grid-cols-2/.test(g.className);
        kids.forEach((k, i) => {
          if (split) tag(k, i === 0 ? 'left' : 'right');
          else tag(k, 'up', Math.min(i % 4, 3) * 90);
        });
      });
      sec.querySelectorAll(':scope > div > p, :scope > div > div > p, :scope .container > p, :scope ul.space-y-3, :scope form, :scope table').forEach((p) => {
        if (!p.closest('.grid > *')) tag(p, 'up');
      });
      sec.querySelectorAll(':scope a[class*="bg-brand"], :scope a[class*="border-white"]').forEach((a) => {
        if (!a.closest('.grid > *, .rv')) tag(a, 'fade');
      });
    });
    const footer = document.querySelector('footer');
    if (footer) footer.querySelectorAll('.grid > *').forEach((k, i) => tag(k, 'up', Math.min(i, 3) * 90));
  }

  const targets = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        setTimeout(() => el.classList.add('rv-in'), Number(el.getAttribute('data-rv-delay') || 0));
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('rv-in'));
  }
  // Safety net: nothing may stay hidden if the observer never fires (print, hidden tab, odd embeds)
  window.addEventListener('beforeprint', () => targets.forEach((el) => el.classList.add('rv-in')));
  setTimeout(() => {
    targets.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('rv-in');
    });
  }, 2500);

  // Scroll-linked: progress bar, parallax, header hide/show
  let lastY = window.scrollY, ticking = false;
  const wide = window.matchMedia('(min-width: 768px)');
  function frame() {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    if (wide.matches && y < window.innerHeight * 1.2) kb.forEach((i) => { i.style.translate = '0 ' + (y * 0.18).toFixed(1) + 'px'; });
    if (header) {
      const menuOpen = menu && !menu.classList.contains('hidden');
      const down = y > lastY + 6, up = y < lastY - 6;
      if (y < 160 || up || menuOpen) header.classList.remove('header-hidden');
      else if (down) header.classList.add('header-hidden');
    }
    if (Math.abs(y - lastY) > 6) lastY = y;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener('resize', frame);
  frame();
})();
