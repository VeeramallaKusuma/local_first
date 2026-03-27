/**
 * LocalFirst PWA - Main Application Logic
 * Handles First Aid, Emergency Contacts, Location, and PWA features
 */

// ============ State ============
let contacts = JSON.parse(localStorage.getItem('localFirst_contacts') || '[]');
let firstAidData = [];
let editingContactId = null;
let currentLanguage = localStorage.getItem('localFirst_language') || 'en';

// ============ DOM Elements ============
const offlineBanner = document.getElementById('offline-banner');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const languageSelect = document.getElementById('language-select');
const installBtn = document.getElementById('install-btn');
const tabs = document.querySelectorAll('.tab');
const tabSections = document.querySelectorAll('.tab-content');
const firstAidSection = document.getElementById('firstaid-section');
const firstAidSearch = document.getElementById('firstaid-search');
const firstAidCategories = document.getElementById('firstaid-categories');
const guideDetail = document.getElementById('firstaid-guide');
const guideTitle = document.getElementById('guide-title');
const guideContent = document.getElementById('guide-content');
const backToCategories = document.getElementById('back-to-categories');
const addContactBtn = document.getElementById('add-contact-btn');
const contactsList = document.getElementById('contacts-list');
const contactForm = document.getElementById('contact-form');
const saveContactBtn = document.getElementById('save-contact-btn');
const cancelContactBtn = document.getElementById('cancel-contact-btn');
const locationStatus = document.getElementById('location-status');
const locationCoords = document.getElementById('location-coords');
const latValue = document.getElementById('lat-value');
const lngValue = document.getElementById('lng-value');
const copyLocationBtn = document.getElementById('copy-location-btn');
const mapsLink = document.getElementById('maps-link');
const refreshLocationBtn = document.getElementById('refresh-location-btn');
const sosBtn = document.getElementById('sos-btn');

