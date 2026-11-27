// Maintenance mode check — shows a full-screen notice when enabled via the admin panel.
(function () {
  var BIN_ID = 'RH4ZGPe9uvxuI0';
  var URL = 'https://jsonstorage.com/' + BIN_ID + '?_=' + Date.now();

  var css = ''
    + '.mt-overlay{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:24px;text-align:center;color:#dcecf9;background:radial-gradient(120% 120% at 50% 0%,#12365c 0%,#0b2340 55%,#081a30 100%);font-family:Outfit,system-ui,sans-serif}'
    + '.mt-overlay img{height:110px;width:auto;object-fit:contain;filter:drop-shadow(0 10px 30px rgba(41,168,216,.35))}'
    + '.mt-eyebrow{font-family:Jost,sans-serif;letter-spacing:.45em;text-transform:lowercase;color:#8fd0f0;font-size:.85rem}'
    + '.mt-title{font-size:clamp(1.7rem,5vw,2.6rem);font-weight:500;color:#fff;letter-spacing:-.01em}'
    + '.mt-sub{max-width:520px;color:#9db8d0;font-size:1.05rem;line-height:1.7}'
    + '.mt-bar{width:min(420px,80%);height:4px;border-radius:99px;background:rgba(143,208,240,.18);overflow:hidden}'
    + '.mt-bar i{display:block;height:100%;width:40%;border-radius:99px;background:linear-gradient(90deg,#8fd0f0,#29a8d8);animation:mt-slide 1.4s ease-in-out infinite}'
    + '@keyframes mt-slide{0%{transform:translateX(-100%)}100%{transform:translateX(350%)}}'
    + '@media(prefers-reduced-motion:reduce){.mt-bar i{animation:none;width:100%}}';

  function show(data) {
    if (document.getElementById('mt-overlay')) return;
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var el = document.createElement('div');
    el.id = 'mt-overlay';
    el.className = 'mt-overlay';
    el.innerHTML =
      '<img src="logo.png" alt="exotic">'
      + '<p class="mt-eyebrow">maintenance</p>'
      + '<h1 class="mt-title">exotic is taking a short break</h1>'
      + '<p class="mt-sub">We are performing scheduled maintenance to make exotic better. '
      + 'Please check back soon.</p>'
      + (data && data.message ? '<p class="mt-sub" style="color:#8fd0f0">' + escapeHtml(data.message) + '</p>' : '')
      + '<div class="mt-bar"><i></i></div>';
    document.body.appendChild(el);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  fetch(URL).then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) { if (data && data.maintenance === true) show(data); })
    .catch(function () { /* fail open — show the site normally */ });
})();
