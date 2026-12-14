/* Shoprise — wisząca ikona kontaktu. Wstawia przycisk z futrzanym dymkiem i krótki formularz;
   zapytanie idzie na ten sam adres co duży formularz kontaktowy (Formspree). */
(() => {
  const ENDPOINT = 'https://formspree.io/f/mlgqnnkg';
  const src = document.currentScript && document.currentScript.src;
  const root = src ? new URL('.', src).pathname : '/';
  const ICON = root + 'assets/futro/dymek-192.webp';
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = root + 'chat.css?v=20261214-3'; document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.className = 'chat-launch'; btn.type = 'button';
  btn.setAttribute('aria-label', 'Napisz do nas'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'chat-panel');
  btn.innerHTML = '<img src="' + ICON + '" alt="" width="68" height="68">';
  const panel = document.createElement('div');
  panel.className = 'chat-panel'; panel.id = 'chat-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', 'chat-title');
  panel.innerHTML =
    '<button class="chat-close" type="button" aria-label="Zamknij">×</button>' +
    '<h2 id="chat-title">Napisz, co sprzedajesz</h2>' +
    '<p>Odpowiadamy w ciągu 24 godzin.</p>' +
    '<form novalidate>' +
    '<label for="chat-contact">E-mail lub telefon</label><input id="chat-contact" name="kontakt" type="text" autocomplete="email" required>' +
    '<label for="chat-msg">Wiadomość</label><textarea id="chat-msg" name="wiadomosc" required></textarea>' +
    '<input class="chat-hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<input type="hidden" name="zrodlo" value="Ikona kontaktu">' +
    '<button class="chat-send" type="submit">Wyślij zapytanie</button>' +
    '<p class="chat-status" role="status" aria-live="polite"></p>' +
    '</form>' +
    '<p class="chat-alt">albo zadzwoń: <a href="tel:+48730329052">730 329 052</a></p>';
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
    if (!contact || !msg) { say('err', 'Podaj kontakt i napisz, o co chodzi.'); (contact ? form.wiadomosc : form.kontakt).focus(); return; }
    const data = new FormData(form); data.append('strona', location.pathname);
    send.disabled = true; say('', 'Wysyłam…');
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset(); say('ok', 'Wysłane. Odezwiemy się w ciągu 24 godzin.');
    } catch (err) {
      say('err', 'Nie udało się wysłać. Zadzwoń pod 730 329 052 albo napisz na biuro@shoprise.pl.');
    } finally { send.disabled = false; }
  });
})();
