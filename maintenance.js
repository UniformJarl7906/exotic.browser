// Maintenance mode — live check. Shows/hides a full-screen notice when toggled in the admin panel.
// Exposes window.exoticMT.show(data) / .hide() for previews. Set window.__exoticMT_noAuto = true
// before loading this script to disable the automatic polling (used by the admin page).
(function () {
  var BIN_ID = 'RH4ZGPe9uvxuI0';
  var POLL_MS = 10000;
  var ASSET = window.__exoticMT_base || '';
  var overlay = null;

  var css = ''
    + '.mt-overlay{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;background:radial-gradient(120% 120% at 50% 0%,#12365c 0%,#0b2340 55%,#081a30 100%);color:#dcecf9;font-family:Outfit,system-ui,sans-serif}'
    + '.mt-main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:40px 6vw;text-align:center}'
    + '.mt-logo{height:120px;width:auto;object-fit:contain;filter:drop-shadow(0 10px 30px rgba(41,168,216,.35));margin-bottom:8px}'
    + '.mt-eyebrow{font-family:Jost,sans-serif;letter-spacing:.45em;text-transform:lowercase;color:#8fd0f0;font-size:.85rem;margin:0}'
    + '.mt-title{font-size:clamp(1.7rem,5vw,2.6rem);font-weight:500;color:#fff;letter-spacing:-.01em;margin:0}'
    + '.mt-sub{max-width:520px;color:#9db8d0;font-size:1.05rem;line-height:1.7;margin:0}'
    + '.mt-custom{color:#8fd0f0!important}'
    + '.mt-foot{border-top:1px solid rgba(143,208,240,.18);padding:22px 5vw;display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;justify-content:space-between;font-size:.85rem;color:#9db8d0}'
    + '.mt-foot nav a{color:#9db8d0;margin-left:22px;transition:color .2s}'
    + '.mt-foot nav a:first-child{margin-left:0}'
    + '.mt-foot nav a:hover{color:#fff}'
    + '.mt-foot p{margin:0}'
    + '.mt-exit{position:fixed;right:18px;bottom:18px;z-index:100000;padding:9px 18px;border-radius:99px;border:1px solid rgba(143,208,240,.4);background:rgba(11,35,64,.85);color:#8fd0f0;font:500 .85rem Outfit,sans-serif;cursor:pointer}'
    + '.mt-exit:hover{background:rgba(41,168,216,.25)}';

  function build() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    overlay = document.createElement('div');
    overlay.id = 'mt-overlay';
    overlay.className = 'mt-overlay';
    overlay.innerHTML =
      '<main class="mt-main">'
      + '<img class="mt-logo" src="' + ASSET + 'logo.png" alt="exotic">'
      + '<p class="mt-eyebrow">maintenance</p>'
      + '<h1 class="mt-title">exotic is taking a short break</h1>'
      + '<p class="mt-sub">We are performing scheduled maintenance to make exotic better. Please check back soon.</p>'
      + '<p class="mt-sub mt-custom" id="mt-custom" hidden></p>'
      + '</main>'
      + '<footer class="mt-foot">'
      + '<nav>'
      + '<a href="https://discord.gg/aK3y3uQwfk" target="_blank" rel="noopener">Discord</a>'
      + '<a href="mailto:exotic.browser@protonmail.com">Contact</a>'
      + '</nav>'
      + '<p>\u00a9 <span class="mt-year"></span> exotic. Browse beyond ordinary.</p>'
      + '</footer>';
    overlay.querySelector('.mt-year').textContent = new Date().getFullYear();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function show(data, preview) {
    if (!overlay) build();
    var custom = overlay.querySelector('#mt-custom');
    if (data && data.message) {
      custom.textContent = data.message;
      custom.hidden = false;
    } else {
      custom.hidden = true;
      custom.textContent = '';
    }
    var old = document.getElementById('mt-exit');
    if (old) old.remove();
    if (preview) {
      var exit = document.createElement('button');
      exit.id = 'mt-exit';
      exit.className = 'mt-exit';
      exit.type = 'button';
      exit.textContent = 'Exit preview';
      exit.onclick = hide;
      document.body.appendChild(exit);
    }
    if (!overlay.isConnected) document.body.appendChild(overlay);
    notify();
  }

  function hide() {
    if (overlay && overlay.isConnected) overlay.remove();
    var exit = document.getElementById('mt-exit');
    if (exit) exit.remove();
    notify();
  }

  function notify() {
    if (typeof window.exoticMT_onChange === 'function') {
      window.exoticMT_onChange(!!(overlay && overlay.isConnected));
    }
  }

  window.exoticMT = { show: show, hide: hide };

  var isPreview = false;
  try { isPreview = new URLSearchParams(location.search).has('preview'); } catch (e) {}

  if (!window.__exoticMT_noAuto && !isPreview) {
    function apply(data) {
      var bypass = false;
      try { bypass = localStorage.getItem('exotic_mt_bypass') === '1'; } catch (e) {}
      if (data && data.maintenance === true && !bypass) show(data, false);
      else hide();
    }

    function check() {
      fetch('https://jsonstorage.com/' + BIN_ID + '?_=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(apply)
        .catch(function () { /* fail open — leave the page as is */ });
    }

    check();
    setInterval(check, POLL_MS);
    // Re-check instantly when the visitor returns to the tab.
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) check();
    });
    window.addEventListener('focus', check);
  }
})();
