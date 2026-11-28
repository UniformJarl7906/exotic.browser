(function () {
  var dlg = document.getElementById('donate-dialog');
  if (!dlg || !dlg.showModal) return;
  document.getElementById('donate-open').onclick = function () { dlg.showModal(); };
  document.getElementById('donate-close').onclick = function () { dlg.close(); };
  document.getElementById('pick-gofundme').addEventListener('click', function () { dlg.close(); });
  var ltcBtn = document.getElementById('pick-ltc'),
      ltcBox = document.getElementById('ltc-box'),
      ltcAddr = document.getElementById('ltc-addr'),
      ltcCopied = document.getElementById('ltc-copied'),
      donateHint = document.getElementById('donate-hint');
  function copyLtc() {
    var text = ltcAddr.textContent.trim();
    function done() {
      ltcCopied.hidden = false;
      setTimeout(function () { ltcCopied.hidden = true; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove(); done();
    }
  }
  ltcBtn.addEventListener('click', function () {
    ltcBox.hidden = !ltcBox.hidden;
    donateHint.textContent = ltcBox.hidden
      ? 'Opens our fundraiser on GoFundMe in a new tab.'
      : 'Litecoin donations — copy the address below into your wallet.';
    if (!ltcBox.hidden) copyLtc();
  });
  ltcAddr.addEventListener('click', copyLtc);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
