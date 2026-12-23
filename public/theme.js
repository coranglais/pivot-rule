/* Light and dark appearance.
   The stylesheet follows the system setting by itself. This file adds the
   manual override: it applies a saved choice before the page paints, and runs
   the button in the footer that cycles Auto, Light, Dark.
   It is a plain file in public/, loaded with a src attribute, because the
   site's Content-Security-Policy does not allow inline script. */
(function () {
  'use strict';

  var KEY = 'theme';
  var ORDER = ['auto', 'light', 'dark'];
  var LABELS = { auto: 'Auto', light: 'Light', dark: 'Dark' };
  var root = document.documentElement;
  var choice = 'auto';

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') choice = saved;
  } catch (e) {
    /* Storage can be unavailable. The choice then lasts for this page only. */
  }

  function apply() {
    if (choice === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', choice);
  }

  apply();

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme-toggle');
    if (!button) return;

    function label() {
      button.textContent = 'Theme: ' + LABELS[choice];
    }

    label();
    button.hidden = false;

    button.addEventListener('click', function () {
      choice = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
      try {
        if (choice === 'auto') localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, choice);
      } catch (e) {
        /* See above. */
      }
      apply();
      label();
    });
  });
})();
