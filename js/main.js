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
  var pickSelect = document.querySelector('[data-pick-select]');
  pills.forEach(function (b) {
    b.addEventListener('click', function () {
      pick(+b.dataset.pick);
      if (pickSelect) pickSelect.value = b.dataset.pick;
    });
  });
  // En móvil el mismo selector es un desplegable
  if (pickSelect) {
    pickSelect.addEventListener('change', function () { pick(+pickSelect.value); });
  }

  // 4. Formulario: mientras no haya un servicio de envío, abre el correo
  //    del visitante con la solicitud lista para fcarey@dfab.cl.
  //    Cuando se elija el servicio (hosting o formulario), reemplazar este bloque.
  //    Si el visitante usa correo web (Gmail en el navegador) y no se abre
  //    nada, el aviso le ofrece copiar la solicitud para mandarla a mano.
  var form = document.getElementById('form-cotizar');
  var lastRequest = '';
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
      lastRequest = subject + '\n\n' + body;
      window.location.href = 'mailto:pedidos@dfab.cl?bcc=fcarey@dfab.cl&subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var note = document.getElementById('form-note');
      if (note) note.hidden = false;
    });
  }
  var copyBtn = document.getElementById('form-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      function done() { copyBtn.textContent = 'Solicitud copiada'; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastRequest).then(done, function () {});
      } else {
        var t = document.createElement('textarea');
        t.value = lastRequest; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        t.remove();
      }
    });
  }

  // 5. WhatsApp: escribe aquí el número de WhatsApp Business, solo dígitos
  //    con código de país (ej.: '56912345678'). Vacío = botones ocultos.
  var WHATSAPP = '';
  if (WHATSAPP) {
    var waText = encodeURIComponent('Hola, quiero cotizar productos de D’FAB para mi negocio.');
    ['wa-float', 'wa-contacto'].forEach(function (id) {
      var a = document.getElementById(id);
      if (!a) return;
      a.href = 'https://wa.me/' + WHATSAPP + '?text=' + waText;
      a.target = '_blank';
      a.rel = 'noopener';
      a.hidden = false;
    });
  }
})();
