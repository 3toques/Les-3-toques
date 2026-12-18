/* Les 3 Toques: remembers the language a visitor picks, closes the language menu. */
(function () {
  var d = document;
  d.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-lang]') : null;
    if (a) {
      try { localStorage.setItem('l3t-lang', a.getAttribute('data-lang')); } catch (_) {}
    }
    var open = d.querySelector('.langdd[open]');
    if (open && !open.contains(e.target)) open.removeAttribute('open');
  });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = d.querySelector('.langdd[open]');
    if (open) {
      open.removeAttribute('open');
      open.querySelector('summary').focus();
    }
  });
})();
(function () {
  var menus = document.querySelectorAll('.mobnav, .langdd');
  menus.forEach(function (menu) {
    menu.addEventListener('toggle', function () {
      if (menu.open) menus.forEach(function (other) { if (other !== menu) other.open = false; });
    });
  });
  document.addEventListener('click', function (event) {
    var menu = document.querySelector('.mobnav[open]');
    if (menu && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
  });
  document.addEventListener('keydown', function (event) {
    var menu = document.querySelector('.mobnav[open]');
    if (menu && event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();
