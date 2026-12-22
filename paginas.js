(function () {
  var secciones = Array.prototype.slice.call(document.querySelectorAll('main section'));
  var hojas = document.querySelectorAll('.menu a');
  var titulo = document.title;
  function mostrar(alCargar) {
    var id = location.hash.slice(1);
    if (!secciones.some(function (s) { return s.id === id; })) id = 'inicio';
    secciones.forEach(function (s) { s.classList.toggle('activa', s.id === id); });
    hojas.forEach(function (a) {
      if (a.getAttribute('href') !== '#' + id) { a.removeAttribute('aria-current'); return; }
      a.setAttribute('aria-current', 'page');
      var ul = a.closest('ul');
      ul.scrollLeft = a.parentNode.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2;
      document.title = id === 'inicio' ? titulo : a.getAttribute('aria-label') + ' | ' + titulo;
    });
    window.scrollTo(0, 0);
    if (!alCargar) document.querySelector('#' + id + ' h1').focus({ preventScroll: true });
  }
  document.documentElement.classList.add('js');
  window.addEventListener('hashchange', function () { mostrar(false); });
  mostrar(true);
})();
