document.addEventListener('DOMContentLoaded', () => {

  // Show/hide password toggle (works on any .toggle-eye button pointing at an input id)
  document.querySelectorAll('.toggle-eye').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const icon = btn.querySelector('i');
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      icon.classList.toggle('bi-eye', showing);
      icon.classList.toggle('bi-eye-slash', !showing);
      btn.setAttribute('aria-label', showing ? 'Tampilkan password' : 'Sembunyikan password');
    });
  });

  const showError = (id, show) => {
    const el = document.getElementById(id);
    if (el) el.style.display = show ? 'block' : 'none';
  };
  const markInvalid = (input, invalid) => {
    input.classList.toggle('is-invalid', invalid);
  };

  // ===== Login form =====
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('loginEmail');
      const password = document.getElementById('loginPassword');
      let valid = true;

      const emailEmpty = !email.value.trim();
      showError('loginEmailError', emailEmpty);
      markInvalid(email, emailEmpty);
      if (emailEmpty) valid = false;

      const passEmpty = !password.value.trim();
      showError('loginPasswordError', passEmpty);
      markInvalid(password, passEmpty);
      if (passEmpty) valid = false;

      if (!valid) return;

      const submitBtn = loginForm.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      window.importaApi.login(email.value.trim(), password.value.trim())
        .then(() => { window.location.href = 'home.html'; })
        .catch(err => alert(err.message || 'Login gagal'))
        .finally(() => { if (submitBtn) submitBtn.disabled = false; });
    });
  }

});
