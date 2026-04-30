const supabaseClient = window.bokitSupabase;
const i18n = window.BokitI18n;
const t = (key, vars = {}, fallback = '') => i18n?.t(key, vars, fallback) || fallback || key;

const form = document.getElementById('reset-form');
const alertBox = document.getElementById('reset-alert');
const passwordInput = document.getElementById('new-password');
const submitBtn = document.getElementById('reset-submit');
const toggle = document.getElementById('reset-password-toggle');

function showAlert(message, type = 'info') {
  alertBox.textContent = message;
  alertBox.classList.add('is-visible');
  alertBox.classList.toggle('is-error', type === 'error');
}

function clearAlert() {
  alertBox.textContent = '';
  alertBox.classList.remove('is-visible', 'is-error');
}

function updateToggleLabel() {
  const hidden = passwordInput.type === 'password';
  toggle.textContent = hidden ? t('common.showPassword') : t('common.hidePassword');
}

toggle.addEventListener('click', () => {
  const hidden = passwordInput.type === 'password';
  passwordInput.type = hidden ? 'text' : 'password';
  updateToggleLabel();
});

form.addEventListener('input', clearAlert);
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (window.BOKIT_SUPABASE_MISSING_CONFIG || !supabaseClient) {
    showAlert(t('reset.notConfigured'), 'error');
    return;
  }

  const password = passwordInput.value;
  if (!password || password.length < 8) {
    showAlert(t('common.passwordTooShort'), 'error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = t('reset.updating');

  const { error } = await supabaseClient.auth.updateUser({ password });
  if (error) {
    showAlert(error.message, 'error');
    submitBtn.disabled = false;
    submitBtn.textContent = t('reset.submit');
    return;
  }

  showAlert(t('reset.success'));
  setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
});

document.addEventListener('bokit:languagechange', () => {
  updateToggleLabel();
  if (!submitBtn.disabled) submitBtn.textContent = t('reset.submit');
});

updateToggleLabel();
