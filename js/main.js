// D'FAB, comportamiento del sitio
(function () {
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Videos: se cargan y reproducen solo cuando están en pantalla
  var videos = Array.prototype.slice.call(document.querySelectorAll('video[data-autoplay]'));
  function visibleInPanel(v) {
    var panel = v.closest('[data-panel]');
    return !panel || !panel.hidden;
  }
  function play(v) {
    if (reduceMotion || !visibleInPanel(v)) return;
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) play(e.target);
        else e.target.pause();
      });
    }, { rootMargin: '200px 0px' });
    videos.forEach(function (v) { io.observe(v); });
  } else {
    videos.forEach(play);
  }

  // 2. Franja de productos: se detiene con movimiento reducido
  if (reduceMotion) {
    document.querySelectorAll('.dfab-track').forEach(function (t) { t.classList.add('dfab-still'); });
  }

  // 3. Selector "Hecho para tu negocio"
  var pills = Array.prototype.slice.call(document.querySelectorAll('[data-pick]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-panel]'));
  function pick(i) {
    pills.forEach(function (b, j) {
      var on = j === i;
      b.setAttribute('aria-pressed', on);
      b.style.background = on ? 'var(--navy)' : 'var(--white)';
      b.style.color = on ? 'var(--white)' : 'var(--navy)';
    });
    panels.forEach(function (p, j) {
      p.hidden = j !== i;
      var v = p.querySelector('video');
      if (!v) return;
      if (j === i) play(v); else v.pause();
    });
  }
  pills.forEach(function (b) {
    b.addEventListener('click', function () { pick(+b.dataset.pick); });
  });

  // 4. Formulario: mientras no haya un servicio de envío, abre el correo
  //    del visitante con la solicitud lista para fcarey@dfab.cl.
  //    Cuando se elija el servicio (hosting o formulario), reemplazar este bloque.
  var form = document.getElementById('form-cotizar');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = [
        'Nombre: ' + (d.get('nombre') || ''),
        'Empresa: ' + (d.get('empresa') || ''),
        'Correo o teléfono: ' + (d.get('contacto') || ''),
        'Tipo de negocio: ' + (d.get('tipo') || ''),
        '',
        'Productos de interés:',
        d.get('productos') || ''
      ].join('\n');
      var subject = 'Solicitud de cotización' + (d.get('empresa') ? ' – ' + d.get('empresa') : '');
      window.location.href = 'mailto:fcarey@dfab.cl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var note = document.getElementById('form-note');
      if (note) note.hidden = false;
    });
  }
})();
