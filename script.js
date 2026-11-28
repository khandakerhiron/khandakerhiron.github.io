(function () {
  // 1. Dynamic Copyright Year (automatically updates every year)
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Single-Section Tab Navigation (Home shows only About; other tabs show on click)
  const validTabs = ['about', 'publications', 'experience', 'contact'];
  const panels = document.querySelectorAll('[data-tab-panel]');
  const navButtons = document.querySelectorAll('.nav-btn[data-tab-target]');
  const tabTriggers = document.querySelectorAll('[data-tab-target]');

  function activateTab(tabName, updateHash) {
    const target = validTabs.includes(tabName) ? tabName : 'about';

    panels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-tab-panel') === target;
      panel.hidden = !isMatch;
      panel.classList.toggle('is-active', isMatch);
    });

    navButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab-target') === target;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (updateHash) {
      if (target === 'about') {
        history.pushState(null, '', window.location.pathname);
      } else {
        history.pushState(null, '', '#' + target);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  tabTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const target = trigger.getAttribute('data-tab-target');
      if (target && validTabs.includes(target)) {
        event.preventDefault();
        activateTab(target, true);
      }
    });
  });

  function syncFromHash() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    activateTab(validTabs.includes(hash) ? hash : 'about', false);
  }

  window.addEventListener('popstate', syncFromHash);
  syncFromHash();

  // 3. Fieldwork & Presentations Horizontal Strip Arrows
  const galleryStrip = document.getElementById('galleryStrip');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');

  if (galleryStrip && prevBtn && nextBtn) {
    const scrollStep = () => {
      const firstCard = galleryStrip.querySelector('.photo-outline-item');
      return firstCard ? firstCard.offsetWidth + 14 : galleryStrip.clientWidth * 0.8;
    };
    prevBtn.addEventListener('click', () => {
      galleryStrip.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      galleryStrip.scrollBy({ left: scrollStep(), behavior: 'smooth' });
    });
  }

  // 4. Clean Photo Lightbox Preview
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const triggers = document.querySelectorAll('.lightbox-trigger');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  triggers.forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-full-src');
      const caption = item.getAttribute('data-caption') || '';
      if (!src || !lightbox) return;
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
