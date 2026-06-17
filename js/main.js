/* ============================================================
   GRAND VIA LUXE — Main JavaScript
   SPA Navigation, Animations, Particles, Scroll Effects
   ============================================================ */

'use strict';

// ── App State ──────────────────────────────────────────────
const GVL = {
  currentPage: 'home',
  pages: ['home', 'services', 'fleet', 'pricing', 'booking', 'contact'],
  liveChatUrl: '#', // Replace with actual live chat URL
  animationObserver: null,
};

// ── DOM Ready ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initParticles();
  initNavbar();
  initSPA();
  initAnimationObserver();
  initNumberCounters();
  initHamburger();
  initLiveChat();
  initForms();
  initBackToTop();
  updateYear();
});

// ── Page Loader ────────────────────────────────────────────
function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.add('loaded');
    triggerPageAnimations();
  }, 2000);
}

// ── Particle System ────────────────────────────────────────
function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const left = Math.random() * 100;
    const duration = 6 + Math.random() * 12;
    const delay = Math.random() * 10;
    const drift = (Math.random() - 0.5) * 100;
    p.style.cssText = `
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      --drift: ${drift}px;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
      opacity: ${0.3 + Math.random() * 0.5};
    `;
    container.appendChild(p);
  }
}

// ── Navbar ─────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 80) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
    lastScroll = current;
  }, { passive: true });

  // Set initial state
  if (window.scrollY <= 80) navbar.classList.add('transparent');
}

// ── SPA Navigation ─────────────────────────────────────────
function initSPA() {
  // Nav links
  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const page = el.dataset.page;
      navigateTo(page);
    });
  });

  // Handle browser back/forward
  window.addEventListener('popstate', (e) => {
    const page = e.state?.page || 'home';
    showPage(page, false);
  });

  // Initial page from URL hash
  const hash = window.location.hash.replace('#', '') || 'home';
  if (GVL.pages.includes(hash)) {
    showPage(hash, false);
  } else {
    showPage('home', false);
  }

  updateNavActive();
}

function navigateTo(page) {
  if (page === GVL.currentPage) return;
  
  // Instant page switch — no loading delay for subsequent pages
  showPage(page, true);
  window.history.pushState({ page }, '', `#${page}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showPage(page, pushState) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  
  // Show target page
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
    GVL.currentPage = page;
    updateNavActive();
    
    // Re-trigger animations for new page
    setTimeout(() => {
      triggerPageAnimations();
      initNumberCounters();
    }, 50);
  }
}

function updateNavActive() {
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.dataset.page === GVL.currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ── Scroll Animation Observer ──────────────────────────────
function initAnimationObserver() {
  const options = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  };

  GVL.animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, options);
}

function triggerPageAnimations() {
  const animatables = document.querySelectorAll('.page.active .fade-up, .page.active .fade-left, .page.active .fade-right');
  animatables.forEach(el => {
    el.classList.remove('in-view');
    if (GVL.animationObserver) {
      GVL.animationObserver.unobserve(el);
      GVL.animationObserver.observe(el);
    }
  });
}

// ── Number Counters ────────────────────────────────────────
function initNumberCounters() {
  const counters = document.querySelectorAll('.page.active .stat-number[data-target]');
  counters.forEach(counter => {
    if (counter.dataset.counted) return;
    counter.dataset.counted = 'true';
    
    const target = parseInt(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    let current = 0;
    const increment = target / 80;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 20);
  });
}

// ── Hamburger Menu ─────────────────────────────────────────
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-overlay');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    overlay.classList.toggle('show', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  overlay?.addEventListener('click', closeMenu);

  mobileMenu.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  function closeMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
}

// ── Live Chat ──────────────────────────────────────────────
function initLiveChat() {
  const btn = document.getElementById('live-chat-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (GVL.liveChatUrl && GVL.liveChatUrl !== '#') {
      window.open(GVL.liveChatUrl, '_blank', 'width=400,height=600,toolbar=no,menubar=no');
    } else {
      // Navigate to contact page if no chat URL set
      navigateTo('contact');
    }
  });
}

// ── Forms ──────────────────────────────────────────────────
function initForms() {
  // Booking form
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', handleBookingSubmit);
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const original = btn.innerHTML;
  btn.innerHTML = '<span>✓ Request Sent — We\'ll Contact You Shortly</span>';
  btn.style.background = 'var(--gold)';
  btn.style.color = 'var(--green)';
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 5000);
}

function handleContactSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const original = btn.innerHTML;
  btn.innerHTML = '<span>✓ Message Sent — Thank You!</span>';
  btn.style.background = 'var(--gold)';
  btn.style.color = 'var(--green)';
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 4000);
}

// ── Back to Top ────────────────────────────────────────────
function initBackToTop() {
  window.addEventListener('scroll', () => {
    const btn = document.getElementById('back-top');
    if (!btn) return;
    btn.style.opacity = window.scrollY > 400 ? '1' : '0';
    btn.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
  }, { passive: true });
}

// ── Utilities ──────────────────────────────────────────────
function updateYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

// ── Public Navigation Function ─────────────────────────────
window.navigateTo = navigateTo;
window.GVL = GVL;
