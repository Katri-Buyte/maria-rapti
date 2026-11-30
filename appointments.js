// Appointment calendar. Availability and requests go through the database (backend.js).
(() => {
  'use strict';
  const root = document.getElementById('appointments');
  const backend = window.Backend;
  let settings = { ...window.SITE_CONFIG.appointments };
  const timeZone = settings.timeZone || 'Europe/Athens';

  const copy = {
    el: {
      label: 'Ραντεβού', title: 'Ας βρούμε χρόνο για εσάς.',
      note: 'Επιλέξτε ημέρα και ώρα και στείλτε το αίτημά σας. Το ραντεβού ισχύει μόνο αφού επιβεβαιωθεί με email.',
      loading: 'Φόρτωση διαθεσιμότητας…',
      offline: 'Οι ηλεκτρονικές κρατήσεις δεν έχουν ενεργοποιηθεί ακόμη. Οι ώρες που βλέπετε είναι ενδεικτικές.',
      failed: 'Η διαθεσιμότητα δεν φορτώθηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
      retry: 'Δοκιμάστε ξανά',
      nextTime: 'Βρείτε την επόμενη ώρα', nextUnavailable: 'Δεν υπάρχουν ώρες στο διαθέσιμο διάστημα.',
      monthPrev: 'Προηγούμενος μήνας', monthNext: 'Επόμενος μήνας',
      chooseDay: '1. Επιλέξτε ημέρα', chooseTime: '2. Επιλέξτε ώρα',
      choosePrompt: 'Επιλέξτε μια ημέρα από το ημερολόγιο.', noTimes: 'Δεν υπάρχουν διαθέσιμες ώρες για αυτή την ημέρα.',
      zone: 'Ώρα Ελλάδας', duration: 'λεπτά', format: 'Τρόπος συνάντησης', office: 'Στον χώρο', online: 'Διαδικτυακά',
      selected: 'Επιλογή', request: 'Αίτημα ραντεβού',
      formTitle: 'Στοιχεία για το αίτημά σας', reviewTitle: 'Ελέγξτε το αίτημά σας', doneTitle: 'Το αίτημά σας στάλθηκε',
      fullName: 'Ονοματεπώνυμο', age: 'Ηλικία', contactEmail: 'Email επικοινωνίας', contactPhone: 'Τηλέφωνο (προαιρετικό)',
      practicalNote: 'Πρακτική σημείωση (προαιρετικά)',
      noteHelp: 'Π.χ. προτιμώ επικοινωνία μετά τις 15:00. Μην συμπεριλάβετε ιατρικό ιστορικό ή άλλα ευαίσθητα στοιχεία.',
      ageHelp: 'Αν το αίτημα αφορά ανήλικο, χρησιμοποιήστε στοιχεία επικοινωνίας γονέα ή κηδεμόνα.',
      required: 'Τα πεδία με * είναι υποχρεωτικά.',
      consent: 'Συμφωνώ να αποθηκευτούν τα στοιχεία μου για να απαντηθεί το αίτημά μου.',
      privacyLink: 'Πώς χρησιμοποιούνται τα στοιχεία σας',
      toReview: 'Συνέχεια', edit: 'Επεξεργασία στοιχείων', send: 'Αποστολή αιτήματος', sending: 'Αποστολή…', close: 'Κλείσιμο',
      reviewHint: 'Δεν έχει σταλεί κάτι ακόμη.',
      doneText: 'Η ώρα κρατήθηκε προσωρινά. Θα λάβετε απάντηση στο email σας. Το ραντεβού ισχύει μόνο μετά την επιβεβαίωση.',
      taken: 'Αυτή η ώρα μόλις κλείστηκε. Κλείστε το παράθυρο και επιλέξτε άλλη ώρα.',
      unavailable: 'Αυτή η ώρα δεν είναι πλέον διαθέσιμη. Κλείστε το παράθυρο και επιλέξτε άλλη ώρα.',
      invalid: 'Κάποιο στοιχείο δεν είναι σωστό. Ελέγξτε το email και την ηλικία και δοκιμάστε ξανά.',
      limit: 'Λάβαμε πολλά αιτήματα μέσα σε λίγη ώρα. Δοκιμάστε ξανά αργότερα.',
      error: 'Το αίτημα δεν στάλθηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
      nameMissing: 'Συμπληρώστε το ονοματεπώνυμο.',
      days: ['Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα', 'Κυ']
    },
    en: {
      label: 'Appointments', title: 'Let’s make time for you.',
      note: 'Choose a day and time and send your request. The appointment is only valid once it is confirmed by email.',
      loading: 'Loading availability…',
      offline: 'Online booking is not switched on yet. The times you see are examples.',
      failed: 'Availability did not load. Check your connection and try again.',
      retry: 'Try again',
      nextTime: 'Find the next time', nextUnavailable: 'No times are available in this date range.',
      monthPrev: 'Previous month', monthNext: 'Next month',
      chooseDay: '1. Choose a day', chooseTime: '2. Choose a time',
      choosePrompt: 'Choose a day from the calendar.', noTimes: 'No times are available on this day.',
      zone: 'Greece time', duration: 'minutes', format: 'Meeting format', office: 'In person', online: 'Online',
      selected: 'Selected', request: 'Request appointment',
      formTitle: 'Your appointment request', reviewTitle: 'Review your request', doneTitle: 'Your request was sent',
      fullName: 'Full name', age: 'Age', contactEmail: 'Contact email', contactPhone: 'Phone (optional)',
      practicalNote: 'Practical note (optional)',
      noteHelp: 'For example: please contact me after 15:00. Do not include medical history or other sensitive details.',
      ageHelp: 'For a request concerning a minor, use a parent or guardian’s contact details.',
      required: 'Fields marked * are required.',
      consent: 'I agree that my details are stored so my request can be answered.',
      privacyLink: 'How your information is used',
      toReview: 'Continue', edit: 'Edit details', send: 'Send request', sending: 'Sending…', close: 'Close',
      reviewHint: 'Nothing has been sent yet.',
      doneText: 'The time is held for you for now. You will get a reply by email. The appointment is only valid once confirmed.',
      taken: 'This time has just been taken. Close this window and choose another time.',
      unavailable: 'This time is no longer available. Close this window and choose another time.',
      invalid: 'Some details are not right. Check the email and age and try again.',
      limit: 'We received many requests in a short time. Please try again later.',
      error: 'Your request was not sent. Check your connection and try again.',
      nameMissing: 'Please enter a full name.',
      days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
    }
  };

  // ---- Dates (all in Greece time) ----
  const pad = number => String(number).padStart(2, '0');
  function wallNow() {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const p = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
  }
  const dateOf = key => new Date(`${key}T12:00:00Z`);
  const dateKey = date => date.toISOString().slice(0, 10);
  const addDays = (key, days) => { const d = dateOf(key); d.setUTCDate(d.getUTCDate() + days); return dateKey(d); };
  const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(dateOf(value).valueOf()) && dateKey(dateOf(value)) === value;
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'el';
  const locale = () => lang() === 'en' ? 'en-GB' : 'el-GR';
  const labelDate = key => new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dateOf(key));
  const esc = text => String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // ---- State ----
  let state = 'loading';            // loading | ready | offline | failed
  let taken = new Set();            // "YYYY-MM-DD HH:MM"
  let blockedDays = new Set();      // "YYYY-MM-DD"
  let month = wallNow().date.slice(0, 7), selectedDate = '', selectedTime = '', format = 'office', message = '';

  function timesFor(key) {
    const now = wallNow();
    if (!validDate(key) || key < now.date || key > addDays(now.date, settings.daysAhead)) return [];
    if (!settings.weekdays.includes(dateOf(key).getUTCDay()) || blockedDays.has(key)) return [];
    const step = Math.max(5, settings.durationMinutes), times = [];
    for (let minute = settings.startHour * 60; minute + settings.durationMinutes <= settings.endHour * 60; minute += step) {
      const time = `${pad(Math.floor(minute / 60))}:${pad(minute % 60)}`;
      if ((key > now.date || time > now.time) && !taken.has(`${key} ${time}`)) times.push(time);
    }
    return times;
  }

  async function load() {
    if (!backend.ready) { state = 'offline'; render(); return; }
    state = 'loading'; render();
    try {
      const data = await backend.rpc('booking_calendar');
      if (data.settings) settings = { ...settings, ...data.settings };
      taken = new Set((data.taken || []).map(slot => `${slot.d} ${slot.t}`));
      blockedDays = new Set(data.blockedDays || []);
      state = 'ready';
    } catch { state = 'failed'; }
    render();
  }

  function render() {
    const t = copy[lang()], now = wallNow();
    const minMonth = now.date.slice(0, 7), maxMonth = addDays(now.date, settings.daysAhead).slice(0, 7);
    if (month < minMonth) month = minMonth;
    if (month > maxMonth) month = maxMonth;
    const first = dateOf(`${month}-01`);
    const dayCount = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    const offset = (first.getUTCDay() + 6) % 7;
    let days = '<span aria-hidden="true"></span>'.repeat(offset);
    for (let day = 1; day <= dayCount; day++) {
      const key = `${month}-${pad(day)}`;
      days += `<button type="button" data-date="${key}" aria-label="${esc(labelDate(key))}" aria-pressed="${key === selectedDate}" ${key === now.date ? 'aria-current="date"' : ''} ${timesFor(key).length ? '' : 'disabled'}>${day}</button>`;
    }
    const slots = selectedDate ? timesFor(selectedDate) : [];
    if (!slots.includes(selectedTime)) selectedTime = '';
    const notice = state === 'ready' ? t.note : t[state];
    const hours = `${pad(settings.startHour)}:00–${pad(settings.endHour)}:00 · ${t.zone}`;
    const arrow = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${path}"/></svg>`;

    root.innerHTML = `<div class="section-label"><span>${t.label}</span></div><h2 id="appointments-title">${t.title}</h2>
      <p class="booking-note${state === 'ready' ? '' : ' booking-notice'}" role="status">${notice}${state === 'failed' ? ` <button type="button" class="retry-load">${t.retry}</button>` : ''}</p>
      <div class="booking-toolbar"><button type="button" class="next-time">${t.nextTime}</button><span class="booking-meta">${hours}</span></div>
      <div class="booking-layout" aria-busy="${state === 'loading'}">
        <div class="calendar-panel"><h3>${t.chooseDay}</h3>
          <div class="month-bar"><button type="button" data-month="-1" aria-label="${t.monthPrev}" ${month === minMonth ? 'disabled' : ''}>${arrow('m14 6-6 6 6 6')}</button><h4 aria-live="polite">${new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(first)}</h4><button type="button" data-month="1" aria-label="${t.monthNext}" ${month === maxMonth ? 'disabled' : ''}>${arrow('m10 6 6 6-6 6')}</button></div>
          <div class="weekdays" aria-hidden="true">${t.days.map(d => `<span>${d}</span>`).join('')}</div>
          <div class="calendar-days" role="group" aria-label="${t.chooseDay}">${days}</div>
          <p class="timezone">${t.zone} (${esc(timeZone)}) · ${settings.durationMinutes} ${t.duration}</p>
        </div>
        <div class="time-panel"><h3>${t.chooseTime}</h3>
          <p class="selected-date">${selectedDate ? esc(labelDate(selectedDate)) : t.choosePrompt}</p>
          <div class="time-slots" role="group" aria-label="${t.chooseTime}">${slots.map(time => `<button type="button" data-time="${time}" aria-pressed="${time === selectedTime}">${time}</button>`).join('')}</div>
          ${selectedDate && !slots.length ? `<p>${t.noTimes}</p>` : ''}
          <label class="format-label" for="meeting-format">${t.format}</label>
          <select id="meeting-format"><option value="office" ${format === 'office' ? 'selected' : ''}>${t.office}</option><option value="online" ${format === 'online' ? 'selected' : ''}>${t.online}</option></select>
          <p class="selection-summary">${selectedDate && selectedTime ? `${t.selected}: ${esc(labelDate(selectedDate))} · ${selectedTime}` : ''}</p>
          <button type="button" class="save-appointment" ${selectedTime && state === 'ready' ? '' : 'disabled'}>${t.request}</button>
          <p class="booking-status" role="status" aria-live="polite">${message ? t[message] : ''}</p>
        </div>
      </div>`;
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button.classList.contains('retry-load')) {
      load();
    } else if (button.classList.contains('next-time')) {
      const today = wallNow().date;
      let found = false;
      for (let offset = 0; offset <= settings.daysAhead; offset++) {
        const date = addDays(today, offset), available = timesFor(date);
        if (available.length) { selectedDate = date; selectedTime = available[0]; month = date.slice(0, 7); message = ''; found = true; break; }
      }
      if (!found) message = 'nextUnavailable';
      render(); root.querySelector('.next-time').focus();
    } else if (button.dataset.month) {
      const d = dateOf(`${month}-01`); d.setUTCMonth(d.getUTCMonth() + Number(button.dataset.month));
      month = dateKey(d).slice(0, 7); message = ''; render();
      root.querySelector(`[data-month="${button.dataset.month}"]`)?.focus();
    } else if (button.dataset.date) {
      selectedDate = button.dataset.date; selectedTime = ''; message = ''; render();
      root.querySelector(`[data-date="${selectedDate}"]`)?.focus();
    } else if (button.dataset.time) {
      selectedTime = button.dataset.time; message = ''; render();
      root.querySelector(`[data-time="${selectedTime}"]`)?.focus();
    } else if (button.classList.contains('save-appointment')) {
      if (!timesFor(selectedDate).includes(selectedTime)) { message = 'unavailable'; render(); return; }
      openRequest();
    }
  });
  root.addEventListener('change', event => { if (event.target.id === 'meeting-format') format = event.target.value; });

  // ---- Request dialog: details, review, send ----
  const emptyPerson = () => ({ name: '', age: '', email: '', phone: '', note: '', website: '', consent: false });
  let slot = null, person = emptyPerson(), phase = 'form', problem = '';   // phase: form | review | sending | done
  const dialog = document.createElement('dialog');
  dialog.className = 'request-dialog';
  dialog.setAttribute('aria-labelledby', 'request-title');
  document.body.append(dialog);

  function dialogContents() {
    const t = copy[lang()], p = person;
    const title = phase === 'form' ? t.formTitle : phase === 'done' ? t.doneTitle : t.reviewTitle;
    const summary = `${labelDate(slot.date)} · ${slot.time} (${t.zone}) · ${t[slot.format]}`;
    let body;
    if (phase === 'form') {
      body = `<form id="request-form"><p class="field-help">${t.required}</p>
        <div class="request-fields">
          <label for="request-name">${t.fullName} *<input id="request-name" name="name" autocomplete="name" maxlength="100" required value="${esc(p.name)}"></label>
          <label for="request-age">${t.age} *<input id="request-age" name="age" type="number" inputmode="numeric" min="1" max="120" step="1" required value="${esc(p.age)}"></label>
          <label for="request-email">${t.contactEmail} *<input id="request-email" name="email" type="email" autocomplete="email" maxlength="254" required value="${esc(p.email)}"></label>
          <label for="request-phone">${t.contactPhone}<input id="request-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" value="${esc(p.phone)}"></label>
        </div>
        <p class="field-help">${t.ageHelp}</p>
        <label for="request-note">${t.practicalNote}<textarea id="request-note" name="note" rows="3" maxlength="400" aria-describedby="note-help">${esc(p.note)}</textarea></label>
        <p class="field-help" id="note-help">${t.noteHelp}</p>
        <div class="hp-field" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off" value="${esc(p.website)}"></label></div>
        <label class="confirm-check"><input type="checkbox" name="consent" required ${p.consent ? 'checked' : ''}><span>${t.consent}</span></label>
        <p><a class="text-link" href="#privacy" data-privacy-link>${t.privacyLink}</a></p>
        <button class="button" type="submit">${t.toReview}</button></form>`;
    } else if (phase === 'done') {
      body = `<p>${t.doneText}</p><div class="request-actions"><button type="button" class="button" data-close>${t.close}</button></div>`;
    } else {
      const sending = phase === 'sending';
      body = `<dl class="request-review"><dt>${t.fullName}</dt><dd>${esc(p.name)}</dd><dt>${t.age}</dt><dd>${esc(p.age)}</dd><dt>${t.contactEmail}</dt><dd>${esc(p.email)}</dd>${p.phone ? `<dt>${t.contactPhone}</dt><dd>${esc(p.phone)}</dd>` : ''}${p.note ? `<dt>${t.practicalNote}</dt><dd>${esc(p.note)}</dd>` : ''}</dl>
        <p class="${problem ? 'request-error' : 'field-help'}" role="status">${problem ? t[problem] : t.reviewHint}</p>
        <div class="request-actions"><button type="button" data-edit ${sending ? 'disabled' : ''}>${t.edit}</button><button type="button" class="button" data-send ${sending ? 'disabled' : ''}>${sending ? t.sending : t.send}</button></div>`;
    }
    dialog.innerHTML = `<div class="request-heading"><h2 id="request-title">${title}</h2><button type="button" data-close aria-label="${t.close}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="request-summary">${esc(summary)}</p>${body}`;
  }

  function openRequest() {
    slot = { date: selectedDate, time: selectedTime, format };
    person = emptyPerson(); phase = 'form'; problem = '';
    dialogContents(); dialog.showModal();
  }

  async function send() {
    phase = 'sending'; problem = ''; dialogContents();
    let result = 'error';
    try {
      result = await backend.rpc('request_booking', {
        p_date: slot.date, p_time: slot.time, p_format: slot.format,
        p_name: person.name, p_age: Number(person.age), p_email: person.email,
        p_phone: person.phone, p_note: person.note, p_lang: lang(), p_website: person.website
      });
    } catch { result = 'error'; }
    if (result === 'ok') {
      taken.add(`${slot.date} ${slot.time}`);
      phase = 'done'; dialogContents(); dialog.querySelector('.button').focus();
      return;
    }
    if (result === 'taken') taken.add(`${slot.date} ${slot.time}`);
    problem = ['taken', 'unavailable', 'invalid', 'limit'].includes(result) ? result : 'error';
    phase = 'review'; dialogContents(); dialog.querySelector('[data-edit]').focus();
  }

  dialog.addEventListener('input', event => {
    const field = event.target;
    if (field.name === 'consent') person.consent = field.checked;
    else if (Object.hasOwn(person, field.name)) person[field.name] = field.value;
    if (field.name === 'name') field.setCustomValidity(field.value.trim() ? '' : copy[lang()].nameMissing);
  });
  dialog.addEventListener('submit', event => {
    event.preventDefault();
    const form = dialog.querySelector('form');
    for (const key of ['name', 'age', 'email', 'phone', 'note']) person[key] = String(form.elements[key].value).trim();
    if (!person.name || !form.reportValidity()) return;
    phase = 'review'; problem = ''; dialogContents(); dialog.querySelector('[data-send]').focus();
  });
  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-privacy-link]') || event.target.closest('[data-close]')) dialog.close();
    else if (event.target.closest('[data-edit]')) { phase = 'form'; problem = ''; dialogContents(); dialog.querySelector('input').focus(); }
    else if (event.target.closest('[data-send]')) send();
  });
  dialog.addEventListener('cancel', event => { if (phase === 'sending') event.preventDefault(); });
  dialog.addEventListener('close', () => {
    const sent = phase === 'done';
    person = emptyPerson(); slot = null; phase = 'form'; problem = ''; dialog.replaceChildren();
    if (sent) selectedTime = '';
    render();
    (root.querySelector('.save-appointment:not(:disabled)') || root.querySelector('.next-time')).focus();
  });

  document.addEventListener('site-language-change', () => { if (dialog.open) dialogContents(); render(); });
  render();
  load();
})();
