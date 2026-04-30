const modeButtons = document.querySelectorAll('[data-mode]');
const form = document.getElementById('auth-form');
const title = document.getElementById('auth-title');
const subtitle = document.getElementById('auth-subtitle');
const kicker = document.getElementById('auth-kicker');
const submitBtn = document.getElementById('submit-btn');
const microcopy = document.getElementById('microcopy');
const accountOptions = document.querySelectorAll('.account-option');
const previewCards = document.querySelectorAll('.module-card');
const previewCopy = document.getElementById('preview-copy');
const selectedModuleInput = document.getElementById('selected-module');
const formAlert = document.getElementById('form-alert');
const passwordInput = document.getElementById('password');
const passwordToggle = document.querySelector('[data-password-toggle]');
const forgotLink = document.getElementById('forgot-link');
const liveBadge = document.getElementById('live-badge');
const supabaseClient = window.bokitSupabase;
const i18n = window.BokitI18n;
const t = (key, vars = {}, fallback = '') => i18n?.t(key, vars, fallback) || fallback || key;

let currentMode = 'signup';
let currentModule = 'personal';

const appBaseUrl = `${window.location.origin}${window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '')}`;
const dashboardUrl = `${appBaseUrl}/dashboard.html`;
const resetPasswordUrl = `${appBaseUrl}/reset-password.html`;

const previewTextKeys = {
  personal: 'auth.previewCopyPersonal',
  business: 'auth.previewCopyBusiness',
  event: 'auth.previewCopyEvent',
  custom: 'auth.previewCopyCustom'
};

const moduleBadgeKeys = {
  personal: 'auth.badgePersonal',
  business: 'auth.badgeBusiness',
  event: 'auth.badgeEvent',
  custom: 'auth.badgeCustom'
};

function showAlert(message, type = 'info') {
  if (!formAlert) return;
  formAlert.textContent = message;
  formAlert.classList.add('is-visible');
  formAlert.classList.toggle('is-error', type === 'error');
}

function clearAlert() {
  if (!formAlert) return;
  formAlert.textContent = '';
  formAlert.classList.remove('is-visible', 'is-error');
}

function setLoading(isLoading, text) {
  submitBtn.disabled = isLoading;
  if (text) submitBtn.textContent = text;
}

function isSupabaseReady() {
  if (window.BOKIT_SUPABASE_MISSING_CONFIG || !supabaseClient) {
    showAlert(t('common.notConfigured'), 'error');
    return false;
  }
  return true;
}

function updatePasswordToggleLabel() {
  if (!passwordToggle || !passwordInput) return;
  const isHidden = passwordInput.type === 'password';
  passwordToggle.textContent = isHidden ? t('common.showPassword') : t('common.hidePassword');
  passwordToggle.setAttribute('aria-label', isHidden ? t('common.showPassword') : t('common.hidePassword'));
}

function setMode(mode) {
  const isLogin = mode === 'login';
  currentMode = mode;
  clearAlert();

  modeButtons.forEach(button => {
    const isActive = button.dataset.mode === mode;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });

  form.classList.toggle('is-login', isLogin);
  kicker.textContent = isLogin ? t('auth.authKickerLogin') : t('auth.authKickerSignup');
  title.textContent = isLogin ? t('auth.titleLogin') : t('auth.titleSignup');
  subtitle.textContent = isLogin ? t('auth.subtitleLogin') : t('auth.subtitleSignup');
  submitBtn.textContent = isLogin ? t('auth.submitLogin') : t('auth.submitSignup');
  microcopy.textContent = isLogin ? t('auth.microLogin') : t('auth.microSignup');

  const fullNameInput = document.getElementById('full-name');
  if (fullNameInput) fullNameInput.required = !isLogin;
  passwordInput.autocomplete = isLogin ? 'current-password' : 'new-password';
  passwordInput.placeholder = isLogin ? t('auth.passwordLoginPlaceholder') : t('common.passwordMin');
  updatePasswordToggleLabel();
}

function setPreview(module) {
  currentModule = module;
  if (selectedModuleInput) selectedModuleInput.value = module;

  accountOptions.forEach(option => {
    const isSelected = option.dataset.module === module;
    option.classList.toggle('is-selected', isSelected);
    option.setAttribute('aria-checked', String(isSelected));
  });

  previewCards.forEach(card => {
    card.classList.toggle('is-active', card.dataset.preview === module);
  });

  if (previewCopy) previewCopy.textContent = t(previewTextKeys[module]);
  if (liveBadge) liveBadge.textContent = t(moduleBadgeKeys[module]);
}

