// Light/dark toggle for pages that use css/main.css. Light is the default; a visitor's
// choice is saved in localStorage. Loaded without defer so the saved theme applies
// before the page first paints.
(function () {
  var root = document.documentElement;
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.76 14.06A9 9 0 1 1 9.94 3.24 8 8 0 0 0 20.76 14.06z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"/></svg>';
  var button;

  function savedDark() {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch (e) {
      return false;
    }
  }

  function apply(dark) {
    if (dark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.innerHTML = dark ? SUN : MOON;
    }
  }

  apply(savedDark());

  document.addEventListener('DOMContentLoaded', function () {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Dark mode');
    button.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') !== 'dark';
      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
      } catch (e) {}
      apply(dark);
    });
    apply(root.getAttribute('data-theme') === 'dark');
    document.body.insertBefore(button, document.body.firstChild);
  });

  // Pick up a change made in another tab, or on a page restored by the back button.
  window.addEventListener('storage', function (event) {
    if (event.key === 'theme') apply(event.newValue === 'dark');
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) apply(savedDark());
  });
})();
