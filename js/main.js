// Portfolio v2 — home y case studies. Cada bloque corre solo si su pieza está en la página:
// 1. La entrada (SECCIONES §5): el saludo dura lo que tarda la carga real, con techo de 4 s, y se salta con clic, tecla o scroll.
// 2. Los vídeos de la lista y del cuerpo (SECCIONES §4 y §8): se reproducen al entrar en pantalla; con movimiento reducido muestran su primer cuadro.
// 3. El índice del case study (SECCIONES §8): enciende la sección actual y se aparta mientras pasa algo que llega a la columna 1 (imagen a sangre, banda, secuencia).
// 4. El reveal (DESIGN §5): la cifra estrella sube y las barras de la mecánica crecen una sola vez, al entrar en pantalla con el 20% visible.
// 5. El ciclo de vida: el scroll vertical mueve la historia de izquierda a derecha, con la línea de tiempo y el tono del fondo.
// 6. Las capas (DESIGN §5): con el teclado, lo que recibe el foco nunca queda tapado por otra capa.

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
      var bands = Array.prototype.map.call(document.querySelectorAll('.body-section--band, .lifecycle[data-tone="accent"]'), function (b) { return b.getBoundingClientRect(); });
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
    document.addEventListener('tonechange', update);   // el ciclo de vida cambió de tono sin que haya scroll
    update();
  }

  // ---- 4. Reveal ----
  var reveals = document.querySelectorAll('.reveal, .mechanic');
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

  // ---- 5. Ciclo de vida ----
  // La sección mide un tramo de scroll por pantalla; el escenario queda fijo y la fila se corre hacia la izquierda
  // en proporción al avance. La pantalla más cercana es la actual: pone el tono, enciende su momento y mueve la
  // línea de tiempo (entre dos puntos, en proporción a las pantallas del momento).
  var cycle = document.querySelector('.lifecycle');
  if (cycle) {
    var stage = cycle.querySelector('.lifecycle-stage');
    var track = cycle.querySelector('.lifecycle-track');
    var timeline = cycle.querySelector('.lifecycle-timeline');
    var slides = Array.prototype.slice.call(cycle.querySelectorAll('.lifecycle-slide'));
    var marks = Array.prototype.slice.call(timeline.querySelectorAll('li'));
    var order = marks.map(function (m) { return m.dataset.moment; });
    var starts = order.map(function (m) { return slides.findIndex(function (sl) { return sl.dataset.moment === m; }); });
    var n = slides.length, offsets = [], maxShift = 0, shown = -1, pos = [];
    function layout() {
      cycle.style.height = ((n - 1) * 60 + 100) + 'svh';
      offsets = slides.map(function (sl) { return sl.offsetLeft; });
      maxShift = Math.max(0, track.scrollWidth - stage.clientWidth);
      // Dónde cae cada punto de la línea (lo decide el CSS, que en móvil los acomoda para que no se monten).
      var w = timeline.clientWidth || 1;
      pos = marks.map(function (m, k) { return k === marks.length - 1 ? 1 : m.offsetLeft / w; });
    }
    function progressAt(f) {
      for (var k = starts.length - 1; k >= 0; k--) {
        if (f >= starts[k]) {
          if (k === starts.length - 1) return 1;
          return pos[k] + (pos[k + 1] - pos[k]) * (f - starts[k]) / (starts[k + 1] - starts[k]);
        }
      }
      return 0;
    }
    function frame() {
      var total = cycle.offsetHeight - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -cycle.getBoundingClientRect().top / total)) : 0;
      // La fila se detiene en cada pantalla (60% del tramo) y se corre a la siguiente en el 40% del medio;
      // la actual cambia a mitad del corrimiento. Así cada pantalla se lee quieta, también en móvil.
      var f = p * (n - 1), i = Math.min(n - 1, Math.floor(f)), t = f - i;
      var e = Math.min(1, Math.max(0, (t - 0.3) / 0.4));
      e = e * e * (3 - 2 * e);
      var x = offsets[i] + ((i + 1 < n ? offsets[i + 1] : offsets[i]) - offsets[i]) * e;
      track.style.transform = 'translateX(' + (-Math.min(x, maxShift)) + 'px)';
      timeline.style.setProperty('--progress', (progressAt(f) * 100) + '%');
      var now = Math.round(f);
      if (now === shown) return;
      shown = now;
      slides.forEach(function (sl, k) { sl.classList.toggle('is-current', k === now); });
      var moment = slides[now].dataset.moment, reached = true;
      marks.forEach(function (m) {
        m.classList.toggle('is-reached', reached);
        if (m.dataset.moment === moment) { m.setAttribute('aria-current', 'step'); reached = false; }
        else m.removeAttribute('aria-current');
      });
      if (cycle.dataset.tone !== slides[now].dataset.tone) {
        cycle.dataset.tone = slides[now].dataset.tone;
        document.dispatchEvent(new Event('tonechange'));
      }
    }
    var pending = false;
    window.addEventListener('scroll', function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; frame(); });
    }, { passive: true });
    window.addEventListener('resize', function () { layout(); frame(); });
    window.addEventListener('load', function () { layout(); frame(); });
    layout(); frame();
  }

  // ---- 6. Capas ----
  // Algo fijo siempre está «en pantalla» para el navegador, aunque otra capa lo tape: al llegar con Tab no desplaza.
  document.addEventListener('focusin', function (e) {
    if (reduced || !e.target.matches(':focus-visible')) return;
    if (e.target.closest('.under')) window.scrollTo(0, html.scrollHeight);
    var card = e.target.closest('.work .project');
    if (!card || getComputedStyle(card).position !== 'sticky') return;
    var y = card.parentNode.getBoundingClientRect().top + window.scrollY;
    for (var c = card.previousElementSibling; c; c = c.previousElementSibling) y += c.offsetHeight;
    window.scrollTo(0, y);
  });
})();
