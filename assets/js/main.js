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

  /* Regions menu: Gyeongsang keeps its cities folded until asked for ---- */
  var subGroups = Array.prototype.slice.call(document.querySelectorAll('[data-nav-sub]'));

  function setSubOpen(group, open) {
    var btn = group.querySelector('[data-nav-sub-btn]');
    group.classList.toggle('is-open', open);
    if (btn) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  }

  // Desktop hover opens the city list; a click on the row toggles it too.
  var canHover = window.matchMedia &&
    window.matchMedia('(min-width: 900px) and (hover: hover)').matches;

  subGroups.forEach(function (group) {
    var btn = group.querySelector('[data-nav-sub-btn]');
    if (!btn) { return; }
    btn.addEventListener('click', function () {
      setSubOpen(group, !group.classList.contains('is-open'));
    });
    if (canHover) {
      var hoverTimer;
      group.addEventListener('mouseenter', function () {
        window.clearTimeout(hoverTimer);
        setSubOpen(group, true);
      });
      group.addEventListener('mouseleave', function () {
        window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(function () { setSubOpen(group, false); }, 140);
      });
    }
  });

  /* Regions menu: close it when the click lands somewhere else ----------- */
  var drops = Array.prototype.slice.call(document.querySelectorAll('details.nav-drop'));
  if (drops.length) {
    var closeDrop = function (d) {
      d.open = false;
      Array.prototype.forEach.call(d.querySelectorAll('[data-nav-sub]'), function (g) {
        setSubOpen(g, false);
      });
    };
    document.addEventListener('click', function (e) {
      drops.forEach(function (d) { if (d.open && !d.contains(e.target)) { closeDrop(d); } });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { drops.forEach(closeDrop); }
    });
  }

  /* Region + city filter on the home page -------------------------------- */

  var REGION_NAMES = {
    seoul: 'Seoul', incheon: 'Incheon', gyeonggi: 'Gyeonggi', gangwon: 'Gangwon',
    jeolla: 'Jeolla', gyeongsang: 'Gyeongsang', chungcheong: 'Chungcheong', jeju: 'Jeju'
  };

  /* Cities that sit under a region. Add a line here when a new city gets
     its first story; the chips and the counts follow the cards below. */
  var CITIES = {
    gyeongsang: [
      { id: 'gyeongju', name: 'Gyeongju' },
      { id: 'tongyeong', name: 'Tongyeong' }
    ]
  };

  /* Copy shown when a region has no stories yet — keeps the empty state
     sounding like a person planning the next trip, not a broken page. */
  var REGION_COMING = {
    incheon: {
      title: 'Incheon is on the list.',
      body: 'Chinatown, the old port and the islands past the airport. No notes yet — Seoul and Gyeongsang are open in the meantime.'
    },
    gyeonggi: {
      title: 'Gyeonggi is next on the list.',
      body: 'Day trips an hour out of Seoul: fortress walls, pottery villages, the river. Until then, Seoul and Gyeongsang are open.'
    },
    gangwon: {
      title: 'Gangwon is being planned.',
      body: 'Ski weekends, the east coast and the mountain roads in between. Nothing written up yet.'
    },
    jeolla: {
      title: 'Jeolla is further down the list.',
      body: 'The province people plan whole holidays around for the food: Jeonju, the islands, the markets. Notes are being collected.'
    },
    chungcheong: {
      title: 'Chungcheong is on the list.',
      body: 'Danyang, Gongju and the quieter middle of the country. Nothing up yet.'
    },
    jeju: {
      title: 'Jeju is in the works.',
      body: 'The island Koreans go back to every year, and the cafes people drive an hour for. Until then, Seoul and Gyeongsang are open.'
    }
  };

  var regionBar = document.querySelector('[data-filters="regions"]');
  var cityBar = document.querySelector('[data-filters="cities"]');
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-post-region]'));
  var empty = document.querySelector('[data-empty-state]');
  var emptyTitle = document.querySelector('[data-empty-title]');
  var emptyBody = document.querySelector('[data-empty-body]');
  var resultNote = document.querySelector('[data-result-note]');

  function countFor(region, city) {
    return cards.filter(function (card) {
      if (region !== 'all' && card.getAttribute('data-post-region') !== region) { return false; }
      if (city && card.getAttribute('data-post-city') !== city) { return false; }
      return true;
    }).length;
  }

  function labelFor(region, city) {
    if (city) {
      var list = CITIES[region] || [];
      for (var i = 0; i < list.length; i += 1) {
        if (list[i].id === city) { return list[i].name; }
      }
    }
    if (region && region !== 'all') { return REGION_NAMES[region] || region; }
    return 'All';
  }

  function renderCities(region, city) {
    if (!cityBar) { return; }
    var subs = CITIES[region];
    if (!subs) {
      cityBar.hidden = true;
      cityBar.innerHTML = '';
      return;
    }
    var html = '<button class="chip" type="button" data-city="" aria-pressed="' +
      (city ? 'false' : 'true') + '">All ' + REGION_NAMES[region] +
      ' <span class="count">' + countFor(region, '') + '</span></button>';
    subs.forEach(function (sub) {
      html += '<button class="chip" type="button" data-city="' + sub.id + '" aria-pressed="' +
        (city === sub.id ? 'true' : 'false') + '">' + sub.name +
        ' <span class="count">' + countFor(region, sub.id) + '</span></button>';
    });
    cityBar.innerHTML = html;
    cityBar.hidden = false;
    Array.prototype.forEach.call(cityBar.querySelectorAll('[data-city]'), function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(region, btn.getAttribute('data-city'), true);
      });
    });
  }

  function applyFilter(region, city, updateUrl) {
    region = region || 'all';
    city = city || '';
    if (region === 'all') { city = ''; }

    var shown = 0;
    cards.forEach(function (card) {
      var match = (region === 'all' || card.getAttribute('data-post-region') === region) &&
        (!city || card.getAttribute('data-post-city') === city);
      card.classList.toggle('is-hidden', !match);
      if (match) { shown += 1; }
    });

    if (regionBar) {
      Array.prototype.forEach.call(regionBar.querySelectorAll('[data-region]'), function (btn) {
        var rid = btn.getAttribute('data-region');
        btn.setAttribute('aria-pressed', rid === region ? 'true' : 'false');
        var countEl = btn.querySelector('.count');
        if (countEl) {
          var total = countFor(rid === 'all' ? 'all' : rid, '');
          countEl.textContent = total;
          if (rid === 'all') {
            btn.removeAttribute('data-empty');
          } else if (total === 0) {
            btn.setAttribute('data-empty', 'true');
          } else {
            btn.removeAttribute('data-empty');
          }
        }
      });
    }

    renderCities(region, city);

    if (empty) {
      var coming = !city && region !== 'all' ? REGION_COMING[region] : null;
      if (coming) {
        if (emptyTitle) { emptyTitle.textContent = coming.title; }
        if (emptyBody) { emptyBody.textContent = coming.body; }
      } else if (emptyTitle && emptyBody) {
        emptyTitle.textContent = 'Nothing in ' + labelFor(region, city) + ' yet.';
        emptyBody.textContent = 'The first stories here are being written. Seoul and Gyeongsang are open in the meantime.';
      }
      empty.classList.toggle('is-visible', shown === 0);
    }

    if (resultNote) {
      resultNote.textContent = shown === 0
        ? labelFor(region, city) + ' · in progress'
        : shown + (shown === 1 ? ' story' : ' stories');
    }

    if (updateUrl !== false && window.history && window.history.replaceState) {
      var url = window.location.pathname;
      if (region !== 'all') {
        url += '?region=' + region + (city ? '&city=' + city : '');
      }
      window.history.replaceState(null, '', url);
    }
  }

  if (regionBar && cards.length) {
    Array.prototype.forEach.call(regionBar.querySelectorAll('[data-region]'), function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-region'), '', true);
      });
    });

    var params = new URLSearchParams(window.location.search);
    var region = params.get('region');
    var city = params.get('city');

    /* Older links used ?cat=seoul, ?cat=gyeongju, ?cat=tongyeong, ?cat=busan,
       ?cat=jeju. Keep them working. */
    if (!region) {
      var legacy = {
        seoul: { region: 'seoul' },
        gyeongju: { region: 'gyeongsang', city: 'gyeongju' },
        tongyeong: { region: 'gyeongsang', city: 'tongyeong' },
        busan: { region: 'gyeongsang', city: 'busan' },
        jeju: { region: 'jeju' }
      };
      var cat = params.get('cat');
      if (cat && legacy[cat]) {
        region = legacy[cat].region;
        city = legacy[cat].city || '';
      }
    }

    applyFilter(region || 'all', city || '', true);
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
