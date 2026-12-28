/* Gateway of CIS | Multi-Design Lifecycle Engine (mount / cleanup + URL/storage sync + zero leaks) */
(function () {
  'use strict';

  var DESIGNS = [
    {
      id: 'bento',
      name: 'Modern Bento',
      tag: 'Swiss',
      swatches: ['#0C3C3C', '#B4843C'],
      variants: { hero: 'split-bento', verticals: 'grid-bento', shelf: 'card-grid', footer: 'wordmark' }
    },
    {
      id: 'editorial',
      name: 'Expressive Editorial',
      tag: 'Print',
      swatches: ['#5A2128', '#B4843C'],
      variants: { hero: 'editorial-lead', verticals: 'ruled-magazine', shelf: 'catalog-sheet', footer: 'colophon' }
    },
    {
      id: 'glass',
      name: 'Liquid Glass',
      tag: 'Prism',
      swatches: ['#0C3C3C', '#9CB4B4'],
      variants: { hero: 'frosted-stage', verticals: 'glass-tiles', shelf: 'frosted-shelf', footer: 'prism-base' }
    },
    {
      id: 'tactile',
      name: 'Tactile UI',
      tag: 'Skeuo',
      swatches: ['#145252', '#B4843C'],
      variants: { hero: 'hardware-deck', verticals: 'bevel-modules', shelf: 'tactile-trays', footer: 'chassis' }
    },
    {
      id: 'kinetic',
      name: 'Kinetic Typography',
      tag: 'Motion',
      swatches: ['#9C2D1B', '#0C3C3C'],
      variants: { hero: 'kinetic-headline', verticals: 'type-blocks', shelf: 'type-spec', footer: 'monumental' }
    },
    {
      id: 'noir',
      name: 'Dark Tech Noir',
      tag: 'Noir',
      swatches: ['#072B2B', '#CCA860'],
      preferDark: true,
      variants: { hero: 'telemetry-hud', verticals: 'terminal-grid', shelf: 'noir-manifest', footer: 'radar' }
    },
    {
      id: 'brutal',
      name: 'Neo-Brutalism',
      tag: 'Ink',
      swatches: ['#121616', '#CCA860'],
      variants: { hero: 'poster-block', verticals: 'hard-offset', shelf: 'stamp-grid', footer: 'block-stamp' }
    },
    {
      id: 'organic',
      name: 'Organic Minimalism',
      tag: 'Calm',
      swatches: ['#2F5246', '#B4843C'],
      variants: { hero: 'soft-meadow', verticals: 'pebble-cards', shelf: 'linen-shelf', footer: 'earth-band' }
    }
  ];

  var LEGACY_MAP = {
    'modern-bento': 'bento',
    'expressive-editorial': 'editorial',
    'liquid-glass': 'glass',
    'tactile-ui': 'tactile',
    'kinetic-type': 'kinetic',
    'dark-tech-noir': 'noir',
    'neo-brutalism': 'brutal',
    'organic-minimalism': 'organic'
  };

  var VALID_IDS = DESIGNS.map(function (d) { return d.id; });
  var subscribers = [];
  var themeHandlers = {};

  /* Active Lifecycle Tracking (Guarantees Zero Listener / Observer / rAF Leaks Across Switches) */
  var activeScope = {
    design: null,
    mode: null,
    listeners: [],
    observers: [],
    rafIds: [],
    cleanups: []
  };

  function normalizeDesignId(raw) {
    if (!raw) return 'bento';
    var key = String(raw).toLowerCase().trim();
    if (LEGACY_MAP[key]) key = LEGACY_MAP[key];
    return VALID_IDS.indexOf(key) !== -1 ? key : 'bento';
  }

  function normalizeMode(raw, designId) {
    if (raw === 'dark' || raw === 'light') return raw;
    return designId === 'noir' ? 'dark' : 'light';
  }

  function getDesignMeta(id) {
    var norm = normalizeDesignId(id);
    for (var i = 0; i < DESIGNS.length; i++) {
      if (DESIGNS[i].id === norm) return DESIGNS[i];
    }
    return DESIGNS[0];
  }

  function getDesign() {
    return normalizeDesignId(document.documentElement.getAttribute('data-design'));
  }

  function getMode() {
    var root = document.documentElement;
    var attr = root.getAttribute('data-mode');
    if (attr === 'dark' || attr === 'light') return attr;
    return root.classList.contains('dark') ? 'dark' : 'light';
  }

  function syncUrlParams(designId, mode) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('design', designId);
      url.searchParams.set('mode', mode);
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (err) {}
  }

  /* Tear down any active design-specific listeners, IntersectionObservers, and rAF loops */
  function cleanup() {
    activeScope.listeners.forEach(function (item) {
      try {
        item.target.removeEventListener(item.type, item.handler, item.options);
      } catch (err) {}
    });
    activeScope.observers.forEach(function (obs) {
      try { obs.disconnect(); } catch (err) {}
    });
    activeScope.rafIds.forEach(function (id) {
      try { cancelAnimationFrame(id); } catch (err) {}
    });
    activeScope.cleanups.forEach(function (fn) {
      try { fn(); } catch (err) {}
    });
    activeScope.listeners = [];
    activeScope.observers = [];
    activeScope.rafIds = [];
    activeScope.cleanups = [];
  }

  function createRuntimeContext(designId, mode) {
    return {
      design: designId,
      mode: mode,
      reducedMotion: function () {
        return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      },
      registerListener: function (target, type, handler, options) {
        if (!target || !type || !handler) return;
        target.addEventListener(type, handler, options);
        activeScope.listeners.push({ target: target, type: type, handler: handler, options: options });
      },
      registerObserver: function (observer) {
        if (observer) activeScope.observers.push(observer);
        return observer;
      },
      registerRaf: function (id) {
        if (id) activeScope.rafIds.push(id);
        return id;
      },
      onCleanup: function (fn) {
        if (typeof fn === 'function') activeScope.cleanups.push(fn);
      }
    };
  }

  function mount(designId, mode) {
    cleanup();
    activeScope.design = designId;
    activeScope.mode = mode;

    var handler = themeHandlers[designId];
    if (handler && typeof handler.mount === 'function') {
      var ctx = createRuntimeContext(designId, mode);
      try {
        var extraCleanup = handler.mount(ctx);
        if (typeof extraCleanup === 'function') {
          activeScope.cleanups.push(extraCleanup);
        }
      } catch (err) {}
    }
  }

  function registerDesignLifecycle(designId, handler) {
    themeHandlers[normalizeDesignId(designId)] = handler || {};
    if (document.readyState !== 'loading' && getDesign() === normalizeDesignId(designId)) {
      mount(getDesign(), getMode());
    }
  }

  function emitChange() {
    var state = {
      design: getDesign(),
      mode: getMode(),
      meta: getDesignMeta(getDesign())
    };
    document.dispatchEvent(new CustomEvent('cis:design-changed', { detail: state }));
    subscribers.forEach(function (fn) {
      try { fn(state); } catch (err) {}
    });
  }

  function setMode(nextMode, options) {
    var opts = options || {};
    var normalized = nextMode === 'dark' ? 'dark' : 'light';
    var root = document.documentElement;
    root.setAttribute('data-mode', normalized);

    try {
      localStorage.setItem('cis-mode', normalized);
      localStorage.setItem('cis-theme', normalized);
    } catch (err) {}

    if (opts.syncUrl !== false) {
      syncUrlParams(getDesign(), normalized);
    }

    document.dispatchEvent(new CustomEvent('cis:set-theme', {
      detail: {
        dark: normalized === 'dark',
        originEl: opts.originEl || null,
        instant: opts.instant !== false && !opts.originEl
      }
    }));

    mount(getDesign(), normalized);
    emitChange();
    return normalized;
  }

  function setDesign(nextId, options) {
    var opts = options || {};
    var id = normalizeDesignId(nextId);
    var prevDesign = getDesign();
    var root = document.documentElement;
    root.setAttribute('data-design', id);

    try {
      localStorage.setItem('cis-design', id);
    } catch (err) {}

    if (opts.autoMode !== false && id === 'noir' && prevDesign !== 'noir' && getMode() !== 'dark') {
      root.setAttribute('data-mode', 'dark');
      try {
        localStorage.setItem('cis-mode', 'dark');
        localStorage.setItem('cis-theme', 'dark');
      } catch (err) {}
      document.dispatchEvent(new CustomEvent('cis:set-theme', { detail: { dark: true, instant: true } }));
    }

    if (opts.syncUrl !== false) {
      syncUrlParams(id, getMode());
    }

    mount(id, getMode());
    emitChange();
    return id;
  }

  function toggleMode(originEl) {
    return setMode(getMode() === 'dark' ? 'light' : 'dark', {
      originEl: originEl || null,
      instant: !originEl
    });
  }

  function cycleDesign(delta) {
    var currentIdx = VALID_IDS.indexOf(getDesign());
    var nextIdx = (currentIdx + delta + VALID_IDS.length) % VALID_IDS.length;
    return setDesign(VALID_IDS[nextIdx], { autoMode: true });
  }

  function getLayoutVariant(sectionKey) {
    var meta = getDesignMeta(getDesign());
    return meta.variants[sectionKey] || 'default';
  }

  function subscribe(fn) {
    if (typeof fn === 'function') subscribers.push(fn);
    return function () {
      subscribers = subscribers.filter(function (f) { return f !== fn; });
    };
  }

  /* Preserve active ?design=...&mode=... seamlessly across multi-page internal navigation */
  function bindInternalLinkPersistence() {
    document.addEventListener('click', function (e) {
      var anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!anchor || anchor.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.charAt(0) === '#' || /^(https?:|mailto:|tel:)/i.test(rawHref)) return;
      if (rawHref.indexOf('.html') === -1) return;

      try {
        var targetUrl = new URL(rawHref, window.location.href);
        if (targetUrl.origin !== window.location.origin) return;
        targetUrl.searchParams.set('design', getDesign());
        targetUrl.searchParams.set('mode', getMode());
        anchor.setAttribute('href', targetUrl.pathname + targetUrl.search + targetUrl.hash);
      } catch (err) {}
    });
  }

  function init() {
    var root = document.documentElement;
    var design = getDesign();
    var mode = getMode();

    try {
      localStorage.setItem('cis-design', design);
      localStorage.setItem('cis-mode', mode);
      localStorage.setItem('cis-theme', mode);
    } catch (err) {}

    syncUrlParams(design, mode);
    bindInternalLinkPersistence();

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        mount(getDesign(), getMode());
      });
    } else {
      mount(design, mode);
    }

    document.addEventListener('cis:theme-changed', function (e) {
      var isDark = !!(e && e.detail && e.detail.dark);
      var m = isDark ? 'dark' : 'light';
      if (root.getAttribute('data-mode') !== m) {
        root.setAttribute('data-mode', m);
        syncUrlParams(getDesign(), m);
        mount(getDesign(), m);
      }
      emitChange();
    });
  }

  globalThis.CISDesignEngine = {
    DESIGNS: DESIGNS,
    getDesign: getDesign,
    getMode: getMode,
    getDesignMeta: getDesignMeta,
    getLayoutVariant: getLayoutVariant,
    setDesign: setDesign,
    setMode: setMode,
    toggleMode: toggleMode,
    cycleDesign: cycleDesign,
    mount: mount,
    cleanup: cleanup,
    registerDesign: registerDesignLifecycle,
    subscribe: subscribe
  };

  init();
})();