const translations = {
  en: {
    tagline: 'Emergency Assistance Offline',
    languageLabel: 'Language',
    installApp: 'Install App',
    tabFirstAid: 'First Aid',
    tabContacts: 'Contacts',
    tabLocation: 'Location',
    searchPlaceholder: 'Search first aid guides...',
    back: '← Back',
    emergencyContacts: 'Emergency Contacts',
    addContact: '+ Add Contact',
    addEditContact: 'Add/Edit Contact',
    namePlaceholder: 'Name',
    phonePlaceholder: 'Phone Number',
    notesPlaceholder: 'Notes (optional)',
    save: 'Save',
    cancel: 'Cancel',
    yourLocation: 'Your Location',
    latitude: 'Latitude:',
    longitude: 'Longitude:',
    copyLocation: 'Copy Location',
    openInMaps: 'Open in Maps',
    refreshLocation: 'Refresh Location',
    fetchingLocation: 'Fetching location...',
    locationAcquired: 'Location acquired',
    geolocationNotSupported: 'Geolocation is not supported.',
    firstAidLoadError: 'Unable to load first aid guides. Check your connection and refresh.',
    noContacts: 'No emergency contacts. Tap "Add Contact" to add one.',
    edit: 'Edit',
    del: 'Delete',
    deleteConfirm: 'Delete this contact?',
    copied: 'Copied!',
    sosWithLocation: 'SOS - Location:',
    sosWithoutLocation: 'SOS - Open Location tab to share coordinates',
    offlineBanner: "You're offline. Content may be limited."
  },
  te: {
    tagline: 'అత్యవసర సహాయం ఆఫ్లైన్‌లో',
    languageLabel: 'భాష',
    installApp: 'యాప్ ఇన్‌స్టాల్ చేయండి',
    tabFirstAid: 'ప్రథమ చికిత్స',
    tabContacts: 'సంప్రదింపులు',
    tabLocation: 'ప్రదేశం',
    searchPlaceholder: 'ప్రథమ చికిత్స మార్గదర్శకాలను వెతకండి...',
    back: '← వెనక్కి',
    emergencyContacts: 'అత్యవసర సంప్రదింపులు',
    addContact: '+ సంప్రదింపు జోడించండి',
    addEditContact: 'సంప్రదింపును జోడించు/సవరించు',
    namePlaceholder: 'పేరు',
    phonePlaceholder: 'ఫోన్ నంబర్',
    notesPlaceholder: 'గమనికలు (ఐచ్చికం)',
    save: 'సేవ్ చేయండి',
    cancel: 'రద్దు',
    yourLocation: 'మీ ప్రదేశం',
    latitude: 'అక్షాంశం:',
    longitude: 'రేఖాంశం:',
    copyLocation: 'ప్రదేశం కాపీ చేయండి',
    openInMaps: 'మ్యాప్స్‌లో తెరవండి',
    refreshLocation: 'ప్రదేశం రిఫ్రెష్ చేయండి',
    fetchingLocation: 'ప్రదేశం పొందుతోంది...',
    locationAcquired: 'ప్రదేశం పొందబడింది',
    geolocationNotSupported: 'ఈ పరికరంలో జియోలొకేషన్ సపోర్ట్ లేదు.',
    firstAidLoadError: 'ప్రథమ చికిత్స మార్గదర్శకాలు లోడ్ కాలేదు. కనెక్షన్ చూసి మళ్లీ ప్రయత్నించండి.',
    noContacts: 'అత్యవసర సంప్రదింపులు లేవు. "సంప్రదింపు జోడించండి" నొక్కి జోడించండి.',
    edit: 'సవరించు',
    del: 'తొలగించు',
    deleteConfirm: 'ఈ సంప్రదింపును తొలగించాలా?',
    copied: 'కాపీ అయింది!',
    sosWithLocation: 'SOS - ప్రదేశం:',
    sosWithoutLocation: 'SOS - సమన్వయాలను పంచుకోవడానికి Location ట్యాబ్ తెరవండి',
    offlineBanner: 'మీరు ఆఫ్లైన్‌లో ఉన్నారు. కంటెంట్ పరిమితంగా ఉండవచ్చు.'
  },
  hi: {
    tagline: 'आपातकालीन सहायता ऑफलाइन',
    languageLabel: 'भाषा',
    installApp: 'ऐप इंस्टॉल करें',
    tabFirstAid: 'प्राथमिक उपचार',
    tabContacts: 'संपर्क',
    tabLocation: 'स्थान',
    searchPlaceholder: 'प्राथमिक उपचार गाइड खोजें...',
    back: '← वापस',
    emergencyContacts: 'आपातकालीन संपर्क',
    addContact: '+ संपर्क जोड़ें',
    addEditContact: 'संपर्क जोड़ें/संपादित करें',
    namePlaceholder: 'नाम',
    phonePlaceholder: 'फोन नंबर',
    notesPlaceholder: 'नोट्स (वैकल्पिक)',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    yourLocation: 'आपका स्थान',
    latitude: 'अक्षांश:',
    longitude: 'देशांतर:',
    copyLocation: 'स्थान कॉपी करें',
    openInMaps: 'मैप्स में खोलें',
    refreshLocation: 'स्थान रिफ्रेश करें',
    fetchingLocation: 'स्थान प्राप्त किया जा रहा है...',
    locationAcquired: 'स्थान प्राप्त हो गया',
    geolocationNotSupported: 'इस डिवाइस पर जियोलोकेशन समर्थित नहीं है।',
    firstAidLoadError: 'प्राथमिक उपचार गाइड लोड नहीं हुई। कनेक्शन जांचें और रिफ्रेश करें।',
    noContacts: 'कोई आपातकालीन संपर्क नहीं है। जोड़ने के लिए "संपर्क जोड़ें" दबाएं।',
    edit: 'संपादित करें',
    del: 'हटाएं',
    deleteConfirm: 'क्या इस संपर्क को हटाना है?',
    copied: 'कॉपी हो गया!',
    sosWithLocation: 'SOS - स्थान:',
    sosWithoutLocation: 'SOS - निर्देशांक साझा करने के लिए Location टैब खोलें',
    offlineBanner: 'आप ऑफलाइन हैं। सामग्री सीमित हो सकती है।'
  }
};

