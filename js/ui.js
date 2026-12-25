/* ==========================================================================
   YUVADAŞ Shared UI Utilities
   Light/Dark Theme, Toasts, Accessible Dialogs, Translated YouTube-Style
   Share Modal, and bfcache-safe Page Transition Loading Overlay.
   ========================================================================== */

(function () {
  let activeDialog = null;
  let lastTrigger = null;

  function t(key, params) {
    return window.YUVADAS_I18N ? window.YUVADAS_I18N.t(key, params) : key;
  }

  function applyTheme(theme) {
    const active = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', active);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const isDark = active === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', t(isDark ? 'theme.toLight' : 'theme.toDark'));
    });
  }

  function toggleTheme() {
    const current = window.YUVADAS_STORE ? window.YUVADAS_STORE.getTheme() : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    if (window.YUVADAS_STORE) window.YUVADAS_STORE.setTheme(next);
    applyTheme(next);
    showToast(t(next === 'dark' ? 'theme.toastDark' : 'theme.toastLight'));
  }

  function showToast(message) {
    let region = document.getElementById('toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'toast-region';
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      document.body.appendChild(region);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      window.setTimeout(() => toast.remove(), 200);
    }, 3000);
  }

  function updateFavouriteBadges() {
    if (!window.YUVADAS_STORE) return;
    const count = window.YUVADAS_STORE.getFavourites().length;
    document.querySelectorAll('[data-fav-count]').forEach((el) => {
      el.setAttribute('data-count', String(count));
      el.textContent = count > 0 ? String(count) : '';
    });
  }

  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  function handleDialogKeydown(event) {
    if (!activeDialog) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog(activeDialog);
      return;
    }
    if (event.key === 'Tab') {
      const focusable = getFocusable(activeDialog);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function openDialog(backdropEl, triggerEl) {
    if (!backdropEl) return;
    if (activeDialog && activeDialog !== backdropEl) {
      closeDialog(activeDialog);
    }
    activeDialog = backdropEl;
    lastTrigger = triggerEl || document.activeElement;
    backdropEl.hidden = false;
    document.body.style.overflow = 'hidden';

    if (triggerEl && triggerEl.hasAttribute && triggerEl.hasAttribute('aria-expanded')) {
      triggerEl.setAttribute('aria-expanded', 'true');
    }

    const focusable = getFocusable(backdropEl);
    if (focusable.length > 0) focusable[0].focus();
    document.addEventListener('keydown', handleDialogKeydown);
  }

  function closeDialog(backdropEl, onClose) {
    const target = backdropEl || activeDialog;
    if (!target || target.hidden) return;
    target.hidden = true;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', handleDialogKeydown);

    if (lastTrigger && lastTrigger.hasAttribute && lastTrigger.hasAttribute('aria-expanded')) {
      lastTrigger.setAttribute('aria-expanded', 'false');
    }
    if (typeof onClose === 'function') onClose();

    const restore = lastTrigger;
    activeDialog = null;
    lastTrigger = null;
    if (restore && typeof restore.focus === 'function') restore.focus();
  }

  function ensureShareModal() {
    let modal = document.getElementById('share-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'share-modal';
    modal.className = 'share-backdrop';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'share-modal-title');
    modal.innerHTML = `
      <div class="share-dialog">
        <div class="share-handle" aria-hidden="true"></div>
        <div class="dialog__header">
          <h2 id="share-modal-title" class="dialog__title">${t('share.defaultTitle')}</h2>
          <button type="button" class="btn--icon" data-close-share aria-label="${t('share.closeAria')}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="dialog__body">
          <div class="share-platforms" role="group" aria-label="${t('share.defaultTitle')}">
            <a id="share-wa-link" class="share-platform-btn" href="#" target="_blank" rel="noopener noreferrer">
              <span class="share-platform-circle share-platform-circle--wa" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
              </span>
              <span>WhatsApp</span>
            </a>
            <a id="share-x-link" class="share-platform-btn" href="#" target="_blank" rel="noopener noreferrer">
              <span class="share-platform-circle share-platform-circle--x" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21l-6.56 7.498L22.2 22h-6.06l-4.74-6.2L5.98 22H3.22l7.02-8.02L2.8 2h6.21l4.29 5.67L18.244 2Zm-1.06 18h1.53L7.9 3.9H6.26L17.184 20Z"/></svg>
              </span>
              <span>X</span>
            </a>
            <a id="share-fb-link" class="share-platform-btn" href="#" target="_blank" rel="noopener noreferrer">
              <span class="share-platform-circle share-platform-circle--fb" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V5h-3c-2.8 0-5 2.2-5 5v2H6v4h3v6h4v-6h3.2l.8-4H13v-2c0-.6.4-1 1-1Z"/></svg>
              </span>
              <span>Facebook</span>
            </a>
            <a id="share-pin-link" class="share-platform-btn" href="#" target="_blank" rel="noopener noreferrer">
              <span class="share-platform-circle share-platform-circle--pin" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.78-.17-1.97.04-2.82l1.2-5.08s-.31-.62-.31-1.53c0-1.43.83-2.5 1.86-2.5.88 0 1.3.66 1.3 1.45 0 .88-.56 2.2-.85 3.43-.24 1.02.52 1.86 1.53 1.86 1.83 0 3.24-1.93 3.24-4.72 0-2.47-1.77-4.2-4.31-4.2-2.94 0-4.66 2.2-4.66 4.48 0 .89.34 1.84.77 2.36.08.1.1.19.07.29l-.29 1.17c-.05.19-.15.23-.35.14-1.3-.6-2.11-2.5-2.11-4.02 0-3.27 2.38-6.28 6.86-6.28 3.6 0 6.4 2.57 6.4 6 0 3.58-2.26 6.46-5.39 6.46-1.05 0-2.04-.55-2.38-1.19l-.65 2.47c-.23.9-.86 2.02-1.29 2.7A10 10 0 1 0 12 2Z"/></svg>
              </span>
              <span>Pinterest</span>
            </a>
            <button type="button" id="share-embed-toggle" class="share-platform-btn" aria-expanded="false" aria-controls="share-embed-panel">
              <span class="share-platform-circle share-platform-circle--embed" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </span>
              <span id="share-embed-btn-label">${t('share.embed')}</span>
            </button>
          </div>

          <div id="share-embed-panel" class="share-embed-panel" hidden>
            <label for="share-embed-code" class="field__label" id="share-embed-label">${t('share.embedLabel')}</label>
            <textarea id="share-embed-code" class="share-embed-textarea" readonly></textarea>
            <div>
              <button type="button" id="share-copy-embed" class="btn btn--secondary btn--sm">${t('share.copyEmbed')}</button>
            </div>
          </div>

          <div class="field">
            <label for="share-url-input" class="field__label" id="share-direct-label">${t('share.directLink')}</label>
            <div class="share-copy-row">
              <input id="share-url-input" class="share-copy-input" type="text" readonly>
              <button type="button" id="share-copy-btn" class="btn btn--primary btn--sm">${t('share.copy')}</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close-share]')) closeDialog(modal);
    });

    const embedToggle = modal.querySelector('#share-embed-toggle');
    const embedPanel = modal.querySelector('#share-embed-panel');
    embedToggle.addEventListener('click', () => {
      const open = embedPanel.hidden;
      embedPanel.hidden = !open;
      embedToggle.setAttribute('aria-expanded', String(open));
    });

    const copyBtn = modal.querySelector('#share-copy-btn');
    const urlInput = modal.querySelector('#share-url-input');
    copyBtn.addEventListener('click', () => {
      copyText(urlInput.value, () => {
        copyBtn.textContent = t('share.copied');
        showToast(t('share.toastCopied'));
        window.setTimeout(() => { copyBtn.textContent = t('share.copy'); }, 2000);
      });
    });

    modal.querySelector('#share-copy-embed').addEventListener('click', () => {
      copyText(modal.querySelector('#share-embed-code').value, () => showToast(t('share.toastEmbed')));
    });

    return modal;
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone, () => { fallbackCopy(text); onDone(); });
    } else {
      fallbackCopy(text);
      onDone();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
  }

  function openShareModal(pet, triggerEl) {
    const modal = ensureShareModal();
    const baseDir = window.location.href.split('?')[0].replace(/[^/]*$/, '');
    const shareUrl = `${baseDir}pet-detail.html?id=${encodeURIComponent(pet.id)}`;
    const kindLabel = t(`kind.${pet.kind}`);
    const shareText = window.YUVADAS_I18N && window.YUVADAS_I18N.getLang() === 'en'
      ? `Meet ${pet.name} (${kindLabel}, ${pet.location}) waiting for adoption on YUVADAŞ!`
      : `YUVADAŞ'ta yuva bekleyen ${pet.name} (${kindLabel}, ${pet.location}) ile tanışın!`;

    modal.querySelector('#share-modal-title').textContent = t('share.title', { name: pet.name });
    modal.querySelector('[data-close-share]').setAttribute('aria-label', t('share.closeAria'));
    modal.querySelector('#share-embed-btn-label').textContent = t('share.embed');
    modal.querySelector('#share-embed-label').textContent = t('share.embedLabel');
    modal.querySelector('#share-copy-embed').textContent = t('share.copyEmbed');
    modal.querySelector('#share-direct-label').textContent = t('share.directLink');
    modal.querySelector('#share-copy-btn').textContent = t('share.copy');
    modal.querySelector('#share-url-input').value = shareUrl;
    modal.querySelector('#share-wa-link').href = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    modal.querySelector('#share-x-link').href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    modal.querySelector('#share-fb-link').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    modal.querySelector('#share-pin-link').href = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&description=${encodeURIComponent(shareText)}`;
    modal.querySelector('#share-embed-code').value = `<iframe src="${shareUrl}" title="YUVADAŞ — ${pet.name}" width="420" height="560" style="border:1px solid #E6DFD5;border-radius:12px;"></iframe>`;

    modal.querySelector('#share-embed-panel').hidden = true;
    modal.querySelector('#share-embed-toggle').setAttribute('aria-expanded', 'false');
    openDialog(modal, triggerEl);
  }

  function ensurePageLoader() {
    let loader = document.getElementById('page-loader');
    if (loader) return loader;
    loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.className = 'page-loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML = `
      <div class="page-loader__spinner">
        <div class="page-loader__ring"></div>
        <svg width="26" height="26" viewBox="0 0 36 36" fill="none">
          <path d="M8 17.5 18 9l10 8.5v9.5a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-9.5Z" fill="#B84724"/>
          <circle cx="15" cy="19" r="1.5" fill="#FFFFFF"/>
          <circle cx="21" cy="19" r="1.5" fill="#FFFFFF"/>
          <circle cx="18" cy="16.2" r="1.5" fill="#FFFFFF"/>
          <ellipse cx="18" cy="23.2" rx="3.2" ry="2.4" fill="#FFFFFF"/>
        </svg>
      </div>
      <p class="page-loader__text">YUVADAŞ</p>
    `;
    document.body.appendChild(loader);
    return loader;
  }

  function hidePageLoader() {
    const loader = document.getElementById('page-loader');
    if (loader) {
      loader.classList.remove('is-active');
      loader.setAttribute('aria-hidden', 'true');
    }
  }

  function bindPageTransitions() {
    ensurePageLoader();
    hidePageLoader();
    window.addEventListener('pageshow', hidePageLoader);

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http://') || href.startsWith('https://')) return;
      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      event.preventDefault();
      const loader = ensurePageLoader();
      loader.setAttribute('aria-hidden', 'false');
      loader.classList.add('is-active');
      window.setTimeout(() => { window.location.href = href; }, 140);
    });
  }

  function formatAdoptionSummary(pet) {
    const isMunicipal = pet.adoptionType === 'municipal';
    return {
      isMunicipal,
      badge: t(isMunicipal ? 'card.municipal' : 'card.volunteer'),
      care: window.YUVADAS_I18N ? window.YUVADAS_I18N.pick(pet.careNotes) : ''
    };
  }

  // Early theme application before DOMContentLoaded to avoid flash
  if (window.YUVADAS_STORE) {
    document.documentElement.setAttribute('data-theme', window.YUVADAS_STORE.getTheme());
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(window.YUVADAS_STORE ? window.YUVADAS_STORE.getTheme() : 'light');
    document.addEventListener('click', (event) => {
      if (event.target.closest('[data-theme-toggle]')) toggleTheme();
    });
    document.addEventListener('yuvadas:langchange', () => {
      applyTheme(window.YUVADAS_STORE ? window.YUVADAS_STORE.getTheme() : 'light');
    });
    updateFavouriteBadges();
    bindPageTransitions();
  });

  window.YUVADAS_UI = {
    applyTheme,
    toggleTheme,
    showToast,
    updateFavouriteBadges,
    openDialog,
    closeDialog,
    openShareModal,
    formatAdoptionSummary
  };
})();
