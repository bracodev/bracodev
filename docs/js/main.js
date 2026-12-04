/**
 * BRACODEV Landing Page V2
 * GSAP Animations + Lenis Smooth Scroll
 */

(function() {
  'use strict';

  // Debug: Check if GSAP and Lenis are loaded
  console.log('GSAP loaded:', typeof gsap !== 'undefined');
  console.log('ScrollTrigger loaded:', typeof ScrollTrigger !== 'undefined');
  console.log('Lenis loaded:', typeof Lenis !== 'undefined');

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Wait for DOM
  if (typeof Lenis === 'undefined') {
    console.error('Lenis not loaded!');
    return;
  }

  // Initialize Lenis
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Integrate Lenis with ScrollTrigger
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    console.log('GSAP + ScrollTrigger initialized');
  } else {
    console.error('GSAP or ScrollTrigger not loaded!');
    return;
  }

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  if (prefersReducedMotion) {
    console.log('Reduced motion enabled, skipping animations');
    return;
  }

  console.log('Setting up animations...');

  // Hero animations
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero-bg', { opacity: 0, duration: 1.2 })
    .from('.badge', { opacity: 0, y: 20, duration: 0.6 }, '-=0.8')
    .from('.hero-title', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4')
    .from('.hero-roles', { opacity: 0, y: 20, duration: 0.6 }, '-=0.5')
    .from('.hero-description', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
    .from('.hero-buttons', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4');

  console.log('Hero animation configured');

  // About section animations
  gsap.from('.about-content', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 70%',
    },
    opacity: 0,
    x: -40,
    duration: 0.8,
  });

  gsap.from('.metrics-grid .metric-card', {
    scrollTrigger: {
      trigger: '.metrics-grid',
      start: 'top 75%',
    },
    opacity: 0,
    y: 30,
    stagger: 0.15,
    duration: 0.6,
    ease: 'power3.out',
  });

  // Skills animations
  gsap.from('.skill-card', {
    scrollTrigger: {
      trigger: '#skills',
      start: 'top 70%',
    },
    opacity: 0,
    scale: 0.9,
    stagger: 0.1,
    duration: 0.6,
    ease: 'back.out(1.7)',
  });

  // Projects animations
  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '.projects-grid',
      start: 'top 75%',
    },
    opacity: 0,
    y: 40,
    stagger: 0.12,
    duration: 0.7,
    ease: 'power3.out',
  });

  // AI Section - Mirror effect
  gsap.from('.ai-card-left', {
    scrollTrigger: {
      trigger: '.ai-section',
      start: 'top 70%',
    },
    opacity: 0,
    x: -40,
    duration: 0.8,
    ease: 'power3.out',
  });

  gsap.from('.ai-card-right', {
    scrollTrigger: {
      trigger: '.ai-section',
      start: 'top 70%',
    },
    opacity: 0,
    x: 40,
    duration: 0.8,
    ease: 'power3.out',
  });

  // Contact section animation
  gsap.from('.contact-content, .contact-testimonial, .contact-social', {
    scrollTrigger: {
      trigger: '.contact',
      start: 'top 70%',
    },
    opacity: 0,
    scale: 0.95,
    stagger: 0.15,
    duration: 0.6,
    ease: 'power2.out',
  });

  // Metrics counter animation
  const metricNumbers = document.querySelectorAll('.metric-number');
  metricNumbers.forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
      },
      innerHTML: target,
      duration: 1.5,
      snap: { innerHTML: 1 },
      ease: 'power2.out',
      onUpdate: function() {
        el.innerHTML = Math.round(this.targets()[0].innerHTML);
      },
    });
  });

  // Log ScrollTrigger info
  console.log('ScrollTrigger configured', ScrollTrigger.defaults());
  console.log('All animations set up!');

  })();