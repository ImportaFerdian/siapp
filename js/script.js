document.addEventListener('DOMContentLoaded', () => {

  // Bottom nav active state (only intercept placeholder "#" links; real page links navigate normally)
  document.querySelectorAll('.nav-item-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      if (btn.getAttribute('href') === '#') {
        e.preventDefault();
        document.querySelectorAll('.nav-item-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
    });
  });

  // Offer tabs
  document.querySelectorAll('#offerTabs .nav-link').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#offerTabs .nav-link').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // Wishlist heart toggle
  const heart = document.querySelector('.bi-heart');
  if (heart) {
    heart.addEventListener('click', () => {
      heart.classList.toggle('bi-heart');
      heart.classList.toggle('bi-heart-fill');
      heart.classList.toggle('text-danger');
    });
  }

  // Clicking a product card opens the product detail page
  // (dynamically rendered .katalog-grid-card items bind their own click handler in js/katalog.js)
  document.querySelectorAll('.product-card, .katalog-featured-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      window.location.href = 'product-detail.html';
    });
  });

});
