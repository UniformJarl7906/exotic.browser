/* Clean addresses when the site is served over http(s), e.g. on GitHub Pages:
   /privacy instead of /privacy.html. Opening the files directly from a folder is left untouched. */
(function () {
  if (location.protocol.indexOf('http') !== 0) return;
  document.querySelectorAll('a[href="privacy.html"]').forEach(function (a) { a.setAttribute('href', 'privacy'); });
  document.querySelectorAll('a[href="index.html"]').forEach(function (a) { a.setAttribute('href', './'); });
  var clean = location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (clean !== location.pathname) history.replaceState(null, '', clean + location.search + location.hash);
})();
