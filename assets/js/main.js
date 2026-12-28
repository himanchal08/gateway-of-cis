(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer Toggle */
  function initMobileNav() {
    var toggle = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!toggle || !drawer) return;

    var icon = toggle.querySelector('.material-symbols-outlined');

    function setOpen(isOpen) {
      drawer.hidden = !isOpen;
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (icon) {
        icon.textContent = isOpen ? 'close' : 'menu';
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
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

  /* 3. B2B RFQ Modal Controller (Shared across Product Shelf & Modal Component) */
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

    function openModal(productName, specsText) {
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
        if (modalClose) {
          modalClose.focus();
        }
      }
    }

    function closeModal() {
      if (modalBackdrop) {
        modalBackdrop.hidden = true;
        document.body.style.overflow = '';
      }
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

  /* 4. Product Shelf Filtering, Search & Query-Param Category Activation */
  function initProductCatalog() {
    var grid = document.getElementById('product-grid');
    if (!grid) return;

    var pills = document.querySelectorAll('.filter-pill');
    var cards = document.querySelectorAll('.product-card');
    var searchForm = document.getElementById('catalog-search-form');
    var searchInput = document.getElementById('catalog-search-input');
    var certSelect = document.getElementById('filter-cert');
    var emptyState = document.getElementById('catalog-empty');
    var resetBtn = document.getElementById('reset-filters-btn');
    var activeCat = 'all';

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
      var cert = certSelect ? certSelect.value : 'all';
      var visibleCount = 0;

      cards.forEach(function (card) {
        var cats = card.getAttribute('data-cat') || '';
        var cardCert = card.getAttribute('data-cert') || '';
        var searchBlob = (card.getAttribute('data-search') || '').toLowerCase();

        var matchCat = activeCat === 'all' || cats.indexOf(activeCat) !== -1;
        var matchCert = cert === 'all' || cardCert === cert;
        var matchSearch = !query || searchBlob.indexOf(query) !== -1;

        if (matchCat && matchCert && matchSearch) {
          card.hidden = false;
          visibleCount++;
        } else {
          card.hidden = true;
        }
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    }

    // Apply URL query param (?category=pharma|nutra|spices|fmcg|industrial)
    var params = new URLSearchParams(window.location.search);
    var urlCat = params.get('category');
    if (urlCat) {
      setActivePill(urlCat);
      applyFilters();
    }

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
    if (certSelect) {
      certSelect.addEventListener('change', applyFilters);
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        if (certSelect) certSelect.value = 'all';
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

    // Initial positioning without visible jump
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
    var items = Array.prototype.slice.call(document.querySelectorAll('details[name="faq-cis"]'));
    if (!items.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateClose(details) {
      var content = details.querySelector('.faq-content');
      if (!details.open) return;
      if (!content || reducedMotion) {
        details.open = false;
        return;
      }

      if (details._faqTimer) clearTimeout(details._faqTimer);
      content.style.height = content.scrollHeight + 'px';
      content.style.opacity = '1';
      content.getBoundingClientRect();

      requestAnimationFrame(function () {
        content.style.height = '0px';
        content.style.opacity = '0';
      });

      details._faqTimer = setTimeout(function () {
        details.open = false;
        content.style.height = '';
        content.style.opacity = '';
      }, 290);
    }

    function animateOpen(details) {
      var content = details.querySelector('.faq-content');
      if (!content || reducedMotion) {
        details.open = true;
        return;
      }

      if (details._faqTimer) clearTimeout(details._faqTimer);
      details.open = true;
      var targetHeight = content.scrollHeight;
      content.style.height = '0px';
      content.style.opacity = '0';
      content.getBoundingClientRect();

      requestAnimationFrame(function () {
        content.style.height = targetHeight + 'px';
        content.style.opacity = '1';
      });

      details._faqTimer = setTimeout(function () {
        content.style.height = '';
        content.style.opacity = '';
      }, 290);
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

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initHomepageInquiry();
    initRfqModal();
    initProductCatalog();
    initProcessStepTrack();
    initSmoothAccordions();
  });
})();
