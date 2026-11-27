(function () {
  var KEY = 'exotic-notice';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}
  var onPolicy = /privacy(\.html)?\/?$/.test(location.pathname);
  var bar = document.createElement('div');
  bar.className = 'consent';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', 'Cookie notice');
  bar.innerHTML =
    '<p><strong>Your privacy matters.</strong> exotic uses no tracking, analytics or advertising cookies. ' +
    'This notice only saves your choice in your browser’s local storage so it isn’t shown again.</p>' +
    '<div class="consent-btns">' +
    (onPolicy ? '' : '<a class="btn ghost" href="' + (location.protocol.indexOf('http') === 0 ? 'privacy' : 'privacy.html') + '">Privacy Policy</a>') +
    '<button class="btn primary" type="button">Accept</button></div>';
  bar.querySelector('button').onclick = function () {
    try { localStorage.setItem(KEY, 'accepted'); } catch (e) {}
    bar.classList.add('hide');
    setTimeout(function () { bar.remove(); }, 600);
  };
  document.body.appendChild(bar);
})();
