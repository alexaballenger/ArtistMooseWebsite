/* Artist Moose: page content gently fades up as it scrolls into view.
   Each heading, paragraph, button row, image, card and form fades on its own, with a small
   stagger between pieces that appear together. Off when the visitor prefers reduced motion
   or the theme's "Reveal sections on scroll" setting is off. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SCOPE = '#MainContent, .shopify-section-group-footer-group';
  var ATOMS = [
    'h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'form', 'hr',
    '.am-eyebrow', '.am-body', '.am-media', '.am-btn', '.am-btn-row', '.am-pill', '.am-pill-row',
    '.am-divider', '.am-quote', '.am-textlink', '.am-reveal', '.rte', '.card-wrapper',
    '.button', 'img', 'svg.placeholder-svg'
  ].join(',');
  /* Leave alone: the hero image (first screen), pieces the theme already animates, and anything inside
     drawers, menus, popups or other content that opens and closes. */
  var SKIP = '.am-hero__media, .scroll-trigger, details, dialog, .drawer, .modal, .facets-container, ' +
             'cart-drawer, .am-tabbar, .shopify-section-group-header-group, [aria-hidden="true"]';

  var observer = new IntersectionObserver(function (entries) {
    var shown = entries.filter(function (e) { return e.isIntersecting; });
    shown.sort(function (a, b) {
      return (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left);
    });
    shown.forEach(function (entry, i) {
      var el = entry.target;
      el.style.setProperty('--am-reveal-delay', Math.min(i, 6) * 80 + 'ms');
      el.classList.add('is-visible');
      observer.unobserve(el);
      /* Once settled, hand the element back to its own hover styles and transitions. */
      setTimeout(function () {
        el.classList.remove('am-reveal', 'is-visible');
        el.style.removeProperty('--am-reveal-delay');
      }, 1400);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });

  function init(root) {
    var scopes = root && root.matches && root.matches('.shopify-section') ? [root] : document.querySelectorAll(SCOPE);
    Array.prototype.forEach.call(scopes, function (scope) {
      scope.querySelectorAll(ATOMS).forEach(function (el) {
        if (el.dataset.amReveal) return;
        if (el.closest(SKIP)) return;
        /* Fade the outermost piece only, so nothing fades twice. */
        var parent = el.parentElement && el.parentElement.closest(ATOMS);
        if (parent && scope.contains(parent) && !parent.closest(SKIP)) return;
        el.dataset.amReveal = '1';
        el.classList.add('am-reveal');
        observer.observe(el);
      });
    });
    document.documentElement.classList.add('am-reveal-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
})();
