(function () {
  // Hero slider
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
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

  function show(i) {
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
  setInterval(() => show(idx + 1), 6500);

  // Market tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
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

  // Duplicate marquees for seamless loop
  ['mq1', 'mq2'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = el.innerHTML + el.innerHTML;
  });

  // Progress bars when visible
  const bars = document.querySelectorAll('.progress-fill');
  if (bars.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const w = e.target.getAttribute('data-width') || '0%';
        e.target.style.width = w;
        io.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    bars.forEach((b) => io.observe(b));
  }

  // Home subscribe form
  const sub = document.getElementById('home-subscribe');
  if (sub) {
    sub.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (!sub.checkValidity()) { sub.reportValidity(); return; }
      sub.querySelector('.form-success')?.classList.remove('hidden');
      sub.reset();
    });
  }
})();
