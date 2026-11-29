// Mobile menu toggle and language memory.
(function () {
  var hd = document.querySelector('.hd');
  var btn = document.querySelector('.menu-btn');
  if (hd && btn) {
    btn.addEventListener('click', function () {
      var open = hd.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.lang a').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('ve-lang', a.getAttribute('data-lang')); } catch (e) {}
    });
  });
})();

// Visit counter (home page only). Stays hidden if the counter service does not answer.
(function () {
  var box = document.getElementById('vc');
  if (!box || !window.fetch) return;
  fetch(box.getAttribute('data-src'))
    .then(function (r) { if (!r.ok) throw r; return r.json(); })
    .then(function (d) {
      if (!d || !d.count) return;
      document.getElementById('vc-n').textContent = d.count;
      box.hidden = false;
    })
    .catch(function () {});
})();
