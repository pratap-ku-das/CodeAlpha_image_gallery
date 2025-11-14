// Nova Gallery — Interactions
// - Filters by category
// - Lightbox with next/prev, keyboard, and touch navigation

(function () {
  const gallery = document.getElementById('gallery');
  const cards = Array.from(gallery.querySelectorAll('.card'));
  const filterButtons = Array.from(document.querySelectorAll('.filters .chip'));

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const btnClose = lightbox.querySelector('.lightbox__close');
  const btnPrev = lightbox.querySelector('.lightbox__nav.prev');
  const btnNext = lightbox.querySelector('.lightbox__nav.next');

  let currentIndex = -1;
  let visibleCards = cards.slice();

  // Helpers
  const getCardData = (idx) => {
    const el = visibleCards[idx];
    const img = el.querySelector('img');
    const caption = el.querySelector('figcaption')?.textContent || '';
    return { src: img.src, alt: img.alt, caption };
  };

  const openLightbox = (idx) => {
    if (idx < 0 || idx >= visibleCards.length) return;
    currentIndex = idx;
    const { src, alt, caption } = getCardData(idx);
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentIndex = -1;
    // Avoid flashing stale image when reopening
    setTimeout(() => { lightboxImg.src = ''; }, 200);
  };

  const showNext = () => {
    if (!visibleCards.length) return;
    currentIndex = (currentIndex + 1) % visibleCards.length;
    const { src, alt, caption } = getCardData(currentIndex);
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
  };

  const showPrev = () => {
    if (!visibleCards.length) return;
    currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
    const { src, alt, caption } = getCardData(currentIndex);
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
  };

  // Filtering
  const applyFilter = (filter) => {
    filterButtons.forEach(b => b.classList.toggle('is-active', b.dataset.filter === filter || (filter === 'all' && b.dataset.filter === 'all')));
    visibleCards = [];
    cards.forEach((card) => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCards.push(card);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      applyFilter(filter);
    });
  });

  // Initial
  applyFilter('all');

  // Open lightbox on click/enter
  gallery.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card || card.classList.contains('is-hidden')) return;
    const idx = visibleCards.indexOf(card);
    if (idx !== -1) openLightbox(idx);
  });
  gallery.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.card');
      if (!card || card.classList.contains('is-hidden')) return;
      const idx = visibleCards.indexOf(card);
      if (idx !== -1) {
        e.preventDefault();
        openLightbox(idx);
      }
    }
  });

  // Lightbox controls
  btnClose.addEventListener('click', closeLightbox);
  btnNext.addEventListener('click', showNext);
  btnPrev.addEventListener('click', showPrev);

  lightbox.addEventListener('click', (e) => {
    // close when clicking backdrop
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') showNext();
    else if (e.key === 'ArrowLeft') showPrev();
  });

  // Touch swipe
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      dx < 0 ? showNext() : showPrev();
    }
  }, { passive: true });
})();


