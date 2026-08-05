document.addEventListener('DOMContentLoaded', () => {

  const name = localStorage.getItem('importa_user_name');
  const email = localStorage.getItem('importa_user_email');

  const nameEl = document.getElementById('profileName');
  const emailEl = document.getElementById('profileEmail');
  const avatarEl = document.getElementById('avatarInitial');

  if (nameEl && name) nameEl.textContent = name;
  if (emailEl && email) emailEl.textContent = email;

  const initialSource = name || email || 'U';
  if (avatarEl) avatarEl.textContent = initialSource.trim().charAt(0).toUpperCase();

  if (typeof importaGetAllOrders === 'function') {
    const orders = importaGetAllOrders();
    const countKonfirmasi = document.getElementById('countKonfirmasi');
    const countApproval = document.getElementById('countApproval');
    if (countKonfirmasi) countKonfirmasi.textContent = orders.filter(o => o.status === 'menunggu_konfirmasi').length;
    if (countApproval) countApproval.textContent = orders.filter(o => o.status === 'menunggu_approval').length;
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('Apakah Anda yakin ingin keluar?')) {
        if (window.importaApi) window.importaApi.logout();
        localStorage.removeItem('importa_logged_in');
        localStorage.removeItem('importa_user_email');
        localStorage.removeItem('importa_user_name');
        localStorage.removeItem('importa_active_outlet');
        window.location.href = 'index.html';
      }
    });
  }

});
