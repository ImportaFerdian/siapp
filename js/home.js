document.addEventListener('DOMContentLoaded', () => {

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const cachedBootstrap = window.importaApi ? window.importaApi.getCachedBootstrap() : null;

  // ===== Greeting =====
  const name = localStorage.getItem('importa_user_name') || 'Sales IMPORTA';
  const hour = new Date().getHours();
  const timeGreeting = hour < 11 ? 'Selamat Pagi' : hour < 15 ? 'Selamat Siang' : hour < 18 ? 'Selamat Sore' : 'Selamat Malam';
  document.getElementById('greetingTime').textContent = timeGreeting + ',';
  document.getElementById('greetingName').textContent = name;
  document.getElementById('homeAvatarInitial').textContent = name.trim().charAt(0).toUpperCase();

  // ===== KPI target =====
  const SALES_TARGET = 250000000;
  const allOrders = typeof importaGetAllOrders === 'function' ? importaGetAllOrders() : [];
  const realisasi = allOrders
    .filter(o => o.status === 'selesai' || o.status === 'disetujui')
    .reduce((sum, o) => sum + o.total, 0);
  const pct = Math.min(100, Math.round((realisasi / SALES_TARGET) * 100));

  document.getElementById('kpiRealisasi').textContent = formatRupiah(realisasi);
  document.getElementById('kpiTarget').textContent = formatRupiah(SALES_TARGET);
  document.getElementById('kpiPct').textContent = pct + '%';
  document.getElementById('kpiFill').style.width = pct + '%';

  // ===== Stat tiles =====
  function gatewayOutlets() {
    return (cachedBootstrap && Array.isArray(cachedBootstrap.outlets) ? cachedBootstrap.outlets : []).map(o => ({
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

  const outlets = gatewayOutlets().concat(typeof OUTLETS !== 'undefined' ? OUTLETS : []);
  document.getElementById('statOutletAktif').textContent = outlets.filter(o => o.status === 'aktif').length;
  document.getElementById('statApproval').textContent = allOrders.filter(o => o.status === 'menunggu_approval' || o.status === 'menunggu_konfirmasi').length;
  document.getElementById('statPiutang').textContent = outlets.filter(o => o.dueAmount > 0).length;

  const unreadNotifications = cachedBootstrap && Array.isArray(cachedBootstrap.notifications)
    ? cachedBootstrap.notifications.filter(item => !item.read).length
    : 0;
  document.getElementById('notifBadge').textContent = unreadNotifications;

  // ===== RO / AO / EC metrics =====
  function jakartaDateParts(value = new Date()) {
    const date = value ? new Date(value) : new Date();
    const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(safeDate);
    const getPart = type => parts.find(part => part.type === type)?.value || '';
    return {
      year: getPart('year'),
      month: getPart('month'),
      day: getPart('day')
    };
  }

  function jakartaDateKey(value = new Date()) {
    const parts = jakartaDateParts(value);
    return `${parts.year}-${parts.month}-${parts.day}`;
  }

  function fallbackMetrics() {
    const todayKey = jakartaDateKey();
    const monthKey = todayKey.slice(0, 7);
    const releasedOrders = allOrders.filter(o => ['selesai', 'disetujui', 'diproses', 'dikirim', 'so_released', 'released'].includes(String(o.status || '').toLowerCase()));
    const dailyOutletIds = new Set(releasedOrders.filter(o => String(o.date || '').slice(0, 10) === todayKey).map(o => o.outletId).filter(Boolean));
    const monthlyOutletIds = new Set(releasedOrders.filter(o => String(o.date || '').slice(0, 7) === monthKey).map(o => o.outletId).filter(Boolean));
    return {
      ro: outlets.length,
      aoDaily: dailyOutletIds.size,
      aoMonthly: monthlyOutletIds.size,
      ecDaily: dailyOutletIds.size,
      gapAoToRo: Math.max(0, outlets.length - monthlyOutletIds.size),
      aoEqualsRo: outlets.length > 0 && monthlyOutletIds.size >= outlets.length
    };
  }

  const metricTotal = (cachedBootstrap && cachedBootstrap.salesMetrics && cachedBootstrap.salesMetrics.total) || fallbackMetrics();
  const setMetric = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value || 0;
  };
  setMetric('metricRo', metricTotal.ro);
  setMetric('metricAoDaily', metricTotal.aoDaily);
  setMetric('metricEcDaily', metricTotal.ecDaily);
  setMetric('metricAoMonthly', metricTotal.aoMonthly);
  setMetric('metricGapAoRo', metricTotal.gapAoToRo);
  const metricText = document.getElementById('metricRoAoEcText');
  if (metricText) {
    metricText.textContent = metricTotal.aoEqualsRo
      ? 'AO bulan ini sudah mencapai jumlah RO.'
      : `Masih ada gap ${metricTotal.gapAoToRo || 0} outlet agar AO sama dengan RO.`;
  }

  // ===== Outlet perlu ditindaklanjuti =====
  const today = new Date('2026-07-31');
  const followUpList = document.getElementById('followUpOutletList');
  if (followUpList) {
    const candidates = outlets
      .filter(o => o.status === 'aktif')
      .map(o => {
        const daysSinceVisit = Math.floor((today - new Date(o.lastVisit)) / 86400000);
        return { ...o, daysSinceVisit };
      })
      .filter(o => o.dueAmount > 0 || o.daysSinceVisit > 30)
      .sort((a, b) => (b.dueAmount - a.dueAmount) || (b.daysSinceVisit - a.daysSinceVisit))
      .slice(0, 3);

    candidates.forEach(o => {
      const card = document.createElement('a');
      card.href = 'outlet-detail.html?id=' + o.id;
      card.className = 'outlet-card';
      card.innerHTML = `
        <div class="d-flex align-items-start justify-content-between">
          <div>
            <div class="outlet-card-name">${o.name}</div>
            <div class="tiny text-muted"><i class="bi bi-geo-alt"></i> ${o.city}</div>
          </div>
          ${o.dueAmount > 0 ? `<span class="outlet-due-badge">Tagihan ${formatRupiah(o.dueAmount)}</span>` : `<span class="outlet-status-badge outlet-status-aktif">${o.daysSinceVisit} hari lalu</span>`}
        </div>
      `;
      followUpList.appendChild(card);
    });

    if (candidates.length === 0) {
      followUpList.innerHTML = '<div class="text-center text-muted small py-3">Semua outlet dalam kondisi baik. Tidak ada yang perlu ditindaklanjuti.</div>';
    }
  }

  // ===== Featured products =====
  const grid = document.getElementById('featuredProductGrid');
  if (grid) {
    const gatewayProducts = cachedBootstrap && Array.isArray(cachedBootstrap.catalog)
      ? cachedBootstrap.catalog.map(product => {
        const image = Array.isArray(product.gambar) && product.gambar.length
          ? product.gambar[0]
          : (product.imageUrl || product.image || 'images/importa-group.png');
        const price = Number(product.harga || product.price || 0);
        const originalPrice = Number(product.hargaCoret || product.originalPrice || 0) || price;
        return {
          id: product.id,
          name: product.namaProduk || product.name || 'Produk',
          price,
          originalPrice,
          discountPercent: Number(product.diskonPersen || product.discountPercent || 0) || null,
          image
        };
      })
      : [];
    const featuredProducts = gatewayProducts.length ? gatewayProducts : (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []);
    featuredProducts.filter(p => p.discountPercent).slice(0, 4).forEach(p => {
      const col = document.createElement('div');
      col.className = 'col-6';
      col.innerHTML = `
        <a href="product-detail.html?id=${encodeURIComponent(p.id || '')}" class="text-decoration-none">
          <div class="product-card">
            <div class="position-relative">
              <img src="${p.image}" class="product-img" alt="${p.name}">
              <span class="discount-badge">-${p.discountPercent}%</span>
            </div>
            <div class="p-2">
              <div class="tiny text-truncate text-dark">${p.name}</div>
              <div class="price-old">${formatRupiah(p.originalPrice)}</div>
              <div class="price-new">${formatRupiah(p.price)}</div>
            </div>
          </div>
        </a>`;
      grid.appendChild(col);
    });
  }

});
