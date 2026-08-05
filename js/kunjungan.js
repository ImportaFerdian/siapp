document.addEventListener('DOMContentLoaded', () => {

  const params = new URLSearchParams(window.location.search);
  const preselectedOutlet = params.get('outlet');

  const outletSelect = document.getElementById('visitOutlet');
  const form = document.getElementById('visitForm');
  const notesInput = document.getElementById('visitNotes');
  const historyList = document.getElementById('visitHistoryList');
  const historyEmpty = document.getElementById('visitHistoryEmpty');
  const historyCount = document.getElementById('visitHistoryCount');

  const formatDateTime = iso => new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  // ===== Populate outlet dropdown =====
  if (typeof OUTLETS !== 'undefined') {
    OUTLETS.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.id;
      opt.textContent = o.name + ' - ' + o.city;
      outletSelect.appendChild(opt);
    });
    if (preselectedOutlet) outletSelect.value = preselectedOutlet;
  }

  function getLocalVisits() {
    try { return JSON.parse(localStorage.getItem('importa_visits') || '[]'); } catch (e) { return []; }
  }

  function outletName(id) {
    const o = (typeof OUTLETS !== 'undefined') ? OUTLETS.find(x => x.id === id) : null;
    return o ? o.name : id;
  }

  function renderHistory() {
    const localVisits = getLocalVisits();
    const seed = typeof VISITS_SEED !== 'undefined' ? VISITS_SEED : [];
    let all = localVisits.concat(seed);

    if (preselectedOutlet) all = all.filter(v => v.outletId === preselectedOutlet);
    all.sort((a, b) => new Date(b.date) - new Date(a.date));

    historyList.innerHTML = '';
    historyCount.textContent = all.length + ' kunjungan';
    historyEmpty.classList.toggle('d-none', all.length > 0);

    all.slice(0, 15).forEach(v => {
      const item = document.createElement('div');
      item.className = 'visit-mini-item';
      item.innerHTML = `
        <div class="d-flex justify-content-between align-items-start">
          <div class="fw-semibold tiny">${outletName(v.outletId)}</div>
          <div class="tiny text-muted">${formatDateTime(v.date)}</div>
        </div>
        <div class="tiny text-navy mt-1">${v.purpose.join(', ')}</div>
        <div class="tiny text-muted mt-1">${v.notes || '-'}</div>
      `;
      historyList.appendChild(item);
    });
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const checked = Array.from(document.querySelectorAll('.visit-purpose-chip input:checked')).map(c => c.value);
    const errorEl = document.getElementById('visitPurposeError');
    if (checked.length === 0) {
      errorEl.style.display = 'block';
      return;
    }
    errorEl.style.display = 'none';

    const visit = {
      id: 'V-' + Date.now(),
      outletId: outletSelect.value,
      idMitra: outletSelect.value,
      namaMitra: outletName(outletSelect.value),
      date: new Date().toISOString(),
      purpose: checked,
      notes: notesInput.value.trim()
    };

    const localVisits = getLocalVisits();
    localVisits.unshift(visit);
    localStorage.setItem('importa_visits', JSON.stringify(localVisits));

    if (window.importaApi) {
      try {
        await window.importaApi.createVisit(visit);
      } catch (err) {
        alert(err.message || 'Kunjungan tersimpan lokal, tetapi gagal dikirim ke gateway');
      }
    }

    document.querySelectorAll('.visit-purpose-chip input:checked').forEach(c => c.checked = false);
    notesInput.value = '';

    renderHistory();
  });

  renderHistory();
});
