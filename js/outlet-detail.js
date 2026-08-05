document.addEventListener('DOMContentLoaded', () => {

  const params = new URLSearchParams(window.location.search);
  const outletId = params.get('id');
  const outlet = (typeof OUTLETS !== 'undefined') ? OUTLETS.find(o => o.id === outletId) : null;

  if (!outlet) {
    window.location.href = 'outlets.html';
    return;
  }

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const formatDate = iso => iso ? new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';
  const formatDateTime = iso => iso ? new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-';

  document.title = outlet.name + ' - IMPORTA Sales';
  document.getElementById('outletHeaderName').textContent = outlet.name;
  document.getElementById('outletHeaderStatus').innerHTML =
    `<span class="outlet-status-badge outlet-status-${outlet.status}">${outlet.status === 'aktif' ? 'Aktif' : 'Nonaktif'}</span>`;

  document.getElementById('outletName').textContent = outlet.name;
  document.getElementById('outletCategory').textContent = outlet.category + ' · ' + outlet.city;
  document.getElementById('outletOwner').textContent = outlet.owner + ' (PIC)';
  document.getElementById('outletPhone').textContent = outlet.phone;
  document.getElementById('outletAddress').textContent = outlet.address;

  const waNumber = outlet.phone.replace(/^0/, '62');
  document.getElementById('outletWaLink').href = 'https://wa.me/' + waNumber;

  // ===== Credit card =====
  const usedPct = Math.round((outlet.creditUsed / outlet.creditLimit) * 100);
  document.getElementById('creditLimit').textContent = formatRupiah(outlet.creditLimit);
  document.getElementById('creditUsed').textContent = formatRupiah(outlet.creditUsed);
  document.getElementById('creditFill').style.width = usedPct + '%';
  document.getElementById('creditPct').textContent = usedPct + '% dari limit kredit terpakai';
  document.getElementById('creditRemaining').textContent = formatRupiah(outlet.creditLimit - outlet.creditUsed);

  if (outlet.dueAmount > 0) {
    const notice = document.getElementById('dueNotice');
    notice.classList.remove('d-none');
    document.getElementById('dueNoticeText').textContent =
      `Ada tagihan ${formatRupiah(outlet.dueAmount)} jatuh tempo ${formatDate(outlet.dueDate)}.`;
  }

  // ===== Quick action links =====
  document.getElementById('btnBuatPesanan').href = 'katalog.html?outlet=' + outlet.id;
  document.getElementById('btnCatatKunjungan').href = 'kunjungan.html?outlet=' + outlet.id;
  document.getElementById('btnLihatTagihan').href = 'tagihan.html?outlet=' + outlet.id;
  document.getElementById('btnRiwayatTransaksi').href = 'transaction-history.html?outlet=' + outlet.id;
  document.getElementById('lihatSemuaKunjungan').href = 'kunjungan.html?outlet=' + outlet.id;

  // ===== Riwayat kunjungan =====
  let localVisits = [];
  try { localVisits = JSON.parse(localStorage.getItem('importa_visits') || '[]'); } catch (e) { localVisits = []; }
  const allVisits = localVisits.concat(typeof VISITS_SEED !== 'undefined' ? VISITS_SEED : []);
  const outletVisits = allVisits
    .filter(v => v.outletId === outlet.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const visitList = document.getElementById('outletVisitList');
  if (outletVisits.length === 0) {
    document.getElementById('outletVisitEmpty').classList.remove('d-none');
  } else {
    outletVisits.forEach(v => {
      const item = document.createElement('div');
      item.className = 'visit-mini-item';
      item.innerHTML = `
        <div class="d-flex justify-content-between align-items-start">
          <div class="fw-semibold tiny">${v.purpose.join(', ')}</div>
          <div class="tiny text-muted">${formatDateTime(v.date)}</div>
        </div>
        <div class="tiny text-muted mt-1">${v.notes || '-'}</div>
      `;
      visitList.appendChild(item);
    });
  }

  // ===== Riwayat pesanan =====
  const allOrders = typeof importaGetAllOrders === 'function' ? importaGetAllOrders() : [];
  const outletOrders = allOrders.filter(o => o.outletId === outlet.id).slice(0, 3);

  const orderList = document.getElementById('outletOrderList');
  if (outletOrders.length === 0) {
    document.getElementById('outletOrderEmpty').classList.remove('d-none');
  } else {
    outletOrders.forEach(o => {
      const item = document.createElement('div');
      item.className = 'visit-mini-item';
      const itemNames = o.items.map(it => it.name).join(', ');
      item.innerHTML = `
        <div class="d-flex justify-content-between align-items-start">
          <div class="fw-semibold tiny">${o.id}</div>
          <span class="order-status status-${o.status.replace(/_/g, '-')}">${ORDER_STATUS_LABEL[o.status]}</span>
        </div>
        <div class="tiny text-muted mt-1 text-truncate">${itemNames}</div>
        <div class="d-flex justify-content-between align-items-center mt-1">
          <span class="tiny text-muted">${formatDate(o.date)}</span>
          <span class="fw-semibold tiny">${formatRupiah(o.total)}</span>
        </div>
      `;
      orderList.appendChild(item);
    });
  }

});
