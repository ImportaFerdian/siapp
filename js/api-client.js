(function () {
  const API_BASE = 'http://localhost:3100/api/app';
  const TOKEN_KEY = 'importa_token';
  const USER_KEY = 'importa_user';
  const CACHE_KEY = 'importa_bootstrap';

  async function request(path, options = {}) {
    const token = localStorage.getItem(TOKEN_KEY);
    const response = await fetch(API_BASE + path, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
        ...(options.headers || {})
      }
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.message || 'Request gateway gagal');
    return payload;
  }

  function saveSession(payload) {
    localStorage.setItem(TOKEN_KEY, payload.token);
    localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
    localStorage.setItem('importa_logged_in', 'true');
    localStorage.setItem('importa_user_email', payload.user.email || '');
    localStorage.setItem('importa_user_name', payload.user.name || '');
  }

  function cacheBootstrap(payload) {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...payload, cachedAt: new Date().toISOString() }));
  }

  async function bootstrap() {
    const payload = await request('/sales/bootstrap');
    cacheBootstrap(payload);
    return payload;
  }

  async function login(email, password) {
    const payload = await request('/sales/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    saveSession(payload);
    try { await bootstrap(); } catch {}
    return payload;
  }

  async function createOrder(payload) {
    return request('/sales/orders', { method: 'POST', body: JSON.stringify(payload) });
  }

  async function createVisit(payload) {
    return request('/sales/visits', { method: 'POST', body: JSON.stringify(payload) });
  }

  window.importaApi = {
    request,
    login,
    bootstrap,
    createOrder,
    createVisit,
    getCachedBootstrap() {
      try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch { return null; }
    },
    logout() {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(CACHE_KEY);
      localStorage.removeItem('importa_logged_in');
      localStorage.removeItem('importa_active_outlet');
    }
  };

  if (localStorage.getItem(TOKEN_KEY)) bootstrap().catch(() => {});
})();
