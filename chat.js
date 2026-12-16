/* Shoprise — wisząca ikona kontaktu. Wstawia przycisk z futrzanym dymkiem i krótki formularz;
   zapytanie idzie na ten sam adres co duży formularz kontaktowy (Formspree). */
(() => {
  const ENDPOINT = 'https://formspree.io/f/mlgqnnkg';
  const EN = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const T = EN ? {
    open: 'Write to us', close: 'Close', title: 'Tell us what you sell', lead: 'We reply within 24 hours.',
    contact: 'E-mail or phone', msg: 'Message', send: 'Send enquiry', alt: 'or call: ',
    empty: 'Add your contact details and a short message.', sending: 'Sending…',
    ok: 'Sent. We will get back to you within 24 hours.', err: 'Could not send. Call +48 730 329 052 or write to biuro@shoprise.pl.'
  } : {
    open: 'Napisz do nas', close: 'Zamknij', title: 'Napisz, co sprzedajesz', lead: 'Odpowiadamy w ciągu 24 godzin.',
    contact: 'E-mail lub telefon', msg: 'Wiadomość', send: 'Wyślij zapytanie', alt: 'albo zadzwoń: ',
    empty: 'Podaj kontakt i napisz, o co chodzi.', sending: 'Wysyłam…',
    ok: 'Wysłane. Odezwiemy się w ciągu 24 godzin.', err: 'Nie udało się wysłać. Zadzwoń pod 730 329 052 albo napisz na biuro@shoprise.pl.'
  };
  const src = document.currentScript && document.currentScript.src;
  const root = src ? new URL('.', src).pathname : '/';
  const ICON = root + 'assets/futro/dymek-192.webp';
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = root + 'chat.css?v=20261214-3'; document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.className = 'chat-launch'; btn.type = 'button';
  btn.setAttribute('aria-label', T.open); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'chat-panel');
  btn.innerHTML = '<img src="' + ICON + '" alt="" width="68" height="68">';
  const panel = document.createElement('div');
  panel.className = 'chat-panel'; panel.id = 'chat-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', 'chat-title');
  panel.innerHTML =
    '<button class="chat-close" type="button" aria-label="' + T.close + '">×</button>' +
    '<h2 id="chat-title">' + T.title + '</h2>' +
    '<p>' + T.lead + '</p>' +
    '<form novalidate>' +
    '<label for="chat-contact">' + T.contact + '</label><input id="chat-contact" name="kontakt" type="text" autocomplete="email" required>' +
    '<label for="chat-msg">' + T.msg + '</label><textarea id="chat-msg" name="wiadomosc" required></textarea>' +
    '<input class="chat-hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<input type="hidden" name="zrodlo" value="Ikona kontaktu">' +
    '<button class="chat-send" type="submit">' + T.send + '</button>' +
    '<p class="chat-status" role="status" aria-live="polite"></p>' +
    '</form>' +
    '<p class="chat-alt">' + T.alt + '<a href="tel:+48730329052">730 329 052</a></p>';
  document.body.append(btn, panel);
  const form = panel.querySelector('form'); const status = panel.querySelector('.chat-status'); const send = panel.querySelector('.chat-send');
  const open = (v) => { panel.hidden = !v; btn.setAttribute('aria-expanded', String(v)); if (v) panel.querySelector('#chat-contact').focus(); else btn.focus(); };
  btn.addEventListener('click', () => open(panel.hidden));
  panel.querySelector('.chat-close').addEventListener('click', () => open(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) open(false); });
  const say = (kind, text) => { status.dataset.kind = kind; status.textContent = text; };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const contact = form.kontakt.value.trim(); const msg = form.wiadomosc.value.trim();
    if (!contact || !msg) { say('err', T.empty); (contact ? form.wiadomosc : form.kontakt).focus(); return; }
    const data = new FormData(form); data.append('strona', location.pathname);
    send.disabled = true; say('', T.sending);
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset(); say('ok', T.ok);
      if (window.srTrack) window.srTrack('Lead', { content_name: 'czat' });
    } catch (err) {
      say('err', T.err);
    } finally { send.disabled = false; }
  });
})();
