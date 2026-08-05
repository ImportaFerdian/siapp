document.addEventListener('DOMContentLoaded', () => {

  const grid = document.getElementById('katalogGrid');
  if (!grid) return;

  const emptyMsg = document.getElementById('katalogEmpty');
  const searchInput = document.getElementById('filterSearch');
  const categorySelect = document.getElementById('filterCategory');
  const sortSelect = document.getElementById('filterSort');
  const discountToggle = document.getElementById('filterDiscountOnly');
  const countEl = document.getElementById('katalogCount');
  const categoryLabelEl = document.getElementById('katalogCategoryLabel');
  const titleEl = document.getElementById('katalogTitle');

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const cachedBootstrap = window.importaApi ? window.importaApi.getCachedBootstrap() : null;

  function normalizeGatewayProduct(product) {
    const image = Array.isArray(product.gambar) && product.gambar.length
      ? product.gambar[0]
      : (product.imageUrl || product.image || 'images/importa-group.png');
    const price = Number(product.harga || product.price || 0);
    const originalPrice = Number(product.hargaCoret || product.originalPrice || 0) || null;
    const discountPercent = Number(product.diskonPersen || product.discountPercent || 0) || null;
    const stock = Number(product.stok || product.stock || product.jumlah || 0);
    return {
      id: product.id,
      sku: product.sku || '',
      name: product.namaProduk || product.name || 'Produk',
      category: product.kategori || product.category || 'Katalog',
      price,
      originalPrice,
      discountPercent,
      variant: product.varian || product.variant || null,
      stock,
      quantity: stock,
      image
    };
  }

  const gatewayProducts = cachedBootstrap && Array.isArray(cachedBootstrap.catalog)
    ? cachedBootstrap.catalog.map(normalizeGatewayProduct)
    : [];
  const productSource = gatewayProducts.length ? gatewayProducts : (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []);

  // A category coming from a link (e.g. home.html's "Cek Kategori Favoritmu" cards)
  // pre-selects the dropdown so the grid opens already filtered.
  const categoryFromUrl = new URLSearchParams(window.location.search).get('category');
  if (categoryFromUrl && categorySelect) {
    const matchingOption = Array.from(categorySelect.options).find(o => o.value === categoryFromUrl);
    if (matchingOption) categorySelect.value = categoryFromUrl;
  }

  const state = {
    search: '',
    category: categorySelect ? categorySelect.value : 'all',
    sort: 'relevance',
    discountOnly: false
  };

  function getFilteredList() {
    let list = productSource.slice();

    if (state.category !== 'all') {
      list = list.filter(p => p.category === state.category);
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    if (state.discountOnly) {
      list = list.filter(p => p.discountPercent);
    }

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'discount-desc') list.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));

    return list;
  }

  function render() {
    const list = getFilteredList();
    grid.innerHTML = '';
    if (emptyMsg) emptyMsg.classList.toggle('d-none', list.length > 0);

    list.forEach(p => {
      const col = document.createElement('div');
      col.className = 'col-6';

      const stockHtml = `<div class="tiny text-muted mt-1">Stok: ${p.stock ?? p.quantity ?? 0}</div>`;
      const priceHtml = p.discountPercent
        ? `<div class="price-old">${formatRupiah(p.originalPrice)}</div>
           <div class="d-flex align-items-center gap-2">
             <div class="price-new">${formatRupiah(p.price)}</div>
             <span class="discount-badge katalog-badge-inline">-${p.discountPercent}%</span>
           </div>`
        : `<div class="price-new">${formatRupiah(p.price)}</div>`;

      col.innerHTML = `
        <div class="katalog-grid-card" role="button">
          <img src="${p.image}" alt="${p.name}">
          <div class="katalog-variant-tag">${p.variant || '&nbsp;'}</div>
          <div class="katalog-grid-name">${p.name}</div>
          ${priceHtml}
          ${stockHtml}
        </div>`;

      col.querySelector('.katalog-grid-card').addEventListener('click', () => {
        localStorage.setItem('importa_active_product', JSON.stringify(p));
        window.location.href = 'product-detail.html?id=' + encodeURIComponent(p.id || '');
      });

      grid.appendChild(col);
    });

    if (countEl) countEl.textContent = list.length + ' produk';
    const categoryText = state.category === 'all' ? 'Semua Kategori' : state.category;
    if (categoryLabelEl) categoryLabelEl.textContent = categoryText;
    if (titleEl) titleEl.textContent = state.category === 'all' ? 'Semua Produk' : state.category;
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      render();
    });
  }
  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      state.category = categorySelect.value;
      render();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      render();
    });
  }
  if (discountToggle) {
    discountToggle.addEventListener('click', () => {
      state.discountOnly = !state.discountOnly;
      discountToggle.classList.toggle('active', state.discountOnly);
      render();
    });
  }

  render();
});
