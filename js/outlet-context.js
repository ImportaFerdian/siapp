(function () {
  const KEY = 'importa_active_outlet';

  function getActiveOutlet() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }

  function setActiveOutlet(outlet) {
    localStorage.setItem(KEY, JSON.stringify({ id: outlet.id, name: outlet.name }));
  }

  function clearActiveOutlet() {
    localStorage.removeItem(KEY);
  }

  // Query param takes over and persists as the active outlet for this session.
  const params = new URLSearchParams(window.location.search);
  const outletIdFromUrl = params.get('outlet');
  if (outletIdFromUrl && typeof OUTLETS !== 'undefined') {
    const found = OUTLETS.find(o => o.id === outletIdFromUrl);
    if (found) setActiveOutlet(found);
  }

  function renderBanner() {
    const banner = document.getElementById('outletContextBanner');
    if (!banner) return;
    const active = getActiveOutlet();

    if (active) {
      banner.innerHTML = `
        <div class="outlet-context-banner">
          <i class="bi bi-shop"></i>
          <span>Membuat pesanan untuk: <strong>${active.name}</strong></span>
          <a href="outlets.html" class="outlet-context-change">Ganti</a>
        </div>`;
    } else {
      banner.innerHTML = `
        <div class="outlet-context-banner outlet-context-banner-warn">
          <i class="bi bi-exclamation-circle"></i>
          <span>Mode referensi harga — pilih outlet untuk membuat pesanan</span>
          <a href="outlets.html" class="outlet-context-change">Pilih Outlet</a>
        </div>`;
    }
  }

  window.importaOutletContext = { getActiveOutlet, setActiveOutlet, clearActiveOutlet, renderBanner };

  document.addEventListener('DOMContentLoaded', renderBanner);
})();
