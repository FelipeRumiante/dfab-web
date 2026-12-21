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

  // 4. Formulario: se envía con Web3Forms (web3forms.com) y llega solo a
  //    pedidos@dfab.cl. La clave de acceso se pide en web3forms.com con ese
  //    correo; no es secreta (va en el código por diseño del servicio).
  //    Sin clave, o si el envío falla, queda el plan B: abrir el correo del
  //    visitante o copiar la solicitud para mandarla a mano.
  var WEB3FORMS_KEY = '5679691d-3f33-496c-b65a-3d952c39cc3c';
  var form = document.getElementById('form-cotizar');
  var lastRequest = '';
  var note = document.getElementById('form-note');
  var noteText = document.getElementById('form-note-text');
  var MAIL = '<a href="mailto:pedidos@dfab.cl">pedidos@dfab.cl</a>';
  function showNote(html, withCopy) {
    if (!note) return;
    noteText.innerHTML = html;
    var c = document.getElementById('form-copy');
    if (c) { c.hidden = !withCopy; c.textContent = 'Copiar solicitud'; }
    note.hidden = false;
  }
  if (form) {
    var submitBtn = form.querySelector('[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.textContent : '';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = [
        'Nombre: ' + (d.get('nombre') || ''),
        'Empresa: ' + (d.get('empresa') || ''),
        'Correo o WhatsApp: ' + (d.get('contacto') || ''),
        'Tipo de negocio: ' + (d.get('tipo') || ''),
        '',
        'Productos de interés:',
        d.get('productos') || ''
      ].join('\n');
      var subject = 'Solicitud de cotización' + (d.get('empresa') ? ' – ' + d.get('empresa') : '');
      lastRequest = subject + '\n\n' + body;

      if (!WEB3FORMS_KEY) {
        window.location.href = 'mailto:pedidos@dfab.cl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        showNote('Se abrió tu correo con la solicitud lista para enviar. Si no se abrió, copia la solicitud y mándala a ' + MAIL + '.', true);
        return;
      }

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Enviando…'; }
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: subject,
          from_name: 'Sitio web D’FAB',
          'Nombre': d.get('nombre') || '',
          'Empresa': d.get('empresa') || '',
          'Correo o WhatsApp': d.get('contacto') || '',
          'Tipo de negocio': d.get('tipo') || '',
          'Productos de interés': d.get('productos') || '',
          botcheck: d.get('botcheck') ? true : ''
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.success) throw new Error('envío rechazado');
          form.reset();
          showNote('<strong>Listo, recibimos tu solicitud.</strong> Te enviaremos la lista de precios al correo o WhatsApp que nos dejaste.', false);
        })
        .catch(function () {
          showNote('No pudimos enviar tu solicitud. Copia la solicitud y mándala a ' + MAIL + '.', true);
        })
        .then(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitLabel; }
        });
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
  var WHATSAPP = '56989687503';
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
    // El flotante no compite con el botón principal del inicio:
    // se muestra cuando el inicio sale de la pantalla.
    var waFloat = document.getElementById('wa-float');
    var hero = document.getElementById('inicio');
    if (waFloat && hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        waFloat.classList.toggle('wa-float--on', !entries[0].isIntersecting);
      }, { rootMargin: '-60% 0px 0px 0px' }).observe(hero);
    } else if (waFloat) {
      waFloat.classList.add('wa-float--on');
    }
  }
})();
