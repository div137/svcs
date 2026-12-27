/**
 * SWAMI VIVEKANAND CONVENT SCHOOL
 * slider.js — Hero Image Slider
 * Features: auto-play, fade transition, touch/swipe, keyboard, pause on hover
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const sliderEl = document.getElementById('heroSlider');
  if (!sliderEl) return;

  const slides    = sliderEl.querySelectorAll('.hero-slide');
  const dotsWrap  = document.getElementById('heroDots');
  const prevBtn   = document.getElementById('heroPrev');
  const nextBtn   = document.getElementById('heroNext');

  if (!slides.length) return;

  let current   = 0;
  let autoTimer = null;
  let touchStartX = 0;
  let touchStartY = 0;
  const INTERVAL  = 4800;

  /* ── Build dots ── */
  if (dotsWrap) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className  = `hero-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  function getDots() {
    return dotsWrap ? dotsWrap.querySelectorAll('.hero-dot') : [];
  }

  /* ── Go to slide ── */
  function goTo(index) {
    slides[current].classList.remove('active');
    getDots()[current]?.classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    getDots()[current]?.classList.add('active');
  }

  /* ── Next / Prev ── */
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  /* ── Auto play ── */
  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, INTERVAL);
  }
  function stopAuto() { clearInterval(autoTimer); }

  startAuto();

  /* ── Button controls ── */
  nextBtn?.addEventListener('click', () => { next(); startAuto(); });
  prevBtn?.addEventListener('click', () => { prev(); startAuto(); });

  /* ── Pause on hover ── */
  sliderEl.addEventListener('mouseenter', stopAuto);
  sliderEl.addEventListener('mouseleave', startAuto);

  /* ── Keyboard ── */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { next(); startAuto(); }
    if (e.key === 'ArrowLeft')  { prev(); startAuto(); }
  });

  /* ── Touch / Swipe ── */
  sliderEl.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
    stopAuto();
  }, { passive: true });

  sliderEl.addEventListener('touchend', e => {
    const dx = touchStartX - e.changedTouches[0].screenX;
    const dy = touchStartY - e.changedTouches[0].screenY;
    // Only horizontal swipe
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      dx > 0 ? next() : prev();
    }
    startAuto();
  }, { passive: true });

});
