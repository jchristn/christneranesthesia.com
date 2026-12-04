/* Christner Anesthesia */

(function () {
  var root = document.documentElement;
  var STORAGE_KEY = 'theme';

  // Apply the saved theme immediately (this file loads in <head>) to avoid a flash.
  // Light mode is the default when nothing has been saved.
  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0E1415' : '#F7F5F2');
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  applyTheme(getSavedTheme());

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getSavedTheme());

    // Theme toggle
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      });
    }

    // Header border once the page scrolls
    var header = document.querySelector('.site-header');
    function onScroll() {
      if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Footer year
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    // Gentle reveal on scroll
    var targets = document.querySelectorAll('.section-head, .card, .service-list li, .about-copy, .credentials, .steps li, .stat');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      targets.forEach(function (el) {
        el.classList.add('reveal');
        observer.observe(el);
      });
    }
  });
})();
