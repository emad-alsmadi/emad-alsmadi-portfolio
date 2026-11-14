// i18n Runtime - Language management and translation functions
(function() {
  'use strict';

  // Storage key for language preference
  const STORAGE_KEY = 'portfolio-lang';
  
  // Current language
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'en';
  
  // Get translation object for current language
  function getTranslations() {
    return window.translations?.[currentLang] || window.translations?.en || {};
  }
  
  // Get current language
  function getCurrentLang() {
    return currentLang;
  }
  
  // Set language and update UI
  function setLanguage(lang) {
    if (!['en', 'ar'].includes(lang)) return;
    
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    
    // Update HTML direction and language
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    
    // Update language buttons
    updateLanguageButtons();
    
    // Trigger custom event for main.js to handle translations
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
  }
  
  // Update language toggle buttons
  function updateLanguageButtons() {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-lang') === currentLang) {
        btn.classList.add('active');
      }
    });
  }
  
  // Initialize language system
  function init() {
    // Set initial language
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);
    
    // Add event listeners to language buttons
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const lang = this.getAttribute('data-lang');
        setLanguage(lang);
      });
    });
    
    // Update buttons
    updateLanguageButtons();
    
    // Trigger initial translation
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: currentLang } }));
  }
  
  // Get translation by key path (e.g., 'hero.title', 'about.features.frontend.title')
  function t(key) {
    const translations = getTranslations();
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key; // Return key if not found
      }
    }
    
    return value;
  }
  
  // Export functions
  window.i18n = {
    getCurrentLang,
    setLanguage,
    getTranslations,
    t,
    init
  };
  
  // Auto-initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();