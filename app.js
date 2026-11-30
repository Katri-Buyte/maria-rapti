'use strict';
const translations = {
  el: {
    chooseTime:'Βρείτε μια ώρα', faqNav:'Απορίες', stepsTitle:'Το πρώτο βήμα, απλά.', step1Title:'Επιλέξτε χρόνο', step1Text:'Δείτε το ημερολόγιο και στείλτε αίτημα για την ώρα που σας εξυπηρετεί.', step2Title:'Επικοινωνήστε', step2Text:'Το αίτημά σας χρειάζεται επιβεβαίωση. Θα λάβετε απάντηση με email.', step3Title:'Συζητήστε το επόμενο βήμα', step3Text:'Ρωτήστε για τον τρόπο, τη διάρκεια και το κόστος της πρώτης συνάντησης.',
    faqTitle:'Πριν ξεκινήσουμε.', faqIntro:'Μερικές απαντήσεις για να κάνετε το επόμενο βήμα με περισσότερη σαφήνεια.', faqMore:'Έχετε άλλη ερώτηση;', faq1Title:'Η επιλογή ώρας επιβεβαιώνει το ραντεβού;', faq1Text:'Όχι ακόμη. Το αίτημά σας αποστέλλεται και η ώρα κρατείται προσωρινά για εσάς. Το ραντεβού ισχύει μόνο όταν λάβετε επιβεβαίωση με email.', faq2Title:'Μπορώ να επιλέξω διαδικτυακή συνάντηση;', faq2Text:'Μπορείτε να δηλώσετε διαδικτυακή ή δια ζώσης συνάντηση ως προτίμηση. Ο τρόπος και η διαθεσιμότητα συμφωνούνται απευθείας με τη Μαρία.', faq3Title:'Ποια είναι η διάρκεια και το κόστος;', faq3Text:'Το ημερολόγιο εμφανίζει ενδεικτικές επιλογές 60 λεπτών. Η πραγματική διάρκεια και η αμοιβή θα διευκρινιστούν πριν από την επιβεβαίωση της συνάντησης.', faq4Title:'Πώς αλλάζω ή ακυρώνω το αίτημά μου;', faq4Text:'Στείλτε ένα μήνυμα από τη φόρμα επικοινωνίας ή απαντήστε στο email που λάβατε. Η ώρα ελευθερώνεται μόλις γίνει η αλλαγή.',
    appointmentNav:'Ραντεβού',
    heroWord:'μαζί.', discover:'Γνωριστείτε μαζί μου', identityText:'Δύο θέσεις. Ένας χώρος για εσάς.',
    skip:'Μετάβαση στο περιεχόμενο', profession:'Ψυχολόγος', navApproach:'Προσέγγιση', navSupport:'Υποστήριξη', navContact:'Επικοινωνία',
    heroTitle:'Χώρος για εσάς.', heroText:'Κάθε διαδρομή ξεκινά με μια συζήτηση. Με χώρο για όσα νιώθετε και χρόνο για όσα χρειάζεστε.', heroButton:'Ας μιλήσουμε',
    approachLabel:'Η προσέγγιση', approachTitle:'Με τον δικό σας ρυθμό.', approachText:'Μια συζήτηση μπορεί να δώσει χώρο στις σκέψεις, στα συναισθήματα και στις ανάγκες σας. Η προσέγγιση ξεκινά με την προσεκτική ακρόαση και τον σεβασμό στη μοναδικότητα κάθε ανθρώπου, χωρίς βιασύνη και χωρίς κριτική.', profileNote:'Το βιογραφικό και οι σπουδές θα προστεθούν σύντομα.',
    supportLabel:'Υποστήριξη', support1Title:'Άγχος & καθημερινότητα', support1Text:'Χώρος για να μιλήσετε για όσα σας πιέζουν, να αναγνωρίσετε τις ανάγκες σας και να εξερευνήσετε τη σχέση σας με τις απαιτήσεις της καθημερινότητας.', support2Title:'Σχέσεις & όρια', support2Text:'Διερεύνηση των σχέσεων, της επικοινωνίας και των προσωπικών σας ορίων, με προσοχή σε όσα χρειάζεστε στη σύνδεσή σας με τους άλλους.', support3Title:'Αλλαγές & αυτογνωσία', support3Text:'Χώρος για τις μεταβάσεις, τα ερωτήματα και τις επιλογές σας. Μια ευκαιρία να γνωρίσετε καλύτερα τον εαυτό σας και όσα έχουν σημασία για εσάς.',
    contactTitle:'Το πρώτο βήμα μπορεί να είναι μια συζήτηση.', contactText:'Για πληροφορίες ή για να συζητήσουμε ένα πρώτο ραντεβού, μπορείτε να επικοινωνήσετε μαζί μου.', phone:'Τηλέφωνο', office:'Χώρος συναντήσεων', pending:'Τα στοιχεία επικοινωνίας θα προστεθούν σύντομα.', placeholder:'Θα προστεθεί σύντομα', footer:'Με χώρο για εσάς.', top:'Επιστροφή στην αρχή', nav:'Κύρια πλοήγηση', home:'Αρχική', description:'Ένας χώρος για να είστε ο εαυτός σας. Γνωρίστε την προσέγγιση της Μαρίας και βρείτε πληροφορίες επικοινωνίας.'
  },
  en: {
    chooseTime:'Find a time', faqNav:'FAQs', stepsTitle:'A simple first step.', step1Title:'Choose a time', step1Text:'Explore the calendar and send a request for a time that works for you.', step2Title:'Get in touch', step2Text:'Your request needs to be confirmed. You will get a reply by email.', step3Title:'Discuss what comes next', step3Text:'Ask about the format, duration and fee for an initial meeting.',
    faqTitle:'Before we begin.', faqIntro:'A few answers to help you take the next step with more clarity.', faqMore:'Have another question?', faq1Title:'Does choosing a time confirm my appointment?', faq1Text:'Not yet. Your request is sent and the time is held for you for now. The appointment is only valid once you receive a confirmation by email.', faq2Title:'Can I choose an online meeting?', faq2Text:'You can select an online or in-person meeting as your preference. The format and availability are agreed directly with Maria.', faq3Title:'How long is a meeting, and what does it cost?', faq3Text:'The calendar shows example 60-minute slots. The actual duration and fee will be discussed before your meeting is confirmed.', faq4Title:'How do I change or cancel my request?', faq4Text:'Send a message through the contact form or reply to the email you received. The time is freed as soon as the change is made.',
    appointmentNav:'Appointments',
    heroWord:'together.', discover:'Get to know me', identityText:'Two chairs. A space for you.',
    skip:'Skip to content', profession:'Psychologist', navApproach:'Approach', navSupport:'Support', navContact:'Contact',
    heroTitle:'A space for you.', heroText:'Every journey begins with a conversation. With room for what you feel and time for what you need.', heroButton:'Let’s talk',
    approachLabel:'The approach', approachTitle:'At your own pace.', approachText:'A conversation can make room for your thoughts, feelings and needs. The approach begins with careful listening and respect for each person’s individuality, without rushing and without judgement.', profileNote:'Biography and qualifications will be added soon.',
    supportLabel:'Support', support1Title:'Stress & everyday life', support1Text:'Space to talk about what feels difficult, recognise your needs and explore your relationship with the demands of everyday life.', support2Title:'Relationships & boundaries', support2Text:'Explore relationships, communication and personal boundaries, with attention to what you need in your connections with others.', support3Title:'Change & self-understanding', support3Text:'Room for transitions, questions and choices. An opportunity to understand yourself better and explore what matters to you.',
    contactTitle:'The first step can be a conversation.', contactText:'For more information or to discuss an initial appointment, you can get in touch with me.', phone:'Phone', office:'Meeting location', pending:'Contact details will be added soon.', placeholder:'Coming soon', footer:'With space for you.', top:'Back to top', nav:'Main navigation', home:'Home', description:'A space to be yourself. Discover Maria’s approach and find contact information.'
  }
};
const config = window.SITE_CONFIG;
function setLanguage(language) {
  const lang = language === 'en' ? 'en' : 'el';
  const copy = translations[lang];
  document.documentElement.lang = lang;
  document.title = `${config.name[lang]} | ${copy.profession}`;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = copy[element.dataset.i18n]; });
  document.querySelectorAll('[data-name]').forEach(element => { element.textContent = config.name[lang]; });
  document.querySelectorAll('[data-surname]').forEach(element => { element.textContent = config.surname[lang]; });
  document.querySelector('.header .brand').setAttribute('aria-label', `${config.name[lang]} — ${copy.home}`);
  document.querySelector('[data-nav]').setAttribute('aria-label', copy.nav);
  document.querySelector('[data-support]').setAttribute('aria-label', copy.supportLabel);
  document.querySelectorAll('[data-lang]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
  ['email','phone','address'].forEach(field => {
    const container = document.querySelector(`[data-contact="${field}"]`);
    const value = field === 'address' ? config.address[lang] : config[field];
    container.replaceChildren();
    if (value && field !== 'address') {
      const link = document.createElement('a');
      link.textContent = value;
      link.href = field === 'email' ? `mailto:${value}` : `tel:${value.replace(/[^+\d]/g,'')}`;
      container.append(link);
    } else container.textContent = value || copy.placeholder;
  });
  document.querySelector('[data-pending]').hidden = Boolean(config.email && config.phone && config.address[lang]);
  try { localStorage.setItem('maria-language', lang); } catch { /* Still works when browser storage is disabled. */ }
  document.dispatchEvent(new CustomEvent('site-language-change'));
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
document.getElementById('year').textContent = new Date().getFullYear();
let initialLanguage = 'el';
try { initialLanguage = localStorage.getItem('maria-language') || 'el'; } catch { /* Default to Greek. */ }
setLanguage(initialLanguage);

// Keep the original watermark colours in both themes.
(() => {
  const button = document.querySelector('.theme-toggle');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  let explicitPreference = false;
  try { explicitPreference = ['light','dark'].includes(localStorage.getItem('maria-theme')); } catch {}
  function updateThemeControl() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const greek = document.documentElement.lang === 'el';
    const label = greek ? (dark ? 'Φωτεινή εμφάνιση' : 'Σκοτεινή εμφάνιση') : (dark ? 'Switch to light mode' : 'Switch to dark mode');
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
    button.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#14231e' : '#f7f8f3';
  }
  button.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    explicitPreference = true;
    try { localStorage.setItem('maria-theme',theme); } catch {}
    updateThemeControl();
  });
  systemTheme.addEventListener('change', event => {
    if (!explicitPreference) { document.documentElement.dataset.theme = event.matches ? 'dark' : 'light'; updateThemeControl(); }
  });
  document.addEventListener('site-language-change', updateThemeControl);
  updateThemeControl();
})();

