/* Shoprise — ruch strony głównej: zwijany nagłówek, wejścia sekcji, odblask szkła za kursorem,
   okno sklepu prostujące się przy przewijaniu, liczniki. Bez bibliotek; przy ograniczonym ruchu zostają tylko stany końcowe. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const header = document.querySelector('.site-header');
  const win = document.querySelector('.window');
  const stage = document.querySelector('.stage');
  const drift = [...document.querySelectorAll('[data-drift]')];

  /* Jeden odczyt przewinięcia na klatkę: nagłówek, okno w hero i lekka paralaksa */
  let ticking = false;
  const frame = () => {
    ticking = false;
    const y = window.scrollY;
    if (header) header.dataset.scrolled = String(y > 24);
    if (reduce) return;
    const vh = window.innerHeight;
    if (win && stage) {
      const r = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.85)));
      win.style.setProperty('--p', p.toFixed(3));
    }
    for (const el of drift) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const mid = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.setProperty('--py', (mid * Number(el.dataset.drift)).toFixed(1));
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  frame();

  /* Wejścia: element dostaje .in, gdy wjedzie na ekran; liczniki ruszają razem z nim */
  const count = (el) => {
    const to = Number(el.dataset.count);
    const dec = Number(el.dataset.dec || 0);
    const fmt = (v) => v.toFixed(dec).replace('.', ',');
    if (reduce) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const dur = 1300;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(to * (1 - Math.pow(1 - k, 4)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const targets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(count);
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach((el) => io.observe(el));
    /* liczniki poza blokami z wejściem (plakietki w hero) */
    const solo = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) { count(e.target); solo.unobserve(e.target); } }
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach((el) => { if (!el.closest('[data-reveal]')) solo.observe(el); });
  } else {
    targets.forEach((el) => el.classList.add('in'));
  }

  /* Odblask na szkle idzie za kursorem (tylko mysz) */
  if (fine) {
    document.addEventListener('pointermove', (e) => {
      const g = e.target.closest && e.target.closest('.glass');
      if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
      g.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    }, { passive: true });
  }
})();
