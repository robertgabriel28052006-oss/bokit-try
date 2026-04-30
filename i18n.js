// Bokit i18n system - RO / EN
(function () {
  const STORAGE_KEY = 'bokit_lang';
  const DEFAULT_LANG = 'ro';
  const SUPPORTED = ['ro', 'en'];

  const translations = {
    ro: {
      meta: {
        landing: { title: 'Bokit - Ecosistem de rezervări și organizare', description: 'Bokit este un ecosistem românesc pentru rezervări, organizare, echipe, evenimente și soluții custom pentru business-uri.' },
        auth: { title: 'Bokit - Contul tău', description: 'Creează cont Bokit sau intră în ecosistemul tău pentru organizare, rezervări, business, echipe și evenimente.' },
        dashboard: { title: 'Bokit - Dashboard', description: 'Dashboard Bokit afișat după autentificare.' },
        reset: { title: 'Bokit - Resetare parolă', description: 'Resetează parola contului tău Bokit.' }
      },
      common: {
        switchLanguage: 'Schimbă limba', backToSite: 'Înapoi la bokit.ro', bokitTagline: 'booking & organizare',
        showPassword: 'Arată', hidePassword: 'Ascunde', passwordMin: 'Minimum 8 caractere', emailPlaceholder: 'nume@exemplu.ro', fullNamePlaceholder: 'Ghiță Robert',
        notConfigured: 'Supabase nu este configurat. Completează app/supabase-config.js și pune Project URL + anon public key.',
        passwordTooShort: 'Parola trebuie să aibă minimum 8 caractere.', invalidEmail: 'Introdu o adresă de email validă.'
      },
      nav: { home: 'Home', what: 'Ce este Bokit', ecosystem: 'Ecosistem', marketplace: 'Marketplace', about: 'Cine suntem', story: 'Povestea noastră' },
      cta: { ecosystem: 'Vezi ecosistemul', create: 'Creează cont Bokit', createFree: 'Creează cont gratuit', enterPlatform: 'Intră în platformă', contact: 'Contactează-ne' },
      landing: {
        logoSub: 'ecosistem de organizare', heroEyebrow: 'Ecosistem românesc pentru organizare',
        heroTitle1: 'Bokit este platforma care îți creează', heroTitle2: 'propria platformă.',
        heroCopy: 'Bokit pornește de la un link de rezervări și crește într-un ecosistem pentru calendar, dashboard, echipe, evenimente și fluxuri custom — fără să piardă simplitatea.',
        metricLink: 'Link', metricLinkText: 'rezervări publice în câteva minute', metricLive: 'Live', metricLiveText: 'dashboard, echipă și notificări', metricScale: 'Scale', metricScaleText: 'module conectate într-un sistem',
        tabletOpen: 'Deschide aplicația', tabletBookingNew: 'Rezervare nouă', transitionTitle: 'Se deschide Bokit', transitionText: 'Pregătim spațiul tău de organizare',
        ctaBandTitle: 'Bokit se construiește treptat, dar direcția este clară.', ctaBandText: 'Începem cu rezervările și dashboard-ul, apoi extindem ecosistemul spre marketplace, evenimente și soluții custom.', ctaBandButton: 'Creează cont / intră în cont',
        footerText: 'bokit.ro pentru prezentare. app.bokit.ro pentru platformă.'
      },
      auth: {
        aria: 'Autentificare Bokit', authKickerSignup: 'Cont Bokit', authKickerLogin: 'Bine ai revenit', titleSignup: 'Un singur cont pentru tot ce organizezi.', titleLogin: 'Intră în ecosistemul tău Bokit.',
        subtitleSignup: 'Începi gratuit cu Bokit Personal și activezi modulele potrivite când ai nevoie de rezervări, echipe sau evenimente.', subtitleLogin: 'Continuă organizarea de unde ai rămas: rezervări, task-uri, echipe sau evenimente.',
        tabSignup: 'Creează cont', tabLogin: 'Intră în cont', modeAria: 'Alege acțiunea', fullName: 'Nume complet', email: 'Email', password: 'Parolă', passwordLoginPlaceholder: 'Parola contului tău', remember: 'Ține-mă minte', forgot: 'Ai uitat parola?',
        accountTypeTitle: 'Alege cum vrei să începi', accountTypeAria: 'Tip cont Bokit', modulePersonal: 'Personal', modulePersonalText: 'Task-uri, calendar și rezervările tale', moduleBusiness: 'Business', moduleBusinessText: 'Rezervări, clienți și echipe', moduleEvent: 'Event', moduleEventText: 'Staff, zone și check-in live', moduleCustom: 'Nu știu încă', moduleCustomText: 'Începi simplu și alegi după', newsletter: 'Vreau să primesc noutăți despre lansarea Bokit și modulele noi.',
        submitSignup: 'Creează cont gratuit', submitLogin: 'Intră în cont', legalHtml: 'Prin crearea contului confirmi că ai citit <a href="#terms">Termenii</a> și <a href="#privacy">Politica de confidențialitate</a>.', microSignup: 'Bokit Personal este gratuit și inclus automat în fiecare cont.', microLogin: 'Accesul se face în siguranță prin contul tău Bokit.',
        previewLabel: 'Preview ecosistem', commandCenter: 'Bokit Command Center', previewPersonal: 'Calendar, task-uri și organizare zilnică.', previewBusiness: 'Rezervări, dashboard, echipă și statistici.', previewEvent: 'Staff, ture, zone și check-in pentru evenimente.', previewCustom: 'Fluxuri și module combinate pentru proiecte speciale.',
        flowAccount: 'cont unic', flowModules: 'module', flowStart: 'start personal', previewCopyPersonal: 'Începi gratuit cu Bokit Personal: calendar, task-uri și rezervările tale într-un singur loc.', previewCopyBusiness: 'Pentru business-uri, Bokit poate activa rezervări, dashboard, echipă, clienți și statistici.', previewCopyEvent: 'Pentru evenimente, Bokit Event ajută la organizarea staff-ului, zonelor, turelor și check-in-ului.', previewCopyCustom: 'Dacă nu știi exact ce modul ai nevoie, începi simplu și construiești ecosistemul pe parcurs.',
        badgePersonal: 'personal ready', badgeBusiness: 'business ready', badgeEvent: 'event ready', badgeCustom: 'custom ready', creating: 'Se creează...', loggingIn: 'Se intră...', resetSent: 'Am trimis un link de resetare către {email}.', resetEmailRequired: 'Introdu emailul contului, apoi cere resetarea parolei.', signupNameRequired: 'Adaugă numele complet ca să putem crea corect contul Bokit.', signupCheckEmail: 'Cont creat. Verifică emailul pentru confirmare, apoi intră în cont.', authProblem: 'A apărut o problemă la autentificare.', exitTitle: 'Înapoi la bokit.ro', exitText: 'Revenim la prezentarea platformei'
      },
      dashboard: {
        brandSub: 'app dashboard', navAria: 'Navigare dashboard', overview: 'Overview', bookings: 'Rezervări', kicker: 'Cont Bokit', title: 'Bine ai venit în spațiul tău.', logout: 'Deconectare', loggingOut: 'Se iese...', profileLabel: 'Profil utilizator', loading: 'Se încarcă...', startModule: 'Modul start', accountStatus: 'Stare cont', active: 'Activ', confirmed: 'Confirmat', validSession: 'Sesiune validă prin Supabase Auth.', bookingsTitle: 'Rezervări', demo: 'Demo', bookingsText: 'Următorul pas: business-uri, servicii și rezervări reale.', ecosystem: 'Ecosistem', ready: 'Ready', ecosystemText: 'Personal, Rezervări, Business, Event și Custom.', nextKicker: 'Următorul nivel', nextTitle: 'După autentificare, construim onboarding-ul.', nextText: 'De aici userul trebuie să aleagă ce creează: cont personal, business cu link public, eveniment sau flux custom. Dashboard-ul este protejat: dacă nu există sesiune, te întoarce automat la login.', userFallback: 'Utilizator Bokit'
      },
      reset: {
        aria: 'Resetare parolă Bokit', back: 'Înapoi la login', brandSub: 'reset password', kicker: 'Resetare parolă', title: 'Alege o parolă nouă.', subtitle: 'După ce deschizi linkul primit pe email, setezi aici noua parolă pentru contul Bokit.', newPassword: 'Parolă nouă', submit: 'Actualizează parola', updating: 'Se actualizează...', micro: 'Dacă linkul a expirat, cere un link nou din pagina de login.', previewLabel: 'Securitate Bokit', dashboardTitle: 'Parolă nouă', badge: 'secure', quote: 'Supabase validează linkul primit pe email și îți permite să setezi o parolă nouă în siguranță.', notConfigured: 'Supabase nu este configurat încă.', success: 'Parola a fost actualizată. Te ducem în dashboard...'
      },
      modules: { personal: 'personal', business: 'business', event: 'event', custom: 'custom' }
    },
    en: {
      meta: {
        landing: { title: 'Bokit - Booking and organization ecosystem', description: 'Bokit is a Romanian ecosystem for bookings, organization, teams, events and custom business workflows.' },
        auth: { title: 'Bokit - Your account', description: 'Create a Bokit account or sign in to your ecosystem for organization, bookings, business, teams and events.' },
        dashboard: { title: 'Bokit - Dashboard', description: 'Bokit dashboard shown after authentication.' },
        reset: { title: 'Bokit - Password reset', description: 'Reset your Bokit account password.' }
      },
      common: {
        switchLanguage: 'Switch language', backToSite: 'Back to bokit.ro', bokitTagline: 'booking & organization',
        showPassword: 'Show', hidePassword: 'Hide', passwordMin: 'Minimum 8 characters', emailPlaceholder: 'name@example.com', fullNamePlaceholder: 'Robert Ghiță',
        notConfigured: 'Supabase is not configured. Complete app/supabase-config.js with the Project URL and anon public key.',
        passwordTooShort: 'The password must have at least 8 characters.', invalidEmail: 'Enter a valid email address.'
      },
      nav: { home: 'Home', what: 'What is Bokit', ecosystem: 'Ecosystem', marketplace: 'Marketplace', about: 'About us', story: 'Our story' },
      cta: { ecosystem: 'View ecosystem', create: 'Create Bokit account', createFree: 'Create free account', enterPlatform: 'Enter platform', contact: 'Contact us' },
      landing: {
        logoSub: 'organization ecosystem', heroEyebrow: 'Romanian ecosystem for organization', heroTitle1: 'Bokit is the platform that creates', heroTitle2: 'your own platform.',
        heroCopy: 'Bokit starts with a booking link and grows into an ecosystem for calendars, dashboards, teams, events and custom workflows — without losing simplicity.',
        metricLink: 'Link', metricLinkText: 'public bookings in minutes', metricLive: 'Live', metricLiveText: 'dashboard, team and notifications', metricScale: 'Scale', metricScaleText: 'connected modules in one system',
        tabletOpen: 'Open app', tabletBookingNew: 'New booking', transitionTitle: 'Opening Bokit', transitionText: 'Preparing your organization space',
        ctaBandTitle: 'Bokit is being built step by step, but the direction is clear.', ctaBandText: 'We start with bookings and the dashboard, then expand the ecosystem toward marketplace, events and custom solutions.', ctaBandButton: 'Create account / sign in',
        footerText: 'bokit.ro for presentation. app.bokit.ro for the platform.'
      },
      auth: {
        aria: 'Bokit authentication', authKickerSignup: 'Bokit account', authKickerLogin: 'Welcome back', titleSignup: 'One account for everything you organize.', titleLogin: 'Sign in to your Bokit ecosystem.',
        subtitleSignup: 'Start for free with Bokit Personal and activate the right modules when you need bookings, teams or events.', subtitleLogin: 'Continue organizing where you left off: bookings, tasks, teams or events.',
        tabSignup: 'Create account', tabLogin: 'Sign in', modeAria: 'Choose action', fullName: 'Full name', email: 'Email', password: 'Password', passwordLoginPlaceholder: 'Your account password', remember: 'Remember me', forgot: 'Forgot password?',
        accountTypeTitle: 'Choose how you want to start', accountTypeAria: 'Bokit account type', modulePersonal: 'Personal', modulePersonalText: 'Tasks, calendar and your bookings', moduleBusiness: 'Business', moduleBusinessText: 'Bookings, clients and teams', moduleEvent: 'Event', moduleEventText: 'Staff, zones and live check-in', moduleCustom: 'Not sure yet', moduleCustomText: 'Start simple and choose later', newsletter: 'I want to receive updates about the Bokit launch and new modules.',
        submitSignup: 'Create free account', submitLogin: 'Sign in', legalHtml: 'By creating an account, you confirm that you have read the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.', microSignup: 'Bokit Personal is free and automatically included with every account.', microLogin: 'Access is handled securely through your Bokit account.',
        previewLabel: 'Ecosystem preview', commandCenter: 'Bokit Command Center', previewPersonal: 'Calendar, tasks and daily organization.', previewBusiness: 'Bookings, dashboard, team and analytics.', previewEvent: 'Staff, shifts, zones and check-in for events.', previewCustom: 'Combined workflows and modules for special projects.',
        flowAccount: 'single account', flowModules: 'modules', flowStart: 'personal start', previewCopyPersonal: 'Start for free with Bokit Personal: calendar, tasks and your bookings in one place.', previewCopyBusiness: 'For businesses, Bokit can activate bookings, dashboard, team, clients and analytics.', previewCopyEvent: 'For events, Bokit Event helps organize staff, zones, shifts and check-in.', previewCopyCustom: 'If you are not sure which module you need, start simple and build the ecosystem along the way.',
        badgePersonal: 'personal ready', badgeBusiness: 'business ready', badgeEvent: 'event ready', badgeCustom: 'custom ready', creating: 'Creating...', loggingIn: 'Signing in...', resetSent: 'We sent a reset link to {email}.', resetEmailRequired: 'Enter your account email, then request the password reset.', signupNameRequired: 'Add your full name so we can create your Bokit account correctly.', signupCheckEmail: 'Account created. Check your email for confirmation, then sign in.', authProblem: 'Something went wrong during authentication.', exitTitle: 'Back to bokit.ro', exitText: 'Returning to the platform presentation'
      },
      dashboard: {
        brandSub: 'app dashboard', navAria: 'Dashboard navigation', overview: 'Overview', bookings: 'Bookings', kicker: 'Bokit account', title: 'Welcome to your space.', logout: 'Log out', loggingOut: 'Logging out...', profileLabel: 'User profile', loading: 'Loading...', startModule: 'Start module', accountStatus: 'Account status', active: 'Active', confirmed: 'Confirmed', validSession: 'Valid session through Supabase Auth.', bookingsTitle: 'Bookings', demo: 'Demo', bookingsText: 'Next step: real businesses, services and bookings.', ecosystem: 'Ecosystem', ready: 'Ready', ecosystemText: 'Personal, Bookings, Business, Event and Custom.', nextKicker: 'Next level', nextTitle: 'After authentication, we build onboarding.', nextText: 'From here, the user must choose what they create: personal account, business with public booking link, event or custom workflow. The dashboard is protected: if there is no session, it automatically sends you back to login.', userFallback: 'Bokit user'
      },
      reset: {
        aria: 'Bokit password reset', back: 'Back to login', brandSub: 'reset password', kicker: 'Password reset', title: 'Choose a new password.', subtitle: 'After opening the link received by email, set your new Bokit account password here.', newPassword: 'New password', submit: 'Update password', updating: 'Updating...', micro: 'If the link expired, request a new link from the login page.', previewLabel: 'Bokit security', dashboardTitle: 'New password', badge: 'secure', quote: 'Supabase validates the email link and allows you to safely set a new password.', notConfigured: 'Supabase is not configured yet.', success: 'Password updated. Taking you to the dashboard...'
      },
      modules: { personal: 'personal', business: 'business', event: 'event', custom: 'custom' }
    }
  };

  function normalizeLang(lang) { return SUPPORTED.includes(lang) ? lang : DEFAULT_LANG; }
  function getSavedLanguage() { try { return normalizeLang(localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG); } catch (_) { return DEFAULT_LANG; } }
  function get(obj, path) { return path.split('.').reduce((acc, key) => acc && acc[key] !== undefined ? acc[key] : undefined, obj); }
  function interpolate(text, vars = {}) { return String(text).replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? ''); }
  function t(key, vars = {}, fallback = '') {
    const lang = getSavedLanguage();
    const value = get(translations[lang], key) ?? get(translations[DEFAULT_LANG], key);
    if (value === undefined) return fallback || key;
    return interpolate(value, vars);
  }
  function applyMeta(lang) {
    const page = document.documentElement.dataset.i18nPage;
    const meta = page && (translations[lang]?.meta?.[page] || translations[DEFAULT_LANG]?.meta?.[page]);
    if (!meta) return;
    if (meta.title) document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description && meta.description) description.setAttribute('content', meta.description);
  }
  function updateToggles(lang) {
    document.querySelectorAll('[data-lang-toggle], #lang-toggle, #auth-lang-toggle, #dashboard-lang, #reset-lang').forEach(button => {
      button.textContent = lang === 'ro' ? 'RO/EN' : 'EN/RO';
      button.setAttribute('aria-pressed', String(lang === 'en'));
      button.setAttribute('aria-label', t('common.switchLanguage'));
    });
  }
  function applyLanguage(lang = getSavedLanguage(), root = document) {
    lang = normalizeLang(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    document.documentElement.lang = lang;
    applyMeta(lang);
    root.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(node => { node.innerHTML = t(node.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(node => node.setAttribute('placeholder', t(node.dataset.i18nPlaceholder)));
    root.querySelectorAll('[data-i18n-aria]').forEach(node => node.setAttribute('aria-label', t(node.dataset.i18nAria)));
    root.querySelectorAll('[data-i18n-title]').forEach(node => node.setAttribute('title', t(node.dataset.i18nTitle)));
    updateToggles(lang);
    document.dispatchEvent(new CustomEvent('bokit:languagechange', { detail: { lang } }));
  }
  function toggleLanguage() { applyLanguage(getSavedLanguage() === 'en' ? 'ro' : 'en'); }
  function bindToggles(root = document) {
    root.querySelectorAll('[data-lang-toggle], #lang-toggle, #auth-lang-toggle, #dashboard-lang, #reset-lang').forEach(button => {
      if (button.dataset.i18nBound === '1') return;
      button.dataset.i18nBound = '1';
      button.addEventListener('click', toggleLanguage);
    });
  }
  window.BokitI18n = { translations, supported: SUPPORTED, getLanguage: getSavedLanguage, setLanguage: applyLanguage, toggleLanguage, bindToggles, apply: applyLanguage, t };
  document.addEventListener('DOMContentLoaded', () => { bindToggles(document); applyLanguage(getSavedLanguage(), document); });
})();