const firstAidTranslations = {
  burns: {
    te: {
      title: 'కాలిన గాయాలు',
      description: 'చిన్న మరియు పెద్ద కాలిన గాయాల కోసం ప్రథమ చికిత్స',
      warning: 'తీవ్ర కాలిన గాయాలైతే వెంటనే అత్యవసర సేవలను సంప్రదించండి.',
      steps: ['వేడి మూలం నుండి దూరం చేయండి', 'కాలిన దగ్గర ఆభరణాలు లేదా బట్టలు తొలగించండి', 'చల్లటి నీటితో 10-20 నిమిషాలు కడగండి', 'శుభ్రమైన డ్రెస్సింగ్‌తో కప్పండి', 'ఐస్ లేదా వెన్న వాడొద్దు', 'అవసరమైతే నొప్పి మందు ఇవ్వండి', 'తీవ్ర గాయాలకు డాక్టర్‌ను సంప్రదించండి']
    },
    hi: {
      title: 'जलने की चोट',
      description: 'हल्की और गंभीर जलन के लिए प्राथमिक उपचार',
      warning: 'गंभीर जलन होने पर तुरंत आपातकालीन सेवा को कॉल करें।',
      steps: ['व्यक्ति को गर्मी के स्रोत से दूर करें', 'जलन के पास कपड़े/आभूषण हटाएं', 'ठंडे पानी से 10-20 मिनट ठंडा करें', 'साफ ड्रेसिंग से ढकें', 'बर्फ या मक्खन न लगाएं', 'जरूरत हो तो दर्द की दवा दें', 'गंभीर जलन पर डॉक्टर से संपर्क करें']
    }
  },
  fractures: {
    te: {
      title: 'ఎముక విరగ్గడం',
      description: 'సందేహాస్పద విరుగుడును స్థిరపరచడం',
      warning: 'ఎముకను సరిచేయడానికి ప్రయత్నించవద్దు. వెంటనే వైద్య సహాయం పొందండి.',
      steps: ['గాయం తీవ్రమైతే ఎమర్జెన్సీకి కాల్ చేయండి', 'రక్తస్రావం ఉంటే మృదువుగా ఒత్తండి', 'గాయమైన భాగాన్ని కదలకుండా ఉంచండి', 'వాపు తగ్గేందుకు గుడ్డలో చుట్టిన ఐస్ పెట్టండి', 'సాధ్యమైతే భాగాన్ని పైకి ఉంచండి', 'శస్త్రచికిత్స అవసరం కావచ్చు కాబట్టి ఆహారం ఇవ్వొద్దు']
    },
    hi: {
      title: 'फ्रैक्चर (हड्डी टूटना)',
      description: 'संभावित फ्रैक्चर को स्थिर करना',
      warning: 'हड्डी को सीधा करने की कोशिश न करें। तुरंत चिकित्सा सहायता लें।',
      steps: ['गंभीर चोट पर आपातकालीन मदद बुलाएं', 'खून बह रहा हो तो साफ कपड़े से दबाव दें', 'घायल हिस्से को स्थिर रखें', 'सूजन कम करने के लिए कपड़े में लिपटी बर्फ लगाएं', 'संभव हो तो घायल अंग ऊपर रखें', 'सर्जरी की संभावना में खाना-पीना न दें']
    }
  },
  cpr: {
    te: {
      title: 'సిపిఆర్',
      description: 'శ్వాస లేని స్పందనలేని పెద్దలకు CPR',
      warning: 'వ్యక్తి స్పందించకపోతే మరియు శ్వాస తీసుకోకపోతే మాత్రమే CPR చేయండి.',
      steps: ['తక్షణం ఎమర్జెన్సీకి కాల్ చేయండి', 'వ్యక్తిని గట్టి ఉపరితలంపై పరచండి', 'శ్వాసనాళం తెరవండి', 'శ్వాస లేకపోతే 30 ఛాతీ ఒత్తిళ్లు ఇవ్వండి', '2 రెస్క్యూ శ్వాసలు ఇవ్వండి', 'సహాయం వచ్చే వరకు కొనసాగించండి']
    },
    hi: {
      title: 'सीपीआर',
      description: 'बेहोश और सांस न लेने वाले व्यक्ति के लिए CPR',
      warning: 'केवल तभी CPR करें जब व्यक्ति बेहोश हो और सामान्य सांस न ले रहा हो।',
      steps: ['तुरंत आपातकालीन सेवा को कॉल करें', 'व्यक्ति को पीठ के बल सख्त सतह पर लिटाएं', 'एयरवे खोलकर सांस जांचें', 'सांस न हो तो 30 छाती दबाव दें', '2 रेस्क्यू ब्रीथ दें', 'मदद आने तक दोहराएं']
    }
  },
  choking: {
    te: {
      title: 'ఉపిరి ఆడకపోవడం',
      description: 'గొంతులో ఇరుక్కున్నప్పుడు సహాయం',
      warning: 'వ్యక్తి దగ్గగలిగితే దగ్గమని ప్రోత్సహించండి. శ్వాస ఆడకపోతే మాత్రమే హైమ్లిక్ చేయండి.',
      steps: ['వ్యక్తి choking అవుతున్నాడా అని అడగండి', 'వెనుక నిలబడి చేతులు నడుము చుట్టూ పెట్టండి', 'ఒక ముష్టిని నాభి పైన ఉంచండి', 'త్వరితంగా పైకి ఒత్తిళ్లు ఇవ్వండి', 'వస్తువు బయటపడే వరకు కొనసాగించండి', 'వ్యక్తి స్పందించకపోతే CPR ప్రారంభించండి']
    },
    hi: {
      title: 'घुटन (हैम्लिक)',
      description: 'घुटन होने पर सहायता',
      warning: 'यदि व्यक्ति खांस सकता है तो खांसने दें। सांस न ले पाए तभी हैम्लिक करें।',
      steps: ['पूछें क्या व्यक्ति का दम घुट रहा है', 'पीछे खड़े होकर कमर पकड़ें', 'मुट्ठी को नाभि के ऊपर रखें', 'तेज ऊपर की ओर धक्का दें', 'वस्तु निकलने तक दोहराएं', 'बेहोश होने पर CPR शुरू करें']
    }
  },
  bleeding: {
    te: {
      title: 'తీవ్ర రక్తస్రావం',
      description: 'గాయం నుండి తీవ్రమైన రక్తస్రావాన్ని నియంత్రించడం',
      warning: 'తీవ్ర రక్తస్రావంలో వెంటనే ఎమర్జెన్సీకి కాల్ చేయండి.',
      steps: ['అత్యవసర సహాయం కోసం కాల్ చేయండి', 'శుభ్రమైన గుడ్డతో నేరుగా ఒత్తండి', '10-15 నిమిషాలు ఒత్తిడి కొనసాగించండి', 'రక్తం వచ్చినా పైగా మరో గుడ్డ జోడించండి', 'సాధ్యమైతే గాయ భాగాన్ని పైకి ఎత్తండి', 'ఆగకపోతే సహాయం వచ్చే వరకు ఒత్తిడిని కొనసాగించండి']
    },
    hi: {
      title: 'गंभीर रक्तस्राव',
      description: 'घाव से तेज रक्तस्राव नियंत्रित करना',
      warning: 'तेज रक्तस्राव होने पर तुरंत आपातकालीन सेवा को कॉल करें।',
      steps: ['आपातकालीन मदद बुलाएं', 'साफ कपड़े से सीधे दबाव दें', 'कम से कम 10-15 मिनट दबाव रखें', 'खून भिगोने पर ऊपर नया कपड़ा रखें', 'संभव हो तो घायल हिस्सा ऊपर रखें', 'रक्तस्राव न रुके तो मदद आने तक दबाव दें']
    }
  },
  'heart-attack': {
    te: {
      title: 'హార్ట్ అటాక్',
      description: 'హార్ట్ అటాక్ లక్షణాలు మరియు ప్రథమ చికిత్స',
      warning: 'సమయం కీలకం. వెంటనే అత్యవసర సేవలకు కాల్ చేయండి.',
      steps: ['తక్షణం ఎమర్జెన్సీకి కాల్ చేయండి', 'వ్యక్తిని సౌకర్యంగా కూర్చోబెట్టండి లేదా పడుకోబెట్టండి', 'డాక్టర్ ఇచ్చిన మందు ఉంటే ఇవ్వండి', 'అలర్జీ లేకపోతే ఆస్పిరిన్ ఇవ్వండి', 'గట్టిగా ఉన్న బట్టలు సడలించండి', 'సహాయం వచ్చే వరకు పర్యవేక్షించండి', 'వ్యక్తి స్పందించకపోతే CPR కు సిద్ధంగా ఉండండి']
    },
    hi: {
      title: 'हार्ट अटैक',
      description: 'हार्ट अटैक के संकेत और प्राथमिक उपचार',
      warning: 'समय बहुत महत्वपूर्ण है। तुरंत आपातकालीन सेवा को कॉल करें।',
      steps: ['तुरंत आपातकालीन सेवा को कॉल करें', 'व्यक्ति को आरामदायक स्थिति में बैठाएं/लेटाएं', 'यदि नाइट्रोग्लिसरीन हो तो लेने में मदद करें', 'एलर्जी न हो तो एस्पिरिन चबाने दें', 'तंग कपड़े ढीले करें', 'मदद आने तक साथ रहें', 'बेहोश होने पर CPR के लिए तैयार रहें']
    }
  }
};

