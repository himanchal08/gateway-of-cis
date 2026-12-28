(function () {
  'use strict';

  /* 1. Animated Mobile Navigation Drawer Toggle */
  function initMobileNav() {
    var toggle = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!toggle || !drawer) return;

    var innerNav = drawer.querySelector('nav');
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var closeTimer = null;

    function openDrawer() {
      if (closeTimer) clearTimeout(closeTimer);
      drawer.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');

      if (reducedMotion) {
        drawer.style.height = '';
        drawer.style.opacity = '1';
        if (innerNav) innerNav.style.transform = 'translateY(0)';
        return;
      }

      var targetHeight = drawer.scrollHeight;
      drawer.style.height = '0px';
      drawer.style.opacity = '0';
      if (innerNav) innerNav.style.transform = 'translateY(-6px)';
      drawer.getBoundingClientRect();

      requestAnimationFrame(function () {
        drawer.style.height = targetHeight + 'px';
        drawer.style.opacity = '1';
        if (innerNav) innerNav.style.transform = 'translateY(0)';
      });

      closeTimer = setTimeout(function () {
        drawer.style.height = '';
        drawer.style.opacity = '';
        if (innerNav) innerNav.style.transform = '';
      }, 270);
    }

    function closeDrawer() {
      if (drawer.hidden) return;
      if (closeTimer) clearTimeout(closeTimer);
      toggle.setAttribute('aria-expanded', 'false');

      if (reducedMotion) {
        drawer.hidden = true;
        return;
      }

      drawer.style.height = drawer.scrollHeight + 'px';
      drawer.style.opacity = '1';
      if (innerNav) innerNav.style.transform = 'translateY(0)';
      drawer.getBoundingClientRect();

      requestAnimationFrame(function () {
        drawer.style.height = '0px';
        drawer.style.opacity = '0';
        if (innerNav) innerNav.style.transform = 'translateY(-6px)';
      });

      closeTimer = setTimeout(function () {
        drawer.hidden = true;
        drawer.style.height = '';
        drawer.style.opacity = '';
        if (innerNav) innerNav.style.transform = '';
      }, 270);
    }

    toggle.addEventListener('click', function () {
      if (drawer.hidden || toggle.getAttribute('aria-expanded') !== 'true') {
        openDrawer();
      } else {
        closeDrawer();
      }
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  /* 2. Homepage Inquiry Form, Quick-Action Pills & Deep-Link Preselection */
  function initHomepageInquiry() {
    var form = document.getElementById('cis-inquiry-form');
    var feedback = document.getElementById('inquiry-feedback');
    var reqInput = document.getElementById('inquiry-requirement');
    var verticalSelect = document.getElementById('inquiry-vertical');
    var corridorSelect = document.getElementById('inquiry-corridor');
    var pills = document.querySelectorAll('.quick-pill');
    var verticalCards = document.querySelectorAll('[data-select-vertical]');

    if (verticalSelect) {
      var params = new URLSearchParams(window.location.search);
      var qVertical = params.get('vertical');
      var qCorridor = params.get('corridor');
      var qAction = params.get('action');

      if (qVertical) {
        Array.prototype.forEach.call(verticalSelect.options, function (opt) {
          if (opt.value.toLowerCase() === qVertical.toLowerCase()) {
            verticalSelect.value = opt.value;
          }
        });
      }
      if (qCorridor && corridorSelect) {
        Array.prototype.forEach.call(corridorSelect.options, function (opt) {
          if (opt.value.toLowerCase() === qCorridor.toLowerCase()) {
            corridorSelect.value = opt.value;
          }
        });
      }
      if (qAction && reqInput && !reqInput.value) {
        reqInput.value = qAction + ': ';
      }
    }

    function flashField(el) {
      if (!el) return;
      el.classList.remove('is-field-highlighted');
      void el.offsetWidth;
      el.classList.add('is-field-highlighted');
      setTimeout(function () {
        el.classList.remove('is-field-highlighted');
      }, 760);
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var action = pill.getAttribute('data-quick-action');
        var vertical = pill.getAttribute('data-quick-vertical');
        if (verticalSelect && vertical) {
          verticalSelect.value = vertical;
          flashField(verticalSelect);
        }
        if (reqInput && action) {
          reqInput.value = action + ': ';
          reqInput.focus();
          flashField(reqInput);
        }
      });
    });

    verticalCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var v = card.getAttribute('data-select-vertical');
        if (verticalSelect && v) {
          verticalSelect.value = v;
          flashField(verticalSelect);
        }
        if (reqInput) {
          setTimeout(function () {
            reqInput.focus();
          }, 250);
        }
      });
    });

    if (form && feedback) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        feedback.hidden = false;
      });
    }
  }

  /* 3. B2B RFQ Modal Controller (Smooth Open/Close Transition) */
  function initRfqModal() {
    var modalBackdrop = document.getElementById('rfq-modal-backdrop');
    var modalClose = document.getElementById('rfq-modal-close');
    var modalProductName = document.getElementById('rfq-modal-product-name');
    var modalProductSpecs = document.getElementById('rfq-modal-product-specs');
    var modalIncoterm = document.getElementById('rfq-incoterm');
    var modalCorridor = document.getElementById('rfq-corridor');
    var modalForm = document.getElementById('rfq-modal-form');
    var modalFeedback = document.getElementById('rfq-modal-feedback');
    var roleBtns = document.querySelectorAll('.role-toggle-btn');
    var urgencyPills = document.querySelectorAll('.urgency-pill');
    var quoteTriggers = document.querySelectorAll('.quote-trigger');
    var rfqNote = document.getElementById('rfq-selected-note');
    var filterIncoterm = document.getElementById('filter-incoterm');
    var modalCloseTimer = null;

    function openModal(productName, specsText) {
      if (modalCloseTimer) clearTimeout(modalCloseTimer);
      if (modalProductName && productName) {
        modalProductName.textContent = productName;
      }
      if (modalProductSpecs && specsText) {
        modalProductSpecs.textContent = specsText;
      }
      if (filterIncoterm && modalIncoterm && modalCorridor) {
        var selectedFilter = filterIncoterm.value;
        if (selectedFilter === 'FOB India') {
          modalIncoterm.value = 'FOB';
        } else if (selectedFilter === 'CIF Tashkent') {
          modalIncoterm.value = 'CIF';
          modalCorridor.value = 'India to Tashkent, Uzbekistan';
        } else if (selectedFilter === 'CIF Bishkek') {
          modalIncoterm.value = 'CIF';
          modalCorridor.value = 'India to Bishkek, Kyrgyzstan';
        }
      }
      if (modalFeedback) {
        modalFeedback.hidden = true;
      }
      if (modalBackdrop) {
        modalBackdrop.hidden = false;
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(function () {
          modalBackdrop.classList.add('is-open');
        });
        if (modalClose) {
          modalClose.focus();
        }
      }
    }

    function closeModal() {
      if (!modalBackdrop || modalBackdrop.hidden) return;
      modalBackdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      modalCloseTimer = setTimeout(function () {
        modalBackdrop.hidden = true;
      }, 220);
    }

    quoteTriggers.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var card = btn.closest('.product-card');
        var rawTitle = card ? card.querySelector('h2') : null;
        var productName = rawTitle
          ? rawTitle.textContent.trim()
          : btn.getAttribute('data-quote-product') || 'Atorvastatin 20mg Film-Coated Tablets';
        var customSpecs = btn.getAttribute('data-quote-specs');
        var specCells = card ? card.querySelectorAll('.spec-value') : [];
        var specsText = customSpecs || 'HS 3004.90  \u00b7  10x10 Blister  \u00b7  MOQ 5,000 Boxes';
        if (!customSpecs && specCells.length >= 2) {
          specsText = 'HS ' + specCells[0].textContent.trim() + '  \u00b7  ' + specCells[1].textContent.trim();
        }
        openModal(productName, specsText);
        if (rfqNote) {
          rfqNote.textContent = 'Selected for 48-Hr Quote / Sample: ' + productName;
          rfqNote.hidden = false;
        }
      });
    });

    if (modalClose) {
      modalClose.addEventListener('click', closeModal);
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (e) {
        if (e.target === modalBackdrop) {
          closeModal();
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modalBackdrop.hidden) {
          closeModal();
        }
      });
    }

    roleBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        roleBtns.forEach(function (b) {
          b.classList.remove('bg-primary', 'text-on-primary');
          b.classList.add('bg-transparent', 'text-on-surface-muted');
        });
        btn.classList.remove('bg-transparent', 'text-on-surface-muted');
        btn.classList.add('bg-primary', 'text-on-primary');
      });
    });

    urgencyPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        urgencyPills.forEach(function (p) {
          p.classList.remove('border-primary', 'bg-primary-container', 'text-on-primary-container');
          p.classList.add('border-outline', 'bg-surface', 'text-on-surface');
        });
        pill.classList.remove('border-outline', 'bg-surface', 'text-on-surface');
        pill.classList.add('border-primary', 'bg-primary-container', 'text-on-primary-container');
      });
    });

    if (modalForm && modalFeedback) {
      modalForm.addEventListener('submit', function (e) {
        e.preventDefault();
        modalFeedback.hidden = false;
      });
    }
  }

  /* 4. Product Shelf Filtering, Custom Styled Dropdowns, Search & Query-Param Routing */
  function initProductCatalog() {
    var grid = document.getElementById('product-grid');
    if (!grid) return;

    var pills = document.querySelectorAll('.filter-pill');
    var cards = document.querySelectorAll('.product-card');
    var searchForm = document.getElementById('catalog-search-form');
    var searchInput = document.getElementById('catalog-search-input');
    var certInput = document.getElementById('filter-cert');
    var incotermInput = document.getElementById('filter-incoterm');
    var listingCountEl = document.getElementById('catalog-listing-count');
    var emptyState = document.getElementById('catalog-empty');
    var resetBtn = document.getElementById('reset-filters-btn');
    var dropdowns = Array.prototype.slice.call(document.querySelectorAll('.custom-dropdown'));
    var activeCat = 'all';

    function closeAllDropdowns(except) {
      dropdowns.forEach(function (dd) {
        if (dd === except) return;
        var trigger = dd.querySelector('.custom-dropdown-trigger');
        var menu = dd.querySelector('.custom-dropdown-menu');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
        if (menu && !menu.hidden) {
          menu.classList.remove('is-open');
          setTimeout(function () {
            if (!menu.classList.contains('is-open')) {
              menu.hidden = true;
            }
          }, 160);
        }
      });
    }

    function setDropdownValue(dd, value, labelText) {
      var hiddenInput = dd.querySelector('input[type="hidden"]');
      var displayEl = dd.querySelector('.custom-dropdown-value');
      var options = dd.querySelectorAll('[role="option"]');
      if (hiddenInput) hiddenInput.value = value;
      if (displayEl) displayEl.textContent = labelText || value;

      options.forEach(function (opt) {
        var selected = opt.getAttribute('data-value') === value;
        opt.setAttribute('aria-selected', selected ? 'true' : 'false');
        var check = opt.querySelector('.option-check');
        if (selected) {
          opt.classList.add('bg-primary-container', 'text-primary', 'font-semibold');
          opt.classList.remove('text-on-surface');
          if (check) check.classList.remove('opacity-0');
        } else {
          opt.classList.remove('bg-primary-container', 'text-primary', 'font-semibold');
          opt.classList.add('text-on-surface');
          if (check) check.classList.add('opacity-0');
        }
      });
    }

    dropdowns.forEach(function (dd) {
      var trigger = dd.querySelector('.custom-dropdown-trigger');
      var menu = dd.querySelector('.custom-dropdown-menu');
      var options = Array.prototype.slice.call(dd.querySelectorAll('[role="option"]'));
      if (!trigger || !menu) return;

      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpening = trigger.getAttribute('aria-expanded') !== 'true';
        closeAllDropdowns(isOpening ? dd : null);
        if (isOpening) {
          menu.hidden = false;
          trigger.setAttribute('aria-expanded', 'true');
          requestAnimationFrame(function () {
            menu.classList.add('is-open');
          });
        } else {
          closeAllDropdowns(null);
        }
      });

      options.forEach(function (opt) {
        opt.addEventListener('click', function () {
          var val = opt.getAttribute('data-value') || 'all';
          var text = opt.getAttribute('data-label') || opt.textContent.trim();
          setDropdownValue(dd, val, text);
          closeAllDropdowns(null);
          applyFilters();
        });
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.custom-dropdown')) {
        closeAllDropdowns(null);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDropdowns(null);
      }
    });

    function setActivePill(cat) {
      activeCat = cat || 'all';
      pills.forEach(function (p) {
        var isMatch = (p.getAttribute('data-category') || 'all') === activeCat;
        if (isMatch) {
          p.classList.remove('bg-surface', 'text-on-surface', 'border-outline');
          p.classList.add('bg-primary', 'text-on-primary', 'border-primary');
        } else {
          p.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
          p.classList.add('bg-surface', 'text-on-surface', 'border-outline');
        }
      });
    }

    var hasFilteredOnce = false;

    function applyFilters() {
      var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      var cert = certInput ? certInput.value : 'all';
      var incoterm = incotermInput ? incotermInput.value : 'all';
      var visibleCount = 0;

      cards.forEach(function (card) {
        var cats = card.getAttribute('data-cat') || '';
        var cardCert = card.getAttribute('data-cert') || '';
        var cardIncoterms = card.getAttribute('data-incoterm') || '';
        var searchBlob = (card.getAttribute('data-search') || '').toLowerCase();

        var matchCat = activeCat === 'all' || cats.split(/\s+/).indexOf(activeCat) !== -1;
        var matchCert = cert === 'all' || cardCert === cert;
        var matchIncoterm = incoterm === 'all' || cardIncoterms.indexOf(incoterm) !== -1;
        var matchSearch = !query || searchBlob.indexOf(query) !== -1;

        if (matchCat && matchCert && matchIncoterm && matchSearch) {
          card.hidden = false;
          card.classList.add('is-revealed');
          if (hasFilteredOnce) {
            card.classList.remove('is-filter-enter');
            void card.offsetWidth;
            card.style.animationDelay = Math.min(visibleCount * 35, 160) + 'ms';
            card.classList.add('is-filter-enter');
          }
          visibleCount++;
        } else {
          card.hidden = true;
          card.classList.remove('is-filter-enter');
        }
      });
      hasFilteredOnce = true;

      if (listingCountEl) {
        listingCountEl.textContent = visibleCount + ' OF ' + cards.length + ' VERIFIED LISTINGS \u00a0\u00b7\u00a0 48-HR LANDED-COST QUOTES (FOB / CIF)';
      }

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    }

    var params = new URLSearchParams(window.location.search);
    var urlCat = params.get('category');
    if (urlCat) {
      setActivePill(urlCat);
    }
    applyFilters();

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        setActivePill(pill.getAttribute('data-category') || 'all');
        applyFilters();
      });
    });

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        applyFilters();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        dropdowns.forEach(function (dd) {
          setDropdownValue(dd, 'all', 'All');
        });
        setActivePill('all');
        applyFilters();
      });
    }
  }

  /* 5. Interactive 4-Step Process Rail Slide */
  function initProcessStepTrack() {
    var grid = document.getElementById('process-cards');
    var indicator = document.getElementById('process-rail-indicator');
    if (!grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-process-step]'));
    if (!cards.length) return;

    var activeIndex = 0;

    function positionIndicator(card) {
      if (!indicator || !card) return;
      var gridRect = grid.getBoundingClientRect();
      var cardRect = card.getBoundingClientRect();
      var x = cardRect.left - gridRect.left;
      var w = cardRect.width;
      if (w > 0) {
        indicator.style.width = w + 'px';
        indicator.style.transform = 'translate3d(' + x + 'px, -50%, 0)';
      }
    }

    function activateStep(index) {
      activeIndex = index;
      cards.forEach(function (card, i) {
        var isActive = i === index;
        var eyebrow = card.querySelector('.process-eyebrow');

        card.setAttribute('aria-pressed', isActive ? 'true' : 'false');

        if (isActive) {
          card.classList.remove('bg-surface', 'border-outline');
          card.classList.add('bg-primary-container/30', 'border-primary');
          if (eyebrow) {
            eyebrow.classList.remove('text-secondary-muted');
            eyebrow.classList.add('text-primary');
          }
        } else {
          card.classList.remove('bg-primary-container/30', 'border-primary');
          card.classList.add('bg-surface', 'border-outline');
          if (eyebrow) {
            eyebrow.classList.remove('text-primary');
            eyebrow.classList.add('text-secondary-muted');
          }
        }
      });

      positionIndicator(cards[index]);
    }

    cards.forEach(function (card, index) {
      card.addEventListener('click', function () {
        activateStep(index);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateStep(index);
        }
      });
    });

    if (indicator) {
      var prevTransition = indicator.style.transition;
      indicator.style.transition = 'none';
      activateStep(0);
      indicator.getBoundingClientRect();
      indicator.style.transition = prevTransition;
    } else {
      activateStep(0);
    }

    window.addEventListener('resize', function () {
      positionIndicator(cards[activeIndex]);
    });
  }

  /* 6. Smooth FAQ Accordion Opening & Closing */
  function initSmoothAccordions() {
    var items = Array.prototype.slice.call(document.querySelectorAll('details[data-faq-item]'));
    if (!items.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateClose(details) {
      var content = details.querySelector('.faq-content');
      var icon = details.querySelector('.faq-icon');
      if (!details.open) return;
      if (!content || reducedMotion) {
        details.open = false;
        return;
      }

      if (details._faqTimer) clearTimeout(details._faqTimer);
      var currentHeight = content.scrollHeight;
      content.style.height = currentHeight + 'px';
      content.style.opacity = '1';
      if (icon) icon.style.transform = 'rotate(0deg)';
      content.getBoundingClientRect();

      requestAnimationFrame(function () {
        content.style.height = '0px';
        content.style.opacity = '0';
      });

      details._faqTimer = setTimeout(function () {
        details.open = false;
        content.style.height = '';
        content.style.opacity = '';
        if (icon) icon.style.transform = '';
      }, 300);
    }

    function animateOpen(details) {
      var content = details.querySelector('.faq-content');
      var icon = details.querySelector('.faq-icon');
      if (!content || reducedMotion) {
        details.open = true;
        return;
      }

      if (details._faqTimer) clearTimeout(details._faqTimer);
      content.style.height = '0px';
      content.style.opacity = '0';
      details.open = true;
      var inner = content.firstElementChild;
      var targetHeight = inner ? inner.offsetHeight : content.scrollHeight;
      content.getBoundingClientRect();

      requestAnimationFrame(function () {
        content.style.height = targetHeight + 'px';
        content.style.opacity = '1';
        if (icon) icon.style.transform = 'rotate(45deg)';
      });

      details._faqTimer = setTimeout(function () {
        content.style.height = '';
        content.style.opacity = '';
        if (icon) icon.style.transform = '';
      }, 300);
    }

    items.forEach(function (details) {
      var summary = details.querySelector('summary');
      if (!summary) return;

      summary.addEventListener('click', function (e) {
        e.preventDefault();
        if (details.open) {
          animateClose(details);
        } else {
          items.forEach(function (other) {
            if (other !== details && other.open) {
              animateClose(other);
            }
          });
          animateOpen(details);
        }
      });
    });
  }

  /* 7. Subtle Interlocking Honeycomb Backdrop & Button-Origin Circular Light/Dark Switcher */
  function initThemeAndHexBackdrop() {
    var toggles = Array.prototype.slice.call(document.querySelectorAll('#theme-toggle, [data-theme-toggle]'));
    var root = document.documentElement;
    var transitionSeq = 0;
    var targetDark = root.classList.contains('dark');
    var activeThumb = null;
    var safetyTimer = null;

    function syncToggleUI(isDark) {
      toggles.forEach(function (toggle) {
        toggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
        var thumbIcon = toggle.querySelector('.theme-toggle-thumb .material-symbols-outlined');
        if (thumbIcon) {
          thumbIcon.textContent = isDark ? 'dark_mode' : 'light_mode';
        }
      });
    }

    function clearTransitionState(seq) {
      if (seq !== undefined && seq !== transitionSeq) return;
      if (safetyTimer) {
        clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      if (activeThumb) {
        activeThumb.style.viewTransitionName = '';
        activeThumb = null;
      }
      root.classList.remove('is-theme-dissolving');
      root.classList.remove('is-theme-shrinking');
    }

    function applyTheme(nextDark) {
      targetDark = !!nextDark;
      if (nextDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      syncToggleUI(nextDark);
      try {
        localStorage.setItem('cis-theme', nextDark ? 'dark' : 'light');
      } catch (err) {}
      document.dispatchEvent(new CustomEvent('cis:theme-changed', { detail: { dark: nextDark } }));
    }

    function runThemeTransition(originEl, nextDark) {
      targetDark = !!nextDark;
      var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!reducedMotion && typeof document.startViewTransition === 'function') {
        var rect = originEl ? originEl.getBoundingClientRect() : { width: 0, height: 0, left: 0, top: 0 };
        var vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0) || 1440;
        var vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0) || 900;
        var cx = (rect.width > 0 && rect.height > 0) ? (rect.left + rect.width / 2) : (vw - 48);
        var cy = (rect.width > 0 && rect.height > 0) ? (rect.top + rect.height / 2) : 32;
        var endRadius = Math.ceil(Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy))) + 12;
        var durationMs = vw < 768 ? 420 : 500;

        clearTransitionState();
        var seq = ++transitionSeq;
        root.classList.toggle('is-theme-shrinking', !nextDark);

        var thumbEl = originEl ? originEl.querySelector('.theme-toggle-thumb') : null;
        if (thumbEl) {
          activeThumb = thumbEl;
          thumbEl.style.viewTransitionName = 'theme-toggle-thumb';
        }

        safetyTimer = setTimeout(function () {
          clearTransitionState(seq);
        }, durationMs + 350);

        try {
          var vt = document.startViewTransition(function () {
            root.classList.add('is-theme-dissolving');
            applyTheme(nextDark);
          });

          vt.ready.then(
            function () {
              if (seq !== transitionSeq) return;
              root.classList.remove('is-theme-dissolving');
              var clipZero = 'circle(0px at ' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)';
              var clipFull = 'circle(' + endRadius + 'px at ' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)';
              try {
                document.documentElement.animate(
                  {
                    clipPath: nextDark ? [clipZero, clipFull] : [clipFull, clipZero]
                  },
                  {
                    duration: durationMs,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    fill: 'both',
                    pseudoElement: nextDark ? '::view-transition-new(root)' : '::view-transition-old(root)'
                  }
                );
              } catch (err) {}
            },
            function () {
              clearTransitionState(seq);
            }
          );

          vt.finished.then(
            function () { clearTransitionState(seq); },
            function () { clearTransitionState(seq); }
          );
          return;
        } catch (err) {
          clearTransitionState(seq);
        }
      }

      applyTheme(nextDark);
    }

    document.addEventListener('cis:set-theme', function (e) {
      var wantDark = !!(e && e.detail && e.detail.dark);
      var origin = e && e.detail && e.detail.originEl ? e.detail.originEl : null;
      var instant = !!(e && e.detail && e.detail.instant);
      if (wantDark !== root.classList.contains('dark')) {
        if (instant) {
          clearTransitionState();
          applyTheme(wantDark);
        } else {
          runThemeTransition(origin, wantDark);
        }
      } else {
        syncToggleUI(wantDark);
      }
    });

    syncToggleUI(targetDark);

    toggles.forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        runThemeTransition(toggle, !targetDark);
      });
    });
  }

  /* 8. Header Elevation, Scroll-Spy, Reveals & Back-to-Top */
  function initScrollAndRevealAnimations() {
    var root = document.documentElement;
    var header = document.querySelector('header');
    var backToTop = document.getElementById('back-to-top');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('header nav a[href^="#"]'));
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var cachedSections = [];
    var activeNavHref = '';
    var isHeaderScrolled = false;
    var isBackToTopVisible = false;

    function measureLayoutMetrics() {
      var scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      cachedSections = [];
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        if (!href || href === '#top') return;
        var target = document.querySelector(href);
        if (target) {
          var rect = target.getBoundingClientRect();
          var top = rect.top + scrollY;
          cachedSections.push({
            href: href,
            top: top,
            bottom: top + rect.height
          });
        }
      });
    }

    function updateScrollUI() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;

      if (header) {
        var nextScrolled = scrollTop > 10;
        if (nextScrolled !== isHeaderScrolled) {
          isHeaderScrolled = nextScrolled;
          header.classList.toggle('is-scrolled', nextScrolled);
        }
      }

      if (backToTop) {
        var nextVisible = scrollTop > 420;
        if (nextVisible !== isBackToTopVisible) {
          isBackToTopVisible = nextVisible;
          backToTop.classList.toggle('is-visible', nextVisible);
        }
      }

      if (cachedSections.length) {
        var probeY = scrollTop + 160;
        var currentId = '';
        for (var i = 0; i < cachedSections.length; i++) {
          var sec = cachedSections[i];
          if (probeY >= sec.top && (scrollTop + 100) < sec.bottom) {
            currentId = sec.href;
          }
        }
        if (currentId !== activeNavHref) {
          activeNavHref = currentId;
          navLinks.forEach(function (link) {
            var isActive = link.getAttribute('href') === currentId;
            link.classList.toggle('is-nav-active', isActive);
            link.classList.toggle('text-primary', isActive);
          });
        }
      }
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () {
          updateScrollUI();
          ticking = false;
        });
      }
    }, { passive: true });

    var resizeLayoutTimer = null;
    window.addEventListener('resize', function () {
      if (resizeLayoutTimer) clearTimeout(resizeLayoutTimer);
      resizeLayoutTimer = setTimeout(function () {
        measureLayoutMetrics();
        updateScrollUI();
      }, 150);
    });
    window.addEventListener('load', function () {
      measureLayoutMetrics();
      updateScrollUI();
    });

    measureLayoutMetrics();
    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }

    // Tag below-the-fold sections, cards, side tracks, checklists & footer columns for staggered scroll reveals
    var revealTargets = [];
    document.querySelectorAll('main section:not(:first-child)').forEach(function (section) {
      var cards = section.querySelectorAll('[data-component-type="card"], .product-card, .process-card, details[data-faq-item]');
      if (cards.length) {
        cards.forEach(function (el, idx) {
          el.setAttribute('data-reveal', '');
          el.style.setProperty('--reveal-delay', Math.min(idx * 55, 220) + 'ms');
          revealTargets.push(el);
        });
      } else if (!section.querySelector('[data-reveal-side]')) {
        section.setAttribute('data-reveal', '');
        revealTargets.push(section);
      }
    });

    document.querySelectorAll('[data-reveal-side], .dual-checklist, [data-footer-col]').forEach(function (el) {
      revealTargets.push(el);
    });

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach(function (el) {
        el.classList.add('is-revealed');
      });
      return;
    }

    root.classList.add('reveal-ready');
    function revealVisibleTargets() {
      var vh = window.innerHeight || 900;
      revealTargets.forEach(function (el) {
        if (el.classList.contains('is-revealed')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.96) {
          el.classList.add('is-revealed');
        }
      });
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px 40px 0px' });

    var vhInit = window.innerHeight || 900;
    revealTargets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top <= vhInit * 0.96) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    window.addEventListener('hashchange', function () {
      setTimeout(revealVisibleTargets, 120);
    });
  }

  /* 9. Count-Up Number Animation (Triggers 0 -> Target only once tile enters view) */
  function initCountUps() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-count-to]'));
    if (!els.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) {
        el.textContent = el.getAttribute('data-count-to') || el.textContent;
      });
      return;
    }

    function animateCount(el) {
      if (el._counted) return;
      el._counted = true;
      var target = parseInt(el.getAttribute('data-count-to'), 10);
      if (isNaN(target) || target <= 0) return;

      var duration = target >= 20 ? 1100 : 680;
      var startTime = performance.now();
      el.textContent = '0';

      function step(now) {
        var elapsed = Math.max(0, now - startTime);
        var t = Math.min(1, elapsed / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(eased * target));
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = String(target);
        }
      }
      requestAnimationFrame(step);
    }

    var pending = [];

    function tryTriggerVisible() {
      var vh = window.innerHeight || 900;
      pending = pending.filter(function (item) {
        var rect = item.box.getBoundingClientRect();
        if (rect.top <= vh - 16 && rect.bottom >= 16) {
          animateCount(item.el);
          return false;
        }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener('scroll', onCountScroll);
      }
    }

    var countRaf = false;
    function onCountScroll() {
      if (!countRaf) {
        countRaf = true;
        requestAnimationFrame(function () {
          countRaf = false;
          tryTriggerVisible();
        });
      }
    }

    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var countEls = entry.target.matches && entry.target.matches('[data-count-to]')
            ? [entry.target]
            : Array.prototype.slice.call(entry.target.querySelectorAll('[data-count-to]'));
          countEls.forEach(animateCount);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -16px 0px' });

    els.forEach(function (el) {
      var triggerBox = el.closest('.stat-tile, .sla-benchmark-card, .rounded-lg') || el;
      var rect = triggerBox.getBoundingClientRect();
      var vh = window.innerHeight || 900;
      if (rect.top >= 0 && rect.top <= vh - 16) {
        animateCount(el);
      } else {
        el.textContent = '0';
        pending.push({ el: el, box: triggerBox });
        countObserver.observe(triggerBox);
      }
    });

    if (pending.length) {
      window.addEventListener('scroll', onCountScroll, { passive: true });
    }
  }

  /* 10. Mobile Touch-Hover Feedback (clean tactile feedback on touch devices without blue flash) */
  function initTouchHoverFeedback() {
    var selector = '.brand-logo-link, .theme-toggle-btn, .link-underline, [data-component-type="card"], [data-component-type="button"], .product-card, .process-card, .quick-pill, .filter-pill, .urgency-pill, .quote-trigger, .footer-hub-pill, .footer-link, .footer-contact-item, .footer-wordmark-wrap, #back-to-top, .custom-dropdown-trigger';

    document.addEventListener('touchstart', function (e) {
      var target = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (!target) return;
      target.classList.add('is-touched');
      if (target._touchTimer) clearTimeout(target._touchTimer);
      target._touchTimer = setTimeout(function () {
        target.classList.remove('is-touched');
      }, 280);
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
      var target = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (!target) return;
      setTimeout(function () {
        target.classList.remove('is-touched');
      }, 150);
    }, { passive: true });
  }

  /* 11. Client 8-Design Selector Studio */
  function initDesignSwitcher() {
    var DESIGNS = [
      {
        id: 'modern-bento',
        name: 'Modern Bento',
        short: 'Bento',
        meta: 'Schibsted + IBM Plex · Swiss Grid',
        accent: '#084A4A',
        accentAlt: '#C8A260'
      },
      {
        id: 'expressive-editorial',
        name: 'Expressive Editorial',
        short: 'Editorial',
        meta: 'Instrument Serif + Jakarta · Print',
        accent: '#6D1E2A',
        accentAlt: '#B0843E'
      },
      {
        id: 'liquid-glass',
        name: 'Liquid Glass (Glassmorphism 2.0)',
        short: 'Liquid Glass',
        meta: 'Jakarta + Frost Blur · Prism UI',
        accent: '#0B5E72',
        accentAlt: '#38BDF8'
      },
      {
        id: 'tactile-ui',
        name: 'Tactile UI (Light Skeuomorphism)',
        short: 'Tactile UI',
        meta: 'Bricolage · Machined Bevels & Press',
        accent: '#145C52',
        accentAlt: '#C48A34'
      },
      {
        id: 'kinetic-type',
        name: 'Kinetic Typography',
        short: 'Kinetic Type',
        meta: 'Syne + Space Grotesk · Motion Type',
        accent: '#CC361C',
        accentAlt: '#101012'
      },
      {
        id: 'dark-tech-noir',
        name: 'Dark Tech Noir',
        short: 'Tech Noir',
        meta: 'Space Grotesk · Cyber HUD Dark',
        accent: '#2EE6C5',
        accentAlt: '#E2A93B',
        preferDark: true
      },
      {
        id: 'neo-brutalism',
        name: 'Neo-Brutalism',
        short: 'Neo-Brutal',
        meta: 'Space Mono · 2px Hard Offset Ink',
        accent: '#0D6B68',
        accentAlt: '#F5C43D'
      },
      {
        id: 'organic-minimalism',
        name: 'Organic Minimalism',
        short: 'Organic',
        meta: 'Fraunces · Moss & Clay Pebble',
        accent: '#2F5D50',
        accentAlt: '#B86F4C'
      }
    ];

    var root = document.documentElement;
    var validIds = DESIGNS.map(function (d) { return d.id; });
    var currentDesign = root.getAttribute('data-design') || 'modern-bento';
    if (validIds.indexOf(currentDesign) === -1) currentDesign = 'modern-bento';
    root.setAttribute('data-design', currentDesign);

    var container = document.createElement('div');
    container.id = 'design-switcher-root';

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'design-switcher-trigger';
    trigger.className = 'design-switcher-pill';
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'design-switcher-panel');
    trigger.setAttribute('aria-label', 'Switch Visual Design Style');

    var swatchEl = document.createElement('span');
    swatchEl.className = 'design-switcher-swatch';
    swatchEl.setAttribute('aria-hidden', 'true');

    var labelWrap = document.createElement('span');
    labelWrap.className = 'inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-semibold tracking-wide truncate';

    var prefixSpan = document.createElement('span');
    prefixSpan.className = 'hidden sm:inline opacity-65 uppercase';
    prefixSpan.textContent = 'Design:';

    var nameSpan = document.createElement('span');
    nameSpan.id = 'design-switcher-current-name';
    nameSpan.className = 'truncate';

    labelWrap.appendChild(prefixSpan);
    labelWrap.appendChild(nameSpan);

    var chevronEl = document.createElement('span');
    chevronEl.className = 'material-symbols-outlined text-[17px] opacity-75 shrink-0';
    chevronEl.setAttribute('aria-hidden', 'true');
    chevronEl.textContent = 'palette';

    trigger.appendChild(swatchEl);
    trigger.appendChild(labelWrap);
    trigger.appendChild(chevronEl);

    var panel = document.createElement('div');
    panel.id = 'design-switcher-panel';
    panel.className = 'design-switcher-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Design Direction Selector');

    // Panel Header with synced Light/Dark quick switch
    var headerRow = document.createElement('div');
    headerRow.className = 'flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-outline';

    var titleGroup = document.createElement('div');
    var heading = document.createElement('span');
    heading.className = 'block font-mono text-[11px] uppercase tracking-wider text-on-surface-muted';
    heading.textContent = 'Design System Studio (8)';
    titleGroup.appendChild(heading);

    var modeBtn = document.createElement('button');
    modeBtn.type = 'button';
    modeBtn.id = 'design-panel-theme-btn';
    modeBtn.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-outline bg-surface-alt font-mono text-[11px] text-on-surface hover:border-secondary transition-colors';

    headerRow.appendChild(titleGroup);
    headerRow.appendChild(modeBtn);
    panel.appendChild(headerRow);

    var list = document.createElement('div');
    list.className = 'flex flex-col gap-1';
    panel.appendChild(list);

    function syncModeButton() {
      var isDark = root.classList.contains('dark');
      modeBtn.innerHTML =
        '<span class="material-symbols-outlined text-[14px]" aria-hidden="true">' +
        (isDark ? 'dark_mode' : 'light_mode') +
        '</span><span>' +
        (isDark ? 'Dark Mode' : 'Light Mode') +
        '</span>';
    }

    function updateTriggerAndOptions() {
      var activeObj = DESIGNS.filter(function (d) { return d.id === currentDesign; })[0] || DESIGNS[0];
      swatchEl.style.background = 'linear-gradient(135deg, ' + activeObj.accent + ' 50%, ' + activeObj.accentAlt + ' 50%)';
      nameSpan.textContent = window.innerWidth < 640 ? activeObj.short : activeObj.name;

      Array.prototype.forEach.call(list.querySelectorAll('.design-option-btn'), function (btn) {
        var isSel = btn.getAttribute('data-design-id') === currentDesign;
        btn.classList.toggle('is-active', isSel);
        btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        var chk = btn.querySelector('.design-opt-check');
        if (chk) chk.style.opacity = isSel ? '1' : '0';
      });
    }

    function setDesign(nextId, fromUser) {
      if (validIds.indexOf(nextId) === -1) return;
      currentDesign = nextId;
      root.setAttribute('data-design', nextId);
      try {
        localStorage.setItem('cis-design', nextId);
      } catch (err) {}

      var selected = DESIGNS.filter(function (d) { return d.id === nextId; })[0];
      if (fromUser && selected && selected.preferDark && !root.classList.contains('dark')) {
        document.dispatchEvent(new CustomEvent('cis:set-theme', { detail: { dark: true, instant: true } }));
      }
      updateTriggerAndOptions();
      syncModeButton();
    }

    DESIGNS.forEach(function (d) {
      var opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'design-option-btn';
      opt.setAttribute('data-design-id', d.id);

      var left = document.createElement('span');
      left.className = 'flex items-center gap-2.5 min-w-0';

      var dots = document.createElement('span');
      dots.className = 'w-5 h-5 rounded-full shrink-0 border border-black/15 dark:border-white/20';
      dots.style.background = 'linear-gradient(135deg, ' + d.accent + ' 52%, ' + d.accentAlt + ' 52%)';

      var textCol = document.createElement('span');
      textCol.className = 'min-w-0';

      var title = document.createElement('span');
      title.className = 'block font-body text-[13px] font-semibold text-on-surface truncate';
      title.textContent = d.name;

      var sub = document.createElement('span');
      sub.className = 'block font-mono text-[10.5px] text-on-surface-muted truncate';
      sub.textContent = d.meta;

      textCol.appendChild(title);
      textCol.appendChild(sub);
      left.appendChild(dots);
      left.appendChild(textCol);

      var check = document.createElement('span');
      check.className = 'design-opt-check material-symbols-outlined text-[17px] text-primary shrink-0 transition-opacity';
      check.setAttribute('aria-hidden', 'true');
      check.textContent = 'check_circle';

      opt.appendChild(left);
      opt.appendChild(check);
      opt.addEventListener('click', function () {
        setDesign(d.id, true);
      });
      list.appendChild(opt);
    });

    modeBtn.addEventListener('click', function () {
      document.dispatchEvent(new CustomEvent('cis:set-theme', {
        detail: {
          dark: !root.classList.contains('dark'),
          originEl: modeBtn
        }
      }));
    });

    var closeTimer = null;
    function openPanel() {
      if (closeTimer) clearTimeout(closeTimer);
      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      panel.getBoundingClientRect();
      panel.classList.add('is-open');
    }

    function closePanel() {
      if (panel.hidden) return;
      trigger.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(function () {
        if (!panel.classList.contains('is-open')) panel.hidden = true;
      }, 210);
    }

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (panel.hidden || !panel.classList.contains('is-open')) {
        openPanel();
      } else {
        closePanel();
      }
    });

    document.addEventListener('click', function (e) {
      if (!panel.hidden && !container.contains(e.target)) {
        closePanel();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) {
        closePanel();
        trigger.focus();
      }
    });

    document.addEventListener('cis:theme-changed', syncModeButton);
    window.addEventListener('resize', updateTriggerAndOptions, { passive: true });

    container.appendChild(panel);
    container.appendChild(trigger);
    document.body.appendChild(container);

    updateTriggerAndOptions();
    syncModeButton();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeAndHexBackdrop();
    initDesignSwitcher();
    initMobileNav();
    initHomepageInquiry();
    initRfqModal();
    initProductCatalog();
    initProcessStepTrack();
    initSmoothAccordions();
    initScrollAndRevealAnimations();
    initCountUps();
    initTouchHoverFeedback();
  });
})();
