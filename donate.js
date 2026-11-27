(function () {
  var dlg = document.getElementById('donate-dialog');
  if (!dlg || !dlg.showModal) return;
  var s1 = document.getElementById('donate-step-1');
  var s2 = document.getElementById('donate-step-2');

  function step(n) {
    s1.hidden = n !== 1;
    s2.hidden = n !== 2;
  }

  document.getElementById('donate-open').onclick = function () {
    step(1);
    dlg.showModal();
  };
  document.getElementById('donate-close').onclick = function () { dlg.close(); };
  document.getElementById('donate-back').onclick = function () { step(1); };
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) dlg.close();
  });
  document.getElementById('pick-gofundme').onclick = function () { step(2); };
})();
