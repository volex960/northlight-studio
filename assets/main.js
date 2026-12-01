// The only JavaScript on the site: the mobile menu and the current year.
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  var form = document.querySelector('form[data-contact]');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = encodeURIComponent(form.elements.name.value || '');
      var message = encodeURIComponent(form.elements.message.value || '');
      window.location.href = 'mailto:studio@northlight.example?subject=' + name + '&body=' + message;
    });
  }
})();
