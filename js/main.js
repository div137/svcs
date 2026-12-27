/**
 * SWAMI VIVEKANAND CONVENT SCHOOL
 * main.js — Navbar, Mobile Nav, Back-to-Top, Scroll Reveal,
 *            Stats Counter, Mobile Bottom Nav, Active Links
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════════
     1. NAVBAR SCROLL EFFECT
  ══════════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const y = window.scrollY;
    if (navbar)    navbar.classList.toggle('scrolled', y > 60);
    if (backToTop) backToTop.classList.toggle('show', y > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ══════════════════════════════════════════════
     2. HAMBURGER / MOBILE NAV
  ══════════════════════════════════════════════ */
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  const backdrop   = document.querySelector('.mobile-nav-backdrop');
  const closeBtn   = document.getElementById('mobileNavClose');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.style.display = 'block';
    requestAnimationFrame(() => mobileNav.classList.add('open'));
    document.body.style.overflow = 'hidden';
    hamburger?.classList.add('open');
  }
  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    hamburger?.classList.remove('open');
    setTimeout(() => { mobileNav.style.display = ''; }, 400);
  }

  hamburger?.addEventListener('click', () => {
    mobileNav?.classList.contains('open') ? closeMobileNav() : openMobileNav();
  });
  backdrop?.addEventListener('click', closeMobileNav);
  closeBtn?.addEventListener('click', closeMobileNav);
  document.querySelectorAll('.mobile-nav-links a').forEach(a =>
    a.addEventListener('click', closeMobileNav)
  );
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileNav();
  });

  /* ══════════════════════════════════════════════
     3. BACK TO TOP
  ══════════════════════════════════════════════ */
  backToTop?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  /* ══════════════════════════════════════════════
     4. ACTIVE NAV LINK (by current page)
  ══════════════════════════════════════════════ */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav-links a, .mobile-bottom-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ══════════════════════════════════════════════
     5. SCROLL REVEAL (Intersection Observer)
  ══════════════════════════════════════════════ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObs.observe(el));
  }

  /* ══════════════════════════════════════════════
     6. STATS COUNTER ANIMATION
  ══════════════════════════════════════════════ */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const dur    = 1800;
        const step   = 16;
        const inc    = target / (dur / step);
        let   count  = 0;
        el.classList.add('counter-animated');
        const timer = setInterval(() => {
          count += inc;
          if (count >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(count) + suffix;
          }
        }, step);
        countObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => countObs.observe(el));
  }

  /* ══════════════════════════════════════════════
     7. FAQ ACCORDION
  ══════════════════════════════════════════════ */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item    = btn.closest('.faq-item');
      const isOpen  = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
  // Open first by default
  const firstFaq = document.querySelector('.faq-item');
  if (firstFaq) firstFaq.classList.add('open');

  /* ══════════════════════════════════════════════
     8. TOAST NOTIFICATION HELPER
  ══════════════════════════════════════════════ */
  window.showToast = (msg, type = '') => {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.className   = `toast ${type}`;
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => toast.classList.remove('show'), 3200);
  };

  /* ══════════════════════════════════════════════
     9. SMOOTH SCROLL FOR ANCHOR LINKS
  ══════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href').slice(1);
      const el  = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const offset = (navbar?.offsetHeight || 68) + 16;
      const top    = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ══════════════════════════════════════════════
     10. PAGE ENTER ANIMATION
  ══════════════════════════════════════════════ */
  document.body.classList.add('page-enter');

});
