/* Gateway of CIS | Multi-Plane 2.5D Product Stage Depth & Continuous Pointer Relief */
(function () {
  'use strict';

  function initProduct25DStages() {
    var stages = document.querySelectorAll('.product-stage');
    if (!stages.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    stages.forEach(function (stage) {
      var figure = stage.querySelector('.product-cutout-figure');
      var hover3d = stage.querySelector('.hover-3d');
      if (!figure || !hover3d) return;

      /* Inject physical 2.5D Plane 1 (counter-moving ground contact shadow) & Plane 2 (turntable pedestal ring) */
      if (!stage.querySelector('.product-floor-shadow')) {
        var floorShadow = document.createElement('span');
        floorShadow.className = 'product-floor-shadow';
        floorShadow.setAttribute('aria-hidden', 'true');
        stage.insertBefore(floorShadow, hover3d);
      }

      if (!stage.querySelector('.product-depth-pedestal')) {
        var pedestal = document.createElement('span');
        pedestal.className = 'product-depth-pedestal';
        pedestal.setAttribute('aria-hidden', 'true');
        stage.insertBefore(pedestal, hover3d);
      }

      if (reducedMotion || !finePointer) return;

      var rafId = null;
      var targetNx = 0;
      var targetNy = 0;

      function applyDepthFrame() {
        rafId = null;
        var rx = (-targetNy * 11).toFixed(2) + 'deg';
        var ry = (targetNx * 13).toFixed(2) + 'deg';
        stage.style.setProperty('--px', targetNx.toFixed(3));
        stage.style.setProperty('--py', targetNy.toFixed(3));
        stage.style.setProperty('--lift', '1');
        figure.style.setProperty('--rx', rx);
        figure.style.setProperty('--ry', ry);
        figure.style.setProperty('--s', '1.045');
      }

      stage.addEventListener('pointerenter', function () {
        stage.classList.add('is-pointer-active');
        hover3d.classList.add('is-pointer-active');
      });

      stage.addEventListener('pointermove', function (e) {
        var rect = stage.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        targetNx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
        targetNy = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
        if (!rafId) {
          rafId = requestAnimationFrame(applyDepthFrame);
        }
      }, { passive: true });

      stage.addEventListener('pointerleave', function () {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        stage.classList.remove('is-pointer-active');
        hover3d.classList.remove('is-pointer-active');
        stage.style.removeProperty('--px');
        stage.style.removeProperty('--py');
        stage.style.removeProperty('--lift');
        figure.style.removeProperty('--rx');
        figure.style.removeProperty('--ry');
        figure.style.removeProperty('--s');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProduct25DStages);
  } else {
    initProduct25DStages();
  }
})();
