(function () {
  var nav = document.getElementById('nav'),
      menu = document.getElementById('menu'),
      burger = document.getElementById('burger');
  burger.onclick = function () {
    var o = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
  };
  menu.querySelectorAll('a').forEach(function (a) {
    a.onclick = function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); };
  });
  document.getElementById('yr').textContent = new Date().getFullYear();

  var from = [169, 205, 234], to = [8, 20, 38];
  function paint() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = Math.min(1, Math.max(0, window.scrollY / ((max * 0.55) || 1)));
    var c = from.map(function (v, i) { return Math.round(v + (to[i] - v) * p); });
    document.body.style.background = 'rgb(' + c.join(',') + ')';
    document.body.classList.toggle('dark', p > 0.5);
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }
  // Smooth-scroll to sections without putting #section in the address bar.
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', location.pathname + location.search);
  });
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.addEventListener('scroll', paint, { passive: true });
  paint();
})();