// ============ Initialize ============
document.addEventListener('DOMContentLoaded', () => {
  initServiceWorker();
  initLanguage();
  initTheme();
  loadFirstAidData();
  initTabs();
  initFirstAid();
  initContacts();
  initLocation();
  initSOS();
  initInstallPrompt();
  updateOnlineStatus();
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
});

function t(key) {
  return translations[currentLanguage]?.[key] || translations.en[key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.setAttribute('placeholder', t(key));
  });
  offlineBanner.textContent = t('offlineBanner');
}

function initLanguage() {
  if (!['en', 'te', 'hi'].includes(currentLanguage)) {
    currentLanguage = 'en';
  }
  languageSelect.value = currentLanguage;
  languageSelect.addEventListener('change', (e) => {
    currentLanguage = e.target.value;
    localStorage.setItem('localFirst_language', currentLanguage);
    applyTranslations();
    renderCategories(firstAidData, firstAidSearch.value.trim().toLowerCase());
    renderContacts();
    if (!guideDetail.classList.contains('hidden')) {
      const activeId = guideDetail.getAttribute('data-active-id');
      if (activeId) showGuide(activeId);
    }
    updateOnlineStatus();
  });
  applyTranslations();
}

// ============ Service Worker ============
function initServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
      .then(reg => console.log('Service Worker registered:', reg.scope))
      .catch(err => console.error('Service Worker registration failed:', err));
  }
}

