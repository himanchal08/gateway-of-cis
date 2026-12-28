/* Gateway of CIS | Per-Design Lifecycle Micro-Interactions (mount & clean teardown) */
(function () {
  'use strict';

  var engine = globalThis.CISDesignEngine;
  if (!engine) return;

  /* ========================================================================
     1. MODERN BENTO LIFECYCLE (Sliding Pill Slider + Header Blur)
     ======================================================================== */
  engine.registerDesign('bento', {
    mount: function (ctx) {
      /* A. Sticky Header Frosted Glass Past Hero */
      var header = document.querySelector('header');
      var hero = document.querySelector('main > section:first-child');
      var pastHeroThreshold = hero ? Math.min(Math.max(hero.offsetHeight * 0.45, 110), 260) : 90;

      function updateScrollVisuals() {
        var scrollY = window.scrollY || document.documentElement.scrollTop || 0;
        if (header) {
          header.classList.toggle('bento-past-hero', scrollY > pastHeroThreshold);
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
          sliderEl.style.width = w + 'px';
          sliderEl.style.height = h + 'px';
          sliderEl.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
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
        }
        ctx.registerListener(window, 'resize', syncFilterSlider, { passive: true });
      }

      /* Cleanup hook executed automatically when switching away from Bento */
      ctx.onCleanup(function () {
        if (header) header.classList.remove('bento-past-hero');
        if (tablist) tablist.classList.remove('bento-tablist-enhanced');
        if (sliderEl && sliderEl.parentNode) sliderEl.parentNode.removeChild(sliderEl);
      });
    }
  });

  /* ========================================================================
     2. EXPRESSIVE EDITORIAL LIFECYCLE (Monocle/FT Vertical Index + Headline & Image Reveals)
     ======================================================================== */
  engine.registerDesign('editorial', {
    mount: function (ctx) {
      var root = document.documentElement;
      var reduced = ctx.reducedMotion();
      var cis = globalThis.CISData || {};

      /* A. Transform #verticals Bento Grid into Numbered Editorial Index (01-05) + Documentary Spread */
      var verticalsSection = document.getElementById('verticals');
      var bentoGrid = verticalsSection ? verticalsSection.querySelector('.xl\\:grid-cols-4') : null;
      var spreadEl = null;

      if (verticalsSection && bentoGrid) {
        var previewImages = [
          { src: 'assets/images/home/vertical-trade-logistics.webp', alt: 'Intermodal freight terminal and India-CIS trade logistics', caption: '01 / Freight, customs & 48-hr FOB/CIF quotes' },
          { src: 'assets/images/home/vertical-market-entry.webp', alt: 'Contemporary corporate headquarters in Tashkent financial district', caption: '02 / Tashkent & Bishkek partner shortlists' },
          { src: 'assets/images/home/vertical-pharma-cleanroom.webp', alt: 'WHO-GMP sterile pharmaceutical cleanroom and quality lab', caption: '03 / WHO-GMP dossiers & clinical referrals' },
          { src: 'assets/images/home/vertical-education-campus.webp', alt: 'Medical university lecture hall and NMC WDOMS-listed campus', caption: '04 / NMC & WDOMS MBBS corridor admissions' },
          { src: 'assets/images/home/vertical-tourism-delegation.webp', alt: 'Executive delegation hospitality and private transport in Uzbekistan', caption: '05 / Executive delegations & bilingual logistics' }
        ];

        var rowsData = [
          { id: '01', name: 'Trade & Supply Chains', tag: 'B2B Sourcing', summary: 'Verified Indian FMCG & industrial sourcing with FOB/CIF freight and 48-hr landed-cost quotes.', href: '#inquiry', vertical: 'Trade & Supply Chains' },
          { id: '02', name: 'Business & Market Entry', tag: 'Advisory', summary: 'Market discovery, 3 to 5 vetted local partner shortlists, and guided Tashkent/Bishkek entry.', href: '#inquiry', vertical: 'Business & Market Entry' },
          { id: '03', name: 'Pharma & Healthcare', tag: 'Dual-Track', summary: 'WHO-GMP registration & CIS distributor matching alongside CIS-to-India medical tourism.', href: 'pharma-healthcare.html' },
          { id: '04', name: 'Education & Training', tag: 'MBBS', summary: 'NMC & WDOMS-verified MBBS admissions in Uzbekistan & Kyrgyzstan with Zero Hidden Fees.', href: '#inquiry', vertical: 'Education & Training' },
          { id: '05', name: 'Tourism & Hospitality', tag: 'Delegations', summary: 'Standard & Executive corporate delegations, hotels, private cars & bilingual coordinators.', href: '#inquiry', vertical: 'Tourism & Hospitality' }
        ];

        bentoGrid.hidden = true;
        spreadEl = document.createElement('div');
        spreadEl.id = 'editorial-verticals-spread';
        spreadEl.className = 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start';

        var indexCol = document.createElement('div');
        indexCol.className = 'lg:col-span-7 flex flex-col';

        var previewCol = document.createElement('div');
        previewCol.className = 'lg:col-span-5 ed-dispatch-card border border-outline bg-surface p-5 flex flex-col gap-5';

        var previewFrame = document.createElement('div');
        previewFrame.className = 'relative aspect-[16/10] w-full overflow-hidden border border-outline bg-surface-dark';

        var previewImgEls = previewImages.map(function (item, idx) {
          var img = document.createElement('img');
          img.src = item.src;
          img.alt = item.alt;
          img.loading = 'lazy';
          img.decoding = 'async';
          img.className = 'ed-preview-img absolute inset-0 w-full h-full object-cover' + (idx === 0 ? ' is-active' : '');
          previewFrame.appendChild(img);
          return img;
        });

        var previewCaption = document.createElement('p');
        previewCaption.className = 'font-mono text-label-sm text-secondary-muted uppercase mt-2';
        previewCaption.textContent = previewImages[0].caption;

        function setActivePreview(idx) {
          previewImgEls.forEach(function (img, i) {
            img.classList.toggle('is-active', i === idx);
          });
          previewCaption.textContent = previewImages[idx] ? previewImages[idx].caption : '';
          Array.prototype.forEach.call(indexCol.querySelectorAll('.ed-index-row'), function (r, i) {
            r.classList.toggle('is-ed-active', i === idx);
          });
        }

        rowsData.forEach(function (row, idx) {
          var link = document.createElement('a');
          link.href = row.href;
          link.className = 'ed-index-row group text-left';
          if (row.vertical) link.setAttribute('data-select-vertical', row.vertical);

          var numSpan = document.createElement('span');
          numSpan.className = 'font-mono text-label-md text-secondary-muted tabular-nums';
          numSpan.textContent = row.id;

          var bodyDiv = document.createElement('div');
          var titleRow = document.createElement('div');
          titleRow.className = 'flex items-baseline gap-3 flex-wrap';
          var titleEl = document.createElement('h3');
          titleEl.className = 'font-headline text-headline-md text-on-surface';
          titleEl.textContent = row.name;
          var tagEl = document.createElement('span');
          tagEl.className = 'font-mono text-[11px] uppercase text-secondary-muted';
          tagEl.textContent = row.tag;
          titleRow.appendChild(titleEl);
          titleRow.appendChild(tagEl);

          var descEl = document.createElement('p');
          descEl.className = 'font-body text-body-sm text-on-surface-muted mt-1';
          descEl.textContent = row.summary;

          bodyDiv.appendChild(titleRow);
          bodyDiv.appendChild(descEl);

          var arrowEl = document.createElement('span');
          arrowEl.className = 'arrow-diag-icon material-symbols-outlined text-[18px] text-on-surface-muted group-hover:text-on-surface transition-transform';
          arrowEl.setAttribute('aria-hidden', 'true');
          arrowEl.textContent = 'north_east';

          link.appendChild(numSpan);
          link.appendChild(bodyDiv);
          link.appendChild(arrowEl);

          ctx.registerListener(link, 'mouseenter', function () { setActivePreview(idx); });
          ctx.registerListener(link, 'focus', function () { setActivePreview(idx); });
          if (row.vertical) {
            ctx.registerListener(link, 'click', function () {
              var sel = document.getElementById('inquiry-vertical');
              if (sel) sel.value = row.vertical;
            });
          }

          indexCol.appendChild(link);
        });

        /* Editorial Product Shelf Feature Spread */
        var featureBox = document.createElement('div');
        featureBox.className = 'border-t border-b border-outline py-5 flex flex-col gap-3';
        featureBox.innerHTML =
          '<div class="flex items-center justify-between gap-2">' +
          '  <span class="font-mono text-[11px] uppercase tracking-wider text-secondary-muted">EXPORT CATALOG FEATURE · ' + (cis.productShelfCount || '18+') + ' VERIFIED SKUs</span>' +
          '  <span class="font-mono text-[11px] text-on-surface-muted">HS · MOQ</span>' +
          '</div>' +
          '<h3 class="font-headline text-headline-md text-on-surface">Verified Export Product Shelf</h3>' +
          '<p class="font-body text-body-sm text-on-surface-muted">Structured Indian spices, CTC tea, WHO-GMP tablets, and FiziQ nutraceutical formulations ready for 48-hr FOB/CIF quotes.</p>' +
          '<a href="product-shelf.html?design=editorial&mode=' + engine.getMode() + '" class="inline-flex items-center gap-2 font-mono text-xs uppercase text-on-surface border border-on-surface px-4 py-2.5 w-fit hover:bg-on-surface hover:text-surface transition-colors">Open Product Shelf Spread \u2192</a>';

        previewCol.appendChild(previewFrame);
        previewCol.appendChild(previewCaption);
        previewCol.appendChild(featureBox);

        spreadEl.appendChild(indexCol);
        spreadEl.appendChild(previewCol);
        bentoGrid.parentNode.insertBefore(spreadEl, bentoGrid.nextSibling);
      }

      /* B. Masked Upward Headline Reveals + Calm Image Scale-Settle (Fast & Reload-Safe) */
      var headlines = Array.prototype.slice.call(document.querySelectorAll('main section:not(:first-child) h2'));
      var images = Array.prototype.slice.call(document.querySelectorAll('main section img:not(.product-cutout-figure img)'));
      var safetyTimer = null;

      if (!reduced && 'IntersectionObserver' in window) {
        root.classList.add('ed-motion-ready');

        headlines.forEach(function (h) { h.classList.add('ed-headline-reveal'); });
        images.forEach(function (img) { img.classList.add('ed-image-settle'); });

        function revealEditorialInView() {
          var vh = window.innerHeight || 900;
          headlines.forEach(function (h) {
            if (!h.classList.contains('is-ed-revealed') && h.getBoundingClientRect().top <= vh * 1.15) {
              h.classList.add('is-ed-revealed');
            }
          });
          images.forEach(function (img) {
            if (!img.classList.contains('is-ed-settled') && img.getBoundingClientRect().top <= vh * 1.15) {
              img.classList.add('is-ed-settled');
            }
          });
        }

        var revealObs = ctx.registerObserver(new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            if (entry.target.classList.contains('ed-headline-reveal')) {
              entry.target.classList.add('is-ed-revealed');
            }
            if (entry.target.classList.contains('ed-image-settle')) {
              entry.target.classList.add('is-ed-settled');
            }
            revealObs.unobserve(entry.target);
          });
        }, { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }));

        var vh = window.innerHeight || 900;
        headlines.forEach(function (h) {
          if (h.getBoundingClientRect().top <= vh * 1.15) {
            h.classList.add('is-ed-revealed');
          } else {
            revealObs.observe(h);
          }
        });
        images.forEach(function (img) {
          if (img.getBoundingClientRect().top <= vh * 1.15) {
            img.classList.add('is-ed-settled');
          } else {
            revealObs.observe(img);
          }
        });

        ctx.registerListener(window, 'scroll', revealEditorialInView, { passive: true });
        ctx.registerListener(window, 'pageshow', revealEditorialInView);
        safetyTimer = setTimeout(function () {
          headlines.forEach(function (h) { h.classList.add('is-ed-revealed'); });
          images.forEach(function (img) { img.classList.add('is-ed-settled'); });
        }, 700);
      }

      ctx.onCleanup(function () {
        if (safetyTimer) clearTimeout(safetyTimer);
        root.classList.remove('ed-motion-ready');
        if (bentoGrid) bentoGrid.hidden = false;
        if (spreadEl && spreadEl.parentNode) spreadEl.parentNode.removeChild(spreadEl);
        headlines.forEach(function (h) {
          h.classList.remove('ed-headline-reveal', 'is-ed-revealed');
        });
        images.forEach(function (img) {
          img.classList.remove('ed-image-settle', 'is-ed-settled');
        });
      });
    }
  });

  /* ========================================================================
     3. LIQUID GLASS LIFECYCLE (Desktop Pointer-Tracked Specular Border Sheen)
     ======================================================================== */
  engine.registerDesign('glass', {
    mount: function (ctx) {
      var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!canHover || ctx.reducedMotion()) return;

      var selector = '[data-component-type="card"]:not(.bg-primary):not(.bg-surface-dark), .product-card, .process-card';
      var activeCard = null;
      var lastX = 0;
      var lastY = 0;
      var rafScheduled = false;

      function applyCoords() {
        rafScheduled = false;
        if (!activeCard) return;
        var rect = activeCard.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        activeCard.style.setProperty('--mx', (lastX - rect.left).toFixed(1) + 'px');
        activeCard.style.setProperty('--my', (lastY - rect.top).toFixed(1) + 'px');
      }

      ctx.registerListener(document, 'pointermove', function (e) {
        var card = e.target && e.target.closest ? e.target.closest(selector) : null;
        if (card !== activeCard) {
          if (activeCard) {
            activeCard.style.removeProperty('--mx');
            activeCard.style.removeProperty('--my');
          }
          activeCard = card;
        }
        if (!activeCard) return;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!rafScheduled) {
          rafScheduled = true;
          ctx.registerRaf(requestAnimationFrame(applyCoords));
        }
      }, { passive: true });

      ctx.onCleanup(function () {
        if (activeCard) {
          activeCard.style.removeProperty('--mx');
          activeCard.style.removeProperty('--my');
          activeCard = null;
        }
        document.querySelectorAll(selector).forEach(function (el) {
          el.style.removeProperty('--mx');
          el.style.removeProperty('--my');
        });
      });
    }
  });

  /* ========================================================================
     4. TACTILE UI LIFECYCLE (Recessed Track Gliding Thumb + Hardware LED Indicators)
     ======================================================================== */
  engine.registerDesign('tactile', {
    mount: function (ctx) {
      /* A. Product Shelf Recessed Segmented Track + Gliding Raised Thumb */
      var tablist = document.querySelector('[role="tablist"][aria-label="Product Categories"]');
      var thumbEl = null;

      function syncTrackThumb() {
        if (!tablist || !thumbEl) return;
        var activePill = tablist.querySelector('.filter-pill.bg-primary') || tablist.querySelector('.filter-pill');
        if (!activePill) {
          thumbEl.style.opacity = '0';
          return;
        }
        var x = activePill.offsetLeft;
        var y = activePill.offsetTop;
        var w = activePill.offsetWidth;
        var h = activePill.offsetHeight;
        if (w > 0 && h > 0) {
          thumbEl.style.opacity = '1';
          thumbEl.style.width = w + 'px';
          thumbEl.style.height = h + 'px';
          thumbEl.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
        }
      }

      if (tablist) {
        tablist.classList.add('tactile-recess-track');
        thumbEl = document.createElement('span');
        thumbEl.className = 'tactile-track-thumb';
        thumbEl.setAttribute('aria-hidden', 'true');
        tablist.insertBefore(thumbEl, tablist.firstChild);

        var prevTr = thumbEl.style.transition;
        thumbEl.style.transition = 'none';
        syncTrackThumb();
        thumbEl.getBoundingClientRect();
        thumbEl.style.transition = prevTr;

        ctx.registerListener(tablist, 'click', function (e) {
          if (e.target && e.target.closest && e.target.closest('.filter-pill')) {
            ctx.registerRaf(requestAnimationFrame(syncTrackThumb));
          }
        });

        var resetBtn = document.getElementById('reset-filters-btn');
        if (resetBtn) {
          ctx.registerListener(resetBtn, 'click', function () {
            ctx.registerRaf(requestAnimationFrame(syncTrackThumb));
          });
        }

        if ('ResizeObserver' in window) {
          var ro = ctx.registerObserver(new ResizeObserver(syncTrackThumb));
          ro.observe(tablist);
        }
        ctx.registerListener(window, 'resize', syncTrackThumb, { passive: true });
      }

      /* B. Tactile LED Indicator Dots on Hardware Cards (.stat-tile, .process-card) */
      var leds = [];
      document.querySelectorAll('.stat-tile, .process-card').forEach(function (card) {
        var dot = document.createElement('span');
        dot.className = 'tactile-led';
        dot.setAttribute('aria-hidden', 'true');
        card.appendChild(dot);
        leds.push(dot);
      });

      /* C. Tactile Brass Status Indicator Dot on Tashkent Hub Pill */
      var hubPill = null;
      var hubDot = null;
      document.querySelectorAll('main > section:first-child .material-symbols-outlined').forEach(function (icon) {
        if (icon.textContent && icon.textContent.trim() === 'schedule' && icon.parentElement) {
          hubPill = icon.parentElement;
        }
      });
      if (hubPill) {
        hubDot = document.createElement('span');
        hubDot.className = 'tactile-hub-dot';
        hubDot.setAttribute('aria-hidden', 'true');
        hubPill.insertBefore(hubDot, hubPill.firstChild);
      }

      ctx.onCleanup(function () {
        if (tablist) tablist.classList.remove('tactile-recess-track');
        if (thumbEl && thumbEl.parentNode) thumbEl.parentNode.removeChild(thumbEl);
        leds.forEach(function (dot) {
          if (dot.parentNode) dot.parentNode.removeChild(dot);
        });
        if (hubDot && hubDot.parentNode) hubDot.parentNode.removeChild(hubDot);
      });
    }
  });

  /* ========================================================================
     5. KINETIC TYPOGRAPHY LIFECYCLE (Corridor Ticker + Vertical Bands + Text-Roll + Scroll Transform)
     ======================================================================== */
  engine.registerDesign('kinetic', {
    mount: function (ctx) {
      var reduced = ctx.reducedMotion();

      /* A. Horizontal India-CIS Corridor Ticker Strip right below Hero */
      var heroSection = document.querySelector('main > section:first-child');
      var tickerEl = null;
      if (heroSection && heroSection.parentNode) {
        var tickerItems = [
          'INDIA \u2194 TASHKENT',
          'BISHKEK',
          'WHO-GMP PHARMA',
          'FMCG EXPORTS',
          '48-HR QUOTES',
          'INDIA \u2194 TASHKENT',
          'BISHKEK',
          'WHO-GMP PHARMA',
          'FMCG EXPORTS',
          '48-HR QUOTES'
        ];
        var segmentHtml = tickerItems.map(function (item) {
          return '<span class="kinetic-ticker-item">' + item + '</span><span aria-hidden="true" style="opacity:0.45">\u2022</span>';
        }).join('');

        tickerEl = document.createElement('div');
        tickerEl.id = 'kinetic-corridor-ticker';
        tickerEl.className = 'kinetic-ticker-strip';
        tickerEl.setAttribute('role', 'region');
        tickerEl.setAttribute('aria-label', 'India-CIS Operational Corridor Highlights');
        tickerEl.innerHTML =
          '<div class="kinetic-ticker-scroll"><div class="kinetic-ticker-track">' + segmentHtml + segmentHtml + segmentHtml + segmentHtml + '</div></div>';
        heroSection.parentNode.insertBefore(tickerEl, heroSection.nextSibling);
      }

      var tickerScrollEl = tickerEl ? tickerEl.querySelector('.kinetic-ticker-scroll') : null;

      /* B. Full-Width Numbered Vertical Bands (01-05) with Full-Bleed Bar Photo Fill on Hover */
      var verticalsSection = document.getElementById('verticals');
      var bentoGrid = verticalsSection ? verticalsSection.querySelector('.xl\\:grid-cols-4') : null;
      var bandsWrap = null;
      if (verticalsSection && bentoGrid) {
        var bandsData = [
          { num: '01', tag: 'B2B SOURCING', name: 'Trade & Supply Chains', desc: 'Verified Indian FMCG & industrial sourcing with FOB/CIF freight & 48-hr landed-cost quotes.', href: 'product-shelf.html', img: 'assets/images/home/vertical-trade-logistics.webp' },
          { num: '02', tag: 'ADVISORY', name: 'Business & Market Entry', desc: 'Market discovery, 3 to 5 vetted local partner shortlists & guided Tashkent/Bishkek entry.', href: '#inquiry', vertical: 'Business & Market Entry', img: 'assets/images/home/vertical-market-entry.webp' },
          { num: '03', tag: 'DUAL-TRACK DESK', name: 'Pharma & Healthcare', desc: 'WHO-GMP registration & CIS distributor matching + CIS-to-India medical tourism.', href: 'pharma-healthcare.html', img: 'assets/images/home/vertical-pharma-cleanroom.webp' },
          { num: '04', tag: 'EDUCATION', name: 'Education & Training', desc: 'NMC & WDOMS-verified MBBS admissions in Uzbekistan & Kyrgyzstan with Zero Hidden Fees.', href: '#inquiry', vertical: 'Education & Training', img: 'assets/images/home/vertical-education-campus.webp' },
          { num: '05', tag: 'DELEGATIONS', name: 'Tourism & Hospitality', desc: 'Executive corporate delegations, hotels, private cars & bilingual coordinators.', href: '#inquiry', vertical: 'Tourism & Hospitality', img: 'assets/images/home/vertical-tourism-delegation.webp' }
        ];

        bentoGrid.hidden = true;
        bandsWrap = document.createElement('div');
        bandsWrap.id = 'kinetic-vertical-bands';
        bandsWrap.className = 'kinetic-bands-wrap flex flex-col';

        bandsData.forEach(function (item) {
          var row = document.createElement('a');
          row.href = item.href;
          row.className = 'kinetic-band-row group text-left';
          if (item.vertical) row.setAttribute('data-select-vertical', item.vertical);

          var bgWrap = document.createElement('span');
          bgWrap.className = 'kinetic-band-bg';
          bgWrap.setAttribute('aria-hidden', 'true');
          var bgImg = document.createElement('img');
          bgImg.src = item.img;
          bgImg.alt = '';
          bgImg.loading = 'lazy';
          bgImg.decoding = 'async';
          bgWrap.appendChild(bgImg);
          row.appendChild(bgWrap);

          var numSpan = document.createElement('span');
          numSpan.className = 'font-mono text-label-md text-secondary-muted tabular-nums font-semibold';
          numSpan.textContent = item.num;

          var textCol = document.createElement('div');
          textCol.className = 'min-w-0';

          var tagEl = document.createElement('span');
          tagEl.className = 'block font-mono text-[11px] uppercase tracking-wider text-secondary-muted mb-1';
          tagEl.textContent = item.tag;

          var titleEl = document.createElement('div');
          titleEl.className = 'kinetic-band-title kinetic-roll-host';
          titleEl.textContent = item.name;

          var descEl = document.createElement('p');
          descEl.className = 'font-body text-body-sm text-on-surface-muted mt-1';
          descEl.textContent = item.desc;

          textCol.appendChild(tagEl);
          textCol.appendChild(titleEl);
          textCol.appendChild(descEl);

          var arrow = document.createElement('span');
          arrow.className = 'material-symbols-outlined text-[22px] text-on-surface group-hover:translate-x-1 transition-transform shrink-0';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = 'arrow_forward';

          row.appendChild(numSpan);
          row.appendChild(textCol);
          row.appendChild(arrow);

          if (item.vertical) {
            ctx.registerListener(row, 'click', function () {
              var sel = document.getElementById('inquiry-vertical');
              if (sel) sel.value = item.vertical;
            });
          }

          bandsWrap.appendChild(row);
        });

        bentoGrid.parentNode.insertBefore(bandsWrap, bentoGrid.nextSibling);
      }

      /* C. Masked Dual-Slot Vertical Text-Roll Hover on Nav Links, Buttons & Band Titles */
      var rolledRecords = [];
      if (!reduced) {
        var rollTargets = document.querySelectorAll('header nav a, [data-component-type="button"], .quote-trigger, .kinetic-band-title');
        rollTargets.forEach(function (host) {
          if (host.querySelector('.kinetic-roll-slot')) return;
          var labelSpan = host.classList.contains('kinetic-band-title') ? host : host.querySelector('span:first-child');
          if (!labelSpan || !labelSpan.textContent || labelSpan.children.length > 0) return;

          var originalText = labelSpan.textContent;
          var slot = document.createElement('span');
          slot.className = 'kinetic-roll-slot';

          var primary = document.createElement('span');
          primary.className = 'kinetic-roll-primary';
          primary.textContent = originalText;

          var clone = document.createElement('span');
          clone.className = 'kinetic-roll-clone';
          clone.setAttribute('aria-hidden', 'true');
          clone.textContent = originalText;

          labelSpan.textContent = '';
          slot.appendChild(primary);
          slot.appendChild(clone);
          labelSpan.appendChild(slot);

          host.classList.add('kinetic-roll-host');
          rolledRecords.push({ host: host, labelSpan: labelSpan, originalText: originalText });
        });
      }

      /* D. Scroll-Linked Marquee Motion + Heading Settle via rAF */
      var scrollHeadings = Array.prototype.slice.call(document.querySelectorAll('main section:not(:first-child) h2'));
      if (!reduced && (scrollHeadings.length || tickerScrollEl)) {
        scrollHeadings.forEach(function (h) { h.classList.add('kinetic-scroll-heading'); });

        var headingTicking = false;
        function updateHeadings() {
          headingTicking = false;
          var sy = window.scrollY || document.documentElement.scrollTop || 0;
          if (tickerScrollEl) {
            var shiftPx = (sy * 0.24) % 420;
            tickerScrollEl.style.transform = 'translate3d(' + (-shiftPx).toFixed(1) + 'px, 0, 0)';
          }
          var vh = window.innerHeight || 900;
          scrollHeadings.forEach(function (h) {
            var rect = h.getBoundingClientRect();
            var ratio = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.55)));
            var tx = ((1 - ratio) * -14).toFixed(2);
            var sc = (0.96 + ratio * 0.04).toFixed(4);
            h.style.transform = 'translate3d(' + tx + 'px, 0, 0) scale(' + sc + ')';
          });
        }

        function onHeadingScroll() {
          if (!headingTicking) {
            headingTicking = true;
            ctx.registerRaf(requestAnimationFrame(updateHeadings));
          }
        }

        ctx.registerListener(window, 'scroll', onHeadingScroll, { passive: true });
        updateHeadings();
      }

      ctx.onCleanup(function () {
        if (tickerEl && tickerEl.parentNode) tickerEl.parentNode.removeChild(tickerEl);
        if (bentoGrid) bentoGrid.hidden = false;
        if (bandsWrap && bandsWrap.parentNode) bandsWrap.parentNode.removeChild(bandsWrap);
        rolledRecords.forEach(function (rec) {
          rec.host.classList.remove('kinetic-roll-host');
          rec.labelSpan.textContent = rec.originalText;
        });
        scrollHeadings.forEach(function (h) {
          h.classList.remove('kinetic-scroll-heading');
          h.style.removeProperty('transform');
        });
      });
    }
  });

  /* ========================================================================
     6. DARK TECH NOIR LIFECYCLE (Telemetry Bar + Tashkent Pulse + Terminal HS Prefixes)
     ======================================================================== */
  engine.registerDesign('noir', {
    mount: function () {
      /* A. Hero Telemetry Strip */
      var heroSection = document.querySelector('main > section:first-child');
      var telemetryEl = null;
      if (heroSection && heroSection.parentNode) {
        telemetryEl = document.createElement('div');
        telemetryEl.id = 'noir-telemetry-bar';
        telemetryEl.className = 'noir-telemetry-bar px-4 sm:px-6 lg:px-8 py-2.5';
        telemetryEl.innerHTML =
          '<div class="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-on-surface">' +
          '  <span class="inline-flex items-center gap-2"><span class="noir-live-dot" aria-hidden="true"></span><span>ACTIVE HUB::TASHKENT</span></span>' +
          '  <span class="text-on-surface-muted">CORRIDOR::IND\u2194UZB/KGZ</span>' +
          '  <span class="text-on-surface-muted">DESK_SLA::&lt;2H</span>' +
          '  <span class="text-on-surface-muted">QUOTE_SLA::48H</span>' +
          '  <span class="text-secondary">VERIFY::WHO-GMP / NMC / ISO</span>' +
          '</div>';
        heroSection.parentNode.insertBefore(telemetryEl, heroSection.nextSibling);
      }

      /* B. Pulsing Status Dot on Hero Tashkent Pill */
      var hubDot = null;
      document.querySelectorAll('main > section:first-child .material-symbols-outlined').forEach(function (icon) {
        if (icon.textContent && icon.textContent.trim() === 'schedule' && icon.parentElement) {
          hubDot = document.createElement('span');
          hubDot.className = 'noir-live-dot';
          hubDot.setAttribute('aria-hidden', 'true');
          icon.parentElement.insertBefore(hubDot, icon.parentElement.firstChild);
        }
      });

      /* C. Terminal Telemetry Prefixes on Spec Values (HS::3004.90) */
      var prefixedNodes = [];
      document.querySelectorAll('.product-card .spec-value').forEach(function (el) {
        var txt = el.textContent ? el.textContent.trim() : '';
        if (/^\d{4}\.\d{2}$/.test(txt)) {
          prefixedNodes.push({ el: el, original: el.textContent });
          el.textContent = 'HS::' + txt;
        }
      });

      return function () {
        if (telemetryEl && telemetryEl.parentNode) telemetryEl.parentNode.removeChild(telemetryEl);
        if (hubDot && hubDot.parentNode) hubDot.parentNode.removeChild(hubDot);
        prefixedNodes.forEach(function (item) {
          item.el.textContent = item.original;
        });
      };
    }
  });

  /* ========================================================================
     7. NEO-BRUTALISM LIFECYCLE (Bracketed Monospace Stamps [01] / [02])
     ======================================================================== */
  engine.registerDesign('brutal', {
    mount: function () {
      var stamped = [];
      document.querySelectorAll('.process-eyebrow, #verticals .font-mono.rounded-full, main section > .max-w-\\[1400px\\] > .max-w-3xl > span.font-mono, main section > .max-w-\\[1400px\\] > div > span.font-mono').forEach(function (el) {
        var txt = el.textContent ? el.textContent.trim() : '';
        if (/^\d{2}\s*\//.test(txt) && txt.charAt(0) !== '[') {
          stamped.push({ el: el, original: el.textContent });
          el.textContent = txt.replace(/^(\d{2})/, '[$1]');
        }
      });

      return function () {
        stamped.forEach(function (item) {
          item.el.textContent = item.original;
        });
      };
    }
  });

  /* ========================================================================
     8. ORGANIC MINIMALISM LIFECYCLE (Unhurried 550ms Upward Fade-In Reveals)
     ======================================================================== */
  engine.registerDesign('organic', {
    mount: function (ctx) {
      var root = document.documentElement;
      if (ctx.reducedMotion() || !('IntersectionObserver' in window)) return;

      var items = Array.prototype.slice.call(
        document.querySelectorAll('main section:not(:first-child) [data-component-type="card"], main section:not(:first-child) .product-card, main section:not(:first-child) details[data-faq-item]')
      );
      if (!items.length) return;

      root.classList.add('organic-motion-ready');
      items.forEach(function (el) {
        el.classList.add('organic-reveal-item');
      });

      var obs = ctx.registerObserver(new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-organic-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 }));

      var vh = window.innerHeight || 900;
      items.forEach(function (el) {
        if (el.getBoundingClientRect().top <= vh * 0.94) {
          el.classList.add('is-organic-visible');
        } else {
          obs.observe(el);
        }
      });

      return function () {
        root.classList.remove('organic-motion-ready');
        items.forEach(function (el) {
          el.classList.remove('organic-reveal-item', 'is-organic-visible');
        });
      };
    }
  });
})();
