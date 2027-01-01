(function () {
  function initMobileNav() {
    var nav = document.querySelector('nav.navbar');
    if (!nav) return;

    var links = nav.querySelector('.links, .nav-links');
    if (!links) return;

    var container = nav.querySelector('.navbar-inner') || nav;
    if (container.querySelector('.mobile-menu-btn')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mobile-menu-btn';
    btn.setAttribute('aria-label', 'Toggle navigation menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML =
      '<span class="hamburger-line"></span>' +
      '<span class="hamburger-line"></span>' +
      '<span class="hamburger-line"></span>';

    container.appendChild(btn);

    function setOpen(open) {
      links.classList.toggle('is-open', open);
      btn.classList.toggle('active', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!links.classList.contains('is-open'));
    });

    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (links.classList.contains('is-open') && !nav.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && links.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
  } else {
    initMobileNav();
  }
})();
