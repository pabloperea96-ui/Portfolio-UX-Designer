// Lo que tiene que pasar antes del primer cuadro. Va en el <head> de todas las páginas y sin defer.
(function () {
  // 1. ¿Está instalada Helvetica Neue? Si no, <html class="no-hn"> y el CSS usa el tracking de Inter (DESIGN §1).
  //    Se mide en canvas: si "Helvetica Neue, monospace" mide igual que "monospace", no hay Helvetica Neue.
  var ctx = document.createElement('canvas').getContext('2d');
  var probe = 'Pablo Perea Bohórquez designs products';
  ctx.font = '72px monospace';
  var mono = ctx.measureText(probe).width;
  ctx.font = '72px "Helvetica Neue", monospace';
  if (ctx.measureText(probe).width === mono) document.documentElement.classList.add('no-hn');

  // 2. Transición de la lista al case study (DESIGN §5). Si el navegador la salta (pestaña en segundo plano,
  //    la página ya se mostró), se navega sin transición, como en un navegador sin soporte: sin error en consola.
  //    La transición existe en las dos páginas: en la que se va (pageswap) y en la que llega (pagereveal).
  function quiet(e) {
    if (!e.viewTransition) return;
    var t = e.viewTransition;
    [t.ready, t.finished, t.updateCallbackDone].forEach(function (p) { if (p) p.catch(function () {}); });
  }
  window.addEventListener('pageswap', quiet);
  window.addEventListener('pagereveal', quiet);
})();
