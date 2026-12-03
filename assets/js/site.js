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
  // Ver 1.9: phone menu row. If it is wider than the screen, show the current
  // page's item and fade the right edge while more items are hidden.
  var nav = document.querySelector('.nav');
  if (nav) {
    var mark = function () {
      var wide = nav.scrollWidth > nav.clientWidth + 2;
      nav.classList.toggle('more', wide && nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4);
      nav.classList.toggle('more-l', wide && nav.scrollLeft > 4);
    };
    var cur = nav.querySelector('[aria-current="page"]');
    if (cur && nav.scrollWidth > nav.clientWidth + 2) {
      nav.scrollLeft = Math.max(0, (cur.offsetLeft - nav.offsetLeft) - (nav.clientWidth - cur.offsetWidth) / 2);
    }
    mark();
    nav.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('resize', mark);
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
