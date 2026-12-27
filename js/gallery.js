/**
 * SWAMI VIVEKANAND CONVENT SCHOOL
 * gallery.js — Lightbox Gallery with Filter
 * Features: open/close, prev/next, keyboard, touch swipe, filter by category
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════
     GALLERY FILTER
  ══════════════════════════════════════════ */
  const filterBtns  = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show/hide items
      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        item.style.display = show ? '' : 'none';
        // Animate in
        if (show) {
          item.style.animation = 'scaleIn 0.35s ease both';
          setTimeout(() => { item.style.animation = ''; }, 400);
        }
      });
    });
  });

  /* ══════════════════════════════════════════
     LIGHTBOX
  ══════════════════════════════════════════ */
  const lightbox     = document.getElementById('lightbox');
  if (!lightbox) return;

  const lbImg        = document.getElementById('lbImg');
  const lbCaption    = document.getElementById('lbCaption');
  const lbClose      = document.getElementById('lbClose');
  const lbPrev       = document.getElementById('lbPrev');
  const lbNext       = document.getElementById('lbNext');
  const lbCounter    = document.getElementById('lbCounter');

  let images   = [];   // { src, alt }
  let currentIdx = 0;
  let touchX = 0;

  /* Collect all gallery images */
  function buildImageList() {
    images = [];
    document.querySelectorAll('[data-lightbox]').forEach((el, i) => {
      images.push({ src: el.getAttribute('data-lightbox'), alt: el.getAttribute('data-caption') || '' });
      el.addEventListener('click', () => openLightbox(i));
      el.style.cursor = 'pointer';
    });
  }
  buildImageList();

  function openLightbox(idx) {
    currentIdx = idx;
    showImage(currentIdx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { if (lbImg) lbImg.src = ''; }, 300);
  }

  function showImage(idx) {
    if (!images.length) return;
    currentIdx = (idx + images.length) % images.length;
    const { src, alt } = images[currentIdx];
    if (lbImg) {
      lbImg.style.opacity = '0';
      lbImg.src = src;
      lbImg.alt = alt;
      lbImg.onload = () => { lbImg.style.opacity = '1'; };
    }
    if (lbCaption) lbCaption.textContent = alt;
    if (lbCounter) lbCounter.textContent = `${currentIdx + 1} / ${images.length}`;
  }

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click',  () => showImage(currentIdx - 1));
  lbNext?.addEventListener('click',  () => showImage(currentIdx + 1));

  // Click outside image closes
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowRight')  showImage(currentIdx + 1);
    if (e.key === 'ArrowLeft')   showImage(currentIdx - 1);
  });

  // Touch swipe
  lightbox?.addEventListener('touchstart', e => {
    touchX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox?.addEventListener('touchend', e => {
    const dx = touchX - e.changedTouches[0].screenX;
    if (Math.abs(dx) > 40) dx > 0 ? showImage(currentIdx + 1) : showImage(currentIdx - 1);
  }, { passive: true });

  // Transition on img
  if (lbImg) lbImg.style.transition = 'opacity 0.25s ease';

});
