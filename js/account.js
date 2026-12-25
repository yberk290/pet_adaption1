/* ==========================================================================
   YUVADAŞ Adopter Account Controller (Desktop - 5.png)
   Mock localStorage login/role switch + Applications + Favourites carousel
   ========================================================================== */

(function () {
  const { getAllPets } = window.YUVADAS_DATA;
  const store = window.YUVADAS_STORE;
  const ui = window.YUVADAS_UI;
  const i18n = window.YUVADAS_I18N;

  const loginView = document.getElementById('login-view');
  const adopterView = document.getElementById('adopter-view');
  const appsListEl = document.getElementById('apps-list');
  const favCarouselEl = document.getElementById('fav-carousel');

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderApps() {
    const apps = store.getApplications();
    const pets = getAllPets();
    if (!apps.length) {
      appsListEl.innerHTML = `<p class="muted-note">${escapeHtml(i18n.t('acct.appsEmpty'))}</p>`;
      return;
    }
    appsListEl.innerHTML = apps.map((app) => {
      const pet = pets.find((p) => p.id === app.petId) || pets[0];
      return `
        <div class="app-row">
          <div class="app-row__left">
            <img class="app-row__thumb" src="${escapeHtml(pet.image)}" alt="${escapeHtml(i18n.pick(pet.alt))}" width="56" height="56">
            <div>
              <p class="app-row__name"><a href="pet-detail.html?id=${encodeURIComponent(pet.id)}">${escapeHtml(pet.name)}</a></p>
              <p class="app-row__meta">${escapeHtml(pet.location)} · ${escapeHtml(app.date)}</p>
            </div>
          </div>
          <span class="badge badge--waiting">${escapeHtml(i18n.t(`status.${app.status || 'waiting'}`))}</span>
        </div>`;
    }).join('');
  }

  function renderFavs() {
    const favIds = store.getFavourites();
    const favPets = getAllPets().filter((p) => favIds.includes(p.id));
    if (!favPets.length) {
      favCarouselEl.innerHTML = `<p class="muted-note">${escapeHtml(i18n.t('acct.favsEmpty'))}</p>`;
      return;
    }
    favCarouselEl.innerHTML = favPets.map((p) => `
      <article class="fav-carousel__card">
        <a href="pet-detail.html?id=${encodeURIComponent(p.id)}">
          <img class="fav-carousel__img" src="${escapeHtml(p.image)}" alt="${escapeHtml(i18n.pick(p.alt))}" width="280" height="210">
        </a>
        <div class="fav-carousel__body">
          <h3 class="fav-carousel__title"><a href="pet-detail.html?id=${encodeURIComponent(p.id)}" style="text-decoration:none;">${escapeHtml(p.name)}</a></h3>
          <p class="fav-carousel__meta">${escapeHtml(i18n.t(`kind.${p.kind}`))} · ${escapeHtml(i18n.pick(p.ageLabel))} · ${escapeHtml(p.location)}</p>
          <div class="fav-carousel__actions">
            <button type="button" class="btn--icon" data-share-id="${escapeHtml(p.id)}" aria-label="${escapeHtml(i18n.t('card.shareAria', { name: p.name }))}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            </button>
            <button type="button" class="btn--icon" data-fav-remove="${escapeHtml(p.id)}" aria-pressed="true" aria-label="${escapeHtml(i18n.t('card.favRemoveAria', { name: p.name }))}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>
            </button>
          </div>
        </div>
      </article>`).join('');
  }

  function syncSessionView() {
    const sess = store.getSession();
    if (!sess.loggedIn) {
      loginView.hidden = false;
      adopterView.hidden = true;
      return;
    }
    loginView.hidden = true;
    adopterView.hidden = false;
    renderApps();
    renderFavs();
  }

  function init() {
    syncSessionView();

    document.getElementById('logout-btn').addEventListener('click', () => {
      store.logout();
      syncSessionView();
    });
    document.getElementById('demo-login-adopter').addEventListener('click', () => {
      store.login('adopter');
      syncSessionView();
    });
    document.getElementById('demo-login-shelter').addEventListener('click', () => {
      store.login('shelter');
      window.location.href = 'shelter-account.html';
    });
    document.getElementById('mock-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.toLowerCase();
      if (email.includes('barinak') || email.includes('menemen')) {
        store.login('shelter');
        window.location.href = 'shelter-account.html';
      } else {
        store.login('adopter');
        syncSessionView();
      }
    });

    document.getElementById('fav-prev').addEventListener('click', () => favCarouselEl.scrollBy({ left: -300, behavior: 'smooth' }));
    document.getElementById('fav-next').addEventListener('click', () => favCarouselEl.scrollBy({ left: 300, behavior: 'smooth' }));

    favCarouselEl.addEventListener('click', (e) => {
      const rem = e.target.closest('[data-fav-remove]');
      if (rem) {
        const id = rem.getAttribute('data-fav-remove');
        store.toggleFavourite(id);
        ui.updateFavouriteBadges();
        renderFavs();
        return;
      }
      const sh = e.target.closest('[data-share-id]');
      if (sh) {
        const pet = getAllPets().find((p) => p.id === sh.getAttribute('data-share-id'));
        if (pet) ui.openShareModal(pet, sh);
      }
    });

    document.addEventListener('yuvadas:langchange', () => {
      renderApps();
      renderFavs();
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
