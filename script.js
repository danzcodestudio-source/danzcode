/* ═══════════════════════════════════════════════════
   DanzCode Dev | Portfolio JS
   Author: Fardhan Maulana Zillzan
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── 1. LOADER ──────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      initHeroGSAP();
    }
  }, 1800);
});

/* ── 2. GSAP HERO ANIMATION ─────────────────────── */
function initHeroGSAP() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('#heroEyebrow',  { y: 30, opacity: 0, duration: 0.7 })
    .from('#heroName',     { y: 60, opacity: 0, duration: 0.9, stagger: 0.05 }, '-=0.3')
    .from('#heroBrand',    { y: 20, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('#heroTagline',  { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('#heroActions',  { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('#heroBadges .badge', { y: 15, opacity: 0, duration: 0.4, stagger: 0.12 }, '-=0.2')
    .from('#heroVisual',   { scale: 0.85, opacity: 0, duration: 0.9, ease: 'back.out(1.4)' }, '-=1.2');

  /* Parallax on scroll */
  gsap.to('.orb-1', {
    yPercent: -25,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.orb-2', {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
}

/* ── 3. NAVBAR: scroll + active ─────────────────── */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function onScroll() {
  /* Sticky style */
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  /* Active link */
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── 4. BURGER MENU ─────────────────────────────── */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mmLinks    = document.querySelectorAll('.mm-link');

burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  burger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

mmLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── 5. DARK MODE TOGGLE ─────────────────────────── */
const html       = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');

const THEME_KEY = 'danzcode-theme';
const saved = localStorage.getItem(THEME_KEY) || 'dark';
applyTheme(saved);

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* ── 6. AOS INIT ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60,
      easing: 'ease-out-cubic'
    });
  }
});

/* ── 7. COUNTER ANIMATION ───────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

/* Radial progress */
function animateRadial(pct) {
  const circle = document.getElementById('radialFill');
  const textEl  = document.getElementById('radialText');
  if (!circle || !textEl) return;

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const duration = 1600;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(eased * pct);
    const offset = circumference - (circumference * (eased * pct / 100));
    circle.style.strokeDashoffset = offset;
    textEl.textContent = val + '%';
    if (progress < 1) requestAnimationFrame(step);
    else textEl.textContent = pct + '%';
  }
  requestAnimationFrame(step);
}

/* IntersectionObserver for stats section */
let statsAnimated = false;
const statsSection = document.getElementById('stats');

if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.counter').forEach(animateCounter);
        animateRadial(55);
      }
    });
  }, { threshold: 0.3 });
  statsObserver.observe(statsSection);
}

/* Skill bar animation */
const skillBars = document.querySelectorAll('.sk-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.dataset.pct + '%';
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.5 });
skillBars.forEach(bar => skillObserver.observe(bar));

/* ── 8. REAL-TIME WORK CLOCK ─────────────────────── */
function startWorkClock() {
  const el = document.getElementById('workClock');
  if (!el) return;

  /* Simulates work starts at 09:00 local time */
  function tick() {
    const now  = new Date();
    const workStart = new Date(now);
    workStart.setHours(9, 0, 0, 0);
    let diff = Math.max(0, Math.floor((now - workStart) / 1000));

    /* Cap at 10-hour workday for display */
    diff = Math.min(diff, 10 * 3600);

    const h = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s = String(diff % 60).padStart(2, '0');
    el.textContent = `${h}:${m}:${s}`;
  }
  tick();
  setInterval(tick, 1000);
}
startWorkClock();

/* ── 9. SMOOTH SCROLL for anchor links ──────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── 10. FLOATING CARDS MOUSE PARALLAX ───────────── */
const heroSection = document.getElementById('hero');
if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top)  / rect.height - 0.5;

    document.querySelectorAll('.floating-card').forEach((card, i) => {
      const factor = (i + 1) * 10;
      card.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
    });

    document.querySelectorAll('.ring').forEach((ring, i) => {
      const factor = (i + 1) * 4;
      ring.style.marginLeft = cx * factor + 'px';
      ring.style.marginTop  = cy * factor + 'px';
    });
  });

  heroSection.addEventListener('mouseleave', () => {
    document.querySelectorAll('.floating-card, .ring').forEach(el => {
      el.style.transform = '';
      el.style.marginLeft = '';
      el.style.marginTop = '';
    });
  });
}

/* ── 11. NAVBAR HIDE ON MOBILE SCROLL DOWN ────────── */
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > lastScrollY && current > 200) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScrollY = current;
}, { passive: true });

/* Add transition to navbar for hide/show */
navbar.style.transition = 'transform 0.3s ease, background 0.35s ease, box-shadow 0.35s ease';

/* ── 12. CURSOR GLOW EFFECT ─────────────────────── */
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed;
  pointer-events: none;
  z-index: 9998;
  width: 300px; height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: opacity 0.3s;
  mix-blend-mode: screen;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});
document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursorGlow.style.opacity = '1'; });

/* ── 13. SERVICE CARD TOUCH SUPPORT ──────────────── */
const serviceCard = document.querySelector('.service-card');
if (serviceCard) {
  let touched = false;
  serviceCard.addEventListener('touchstart', (e) => {
    if (!touched) {
      e.preventDefault();
      touched = true;
      serviceCard.classList.add('hovered');
    }
  });
  document.addEventListener('touchstart', (e) => {
    if (touched && !serviceCard.contains(e.target)) {
      touched = false;
      serviceCard.classList.remove('hovered');
    }
  });
}

/* Touch hover class for service card */
const style = document.createElement('style');
style.textContent = `.service-card.hovered .service-hover { opacity:1; transform:scale(1); }`;
document.head.appendChild(style);

/* ── 14. PROFILE IMAGE FALLBACK ─────────────────── */
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.addEventListener('error', () => {
    /* Generate an SVG avatar placeholder */
    profileImg.src = generateAvatarSVG('FMZ');
  });
}

function generateAvatarSVG(initials) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
    <rect width="220" height="220" fill="#0ea5e9" rx="110"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      font-family="Syne,sans-serif" font-weight="800" font-size="72" fill="white">${initials}</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}

/* ── 15. PERFORMANCE: Defer non-critical init ──── */
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    /* Lazy observe remaining elements */
    document.querySelectorAll('.skill-card').forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.04}s`;
    });
  });
}

console.log(
  '%cDanzCode Dev 🚀',
  'font-family:sans-serif;font-size:20px;font-weight:bold;color:#38bdf8;'
);
console.log(
  '%cBuilt by Fardhan Maulana Zillzan | danzcodestudio@gmail.com',
  'font-family:sans-serif;color:#7dd3fc;'
);
