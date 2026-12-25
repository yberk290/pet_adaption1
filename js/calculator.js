/* ==========================================================================
   YUVADAŞ Monthly Pet Care Cost Calculator Controller
   100% live TR/EN reactivity + animated breakdown reveal.
   ========================================================================== */

(function () {
  const { getAllPets } = window.YUVADAS_DATA;
  const i18n = window.YUVADAS_I18N;

  const animalEl = document.getElementById('calc-animal');
  const ageEl = document.getElementById('calc-age');
  const sizeEl = document.getElementById('calc-size');
  const foodEl = document.getElementById('calc-food');
  const livingEl = document.getElementById('calc-living');
  const prefillBanner = document.getElementById('calc-prefill-banner');
  const resultEmpty = document.getElementById('result-empty');
  const resultContent = document.getElementById('result-content');
  const backLink = document.getElementById('calc-back-link');
  const proceedLink = document.getElementById('calc-proceed-link');

  let matchedPet = null;

  const BASE_COSTS = {
    Cat: { food: 1350, care: 750, vetYearly: 6000, careKey: 'calc.rowCareCat' },
    Dog: { food: 2100, care: 950, vetYearly: 9600, careKey: 'calc.rowCareDog' },
    Bird: { food: 420, care: 280, vetYearly: 2400, careKey: 'calc.rowCareBird' }
  };

  const SIZE_MULT = { Tiny: 0.65, Small: 0.9, Medium: 1.2, Large: 1.6 };
  const AGE_VET_MULT = { Young: 1.25, YoungAdult: 1.0, Adult: 1.0, Senior: 1.45 };
  const FOOD_MULT = { Economy: 0.78, Standard: 1.0, Premium: 1.42 };
  const LIVING_CARE_MULT = { Apartment: 1.08, Garden: 0.95 };

  function formatTRY(amount) {
    return `${Math.round(amount / 10) * 10}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' TRY';
  }

  function updatePrefillBanner() {
    if (!matchedPet) {
      prefillBanner.hidden = true;
      return;
    }
    prefillBanner.hidden = false;
    document.getElementById('prefill-thumb').src = matchedPet.image;
    document.getElementById('prefill-thumb').alt = i18n.pick(matchedPet.alt);
    document.getElementById('prefill-text').textContent = i18n.t('calc.prefillText', {
      name: matchedPet.name,
      kind: i18n.t(`kind.${matchedPet.kind}`),
      location: matchedPet.location
    });
  }

  function calculate() {
    const animal = animalEl.value;
    if (!animal || !BASE_COSTS[animal]) {
      resultEmpty.hidden = false;
      resultContent.hidden = true;
      resultContent.classList.remove('is-revealed');
      return;
    }

    const base = BASE_COSTS[animal];
    const sizeM = SIZE_MULT[sizeEl.value] || 1.0;
    const ageM = AGE_VET_MULT[ageEl.value] || 1.0;
    const foodM = FOOD_MULT[foodEl.value] || 1.0;
    const livingM = LIVING_CARE_MULT[livingEl.value] || 1.0;

    const foodCost = base.food * sizeM * foodM;
    const careCost = base.care * (animal === 'Bird' ? 1 : sizeM * 0.65 + 0.35) * livingM;
    const vetYearly = base.vetYearly * ageM * (animal === 'Dog' ? Math.max(1, sizeM * 0.85) : 1);
    const vetMonthly = vetYearly / 12;
    const total = foodCost + careCost + vetMonthly;

    document.getElementById('res-care-label').textContent = i18n.t(base.careKey);
    document.getElementById('res-food').textContent = formatTRY(foodCost);
    document.getElementById('res-care').textContent = formatTRY(careCost);
    document.getElementById('res-vet').textContent = `${formatTRY(vetMonthly)} (${i18n.t('calc.perYear', { amount: formatTRY(vetYearly) })})`;
    document.getElementById('res-total').textContent = formatTRY(total);

    resultEmpty.hidden = true;
    resultContent.hidden = false;
    resultContent.classList.remove('is-revealed');
    void resultContent.offsetWidth; // trigger reveal animation cleanly
    resultContent.classList.add('is-revealed');
  }

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    matchedPet = id ? getAllPets().find((p) => p.id === id) || null : null;
    const cp = matchedPet && matchedPet.costProfile ? matchedPet.costProfile : {};

    const animal = params.get('animal') || cp.animal || '';
    const age = params.get('age') || cp.ageGroup || '';
    const size = params.get('size') || cp.size || '';
    const food = params.get('food') || cp.foodLevel || '';
    const living = params.get('living') || cp.living || '';

    if (animal) animalEl.value = animal;
    if (age) ageEl.value = age;
    if (size) sizeEl.value = size;
    if (food) foodEl.value = food;
    if (living) livingEl.value = living;

    if (matchedPet) {
      backLink.href = `pet-detail.html?id=${encodeURIComponent(matchedPet.id)}`;
      proceedLink.href = `apply.html?id=${encodeURIComponent(matchedPet.id)}`;
    }
    updatePrefillBanner();
  }

  function init() {
    applyQueryParams();
    calculate();

    [animalEl, ageEl, sizeEl, foodEl, livingEl].forEach((el) => {
      el.addEventListener('change', calculate);
    });

    document.getElementById('calc-clear-btn').addEventListener('click', () => {
      animalEl.value = '';
      ageEl.value = '';
      sizeEl.value = '';
      foodEl.value = '';
      livingEl.value = '';
      matchedPet = null;
      prefillBanner.hidden = true;
      backLink.href = 'index.html';
      proceedLink.href = 'apply.html';
      calculate();
      if (window.YUVADAS_UI) window.YUVADAS_UI.showToast(i18n.t('calc.clearedToast'));
    });

    document.addEventListener('yuvadas:langchange', () => {
      updatePrefillBanner();
      calculate();
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
