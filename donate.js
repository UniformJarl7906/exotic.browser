(function () {
  var dlg = document.getElementById('donate-dialog');
  if (!dlg || !dlg.showModal) return;
  document.getElementById('donate-open').onclick = function () { dlg.showModal(); };
  document.getElementById('donate-close').onclick = function () { dlg.close(); };
  document.getElementById('pick-gofundme').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
