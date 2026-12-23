(function () {
  'use strict';

  /* Mobile menu */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  /* MOCKUP ONLY: links to pages not built yet, and phone numbers not supplied yet */
  var notice = document.querySelector('.notice');
  var noticeTimer;

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-unbuilt], [data-pending]');
    if (!link) return;
    e.preventDefault();
    notice.textContent = link.dataset.unbuilt
      ? 'The ' + link.dataset.unbuilt + ' page will be built after the Home page is approved.'
      : 'This button will work once J5 Solutions confirms its ' + link.dataset.pending + ' number.';
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { notice.textContent = ''; }, 5000);
  });

  /* Welcome popup: once per day on this device. Only the date is saved. */
  var root = document.documentElement;
  var welcome = document.getElementById('welcome');
  var preview = (location.search.match(/[?&]preview=(\w+)/) || [])[1]; /* MOCKUP ONLY */

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function maybeWelcome() {
    var seen;
    try { seen = localStorage.getItem('j5-welcome') === today(); } catch (e) { seen = true; }
    /* A link straight to a section, such as #enquiry, should not be interrupted */
    if (preview !== 'welcome' && (seen || location.hash)) return;
    if (!welcome.showModal) return;
    welcome.showModal();
    try { localStorage.setItem('j5-welcome', today()); } catch (e) {}
  }
  welcome.addEventListener('click', function (e) {
    /* A click on the dialog element itself is a click on the backdrop */
    if (e.target === welcome || e.target.closest('[data-close]')) welcome.close();
  });

  /* Loading screen: stays until the page has loaded, and at least 0.7 seconds */
  function finishLoading() {
    if (root.classList.contains('loading-hold')) return;
    var wait = root.classList.contains('loading') ? Math.max(0, 700 - performance.now()) : 0;
    setTimeout(function () {
      root.classList.remove('loading');
      try { sessionStorage.setItem('j5-loaded', '1'); } catch (e) {}
      /* Let the hero drawing finish before the popup opens */
      setTimeout(maybeWelcome, 1600);
    }, wait);
  }
  if (document.readyState === 'complete') finishLoading();
  else window.addEventListener('load', finishLoading);

  /* Play a section's animation once, when it first scrolls into view.
     Without this script, or with reduced motion, everything is simply visible. */
  var animated = document.querySelectorAll('[data-animate]');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('wait');
        entry.target.classList.add('play');
        watcher.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -20% 0px' });
    animated.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('wait');
      watcher.observe(el);
    });
  }

  /* Enquiry form (demo): validates only. Nothing is sent or stored. */
  var form = document.getElementById('quote-form');
  var status = form.querySelector('.form-status');
  var checked = Array.prototype.slice.call(form.querySelectorAll('[data-error]'));
  form.noValidate = true;

  function validate(field) {
    var message = '';
    if (!field.value.trim()) message = field.dataset.error;
    else if (!field.validity.valid) message = field.dataset.format || field.dataset.error;
    document.getElementById(field.getAttribute('aria-describedby')).textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  }

  checked.forEach(function (field) {
    field.addEventListener('input', function () {
      if (field.hasAttribute('aria-invalid')) validate(field);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    var invalid = checked.filter(function (field) { return !validate(field); });
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    form.reset();
    status.textContent = 'This is a design mockup, so no message was sent.';
  });
})();
