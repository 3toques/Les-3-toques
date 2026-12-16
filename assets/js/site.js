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
