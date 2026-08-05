document.addEventListener('DOMContentLoaded', () => {

  if (typeof INVOICES === 'undefined') return;

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const formatDate = iso => new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });

  function outletName(id) {
    const o = (typeof OUTLETS !== 'undefined') ? OUTLETS.find(x => x.id === id) : null;
    return o ? o.name : id;
  }

  const outletSelect = document.getElementById('filterInvoiceOutlet');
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

  function gatewayInvoices() {
    if (!window.importaApi) return [];
    const cached = window.importaApi.getCachedBootstrap();
    return (cached && Array.isArray(cached.receivables) ? cached.receivables : []).map(item => ({
      id: item.kodeInvoice || item.id,
      outletId: item.idMitra || item.outletId,
      invoiceDate: item.tanggalTransaksi || item.invoiceDate || item.createdAt || new Date().toISOString(),
      dueDate: item.tanggalJatuhTempo || item.dueDate || item.tanggalTransaksi || new Date().toISOString(),
      paidDate: item.tanggalLunas || item.paidDate || '',
      amount: Number(item.nominalTransaksi || item.amount || item.totalTagihan || 0),
      status: /lunas|paid/i.test(item.status || '') ? 'lunas' : 'belum_lunas'
    }));
  }

  function currentInvoices() {
    const gatewayRows = gatewayInvoices();
    const fallbackRows = typeof INVOICES !== 'undefined' ? INVOICES : [];
    const invoices = gatewayRows.length ? gatewayRows : fallbackRows;
    if (outletSelect.value === 'all') return invoices;
    return invoices.filter(i => i.outletId === outletSelect.value);
  }

  function render() {
    const invoices = currentInvoices();
    const belum = invoices.filter(i => i.status === 'belum_lunas').sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    const lunas = invoices.filter(i => i.status === 'lunas').sort((a, b) => new Date(b.paidDate) - new Date(a.paidDate));

    const totalBelum = belum.reduce((sum, i) => sum + i.amount, 0);
    document.getElementById('tagihanHeroLabel').textContent = outletSelect.value === 'all'
      ? 'Total Piutang Outlet Binaan Saya'
      : 'Total Piutang ' + outletName(outletSelect.value);
    document.getElementById('tagihanHeroAmount').textContent = formatRupiah(totalBelum);

    const listBelum = document.getElementById('invoiceListBelum');
    const listLunas = document.getElementById('invoiceListLunas');
    listBelum.innerHTML = '';
    listLunas.innerHTML = '';

    document.getElementById('invoiceEmptyBelum').classList.toggle('d-none', belum.length > 0);
    document.getElementById('invoiceEmptyLunas').classList.toggle('d-none', lunas.length > 0);

    belum.forEach(i => {
      const card = document.createElement('div');
      card.className = 'tagihan-card';
      card.innerHTML = `
        <div class="tagihan-card-header">${i.id}</div>
        <div class="tagihan-card-body">
          <div class="tiny fw-semibold text-navy mb-1"><i class="bi bi-shop"></i> ${outletName(i.outletId)}</div>
          <div class="row g-2">
            <div class="col-6">
              <div class="tagihan-label">Tanggal Invoice</div>
              <div class="tagihan-value">${formatDate(i.invoiceDate)}</div>
            </div>
            <div class="col-6">
              <div class="tagihan-label">Tanggal Jatuh Tempo</div>
              <div class="tagihan-value">${formatDate(i.dueDate)}</div>
            </div>
          </div>
          <div class="d-flex align-items-end justify-content-between mt-3">
            <div>
              <div class="tagihan-label">Nominal Tagihan</div>
              <div class="tagihan-nominal">${formatRupiah(i.amount)} <span class="status-unpaid">(Belum Lunas)</span></div>
            </div>
            <button type="button" class="btn-tagihan-detail" data-id="${i.id}">Detail</button>
          </div>
        </div>`;
      listBelum.appendChild(card);
    });

    lunas.forEach(i => {
      const card = document.createElement('div');
      card.className = 'tagihan-card';
      card.innerHTML = `
        <div class="tagihan-card-header">${i.id}</div>
        <div class="tagihan-card-body">
          <div class="tiny fw-semibold text-navy mb-1"><i class="bi bi-shop"></i> ${outletName(i.outletId)}</div>
          <div class="row g-2">
            <div class="col-6">
              <div class="tagihan-label">Tanggal Invoice</div>
              <div class="tagihan-value">${formatDate(i.invoiceDate)}</div>
            </div>
            <div class="col-6">
              <div class="tagihan-label">Terbayar Pada</div>
              <div class="tagihan-value">${formatDate(i.paidDate)}</div>
            </div>
          </div>
          <div class="d-flex align-items-end justify-content-between mt-3">
            <div>
              <div class="tagihan-label">Nominal Tagihan</div>
              <div class="tagihan-nominal">${formatRupiah(i.amount)} <span class="status-paid">(Lunas)</span></div>
            </div>
            <button type="button" class="btn-tagihan-detail" data-id="${i.id}">Detail</button>
          </div>
        </div>`;
      listLunas.appendChild(card);
    });

    document.querySelectorAll('.btn-tagihan-detail').forEach(btn => {
      btn.addEventListener('click', () => {
        window.location.href = 'invoice-detail.html?id=' + btn.dataset.id;
      });
    });
  }

  document.querySelectorAll('.tagihan-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tagihan-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const showLunas = tab.dataset.tab === 'lunas';
      document.getElementById('panelBelum').classList.toggle('d-none', showLunas);
      document.getElementById('panelLunas').classList.toggle('d-none', !showLunas);
    });
  });

  outletSelect.addEventListener('change', render);

  render();
});
