/* ============================================
   EMAD ALSMADI PORTFOLIO - MAIN.JS
   ============================================ */

(function () {
  'use strict';

  // DOM Elements
  const navbar = document.getElementById('navbar');
  const navbarToggle = document.getElementById('navbar-toggle');
  const navbarMenu = document.getElementById('navbar-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTop = document.getElementById('back-to-top');
  const currentYear = document.getElementById('current-year');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right',
  );
  const themeToggle = document.getElementById('theme-toggle');
  const themeColorMeta = document.getElementById('theme-color-meta');
  const THEME_STORAGE_KEY = 'portfolio-theme';
  const prefersLightTheme = window.matchMedia('(prefers-color-scheme: light)');

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  // ============================================
  // TRANSLATION APPLICATION
  // ============================================

  function applyTranslations() {
    const t = window.i18n.t;

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      const translation = t(key);

      // Handle special cases for elements with nested content
      if (element.tagName === 'A' && element.querySelector('svg')) {
        // For buttons with icons, preserve the icon
        const icon = element.querySelector('svg');
        if (icon) {
          element.innerHTML = icon.outerHTML + ' ' + translation;
        } else {
          element.textContent = translation;
        }
      } else if (
        element.tagName === 'LI' &&
        element.querySelector('.experience-responsibilities')
      ) {
        // For list items with complex content
        element.textContent = translation;
      } else {
        element.textContent = translation;
      }
    });

    // Update project badges (special case - no data-i18n)
    const projectBadges = document.querySelectorAll('.project-badge');
    projectBadges.forEach((badge) => {
      badge.textContent = t('projects.featured');
    });

    // Update project links (special case - buttons without data-i18n)
    const liveDemoBtns = document.querySelectorAll(
      '.project-links .btn-primary',
    );
    const githubBtns = document.querySelectorAll('.project-links .btn-outline');

    liveDemoBtns.forEach((btn) => {
      if (btn.textContent === 'Live Demo' || btn.textContent === 'عرض مباشر') {
        btn.textContent = t('projects.liveDemo');
      }
    });

    githubBtns.forEach((btn) => {
      if (btn.textContent === 'GitHub') {
        btn.textContent = t('projects.github');
      }
    });

    // Update footer copyright (special case)
    const copyright = document.querySelector('.footer-bottom p');
    if (copyright) {
      copyright.innerHTML = `&copy; <span id="current-year">${new Date().getFullYear()}</span> <span data-i18n="footer.title">${t('footer.title')}</span>. <span data-i18n="footer.copyright">${t('footer.copyright')}</span>`;
    }
  }

  // ============================================
  // NAVIGATION
  // ============================================

  // Custom eased smooth scrolling
  let scrollAnimationId = null;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function smoothScrollTo(targetY, duration = 1000) {
    if (prefersReducedMotion) {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      return;
    }

    if (scrollAnimationId) {
      cancelAnimationFrame(scrollAnimationId);
    }

    const startY = window.pageYOffset;
    const distance = targetY - startY;

    if (Math.abs(distance) < 2) return;

    const startTime = performance.now();

    const cancel = () => {
      cancelAnimationFrame(scrollAnimationId);
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
    };

    window.addEventListener('wheel', cancel, { once: true, passive: true });
    window.addEventListener('touchstart', cancel, {
      once: true,
      passive: true,
    });

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        scrollAnimationId = requestAnimationFrame(step);
      } else {
        window.removeEventListener('wheel', cancel);
        window.removeEventListener('touchstart', cancel);
      }
    }

    scrollAnimationId = requestAnimationFrame(step);
  }

  // Smooth scrolling for navigation links
  function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          const offsetTop = targetElement.offsetTop - 80; // Account for navbar height
          window.scrollTo({ top: offsetTop, behavior: 'auto' });

          // Close mobile menu if open
          closeMobileMenu();
        }
      });
    });
  }

  // Mobile navigation toggle
  function initMobileNav() {
    navbarToggle.addEventListener('click', function () {
      const isActive = navbarMenu.classList.contains('active');

      if (isActive) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  function openMobileMenu() {
    navbarMenu.classList.add('active');
    navbarToggle.classList.add('active');
    navbarToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMobileMenu() {
    navbarMenu.classList.remove('active');
    navbarToggle.classList.remove('active');
    navbarToggle.setAttribute('aria-expanded', 'false');
  }

  // ============================================
  // SCROLL EFFECTS
  // ============================================

  // Navbar scroll effect
  function initNavbarScroll() {
    let lastScroll = 0;

    window.addEventListener(
      'scroll',
      function () {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
      },
      { passive: true },
    );
  }

  // Active navigation highlighting
  function initActiveNavHighlight() {
    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -80% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
              link.classList.add('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      observer.observe(section);
    });
  }

  // Back to top button
  function initBackToTop() {
    window.addEventListener(
      'scroll',
      function () {
        if (window.pageYOffset > 500) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      },
      { passive: true },
    );

    backToTop.addEventListener('click', function () {
      smoothScrollTo(0);
    });
  }

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================

  function initScrollReveal() {
    if (prefersReducedMotion) {
      // If reduced motion, show all elements immediately
      revealElements.forEach((el) => {
        el.classList.add('active');
      });
      projectCards.forEach((card) => {
        card.classList.add('visible');
      });
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach((el) => {
      observer.observe(el);
    });

    // Project cards animation
    const projectObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, index * 100);
            projectObserver.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1,
      },
    );

    projectCards.forEach((card) => {
      projectObserver.observe(card);
    });
  }

  // ============================================
  // PROJECT FILTERS
  // ============================================

  function initProjectFilters() {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter');

        // Update active button
        filterBtns.forEach((b) => b.classList.remove('active'));
        this.classList.add('active');

        // Filter projects
        projectCards.forEach((card) => {
          const categories = card.getAttribute('data-category');

          if (filter === 'all' || categories.includes(filter)) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // ============================================
  // THEME
  // ============================================

  function getStoredTheme() {
    try {
      const theme = localStorage.getItem(THEME_STORAGE_KEY);
      return theme === 'light' || theme === 'dark' ? theme : null;
    } catch (error) {
      return null;
    }
  }

  function getPreferredTheme() {
    return prefersLightTheme.matches ? 'light' : 'dark';
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light'
      ? 'light'
      : 'dark';
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;

    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        'content',
        theme === 'light' ? '#F8FAFC' : '#0B1020',
      );
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (error) {}
    }

    updateThemeToggle();
  }

  function updateThemeToggle() {
    if (!themeToggle) return;

    const currentTheme = getCurrentTheme();
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    const translationKey =
      nextTheme === 'light' ? 'theme.switchToLight' : 'theme.switchToDark';
    const fallbackLabel =
      nextTheme === 'light' ? 'Switch to light mode' : 'Switch to dark mode';
    const label =
      window.i18n && typeof window.i18n.t === 'function'
        ? window.i18n.t(translationKey)
        : fallbackLabel;

    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }

  function initThemeToggle() {
    if (!themeToggle) return;

    applyTheme(getStoredTheme() || getPreferredTheme());

    themeToggle.addEventListener('click', function () {
      applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark', true);
    });

    if (typeof prefersLightTheme.addEventListener === 'function') {
      prefersLightTheme.addEventListener('change', function () {
        if (!getStoredTheme()) {
          applyTheme(getPreferredTheme());
        }
      });
    } else if (typeof prefersLightTheme.addListener === 'function') {
      prefersLightTheme.addListener(function () {
        if (!getStoredTheme()) {
          applyTheme(getPreferredTheme());
        }
      });
    }
  }

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  // Set current year
  function initCurrentYear() {
    currentYear.textContent = new Date().getFullYear();
  }

  // Listen for language changes
  function initLanguageListener() {
    document.addEventListener('languageChanged', function (e) {
      applyTranslations();
      updateThemeToggle();
    });
  }

  // Initialize all features
  function init() {
    initLanguageListener();
    applyTranslations(); // Apply initial translations
    initThemeToggle();
    initSmoothScrolling();
    initMobileNav();
    initNavbarScroll();
    initActiveNavHighlight();
    initBackToTop();
    initScrollReveal();
    initProjectFilters();
    initCurrentYear();
  }

  // Run initialization when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
