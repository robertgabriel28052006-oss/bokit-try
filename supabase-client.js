(function () {
  const cfg = window.BOKIT_SUPABASE_CONFIG || {};
  const missing = !cfg.url || !cfg.anonKey || cfg.url.includes('YOUR_PROJECT_ID') || cfg.anonKey.includes('YOUR_SUPABASE');

  window.BOKIT_SUPABASE_MISSING_CONFIG = missing;
  window.bokitSupabase = null;

  if (missing) return;

  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('Supabase SDK nu s-a încărcat. Verifică scriptul CDN din HTML.');
    window.BOKIT_SUPABASE_MISSING_CONFIG = true;
    return;
  }

  window.bokitSupabase = window.supabase.createClient(cfg.url, cfg.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
})();
