document.addEventListener('DOMContentLoaded', () => {

  const formatRupiah = n => 'Rp' + n.toLocaleString('id-ID');
  const activeOutlet = window.importaOutletContext ? window.importaOutletContext.getActiveOutlet() : null;
  const outletNameEl = document.getElementById('cartOutletName');
  if (outletNameEl) outletNameEl.textContent = activeOutlet ? activeOutlet.name : 'Outlet';

  const selectAll = document.getElementById('selectAllCheckbox');
  const removeSelectedLink = document.getElementById('removeSelectedLink');
  const itemChecks = () => Array.from(document.querySelectorAll('.cart-item-check'));

  const syncSelectAll = () => {
    const checks = itemChecks();
    if (selectAll) selectAll.checked = checks.length > 0 && checks.every(c => c.checked);
  };

  function getCheckedItems() {
    return Array.from(document.querySelectorAll('.cart-item-group')).filter(group => {
      const check = group.querySelector('.cart-item-check');
      return check && check.checked;
    }).map(group => ({
      name: group.dataset.name,
      image: group.dataset.image,
      price: parseInt(group.dataset.price, 10),
      qty: parseInt(group.querySelector('.qty-value').textContent, 10)
    }));
  }

  function updateTotal() {
    const total = getCheckedItems().reduce((sum, it) => sum + it.price * it.qty, 0);
    const totalEl = document.getElementById('cartTotalPrice');
    if (totalEl) totalEl.textContent = formatRupiah(total);
  }

  if (selectAll) {
    selectAll.addEventListener('change', () => {
      itemChecks().forEach(c => { c.checked = selectAll.checked; });
    });
  }

  document.addEventListener('change', e => {
    if (e.target.classList.contains('cart-item-check')) { syncSelectAll(); updateTotal(); }
  });

  // Quantity steppers
  document.querySelectorAll('.qty-stepper').forEach(stepper => {
    const valueEl = stepper.querySelector('.qty-value');
    const minusBtn = stepper.querySelector('.qty-minus');
    const plusBtn = stepper.querySelector('.qty-plus');
    let qty = parseInt(valueEl.textContent, 10) || 1;

    minusBtn.addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        valueEl.textContent = qty;
        updateTotal();
      }
    });
    plusBtn.addEventListener('click', () => {
      qty += 1;
      valueEl.textContent = qty;
      updateTotal();
    });
  });

  // Trash button removes the whole item group
  document.querySelectorAll('.cart-trash-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.cart-item-group');
      if (group) group.remove();
      syncSelectAll();
      updateTotal();
    });
  });

  // "Hapus" removes every checked item
  if (removeSelectedLink) {
    removeSelectedLink.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.cart-item-check:checked').forEach(check => {
        const group = check.closest('.cart-item-group');
        if (group) group.remove();
      });
      syncSelectAll();
      updateTotal();
    });
  }

  updateTotal();

  // "Konfirmasi Pesanan" opens a confirmation bottom sheet
  const confirmOrderBtn = document.getElementById('confirmOrderBtn');
  const orderConfirmOverlay = document.getElementById('orderConfirmOverlay');
  const orderConfirmSheet = document.getElementById('orderConfirmSheet');
  const orderConfirmHandle = document.getElementById('orderConfirmHandle');
  const orderConfirmViewBtn = document.getElementById('orderConfirmViewBtn');

  if (confirmOrderBtn && orderConfirmOverlay && orderConfirmSheet) {
    const openOrderConfirm = () => {
      orderConfirmOverlay.classList.add('show');
      orderConfirmSheet.classList.add('show');
    };
    const closeOrderConfirm = () => {
      orderConfirmOverlay.classList.remove('show');
      orderConfirmSheet.classList.remove('show');
    };

    confirmOrderBtn.addEventListener('click', async () => {
      const items = getCheckedItems();
      if (items.length === 0 || !activeOutlet) return;

      const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);
      const order = {
        id: 'PO-' + Date.now(),
        outletId: activeOutlet.id,
        date: new Date().toISOString(),
        status: 'menunggu_konfirmasi',
        items: items.map(it => ({ name: it.name, image: it.image, qty: it.qty })),
        total
      };

      let orders = [];
      try { orders = JSON.parse(localStorage.getItem('importa_orders') || '[]'); } catch (e) { orders = []; }
      orders.unshift(order);
      localStorage.setItem('importa_orders', JSON.stringify(orders));

      if (window.importaApi) {
        try {
          await window.importaApi.createOrder({
            ...order,
            idMitra: activeOutlet.id,
            outletId: activeOutlet.id,
            namaMitra: activeOutlet.name,
            outletName: activeOutlet.name,
            statusOrder: 'Diajukan',
            source: 'sales-app'
          });
        } catch (err) {
          alert(err.message || 'Order gagal dikirim ke gateway');
          return;
        }
      }

      const summaryEl = document.getElementById('orderConfirmSummary');
      if (summaryEl) summaryEl.textContent = `${items.length} produk untuk ${activeOutlet.name} menunggu konfirmasi`;

      openOrderConfirm();
    });
    orderConfirmOverlay.addEventListener('click', closeOrderConfirm);
    if (orderConfirmHandle) orderConfirmHandle.addEventListener('click', closeOrderConfirm);
    if (orderConfirmViewBtn) orderConfirmViewBtn.addEventListener('click', () => {
      window.location.href = 'order-list.html';
    });
  }

});
