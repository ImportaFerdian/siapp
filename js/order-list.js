document.addEventListener('DOMContentLoaded', () => {

  const list = document.getElementById('orderList');
  if (!list || typeof importaGetAllOrders !== 'function') return;

  const emptyMsg = document.getElementById('orderEmpty');
  const searchInput = document.getElementById('orderSearch');
  const statusSelect = document.getElementById('filterOrderStatus');
  const outletSelect = document.getElementById('filterOrderOutlet');

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const formatDate = iso => new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

  function outletName(id) {
    const o = (typeof OUTLETS !== 'undefined') ? OUTLETS.find(x => x.id === id) : null;
    return o ? o.name : id;
  }

  // Populate outlet filter dropdown
  if (typeof OUTLETS !== 'undefined') {
    OUTLETS.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.id;
      opt.textContent = o.name;
      outletSelect.appendChild(opt);
    });
  }

  const params = new URLSearchParams(window.location.search);
  const statusFromUrl = params.get('status');
  const outletFromUrl = params.get('outlet');
  if (statusFromUrl) statusSelect.value = statusFromUrl;
  if (outletFromUrl) outletSelect.value = outletFromUrl;

  const state = {
    search: '',
    status: statusSelect.value,
    outlet: outletSelect.value
  };

  function getFilteredList() {
    let items = importaGetAllOrders();
    if (state.status !== 'all') items = items.filter(o => o.status === state.status);
    if (state.outlet !== 'all') items = items.filter(o => o.outletId === state.outlet);
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      items = items.filter(o =>
        outletName(o.outletId).toLowerCase().includes(q) ||
        o.items.some(it => it.name.toLowerCase().includes(q))
      );
    }
    return items;
  }

  function render() {
    const items = getFilteredList();
    list.innerHTML = '';
    emptyMsg.classList.toggle('d-none', items.length > 0);

    items.forEach(o => {
      const card = document.createElement('div');
      card.className = 'order-card';

      const itemsHtml = o.items.map(it => `
        <div class="order-product-row">
          <img src="${it.image}" class="order-product-img" alt="${it.name}">
          <div class="order-product-body">
            <div class="order-product-name">${it.name}</div>
            <div class="tiny text-muted">${it.qty} barang</div>
          </div>
        </div>`).join('');

      let actionHtml = '';
      if (o.status === 'menunggu_konfirmasi' || o.status === 'menunggu_approval') {
        actionHtml = `<button type="button" class="btn-order-outline">Lacak</button>`;
      } else if (o.status === 'ditolak') {
        actionHtml = `<button type="button" class="btn-order-outline">Lihat Alasan</button>`;
      } else {
        actionHtml = `<button type="button" class="btn-order-solid">Pesan Ulang</button>`;
      }

      card.innerHTML = `
        <div class="order-card-header">
          <div class="d-flex align-items-center gap-2">
            <i class="bi bi-shop order-shop-icon"></i>
            <div>
              <div class="order-type">${outletName(o.outletId)}</div>
              <div class="tiny text-muted">${formatDate(o.date)} &middot; ${o.id}</div>
            </div>
          </div>
          <span class="order-status status-${o.status.replace(/_/g, '-')}">${ORDER_STATUS_LABEL[o.status] || o.status.replace(/_/g, ' ')}</span>
        </div>
        <hr class="order-divider">
        ${itemsHtml}
        <div class="order-footer">
          <div>
            <div class="tiny text-muted">Total Pesanan</div>
            <div class="order-total">${formatRupiah(o.total)}</div>
          </div>
          ${actionHtml}
        </div>
      `;

      list.appendChild(card);
    });
  }

  if (searchInput) searchInput.addEventListener('input', () => { state.search = searchInput.value; render(); });
  statusSelect.addEventListener('change', () => { state.status = statusSelect.value; render(); });
  outletSelect.addEventListener('change', () => { state.outlet = outletSelect.value; render(); });

  render();
});