function validateForm() {
  const email = form.email.value.trim();
  const password = form.password.value;
  const fullName = form.fullName.value.trim();

  if (currentMode === 'signup' && fullName.length < 2) {
    showAlert(t('auth.signupNameRequired'), 'error');
    form.fullName.focus();
    return false;
  }

  if (!email || !email.includes('@')) {
    showAlert(t('common.invalidEmail'), 'error');
    form.email.focus();
    return false;
  }

  if (!password || password.length < 8) {
    showAlert(t('common.passwordTooShort'), 'error');
    passwordInput.focus();
    return false;
  }

  return true;
}

async function maybeCreateProfile(user, fullName, startModule, newsletter) {
  try {
    await supabaseClient.from('profiles').upsert({
      id: user.id,
      email: user.email,
      full_name: fullName,
      start_module: startModule,
      newsletter: Boolean(newsletter),
      updated_at: new Date().toISOString()
    }, { onConflict: 'id' });
  } catch (error) {
    console.warn('Profilul nu a fost salvat încă:', error);
  }
}

async function handleSignup() {
  const fullName = form.fullName.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  const newsletter = form.newsletter?.checked || false;

  setLoading(true, t('auth.creating'));

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: dashboardUrl,
      data: {
        full_name: fullName,
        start_module: currentModule,
        newsletter
      }
    }
  });

  if (error) throw error;

  if (data?.user && data?.session) {
    await maybeCreateProfile(data.user, fullName, currentModule, newsletter);
    window.location.href = 'dashboard.html';
    return;
  }

  showAlert(t('auth.signupCheckEmail'));
}

async function handleLogin() {
  const email = form.email.value.trim();
  const password = form.password.value;

  setLoading(true, t('auth.loggingIn'));

  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) throw error;
  window.location.href = 'dashboard.html';
}

modeButtons.forEach(button => {
  button.addEventListener('click', () => setMode(button.dataset.mode));
});

accountOptions.forEach(option => {
  option.addEventListener('click', () => setPreview(option.dataset.module));
});

previewCards.forEach(card => {
  card.addEventListener('click', () => setPreview(card.dataset.preview));
});

if (passwordToggle) {
  passwordToggle.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    updatePasswordToggleLabel();
  });
}

if (forgotLink) {
  forgotLink.addEventListener('click', async event => {
    event.preventDefault();
    clearAlert();
    if (!isSupabaseReady()) return;

    const email = form.email.value.trim();
    if (!email || !email.includes('@')) {
      showAlert(t('auth.resetEmailRequired'), 'error');
      form.email.focus();
      return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: resetPasswordUrl
    });

    if (error) {
      showAlert(error.message, 'error');
      return;
    }

    showAlert(t('auth.resetSent', { email }));
  });
}

form.addEventListener('input', clearAlert);

form.addEventListener('submit', async event => {
  event.preventDefault();

  if (!validateForm() || !isSupabaseReady()) return;

  try {
    if (currentMode === 'login') await handleLogin();
    else await handleSignup();
  } catch (error) {
    showAlert(error.message || t('auth.authProblem'), 'error');
  } finally {
    setLoading(false, currentMode === 'login' ? t('auth.submitLogin') : t('auth.submitSignup'));
  }
});

setMode('signup');
setPreview('personal');

document.addEventListener('bokit:languagechange', () => {
  setMode(currentMode);
  setPreview(currentModule);
});

// Redirect automat dacă există deja sesiune activă.
(async function redirectIfLoggedIn() {
  if (!supabaseClient) return;
  const { data } = await supabaseClient.auth.getSession();
  if (data?.session) window.location.replace('dashboard.html');
})();

// Smooth entrance from landing + soft exit back to presentation
if (document.documentElement.classList.contains('from-landing')) {
  sessionStorage.removeItem('bokit-auth-transition');
  requestAnimationFrame(() => {
    document.documentElement.classList.add('auth-ready');
  });
}

const exitTransition = document.getElementById('auth-exit-transition');
document.querySelectorAll('a[href="../index.html"]').forEach(link => {
  link.addEventListener('click', event => {
    const openInNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank';
    if (openInNewTab || !exitTransition) return;
    event.preventDefault();
    document.body.classList.add('auth-leaving');
    exitTransition.classList.add('is-active');
    window.setTimeout(() => {
      window.location.href = link.getAttribute('href');
    }, 620);
  });
});
