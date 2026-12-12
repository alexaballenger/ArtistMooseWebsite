/* Artist Moose: images gently fade up as they scroll into view.
   Off when the visitor prefers reduced motion or the theme's "Reveal sections on scroll" setting is off. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SELECTOR = '#MainContent .am-media:not(.am-hero__media), #MainContent .am-reveal';
  var observer = new IntersectionObserver(function (entries) {
    var shown = entries.filter(function (e) { return e.isIntersecting; });
    shown.forEach(function (entry, i) {
      var el = entry.target;
      el.style.setProperty('--am-reveal-delay', Math.min(i, 5) * 90 + 'ms');
      el.classList.add('is-visible');
      observer.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  function init(root) {
    (root || document).querySelectorAll(SELECTOR).forEach(function (el) {
      if (el.classList.contains('is-visible') || el.dataset.amReveal) return;
      el.dataset.amReveal = '1';
      el.classList.add('am-reveal');
      observer.observe(el);
    });
    document.documentElement.classList.add('am-reveal-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
})();
