document.addEventListener('DOMContentLoaded', () => {

  const addToCartBtn = document.getElementById('addToCartBtn');
  const overlay = document.getElementById('cartToastOverlay');
  const sheet = document.getElementById('cartToastSheet');
  const handle = document.getElementById('cartToastHandle');
  const viewCartBtn = document.getElementById('cartToastViewBtn');
  const shareBtn = document.getElementById('shareProductBtn');

  function formatRupiah(n) {
    return 'Rp' + Number(n || 0).toLocaleString('id-ID');
  }

  function normalizeProduct(product) {
    const image = Array.isArray(product.gambar) && product.gambar.length
      ? product.gambar[0]
      : (product.imageUrl || product.image || 'images/importa-group.png');
    const stock = Number(product.stok || product.stock || product.jumlah || 0);
    return {
      id: product.id,
      sku: product.sku || '',
      name: product.namaProduk || product.name || 'Produk',
      category: product.kategori || product.category || 'Katalog',
      variant: product.varian || product.variant || '-',
      brand: product.brand || 'Importa',
      price: Number(product.harga || product.price || 0),
      stock,
      image,
      description: product.deskripsi || product.description || ''
    };
  }

  function findActiveProduct() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const cached = window.importaApi ? window.importaApi.getCachedBootstrap() : null;
    const gatewayProducts = cached && Array.isArray(cached.catalog) ? cached.catalog.map(normalizeProduct) : [];
    const localProducts = typeof PRODUCTS !== 'undefined' ? PRODUCTS.map(normalizeProduct) : [];
    const list = gatewayProducts.length ? gatewayProducts : localProducts;
    const fromList = list.find(product => String(product.id) === String(id));
    if (fromList) return fromList;
    try {
      return normalizeProduct(JSON.parse(localStorage.getItem('importa_active_product') || 'null') || {});
    } catch {
      return null;
    }
  }

  const activeProduct = findActiveProduct();
  if (activeProduct && activeProduct.id) {
    document.title = activeProduct.name + ' - IMPORTA';
    const imageEl = document.querySelector('.detail-image-wrap img');
    const nameEl = document.querySelector('.detail-name');
    const featuredEl = document.querySelector('.detail-featured');
    const specValues = document.querySelectorAll('.detail-spec-value');
    const descIntro = document.querySelector('.detail-desc-intro');
    const descList = document.querySelector('.detail-desc-list');
    const toastProduct = document.querySelector('.cart-toast-product');
    if (imageEl) {
      imageEl.src = activeProduct.image;
      imageEl.alt = activeProduct.name;
    }
    if (nameEl) nameEl.textContent = activeProduct.name;
    if (featuredEl) featuredEl.textContent = formatRupiah(activeProduct.price);
    if (specValues[0]) specValues[0].textContent = ': ' + (activeProduct.sku || '-');
    if (specValues[1]) specValues[1].textContent = ': ' + activeProduct.category;
    if (specValues[2]) specValues[2].textContent = ': Stok ' + activeProduct.stock + ' | Varian ' + activeProduct.variant;
    if (descIntro) descIntro.textContent = activeProduct.description || activeProduct.name;
    if (descList) {
      descList.innerHTML = `
        <li>Brand: ${activeProduct.brand}</li>
        <li>Harga: ${formatRupiah(activeProduct.price)}</li>
        <li>Stok/Jumlah tersedia: ${activeProduct.stock}</li>
        <li>Varian: ${activeProduct.variant}</li>
      `;
    }
    if (toastProduct) toastProduct.textContent = `${activeProduct.name} - ${formatRupiah(activeProduct.price)}`;
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const url = window.location.href;
      if (navigator.share) {
        navigator.share({ title: document.title, url }).catch(() => {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url);
        shareBtn.innerHTML = '<i class="bi bi-check-lg"></i> Tersalin';
        setTimeout(() => { shareBtn.innerHTML = '<i class="bi bi-share"></i> Bagikan'; }, 1500);
      }
    });
  }

  if (!addToCartBtn || !overlay || !sheet) return;

  const openSheet = () => {
    if (window.importaCart) window.importaCart.incrementCartCount();
    overlay.classList.add('show');
    sheet.classList.add('show');
  };
  const closeSheet = () => {
    overlay.classList.remove('show');
    sheet.classList.remove('show');
  };

  addToCartBtn.addEventListener('click', openSheet);
  overlay.addEventListener('click', closeSheet);
  if (handle) handle.addEventListener('click', closeSheet);
  if (viewCartBtn) viewCartBtn.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });

});
