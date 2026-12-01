// Ukrainian Visa Support — prototype behaviour (no dependencies)
(function () {
  'use strict';

  // Mobile menu
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Відкрити меню' : 'Закрити меню');
      menu.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        toggle.click();
        toggle.focus();
      }
    });
  }

  // Accordions: one open item per group
  document.querySelectorAll('.accordion').forEach(function (group) {
    var triggers = group.querySelectorAll('.acc-trigger');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var willOpen = btn.getAttribute('aria-expanded') !== 'true';
        triggers.forEach(function (other) {
          other.setAttribute('aria-expanded', 'false');
          other.closest('.acc-item').classList.remove('is-open');
        });
        btn.setAttribute('aria-expanded', String(willOpen));
        btn.closest('.acc-item').classList.toggle('is-open', willOpen);
      });
    });
  });

  // Forms: client-side check + friendly confirmation (no backend in the prototype)
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    var status = form.querySelector('.form__status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      form.querySelectorAll('input, textarea').forEach(function (field) {
        var ok = field.checkValidity();
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        status.textContent = 'Будь ласка, заповніть усі поля коректно.';
        status.className = 'form__status is-error';
        firstInvalid.focus();
        return;
      }
      status.textContent = 'Дякуємо! Ми зв’яжемося з вами протягом робочого дня.';
      status.className = 'form__status is-ok';
      form.reset();
    });
    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) {
        e.target.setAttribute('aria-invalid', 'false');
      }
    });
  });

  // Video placeholder
  document.querySelectorAll('.video').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.classList.add('is-noted');
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.classList.remove('is-noted'); }, 2600);
    });
  });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
