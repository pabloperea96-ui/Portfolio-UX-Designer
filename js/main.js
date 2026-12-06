// Portfolio v2 — home y case studies. Cada bloque corre solo si su pieza está en la página:
// 1. La entrada (SECCIONES §5): el saludo dura lo que tarda la carga real, con techo de 4 s, y se salta con clic, tecla o scroll.
// 2. Los vídeos de la lista y del cuerpo (SECCIONES §4 y §8): se reproducen al entrar en pantalla; con movimiento reducido muestran su primer cuadro.
// 3. El índice del case study (SECCIONES §8): enciende la sección actual y se aparta mientras pasa algo que llega a la columna 1 (imagen a sangre, banda, secuencia).
// 4. El reveal (DESIGN §5): la cifra estrella sube una sola vez, al entrar en pantalla con el 20% visible.
// 5. La tira de pantallas: las flechas avanzan una pantalla; se apagan en los extremos y se ocultan si no hay nada que desplazar.

(function () {
  var html = document.documentElement;
  html.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canObserve = 'IntersectionObserver' in window;

  // ---- 1. Entrada ----
  if (html.dataset.entrance === 'pending') {
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      html.dataset.entrance = 'done';
      try { sessionStorage.setItem('greeted', '1'); } catch (e) {}
      window.removeEventListener('click', finish);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('scroll', finish);
    }
    window.addEventListener('load', finish);
    setTimeout(finish, 4000);
    window.addEventListener('click', finish);
    window.addEventListener('keydown', finish);
    window.addEventListener('scroll', finish, { passive: true });
  }

  // ---- 2. Vídeos de la lista y del cuerpo ----
  var videos = document.querySelectorAll('.project-media video, .body-image-media video, .cs-hero-media video');
  if (videos.length && !reduced && canObserve) {   // si no, se queda el primer cuadro
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.play().catch(function () {});
        else entry.target.pause();
      });
    }, { threshold: 0.2 });
    videos.forEach(function (v) { seen.observe(v); });
  }

  // ---- 3. Índice del case study ----
  // La sección actual es la última cuyo borde superior ya pasó el 40% de la ventana.
  var index = document.querySelector('.index');
  if (index) {
    var items = Array.prototype.slice.call(index.querySelectorAll('.index-item'));
    var sections = items.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    // Lo único que se sale hasta la columna 1 y taparía el índice: la imagen a sangre.
    var wideSel = '.body-image--bleed';
    var current = null;
    function update() {
      var line = window.innerHeight * 0.4;
      var next = 0;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) next = i; });
      if (next !== current) {
        if (current !== null) items[current].removeAttribute('aria-current');
        items[next].setAttribute('aria-current', 'true');
        current = next;
      }
      // Fuera mientras una imagen a sangre cruza la franja del índice.
      var box = index.getBoundingClientRect();
      var hidden = Array.prototype.some.call(document.querySelectorAll(wideSel), function (b) {
        var r = b.getBoundingClientRect();
        return r.top < box.bottom && r.bottom > box.top;
      });
      index.classList.toggle('is-hidden', hidden);
      // Cada ítem cambia de color mientras su línea está sobre una banda azul.
      var bands = Array.prototype.map.call(document.querySelectorAll('.body-section--band'), function (b) { return b.getBoundingClientRect(); });
      items.forEach(function (a) {
        var r = a.getBoundingClientRect(), mid = (r.top + r.bottom) / 2;
        a.classList.toggle('is-on-accent', bands.some(function (b) { return mid >= b.top && mid <= b.bottom; }));
      });
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // ---- 4. Reveal ----
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if (reduced || !canObserve) {
      reveals.forEach(function (el) { el.classList.add('is-revealed'); });
    } else {
      var once = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          once.unobserve(entry.target);
        });
      }, { threshold: 0.2 });
      reveals.forEach(function (el) { once.observe(el); });
    }
  }

  // ---- 5. Tira ----
  document.querySelectorAll('.strip').forEach(function (strip) {
    var track = strip.querySelector('.body-image--strip');
    var controls = strip.querySelector('.strip-controls');
    var prev = strip.querySelector('[data-step="-1"]');
    var next = strip.querySelector('[data-step="1"]');
    if (!track || !controls) return;
    function stepSize() {
      var item = track.querySelector('.body-image-item');
      return item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
    }
    function sync() {
      var max = track.scrollWidth - track.clientWidth;
      controls.hidden = max <= 1;
      prev.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
      next.setAttribute('aria-disabled', String(track.scrollLeft >= max - 1));
    }
    [prev, next].forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.getAttribute('aria-disabled') === 'true') return;
        track.scrollBy({ left: Number(btn.dataset.step) * stepSize(), behavior: reduced ? 'auto' : 'smooth' });
      });
    });
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });
})();
