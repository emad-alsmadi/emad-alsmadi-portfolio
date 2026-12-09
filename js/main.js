/* ==========================================================================
   EMAD ALSMADI — PORTFOLIO · main.js
   Vanilla JS, no dependencies.
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const root = document.documentElement;
  const navbar = $('#navbar');
  const navToggle = $('#navbar-toggle');
  const navMenu = $('#navbar-menu');
  const navLinks = $$('.nav-link');
  const navIndicator = $('.nav-indicator');
  const sections = $$('main section[id]');
  const backToTop = $('#back-to-top');
  const ringBar = $('.ring-bar');
  const themeToggle = $('#theme-toggle');
  const themeColorMeta = $('#theme-color-meta');
  const filterBtns = $$('.filter-btn');
  const segIndicator = $('.seg-indicator');
  const projectCards = $$('.project-card');
  const dialog = $('#project-dialog');
  const toast = $('#toast');
  const form = $('#contact-form');

  const THEME_KEY = 'portfolio-theme';
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileNav = window.matchMedia('(max-width: 960px)');

  const t = (key) => (window.i18n && window.i18n.t ? window.i18n.t(key) : key);

  /* ------------------------------------------------------------------
     i18n
     ------------------------------------------------------------------ */
  function applyTranslations() {
    $$('[data-i18n]').forEach((el) => {
      const value = t(el.dataset.i18n);
      if (typeof value === 'string') el.textContent = value;
    });

    // Trusted strings from our own translation files (may contain <mark>)
    $$('[data-i18n-html]').forEach((el) => {
      const value = t(el.dataset.i18nHtml);
      if (typeof value === 'string') el.innerHTML = value;
    });

    // data-i18n-attr="aria-label:key|data-tooltip:key"
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split('|').forEach((pair) => {
        const [attr, key] = pair.split(':');
        const value = t(key);
        if (attr && typeof value === 'string') el.setAttribute(attr, value);
      });
    });

    updateThemeToggle();
    updateMenuLabel();
    // Text widths changed: re-measure sliding indicators after layout
    requestAnimationFrame(() => {
      moveNavIndicator();
      moveSegIndicator();
    });
  }

  /* ------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------ */
  function storedTheme() {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === 'light' || v === 'dark' ? v : null;
    } catch (e) {
      return null;
    }
  }

  const currentTheme = () => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    if (themeColorMeta) themeColorMeta.setAttribute('content', theme === 'light' ? '#FAFAFB' : '#0C0D11');
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {}
    }
    updateThemeToggle();
  }

  function updateThemeToggle() {
    if (!themeToggle) return;
    const label = t(currentTheme() === 'dark' ? 'theme.switchToLight' : 'theme.switchToDark');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }

  function initTheme() {
    applyTheme(storedTheme() || (prefersLight.matches ? 'light' : 'dark'));
    themeToggle.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true));
    prefersLight.addEventListener('change', () => {
      if (!storedTheme()) applyTheme(prefersLight.matches ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------ */
  function scrollToTarget(target) {
    const top = target.getBoundingClientRect().top + window.scrollY - (target.id === 'home' ? 0 : 88);
    window.scrollTo({ top: target.id === 'home' ? 0 : top, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function initAnchors() {
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        closeMenu();
        scrollToTarget(target);
        if (id === '#main-content') {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  function updateMenuLabel() {
    if (!navToggle) return;
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menu'));
  }

  function openMenu() {
    navMenu.classList.add('active');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    updateMenuLabel();
  }

  function closeMenu() {
    if (!navMenu.classList.contains('active')) return;
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    updateMenuLabel();
  }

  function initMobileNav() {
    navToggle.addEventListener('click', () => (navMenu.classList.contains('active') ? closeMenu() : openMenu()));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
        navToggle.focus();
      }
    });
    mobileNav.addEventListener('change', () => {
      closeMenu();
      moveNavIndicator();
    });
  }

  function moveNavIndicator() {
    if (!navIndicator || mobileNav.matches) return;
    const active = $('.nav-link.active');
    if (!active) return;
    navIndicator.style.width = active.offsetWidth + 'px';
    navIndicator.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    navIndicator.classList.add('is-ready');
  }

  function setActiveLink(id) {
    navLinks.forEach((link) => {
      const on = link.dataset.section === id;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    moveNavIndicator();
  }

  function initActiveSection() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* ------------------------------------------------------------------
     Scroll: navbar state + back-to-top progress
     ------------------------------------------------------------------ */
  function initScroll() {
    const circumference = 2 * Math.PI * 22;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      navbar.classList.toggle('scrolled', y > 24);
      backToTop.classList.toggle('visible', y > 600);
      if (ringBar && max > 0) {
        ringBar.style.strokeDashoffset = String(circumference * (1 - Math.min(y / max, 1)));
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    window.addEventListener('resize', () => {
      moveNavIndicator();
      moveSegIndicator();
    });
    update();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     Reveal + counters
     ------------------------------------------------------------------ */
  function countUp(el) {
    const target = Number(el.dataset.count);
    if (!target || reducedMotion) return;
    const start = performance.now();
    const duration = 1100;
    (function step(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  function initReveal() {
    const items = $$('.reveal');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('active'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('active');
          $$('[data-count]', entry.target).forEach(countUp);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
     Project filters
     ------------------------------------------------------------------ */
  function moveSegIndicator() {
    if (!segIndicator) return;
    const active = $('.filter-btn.active');
    if (!active) return;
    segIndicator.style.width = active.offsetWidth + 'px';
    segIndicator.style.height = active.offsetHeight + 'px';
    segIndicator.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
    segIndicator.classList.add('is-ready');
  }

  function initFilters() {
    const matches = (card, filter) => filter === 'all' || card.dataset.category.split(' ').includes(filter);

    filterBtns.forEach((btn) => {
      const count = projectCards.filter((c) => matches(c, btn.dataset.filter)).length;
      const badge = $('.seg-count', btn);
      if (badge) badge.textContent = String(count);

      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        moveSegIndicator();
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });

        const show = projectCards.filter((c) => matches(c, filter));
        const hide = projectCards.filter((c) => !show.includes(c) && !c.classList.contains('is-hidden'));

        hide.forEach((c) => c.classList.add('is-leaving'));
        window.setTimeout(
          () => {
            hide.forEach((c) => c.classList.add('is-hidden'));
            projectCards.forEach((c) => c.classList.remove('is-leaving', 'is-entering'));
            show.forEach((c, i) => {
              const wasHidden = c.classList.contains('is-hidden');
              c.classList.remove('is-hidden');
              if (wasHidden && !reducedMotion) {
                c.style.animationDelay = i * 50 + 'ms';
                c.classList.add('is-entering');
              }
            });
          },
          reducedMotion || !hide.length ? 0 : 220,
        );
      });
    });
  }

  /* ------------------------------------------------------------------
     Project dialog
     ------------------------------------------------------------------ */
  let lastTrigger = null;

  function fillDialog(card) {
    const slot = (name) => $('[data-slot="' + name + '"]', dialog);
    dialog.style.setProperty('--p-hue', getComputedStyle(card).getPropertyValue('--p-hue'));
    ['--pc', '--pc-2', '--pc-soft'].forEach((p) =>
      dialog.style.setProperty(p, getComputedStyle(card).getPropertyValue(p)),
    );

    const media = slot('media');
    media.innerHTML = '';
    const visual = $('.project-media > .mock, .project-media > img', card);
    if (visual) media.appendChild(visual.cloneNode(true));

    slot('eyebrow').textContent = $('.project-eyebrow', card).textContent;
    slot('title').textContent = $('.project-open', card).textContent;
    slot('desc').textContent = $('.project-desc', card).textContent;

    // Features: grouped under headings when the card provides .feature-group
    // blocks (each with an optional <h5> and a <ul>), otherwise a flat list.
    const features = slot('features');
    features.innerHTML = '';
    const checkItem = (text) => {
      const item = document.createElement('li');
      item.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>';
      item.append(text);
      return item;
    };
    const groups = $$('.project-features .feature-group', card).filter((g) => $('h5', g));
    features.classList.toggle('has-groups', groups.length > 0);
    if (groups.length) {
      groups.forEach((group) => {
        const items = $$('li', group);
        const wrap = document.createElement('li');
        wrap.className = 'feature-group';
        const heading = document.createElement('h5');
        heading.textContent = $('h5', group).textContent;
        const count = document.createElement('span');
        count.className = 'feature-count';
        count.textContent = String(items.length);
        heading.appendChild(count);
        const list = document.createElement('ul');
        items.forEach((li) => list.appendChild(checkItem(li.textContent)));
        wrap.append(heading, list);
        features.appendChild(wrap);
      });
    } else {
      $$('.project-features li', card).forEach((li) => features.appendChild(checkItem(li.textContent)));
    }

    const stack = slot('stack');
    stack.innerHTML = '';
    $$('.project-stack li', card).forEach((li) => {
      const chip = document.createElement('li');
      chip.className = 'chip chip--sm';
      chip.textContent = li.textContent;
      stack.appendChild(chip);
    });

    const links = slot('links');
    links.innerHTML = '';
    $$('.project-footer a', card).forEach((a) => {
      const isCode = a.href.includes('github.com');
      const btn = document.createElement('a');
      btn.href = a.href;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      btn.className = 'btn ' + (isCode ? 'btn-ghost' : 'btn-primary');
      btn.innerHTML = isCode
        ? '<svg class="icon icon--brand" aria-hidden="true"><use href="#b-github"/></svg>'
        : '<svg class="icon icon-dir" aria-hidden="true"><use href="#i-arrow-up-right"/></svg>';
      const label = document.createElement('span');
      label.textContent = t(isCode ? 'projects.github' : 'projects.liveDemo');
      btn.appendChild(label);
      links.appendChild(btn);
    });
  }

  function initDialog() {
    if (!dialog || typeof dialog.showModal !== 'function') return;

    $$('.project-open').forEach((btn) => {
      btn.addEventListener('click', () => {
        lastTrigger = btn;
        fillDialog(btn.closest('.project-card'));
        dialog.showModal();
        document.body.classList.add('is-locked');
        $('[data-close]', dialog).focus();
      });
    });

    $('[data-close]', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close(); // backdrop click
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('is-locked');
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ------------------------------------------------------------------
     Toast + copy to clipboard
     ------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    $('[data-slot="msg"]', toast).textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function initCopy() {
    $$('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          btn.classList.add('is-copied');
          showToast(t('contact.copied'));
          window.setTimeout(() => btn.classList.remove('is-copied'), 1800);
        } catch (e) {
          showToast(t('contact.copyFailed'));
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     Contact form
     Set data-endpoint on the form (e.g. a Formspree URL) to POST instead of mailto.
     ------------------------------------------------------------------ */
  function initForm() {
    if (!form) return;
    const fields = {
      name: form.elements.name,
      email: form.elements.email,
      message: form.elements.message,
    };
    const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

    const checks = {
      name: (v) => v.trim().length >= 2,
      email: emailOk,
      message: (v) => v.trim().length >= 20,
    };

    function validate(name) {
      const input = fields[name];
      const ok = checks[name](input.value);
      const wrap = input.closest('.field');
      wrap.classList.toggle('has-error', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok) input.setAttribute('aria-describedby', input.id + '-error');
      else input.removeAttribute('aria-describedby');
      return ok;
    }

    Object.keys(fields).forEach((name) => {
      fields[name].addEventListener('blur', () => {
        if (fields[name].value) validate(name);
      });
      fields[name].addEventListener('input', () => {
        if (fields[name].closest('.field').classList.contains('has-error')) validate(name);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const results = Object.keys(fields).map(validate);
      if (results.includes(false)) {
        const firstBad = Object.keys(fields)[results.indexOf(false)];
        fields[firstBad].focus();
        return;
      }

      const submit = $('button[type="submit"]', form);
      submit.classList.add('is-loading');
      submit.disabled = true;

      const data = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        message: fields.message.value.trim(),
      };

      try {
        if (form.dataset.endpoint) {
          const res = await fetch(form.dataset.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error('Request failed');
          showToast(t('contact.form.sent'));
          form.reset();
        } else {
          const subject = encodeURIComponent(t('contact.form.subject') + ' ' + data.name);
          const body = encodeURIComponent(data.message + '\n\n— ' + data.name + ' (' + data.email + ')');
          showToast(t('contact.form.opening'));
          window.location.href = 'mailto:' + form.dataset.mailto + '?subject=' + subject + '&body=' + body;
        }
      } catch (err) {
        showToast(t('contact.form.failed'));
      } finally {
        window.setTimeout(() => {
          submit.classList.remove('is-loading');
          submit.disabled = false;
        }, 900);
      }
    });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  function init() {
    const year = $('#current-year');
    if (year) year.textContent = String(new Date().getFullYear());

    document.addEventListener('languageChanged', applyTranslations);
    applyTranslations();
    initTheme();
    initAnchors();
    initMobileNav();
    initActiveSection();
    initScroll();
    initReveal();
    initFilters();
    initDialog();
    initCopy();
    initForm();

    // Fonts change text widths: re-measure indicators once they are ready
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        moveNavIndicator();
        moveSegIndicator();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
