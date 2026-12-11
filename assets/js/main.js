/* Jinny's Korea Travel — small progressive enhancements */
(function () {
  'use strict';

  /* Mobile navigation ---------------------------------------------------- */
  var toggle = document.querySelector('[data-nav-toggle]');
  var mobileNav = document.querySelector('[data-mobile-nav]');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* Category filter on the home page ------------------------------------ */
  var filters = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-post-category]');
  var empty = document.querySelector('[data-empty-state]');
  var resultNote = document.querySelector('[data-result-note]');

  function applyFilter(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === 'all' || card.getAttribute('data-post-category') === cat;
      card.classList.toggle('is-hidden', !match);
      if (match) { shown += 1; }
    });
    filters.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === cat ? 'true' : 'false');
    });
    if (empty) { empty.classList.toggle('is-visible', shown === 0); }
    if (resultNote) {
      resultNote.textContent = shown + (shown === 1 ? ' story' : ' stories');
    }
    if (window.history && window.history.replaceState) {
      var url = cat === 'all' ? window.location.pathname : window.location.pathname + '?cat=' + cat;
      window.history.replaceState(null, '', url);
    }
  }

  if (filters.length && cards.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    var initial = new URLSearchParams(window.location.search).get('cat');
    if (initial) { applyFilter(initial); } else { applyFilter('all'); }
  }

  /* Reading progress bar ------------------------------------------------- */
  var bar = document.querySelector('[data-progress]');
  if (bar) {
    var body = document.querySelector('.article-body') || document.body;
    var onScroll = function () {
      var rect = body.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = Math.min(Math.max((-rect.top) / (total > 0 ? total : 1), 0), 1);
      bar.style.transform = 'scaleX(' + done + ')';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* Copy the current post URL ------------------------------------------- */
  var share = document.querySelector('[data-share]');
  if (share && navigator.clipboard) {
    share.addEventListener('click', function () {
      navigator.clipboard.writeText(window.location.href).then(function () {
        var original = share.textContent;
        share.textContent = 'Link copied';
        setTimeout(function () { share.textContent = original; }, 1800);
      });
    });
  }
})();
