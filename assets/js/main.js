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

  /* Region filter on the home page --------------------------------------- */
  var filters = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-post-category]');
  var empty = document.querySelector('[data-empty-state]');
  var emptyTitle = document.querySelector('[data-empty-title]');
  var emptyBody = document.querySelector('[data-empty-body]');
  var resultNote = document.querySelector('[data-result-note]');

  /* Copy shown when a region has no stories yet — keeps the empty state
     sounding like a person planning the next trip, not a broken page. */
  var regionComing = {
    busan: {
      title: 'Busan is next on the list.',
      body: 'Haeundae before the tour buses, Yeongdo, and the seafood places locals keep to themselves. Field notes are being collected now — Seoul and Gyeongju are open meanwhile.'
    },
    jeju: {
      title: 'Jeju is in the works.',
      body: 'The island Koreans return to every year, and the cafes they drive an hour for. Until then, Seoul and Gyeongju are open.'
    }
  };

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
    if (empty) {
      if (shown === 0 && regionComing[cat]) {
        if (emptyTitle) { emptyTitle.textContent = regionComing[cat].title; }
        if (emptyBody) { emptyBody.textContent = regionComing[cat].body; }
      } else if (emptyTitle && emptyBody) {
        emptyTitle.textContent = 'This chapter is still being written.';
        emptyBody.textContent = 'The first Busan and Jeju stories are being gathered now. In the meantime, Seoul and Gyeongju are open.';
      }
      empty.classList.toggle('is-visible', shown === 0);
    }
    if (resultNote) {
      if (shown === 0) {
        var pressed = document.querySelector('[data-filter="' + cat + '"]');
        var label = pressed ? pressed.textContent.replace(/\d+/g, '').trim() : cat;
        resultNote.textContent = label + ' · in progress';
      } else {
        resultNote.textContent = shown + (shown === 1 ? ' story' : ' stories');
      }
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
    applyFilter(initial || 'all');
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
