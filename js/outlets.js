document.addEventListener('DOMContentLoaded', () => {

  const list = document.getElementById('outletList');
  if (!list || typeof OUTLETS === 'undefined') return;

  const emptyMsg = document.getElementById('outletEmpty');
  const countEl = document.getElementById('outletCount');
  const searchInput = document.getElementById('outletSearch');
  const statusSelect = document.getElementById('filterStatus');
  const categorySelect = document.getElementById('filterCategory');
  const dueToggle = document.getElementById('filterDueOnly');

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const formatDate = iso => iso ? new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';

  const state = { search: '', status: 'all', category: 'all', dueOnly: false };

  function gatewayOutlets() {
    if (!window.importaApi) return [];
    const cached = window.importaApi.getCachedBootstrap();
    return (cached && Array.isArray(cached.outlets) ? cached.outlets : []).map(o => ({
      id: o.idMitra || o.id,
      name: o.namaMitra || o.namaToko || o.name,
      city: o.kota || o.area || o.branch || '-',
      category: o.jenisNoo || o.category || 'Mitra',
      status: o.statusAktif === false ? 'nonaktif' : 'aktif',
      creditUsed: Math.max(0, Number(o.kreditLimit || 0) - Number(o.sisaKreditLimit || 0)),
      creditLimit: Number(o.kreditLimit || 0),
      dueAmount: Number(o.totalTagihan || 0),
      lastVisit: o.lastVisit || o.createdAt || new Date().toISOString()
    }));
  }

  function getFilteredList() {
    let items = gatewayOutlets().concat(OUTLETS.slice());
    if (state.status !== 'all') items = items.filter(o => o.status === state.status);
    if (state.category !== 'all') items = items.filter(o => o.category === state.category);
    if (state.dueOnly) items = items.filter(o => o.dueAmount > 0);
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      items = items.filter(o => o.name.toLowerCase().includes(q) || o.city.toLowerCase().includes(q));
    }
    return items;
  }

  function render() {
    const items = getFilteredList();
    list.innerHTML = '';
    if (emptyMsg) emptyMsg.classList.toggle('d-none', items.length > 0);
    if (countEl) countEl.textContent = items.length + ' outlet';

    items.forEach(o => {
      const usedPct = Math.round((o.creditUsed / o.creditLimit) * 100);
      const card = document.createElement('a');
      card.href = 'outlet-detail.html?id=' + o.id;
      card.className = 'outlet-card' + (o.status === 'nonaktif' ? ' outlet-card-inactive' : '');

      card.innerHTML = `
        <div class="d-flex align-items-start justify-content-between">
          <div>
            <div class="outlet-card-name">${o.name}</div>
            <div class="tiny text-muted"><i class="bi bi-geo-alt"></i> ${o.city} &middot; ${o.category}</div>
          </div>
          <span class="outlet-status-badge outlet-status-${o.status}">${o.status === 'aktif' ? 'Aktif' : 'Nonaktif'}</span>
        </div>
        <div class="outlet-credit-mini mt-2">
          <div class="d-flex justify-content-between tiny">
            <span class="text-muted">Kredit terpakai</span>
            <span class="fw-semibold">${formatRupiah(o.creditUsed)} / ${formatRupiah(o.creditLimit)}</span>
          </div>
          <div class="outlet-credit-track">
            <div class="outlet-credit-fill" style="width:${usedPct}%"></div>
          </div>
        </div>
        <div class="d-flex align-items-center justify-content-between mt-2">
          <span class="tiny text-muted"><i class="bi bi-clock-history"></i> Kunjungan terakhir: ${formatDate(o.lastVisit)}</span>
          ${o.dueAmount > 0 ? `<span class="outlet-due-badge">Tagihan ${formatRupiah(o.dueAmount)}</span>` : ''}
        </div>
      `;

      list.appendChild(card);
    });
  }

  if (searchInput) searchInput.addEventListener('input', () => { state.search = searchInput.value; render(); });
  if (statusSelect) statusSelect.addEventListener('change', () => { state.status = statusSelect.value; render(); });
  if (categorySelect) categorySelect.addEventListener('change', () => { state.category = categorySelect.value; render(); });
  if (dueToggle) dueToggle.addEventListener('click', () => {
    state.dueOnly = !state.dueOnly;
    dueToggle.classList.toggle('active', state.dueOnly);
    render();
  });

  render();
});
