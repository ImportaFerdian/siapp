document.addEventListener('DOMContentLoaded', () => {

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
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
      status: /lunas|paid/i.test(item.status || '') ? 'lunas' : 'belum_lunas',
      items: Array.isArray(item.items) ? item.items : [],
      sku: item.sku,
      namaProduk: item.namaProduk,
      qty: item.qty
    }));
  }
  const fallbackRows = typeof INVOICES !== 'undefined' ? INVOICES : [];
  const sourceRows = gatewayInvoices();
  const invoice = (sourceRows.length ? sourceRows : fallbackRows).find(i => String(i.id) === String(id));
  if (!invoice) return;

  const outlet = (typeof OUTLETS !== 'undefined') ? OUTLETS.find(o => o.id === invoice.outletId) : null;
  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const formatDate = iso => new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-');

  document.getElementById('invoiceNumber').textContent = invoice.id;
  document.getElementById('invoiceDate').textContent = formatDate(invoice.invoiceDate);
  document.getElementById('invoiceOutlet').textContent = outlet ? outlet.name : '-';
  document.getElementById('invoiceNominal').textContent = formatRupiah(invoice.amount);
  document.getElementById('invoiceTotal').textContent = formatRupiah(invoice.amount);
  const detailRow = document.querySelector('.invoice-rincian-row');
  if (detailRow) {
    const item = invoice.items[0] || invoice;
    const qty = item.qty || invoice.qty || 1;
    const price = Number(item.price || item.harga || invoice.amount || 0);
    detailRow.innerHTML = `
      <div class="invoice-rincian-left">
        <div>${item.sku || invoice.sku || invoice.id}</div>
        <div class="text-muted">${item.name || item.namaProduk || invoice.namaProduk || 'Produk'}</div>
        <div class="text-muted">${qty} barang</div>
      </div>
      <div class="invoice-rincian-right">
        <div>
          <span class="invoice-price">${formatRupiah(price)}</span>
          <span class="invoice-price">${formatRupiah(invoice.amount)}</span>
        </div>
        <div class="text-muted">${invoice.status === 'lunas' ? 'Lunas' : 'Belum Lunas'}</div>
      </div>
    `;
  }

  const dueEl = document.getElementById('invoiceDue');
  if (invoice.status === 'lunas') {
    dueEl.innerHTML = 'Terbayar Pada&nbsp;&nbsp;:&nbsp;&nbsp;' + formatDate(invoice.paidDate);
  } else {
    dueEl.innerHTML = 'Jatuh Tempo&nbsp;&nbsp;:&nbsp;&nbsp;' + formatDate(invoice.dueDate);
  }
});
