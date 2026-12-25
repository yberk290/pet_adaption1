/* ==========================================================================
   YUVADAŞ Shelter / Volunteer Portal Controller (Desktop - 6.png)
   Photo-only add listing form (no video upload, no price), Active/Adopted
   status toggle, and scrollable applicant lists per pet.
   ========================================================================== */

(function () {
  const { cities, getAllPets } = window.YUVADAS_DATA;
  const store = window.YUVADAS_STORE;
  const ui = window.YUVADAS_UI;
  const i18n = window.YUVADAS_I18N;

  const gridEl = document.getElementById('shelter-listings-grid');
  const citySel = document.getElementById('new-city');
  const distSel = document.getElementById('new-district');
  const fileInput = document.getElementById('new-photo-file');
  const presetSel = document.getElementById('new-photo-preset');

  let uploadedDataUrl = '';

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function populateCities() {
    citySel.innerHTML = cities.map((c) => `<option value="${escapeHtml(c.city)}">${escapeHtml(c.city)}</option>`).join('');
    citySel.value = 'İzmir';
    populateDistricts();
  }

  function populateDistricts() {
    const found = cities.find((c) => c.city === citySel.value);
    const list = found ? found.districts : ['Merkez'];
    distSel.innerHTML = list.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');
  }

  function renderListings() {
    const all = getAllPets();
    const shelterPets = all.filter((p) => p.advertiser.name === 'Menemen Bld. Barınak' || ['pamuk', 'duman', 'inci'].includes(p.id) || p.id.startsWith('custom-'));
    gridEl.innerHTML = shelterPets.map((pet) => {
      const isAdopted = pet.status === 'Adopted';
      const applicants = store.getShelterApplicants(pet.id);
      return `
        <article class="shelter-card" data-shelter-pet="${escapeHtml(pet.id)}">
          <img class="shelter-card__img" src="${escapeHtml(pet.image)}" alt="${escapeHtml(i18n.pick(pet.alt))}" width="400" height="300">
          <div class="shelter-card__body">
            <div class="acct-header-bar">
              <h3 style="margin:0; font-size:var(--text-base); font-weight:var(--weight-bold);"><a href="pet-detail.html?id=${encodeURIComponent(pet.id)}" style="text-decoration:none;">${escapeHtml(pet.name)}</a></h3>
              <span class="badge ${isAdopted ? 'badge--adopted' : 'badge--active'}">${escapeHtml(i18n.t(isAdopted ? 'card.statusAdopted' : 'card.statusActive'))}</span>
            </div>
            <p class="muted-note">${escapeHtml(i18n.t(`kind.${pet.kind}`))} · ${escapeHtml(pet.location)}</p>

            <div>
              <p class="muted-note" style="margin-bottom: 4px; font-weight: var(--weight-semibold);">${escapeHtml(i18n.t('shelter.changeStatus'))}</p>
              <div class="shelter-status-toggle" role="group" aria-label="${escapeHtml(pet.name)} ${escapeHtml(i18n.t('shelter.changeStatus'))}">
                <button type="button" class="status-choice status-choice--active" data-set-status="Active" data-pet-id="${escapeHtml(pet.id)}" aria-pressed="${!isAdopted}">${escapeHtml(i18n.t('card.statusActive'))}</button>
                <button type="button" class="status-choice status-choice--adopted" data-set-status="Adopted" data-pet-id="${escapeHtml(pet.id)}" aria-pressed="${isAdopted}">${escapeHtml(i18n.t('card.statusAdopted'))}</button>
              </div>
            </div>

            <div>
              <p class="muted-note" style="margin-bottom: 4px; font-weight: var(--weight-semibold);">${escapeHtml(i18n.t('shelter.applicants'))} (${applicants.length})</p>
              <div class="applicant-list">
                ${applicants.map((a) => `
                  <div class="applicant-item">
                    <div>
                      <p class="applicant-item__name">${escapeHtml(a.name)}</p>
                      <p class="applicant-item__note">${escapeHtml(a.note)} · ${escapeHtml(a.date)}</p>
                    </div>
                    <button type="button" class="btn btn--secondary btn--sm" data-review-name="${escapeHtml(a.name)}" style="min-height:30px; padding:4px 8px;">${escapeHtml(i18n.t('shelter.review'))}</button>
                  </div>`).join('')}
              </div>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function init() {
    populateCities();
    renderListings();

    citySel.addEventListener('change', populateDistricts);

    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) { uploadedDataUrl = ''; return; }
      const reader = new FileReader();
      reader.onload = () => { uploadedDataUrl = String(reader.result || ''); };
      reader.readAsDataURL(file);
    });

    document.getElementById('add-listing-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('new-name').value.trim();
      if (!name) return;
      store.addCustomPet({
        name,
        kind: document.getElementById('new-kind').value,
        age: document.getElementById('new-age').value,
        sex: document.getElementById('new-sex').value,
        city: citySel.value,
        district: distSel.value,
        adoptionType: document.getElementById('new-source').value,
        breed: document.getElementById('new-breed').value.trim(),
        vaccinated: document.getElementById('new-vaccinated').checked,
        microchipped: document.getElementById('new-microchipped').checked,
        apartmentSuitable: document.getElementById('new-apartment').checked,
        canStayAlone: false,
        notes: document.getElementById('new-notes').value.trim(),
        image: uploadedDataUrl || presetSel.value
      });
      uploadedDataUrl = '';
      e.target.reset();
      populateCities();
      renderListings();
      ui.showToast(i18n.t('shelter.addedToast', { name }));
    });

    gridEl.addEventListener('click', (e) => {
      const stBtn = e.target.closest('[data-set-status]');
      if (stBtn) {
        const id = stBtn.getAttribute('data-pet-id');
        const next = stBtn.getAttribute('data-set-status');
        store.setPetStatus(id, next);
        renderListings();
        ui.showToast(`${i18n.t(next === 'Adopted' ? 'card.statusAdopted' : 'card.statusActive')}`);
        return;
      }
      const rev = e.target.closest('[data-review-name]');
      if (rev) {
        ui.showToast(i18n.t('shelter.reviewedToast', { name: rev.getAttribute('data-review-name') }));
      }
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('action') === 'add') {
      const target = document.getElementById('new-name');
      if (target) target.focus();
    }

    document.addEventListener('yuvadas:langchange', renderListings);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
