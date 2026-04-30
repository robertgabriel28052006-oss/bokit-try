const supabaseClient = window.bokitSupabase;
const i18n = window.BokitI18n;
const t = (key, vars = {}, fallback = '') => i18n?.t(key, vars, fallback) || fallback || key;

const alertBox = document.getElementById('dashboard-alert');
const logoutBtn = document.getElementById('logout-btn');
const profileName = document.getElementById('profile-name');
const profileEmail = document.getElementById('profile-email');
const profileModule = document.getElementById('profile-module');
const profileAvatar = document.getElementById('profile-avatar');
const profileStatus = document.getElementById('profile-status');

let dashboardState = {
  user: null,
  profile: null,
  metadata: null
};

function showDashboardError(message) {
  alertBox.hidden = false;
  alertBox.textContent = message;
}

function initialsFromName(name, email) {
  const source = name || email || 'B';
  const parts = source.split(/[\s@._-]+/).filter(Boolean);
  return parts.slice(0, 2).map(part => part[0]?.toUpperCase()).join('') || 'B';
}

function renderDashboard() {
  const { user, profile, metadata } = dashboardState;
  if (!user) return;

  const name = profile?.full_name || metadata?.full_name || t('dashboard.userFallback');
  const email = profile?.email || user.email || '-';
  const module = profile?.start_module || metadata?.start_module || 'personal';

  profileName.textContent = name;
  profileEmail.textContent = email;
  profileModule.textContent = t(`modules.${module}`, {}, module);
  profileAvatar.textContent = initialsFromName(name, email);
  profileStatus.textContent = user.email_confirmed_at ? t('dashboard.confirmed') : t('dashboard.active');
}

async function loadDashboard() {
  if (window.BOKIT_SUPABASE_MISSING_CONFIG || !supabaseClient) {
    showDashboardError(t('common.notConfigured'));
    return;
  }

  const { data, error } = await supabaseClient.auth.getSession();
  if (error || !data?.session) {
    window.location.replace('index.html');
    return;
  }

  const user = data.session.user;
  const metadata = user.user_metadata || {};
  let profile = null;

  try {
    const { data: profileData } = await supabaseClient
      .from('profiles')
      .select('full_name,start_module,email')
      .eq('id', user.id)
      .single();
    profile = profileData;
  } catch (_) {}

  dashboardState = { user, profile, metadata };
  renderDashboard();
}

logoutBtn.addEventListener('click', async () => {
  if (!supabaseClient) return;
  logoutBtn.disabled = true;
  logoutBtn.textContent = t('dashboard.loggingOut');
  await supabaseClient.auth.signOut();
  window.location.replace('index.html');
});

document.addEventListener('bokit:languagechange', () => {
  renderDashboard();
  if (!logoutBtn.disabled) logoutBtn.textContent = t('dashboard.logout');
});

loadDashboard();
