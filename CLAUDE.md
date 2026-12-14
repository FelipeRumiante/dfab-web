# D’FAB, nueva web B2B

Sitio que reemplaza a www.dfab.cl (hoy una tienda Shopify para consumidor final, que se va a eliminar). Es una propuesta de web B2B para D’FAB Food Factory, fábrica de alimentos en Santiago. La armamos primero como diseño en Claude y ahora se desarrolla aquí.

Responsable: Felipe Carey, director comercial de D’FAB. Escribe en español de Chile y le gusta que le hablen directo, sin preámbulos. Antes de recomendar algo, dale los pros y los contras. Nunca inventes cifras: si algo es un supuesto, márcalo como supuesto.

## Estado actual del repositorio

- `index.html`: el sitio completo, estático, generado desde el diseño. Los estilos van escritos dentro de cada elemento, con un bloque `<style>` en el `<head>`.
- Archivos de media sueltos en la raíz, con nombres de hash (ver la tabla de abajo).
- `diseno-fuente.dc.html`: la fuente del diseño original (formato de lienzo de Claude). Sirve como referencia de los datos y textos (canales, catálogo, preguntas frecuentes, clientes), que están en el `<script>` del final.
- Se publica con GitHub Pages desde `main`: https://feliperumiante.github.io/dfab-web/

## Primer trabajo sugerido

Reestructurar en un proyecto ordenado manteniendo el diseño exactamente igual:
1. Tokens de diseño (colores, tipografía, espaciados) en un solo lugar.
2. Media en `/assets`, con nombres descriptivos (usa la tabla de abajo).
3. Videos con carga diferida y póster. Respetar `prefers-reduced-motion`.
4. Formulario conectado para que llegue a fcarey@dfab.cl. Hoy no envía nada: muestra un aviso.
5. Mantener accesibilidad: foco visible, contraste y navegación por teclado.

Decisión pendiente de Felipe: el hosting (GitHub Pages no envía formularios) y el traspaso del dominio dfab.cl.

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
- Movimiento: solo la franja de productos y los videos. Nada de animaciones de entrada por sección.
- Orden de secciones: inicio (video de gohan), franja, clientes, quiénes somos, para tu negocio (selector de 7 canales), lo que sale de la planta más el catálogo, la fábrica, tu marca, pedir es fácil, preguntas frecuentes, conversemos y pie de página.

## Pendientes

- Número de WhatsApp Business (hay que contratarlo). Cuando exista, agregar un botón flotante y un botón en "Conversemos".
- Dirección de la planta para el pie de página.
- Confirmar que fcarey@dfab.cl va visible en el pie de página y que el nombre legal es "D’FAB Food Factory".
- Respuesta automática al formulario (idea a futuro). La IA no debe cotizar precios ni comprometer nada.
- Fotos y videos en mejor resolución (el video de planta original es de 960×540) y el logo en SVG.

## Tabla de media

| Archivo | Contenido |
|---|---|
| 688675e504.png | Logo D’FAB |
| 08cb81cfe0.mp4 / ec88fff475.jpg | Video del inicio: preparación de gohan (y su póster) |
| 9585a500c6.mp4 / 6ab8c48610.jpg | Horno y pastelería (panel Empresas) |
| a7bca52e67.mp4 / 55e562a692.jpg | La fábrica: croissants |
| fd4f4f65b8.mp4 / d89d813bc6.jpg | Gohan vertical |
| 238008e5a3.mp4 / b3543db291.jpg | Mini sándwich |
| 006b898638.mp4 / 163b8c12db.jpg | Ensaladas |
| c1eaf8fbea.mp4 / 326e21d1a4.jpg | Masa de pizza |
| 08623fe22e.mp4 / 39a962c97a.jpg | Brownie (pastelería) |
| 0889918f80.mp4 / d4c4864378.jpg | Japan Tasty Ramen (platos listos) |
| 8bdb08d757.mp4 / 6db4dc495a.jpg | Sándwich (panel Almacenes) |
| 7b48316511.jpg | Catálogo: gohan |
| c99eb44bff.jpg | Catálogo: ensaladas |
| da64032fa0.jpg | Catálogo: sándwich |
| 82a87cbb57.jpg | Catálogo: mini sándwich |
| f1cb326feb.jpg | Catálogo: yoghurt con granola |
| 52e4654ec8.jpg | Catálogo: platos preparados |
| ccb7824b07.jpg | Catálogo: quiche |
| a5e1621378.jpg | Catálogo: pastelería y bollería |
| 10cd47a967.png | Foto del chef Tomás Carey |
| f8af8c4b94.png | Logo Jumbo |
| ba7b239ca9.png | Logo Santa Isabel |
| 2aa37033ee.png | Logo Spid |
| 0f335917c3.png | Logo Lider |
| dcff35e34b.png | Logo Tottus |
| d9f3565da5.png | Logo Oxxo |
| 93bfed2080.png | Logo Aramco |
| bf21e96434.png | Logo Aramark |
| 3c7adea8cc.png | Logo Kios Club |
| f324a09e2b.png | Logo Fork |
| b138bb291e.png | Logo Morpho |
| 5d426c0ef0.png | Logo Caprioli |
