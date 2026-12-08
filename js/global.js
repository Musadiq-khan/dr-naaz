/* ================================================================
   GLOBAL JS — Dr. Aishath Ali Naaz Portfolio
   Component loader, fade animations, mobile nav
   ================================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------------
     1. Component Loader
        Fetches nav.html and footer.html, injects them, then wires
        up active-link highlighting and mobile-nav toggle.
  ---------------------------------------------------------------- */
  var PAGE = document.body.dataset.page || '';

  function loadComponent(selector, url, callback) {
    var placeholder = document.querySelector(selector);
    if (!placeholder) return;

    fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error('Could not load ' + url);
        return res.text();
      })
      .then(function (html) {
        placeholder.outerHTML = html;
        if (typeof callback === 'function') callback();
      })
      .catch(function (err) {
        console.warn('[components]', err);
      });
  }

  /* Mark active nav link after nav is injected */
  function highlightActiveLink() {
    var links = document.querySelectorAll('nav [data-page]');
    links.forEach(function (link) {
      if (link.dataset.page === PAGE) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* Wire mobile nav toggle after nav is injected */
  function initMobileNav() {
    var navToggle = document.querySelector('.nav-toggle');
    var navLinks  = document.querySelector('.nav-links');
    var navEl     = document.querySelector('nav');

    if (!navToggle || !navLinks || !navEl) return;

    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navLinks.classList.toggle('open');
      navEl.classList.toggle('menu-open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navEl.classList.remove('menu-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Inject nav — placeholder <div id="nav-placeholder"> in each page */
  loadComponent('#nav-placeholder', 'components/nav.html?v=2', function () {
    highlightActiveLink();
    initMobileNav();
  });

  /* Inject footer — placeholder <div id="footer-placeholder"> in each page */
  loadComponent('#footer-placeholder', 'components/footer.html');

  /* ----------------------------------------------------------------
     2. Smooth Fade-In / Slide-Up Observer (CORRECTED BATCH LOGIC)
  ---------------------------------------------------------------- */
  (function () {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.fade-in').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      var batchIndex = 0;

      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var el = entry.target;
        el.style.willChange = 'opacity, transform';
        el.style.animationDelay = (Math.min(batchIndex, 3) * 0.045) + 's';
        el.addEventListener('animationend', function () {
          el.style.willChange = 'auto';
        }, { once: true });
        el.classList.add('visible');

        observer.unobserve(el);
        batchIndex++;
      });
    }, {
      threshold: 0.01,
      rootMargin: '0px 0px 40px 0px'
    });

    /* Observe immediately so above-the-fold elements animate without initial delay */
    document.querySelectorAll('.fade-in:not(.visible)').forEach(function (el) {
      observer.observe(el);
    });

  }());

  /* ----------------------------------------------------------------
     3. Swipe-to-Navigate (mobile only)
        Swipe LEFT  → next page   |   Swipe RIGHT → previous page
        Conflict guard: swipes that START inside .image-track are
        ignored so gallery horizontal scroll works uninterrupted.
  ---------------------------------------------------------------- */
  (function () {
    var PAGES = [
      'index.html',
      'about.html',
      'services.html',
      'research.html',
      'book.html',
      'conferences.html',
      'community.html',
      'gallery.html',
      'contact.html'
    ];

    var SWIPE_THRESHOLD = 75; /* minimum px to count as an intentional swipe */

    /* Resolve current page filename from pathname */
    function currentPage() {
      var path = window.location.pathname;
      var file = path.substring(path.lastIndexOf('/') + 1);
      /* Root '/' or '' → treat as index.html */
      if (!file || file === '') return 'index.html';
      return file;
    }

    var touchStartX = 0;
    var touchStartY = 0;
    var swipeBlocked = false; /* true when the touch started inside a gallery track */

    document.addEventListener('touchstart', function (e) {
      /* Block immediately if touch is inside a gallery row track */
      swipeBlocked = !!e.target.closest('.image-track');
      if (swipeBlocked) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
      if (swipeBlocked) return;

      var deltaX = e.changedTouches[0].clientX - touchStartX;
      var deltaY = e.changedTouches[0].clientY - touchStartY;

      /* Ignore if the gesture is more vertical than horizontal */
      if (Math.abs(deltaY) > Math.abs(deltaX)) return;

      /* Ignore if below distance threshold */
      if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;

      var page = currentPage();
      var idx  = PAGES.indexOf(page);
      if (idx === -1) return; /* unknown page — do nothing */

      if (deltaX < 0) {
        /* Swipe LEFT → next page */
        if (idx < PAGES.length - 1) {
          window.location.href = PAGES[idx + 1];
        }
      } else {
        /* Swipe RIGHT → previous page */
        if (idx > 0) {
          window.location.href = PAGES[idx - 1];
        }
      }
    }, { passive: true });
  }());

  /* ----------------------------------------------------------------
     4. Book Launch Notification Popup
        Shown on every page load except the book page itself.
  ---------------------------------------------------------------- */
  (function () {
    if (!PAGE || PAGE === 'book') return;

    var popup = document.createElement('aside');
    popup.className = 'book-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-label', 'New book announcement');
    popup.innerHTML =
      '<button type="button" class="book-popup-close" aria-label="Dismiss notification">&times;</button>' +
      '<a href="book" class="book-popup-cover" tabindex="-1">' +
        '<img src="gallery_photos/book/bleeding-doves-front-cover.jpeg" alt="Bleeding Doves of Paradise book cover" decoding="async">' +
      '</a>' +
      '<div class="book-popup-body">' +
        '<div class="book-popup-label">New Book Launch</div>' +
        '<div class="book-popup-title">Bleeding Doves <em>of Paradise</em></div>' +
        '<p class="book-popup-text">Hey, this is my new book! Click here to check it out.</p>' +
        '<a href="book" class="book-popup-cta">Check It Out &rarr;</a>' +
      '</div>';

    document.body.appendChild(popup);

    var closePopup = function () {
      if (!popup.classList.contains('open') || popup.classList.contains('closing')) return;
      popup.classList.remove('open');
      popup.classList.add('closing');

      var removePopup = function () {
        if (popup.parentNode) popup.parentNode.removeChild(popup);
      };

      popup.addEventListener('transitionend', function onEnd(e) {
        if (e.target === popup && e.propertyName === 'transform') {
          popup.removeEventListener('transitionend', onEnd);
          removePopup();
        }
      });

      setTimeout(removePopup, 550);
    };

    popup.querySelector('.book-popup-close').addEventListener('click', closePopup);

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && popup.classList.contains('open')) {
        closePopup();
      }
    });

    setTimeout(function () {
      requestAnimationFrame(function () {
        popup.classList.add('open');
      });
    }, 600);
  }());

})();