// ============ Theme (Dark/Light) ============
function initTheme() {
  const savedTheme = localStorage.getItem('localFirst_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  darkModeToggle.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
  darkModeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('localFirst_theme', next);
  darkModeToggle.textContent = next === 'dark' ? '🌙' : '☀️';
}

// ============ Tabs ============
function initTabs() {
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      tabSections.forEach(s => {
        s.classList.toggle('active', s.id === `${target}-section`);
      });
      tab.classList.add('active');
    });
  });
}

// ============ First Aid ============
async function loadFirstAidData() {
  try {
    const res = await fetch('data.json');
    firstAidData = await res.json();
    renderCategories(firstAidData);
  } catch (err) {
    console.error('Failed to load first aid data:', err);
    firstAidCategories.innerHTML = `<p class="location-status">${escapeHtml(t('firstAidLoadError'))}</p>`;
  }
}

function renderCategories(data, filter = '') {
  const localized = data.map(localizeFirstAidEntry);
  const filtered = filter
    ? localized.filter(cat =>
        cat.title.toLowerCase().includes(filter) ||
        cat.description?.toLowerCase().includes(filter)
      )
    : localized;

  firstAidCategories.innerHTML = filtered.map(cat => `
    <div class="category-card" data-id="${cat.id}">
      <h3>${escapeHtml(cat.title)}</h3>
      <p>${escapeHtml(cat.description || '')}</p>
    </div>
  `).join('');

  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => showGuide(card.dataset.id));
  });
}

function showGuide(id) {
  const category = localizeFirstAidEntry(firstAidData.find(c => c.id === id));
  if (!category) return;

  firstAidCategories.classList.add('hidden');
  guideDetail.classList.remove('hidden');
  guideDetail.setAttribute('data-active-id', id);
  guideTitle.textContent = category.title;
  guideContent.innerHTML = `
    ${category.warning ? `<div class="warning-box">${escapeHtml(category.warning)}</div>` : ''}
    <ol class="steps">
      ${(category.steps || []).map(step => `<li>${escapeHtml(step)}</li>`).join('')}
    </ol>
  `;
}

