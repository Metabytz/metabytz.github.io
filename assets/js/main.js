// MetaBytz site scripts: mobile menu + contact form
(function () {
  // Mobile menu toggle
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Contact form
  // Set data-endpoint on the <form> (e.g. a Formspree URL) to submit via JSON POST.
  // Without an endpoint, the visitor's email app opens with the message pre-filled.
  document.querySelectorAll('form[data-mb-form]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    function say(msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.className = 'form-status ' + (ok ? 'ok' : 'err');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.website && form.website.value) return; // honeypot

      var missing = Array.prototype.filter.call(form.querySelectorAll('[required]'), function (f) {
        return !f.value.trim();
      });
      if (missing.length) {
        say('Please fill in: ' + missing.map(function (f) { return f.dataset.label || f.name; }).join(', ') + '.', false);
        missing[0].focus();
        return;
      }
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim())) {
        say('Please enter a valid email address.', false);
        form.email.focus();
        return;
      }

      var subject = form.dataset.subject || 'Website enquiry';
      var fields = form.querySelectorAll('[data-label]');
      var endpoint = form.dataset.endpoint;

      if (endpoint) {
        var data = { _subject: subject };
        fields.forEach(function (f) { data[f.name] = f.value; });
        var btn = form.querySelector('[type="submit"]');
        if (btn) btn.disabled = true;
        say('Sending…', true);
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        }).then(function (r) {
          if (!r.ok) throw new Error(r.status);
          form.reset();
          say('Thanks! Your message has been sent. We will reply soon.', true);
        }).catch(function () {
          say('Sorry, something went wrong. Please email us at hello@metabytz.com.', false);
        }).then(function () {
          if (btn) btn.disabled = false;
        });
        return;
      }

      var body = Array.prototype.map.call(fields, function (f) {
        return (f.dataset.label || f.name) + ': ' + (f.value || '-');
      }).join('\n');
      var to = (form.getAttribute('action') || 'mailto:hello@metabytz.com').replace(/^mailto:/, '');
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      say('Opening your email app… If nothing happens, email us at ' + to + '.', true);
    });
  });
})();
