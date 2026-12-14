/* Shoprise — ruch strony głównej: zwijany nagłówek, wejścia sekcji, odblask szkła za kursorem,
   okno sklepu prostujące się przy przewijaniu, liczniki. Bez bibliotek; przy ograniczonym ruchu zostają tylko stany końcowe. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const header = document.querySelector('.site-header');
  const win = document.querySelector('.window');
  const stage = document.querySelector('.stage');
  const drift = [...document.querySelectorAll('[data-drift]')];
  const kasa = document.querySelector('.kasa');
  const track = kasa && kasa.querySelector('.belt-track');
  const rubber = kasa && kasa.querySelector('.belt-rubber');
  const items = track ? [...track.children] : [];
  const pinned = window.matchMedia('(min-width: 56rem) and (prefers-reduced-motion: no-preference)');
  let onIdx = -1;

  /* Nagłówek: stan zmienia się tylko przy przekroczeniu progu, bez pracy na każdej klatce */
  let scrolled = null;
  const onScroll = () => {
    const now = window.scrollY > 24;
    if (now !== scrolled && header) { scrolled = now; header.dataset.scrolled = String(now); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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

  /* Klawiatura: fokus na linku przedmiotu poza ekranem przewija taśmę do niego */
  if (track) track.addEventListener('focusin', (e) => {
    if (!pinned.matches) return;
    const i = items.indexOf(e.target.closest('.item'));
    if (i < 0 || i === onIdx) return;
    const top = kasa.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / (items.length - 1)) * (kasa.offsetHeight - window.innerHeight) });
  });

  /* Film z taśmą: przy ograniczonym ruchu stoi na pierwszej klatce */
  const loop = document.querySelector('.belt-loop');
  if (loop && reduce) { loop.removeAttribute('autoplay'); loop.pause(); }
  else if (loop) {
    loop.muted = true; loop.defaultMuted = true; loop.playsInline = true;
    const go = () => { if (loop.paused) { const p = loop.play(); if (p && p.catch) p.catch(() => {}); } };
    go();
    ['loadeddata', 'canplay'].forEach((ev) => loop.addEventListener(ev, go));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
    window.addEventListener('pageshow', go);
    ['pointerdown', 'touchstart', 'scroll', 'keydown'].forEach((ev) => window.addEventListener(ev, go, { once: true, passive: true }));
  }

  /* Film gra tylko wtedy, gdy go widać */
  if (loop && !reduce && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) { const p = loop.play(); if (p && p.catch) p.catch(() => {}); } else loop.pause(); }); }, { rootMargin: '120px' }).observe(loop);
  }
})();
