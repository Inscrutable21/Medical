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

  function initMobileCredentialTabs() {
    document.querySelectorAll('.credentials-grid').forEach(function (grid) {
      var cards = Array.prototype.slice.call(grid.querySelectorAll(':scope > .card'));
      if (cards.length !== 2) return;
      if (grid.previousElementSibling && grid.previousElementSibling.classList.contains('cred-mobile-tabs')) return;

      var tabBar = document.createElement('div');
      tabBar.className = 'cred-mobile-tabs';
      tabBar.setAttribute('role', 'tablist');

      var labels = cards.map(function (card, idx) {
        var h3 = card.querySelector('h3');
        var raw = h3 ? h3.textContent.trim() : (idx === 0 ? 'Licence' : 'Credentials');
        if (/pharmacist/i.test(raw)) return 'Pharmacist';
        if (/competent/i.test(raw)) return 'Competent Person';
        if (/licence|license/i.test(raw)) return 'Drug Licence';
        return raw.length > 18 ? raw.slice(0, 16) + '…' : raw;
      });

      grid.classList.add('has-mobile-tabs');

      cards.forEach(function (card, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cred-tab-btn' + (idx === 0 ? ' is-active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        btn.textContent = labels[idx];
        card.classList.toggle('is-tab-active', idx === 0);

        btn.addEventListener('click', function () {
          cards.forEach(function (c, i) {
            c.classList.toggle('is-tab-active', i === idx);
          });
          tabBar.querySelectorAll('.cred-tab-btn').forEach(function (b, i) {
            b.classList.toggle('is-active', i === idx);
            b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
          });
        });

        tabBar.appendChild(btn);
      });

      grid.parentNode.insertBefore(tabBar, grid);
    });
  }

  function initMobileStackingCards() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    if (!document.querySelector('.sc-card')) return;
    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();
    mm.add('(max-width: 900px)', function () {
      var scCards = gsap.utils.toArray('.sc-card');
      scCards.forEach(function (card, i) {
        if (i === scCards.length - 1) return;
        var content = card.querySelector('.sc-card__content');
        if (!content) return;
        gsap.to(content, {
          scale: 0.91 + i * 0.025,
          ease: 'none',
          scrollTrigger: {
            trigger: scCards[i + 1],
            start: 'top 90%',
            end: 'top 25%',
            scrub: 0.25
          }
        });
      });
    });
  }

  function initResponsiveTables() {
    document.querySelectorAll('.table-wrap table').forEach(function (table) {
      var ths = Array.prototype.slice.call(table.querySelectorAll('thead th'));
      if (!ths.length) return;
      var labels = ths.map(function (th) {
        return th.textContent.replace(/\s+/g, ' ').trim();
      });

      function applyLabels() {
        table.querySelectorAll('tbody tr').forEach(function (tr) {
          Array.prototype.slice.call(tr.children).forEach(function (td, i) {
            if (td.hasAttribute('colspan')) return;
            if (labels[i] && td.getAttribute('data-label') !== labels[i]) {
              td.setAttribute('data-label', labels[i]);
            }
          });
        });
      }

      applyLabels();

      var tbody = table.querySelector('tbody');
      if (tbody && typeof MutationObserver !== 'undefined') {
        var obs = new MutationObserver(applyLabels);
        obs.observe(tbody, { childList: true });
      }
    });
  }

  function initAll() {
    initMobileNav();
    initMobileCredentialTabs();
    initMobileStackingCards();
    initResponsiveTables();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
