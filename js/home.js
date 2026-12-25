/* ==========================================================================
   YUVADAŞ Home Controller
   20 pets · 20 Turkish cities · Single-source location sync · Zero video
   ========================================================================== */

(function () {
  const { cities, getAllPets } = window.YUVADAS_DATA;
  const store = window.YUVADAS_STORE;
  const ui = window.YUVADAS_UI;
  const i18n = window.YUVADAS_I18N;

  const initialLoc = store.getLocation();

  const state = {
    search: '',
    quickFilter: 'all',
    city: initialLoc.city || 'all',
    district: initialLoc.district || 'all',
    sort: 'featured',
    favouritesOnly: false,
    detailed: {
      kinds: [],
      ageRange: 'any',
      municipalOnly: false,
      vaccinatedOnly: false,
      microchippedOnly: false,
      apartmentOnly: false,
      aloneOnly: false
    }
  };

  const gridEl = document.getElementById('pet-grid');
  const emptyStateEl = document.getElementById('empty-state');
  const countTextEl = document.getElementById('results-count-text');
  const activeFiltersBar = document.getElementById('active-filters-bar');
  const searchInput = document.getElementById('site-search');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const sortSelect = document.getElementById('sort-select');
  const locationBtn = document.getElementById('location-btn');
  const locationBtnLabel = document.getElementById('location-btn-label');
  const locationModal = document.getElementById('location-modal');
  const locQuickPills = document.getElementById('location-quick-pills');
  const locCitySelect = document.getElementById('loc-city-select');
  const locDistrictSelect = document.getElementById('loc-district-select');
  const filterDrawer = document.getElementById('detailed-filters-drawer');
  const filterForm = document.getElementById('detailed-filters-form');
  const filterCitySelect = document.getElementById('filter-city');
  const filterDistrictSelect = document.getElementById('filter-district');
  const filterBadgeDesktop = document.getElementById('filter-count-desktop');
  const filterBadgeMobile = document.getElementById('filter-count-mobile');
  const quickPillsContainer = document.getElementById('quick-filter-pills');
  const favToggleBtns = document.querySelectorAll('[data-fav-view-toggle]');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatLocationLabel(city, district) {
    if (!city || city === 'all') return i18n.t('header.allTurkey');
    if (district && district !== 'all') return `${district}/${city}`;
    return city;
  }

  function populateCitySelect(selectEl, selectedCity) {
    selectEl.innerHTML = `<option value="all">${escapeHtml(i18n.t('loc.allCities'))}</option>` +
      cities.map((c) => `<option value="${escapeHtml(c.city)}">${escapeHtml(c.city)}</option>`).join('');
    selectEl.value = selectedCity || 'all';
  }

  function populateDistrictSelect(selectEl, cityName, selectedDistrict) {
    if (!cityName || cityName === 'all') {
      selectEl.innerHTML = `<option value="all">${escapeHtml(i18n.t('loc.allDistricts'))}</option>`;
      selectEl.disabled = true;
      selectEl.value = 'all';
      return;
    }
    const found = cities.find((c) => c.city === cityName);
    const districts = found ? found.districts : [];
    selectEl.disabled = false;
    selectEl.innerHTML = `<option value="all">${escapeHtml(i18n.t('loc.cityDistricts', { city: cityName }))}</option>` +
      districts.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');
    selectEl.value = districts.includes(selectedDistrict) ? selectedDistrict : 'all';
  }

  function renderLocationQuickPills(selectedCity) {
    const quick = ['all', 'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Eskişehir'];
    locQuickPills.innerHTML = quick
      .map((val) => {
        const label = val === 'all' ? i18n.t('header.allTurkey') : val;
        return `<button type="button" class="location-quick-pill" data-quick-city="${escapeHtml(val)}" aria-pressed="${selectedCity === val}">${escapeHtml(label)}</button>`;
      })
      .join('');
  }

  function syncAllLocationControls() {
    locationBtnLabel.textContent = formatLocationLabel(state.city, state.district);
    populateCitySelect(locCitySelect, state.city);
    populateDistrictSelect(locDistrictSelect, state.city, state.district);
    populateCitySelect(filterCitySelect, state.city);
    populateDistrictSelect(filterDistrictSelect, state.city, state.district);
    renderLocationQuickPills(state.city);
  }

  function setLocation(city, district) {
    state.city = city || 'all';
    state.district = city === 'all' ? 'all' : (district || 'all');
    store.setLocation(state.city, state.district);
    syncAllLocationControls();
    render();
  }

  function getFilteredPets() {
    const q = state.search.trim().toLowerCase();
    const favs = store.getFavourites();
    const allPets = getAllPets();

    let list = allPets.filter((pet) => {
      if (state.favouritesOnly && !favs.includes(pet.id)) return false;
      if (state.city !== 'all' && pet.city !== state.city) return false;
      if (state.district !== 'all' && pet.district !== state.district) return false;

      if (q) {
        const hay = `${pet.name} ${pet.kind} ${i18n.t(`kind.${pet.kind}`)} ${i18n.pick(pet.breed)} ${pet.location} ${pet.city} ${pet.district} ${i18n.pick(pet.behaviorNotes)} ${pet.advertiser.name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (state.quickFilter === 'Cat' && pet.kind !== 'Cat') return false;
      if (state.quickFilter === 'Dog' && pet.kind !== 'Dog') return false;
      if (state.quickFilter === 'Bird' && pet.kind !== 'Bird') return false;
      if (state.quickFilter === 'apartment' && !pet.apartmentSuitable) return false;

      const d = state.detailed;
      if (d.kinds.length > 0 && !d.kinds.includes(pet.kind)) return false;
      if (d.ageRange === 'under2' && pet.age >= 2) return false;
      if (d.ageRange === '2to4' && (pet.age < 2 || pet.age > 4)) return false;
      if (d.ageRange === '5plus' && pet.age < 5) return false;
      if (d.municipalOnly && pet.adoptionType !== 'municipal') return false;
      if (d.vaccinatedOnly && !pet.vaccinated) return false;
      if (d.microchippedOnly && !pet.microchipped) return false;
      if (d.apartmentOnly && !pet.apartmentSuitable) return false;
      if (d.aloneOnly && !pet.canStayAlone) return false;

      return true;
    });

    list = [...list].sort((a, b) => {
      if (state.sort === 'featured') return 0;
      if (state.sort === 'municipal') {
        const am = a.adoptionType === 'municipal' ? 0 : 1;
        const bm = b.adoptionType === 'municipal' ? 0 : 1;
        if (am !== bm) return am - bm;
        return b.updatedSort - a.updatedSort;
      }
      if (state.sort === 'youngest') {
        if (a.age !== b.age) return a.age - b.age;
        return a.name.localeCompare(b.name);
      }
      return b.updatedSort - a.updatedSort;
    });

    return list;
  }

  function countDetailedFilters() {
    const d = state.detailed;
    let n = d.kinds.length;
    if (d.ageRange !== 'any') n += 1;
    if (d.municipalOnly) n += 1;
    if (d.vaccinatedOnly) n += 1;
    if (d.microchippedOnly) n += 1;
    if (d.apartmentOnly) n += 1;
    if (d.aloneOnly) n += 1;
    return n;
  }

  function updateFilterBadges() {
    const count = countDetailedFilters();
    [filterBadgeDesktop, filterBadgeMobile].forEach((badge) => {
      if (!badge) return;
      badge.setAttribute('data-count', String(count));
      badge.textContent = count > 0 ? String(count) : '';
    });
  }

  function buildPetCard(pet) {
    const isFav = store.isFavourite(pet.id);
    const adoption = ui.formatAdoptionSummary(pet);
    const isAdopted = pet.status === 'Adopted';
    const traits = [];
    if (pet.apartmentSuitable) traits.push(i18n.t('card.apartment'));
    if (pet.canStayAlone) traits.push(i18n.t('card.alone'));

    const topBadges = [];
    if (pet.vaccinated) {
      topBadges.push(`<span class="badge badge--verified"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>${escapeHtml(i18n.t('card.vaccinated'))}</span>`);
    }
    if (pet.microchipped) {
      topBadges.push(`<span class="badge badge--microchip">${escapeHtml(i18n.t('card.microchipped'))}</span>`);
    }

    const heartIcon = isFav
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>`;

    return `
      <article class="pet-card" data-pet-id="${escapeHtml(pet.id)}">
        <div class="pet-card__media">
          <a href="pet-detail.html?id=${encodeURIComponent(pet.id)}" class="pet-card__img-link">
            <img class="pet-card__img" src="${escapeHtml(pet.image)}" alt="${escapeHtml(i18n.pick(pet.alt))}" width="400" height="300" loading="lazy">
          </a>
          <div class="pet-card__top-badges">${topBadges.join('')}</div>
        </div>
        <div class="pet-card__body">
          <div class="pet-card__header">
            <h2 class="pet-card__title">
              <a href="pet-detail.html?id=${encodeURIComponent(pet.id)}">${escapeHtml(pet.name)}</a>
            </h2>
            <span class="badge ${isAdopted ? 'badge--adopted' : 'badge--active'}">
              <span class="badge--dot" aria-hidden="true"></span>${escapeHtml(i18n.t(isAdopted ? 'card.statusAdopted' : 'card.statusActive'))}
            </span>
          </div>

          <dl class="pet-card__specs">
            <div class="spec-pair">
              <dt>${escapeHtml(i18n.t('card.type'))}</dt>
              <dd>${escapeHtml(i18n.t(`kind.${pet.kind}`))}</dd>
            </div>
            <div class="spec-pair">
              <dt>${escapeHtml(i18n.t('card.age'))}</dt>
              <dd>${escapeHtml(i18n.pick(pet.ageLabel))}</dd>
            </div>
            <div class="spec-pair">
              <dt>${escapeHtml(i18n.t('card.location'))}</dt>
              <dd>${escapeHtml(pet.location)}</dd>
            </div>
            <div class="spec-pair">
              <dt>${escapeHtml(i18n.t('card.updated'))}</dt>
              <dd class="tabular-nums">${escapeHtml(pet.updated)}</dd>
            </div>
          </dl>

          ${traits.length ? `<div class="pet-card__traits">${traits.map((t) => `<span class="badge badge--trait">${escapeHtml(t)}</span>`).join('')}</div>` : ''}

          <div class="pet-card__footer">
            <div class="pet-card__adoption-block">
              <span class="pet-card__adoption-label ${adoption.isMunicipal ? '' : 'pet-card__adoption-label--volunteer'}">${escapeHtml(i18n.t('card.adoptionLabel'))}: ${escapeHtml(adoption.badge)}</span>
              <span class="pet-card__care-note">${escapeHtml(adoption.care)}</span>
            </div>
            <div class="pet-card__actions">
              <button type="button" class="btn--icon" data-share-id="${escapeHtml(pet.id)}" aria-label="${escapeHtml(i18n.t('card.shareAria', { name: pet.name }))}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              </button>
              <button type="button" class="btn--icon" data-fav-id="${escapeHtml(pet.id)}" aria-pressed="${isFav}" aria-label="${escapeHtml(i18n.t(isFav ? 'card.favRemoveAria' : 'card.favAddAria', { name: pet.name }))}">
                ${heartIcon}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderActiveChips() {
    const chips = [];
    if (state.favouritesOnly) {
      chips.push({ label: i18n.t('home.activeFavs'), clear: () => { state.favouritesOnly = false; syncFavButtons(); } });
    }
    if (state.city !== 'all') {
      chips.push({ label: `${i18n.t('home.activeArea')}: ${formatLocationLabel(state.city, state.district)}`, clear: () => setLocation('all', 'all') });
    }
    if (state.search.trim()) {
      chips.push({ label: `${i18n.t('home.activeSearch')}: "${state.search.trim()}"`, clear: () => { state.search = ''; searchInput.value = ''; searchClearBtn.hidden = true; } });
    }
    if (state.quickFilter !== 'all') {
      const qMap = { Cat: 'quick.cat', Dog: 'quick.dog', Bird: 'quick.bird', apartment: 'quick.apartment' };
      chips.push({ label: i18n.t(qMap[state.quickFilter] || 'quick.all'), clear: () => setQuickFilter('all') });
    }
    const d = state.detailed;
    d.kinds.forEach((k) => {
      chips.push({ label: `${i18n.t('card.type')}: ${i18n.t(`kind.${k}`)}`, clear: () => { d.kinds = d.kinds.filter((x) => x !== k); syncDrawerInputs(); } });
    });
    if (d.ageRange !== 'any') {
      const aMap = { under2: 'filter.ageUnder2', '2to4': 'filter.age2to4', '5plus': 'filter.age5plus' };
      chips.push({ label: `${i18n.t('card.age')}: ${i18n.t(aMap[d.ageRange])}`, clear: () => { d.ageRange = 'any'; syncDrawerInputs(); } });
    }
    if (d.municipalOnly) chips.push({ label: i18n.t('filter.municipal'), clear: () => { d.municipalOnly = false; syncDrawerInputs(); } });
    if (d.vaccinatedOnly) chips.push({ label: i18n.t('filter.vaccinated'), clear: () => { d.vaccinatedOnly = false; syncDrawerInputs(); } });
    if (d.microchippedOnly) chips.push({ label: i18n.t('filter.microchipped'), clear: () => { d.microchippedOnly = false; syncDrawerInputs(); } });
    if (d.apartmentOnly) chips.push({ label: i18n.t('filter.apartment'), clear: () => { d.apartmentOnly = false; syncDrawerInputs(); } });
    if (d.aloneOnly) chips.push({ label: i18n.t('filter.alone'), clear: () => { d.aloneOnly = false; syncDrawerInputs(); } });

    if (chips.length === 0) {
      activeFiltersBar.hidden = true;
      activeFiltersBar.innerHTML = '';
      return;
    }

    activeFiltersBar.hidden = false;
    activeFiltersBar.innerHTML = '';

    chips.forEach((chip) => {
      const el = document.createElement('span');
      el.className = 'active-chip';
      el.textContent = chip.label;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'active-chip__remove';
      btn.setAttribute('aria-label', `${chip.label} ×`);
      btn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
      btn.addEventListener('click', () => { chip.clear(); render(); });

      el.appendChild(btn);
      activeFiltersBar.appendChild(el);
    });

    const clearAll = document.createElement('button');
    clearAll.type = 'button';
    clearAll.className = 'btn btn--ghost btn--sm';
    clearAll.textContent = i18n.t('home.clearAll');
    clearAll.addEventListener('click', resetAllFilters);
    activeFiltersBar.appendChild(clearAll);
  }

  function render() {
    const filtered = getFilteredPets();
    const areaNote = state.city === 'all'
      ? i18n.t('home.allTurkeyCount')
      : formatLocationLabel(state.city, state.district);

    countTextEl.textContent = state.favouritesOnly
      ? i18n.t('home.subtitleFavs', { count: filtered.length })
      : i18n.t('home.subtitleCount', { count: filtered.length, area: areaNote });

    updateFilterBadges();
    renderActiveChips();

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      gridEl.hidden = true;
      emptyStateEl.hidden = false;
      document.getElementById('empty-state-title').textContent = i18n.t(state.favouritesOnly ? 'home.emptyFavTitle' : 'home.emptyTitle');
      document.getElementById('empty-state-desc').textContent = i18n.t(state.favouritesOnly ? 'home.emptyFavDesc' : 'home.emptyDesc');
      return;
    }

    gridEl.hidden = false;
    emptyStateEl.hidden = true;
    gridEl.innerHTML = filtered.map(buildPetCard).join('');
  }

  function setQuickFilter(val) {
    state.quickFilter = val;
    quickPillsContainer.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.setAttribute('aria-pressed', String(pill.dataset.filter === val));
    });
    render();
  }

  function syncDrawerInputs() {
    filterForm.querySelectorAll('input[name="kind"]').forEach((cb) => {
      cb.checked = state.detailed.kinds.includes(cb.value);
    });
    filterCitySelect.value = state.city;
    populateDistrictSelect(filterDistrictSelect, state.city, state.district);
    filterForm.querySelector('#filter-age').value = state.detailed.ageRange;
    filterForm.querySelector('#filter-municipal').checked = state.detailed.municipalOnly;
    filterForm.querySelector('#filter-vaccinated').checked = state.detailed.vaccinatedOnly;
    filterForm.querySelector('#filter-microchipped').checked = state.detailed.microchippedOnly;
    filterForm.querySelector('#filter-apartment').checked = state.detailed.apartmentOnly;
    filterForm.querySelector('#filter-alone').checked = state.detailed.aloneOnly;
  }

  function syncFavButtons() {
    favToggleBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(state.favouritesOnly)));
  }

  function resetAllFilters() {
    state.search = '';
    state.quickFilter = 'all';
    state.favouritesOnly = false;
    state.detailed = {
      kinds: [],
      ageRange: 'any',
      municipalOnly: false,
      vaccinatedOnly: false,
      microchippedOnly: false,
      apartmentOnly: false,
      aloneOnly: false
    };
    searchInput.value = '';
    searchClearBtn.hidden = true;
    syncFavButtons();
    setLocation('all', 'all');
    syncDrawerInputs();
    setQuickFilter('all');
  }

  function init() {
    syncAllLocationControls();

    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === 'favourites') {
      state.favouritesOnly = true;
      syncFavButtons();
    }

    let searchTimeout;
    searchInput.addEventListener('input', () => {
      searchClearBtn.hidden = searchInput.value.length === 0;
      window.clearTimeout(searchTimeout);
      searchTimeout = window.setTimeout(() => { state.search = searchInput.value; render(); }, 100);
    });
    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.search = '';
      searchClearBtn.hidden = true;
      searchInput.focus();
      render();
    });

    quickPillsContainer.addEventListener('click', (event) => {
      const pill = event.target.closest('.filter-pill');
      if (!pill) return;
      const val = pill.dataset.filter;
      setQuickFilter(state.quickFilter === val && val !== 'all' ? 'all' : val);
    });

    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      render();
    });

    // Location modal (synced single source of truth)
    locationBtn.addEventListener('click', () => {
      syncAllLocationControls();
      ui.openDialog(locationModal, locationBtn);
    });
    locQuickPills.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-quick-city]');
      if (!btn) return;
      const val = btn.getAttribute('data-quick-city');
      locCitySelect.value = val;
      populateDistrictSelect(locDistrictSelect, val, 'all');
      renderLocationQuickPills(val);
    });
    locCitySelect.addEventListener('change', () => {
      populateDistrictSelect(locDistrictSelect, locCitySelect.value, 'all');
      renderLocationQuickPills(locCitySelect.value);
    });
    document.getElementById('loc-apply-btn').addEventListener('click', () => {
      setLocation(locCitySelect.value, locDistrictSelect.value);
      ui.closeDialog(locationModal);
      ui.showToast(formatLocationLabel(state.city, state.district));
    });
    document.getElementById('loc-reset-btn').addEventListener('click', () => {
      setLocation('all', 'all');
      ui.closeDialog(locationModal);
      ui.showToast(i18n.t('header.allTurkey'));
    });

    // Detailed filters drawer
    filterCitySelect.addEventListener('change', () => {
      populateDistrictSelect(filterDistrictSelect, filterCitySelect.value, 'all');
    });
    document.querySelectorAll('[data-open-filters]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncDrawerInputs();
        ui.openDialog(filterDrawer, btn);
      });
    });
    filterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      state.detailed.kinds = Array.from(filterForm.querySelectorAll('input[name="kind"]:checked')).map((el) => el.value);
      state.detailed.ageRange = filterForm.querySelector('#filter-age').value;
      state.detailed.municipalOnly = filterForm.querySelector('#filter-municipal').checked;
      state.detailed.vaccinatedOnly = filterForm.querySelector('#filter-vaccinated').checked;
      state.detailed.microchippedOnly = filterForm.querySelector('#filter-microchipped').checked;
      state.detailed.apartmentOnly = filterForm.querySelector('#filter-apartment').checked;
      state.detailed.aloneOnly = filterForm.querySelector('#filter-alone').checked;
      setLocation(filterCitySelect.value, filterDistrictSelect.value);
      ui.closeDialog(filterDrawer);
    });
    document.getElementById('drawer-reset-btn').addEventListener('click', () => {
      resetAllFilters();
      ui.closeDialog(filterDrawer);
    });
    document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

    favToggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.favouritesOnly = !state.favouritesOnly;
        syncFavButtons();
        render();
        const heading = document.getElementById('listings-heading');
        if (heading) heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    gridEl.addEventListener('click', (event) => {
      const favBtn = event.target.closest('[data-fav-id]');
      if (favBtn) {
        const id = favBtn.getAttribute('data-fav-id');
        const pet = getAllPets().find((p) => p.id === id);
        if (!pet) return;
        const res = store.toggleFavourite(id);
        ui.updateFavouriteBadges();
        render();
        ui.showToast(i18n.t(res.added ? 'card.favAddAria' : 'card.favRemoveAria', { name: pet.name }));
        return;
      }
      const shareBtn = event.target.closest('[data-share-id]');
      if (shareBtn) {
        const id = shareBtn.getAttribute('data-share-id');
        const pet = getAllPets().find((p) => p.id === id);
        if (pet) ui.openShareModal(pet, shareBtn);
      }
    });

    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => ui.closeDialog(document.getElementById(btn.getAttribute('data-close-dialog'))));
    });
    [locationModal, filterDrawer].forEach((bd) => {
      bd.addEventListener('click', (e) => { if (e.target === bd) ui.closeDialog(bd); });
    });

    document.addEventListener('yuvadas:langchange', () => {
      syncAllLocationControls();
      render();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
