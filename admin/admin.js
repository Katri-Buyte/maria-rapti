// Admin panel: bookings, messages and availability. Talks to Supabase with the admin's own login.
(() => {
  'use strict';
  const backend = (window.SITE_CONFIG && window.SITE_CONFIG.backend) || {};
  const BASE = String(backend.url || '').replace(/\/+$/, '');
  const KEY = String(backend.anonKey || '');
  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const confirmEl = document.getElementById('confirm');
  const esc = text => String(text ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const pad = number => String(number).padStart(2, '0');

  // ---- Session ----
  const SESSION_KEY = 'maria-admin-session';
  let session = null;
  try { session = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { /* signed out */ }
  function saveSession(value) {
    session = value;
    try { value ? localStorage.setItem(SESSION_KEY, JSON.stringify(value)) : localStorage.removeItem(SESSION_KEY); } catch { /* memory only */ }
  }
  async function auth(grant, body) {
    const response = await fetch(`${BASE}/auth/v1/token?grant_type=${grant}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify(body)
    });
    if (!response.ok) throw Object.assign(new Error('auth'), { status: response.status });
    const data = await response.json();
    saveSession({
      access: data.access_token, refresh: data.refresh_token,
      expires: Date.now() + (data.expires_in || 3600) * 1000,
      email: (data.user && data.user.email) || body.email || (session && session.email) || ''
    });
  }
  let refreshing = null;
  async function freshToken(force) {
    if (!session) throw Object.assign(new Error('signed out'), { status: 401 });
    if (!force && session.expires - Date.now() > 60000) return;
    refreshing = refreshing || auth('refresh_token', { refresh_token: session.refresh }).finally(() => { refreshing = null; });
    await refreshing;
  }
  async function api(method, path, body) {
    const call = () => fetch(`${BASE}/rest/v1/${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: `Bearer ${session.access}`, Prefer: 'return=representation' },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    try {
      await freshToken(false);
      let response = await call();
      if (response.status === 401) { await freshToken(true); response = await call(); }
      if (!response.ok) throw Object.assign(new Error('api'), { status: response.status });
      return response.status === 204 ? null : response.json();
    } catch (error) {
      if (error.message === 'auth' || error.message === 'signed out') { saveSession(null); loginNote = 'Η σύνδεσή σας έληξε. Συνδεθείτε ξανά.'; render(); }
      throw error;
    }
  }

  // ---- Dates ----
  const todayAthens = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Athens', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}`;
  };
  const longDate = key => new Intl.DateTimeFormat('el-GR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${key}T12:00:00Z`));
  const shortDate = key => new Intl.DateTimeFormat('el-GR', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(`${key}T12:00:00Z`));
  const stamp = iso => new Intl.DateTimeFormat('el-GR', { timeZone: 'Europe/Athens', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));

  // ---- State ----
  const STATUS = { pending: 'Σε αναμονή', confirmed: 'Επιβεβαιωμένο', declined: 'Απορρίφθηκε', cancelled: 'Ακυρώθηκε' };
  const FORMAT = { office: 'Στον χώρο', online: 'Διαδικτυακά' };
  const TITLES = { bookings: 'Ραντεβού', calendar: 'Ημερολόγιο', messages: 'Μηνύματα', availability: 'Διαθεσιμότητα' };
  const TABS = {
    bookings: [['pending', 'Σε αναμονή'], ['upcoming', 'Επόμενα'], ['archive', 'Αρχείο']],
    messages: [['inbox', 'Εισερχόμενα'], ['archive', 'Αρχείο']]
  };
  const data = { bookings: null, messages: null, blocks: null, settings: null };   // null = not loaded yet
  const failed = { bookings: false, messages: false, blocks: false, settings: false };
  const selected = { bookings: null, messages: null };
  let loginNote = '', loginError = '', detailError = '', settingsNote = '', blockError = '';
  let collapsed = false;
  try { collapsed = localStorage.getItem('maria-admin-sidebar') === 'collapsed'; } catch { /* default open */ }

  function route() {
    const [view, tab] = location.hash.replace(/^#/, '').split('/');
    const safeView = TITLES[view] ? view : 'bookings';
    if (safeView === 'calendar') return { view: safeView, tab: /^\d{4}-(0[1-9]|1[0-2])$/.test(tab || '') ? tab : todayAthens().slice(0, 7) };
    const tabs = TABS[safeView];
    return { view: safeView, tab: tabs ? (tabs.some(x => x[0] === tab) ? tab : tabs[0][0]) : '' };
  }

  async function load(name) {
    const paths = {
      bookings: 'bookings?select=*&order=slot_date.asc,slot_time.asc',
      messages: 'messages?select=*&order=created_at.desc',
      blocks: 'blocked_slots?select=*&order=slot_date.asc,slot_time.asc',
      settings: 'settings?select=*&id=eq.1'
    };
    failed[name] = false;
    try {
      const rows = await api('GET', paths[name]);
      data[name] = name === 'settings' ? rows[0] : rows;
    } catch { failed[name] = true; }
    if (session) render();
  }
  const loadAll = () => Object.keys(data).forEach(load);

  // ---- Filters ----
  function bookingList(tab) {
    const today = todayAthens(), rows = data.bookings || [];
    if (tab === 'pending') return rows.filter(b => b.status === 'pending');
    if (tab === 'upcoming') return rows.filter(b => b.status === 'confirmed' && b.slot_date >= today);
    return rows.filter(b => b.status === 'declined' || b.status === 'cancelled' || (b.status === 'confirmed' && b.slot_date < today)).reverse();
  }
  const messageList = tab => (data.messages || []).filter(m => tab === 'archive' ? m.status === 'archived' : m.status !== 'archived');

  // ---- Rendering ----
  const menuIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';

  function render() {
    if (!BASE || !KEY) {
      document.title = 'Διαχείριση';
      app.innerHTML = '<div class="login"><div class="panel detail" style="max-width:440px"><h1>Η διαχείριση δεν έχει συνδεθεί ακόμη</h1><p class="muted">Λείπουν τα στοιχεία της βάσης δεδομένων στο αρχείο config.js. Δείτε τις οδηγίες στο SETUP.md.</p></div></div>';
      return;
    }
    if (!session) { renderLogin(); return; }
    const { view, tab } = route();
    document.title = `${TITLES[view]} · Διαχείριση`;
    const pending = (data.bookings || []).filter(b => b.status === 'pending').length;
    const unread = (data.messages || []).filter(m => m.status === 'new').length;
    const link = (name, count) => `<a href="#${name}" ${view === name ? 'aria-current="page"' : ''}><span>${TITLES[name]}</span>${count ? `<span class="count" aria-label="${count} νέα">${count}</span>` : ''}</a>`;
    const tabs = TABS[view] ? `<nav class="segmented" aria-label="Φίλτρο">${TABS[view].map(([id, label]) => `<a href="#${view}/${id}" ${tab === id ? 'aria-current="true"' : ''}>${label}</a>`).join('')}</nav>` : '';
    app.innerHTML = `<div class="shell" data-collapsed="${collapsed}">
      <aside class="sidebar">
        <div class="side-brand">Μαρία Ράπτη<span>Διαχείριση</span></div>
        <nav aria-label="Ενότητες">${link('bookings', pending)}${link('calendar', 0)}${link('messages', unread)}${link('availability', 0)}</nav>
        <div class="side-foot"><span class="who">${esc(session.email)}</span><a href="../" target="_blank" rel="noopener">Προβολή ιστότοπου</a><button type="button" class="btn" data-act="logout">Αποσύνδεση</button></div>
      </aside>
      <main class="main">
        <header class="page-head"><button type="button" class="icon-btn" data-act="sidebar" aria-label="${collapsed ? 'Εμφάνιση μενού' : 'Απόκρυψη μενού'}" aria-expanded="${!collapsed}">${menuIcon}</button><h1>${TITLES[view]}</h1>${tabs}</header>
        ${view === 'bookings' ? bookingsView(tab) : view === 'calendar' ? calendarView(tab) : view === 'messages' ? messagesView(tab) : availabilityView()}
      </main></div>`;
  }

  function renderLogin() {
    document.title = 'Σύνδεση · Διαχείριση';
    app.innerHTML = `<div class="login"><form id="login">
      <h1>Σύνδεση στη διαχείριση</h1>
      ${loginNote ? `<p class="banner">${esc(loginNote)}</p>` : ''}
      <label class="field"><span>Email</span><input type="email" name="email" autocomplete="username" required></label>
      <label class="field"><span>Κωδικός</span><input type="password" name="password" autocomplete="current-password" required>${loginError ? `<span class="error">${esc(loginError)}</span>` : ''}</label>
      <button class="btn primary" type="submit">Σύνδεση</button>
    </form></div>`;
  }

  const skeleton = '<div class="skeleton"></div>'.repeat(4);
  const loadError = name => `<div class="banner error"><span>Τα δεδομένα δεν φορτώθηκαν. Ελέγξτε τη σύνδεσή σας.</span><button type="button" class="btn" data-act="reload" data-name="${name}">Δοκιμή ξανά</button></div>`;

  function splitView(name, rows, rowHtml, detailHtml, emptyText) {
    const current = rows.find(r => r.id === selected[name]);
    let list;
    if (failed[name]) list = loadError(name);
    else if (!data[name]) list = skeleton;
    else if (!rows.length) list = `<p class="empty">${emptyText}</p>`;
    else list = rows.map(r => rowHtml(r, current && current.id === r.id)).join('');
    return `<div class="split" data-open="${Boolean(current)}">
      <section class="panel list" aria-label="Λίστα">${list}</section>
      <div class="detail-wrap">${current ? `<section class="panel detail" aria-label="Λεπτομέρειες"><button type="button" class="btn back" data-act="back">‹ Πίσω στη λίστα</button>${detailHtml(current)}</section>` : (rows.length ? '<p class="empty">Επιλέξτε μια γραμμή για να δείτε τις λεπτομέρειες.</p>' : '')}</div>
    </div>`;
  }

  function mailto(b) {
    const en = b.lang === 'en', when = `${en ? new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${b.slot_date}T12:00:00Z`)) : longDate(b.slot_date)} · ${b.slot_time}`;
    const confirmed = b.status === 'confirmed';
    const subject = en ? (confirmed ? 'Appointment confirmation' : 'Your appointment request') : (confirmed ? 'Επιβεβαίωση ραντεβού' : 'Το αίτημά σας για ραντεβού');
    const body = en
      ? (confirmed ? `Hello ${b.name},\n\nyour appointment is confirmed:\n${when} (Greece time) · ${b.format === 'online' ? 'Online' : 'In person'}\n\n` : `Hello ${b.name},\n\nthank you for your request for ${when} (Greece time).\n\n`)
      : (confirmed ? `Καλησπέρα σας,\n\nτο ραντεβού σας επιβεβαιώθηκε:\n${when} (ώρα Ελλάδας) · ${FORMAT[b.format]}\n\n` : `Καλησπέρα σας,\n\nσας ευχαριστώ για το αίτημά σας για ${when} (ώρα Ελλάδας).\n\n`);
    return `mailto:${encodeURIComponent(b.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function bookingsView(tab) {
    const empty = { pending: 'Δεν υπάρχουν αιτήματα σε αναμονή.', upcoming: 'Δεν υπάρχουν επόμενα επιβεβαιωμένα ραντεβού.', archive: 'Το αρχείο είναι άδειο.' }[tab];
    return splitView('bookings', bookingList(tab),
      (b, on) => `<button type="button" class="row" data-act="select" data-id="${b.id}" ${on ? 'aria-current="true"' : ''}><span class="top"><span>${esc(shortDate(b.slot_date))} · ${esc(b.slot_time)}</span><span class="badge ${b.status}">${STATUS[b.status]}</span></span><span class="sub">${esc(b.name)} · ${FORMAT[b.format]}</span></button>`,
      b => {
        const actions = b.status === 'pending'
          ? `<button type="button" class="btn primary" data-act="status" data-to="confirmed">Επιβεβαίωση</button><button type="button" class="btn" data-act="status" data-to="declined">Απόρριψη</button><a class="btn" href="${esc(mailto(b))}">Απάντηση με email</a>`
          : b.status === 'confirmed'
            ? `<a class="btn primary" href="${esc(mailto(b))}">Email επιβεβαίωσης</a><button type="button" class="btn" data-act="status" data-to="cancelled">Ακύρωση ραντεβού</button>`
            : `<button type="button" class="btn" data-act="status" data-to="pending">Επαναφορά σε αναμονή</button><a class="btn" href="${esc(mailto(b))}">Απάντηση με email</a>`;
        const hint = b.status === 'pending' ? 'Η ώρα είναι κρατημένη μέχρι να απαντήσετε. Ο πελάτης δεν ενημερώνεται αυτόματα: μετά την επιβεβαίωση στείλτε του email.'
          : b.status === 'confirmed' ? 'Ο πελάτης δεν ενημερώνεται αυτόματα. Στείλτε του το email επιβεβαίωσης αν δεν το έχετε κάνει ήδη.' : '';
        return `<div class="detail-head"><div><h2>${esc(b.name)}</h2><p class="muted">${esc(longDate(b.slot_date))} · ${esc(b.slot_time)} · ${FORMAT[b.format]}</p></div><span class="badge ${b.status}">${STATUS[b.status]}</span></div>
          ${detailError ? `<p class="banner error">${esc(detailError)}</p>` : ''}
          ${hint ? `<p class="banner">${hint}</p>` : ''}
          <div class="actions">${actions}</div>
          <dl class="facts"><dt>Ηλικία</dt><dd>${esc(b.age)}</dd><dt>Email</dt><dd><a href="mailto:${esc(b.email)}">${esc(b.email)}</a></dd>${b.phone ? `<dt>Τηλέφωνο</dt><dd><a href="tel:${esc(b.phone.replace(/[^+\d]/g, ''))}">${esc(b.phone)}</a></dd>` : ''}${b.note ? `<dt>Σημείωση πελάτη</dt><dd>${esc(b.note)}</dd>` : ''}<dt>Γλώσσα</dt><dd>${b.lang === 'en' ? 'Αγγλικά' : 'Ελληνικά'}</dd><dt>Υποβλήθηκε</dt><dd>${esc(stamp(b.created_at))}</dd></dl>
          <div class="field"><label for="admin-note">Δική σας σημείωση</label><textarea id="admin-note" rows="3" maxlength="1000" data-note="${b.id}">${esc(b.admin_note)}</textarea><span class="hint" id="note-state">Τη βλέπετε μόνο εσείς. Αποθηκεύεται μόνη της όταν βγείτε από το πεδίο.</span></div>
          <details class="more"><summary>Περισσότερες ενέργειες</summary><div><button type="button" class="btn danger" data-act="delete">Οριστική διαγραφή…</button></div></details>`;
      }, empty);
  }

  // ---- Calendar: one month, bookings per day ----
  let calDay = '';
  const shiftMonth = (month, delta) => { const d = new Date(`${month}-01T12:00:00Z`); d.setUTCMonth(d.getUTCMonth() + delta); return d.toISOString().slice(0, 7); };
  const bookingTab = b => b.status === 'pending' ? 'pending' : (b.status === 'confirmed' && b.slot_date >= todayAthens() ? 'upcoming' : 'archive');

  function calendarView(month) {
    if (failed.bookings) return loadError('bookings');
    if (!data.bookings) return `<div class="panel">${skeleton}</div>`;
    const today = todayAthens();
    if (!calDay || calDay.slice(0, 7) !== month) calDay = today.slice(0, 7) === month ? today : `${month}-01`;
    const byDay = {};
    data.bookings.filter(b => b.status === 'pending' || b.status === 'confirmed')
      .sort((a, b) => a.slot_time.localeCompare(b.slot_time))
      .forEach(b => { (byDay[b.slot_date] = byDay[b.slot_date] || []).push(b); });
    const closedDays = new Set((data.blocks || []).filter(b => !b.slot_time).map(b => b.slot_date));
    const first = new Date(`${month}-01T12:00:00Z`);
    const dayCount = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    let cells = '<span class="cal-pad"></span>'.repeat((first.getUTCDay() + 6) % 7);
    for (let day = 1; day <= dayCount; day++) {
      const key = `${month}-${pad(day)}`, list = byDay[key] || [], waiting = list.filter(b => b.status === 'pending').length;
      const label = `${longDate(key)}: ${list.length ? `${list.length} ραντεβού${waiting ? `, ${waiting} σε αναμονή` : ''}` : 'κανένα ραντεβού'}${closedDays.has(key) ? ', κλειστή ημέρα' : ''}`;
      cells += `<button type="button" class="cal-cell" data-act="day" data-date="${key}" aria-label="${esc(label)}" aria-pressed="${key === calDay}" ${key === today ? 'aria-current="date"' : ''}>
        <span class="cal-top"><span class="num">${day}</span>${list.length ? `<span class="cal-count">${list.length}</span>` : ''}</span>
        ${closedDays.has(key) ? '<span class="cal-closed">Κλειστή</span>' : ''}
        ${list.slice(0, 3).map(b => `<span class="chip ${b.status}">${esc(b.slot_time)} ${esc(b.name)}</span>`).join('')}
        ${list.length > 3 ? `<span class="cal-more">+${list.length - 3} ακόμη</span>` : ''}
      </button>`;
    }
    const dayList = byDay[calDay] || [];
    const dayBlocks = (data.blocks || []).filter(b => b.slot_date === calDay);
    const monthName = new Intl.DateTimeFormat('el-GR', { timeZone: 'UTC', month: 'long', year: 'numeric' }).format(first);
    return `<div class="cal">
      <section class="panel" aria-label="Μήνας">
        <div class="cal-head"><h2>${esc(monthName)}</h2><a class="btn" href="#calendar/${shiftMonth(month, -1)}" aria-label="Προηγούμενος μήνας">‹</a><button type="button" class="btn" data-act="today">Σήμερα</button><a class="btn" href="#calendar/${shiftMonth(month, 1)}" aria-label="Επόμενος μήνας">›</a></div>
        <div class="cal-dow" aria-hidden="true">${['Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ', 'Κυρ'].map(d => `<span>${d}</span>`).join('')}</div>
        <div class="cal-grid">${cells}</div>
        <p class="cal-legend"><span class="chip confirmed">Επιβεβαιωμένο</span><span class="chip pending">Σε αναμονή</span></p>
      </section>
      <section class="panel cal-day" aria-live="polite" aria-label="Ραντεβού ημέρας">
        <div class="cal-head"><h2>${esc(longDate(calDay))}</h2></div>
        ${dayBlocks.map(b => `<p class="banner" style="margin:0 14px 12px">${b.slot_time ? `Η ώρα ${esc(b.slot_time)} είναι κλειστή` : 'Η ημέρα είναι κλειστή για κρατήσεις'}${b.reason ? `: ${esc(b.reason)}` : '.'}</p>`).join('')}
        ${dayList.length ? dayList.map(b => `<button type="button" class="row" data-act="open-booking" data-id="${b.id}"><span class="top"><span>${esc(b.slot_time)} · ${esc(b.name)}</span><span class="badge ${b.status}">${STATUS[b.status]}</span></span><span class="sub">${FORMAT[b.format]}${b.phone ? ` · ${esc(b.phone)}` : ''}</span></button>`).join('') : '<p class="empty">Κανένα ραντεβού αυτή την ημέρα.</p>'}
      </section>
    </div>`;
  }

  function messagesView(tab) {
    return splitView('messages', messageList(tab),
      (m, on) => `<button type="button" class="row ${m.status === 'new' ? 'unread' : ''}" data-act="select" data-id="${m.id}" ${on ? 'aria-current="true"' : ''}><span class="top"><span>${esc(m.name)}${m.status === 'new' ? ' <span class="small">(νέο)</span>' : ''}</span><span class="small muted">${esc(stamp(m.created_at))}</span></span><span class="sub">${esc(m.message)}</span></button>`,
      m => `<div class="detail-head"><div><h2>${esc(m.name)}</h2><p class="muted">${esc(stamp(m.created_at))}</p></div>${m.status === 'archived' ? '<span class="badge archived">Αρχειοθετημένο</span>' : ''}</div>
          ${detailError ? `<p class="banner error">${esc(detailError)}</p>` : ''}
          <div class="actions"><a class="btn primary" href="mailto:${esc(encodeURIComponent(m.email))}?subject=${encodeURIComponent(m.lang === 'en' ? 'Re: your message' : 'Απάντηση στο μήνυμά σας')}">Απάντηση με email</a>${m.status === 'archived' ? '<button type="button" class="btn" data-act="mstatus" data-to="read">Επαναφορά στα εισερχόμενα</button>' : '<button type="button" class="btn" data-act="mstatus" data-to="archived">Αρχειοθέτηση</button>'}</div>
          <dl class="facts"><dt>Email</dt><dd><a href="mailto:${esc(m.email)}">${esc(m.email)}</a></dd>${m.phone ? `<dt>Τηλέφωνο</dt><dd><a href="tel:${esc(m.phone.replace(/[^+\d]/g, ''))}">${esc(m.phone)}</a></dd>` : ''}<dt>Μήνυμα</dt><dd>${esc(m.message)}</dd></dl>
          <details class="more"><summary>Περισσότερες ενέργειες</summary><div><button type="button" class="btn danger" data-act="delete">Οριστική διαγραφή…</button></div></details>`,
      tab === 'archive' ? 'Το αρχείο είναι άδειο.' : 'Δεν υπάρχουν μηνύματα.');
  }

  const WEEKDAYS = [[1, 'Δευτέρα'], [2, 'Τρίτη'], [3, 'Τετάρτη'], [4, 'Πέμπτη'], [5, 'Παρασκευή'], [6, 'Σάββατο'], [0, 'Κυριακή']];
  const options = (values, current, label = v => v) => values.map(v => `<option value="${v}" ${String(v) === String(current) ? 'selected' : ''}>${label(v)}</option>`).join('');
  function slotTimes(s) {
    const times = [];
    for (let m = s.start_hour * 60; m + s.duration_minutes <= s.end_hour * 60; m += s.duration_minutes) times.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
    return times;
  }

  function availabilityView() {
    const s = data.settings;
    const hours = failed.settings ? loadError('settings') : !s ? skeleton : `<form id="hours" class="card-form" style="display:grid;gap:16px">
        <fieldset class="days"><legend class="field" style="padding:0;margin-bottom:6px"><span>Ημέρες εργασίας</span></legend>${WEEKDAYS.map(([n, label]) => `<label><input type="checkbox" name="weekday" value="${n}" ${s.weekdays.includes(n) ? 'checked' : ''}> ${label}</label>`).join('')}</fieldset>
        <div class="grid-2">
          <label class="field"><span>Πρώτο ραντεβού</span><select name="start_hour">${options([...Array(17).keys()].map(i => i + 6), s.start_hour, v => `${pad(v)}:00`)}</select><span class="hint">Η ώρα που ξεκινά το πρώτο ραντεβού της ημέρας.</span></label>
          <label class="field"><span>Τέλος ημέρας</span><select name="end_hour">${options([...Array(17).keys()].map(i => i + 7), s.end_hour, v => `${pad(v)}:00`)}</select><span class="hint">Κανένα ραντεβού δεν τελειώνει μετά από αυτή την ώρα.</span></label>
          <label class="field"><span>Διάρκεια ραντεβού</span><select name="duration_minutes">${options([30, 45, 50, 60, 75, 90], s.duration_minutes, v => `${v} λεπτά`)}</select><span class="hint">Κάθε ώρα στο ημερολόγιο έχει αυτή τη διάρκεια.</span></label>
          <label class="field"><span>Κρατήσεις έως</span><select name="days_ahead">${options([30, 60, 90, 180], s.days_ahead, v => `${v} ημέρες μπροστά`)}</select><span class="hint">Πόσο μακριά στο μέλλον μπορεί να ζητήσει κάποιος ραντεβού.</span></label>
        </div>
        <div class="form-foot"><button class="btn primary" type="submit">Αποθήκευση ωραρίου</button><span role="status" class="${settingsNote.startsWith('!') ? 'field' : 'muted'}">${settingsNote.startsWith('!') ? `<span class="error">${esc(settingsNote.slice(1))}</span>` : esc(settingsNote)}</span></div>
      </form>`;
    const today = todayAthens();
    const blocks = failed.blocks ? loadError('blocks') : !data.blocks ? skeleton : `
        ${data.blocks.filter(b => b.slot_date >= today).length ? `<ul class="blocks">${data.blocks.filter(b => b.slot_date >= today).map(b => `<li><span><strong>${esc(longDate(b.slot_date))}</strong> · ${b.slot_time ? esc(b.slot_time) : 'Όλη η ημέρα'}${b.reason ? `<br><span class="muted small">${esc(b.reason)}</span>` : ''}</span><button type="button" class="btn" data-act="unblock" data-id="${b.id}">Άνοιγμα ξανά</button></li>`).join('')}</ul>` : '<p class="muted">Δεν έχετε κλείσει καμία ημέρα ή ώρα.</p>'}
        <form id="block" class="grid-3">
          <label class="field"><span>Ημερομηνία</span><input type="date" name="slot_date" min="${today}" required></label>
          <label class="field"><span>Ώρα</span><select name="slot_time"><option value="">Όλη η ημέρα</option>${s ? options(slotTimes(s), '') : ''}</select></label>
          <label class="field"><span>Λόγος (προαιρετικά)</span><input type="text" name="reason" maxlength="200" placeholder="π.χ. άδεια"></label>
          <div class="form-foot" style="grid-column:1/-1"><button class="btn" type="submit">Κλείσιμο ημέρας ή ώρας</button>${blockError ? `<span class="field"><span class="error">${esc(blockError)}</span></span>` : ''}</div>
        </form>`;
    return `<div class="cards">
      <section class="panel card" aria-labelledby="hours-title"><div><h2 id="hours-title">Ωράριο</h2><p class="muted">Οι ώρες που βλέπουν οι επισκέπτες στο ημερολόγιο του ιστότοπου (ώρα Ελλάδας).</p></div>${hours}</section>
      <section class="panel card" aria-labelledby="blocks-title"><div><h2 id="blocks-title">Κλειστές ημέρες και ώρες</h2><p class="muted">Για άδειες, αργίες ή ώρες που δεν θέλετε να δέχεστε αιτήματα.</p></div>${blocks}</section>
    </div>`;
  }

  // ---- Toast with Undo, confirm dialog ----
  let toastTimer = 0, undoAction = null;
  function toast(text, undo) {
    clearTimeout(toastTimer); undoAction = undo || null;
    toastEl.innerHTML = `<span>${esc(text)}</span>${undo ? '<button type="button" data-undo>Αναίρεση</button>' : ''}`;
    toastEl.hidden = false;
    toastTimer = setTimeout(() => { toastEl.hidden = true; undoAction = null; }, 9000);
  }
  toastEl.addEventListener('click', event => {
    if (!event.target.closest('[data-undo]') || !undoAction) return;
    const action = undoAction; undoAction = null; toastEl.hidden = true; action();
  });
  function confirmDelete(title, text) {
    return new Promise(resolve => {
      confirmEl.innerHTML = `<h2 id="confirm-title">${esc(title)}</h2><p>${esc(text)}</p><div class="actions"><button type="button" class="btn" data-answer="no" autofocus>Άκυρο</button><button type="button" class="btn danger" data-answer="yes">Διαγραφή</button></div>`;
      confirmEl.returnValue = '';
      confirmEl.onclick = event => { const answer = event.target.closest('[data-answer]'); if (answer) confirmEl.close(answer.dataset.answer); };
      confirmEl.onclose = () => resolve(confirmEl.returnValue === 'yes');
      confirmEl.showModal();
    });
  }

  // ---- Actions ----
  const replaceRow = (name, row) => { data[name] = data[name].map(r => r.id === row.id ? row : r); };

  async function setBookingStatus(id, to, isUndo) {
    const before = data.bookings.find(b => b.id === id);
    if (!before) return;
    detailError = '';
    try {
      const [row] = await api('PATCH', `bookings?id=eq.${id}`, { status: to });
      replaceRow('bookings', row);
      if (!isUndo) toast({ confirmed: 'Το ραντεβού επιβεβαιώθηκε.', declined: 'Το αίτημα απορρίφθηκε.', cancelled: 'Το ραντεβού ακυρώθηκε.', pending: 'Το αίτημα επανήλθε σε αναμονή.' }[to], () => setBookingStatus(id, before.status, true));
      else selected.bookings = id;
    } catch (error) {
      detailError = error.status === 409 ? 'Η ώρα αυτή έχει πλέον άλλο αίτημα, οπότε η αλλαγή δεν έγινε.' : 'Η αλλαγή δεν αποθηκεύτηκε. Δοκιμάστε ξανά.';
    }
    if (session) render();
  }

  async function setMessageStatus(id, to, quiet) {
    const before = data.messages.find(m => m.id === id);
    if (!before) return;
    detailError = '';
    try {
      const [row] = await api('PATCH', `messages?id=eq.${id}`, { status: to });
      replaceRow('messages', row);
      if (!quiet) toast(to === 'archived' ? 'Το μήνυμα αρχειοθετήθηκε.' : 'Το μήνυμα επανήλθε στα εισερχόμενα.', () => setMessageStatus(id, before.status, true));
    } catch { if (!quiet) detailError = 'Η αλλαγή δεν αποθηκεύτηκε. Δοκιμάστε ξανά.'; }
    if (session) render();
  }

  async function removeSelected(view) {
    const table = view, row = data[view].find(r => r.id === selected[view]);
    if (!row) return;
    const sure = await confirmDelete(
      view === 'bookings' ? `Οριστική διαγραφή του αιτήματος από ${row.name};` : `Οριστική διαγραφή του μηνύματος από ${row.name};`,
      'Τα στοιχεία σβήνονται από τη βάση δεδομένων και δεν μπορούν να επανέλθουν.');
    if (!sure) return;
    try {
      await api('DELETE', `${table}?id=eq.${row.id}`);
      data[view] = data[view].filter(r => r.id !== row.id); selected[view] = null;
      toast('Διαγράφηκε οριστικά.');
    } catch { detailError = 'Η διαγραφή δεν έγινε. Δοκιμάστε ξανά.'; }
    render();
  }

  app.addEventListener('click', async event => {
    const target = event.target.closest('[data-act]');
    if (!target) return;
    const { view } = route(), act = target.dataset.act;
    if (act === 'logout') {
      try { await fetch(`${BASE}/auth/v1/logout`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${session.access}` } }); } catch { /* sign out locally anyway */ }
      saveSession(null); Object.keys(data).forEach(k => { data[k] = null; }); loginNote = ''; render();
    } else if (act === 'sidebar') {
      collapsed = !collapsed;
      try { localStorage.setItem('maria-admin-sidebar', collapsed ? 'collapsed' : 'open'); } catch { /* not remembered */ }
      render(); app.querySelector('[data-act=sidebar]').focus();
    } else if (act === 'reload') {
      data[target.dataset.name] = null; render(); load(target.dataset.name);
    } else if (act === 'select') {
      selected[view] = target.dataset.id; detailError = '';
      const message = view === 'messages' && data.messages.find(m => m.id === target.dataset.id);
      render();
      (matchMedia('(max-width: 860px)').matches ? app.querySelector('.back') : app.querySelector(`[data-id="${target.dataset.id}"]`))?.focus();
      if (message && message.status === 'new') setMessageStatus(message.id, 'read', true);
    } else if (act === 'day') {
      calDay = target.dataset.date; render(); app.querySelector(`[data-date="${calDay}"]`)?.focus();
    } else if (act === 'today') {
      calDay = todayAthens();
      if (location.hash === `#calendar/${calDay.slice(0, 7)}`) render(); else location.hash = `#calendar/${calDay.slice(0, 7)}`;
    } else if (act === 'open-booking') {
      const booking = data.bookings.find(b => b.id === target.dataset.id);
      if (booking) { selected.bookings = booking.id; location.hash = `#bookings/${bookingTab(booking)}`; }
    } else if (act === 'back') {
      const id = selected[view]; selected[view] = null; render(); app.querySelector(`[data-id="${id}"]`)?.focus();
    } else if (act === 'status') {
      setBookingStatus(selected.bookings, target.dataset.to, false);
    } else if (act === 'mstatus') {
      setMessageStatus(selected.messages, target.dataset.to, false);
    } else if (act === 'delete') {
      removeSelected(view);
    } else if (act === 'unblock') {
      const block = data.blocks.find(b => b.id === target.dataset.id);
      try {
        await api('DELETE', `blocked_slots?id=eq.${block.id}`);
        data.blocks = data.blocks.filter(b => b.id !== block.id);
        toast('Άνοιξε ξανά για κρατήσεις.', async () => {
          try { await api('POST', 'blocked_slots', { slot_date: block.slot_date, slot_time: block.slot_time, reason: block.reason }); } catch { /* shown after reload */ }
          load('blocks');
        });
      } catch { blockError = 'Η αλλαγή δεν αποθηκεύτηκε. Δοκιμάστε ξανά.'; }
      render();
    }
  });

  app.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target, values = new FormData(form);
    if (form.id === 'login') {
      const button = form.querySelector('button'); button.disabled = true; loginError = '';
      try {
        await auth('password', { email: String(values.get('email')).trim(), password: values.get('password') });
        const allowed = await api('POST', 'rpc/is_admin', {});
        if (allowed !== true) { saveSession(null); loginError = 'Αυτός ο λογαριασμός δεν έχει πρόσβαση στη διαχείριση.'; }
        else { loginNote = ''; loadAll(); }
      } catch (error) {
        saveSession(null);
        loginError = error.status === 400 ? 'Λάθος email ή κωδικός. Δοκιμάστε ξανά.' : 'Η σύνδεση δεν έγινε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.';
      }
      render();
    } else if (form.id === 'hours') {
      const weekdays = values.getAll('weekday').map(Number), start = Number(values.get('start_hour')), end = Number(values.get('end_hour')), duration = Number(values.get('duration_minutes'));
      if (!weekdays.length) settingsNote = '!Επιλέξτε τουλάχιστον μία ημέρα εργασίας.';
      else if (end * 60 < start * 60 + duration) settingsNote = '!Το τέλος ημέρας πρέπει να είναι αρκετά μετά το πρώτο ραντεβού ώστε να χωρά ένα ραντεβού.';
      else {
        try {
          const [row] = await api('PATCH', 'settings?id=eq.1', { weekdays, start_hour: start, end_hour: end, duration_minutes: duration, days_ahead: Number(values.get('days_ahead')) });
          data.settings = row; settingsNote = 'Αποθηκεύτηκε. Ισχύει αμέσως στον ιστότοπο.';
        } catch { settingsNote = '!Το ωράριο δεν αποθηκεύτηκε. Δοκιμάστε ξανά.'; }
      }
      render();
    } else if (form.id === 'block') {
      blockError = '';
      try {
        const [row] = await api('POST', 'blocked_slots', { slot_date: values.get('slot_date'), slot_time: values.get('slot_time') || null, reason: String(values.get('reason')).trim() || null });
        data.blocks = [...data.blocks, row].sort((a, b) => (a.slot_date + (a.slot_time || '')).localeCompare(b.slot_date + (b.slot_time || '')));
        toast('Κλείστηκε για κρατήσεις.');
      } catch (error) { blockError = error.status === 409 ? 'Αυτή η ημέρα ή ώρα είναι ήδη κλειστή.' : 'Δεν αποθηκεύτηκε. Δοκιμάστε ξανά.'; }
      render();
    }
  });

  // Own note: saved when leaving the field.
  app.addEventListener('change', async event => {
    const id = event.target.dataset && event.target.dataset.note;
    if (!id) return;
    const state = document.getElementById('note-state');
    try {
      const [row] = await api('PATCH', `bookings?id=eq.${id}`, { admin_note: event.target.value.trim() || null });
      replaceRow('bookings', row);
      if (state) state.textContent = 'Αποθηκεύτηκε.';
    } catch { if (state) state.textContent = 'Η σημείωση δεν αποθηκεύτηκε. Δοκιμάστε ξανά.'; }
  });

  window.addEventListener('hashchange', () => { detailError = ''; settingsNote = ''; blockError = ''; render(); });
  render();
  if (BASE && KEY && session) loadAll();
})();
