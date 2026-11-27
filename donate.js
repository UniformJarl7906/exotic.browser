(function () {
  var dlg = document.getElementById('donate-dialog');
  if (!dlg || !dlg.showModal) return;
  var s1 = document.getElementById('donate-step-1'),
      s2 = document.getElementById('donate-step-2'),
      box = document.getElementById('gfm-opts'),
      built = false;
  function step(n) { s1.hidden = n !== 1; s2.hidden = n !== 2; }
  document.getElementById('donate-open').onclick = function () { step(1); dlg.showModal(); };
  document.getElementById('donate-close').onclick = function () { dlg.close(); };
  document.getElementById('donate-back').onclick = function () { step(1); };
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  document.getElementById('pick-gofundme').onclick = function () {
    step(2);
    if (built) return;
    built = true;
    box.appendChild(document.getElementById('gfm-template').content.cloneNode(true));
    var logo = document.querySelector('.wordmark img');
    box.querySelectorAll('.opt-logo').forEach(function (i) { if (logo) i.src = logo.src; });
    // The widget is only loaded now, after the visitor chose GoFundMe.
    var holder = box.querySelector('.gfm-frame');
    var f = document.createElement('iframe');
    f.src = holder.getAttribute('data-url');
    f.title = 'GoFundMe fundraiser';
    f.loading = 'lazy';
    f.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    holder.appendChild(f);
  };
})();
