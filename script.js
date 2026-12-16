var SR_EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
/* Shoprise — czysty adres, menu mobilne, pasek szybkiego kontaktu, zgoda na statystyki (Clarity) i formularz (Formspree). */
(() => {
  /* ---------- Czysty adres ----------
     „Przejdź do treści” i „Na górę” prowadzą do #main: bez JS działają jak zwykła kotwica, z JS przewijamy
     i przenosimy fokus, nie dopisując #main do adresu. Kto wejdzie z linku z #main albo ze starym .html
     (np. /sklepy-internetowe.html), zobaczy w pasku czysty adres; strona się nie przeładowuje. */
  const main = document.getElementById('main');
  const path = location.pathname
    .replace(/^\/index(\.html)?$/, '/')
    .replace(/^\/(?!404\.html$)([^/]+)\.html$/, '/$1');
  const hash = location.hash === '#main' ? '' : location.hash;
  if (path !== location.pathname || hash !== location.hash) {
    history.replaceState(history.state, '', path + location.search + hash);
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href="#main"]');
    if (!link || !main || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.scrollTo({ top: 0 }); // płynnie albo od razu, jak każe scroll-behavior (przy ograniczonym ruchu od razu)
    main.setAttribute('tabindex', '-1');
    main.focus({ preventScroll: true });
  });

  /* ---------- Menu ---------- */
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  if (header && header.hasAttribute('data-scrolled')) {
    let was = null;
    const mark = () => { const now = window.scrollY > 24; if (now !== was) { was = now; header.dataset.scrolled = String(now); } };
    window.addEventListener('scroll', mark, { passive: true }); mark();
  }
  const nav = document.getElementById('site-nav');

  if (header && toggle && nav) {
    const label = toggle.querySelector('.menu-toggle-label');
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    const setOpen = (open) => {
      header.dataset.menu = open ? 'open' : 'closed';
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Zamknij' : 'Menu';
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (isOpen() && !header.contains(e.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 64rem)').addEventListener('change', () => setOpen(false));
  }

  /* ---------- Pasek szybkiego kontaktu (tylko telefon) ----------
     Pojawia się, gdy przyciski z nagłówka strony znikną z ekranu,
     i chowa się nad formularzem i stopką, żeby nie zasłaniać kontaktu. */
  const bar = document.querySelector('.quick-bar');
  if (bar && 'IntersectionObserver' in window) {
    const start = document.querySelector('.hero, .page-head');
    const stops = [...document.querySelectorAll('#kontakt, .site-footer')];
    let pastStart = !start;
    const visibleStops = new Set();
    const update = () => {
      bar.dataset.visible = String(pastStart && visibleStops.size === 0);
    };

    if (start) {
      new IntersectionObserver(([entry]) => {
        pastStart = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        update();
      }).observe(start);
    }
    const stopObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleStops.add(entry.target);
        else visibleStops.delete(entry.target);
      });
      update();
    });
    stops.forEach((el) => stopObserver.observe(el));
  }

  /* ---------- Statystyki: Microsoft Clarity ----------
     Clarity wczytuje się u każdego, ale bez zgody działa bez plików cookies (sygnał consentv2: denied):
     każda odsłona dostaje wtedy własny identyfikator i nic nie jest zapisywane w przeglądarce.
     Po „Akceptuję” przechodzi w pełny tryb z cookies. Wybór zapisujemy w localStorage (sr_consent: yes/no),
     żeby nie pytać przy każdej wizycie. „Ustawienia cookies” w stopce otwiera okno ponownie.
     Projekt Clarity: Shoprise (zsgoqmlztc). Polityka: /polityka-prywatnosci. */
  const CLARITY_ID = 'zsgoqmlztc';
  const CONSENT_KEY = 'sr_consent';
  const getConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch (err) { return null; } };
  const saveConsent = (value) => { try { localStorage.setItem(CONSENT_KEY, value); } catch (err) { /* tryb prywatny */ } };
  const tellClarity = (granted) => {
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: granted ? 'granted' : 'denied' });
  };
  const loadClarity = (granted) => {
    if (!window.clarity) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, 'clarity', 'script', CLARITY_ID);
    }
    tellClarity(granted);
  };
  loadClarity(getConsent() === 'yes');

  /* ---------- Meta Pixel (reklamy na Facebooku i Instagramie) ----------
     Wczytuje się dopiero po „Akceptuję”; bez zgody nic do Meta nie wysyłamy. Po „Odrzucam” wycofuje zgodę.
     Zdarzenia: PageView (każda strona), Lead (wysłany formularz albo czat), Contact (klik w telefon lub e-mail).
     Zbiór danych: portfolio Meta „Shoprise”. Puste ID = piksel wyłączony. */
  const META_PIXEL_ID = '1487555372795893';
  const loadPixel = () => {
    if (!META_PIXEL_ID) return;
    if (window.fbq) { window.fbq('consent', 'grant'); return; }
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  };
  const stopPixel = () => { if (window.fbq) window.fbq('consent', 'revoke'); };
  window.srTrack = (event, params) => { if (window.fbq && getConsent() === 'yes') window.fbq('track', event, params || {}); };
  if (getConsent() === 'yes') loadPixel();
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (link) window.srTrack('Contact', { content_name: link.href.startsWith('tel:') ? 'telefon' : 'email' });
  });

  let consentBox = null;
  const openConsent = () => {
    if (consentBox) return;
    consentBox = document.createElement('dialog');
    consentBox.className = 'consent';
    consentBox.setAttribute('aria-labelledby', 'consent-title');
    consentBox.innerHTML =
      '<h2 class="consent-title" id="consent-title" tabindex="-1">' + (SR_EN ? 'Cookies' : 'Pliki cookies') + '</h2>' +
      (SR_EN ? '<p>We use cookies for visit statistics and to measure our ads on Facebook and Instagram (Meta). Details in the <a href="/polityka-prywatnosci">privacy policy</a> (in Polish).</p>' : '<p>Używamy plików cookies do statystyk odwiedzin i&nbsp;mierzenia naszych reklam na Facebooku i&nbsp;Instagramie (Meta). Szczegóły w&nbsp;<a href="/polityka-prywatnosci">polityce prywatności</a>.</p>') +
      '<div class="consent-actions">' +
      '<button type="button" class="btn btn-primary" data-consent="yes">' + (SR_EN ? 'Accept' : 'Akceptuję') + '</button>' +
      '<button type="button" class="btn" data-consent="no">' + (SR_EN ? 'Decline' : 'Odrzucam') + '</button>' +
      '</div>';
    document.body.appendChild(consentBox);
    const close = () => { consentBox.remove(); consentBox = null; };
    consentBox.addEventListener('click', (e) => {
      const choice = e.target.closest('[data-consent]');
      if (!choice) return;
      saveConsent(choice.dataset.consent);
      loadClarity(choice.dataset.consent === 'yes');
      if (choice.dataset.consent === 'yes') loadPixel(); else stopPixel();
      if (consentBox.open && consentBox.close) consentBox.close();
      close();
    });
    consentBox.addEventListener('cancel', () => close()); // Esc zamyka bez wyboru; okno wróci na następnej stronie
    if (typeof consentBox.showModal === 'function') consentBox.showModal();
    else consentBox.setAttribute('open', '');
    consentBox.querySelector('.consent-title').focus();
  };
  if (!getConsent()) openConsent();
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-consent-open]')) openConsent();
  });

  /* ---------- Formularz ---------- */
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.noValidate = true; // walidacja niżej, z komunikatami przy polach
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button.textContent;
  const message = form.querySelector('#f-msg');

  // Przyciski „Zapytaj o wycenę” na podstronach przekazują zakres: ?pakiet=Sklep%20Pro#kontakt
  const pkg = new URLSearchParams(window.location.search).get('pakiet');
  if (pkg && message && !message.value) {
    message.value = SR_EN ? `I am interested in: ${pkg.slice(0, 60)}. ` : `Interesuje mnie zakres „${pkg.slice(0, 60)}”. `;
  }

  const messages = {
    name: SR_EN ? 'Enter your name or company name.' : 'Wpisz imię albo nazwę firmy.',
    contact: SR_EN ? 'Enter an e-mail or phone number so we can reply.' : 'Podaj e-mail albo numer telefonu, żebyśmy mogli odpisać.',
    contactFormat: SR_EN ? 'This does not look like an e-mail or phone number. Check for a missing character.' : 'To nie wygląda na e-mail ani numer telefonu. Sprawdź, czy nie brakuje znaku.',
    message: SR_EN ? 'Tell us in a few words what you sell.' : 'Napisz w kilku słowach, co sprzedajesz.'
  };

  const looksLikeContact = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || v.replace(/\D/g, '').length >= 9;

  const hintId = (field) => (field.getAttribute('aria-describedby') || '')
    .split(' ').filter((id) => id && !id.endsWith('-error')).join(' ');

  const setError = (field, text) => {
    const id = `${field.id}-error`;
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('p');
      el.id = id;
      el.className = 'field-error';
      field.insertAdjacentElement('afterend', el);
    }
    el.textContent = text;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', [hintId(field), id].filter(Boolean).join(' '));
  };

  const clearError = (field) => {
    document.getElementById(`${field.id}-error`)?.remove();
    field.removeAttribute('aria-invalid');
    const rest = hintId(field);
    if (rest) field.setAttribute('aria-describedby', rest);
    else field.removeAttribute('aria-describedby');
  };

  const validate = (field) => {
    const v = field.value.trim();
    if (!v) { setError(field, messages[field.name]); return false; }
    if (field.name === 'contact' && !looksLikeContact(v)) { setError(field, messages.contactFormat); return false; }
    clearError(field);
    return true;
  };

  const setStatus = (state, html) => {
    status.dataset.state = state;
    status.innerHTML = html;
    status.hidden = false;
  };

  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') validate(e.target);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('[required]')];
    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) { invalid[0].focus(); return; }

    button.disabled = true;
    button.textContent = SR_EN ? 'Sending…' : 'Wysyłanie…';
    status.hidden = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      button.textContent = SR_EN ? 'Enquiry sent' : 'Zapytanie wysłane';
      setStatus('ok', SR_EN ? 'Thanks, your enquiry has arrived. We reply within 24 hours.' : 'Dzięki, zapytanie dotarło. Odpiszemy w ciągu 24 godzin.');
      if (window.clarity) window.clarity('event', 'zapytanie_wyslane');
      window.srTrack('Lead', { content_name: 'formularz' });
    } catch (err) {
      button.disabled = false;
      button.textContent = buttonLabel;
      setStatus('error', SR_EN ? 'Could not send the enquiry. Try again or write to <a href="mailto:biuro@shoprise.pl">biuro@shoprise.pl</a>.' : 'Nie udało się wysłać zapytania. Spróbuj jeszcze raz albo napisz na <a href="mailto:biuro@shoprise.pl">biuro@shoprise.pl</a>.');
    }
  });
})();
