/**
 * StudentGuard UI Motion Engine
 * Lightweight, zero-dependency micro-interactions that respect reduced motion.
 */
(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Pointer-tracking Liquid Glass spotlight sheen
  function initGlassSpotlight() {
    if (prefersReduced) return;
    const selector = '.card, .stat-card, .bento-card, .report-tile, .quick-tile';
    document.addEventListener(
      'pointermove',
      function (e) {
        const el = e.target.closest(selector);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', e.clientX - rect.left + 'px');
        el.style.setProperty('--my', e.clientY - rect.top + 'px');
      },
      { passive: true }
    );
  }

  // 2. Smooth number count-up for hero KPI values
  function initCountUps() {
    const nodes = document.querySelectorAll('[data-countup]');
    if (!nodes.length) return;

    nodes.forEach(function (el) {
      const target = parseFloat(el.getAttribute('data-countup'));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';

      if (isNaN(target) || prefersReduced) {
        return;
      }

      const duration = 950;
      const startTime = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        // Ease-out quint
        const eased = 1 - Math.pow(1 - t, 5);
        const current = target * eased;
        const formatted =
          decimals > 0
            ? current.toFixed(decimals)
            : Math.round(current).toLocaleString();
        el.textContent = prefix + formatted + suffix;
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          const finalText =
            decimals > 0
              ? target.toFixed(decimals)
              : Math.round(target).toLocaleString();
          el.textContent = prefix + finalText + suffix;
        }
      }

      requestAnimationFrame(tick);
    });
  }

  // 3. Animate SVG circular progress rings
  function initProgressRings() {
    const rings = document.querySelectorAll('.ring-progress[data-ring-pct]');
    if (!rings.length) return;

    rings.forEach(function (circle) {
      const r = parseFloat(circle.getAttribute('r')) || 40;
      const circumference = 2 * Math.PI * r;
      const pct = Math.max(0, Math.min(100, parseFloat(circle.getAttribute('data-ring-pct')) || 0));
      const offset = circumference * (1 - pct / 100);

      circle.style.strokeDasharray = String(circumference);
      if (prefersReduced) {
        circle.style.strokeDashoffset = String(offset);
        return;
      }

      circle.style.strokeDashoffset = String(circumference);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          circle.style.strokeDashoffset = String(offset);
        });
      });
    });
  }

  // 4. Animate horizontal retention milestone fill bar
  function initMilestoneBars() {
    const fills = document.querySelectorAll('.milestone-fill[data-fill-pct]');
    if (!fills.length) return;

    fills.forEach(function (bar) {
      const pct = Math.max(0, Math.min(100, parseFloat(bar.getAttribute('data-fill-pct')) || 0));
      if (prefersReduced) {
        bar.style.width = pct + '%';
        return;
      }
      bar.style.width = '0%';
      setTimeout(function () {
        bar.style.width = pct + '%';
      }, 180);
    });
  }

  // 5. Scroll reveal for cards & sections
  function initScrollReveal() {
    const els = document.querySelectorAll('.motion-reveal');
    if (!els.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    els.forEach(function (el, idx) {
      el.style.transitionDelay = Math.min(idx * 45, 220) + 'ms';
      observer.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initGlassSpotlight();
    initCountUps();
    initProgressRings();
    initMilestoneBars();
    initScrollReveal();
  });
})();
