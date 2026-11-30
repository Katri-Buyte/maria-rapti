// Contact form. Messages are stored in the database (backend.js) and read in the admin panel.
(() => {
  'use strict';
  const root = document.getElementById('contact-form-root');
  const backend = window.Backend;
  const copy = {
    el: {
      title: 'Στείλτε ένα μήνυμα', name: 'Ονοματεπώνυμο', email: 'Email', phone: 'Τηλέφωνο (προαιρετικό)', message: 'Το μήνυμά σας',
      help: 'Μην συμπεριλάβετε ιατρικό ιστορικό ή άλλα ευαίσθητα στοιχεία.',
      consent: 'Συμφωνώ να αποθηκευτούν τα στοιχεία μου για να απαντηθεί το μήνυμά μου.',
      send: 'Αποστολή μηνύματος', sending: 'Αποστολή…', again: 'Νέο μήνυμα',
      ok: 'Το μήνυμά σας στάλθηκε. Θα λάβετε απάντηση στο email σας.',
      offline: 'Η φόρμα δεν έχει ενεργοποιηθεί ακόμη.',
      invalid: 'Κάποιο στοιχείο δεν είναι σωστό. Ελέγξτε το email και δοκιμάστε ξανά.',
      limit: 'Λάβαμε πολλά μηνύματα μέσα σε λίγη ώρα. Δοκιμάστε ξανά αργότερα.',
      error: 'Το μήνυμα δεν στάλθηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.'
    },
    en: {
      title: 'Send a message', name: 'Full name', email: 'Email', phone: 'Phone (optional)', message: 'Your message',
      help: 'Do not include medical history or other sensitive details.',
      consent: 'I agree that my details are stored so my message can be answered.',
      send: 'Send message', sending: 'Sending…', again: 'New message',
      ok: 'Your message was sent. You will get a reply by email.',
      offline: 'This form is not switched on yet.',
      invalid: 'Some details are not right. Check the email and try again.',
      limit: 'We received many messages in a short time. Please try again later.',
      error: 'Your message was not sent. Check your connection and try again.'
    }
  };
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'el';
  const esc = text => String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const empty = () => ({ name: '', email: '', phone: '', message: '', website: '', consent: false });
  let values = empty(), phase = 'form', problem = '';   // phase: form | sending | done

  function render() {
    const t = copy[lang()], v = values, busy = phase === 'sending';
    if (phase === 'done') {
      root.innerHTML = `<div class="contact-form"><h3>${t.title}</h3><p class="contact-form-status" role="status" tabindex="-1">${t.ok}</p><button type="button" class="button" data-again>${t.again}</button></div>`;
      return;
    }
    const status = !backend.ready ? t.offline : problem ? t[problem] : '';
    root.innerHTML = `<form class="contact-form">
      <h3>${t.title}</h3>
      <div class="contact-fields">
        <label for="contact-name">${t.name} *<input id="contact-name" name="name" autocomplete="name" maxlength="100" required value="${esc(v.name)}"></label>
        <label for="contact-email">${t.email} *<input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" required value="${esc(v.email)}"></label>
        <label for="contact-phone">${t.phone}<input id="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" value="${esc(v.phone)}"></label>
      </div>
      <label for="contact-message">${t.message} *<textarea id="contact-message" name="message" rows="5" maxlength="2000" required aria-describedby="contact-help">${esc(v.message)}</textarea></label>
      <p class="field-help" id="contact-help">${t.help}</p>
      <div class="hp-field" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off" value="${esc(v.website)}"></label></div>
      <label class="confirm-check"><input type="checkbox" name="consent" required ${v.consent ? 'checked' : ''}><span>${t.consent}</span></label>
      <button class="button" type="submit" ${busy || !backend.ready ? 'disabled' : ''}>${busy ? t.sending : t.send}</button>
      <p class="contact-form-status${problem ? ' request-error' : ''}" role="status">${status}</p>
    </form>`;
  }

  root.addEventListener('input', event => {
    const field = event.target;
    if (field.name === 'consent') values.consent = field.checked;
    else if (Object.hasOwn(values, field.name)) values[field.name] = field.value;
  });
  root.addEventListener('click', event => {
    if (event.target.closest('[data-again]')) { phase = 'form'; render(); root.querySelector('input').focus(); }
  });
  root.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target;
    if (!backend.ready || phase === 'sending' || !form.reportValidity()) return;
    phase = 'sending'; problem = ''; render();
    let result = 'error';
    try {
      result = await backend.rpc('send_message', {
        p_name: values.name.trim(), p_email: values.email.trim(), p_message: values.message.trim(),
        p_phone: values.phone.trim(), p_lang: lang(), p_website: values.website
      });
    } catch { result = 'error'; }
    if (result === 'ok') { values = empty(); phase = 'done'; render(); root.querySelector('.contact-form-status').focus(); return; }
    problem = ['invalid', 'limit'].includes(result) ? result : 'error';
    phase = 'form'; render(); root.querySelector('button[type=submit]').focus();
  });

  document.addEventListener('site-language-change', render);
  render();
})();
