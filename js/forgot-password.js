document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('forgotForm');
  const formPanel = document.getElementById('forgotFormPanel');
  const successPanel = document.getElementById('forgotSuccessPanel');
  const contactInput = document.getElementById('forgotContact');
  const contactDisplay = document.getElementById('forgotContactDisplay');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const empty = !contactInput.value.trim();
    document.getElementById('forgotContactError').style.display = empty ? 'block' : 'none';
    contactInput.classList.toggle('is-invalid', empty);
    if (empty) return;

    contactDisplay.textContent = contactInput.value.trim();
    formPanel.classList.add('d-none');
    successPanel.classList.remove('d-none');
  });

});
