/* ==========================================================================
   YUVADAŞ Contact & Support Controller
   ========================================================================== */

(function () {
  const { getAllPets } = window.YUVADAS_DATA;
  const i18n = window.YUVADAS_I18N;

  function init() {
    const form = document.getElementById('contact-form');
    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const topicEl = document.getElementById('contact-topic');
    const msgEl = document.getElementById('contact-message');
    const successEl = document.getElementById('contact-success');

    const params = new URLSearchParams(window.location.search);
    const shelterPetId = params.get('shelter');
    if (shelterPetId) {
      const pet = getAllPets().find((p) => p.id === shelterPetId);
      if (pet) {
        topicEl.value = 'shelter-question';
        msgEl.value = i18n.getLang() === 'en'
          ? `Hello ${pet.advertiser.name}, I have a question about ${pet.name} (${pet.location}) before applying. `
          : `Merhaba ${pet.advertiser.name}, ${pet.name} (${pet.location}) hakkında başvurudan önce bilgi almak istiyorum. `;
      }
    }

    function setErr(input, errId, show) {
      const err = document.getElementById(errId);
      input.setAttribute('aria-invalid', String(show));
      if (err) err.hidden = !show;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      successEl.hidden = true;

      const nameBad = nameEl.value.trim().length < 2;
      const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
      const msgBad = msgEl.value.trim().length < 10;

      setErr(nameEl, 'err-name', nameBad);
      setErr(emailEl, 'err-email', emailBad);
      setErr(msgEl, 'err-message', msgBad);

      if (nameBad) { nameEl.focus(); return; }
      if (emailBad) { emailEl.focus(); return; }
      if (msgBad) { msgEl.focus(); return; }

      successEl.hidden = false;
      form.reset();
      if (window.YUVADAS_UI) window.YUVADAS_UI.showToast(i18n.t('contact.success'));
    });

    nameEl.addEventListener('input', () => setErr(nameEl, 'err-name', false));
    emailEl.addEventListener('input', () => setErr(emailEl, 'err-email', false));
    msgEl.addEventListener('input', () => setErr(msgEl, 'err-message', false));

    document.getElementById('faq-list').addEventListener('click', (event) => {
      const btn = event.target.closest('.faq-trigger');
      if (!btn) return;
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
