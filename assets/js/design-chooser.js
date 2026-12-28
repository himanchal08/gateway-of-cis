/* Gateway of CIS — Self-Contained Client Design Chooser HUD */
(function () {
  'use strict';

  function mountDesignChooser() {
    var engine = globalThis.CISDesignEngine;
    if (!engine || document.getElementById('design-chooser-root')) return;

    var hudHidden = false;
    try {
      hudHidden = sessionStorage.getItem('cis-hud-hidden') === '1';
    } catch (err) {}

    var container = document.createElement('div');
    container.id = 'design-chooser-root';

    var panel = document.createElement('div');
    panel.id = 'design-chooser-panel';
    panel.className = 'gcis-hud-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Design Preview Switcher');

    /* Header: Light/Dark Switch + Hide + Close */
    var header = document.createElement('div');
    header.className = 'gcis-hud-header';

    var modeGroup = document.createElement('div');
    modeGroup.className = 'gcis-hud-mode-group';
    modeGroup.setAttribute('role', 'group');
    modeGroup.setAttribute('aria-label', 'Color Mode');

    var lightBtn = document.createElement('button');
    lightBtn.type = 'button';
    lightBtn.className = 'gcis-hud-mode-btn';
    lightBtn.textContent = 'Light';

    var darkBtn = document.createElement('button');
    darkBtn.type = 'button';
    darkBtn.className = 'gcis-hud-mode-btn';
    darkBtn.textContent = 'Dark';

    modeGroup.appendChild(lightBtn);
    modeGroup.appendChild(darkBtn);

    var actions = document.createElement('div');
    actions.className = 'gcis-hud-actions';

    var hideBtn = document.createElement('button');
    hideBtn.type = 'button';
    hideBtn.className = 'gcis-hud-action-btn';
    hideBtn.textContent = 'Hide';

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'gcis-hud-action-btn';
    closeBtn.setAttribute('aria-label', 'Collapse Design Chooser');
    closeBtn.textContent = '\u2715';

    actions.appendChild(hideBtn);
    actions.appendChild(closeBtn);
    header.appendChild(modeGroup);
    header.appendChild(actions);
    panel.appendChild(header);

    /* 2-Column 8-Design Grid */
    var grid = document.createElement('div');
    grid.className = 'gcis-hud-grid';
    panel.appendChild(grid);

    engine.DESIGNS.forEach(function (d) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gcis-hud-option';
      btn.setAttribute('data-design-choice', d.id);

      var top = document.createElement('span');
      top.className = 'gcis-hud-option-top';

      var dots = document.createElement('span');
      dots.className = 'gcis-hud-dots';
      var dot1 = document.createElement('span');
      dot1.className = 'gcis-hud-dot';
      dot1.style.backgroundColor = d.swatches[0];
      var dot2 = document.createElement('span');
      dot2.className = 'gcis-hud-dot';
      dot2.style.backgroundColor = d.swatches[1];
      dots.appendChild(dot1);
      dots.appendChild(dot2);

      var tag = document.createElement('span');
      tag.className = 'gcis-hud-tag';
      tag.textContent = d.tag;

      top.appendChild(dots);
      top.appendChild(tag);

      var name = document.createElement('span');
      name.className = 'gcis-hud-name';
      name.textContent = d.name;

      btn.appendChild(top);
      btn.appendChild(name);
      btn.addEventListener('click', function () {
        engine.setDesign(d.id, { autoMode: true });
      });

      grid.appendChild(btn);
    });

    /* Client Review Caption + Keyboard Shortcut Legend */
    var footer = document.createElement('div');
    footer.className = 'gcis-hud-footer';
    footer.innerHTML =
      '<span>Client Review Mode — removed before production launch.</span>' +
      '<span style="opacity:0.75;white-space:nowrap;">[ ] \u00B7 D</span>';
    panel.appendChild(footer);

    /* Collapsed Trigger Pill */
    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'design-chooser-trigger';
    trigger.className = 'gcis-hud-pill';
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'design-chooser-panel');
    trigger.innerHTML =
      '<span class="gcis-hud-dots" aria-hidden="true">' +
      '  <span class="gcis-hud-dot" id="gcis-hud-s1"></span>' +
      '  <span class="gcis-hud-dot" id="gcis-hud-s2"></span>' +
      '</span>' +
      '<span>Design Preview \u00B7 8 Styles</span>';

    var restoreBtn = document.createElement('button');
    restoreBtn.type = 'button';
    restoreBtn.id = 'design-chooser-restore';
    restoreBtn.className = 'gcis-hud-restore';
    restoreBtn.textContent = 'Preview Styles';
    restoreBtn.hidden = !hudHidden;

    if (hudHidden) {
      trigger.hidden = true;
    }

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

    function syncHUD() {
      var design = engine.getDesign();
      var mode = engine.getMode();
      var meta = engine.getDesignMeta(design);

      var s1 = document.getElementById('gcis-hud-s1');
      var s2 = document.getElementById('gcis-hud-s2');
      if (s1) s1.style.backgroundColor = meta.swatches[0];
      if (s2) s2.style.backgroundColor = meta.swatches[1];

      lightBtn.classList.toggle('is-active', mode === 'light');
      darkBtn.classList.toggle('is-active', mode === 'dark');

      Array.prototype.forEach.call(grid.querySelectorAll('.gcis-hud-option'), function (card) {
        var isSel = card.getAttribute('data-design-choice') === design;
        card.classList.toggle('is-active', isSel);
        card.setAttribute('aria-pressed', isSel ? 'true' : 'false');
      });
    }

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (panel.hidden || !panel.classList.contains('is-open')) {
        openPanel();
      } else {
        closePanel();
      }
    });

    closeBtn.addEventListener('click', closePanel);

    hideBtn.addEventListener('click', function () {
      closePanel();
      trigger.hidden = true;
      restoreBtn.hidden = false;
      try { sessionStorage.setItem('cis-hud-hidden', '1'); } catch (err) {}
    });

    restoreBtn.addEventListener('click', function () {
      restoreBtn.hidden = true;
      trigger.hidden = false;
      try { sessionStorage.setItem('cis-hud-hidden', '0'); } catch (err) {}
      openPanel();
    });

    lightBtn.addEventListener('click', function () {
      if (engine.getMode() !== 'light') engine.setMode('light', { originEl: lightBtn });
    });

    darkBtn.addEventListener('click', function () {
      if (engine.getMode() !== 'dark') engine.setMode('dark', { originEl: darkBtn });
    });

    document.addEventListener('click', function (e) {
      if (!panel.hidden && !container.contains(e.target)) {
        closePanel();
      }
    });

    document.addEventListener('keydown', function (e) {
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      var isEditable = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);
      if (e.key === 'Escape' && !panel.hidden) {
        closePanel();
        return;
      }
      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '[') {
        e.preventDefault();
        engine.cycleDesign(-1);
      } else if (e.key === ']') {
        e.preventDefault();
        engine.cycleDesign(1);
      } else if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        engine.toggleMode(trigger.hidden ? null : trigger);
      }
    });

    engine.subscribe(syncHUD);

    container.appendChild(panel);
    container.appendChild(trigger);
    container.appendChild(restoreBtn);
    document.body.appendChild(container);
    syncHUD();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountDesignChooser);
  } else {
    mountDesignChooser();
  }
})();
