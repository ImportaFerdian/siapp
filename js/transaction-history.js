document.addEventListener('DOMContentLoaded', () => {

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const formatDateTime = iso => new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) +
    ' · ' + new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  function outletName(id) {
    const o = (typeof OUTLETS !== 'undefined') ? OUTLETS.find(x => x.id === id) : null;
    return o ? o.name : id;
  }

  const outletSelect = document.getElementById('filterTrxOutlet');
  if (typeof OUTLETS !== 'undefined') {
    OUTLETS.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.id;
      opt.textContent = o.name;
      outletSelect.appendChild(opt);
    });
  }

  const params = new URLSearchParams(window.location.search);
  const outletFromUrl = params.get('outlet');
  if (outletFromUrl) outletSelect.value = outletFromUrl;

  const state = { type: 'all', outlet: outletSelect.value };
  const list = document.getElementById('trxList');
  const emptyMsg = document.getElementById('trxEmpty');

  function gatewayTransactions() {
    if (!window.importaApi) return [];
    const cached = window.importaApi.getCachedBootstrap();
    return (cached && Array.isArray(cached.transactions) ? cached.transactions : []).map(item => ({
      id: item.id,
      outletId: item.idMitra || item.outletId,
      type: item.type || (/bayar|payment|lunas/i.test(item.title || item.status || '') ? 'credit' : 'debit'),
      title: item.title || `${item.type === 'credit' ? 'Pembayaran' : 'Pembelian'} - ${item.namaProduk || item.kodeInvoice || item.sku || 'Transaksi'}`,
      date: item.tanggalPembelian || item.tanggalTransaksi || item.date || item.createdAt || new Date().toISOString(),
      amount: Number(item.nominal || item.nominalTransaksi || item.amount || 0)
    }));
  }

  function render() {
    const fallbackRows = typeof TRANSACTIONS !== 'undefined' ? TRANSACTIONS : [];
    const sourceRows = gatewayTransactions();
    let items = (sourceRows.length ? sourceRows : fallbackRows).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    if (state.type !== 'all') items = items.filter(t => t.type === state.type);
    if (state.outlet !== 'all') items = items.filter(t => t.outletId === state.outlet);

    list.innerHTML = '';
    emptyMsg.classList.toggle('d-none', items.length > 0);

    items.forEach(t => {
      const item = document.createElement('div');
      item.className = 'trx-item';
      const isCredit = t.type === 'credit';
      item.innerHTML = `
        <div class="trx-icon${isCredit ? ' trx-icon-credit' : ''}"><i class="bi ${isCredit ? 'bi-arrow-down-circle' : 'bi-cart-check'}"></i></div>
        <div class="trx-body">
          <div class="trx-title">${t.title}</div>
          <div class="tiny text-navy fw-semibold">${outletName(t.outletId)}</div>
          <div class="tiny text-muted">${formatDateTime(t.date)}</div>
        </div>
        <div class="trx-amount trx-amount-${t.type}">${isCredit ? '+' : '-'}${formatRupiah(t.amount)}</div>
      `;
      list.appendChild(item);
    });
  }

  document.querySelectorAll('.tagihan-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tagihan-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.type = tab.dataset.trxFilter;
      render();
    });
  });

  outletSelect.addEventListener('change', () => { state.outlet = outletSelect.value; render(); });

  render();
});
