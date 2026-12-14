(function () {
  'use strict';
  var header = document.querySelector('.bh-header');
  var menu = document.querySelector('.bh-menu');
  var navigation = document.getElementById('site-navigation');
  var inertRegions = Array.from(document.querySelectorAll('main, .bh-footer'));

  function setMenu(open, restoreFocus) {
    header.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('bh-menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    inertRegions.forEach(function (el) { el.inert = open; });
    if (restoreFocus) menu.focus();
  }
  if (menu && navigation) {
    menu.addEventListener('click', function () {
      setMenu(menu.getAttribute('aria-expanded') !== 'true', false);
    });
    navigation.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false, false);
    });
    document.addEventListener('keydown', function (event) {
      if (menu.getAttribute('aria-expanded') !== 'true') return;
      if (event.key === 'Escape') { setMenu(false, true); return; }
      if (event.key !== 'Tab') return;
      var controls = Array.from(header.querySelectorAll('a, button')).filter(function (el) {
        return el.getClientRects().length > 0;
      });
      var first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (event) {
      if (event.matches) setMenu(false, false);
    });
  }

  var consentKey = 'bh_analytics_consent';
  var analyticsId = 'G-PH6GZC8QDR';
  var preferences = document.getElementById('cookie-preferences');
  var settings = document.querySelector('.bh-cookie-settings');
  var status = document.querySelector('.bh-consent-status');
  if (!preferences || !settings) return;

  function readConsent() {
    try {
      return localStorage.getItem(consentKey) ||
        (localStorage.getItem('rd_cookies_accepted') === '1' ? 'accepted' : null);
    } catch (error) { return null; }
  }
  function saveConsent(value) {
    try {
      localStorage.setItem(consentKey, value);
      localStorage.removeItem('rd_cookies_accepted');
    } catch (error) { /* The current page still respects the choice. */ }
  }
  function enableAnalytics() {
    window['ga-disable-' + analyticsId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    document.head.appendChild(script);
    window.gtag('js', new Date());
    window.gtag('config', analyticsId, { anonymize_ip: true });
  }
  function disableAnalytics() {
    window['ga-disable-' + analyticsId] = true;
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    var domains = [location.hostname, '.' + location.hostname, '.bithost.io'];
    document.cookie.split(';').forEach(function (entry) {
      var name = entry.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
      domains.forEach(function (domain) {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + domain + '; SameSite=Lax';
      });
    });
  }
  var choice = readConsent();
  settings.hidden = false;
  preferences.hidden = choice === 'accepted' || choice === 'declined';
  if (choice === 'accepted') enableAnalytics();
  else disableAnalytics();

  settings.addEventListener('click', function () {
    preferences.hidden = !preferences.hidden;
    settings.setAttribute('aria-expanded', String(!preferences.hidden));
    if (!preferences.hidden) preferences.querySelector('button').focus();
  });
  settings.setAttribute('aria-controls', 'cookie-preferences');
  settings.setAttribute('aria-expanded', String(!preferences.hidden));
  preferences.addEventListener('click', function (event) {
    var button = event.target.closest('[data-consent]');
    if (!button) return;
    var accepted = button.dataset.consent === 'accepted';
    saveConsent(button.dataset.consent);
    if (accepted) enableAnalytics(); else disableAnalytics();
    preferences.hidden = true;
    settings.setAttribute('aria-expanded', 'false');
    settings.focus({ preventScroll: true });
    status.textContent = accepted ? 'Analytics allowed. You can change this in Cookie settings.' : 'Analytics declined. You can change this in Cookie settings.';
  });
})();
