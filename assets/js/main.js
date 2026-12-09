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
    const fields = () => [...form.querySelectorAll('input, select, textarea')].filter((el) => el.type !== 'hidden' && el.type !== 'submit');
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
      if (btn) { btn.disabled = true; btn.classList.add('opacity-60', 'cursor-not-allowed'); }
      window.setTimeout(() => {
        form.reset();
        if (btn) { btn.disabled = false; btn.classList.remove('opacity-60', 'cursor-not-allowed'); }
        if (ok) { ok.classList.remove('hidden'); ok.setAttribute('role', 'status'); }
      }, 600);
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
  const copies = [
    {
      title: 'MT4 Grey Label<br />broker tech to<br /><span class="text-brand">go live in 2 days</span>',
      text: "You've got the clients and the plan. We put your brand on MetaTrader with CRM, liquidity and payments already connected."
    },
    {
      title: 'Secure stack<br />for every<br /><span class="text-brand">new broker</span>',
      text: 'One forex technology provider — platform, CRM, bridge and payments configured, tested and supported together.'
    },
    {
      title: 'Best trading<br />tools for your<br /><span class="text-brand">broker brand</span>',
      text: 'Branded terminals on desktop, web and mobile. Grow from grey label to admin license without a rebuild.'
    }
  ];
  let idx = 0;
  const copyRoot = document.getElementById('hero-copy');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(i) {
    if (!slides.length) return;
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('active', n === idx));
    if (copyRoot && copies[idx]) {
      const h1 = copyRoot.querySelector('h1');
      const p = copyRoot.querySelector('p');
      if (h1) h1.innerHTML = copies[idx].title;
      if (p) p.textContent = copies[idx].text;
    }
  }

  document.getElementById('hero-next')?.addEventListener('click', () => show(idx + 1));
  document.getElementById('hero-prev')?.addEventListener('click', () => show(idx - 1));
  if (!reduce) setInterval(() => show(idx + 1), 6500);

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
