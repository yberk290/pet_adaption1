/* ==========================================================================
   YUVADAŞ Adoption Application Controller (Desktop - 4.png)
   Two mandatory agreement checkboxes with inline alert validation.
   ========================================================================== */

(function () {
  const { getPetById } = window.YUVADAS_DATA;
  const store = window.YUVADAS_STORE;
  const ui = window.YUVADAS_UI;
  const i18n = window.YUVADAS_I18N;

  const params = new URLSearchParams(window.location.search);
  const pet = getPetById(params.get('id'));

  function renderPetSummary() {
    document.getElementById('apply-pet-img').src = pet.image;
    document.getElementById('apply-pet-img').alt = i18n.pick(pet.alt);
    document.getElementById('apply-pet-name').textContent = pet.name;
    document.getElementById('apply-pet-meta').textContent = `${i18n.t(`kind.${pet.kind}`)} · ${i18n.pick(pet.ageLabel)} · ${pet.location}`;
    document.getElementById('apply-calc-link').href = `calculator.html?id=${encodeURIComponent(pet.id)}`;
  }

  function init() {
    renderPetSummary();
    const form = document.getElementById('apply-form');
    const nameEl = document.getElementById('apply-name');
    const phoneEl = document.getElementById('apply-phone');
    const houseEl = document.getElementById('apply-house');
    const routineEl = document.getElementById('apply-routine');
    const perm1 = document.getElementById('apply-perm1');
    const perm2 = document.getElementById('apply-perm2');
    const stack = document.getElementById('checkbox-stack');
    const errChecks = document.getElementById('apply-err-checks');
    const modal = document.getElementById('apply-success-modal');

    function setErr(el, errId, show) {
      el.setAttribute('aria-invalid', String(show));
      document.getElementById(errId).hidden = !show;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameBad = nameEl.value.trim().length < 2;
      const phoneBad = phoneEl.value.replace(/\D/g, '').length < 7;
      const routineBad = routineEl.value.trim().length < 10;
      const checksBad = !perm1.checked || !perm2.checked;

      setErr(nameEl, 'apply-err-name', nameBad);
      setErr(phoneEl, 'apply-err-phone', phoneBad);
      setErr(routineEl, 'apply-err-routine', routineBad);
      stack.classList.toggle('has-error', checksBad);
      errChecks.hidden = !checksBad;

      if (nameBad) { nameEl.focus(); return; }
      if (phoneBad) { phoneEl.focus(); return; }
      if (routineBad) { routineEl.focus(); return; }
      if (checksBad) { (!perm1.checked ? perm1 : perm2).focus(); return; }

      store.addApplication({
        petId: pet.id,
        applicantName: nameEl.value.trim(),
        phone: phoneEl.value.trim(),
        houseType: houseEl.value,
        status: 'waiting',
        date: '25/12/2026'
      });

      document.getElementById('apply-modal-body').textContent = i18n.t('apply.modalBody', { name: pet.name });
      ui.openDialog(modal);
    });

    [perm1, perm2].forEach((cb) => {
      cb.addEventListener('change', () => {
        if (perm1.checked && perm2.checked) {
          stack.classList.remove('has-error');
          errChecks.hidden = true;
        }
      });
    });

    nameEl.addEventListener('input', () => setErr(nameEl, 'apply-err-name', false));
    phoneEl.addEventListener('input', () => setErr(phoneEl, 'apply-err-phone', false));
    routineEl.addEventListener('input', () => setErr(routineEl, 'apply-err-routine', false));

    document.addEventListener('yuvadas:langchange', renderPetSummary);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
