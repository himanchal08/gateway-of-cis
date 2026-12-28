/* Gateway of CIS — Per-Design Lifecycle Micro-Interactions (mount & clean teardown) */
(function () {
  'use strict';

  var engine = globalThis.CISDesignEngine;
  if (!engine) return;

  /* ========================================================================
     1. MODERN BENTO LIFECYCLE (Sliding Pill Slider + Scroll Process Rail + Header Blur)
     ======================================================================== */
  engine.registerDesign('bento', {
    mount: function (ctx) {
      var reduced = ctx.reducedMotion();

      /* A. Sticky Header Frosted Glass Past Hero */
      var header = document.querySelector('header');
      var hero = document.querySelector('main > section:first-child');
      var pastHeroThreshold = hero ? Math.min(Math.max(hero.offsetHeight * 0.45, 110), 260) : 90;

      /* B. Scroll-Linked 4-Step Process Rail (scaleX only via single passive scroll + rAF) */
      var rail = document.getElementById('process-rail');
      var processSection = document.getElementById('process');
      var railProgress = null;
      if (rail && processSection) {
        railProgress = document.createElement('span');
        railProgress.id = 'bento-rail-progress';
        railProgress.className = 'bento-rail-progress';
        railProgress.setAttribute('aria-hidden', 'true');
        rail.appendChild(railProgress);
      }

      function updateScrollVisuals() {
        var scrollY = window.scrollY || document.documentElement.scrollTop || 0;
        if (header) {
          header.classList.toggle('bento-past-hero', scrollY > pastHeroThreshold);
        }
        if (railProgress && processSection) {
          var rect = processSection.getBoundingClientRect();
          var vh = window.innerHeight || 900;
          var totalTravel = vh * 0.72;
          var rawProgress = (vh * 0.85 - rect.top) / totalTravel;
          var clamped = Math.max(0, Math.min(1, rawProgress));
          if (reduced) clamped = 1;
          railProgress.style.transform = 'translateY(-50%) scaleX(' + clamped.toFixed(4) + ')';
        }
      }

      var scrollTicking = false;
      function onScroll() {
        if (!scrollTicking) {
          scrollTicking = true;
          ctx.registerRaf(requestAnimationFrame(function () {
            scrollTicking = false;
            updateScrollVisuals();
          }));
        }
      }

      ctx.registerListener(window, 'scroll', onScroll, { passive: true });
      ctx.registerListener(window, 'resize', function () {
        pastHeroThreshold = hero ? Math.min(Math.max(hero.offsetHeight * 0.45, 110), 260) : 90;
        updateScrollVisuals();
      }, { passive: true });
      updateScrollVisuals();

      /* C. Product Shelf Transform-Based Sliding Active Pill Indicator */
      var tablist = document.querySelector('[role="tablist"][aria-label="Product Categories"]');
      var sliderEl = null;

      function syncFilterSlider() {
        if (!tablist || !sliderEl) return;
        var activePill = tablist.querySelector('.filter-pill.bg-primary') || tablist.querySelector('.filter-pill');
        if (!activePill) {
          sliderEl.style.opacity = '0';
          return;
        }
        var x = activePill.offsetLeft;
        var y = activePill.offsetTop;
        var w = activePill.offsetWidth;
        var h = activePill.offsetHeight;
        if (w > 0 && h > 0) {
          sliderEl.style.opacity = '1';
          sliderEl.style.transform =
            'translate3d(' + x + 'px, ' + y + 'px, 0) scaleX(' + (w / 100).toFixed(4) + ') scaleY(' + (h / 40).toFixed(4) + ')';
        }
      }

      if (tablist) {
        tablist.classList.add('bento-tablist-enhanced');
        sliderEl = document.createElement('span');
        sliderEl.className = 'bento-filter-slider';
        sliderEl.setAttribute('aria-hidden', 'true');
        tablist.insertBefore(sliderEl, tablist.firstChild);

        // Initial snap without sliding animation on mount
        var prevTransition = sliderEl.style.transition;
        sliderEl.style.transition = 'none';
        syncFilterSlider();
        sliderEl.getBoundingClientRect();
        sliderEl.style.transition = prevTransition;

        ctx.registerListener(tablist, 'click', function (e) {
          if (e.target && e.target.closest && e.target.closest('.filter-pill')) {
            ctx.registerRaf(requestAnimationFrame(syncFilterSlider));
          }
        });

        var resetFiltersBtn = document.getElementById('reset-filters-btn');
        if (resetFiltersBtn) {
          ctx.registerListener(resetFiltersBtn, 'click', function () {
            ctx.registerRaf(requestAnimationFrame(syncFilterSlider));
          });
        }

        if ('ResizeObserver' in window) {
          var ro = ctx.registerObserver(new ResizeObserver(syncFilterSlider));
          ro.observe(tablist);
        } else {
          ctx.registerListener(window, 'resize', syncFilterSlider, { passive: true });
        }
      }

      /* Cleanup hook executed automatically when switching away from Bento */
      ctx.onCleanup(function () {
        if (header) header.classList.remove('bento-past-hero');
        if (railProgress && railProgress.parentNode) railProgress.parentNode.removeChild(railProgress);
        if (tablist) tablist.classList.remove('bento-tablist-enhanced');
        if (sliderEl && sliderEl.parentNode) sliderEl.parentNode.removeChild(sliderEl);
      });
    }
  });
})();
