/* Contact form: send in place instead of leaving the page.
   The form works without this file; it only improves it. Adapted from the
   contact form on daviddelanuez.com. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form || !window.fetch || !window.FormData) return;

  var status = document.getElementById('contact-status');
  var button = document.getElementById('contact-send');
  var heading = document.getElementById('contact');
  var sendLabel = button.textContent;

  function say(message, isError) {
    status.textContent = message;
    status.classList.toggle('is-error', !!isError);
  }

  function fail() {
    // The fields are left exactly as they were, so nothing typed is lost.
    button.disabled = false;
    button.textContent = sendLabel;
    say('Sorry, that didn\u2019t go through. Your message is still here, so please try again in a moment.', true);
    status.focus();
  }

  form.addEventListener('submit', function (event) {
    // The browser has already checked the required fields and the email format.
    event.preventDefault();
    if (button.disabled) return;

    button.disabled = true;
    button.textContent = 'Sending\u2026';
    say('', false);

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    })
      .then(function (response) {
        if (!response.ok) {
          fail();
          return;
        }
        form.hidden = true;
        document.getElementById('contact-intro').hidden = true;
        document.getElementById('contact-fine-print').hidden = true;
        heading.textContent = 'Thank you.';
        say('Your note is on its way. I\u2019ll write back soon.', false);
        form.reset();
        heading.focus();
      })
      .catch(fail);
  });
})();
