// Menu mobile
(function () {
  var b = document.getElementById('burger'), m = document.getElementById('menu');
  if (b && m) b.addEventListener('click', function () {
    var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
})();

// Carte réseau interactive (accueil)
(function () {
  var info = document.getElementById('mapinfo');
  if (!info) return;
  var def = info.innerHTML;
  document.querySelectorAll('.map .node').forEach(function (n) {
    function show() {
      document.querySelectorAll('.map .node.on').forEach(function (x) { x.classList.remove('on'); });
      n.classList.add('on');
      info.innerHTML = '<b>' + n.dataset.name + '</b> — ' + n.dataset.role;
    }
    n.addEventListener('mouseenter', show);
    n.addEventListener('focus', show);
    n.addEventListener('click', show);
  });
  var svg = document.querySelector('.map svg');
  if (svg) svg.addEventListener('mouseleave', function () {
    document.querySelectorAll('.map .node.on').forEach(function (x) { x.classList.remove('on'); });
    info.innerHTML = def;
  });
})();

// Filtres projets
(function () {
  var btns = document.querySelectorAll('.filters button');
  if (!btns.length) return;
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      var f = b.dataset.f;
      document.querySelectorAll('.pcard').forEach(function (c) {
        c.hidden = !(f === 'all' || c.dataset.cat === f);
      });
    });
  });
})();

// Galerie : agrandir une capture
(function () {
  var lb = document.getElementById('lb');
  if (!lb) return;
  var img = lb.querySelector('img'), cap = lb.querySelector('p');
  document.querySelectorAll('.gal button').forEach(function (b) {
    b.addEventListener('click', function () {
      img.src = b.dataset.src; img.alt = b.dataset.cap; cap.textContent = b.dataset.cap;
      lb.classList.add('open');
    });
  });
  function close() { lb.classList.remove('open'); }
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
