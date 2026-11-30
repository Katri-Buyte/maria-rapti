// Edit these details. Leave unavailable contact fields empty: no fake links are shown.
window.SITE_CONFIG = {
  name: { el: 'Ράπτη Μαρία Αγγελική', en: 'Rapti Maria Aggeliki' },
  surname: { el: '', en: '' },
  email: '',
  phone: '',
  address: { el: '', en: '' },

  // Supabase project that stores bookings and messages.
  // Both values are public by design (Project Settings > API). Never put the secret or service key here.
  backend: {
    url: 'https://zcwtkrylskbifihfozfj.supabase.co',
    anonKey: 'sb_publishable_Y2K_2IO8Yts2-kgi5K_XWw_u23ejMDW'
  },

  // Shown only until the real hours load from the database (Admin > Availability).
  appointments: {
    timeZone: 'Europe/Athens',
    weekdays: [1, 2, 3, 4, 5], // Sunday = 0, Monday = 1
    startHour: 10,
    endHour: 18,
    durationMinutes: 60,
    daysAhead: 90
  }
};
