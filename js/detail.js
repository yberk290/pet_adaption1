/* ==========================================================================
   YUVADAŞ Pet Detail Controller
   Static photo gallery slider ONLY (zero video) · Live TR/EN re-rendering
   ========================================================================== */

(function () {
  const { getAllPets, getPetById } = window.YUVADAS_DATA;
  const store = window.YUVADAS_STORE;
  const ui = window.YUVADAS_UI;
  const i18n = window.YUVADAS_I18N;

  const params = new URLSearchParams(window.location.search);
  const pet = getPetById(params.get('id'));
  const slides = Array.isArray(pet.gallery) && pet.gallery.length > 0
    ? pet.gallery
    : [{ src: pet.image, alt: pet.alt, caption: pet.behaviorNotes }];

  let currentSlide = 0;

  const galleryImg = document.getElementById('gallery-img');
  const galleryCaption = document.getElementById('gallery-caption');
  const galleryCounter = document.getElementById('gallery-counter');
  const galleryThumbs = document.getElementById('gallery-thumbs');
  const vaccineModal = document.getElementById('vaccine-modal');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderSlide(idx) {
    currentSlide = (idx + slides.length) % slides.length;
    const s = slides[currentSlide];
    galleryImg.src = s.src;
    galleryImg.alt = i18n.pick(s.alt);
    galleryCaption.textContent = i18n.pick(s.caption);
    galleryCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
    galleryThumbs.querySelectorAll('.gallery-thumb').forEach((btn, i) => {
      btn.setAttribute('aria-current', String(i === currentSlide));
    });
  }

  function renderThumbs() {
    galleryThumbs.innerHTML = slides
      .map((s, i) => `
        <button type="button" class="gallery-thumb" data-slide="${i}" aria-current="${i === currentSlide}" aria-label="${escapeHtml(pet.name)} ${i + 1}">
          <img src="${escapeHtml(s.src)}" alt="" width="84" height="63">
        </button>`)
      .join('');
  }

  function syncFavButtons() {
    const isFav = store.isFavourite(pet.id);
    document.querySelectorAll('[data-detail-fav]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isFav));
      btn.setAttribute('aria-label', i18n.t(isFav ? 'card.favRemoveAria' : 'card.favAddAria', { name: pet.name }));
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isFav ? 'currentColor' : 'none');
      const label = btn.querySelector('[data-fav-label]');
      if (label) label.textContent = i18n.t(isFav ? 'detail.inFav' : 'detail.addFav');
    });
  }

  function renderPet() {
    const isAdopted = pet.status === 'Adopted';
    document.getElementById('bc-city').textContent = pet.city;
    document.getElementById('bc-district').textContent = pet.district;
    document.getElementById('bc-name').textContent = pet.name;
    document.getElementById('detail-heading').textContent = `${pet.name} — ${i18n.t('detail.headingSuffix')}`;

    const statusBadge = document.getElementById('detail-status');
    statusBadge.className = `badge ${isAdopted ? 'badge--adopted' : 'badge--active'}`;
    statusBadge.innerHTML = `<span class="badge--dot" aria-hidden="true"></span>${escapeHtml(i18n.t(isAdopted ? 'card.statusAdopted' : 'card.statusActive'))}`;
    document.getElementById('detail-updated').textContent = `${i18n.t('card.updated')}: ${pet.updated}`;

    const adoption = ui.formatAdoptionSummary(pet);
    const callout = document.getElementById('detail-adoption-callout');
    callout.classList.toggle('adoption-callout--volunteer', !adoption.isMunicipal);
    document.getElementById('detail-adoption-type').textContent = `${i18n.t('card.adoptionLabel')}: ${adoption.badge} · ${i18n.t('detail.nonCommercial')}`;
    document.getElementById('detail-care-notes').textContent = adoption.care;

    document.getElementById('spec-kind').textContent = `${i18n.t(`kind.${pet.kind}`)} · ${i18n.pick(pet.breed)}`;
    document.getElementById('spec-age').textContent = i18n.pick(pet.ageLabel);
    document.getElementById('spec-sex').textContent = i18n.t(`sex.${pet.sex}`);
    document.getElementById('spec-location').textContent = pet.location;
    document.getElementById('spec-microchip').textContent = pet.microchipId;

    const suit = [pet.apartmentSuitable ? i18n.t('card.apartment') : i18n.t('detail.gardenPref')];
    if (pet.canStayAlone) suit.push(i18n.t('card.alone'));
    document.getElementById('spec-suitability').textContent = suit.join(' · ');

    document.getElementById('spec-vaccine').textContent = i18n.t(pet.vaccinated ? 'detail.vaccineDone' : 'detail.vaccinePending');
    document.getElementById('spec-notes').textContent = i18n.pick(pet.behaviorNotes);

    const adv = pet.advertiser;
    document.getElementById('advertiser-heading').textContent = adv.name;
    document.getElementById('adv-role').textContent = `${adoption.badge} · ${i18n.t('detail.adoptedBefore', { count: adv.adoptedBefore })}`;
    const phoneEl = document.getElementById('adv-phone');
    phoneEl.textContent = adv.phone;
    phoneEl.href = `tel:${adv.phone.replace(/\s+/g, '')}`;
    const emailEl = document.getElementById('adv-email');
    emailEl.textContent = adv.email;
    emailEl.href = `mailto:${adv.email}`;
    document.getElementById('adv-hours').textContent = i18n.pick(adv.hours);
    document.getElementById('adv-contact-link').href = `contact.html?shelter=${encodeURIComponent(pet.id)}`;

    const cp = pet.costProfile;
    document.getElementById('calc-cta-link').href = `calculator.html?id=${encodeURIComponent(pet.id)}&animal=${encodeURIComponent(cp.animal)}&age=${encodeURIComponent(cp.ageGroup)}&size=${encodeURIComponent(cp.size)}&food=${encodeURIComponent(cp.foodLevel)}&living=${encodeURIComponent(cp.living)}`;
    document.getElementById('apply-cta-link').href = `apply.html?id=${encodeURIComponent(pet.id)}`;

    document.getElementById('vaccine-modal-title').textContent = i18n.t('detail.vaccineModalTitle', { name: pet.name });
    document.getElementById('vaccine-vet-meta').textContent = `${pet.vetSignOff} · ID: ${pet.microchipId}`;
    document.getElementById('vaccine-tbody').innerHTML = pet.vaccineRecords
      .map((r) => `
        <tr>
          <td>${escapeHtml(i18n.pick(r.name))}</td>
          <td class="tabular-nums">${escapeHtml(r.date)}</td>
          <td><span class="badge ${r.status === 'Pending' ? 'badge--waiting' : 'badge--active'}">${escapeHtml(i18n.t(`status.${r.status}`))}</span></td>
          <td class="tabular-nums">${escapeHtml(i18n.pick(r.nextDue))}</td>
        </tr>`)
      .join('');

    const related = getAllPets().filter((p) => p.id !== pet.id).slice(0, 3);
    document.getElementById('related-grid').innerHTML = related
      .map((r) => `
        <a href="pet-detail.html?id=${encodeURIComponent(r.id)}" class="related-card">
          <img class="related-card__img" src="${escapeHtml(r.image)}" alt="${escapeHtml(i18n.pick(r.alt))}" width="400" height="300" loading="lazy">
          <div class="related-card__body">
            <p class="related-card__name">${escapeHtml(r.name)}</p>
            <p class="related-card__meta">${escapeHtml(i18n.t(`kind.${r.kind}`))} · ${escapeHtml(i18n.pick(r.ageLabel))} · ${escapeHtml(r.location)}</p>
          </div>
        </a>`)
      .join('');

    renderThumbs();
    renderSlide(currentSlide);
    syncFavButtons();
  }

  function init() {
    renderPet();

    document.getElementById('gallery-prev').addEventListener('click', () => renderSlide(currentSlide - 1));
    document.getElementById('gallery-next').addEventListener('click', () => renderSlide(currentSlide + 1));
    galleryThumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-slide]');
      if (btn) renderSlide(Number(btn.dataset.slide));
    });

    document.querySelectorAll('[data-detail-fav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = store.toggleFavourite(pet.id);
        ui.updateFavouriteBadges();
        syncFavButtons();
        ui.showToast(i18n.t(res.added ? 'card.favAddAria' : 'card.favRemoveAria', { name: pet.name }));
      });
    });

    document.querySelectorAll('[data-detail-share]').forEach((btn) => {
      btn.addEventListener('click', () => ui.openShareModal(pet, btn));
    });

    document.getElementById('open-vaccine-btn').addEventListener('click', (e) => ui.openDialog(vaccineModal, e.currentTarget));
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => ui.closeDialog(document.getElementById(btn.getAttribute('data-close-dialog'))));
    });
    vaccineModal.addEventListener('click', (e) => { if (e.target === vaccineModal) ui.closeDialog(vaccineModal); });

    document.addEventListener('yuvadas:langchange', renderPet);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
