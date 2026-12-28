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

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var action = pill.getAttribute('data-quick-action');
        var vertical = pill.getAttribute('data-quick-vertical');
        if (verticalSelect && vertical) {
          verticalSelect.value = vertical;
        }
        if (reqInput && action) {
          reqInput.value = action + ': ';
          reqInput.focus();
        }
      });
    });

    verticalCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var v = card.getAttribute('data-select-vertical');
        if (verticalSelect && v) {
          verticalSelect.value = v;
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
          visibleCount++;
        } else {
          card.hidden = true;
        }
      });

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

  /* 7. Small Interlocking Hexagon Honeycomb Backdrop & Subtle Light/Dark Flip */
  function initThemeAndHexBackdrop() {
    var backdrop = document.getElementById('theme-hex-backdrop');
    var toggle = document.getElementById('theme-toggle');
    var root = document.documentElement;

    var templateTile = document.createElement('div');
    templateTile.className = 'hex-tile';
    var hexPoly = '<svg viewBox="0 0 52 60" aria-hidden="true"><polygon points="26,0.5 51.5,15.2 51.5,44.8 26,59.5 0.5,44.8 0.5,15.2" vector-effect="non-scaling-stroke"/></svg>';
    templateTile.innerHTML =
      '<div class="hex-tile-inner">' +
        '<div class="hex-face hex-face-front">' + hexPoly + '</div>' +
        '<div class="hex-face hex-face-back">' + hexPoly + '</div>' +
      '</div>';

    function buildHexGrid() {
      if (!backdrop) return;
      var vw = window.innerWidth || 1440;
      var vh = window.innerHeight || 900;
      var colStep = 52;
      var rowStep = 45;
      var cols = Math.ceil(vw / colStep) + 2;
      var rows = Math.ceil(vh / rowStep) + 2;
      var maxDiag = Math.max(1, cols + rows);

      var frag = document.createDocumentFragment();
      for (var r = -1; r < rows; r++) {
        var offsetX = (Math.abs(r) % 2 === 1) ? (colStep / 2) : 0;
        for (var c = -1; c < cols; c++) {
          var tile = templateTile.cloneNode(true);
          if (((r + c) & 1) === 0) {
            tile.classList.add('is-alt');
          }
          tile.style.left = (c * colStep + offsetX - 26) + 'px';
          tile.style.top = (r * rowStep - 15) + 'px';

          var delay = Math.round(((r + 1 + c + 1) / maxDiag) * 220);
          tile.firstChild.style.setProperty('--hex-delay', Math.max(0, delay) + 'ms');
          frag.appendChild(tile);
        }
      }
      backdrop.innerHTML = '';
      backdrop.appendChild(frag);
    }

    function syncToggleUI(isDark) {
      if (!toggle) return;
      toggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
      var thumbIcon = toggle.querySelector('.theme-toggle-thumb .material-symbols-outlined');
      if (thumbIcon) {
        thumbIcon.textContent = isDark ? 'dark_mode' : 'light_mode';
      }
    }

    buildHexGrid();
    syncToggleUI(root.classList.contains('dark'));

    if (toggle) {
      toggle.addEventListener('click', function () {
        var nextDark = !root.classList.contains('dark');
        if (nextDark) {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }

        syncToggleUI(nextDark);
        try {
          localStorage.setItem('cis-theme', nextDark ? 'dark' : 'light');
        } catch (err) {}
      });
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildHexGrid, 180);
    });
  }

  /* 8. Scroll Progress, Header Elevation, Scroll-Spy, Reveals & Back-to-Top */
  function initScrollAndRevealAnimations() {
    var root = document.documentElement;
    var header = document.querySelector('header');
    var progressBar = document.getElementById('scroll-progress-bar');
    var backToTop = document.getElementById('back-to-top');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('header nav a[href^="#"]'));
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateScrollUI() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var progress = Math.min(1, Math.max(0, scrollTop / maxScroll));

      if (header) {
        if (scrollTop > 10) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
      }

      if (backToTop) {
        if (scrollTop > 420) {
          backToTop.classList.add('is-visible');
        } else {
          backToTop.classList.remove('is-visible');
        }
      }

      if (navLinks.length) {
        var currentId = '';
        navLinks.forEach(function (link) {
          var href = link.getAttribute('href');
          if (!href || href === '#top') return;
          var target = document.querySelector(href);
          if (target) {
            var rect = target.getBoundingClientRect();
            if (rect.top <= 160 && rect.bottom > 100) {
              currentId = href;
            }
          }
        });
        navLinks.forEach(function (link) {
          if (link.getAttribute('href') === currentId) {
            link.classList.add('is-nav-active', 'text-primary');
          } else {
            link.classList.remove('is-nav-active', 'text-primary');
          }
        });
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
    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }

    // Tag below-the-fold sections & cards for subtle staggered scroll reveals
    var revealTargets = [];
    document.querySelectorAll('main section:not(:first-child)').forEach(function (section) {
      var cards = section.querySelectorAll('[data-component-type="card"], .product-card, .process-card, details[data-faq-item]');
      if (cards.length) {
        cards.forEach(function (el, idx) {
          el.setAttribute('data-reveal', '');
          el.style.setProperty('--reveal-delay', Math.min(idx * 55, 220) + 'ms');
          revealTargets.push(el);
        });
      } else {
        section.setAttribute('data-reveal', '');
        revealTargets.push(section);
      }
    });

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach(function (el) {
        el.classList.add('is-revealed');
      });
      return;
    }

    root.classList.add('reveal-ready');
    function revealVisibleTargets() {
      revealTargets.forEach(function (el) {
        if (el.classList.contains('is-revealed')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.96) {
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
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    window.addEventListener('scroll', revealVisibleTargets, { passive: true });
    window.addEventListener('hashchange', function () {
      setTimeout(revealVisibleTargets, 120);
    });
  }

  /* 9. Mobile Touch-Hover Feedback (clean tactile feedback on touch devices without blue flash) */
  function initTouchHoverFeedback() {
    var selector = '.brand-logo-link, .theme-toggle-btn, [data-component-type="card"], [data-component-type="button"], .product-card, .process-card, .quick-pill, .filter-pill, .urgency-pill, .quote-trigger, .footer-hub-pill, .footer-link, .footer-contact-item, #back-to-top, .custom-dropdown-trigger';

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

  document.addEventListener('DOMContentLoaded', function () {
    initThemeAndHexBackdrop();
    initMobileNav();
    initHomepageInquiry();
    initRfqModal();
    initProductCatalog();
    initProcessStepTrack();
    initSmoothAccordions();
    initScrollAndRevealAnimations();
    initTouchHoverFeedback();
  });
})();
