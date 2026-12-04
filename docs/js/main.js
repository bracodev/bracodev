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

  // ============================================
  // SCROLL-DRIVEN PROGRESS BAR (Navbar)
  // ============================================
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.style.cssText = 'position: fixed; top: 0; left: 0; height: 3px; background: var(--accent, #22d3ee); width: 0%; z-index: 9999;';
  document.body.appendChild(progressBar);

  gsap.to(progressBar, {
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3
    },
    width: '100%',
    ease: 'none'
  });

  // ============================================
  // SCALE ON SCROLL (Cards)
  // ============================================
  gsap.utils.toArray('.project-card, .build-card, .ai-card').forEach(card => {
    gsap.to(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        end: 'center center',
        scrub: 1
      },
      scale: 1.02,
      y: -5,
      ease: 'power1.out'
    });
  });

  // ============================================
  // HOVER GLOW EFFECT
  // ============================================
  const glowCards = document.querySelectorAll('.project-card, .build-card, .ai-card');
  glowCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        boxShadow: '0 0 40px rgba(34, 211, 238, 0.3)',
        borderColor: 'var(--accent, #22d3ee)',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        boxShadow: 'none',
        borderColor: 'var(--border, #27272a)',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });

  // ============================================
  // MAGNETIC BUTTONS EFFECT
  // ============================================
  const magneticButtons = document.querySelectorAll('.btn, .filter-tag');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });

  console.log('Advanced scroll-driven animations configured!');

  // ============================================
  // SURPRISING EFFECTS - ENHANCED
  // ============================================

  // 1. FLOATING PARTICLES BACKGROUND
  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'particles';
  particlesContainer.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: -1; overflow: hidden;';
  document.body.appendChild(particlesContainer);

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: rgba(34, 211, 238, ${Math.random() * 0.5 + 0.2});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
    `;
    particlesContainer.appendChild(particle);
    
    // Animate each particle
    gsap.to(particle, {
      y: -200 - Math.random() * 200,
      x: Math.random() * 100 - 50,
      opacity: 0,
      duration: 10 + Math.random() * 10,
      repeat: -1,
      ease: 'none',
      delay: Math.random() * 5
    });
  }

  // 3. 3D TILT EFFECT ON CARDS
  const tiltCards = document.querySelectorAll('.project-card, .build-card, .ai-card');
  tiltCards.forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.style.perspective = '1000px';
    
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      gsap.to(card, {
        rotationX: rotateX,
        rotationY: rotateY,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });

  // 4. GRADIENT BACKGROUND THAT MOVES
  gsap.to('body::before', {
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1
    },
    backgroundPosition: '100% 100%',
    ease: 'none'
  });

  // 5. CLIP-PATH REVEAL FOR IMAGES
  gsap.utils.toArray('.hero-bg, .avatar, .logo').forEach(img => {
    gsap.fromTo(img, 
      { clipPath: ' polygon(0 0, 0 0, 0 100%, 0 100%)' },
      {
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        scrollTrigger: {
          trigger: img,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        ease: 'power4.out'
      }
    );
  });

  // 6. STAGGERED WORD REVEAL FOR SECTION TITLES
  document.querySelectorAll('.section-title, .section-header h2, .contact-title, .ai-title').forEach(title => {
    const text = title.textContent;
    title.innerHTML = text.split(' ').map(word => 
      `<span class="word" style="display: inline-block; overflow: hidden;">${word.split('').map(char => 
        char === ' ' ? '&nbsp;' : `<span class="char" style="display: inline-block; transform: translateY(100%);">${char}</span>`
      ).join('')}</span>`
    ).join(' ');
    
    gsap.to(title.querySelectorAll('.char'), {
      transform: 'translateY(0)',
      stagger: 0.02,
      scrollTrigger: {
        trigger: title,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      duration: 0.5,
      ease: 'back.out(1.7)'
    });
  });

  // 7. SMOOTH SECTION TRANSITIONS
  gsap.utils.toArray('section').forEach((section, i) => {
    gsap.fromTo(section,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        ease: 'power3.out',
        delay: i * 0.1
      }
    );
  });

  // 8. BUTTON RIPPLE EFFECT
  document.querySelectorAll('.btn, .filter-tag, .view-more-btn').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        background: rgba(34, 211, 238, 0.4);
        border-radius: 50%;
        width: 100px;
        height: 100px;
        transform: translate(-50%, -50%) scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
      `;
      
      const rect = btn.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: translate(-50%, -50%) scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // 9. SKELETON LOADING EFFECT FOR CARDS
  gsap.utils.toArray('.project-card, .build-card').forEach(card => {
    gsap.fromTo(card,
      { backgroundColor: 'rgba(34, 211, 238, 0.1)' },
      {
        backgroundColor: 'transparent',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        ease: 'power2.out'
      }
    );
  });

  console.log('Surprising effects configured! 🎉');

})();