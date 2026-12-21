# D’FAB, nueva web B2B

Sitio que reemplaza a www.dfab.cl (hoy una tienda Shopify para consumidor final, que se va a eliminar). Es una propuesta de web B2B para D’FAB Food Factory, fábrica de alimentos en Santiago. La armamos primero como diseño en Claude y ahora se desarrolla aquí.

Responsable: Felipe Carey, director comercial de D’FAB. Escribe en español de Chile y le gusta que le hablen directo, sin preámbulos. Antes de recomendar algo, dale los pros y los contras. Nunca inventes cifras: si algo es un supuesto, márcalo como supuesto.

## Estructura del repositorio

```
index.html              página completa (estática)
css/styles.css          tokens de diseño (:root) y estilos globales
js/main.js              videos diferidos, selector de canales y formulario
assets/img/             logo, foto de Tomás y fotos del catálogo
assets/video/           videos (.mp4) con su póster (.jpg) del mismo nombre
assets/logos/           logos de clientes
diseno-fuente.dc.html   fuente del diseño original en Claude (referencia de textos y datos)
```

- Se publica con GitHub Pages desde `main`: https://feliperumiante.github.io/dfab-web/
- Los colores, fuentes, tamaños de título y el espacio entre secciones están como variables en `css/styles.css` (`--navy`, `--blue`, `--pink`, `--h2`, `--section-gap`, etc.).
- Todos los estilos viven en `css/styles.css`; `index.html` no tiene `style=""`. Las clases de cada elemento llevan el nombre de su sección (`hero-title`, `catalogo-row`, `faq-q`, `footer-col`…) y van al final del archivo, en el orden en que aparecen en la página. Las variantes comparten base: `prod-card` + `prod-card--blue/soft/navy/white`, y `pill` + `pill--on`.
- Las clases que fijan el color de un enlace se escriben como `a.clase` para que `a:hover` no les cambie el color (así se comportaban cuando eran estilos en línea).
- `js/main.js` sigue poniendo en línea el fondo y el color de los botones del selector de canales al hacer clic; es intencional.
- Los videos se cargan y reproducen solo cuando están en pantalla, y respetan `prefers-reduced-motion`.
- Formulario: por ahora abre el correo del visitante con la solicitud lista para fcarey@dfab.cl. Cuando se elija hosting o un servicio de formularios, reemplazar el bloque 4 de `js/main.js`.

## Próximos trabajos

1. ~~Pasar los estilos escritos en el HTML a clases~~ (hecho el 15-12-2026; se comparó el estilo computado de los 476 elementos antes y después, en 5 anchos y en hover/active/focus: idéntico).
2. Decidir el hosting y el envío del formulario a fcarey@dfab.cl (GitHub Pages no envía formularios). Mostrarle a Felipe las opciones con pros, contras y costos antes de elegir.
3. Traspasar el dominio dfab.cl cuando se elimine la tienda de Shopify.

## Público y objetivo

Compradores B2B: retail y supermercados, cadenas, cafeterías, almacenes y distribuidores, restaurantes y hoteles (on premise), banqueteras y empresas. La acción principal es **Cotizar** (el formulario "Conversemos").

## Contenido y reglas de negocio

- El producto más vendido es el **gohan**, y la web lo pone primero.
- Ya no fabrican pizzas, helados ni postres individuales. No agregarlos.
- Formatos: ready to go refrigerado (4 días) y congelado (12 meses). Los sándwiches, los mini sándwiches y los platos preparados vienen en ambos formatos.
- Pedido mínimo: $80.000 + IVA.
- Pedidos a pedidos@dfab.cl antes de las 14:00. Si pides el lunes, recibes el miércoles; si pides el miércoles, el viernes; si pides el jueves, el lunes.
- Despacho en la Región Metropolitana y la V Región.
- Pago: las 3 primeras facturas al contado; después se evalúa crédito a 7 días.
- Planta de 600 m², certificación HACCP, elaboración propia desde 2015.
- Sin colorantes ni saborizantes artificiales.
- **Marca propia** solo para clientes con volumen (supermercados, cadenas, distribuidores). No ofrecerla en el inicio ni a clientes chicos.
- No darle mucho énfasis a pedir muestras. El llamado a la acción es "Cotizar".
- Chef Tomás Carey, socio fundador, es la cara de la fábrica. Su frase en la web: “Lo que no serviríamos en nuestra propia mesa, no sale de la planta.” (pendiente que Tomás la apruebe).
- Logos de clientes autorizados por D’FAB: Jumbo, Santa Isabel, Spid, Lider, Tottus, Oxxo, Aramco, Aramark, Kios Club, Fork, Morpho, Caprioli. Jumbo, Santa Isabel y Spid van juntos.
- Contacto comercial: fcarey@dfab.cl. Instagram: @dfabfactory.

## Diseño

