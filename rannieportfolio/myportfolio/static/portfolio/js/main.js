/* ══════════════════════════════════════════════
   PORTFOLIO JS — main.js
══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV SCROLL EFFECT ─────────────────────────── */
  const nav = document.getElementById('nav');
  const handleScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── MOBILE BURGER MENU ────────────────────────── */
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && navLinks.classList.contains('open')) {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── SCROLL REVEAL ─────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      // Stagger siblings within the same parent
      const siblings = Array.from(entry.target.parentElement.children);
      const idx = siblings.indexOf(entry.target);
      const delay = idx * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ── SKILL BAR ANIMATION ───────────────────────── */
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const fill = entry.target.querySelector('.skill-item__fill');
      if (fill) {
        // Slight delay so bar animates after card reveal
        setTimeout(() => {
          fill.style.width = fill.dataset.target + '%';
        }, 400);
      }
      barObserver.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skill-item').forEach(item => barObserver.observe(item));

  /* ── ACTIVE NAV HIGHLIGHT ──────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__link[href^="#"]');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, {
    threshold: 0,
    rootMargin: '-40% 0px -55% 0px',
  });

  sections.forEach(s => activeObserver.observe(s));

  /* ── PROJECT CARD — touch-friendly ────────────── */
  if ('ontouchstart' in window) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const isActive = card.classList.contains('touch-active');
        document.querySelectorAll('.project-card.touch-active')
          .forEach(c => c.classList.remove('touch-active'));
        if (!isActive) card.classList.add('touch-active');
      });
    });
  }

  /* ── AUTO-DISMISS FLASH MESSAGES ───────────────── */
  document.querySelectorAll('.flash').forEach(flash => {
    setTimeout(() => {
      flash.style.transition = 'opacity .5s ease, transform .5s ease';
      flash.style.opacity    = '0';
      flash.style.transform  = 'translateX(24px)';
      setTimeout(() => flash.remove(), 500);
    }, 4000);
  });

});