'use strict';
const extraCopy = {"el": {"aboutTitle": "Γνωρίστε τη Μαρία.", "portrait": "Προσθέστε εδώ ένα πορτρέτο της Μαρίας.", "profileName": "Ράπτη Μαρία Αγγελική", "bio": "Προσθέστε εδώ το προσωπικό βιογραφικό και την επαγγελματική εμπειρία.", "qualifications": "Προσθέστε εδώ επιβεβαιωμένες σπουδές, άδεια άσκησης και επιμορφώσεις.", "method": "Προσθέστε εδώ τη θεραπευτική προσέγγιση και σε ποιους απευθύνονται οι υπηρεσίες.", "firstTitle": "Η πρώτη σας συνάντηση.", "firstIntro": "Μερικά σημεία που μπορείτε να συζητήσετε πριν ξεκινήσετε.", "expect": "Τι να περιμένετε", "expectText": "Προσθέστε εδώ πώς γίνεται η πρώτη συνάντηση και τι περιλαμβάνει.", "prepare": "Πριν τη συνάντηση", "prepareText": "Μπορείτε να σημειώσετε τις ερωτήσεις σας για τον τρόπο συνεργασίας, την εμπιστευτικότητα και τα πρακτικά θέματα.", "next": "Το επόμενο βήμα", "nextText": "Προσθέστε εδώ πώς συζητούνται οι στόχοι και η συνέχεια των συναντήσεων.", "detailsTitle": "Πρακτικά, με σαφήνεια.", "durationInfo": "Διάρκεια", "durationInfoValue": "Προσθέστε εδώ τη διάρκεια της συνεδρίας.", "fees": "Αμοιβή", "feesValue": "Προσθέστε εδώ την αμοιβή και τους τρόπους πληρωμής.", "formats": "Τρόπος συνάντησης", "formatsValue": "Προσθέστε εδώ τις διαθέσιμες δια ζώσης και διαδικτυακές επιλογές.", "cancellation": "Αλλαγές & ακυρώσεις", "cancellationValue": "Προσθέστε εδώ την πολιτική αλλαγών και ακυρώσεων.", "officeTitle": "Ο χώρος μας.", "officePhoto": "Προσθέστε εδώ φωτογραφίες του γραφείου.", "directions": "Προσθέστε εδώ διεύθυνση, οδηγίες πρόσβασης και σύνδεσμο χάρτη.", "access": "Προσθέστε εδώ πληροφορίες για πρόσβαση χωρίς σκαλοπάτια, όροφο και ανελκυστήρα.", "parking": "Προσθέστε εδώ πληροφορίες για στάθμευση και μέσα μεταφοράς.", "articlesTitle": "Χώρος για σκέψη.", "articlesIntro": "Εδώ θα προστεθούν σύντομα άρθρα, με την επιμέλεια της Μαρίας.", "article1": "Άρθρο 1", "articleBody1": "Προσθέστε εδώ τίτλο, σύντομη εισαγωγή και το πλήρες άρθρο στα ελληνικά και στα αγγλικά.", "article2": "Άρθρο 2", "articleBody2": "Προσθέστε εδώ τίτλο, σύντομη εισαγωγή και το πλήρες άρθρο στα ελληνικά και στα αγγλικά.", "article3": "Άρθρο 3", "articleBody3": "Προσθέστε εδώ τίτλο, σύντομη εισαγωγή και το πλήρες άρθρο στα ελληνικά και στα αγγλικά.", "privacyTitle": "Τα στοιχεία σας.", "privacyActual": "Όταν στέλνετε αίτημα ραντεβού ή μήνυμα, τα στοιχεία που συμπληρώνετε (όνομα, ηλικία, email, τηλέφωνο, σημείωση) αποθηκεύονται σε ασφαλή βάση δεδομένων στην ΕΕ. Τα βλέπει μόνο όποιος διαχειρίζεται τα ραντεβού, για να σας απαντήσει. Ο ιστότοπος δεν χρησιμοποιεί analytics ή cookies παρακολούθησης.", "privacySensitive": "Μην συμπεριλαμβάνετε ιατρικό ιστορικό ή ευαίσθητες προσωπικές πληροφορίες. Μπορείτε να ζητήσετε τη διαγραφή των στοιχείων σας οποιαδήποτε στιγμή.", "privacyPending": "Προσθέστε εδώ την πλήρη ενημέρωση απορρήτου: υπεύθυνο επεξεργασίας, χρόνο διατήρησης των στοιχείων και τρόπο επικοινωνίας για θέματα δεδομένων.", "accessTitle": "Διαβάστε με άνεση.", "largeText": "Μεγαλύτερα γράμματα", "reduceMotion": "Περιορισμός κίνησης", "exportTitle": "Το ραντεβού στο ημερολόγιό σας.", "exportHelp": "Μετά την προσωπική επιβεβαίωση από τη Μαρία, συμπληρώστε τα συμφωνημένα στοιχεία για λήψη αρχείου ημερολογίου (.ics). Εισάγεται σε Google Calendar, Outlook και Apple Calendar. Δεν στέλνει αίτημα ούτε επιβεβαιώνει ραντεβού.", "confirmed-date": "Ημερομηνία", "confirmed-time": "Ώρα Ελλάδας", "confirmed-duration": "Συμφωνημένη διάρκεια (λεπτά)", "confirmedCheck": "Έχω ήδη λάβει προσωπική επιβεβαίωση για αυτά τα στοιχεία.", "downloadCalendar": "Λήψη αρχείου ημερολογίου", "aboutLink": "Η Μαρία", "firstLink": "Πρώτη συνάντηση", "detailsLink": "Πρακτικά", "officeLink": "Ο χώρος", "articlesLink": "Άρθρα", "accessLink": "Αναγνωσιμότητα"}, "en": {"aboutTitle": "Meet Maria.", "portrait": "Add Maria’s portrait here.", "profileName": "Rapti Maria Aggeliki", "bio": "Add a personal biography and professional experience here.", "qualifications": "Add verified qualifications, professional registration and training here.", "method": "Add the therapeutic approach and who the services are for here.", "firstTitle": "Your first meeting.", "firstIntro": "A few things you can discuss before getting started.", "expect": "What to expect", "expectText": "Add how the first meeting works and what it includes here.", "prepare": "Before your meeting", "prepareText": "You can note down questions about working together, confidentiality and practical arrangements.", "next": "What comes next", "nextText": "Add how goals and possible follow-up meetings are discussed here.", "detailsTitle": "The practical details.", "durationInfo": "Duration", "durationInfoValue": "Add the session duration here.", "fees": "Fees", "feesValue": "Add fees and payment methods here.", "formats": "Meeting options", "formatsValue": "Add available in-person and online options here.", "cancellation": "Changes & cancellations", "cancellationValue": "Add the rescheduling and cancellation policy here.", "officeTitle": "The meeting space.", "officePhoto": "Add office photos here.", "directions": "Add the address, directions and a map link here.", "access": "Add step-free access, floor and lift information here.", "parking": "Add parking and public transport information here.", "articlesTitle": "Room for reflection.", "articlesIntro": "Short articles reviewed by Maria will appear here.", "article1": "Article 1", "articleBody1": "Add a title, introduction and the full article in Greek and English here.", "article2": "Article 2", "articleBody2": "Add a title, introduction and the full article in Greek and English here.", "article3": "Article 3", "articleBody3": "Add a title, introduction and the full article in Greek and English here.", "privacyTitle": "Your information.", "privacyActual": "When you send an appointment request or a message, the details you enter (name, age, email, phone, note) are stored in a secure database in the EU. Only the person managing the appointments sees them, in order to reply to you. This website uses no analytics or tracking cookies.", "privacySensitive": "Please avoid medical history or sensitive personal information. You can ask for your details to be deleted at any time.", "privacyPending": "Add the full privacy notice here: who handles the data, how long details are kept and the contact for data enquiries.", "accessTitle": "Read comfortably.", "largeText": "Larger text", "reduceMotion": "Reduce motion", "exportTitle": "Your appointment in your calendar.", "exportHelp": "After Maria confirms your appointment directly, enter the agreed details to download a calendar file (.ics). Import it into Google Calendar, Outlook or Apple Calendar. This does not send a request or confirm a booking.", "confirmed-date": "Date", "confirmed-time": "Greece time", "confirmed-duration": "Agreed duration (minutes)", "confirmedCheck": "I have already received direct confirmation of these details.", "downloadCalendar": "Download calendar file", "aboutLink": "About Maria", "firstLink": "First meeting", "detailsLink": "Session details", "officeLink": "The office", "articlesLink": "Articles", "accessLink": "Reading options"}};
(() => {
 const root=document.documentElement;
 const update=()=>document.querySelectorAll('[data-extra]').forEach(el=>el.textContent=extraCopy[root.lang==='en'?'en':'el'][el.dataset.extra]);
 document.addEventListener('site-language-change',update);update();
 for(const [id,key] of [['large-text','largeText'],['reduce-motion','reduceMotion']]) {
  const button=document.getElementById(id);
  let active=false;try{active=localStorage.getItem('maria-'+key)==='true';}catch{}
  const apply=()=>{root.dataset[key]=String(active);button.setAttribute('aria-pressed',String(active));};apply();
  button.addEventListener('click',()=>{active=!active;apply();try{localStorage.setItem('maria-'+key,String(active));}catch{}});
 }
 // Convert an Athens wall-clock time to UTC, checking DST gaps explicitly.
 function athensUTC(date,time) {
  const wall=Date.parse(date+'T'+time+':00Z');let utc=wall;
  const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Athens',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  function wallValue(value){const p=Object.fromEntries(formatter.formatToParts(new Date(value)).map(x=>[x.type,x.value]));return Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}Z`);}
  for(let i=0;i<4;i++)utc+=wall-wallValue(utc);
  if(wallValue(utc)!==wall)throw new Error('Invalid local time');
  // Reject the repeated autumn hour rather than silently choose one occurrence.
  if(wallValue(utc-3600000)===wall || wallValue(utc+3600000)===wall)throw new Error('Ambiguous local time');
  return utc;
 }
 document.getElementById('calendar-export').addEventListener('submit',event=>{
  event.preventDefault();const greek=root.lang==='el';const status=document.getElementById('export-status');
  try{
   const start=athensUTC(document.getElementById('confirmed-date').value,document.getElementById('confirmed-time').value);
   const duration=Number(document.getElementById('confirmed-duration').value);
   if(!Number.isFinite(start)||!Number.isInteger(duration)||duration<1||duration>480)throw new Error('Invalid details');
   const stamp=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
   const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Maria Website//Appointments//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@maria-local','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(start),'DTEND:'+stamp(start+duration*60000),'SUMMARY:Appointment','END:VEVENT','END:VCALENDAR',''].join('\r\n');
   const url=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='appointment.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
   status.textContent=greek?'Το αρχείο δημιουργήθηκε. Ανοίξτε το ή εισαγάγετέ το στο ημερολόγιό σας.':'File created. Open it or import it into your calendar.';
  }catch{status.textContent=greek?'Ελέγξτε τα στοιχεία. Ώρες που συμπίπτουν με αλλαγή θερινής ώρας δεν υποστηρίζονται.':'Check the details. Times within a daylight-saving clock change are not supported.';}
 });
})();