- Colores: azul marino `#0B1F3A` (texto y bordes), azul D’FAB `#24388E`, rosado `#EFB0CF`, fondo `#F5F6FB`, azul suave `#E3E7F6` / `#DDE2F4`, texto secundario `#3B4B63`.
- El rosado va **solo** en los botones de acción (Cotizar, Enviar solicitud, Hablemos de tu marca), el sticker del inicio y las estrellas de la franja.
- Tipografía: Archivo Black para títulos, Inter para texto e Instrument Serif en cursiva solo para la frase de Tomás.
- Títulos de sección en mayúsculas, en dos tamaños: `clamp(36px, 6vw, 88px)` a ancho completo y `clamp(36px, 5vw, 76px)` cuando comparten fila con un texto o un video. Todo lo que va dentro de las secciones, en minúsculas.
- Pocas cajas: las secciones se separan con líneas (2px azul marino), no con tarjetas. Solo el formulario va dentro de un recuadro.
- Movimiento: solo la franja de productos (solo en escritorio; en móvil se oculta) y los videos. Nada de animaciones de entrada por sección.
- Orden de secciones: inicio (video de gohan), franja, clientes (logos + datos de la planta, la única vez que aparecen), quiénes somos, para tu negocio (selector de 7 canales; en móvil es un desplegable), lo que más se vende en vitrina más el catálogo, la fábrica, cómo empezamos a trabajar (4 pasos + tabla de despacho + línea para clientes que ya compran, `#pedir`), preguntas frecuentes (solo lo que no se dice en otra parte), tu marca (oferta secundaria, al final), pide tu lista de precios (formulario) y pie de página.
- **Condiciones comerciales (pedido mínimo, pago, crédito) NO van en el sitio** (decisión de Felipe y Tomás, 21-12-2026): se envían junto con la lista de precios. Despacho sí va, en la tabla y en las preguntas frecuentes.
- No mencionar muestras ni "probar antes de comprar". pedidos@ va solo en la línea "¿Ya eres cliente?", nunca como contacto para prospectos.
- No usar "ingredientes naturales" (no está respaldado); sí "sin colorantes ni saborizantes artificiales".
- Inicio: línea "Fábrica de alimentos para negocios en Santiago" sobre el título y, bajo los botones, "Ya en vitrinas de Jumbo, Santa Isabel, Spid, Lider, Tottus y Oxxo", para que en la primera pantalla del celular se vea promesa, prueba y botón.
- Lo que se ofrece a cambio de los datos es **la lista de precios y una propuesta para su canal**. Todos los botones dicen "Cotizar para mi negocio" (el del encabezado, solo "Cotizar"), salvo "Hablemos de tu marca". El correo va como alternativa discreta bajo el formulario, no encima.
- Las tarjetas de "Lo que sale de la planta" llevan a su fila del catálogo (`#cat-gohan`, `#cat-mini-sandwich`…), no al formulario.
- "Quiénes somos" ya no tiene la lista de 4 pasos (repetía los datos de la planta). "Cómo empezamos" es la única lista de pasos con números, en línea de tiempo.
- Formulario: se envía con **Web3Forms** (plan gratis, 250 solicitudes al mes) y llega **solo a pedidos@dfab.cl** (decisión de Felipe, 21-12-2026). La clave va en `WEB3FORMS_KEY` de `js/main.js`; mientras esté vacía, el formulario abre el correo del visitante como plan B. 4 campos obligatorios (nombre, empresa, correo o WhatsApp, tipo de negocio) y productos opcional. Mientras abra el correo del visitante, el aviso ofrece "Copiar solicitud" para quien usa correo web.
- WhatsApp: el botón flotante y el de "Conversemos" ya están en el HTML, ocultos. Se activan escribiendo el número en `WHATSAPP` (bloque 5 de `js/main.js`).

## Pendientes
- Pedir la clave de Web3Forms en web3forms.com con pedidos@dfab.cl y ponerla en `WEB3FORMS_KEY` (`js/main.js`).

- Número de WhatsApp Business (hay que contratarlo). Cuando exista, ponerlo en `WHATSAPP` en `js/main.js`; los botones ya están hechos.
- Plazo real de respuesta a una cotización: va en "Conversemos" y en el paso 2 de "Cómo empezamos" (marcados con `PENDIENTE` en el HTML).
- Testimonios o un caso real con permiso de publicarlo. No inventar; si no hay, la sección no va.
- ¿Existe una política de reposición o garantía? Si existe, agregarla cerca del formulario.
- Formato y unidades por caja de cada producto, para agregarlos al catálogo.
- Un dato duro verificable bajo el título (ej.: locales que atienden hoy) si no hay testimonios.
- Texto del canal Restaurantes ("Horas de cocina, resueltas") depende de lo que se decida sobre la masa de pizza.
- Confirmar si "Masa de pizza" y "Pastelería, porción individual" siguen en la oferta (choca con "ya no fabrican pizzas ni postres individuales").
- Dirección de la planta para el pie de página.
- Confirmar que fcarey@dfab.cl va visible en el pie de página y que el nombre legal es "D’FAB Food Factory".
- Respuesta automática al formulario (idea a futuro). La IA no debe cotizar precios ni comprometer nada.
- Fotos y videos en mejor resolución (el video de planta original es de 960×540) y el logo en SVG.
