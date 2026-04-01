/* POLIS — script.js */
document.addEventListener('DOMContentLoaded', () => {

  /* ── THEME TOGGLE (default: light; dark on demand) ── */
  const html  = document.documentElement;
  const saved = localStorage.getItem('polis-theme');
  if (saved) html.setAttribute('data-theme', saved);

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? null : 'dark';
      if (next) html.setAttribute('data-theme', next);
      else       html.removeAttribute('data-theme');
      localStorage.setItem('polis-theme', next || 'light');
    });
  });

  /* ── NAV SCROLL ── */
  const nav = document.querySelector('nav');
  const tick = () => nav?.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', tick, { passive: true });
  tick();

  /* ── ACTIVE NAV LINK ── */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html'))
      link.classList.add('active');
  });

  /* ── MOBILE MENU ── */
  const toggle     = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
    document.body.style.overflow = mobileMenu?.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle?.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ── COUNTER ANIMATION ── */
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur    = 1600;
      const start  = performance.now();
      const tick   = now => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

  /* ── TABS ── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-tabs]');
      const key   = btn.dataset.tab;
      group?.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      group?.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === key));
    });
  });

  /* ── MARQUEE — smooth seamless loop ── */
  document.querySelectorAll('.marquee').forEach(m => {
    m.innerHTML += m.innerHTML;
    m.offsetWidth; // force reflow
    m.classList.add('is-ready');
  });

  /* ── FELLOWS EMAIL REVEAL (1 second hover) ── */
  document.querySelectorAll('.fellow-card[data-email]').forEach(card => {
    const nameEl = card.querySelector('.fellow-name');
    if (!nameEl) return;
    const email   = card.dataset.email;
    const origTxt = nameEl.textContent.trim();
    let timer = null;

    card.addEventListener('mouseenter', () => {
      timer = setTimeout(() => {
        nameEl.textContent = email;
        nameEl.classList.add('showing-email');
      }, 1000);
    });
    card.addEventListener('mouseleave', () => {
      clearTimeout(timer);
      nameEl.textContent = origTxt;
      nameEl.classList.remove('showing-email');
    });
  });

});
