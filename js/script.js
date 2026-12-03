/* ═══════════════════════════════════════════
   THE BREW HOUSE — script.js
   ═══════════════════════════════════════════ */

/* ── Nav scroll ──────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile nav ──────────────────────────── */
const burger  = document.querySelector('.nav__burger');
const drawer  = document.getElementById('navDrawer');
const overlay = document.getElementById('navOverlay');
const closeBtn = document.querySelector('.nav__drawer-close');

function openNav() {
  drawer.classList.add('open');
  overlay.classList.add('show');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeNav() {
  drawer.classList.remove('open');
  overlay.classList.remove('show');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
burger.addEventListener('click', openNav);
closeBtn.addEventListener('click', closeNav);
overlay.addEventListener('click', closeNav);
drawer.querySelectorAll('.nav__drawer-link').forEach(l => l.addEventListener('click', closeNav));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

/* ── Smooth scroll ───────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 16,
      behavior: 'smooth'
    });
  });
});

/* ── Hero slider ─────────────────────────── */
const track = document.getElementById('sliderTrack');
const slides = track ? track.querySelectorAll('.slide') : [];
let current = 0;
let autoTimer;

function goTo(n) {
  current = (n + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
}

if (slides.length) {
  document.querySelector('.slider__btn--next').addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  document.querySelector('.slider__btn--prev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }
  resetAuto();
}

/* ── FAQ accordion ───────────────────────── */
document.querySelectorAll('.accordion__btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.accordion__item');
    const isOpen = item.classList.contains('open');
    // close all
    document.querySelectorAll('.accordion__item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ── Fade-in on scroll ───────────────────── */
const fadeEls = document.querySelectorAll('.menu-card, .badge, .pkg-card, .gallery__item, .visit__content, .visit__map');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
fadeEls.forEach(el => { el.classList.add('fade-up'); io.observe(el); });

/* ── Active nav link ─────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');
const activeObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const a = document.querySelector(`.nav__links a[href="#${e.target.id}"]`);
      if (a) a.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => activeObs.observe(s));