function initFirstAid() {
  backToCategories.addEventListener('click', () => {
    guideDetail.classList.add('hidden');
    guideDetail.removeAttribute('data-active-id');
    firstAidCategories.classList.remove('hidden');
  });

  firstAidSearch.addEventListener('input', (e) => {
    renderCategories(firstAidData, e.target.value.trim().toLowerCase());
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function localizeFirstAidEntry(cat) {
  if (!cat) return cat;
  const langData = firstAidTranslations[cat.id]?.[currentLanguage];
  if (!langData || currentLanguage === 'en') return cat;
  return {
    ...cat,
    title: langData.title || cat.title,
    description: langData.description || cat.description,
    warning: langData.warning || cat.warning,
    steps: langData.steps?.length ? langData.steps : cat.steps
  };
}

// ============ Emergency Contacts ============
function initContacts() {
  addContactBtn.addEventListener('click', () => openContactForm());
  saveContactBtn.addEventListener('click', saveContact);
  cancelContactBtn.addEventListener('click', closeContactForm);
  renderContacts();
}

function renderContacts() {
  if (contacts.length === 0) {
    contactsList.innerHTML = `<p class="location-status">${escapeHtml(t('noContacts'))}</p>`;
    return;
  }
  contactsList.innerHTML = contacts.map(c => `
    <div class="contact-item" data-id="${c.id}">
      <div class="contact-info">
        <h4>${escapeHtml(c.name)}</h4>
        <p>${escapeHtml(c.phone)}${c.notes ? ` • ${escapeHtml(c.notes)}` : ''}</p>
      </div>
      <div class="contact-actions">
        <button class="edit-btn" data-id="${c.id}">${escapeHtml(t('edit'))}</button>
        <button class="delete-btn" data-id="${c.id}">${escapeHtml(t('del'))}</button>
      </div>
    </div>
  `).join('');

  contactsList.querySelectorAll('.edit-btn').forEach(btn => btn.addEventListener('click', () => editContact(btn.dataset.id)));
  contactsList.querySelectorAll('.delete-btn').forEach(btn => btn.addEventListener('click', () => deleteContact(btn.dataset.id)));
}

function openContactForm(contact = null) {
  editingContactId = contact?.id || null;
  document.getElementById('contact-name').value = contact?.name || '';
  document.getElementById('contact-phone').value = contact?.phone || '';
  document.getElementById('contact-notes').value = contact?.notes || '';
  contactForm.classList.remove('hidden');
}

function closeContactForm() {
  editingContactId = null;
  contactForm.classList.add('hidden');
}

function saveContact() {
  const name = document.getElementById('contact-name').value.trim();
  const phone = document.getElementById('contact-phone').value.trim();
  const notes = document.getElementById('contact-notes').value.trim();
  if (!name || !phone) return;

  if (editingContactId) {
    const idx = contacts.findIndex(c => c.id === editingContactId);
    if (idx !== -1) contacts[idx] = { ...contacts[idx], name, phone, notes };
  } else {
    contacts.push({ id: Date.now().toString(), name, phone, notes });
  }
  localStorage.setItem('localFirst_contacts', JSON.stringify(contacts));
  closeContactForm();
  renderContacts();
}

function editContact(id) {
  const contact = contacts.find(c => c.id === id);
  if (contact) openContactForm(contact);
}

function deleteContact(id) {
  if (confirm(t('deleteConfirm'))) {
    contacts = contacts.filter(c => c.id !== id);
    localStorage.setItem('localFirst_contacts', JSON.stringify(contacts));
    renderContacts();
  }
}

// ============ Location ============
function initLocation() {
  refreshLocationBtn.addEventListener('click', fetchLocation);
  copyLocationBtn.addEventListener('click', copyLocation);
  fetchLocation();
}

function fetchLocation() {
  if (!navigator.geolocation) {
    locationStatus.textContent = t('geolocationNotSupported');
    return;
  }
  locationStatus.textContent = t('fetchingLocation');
  locationCoords.classList.add('hidden');

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      latValue.textContent = latitude.toFixed(6);
      lngValue.textContent = longitude.toFixed(6);
      mapsLink.href = `https://www.google.com/maps?q=${latitude},${longitude}`;
      locationStatus.textContent = t('locationAcquired');
      locationCoords.classList.remove('hidden');
    },
    (err) => {
      locationStatus.textContent = `Error: ${err.message || 'Unable to get location'}`;
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function copyLocation() {
  const lat = latValue.textContent;
  const lng = lngValue.textContent;
  if (!lat || !lng) return;
  const text = `${lat}, ${lng}`;
  navigator.clipboard.writeText(text).then(() => {
    const orig = copyLocationBtn.textContent;
    copyLocationBtn.textContent = t('copied');
    setTimeout(() => copyLocationBtn.textContent = orig, 2000);
  });
}

// ============ SOS Button ============
function initSOS() {
  sosBtn.addEventListener('click', () => {
    // Visual feedback - could add vibration if supported
    if (navigator.vibrate) navigator.vibrate(200);
    // Copy coordinates if available, show alert
    const lat = latValue?.textContent;
    const lng = lngValue?.textContent;
    const msg = lat && lng
      ? `${t('sosWithLocation')} ${lat}, ${lng}`
      : t('sosWithoutLocation');
    alert(msg);
    if (navigator.clipboard && lat && lng) {
      navigator.clipboard.writeText(`${lat}, ${lng}`);
    }
  });
}

// ============ PWA Install ============
let deferredPrompt;
function initInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('hidden');
  });
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') installBtn.classList.add('hidden');
  });
}

// ============ Online Status ============
function updateOnlineStatus() {
  offlineBanner.classList.toggle('hidden', navigator.onLine);
  offlineBanner.textContent = t('offlineBanner');
}