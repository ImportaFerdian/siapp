(function () {
  const KEY = 'importa_cart_count';

  function getCartCount() {
    return parseInt(localStorage.getItem(KEY) || '0', 10);
  }

  function setCartCount(count) {
    localStorage.setItem(KEY, String(Math.max(0, count)));
    renderCartBadges();
  }

  function incrementCartCount(by = 1) {
    setCartCount(getCartCount() + by);
  }

  function renderCartBadges() {
    document.querySelectorAll('.badge-dot:not(.badge-dot-static)').forEach(el => {
      el.textContent = getCartCount();
    });
  }

  window.importaCart = { getCartCount, setCartCount, incrementCartCount };

  document.addEventListener('DOMContentLoaded', renderCartBadges);
})();
