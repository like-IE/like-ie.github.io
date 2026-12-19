/*! like-IE browser detection
 * Detects Internet Explorer (Trident engine) and sends those visitors to the
 * IE-only "not supported" notice. Escape hatch: append ?noredirect=1
 * Works in IE5-11 (plain ES3, no arrow functions, no const/let).
 */
(function () {
  if (/[?&]noredirect=1(&|$)/.test(location.search)) return;

  var ua = navigator.userAgent || '';
  var isIE = /MSIE\s\d|Trident\//.test(ua) || !!window.MSInputMethodContext && !!document.documentMode;

  if (!isIE) return;

  // Do not redirect inside the IE-only pages.
  var path = location.pathname.toLowerCase();
  var file = path.substring(path.lastIndexOf('/') + 1);
  if (file === 'ie-not-supported.html' || file === 'ie.html') return;

  var target = 'ie-not-supported.html';
  // preserve path under a hash so the user can see where they were headed
  location.replace(target);
})();
