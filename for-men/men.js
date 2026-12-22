/* Shared script for the For men pages (EN and DA): footer year, mobile menu, testimonial slider. */
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var nav = document.querySelector('nav'), btn = nav && nav.querySelector('.menu-btn');
  if (btn) {
    var menu = document.createElement('div');
    menu.className = 'mobile-menu'; menu.id = 'mobile-menu';
    nav.append(menu);
    var close = function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', function () {
      menu.replaceChildren.apply(menu, Array.prototype.slice.call(nav.querySelectorAll('.nav-links a:not(.cta)'))
        .filter(function (a) { return !a.hidden; })
        .map(function (a) { var c = a.cloneNode(true); c.removeAttribute('id'); if (a.classList.contains('lang-switch')) c.textContent = a.title || a.textContent; return c; }));
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* Testimonial slider: one quote at a time, switched by the reader. No autoplay. */
  document.querySelectorAll('[data-slider]').forEach(function (root) {
    var track = root.querySelector('.ts-track');
    var slides = Array.prototype.slice.call(track.children);
    var dots = root.querySelector('.ts-dots');
    var prev = root.querySelector('.ts-prev'), next = root.querySelector('.ts-next');
    var label = root.getAttribute('data-dot-label') || 'Show quote';
    var current = 0;
    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', label + ' ' + (i + 1) + ' / ' + slides.length);
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });
    function go(i) {
      i = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      mark(i);
    }
    function mark(i) {
      current = i;
      Array.prototype.forEach.call(dots.children, function (d, j) { d.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      slides.forEach(function (s, j) { s.setAttribute('aria-hidden', j === i ? 'false' : 'true'); });
    }
    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });
    var t;
    track.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () { mark(Math.round(track.scrollLeft / track.clientWidth)); }, 80);
    });
    mark(0);
  });
})();
