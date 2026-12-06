# Revisión visual navideña

Fecha: 30 de noviembre de 2026.
Alcance: actualización de una web existente; portada, navegación, cotizador y escalas móviles.
Referencia: capturas iniciales del sitio y dirección aprobada por el usuario (blanco hueso, morado vivo y dorado, Navidad visible).

## Hallazgos y correcciones

- P2: enlaces y leyendas lavanda con escaso contraste en el cotizador claro. Corregidos a morado oscuro; llamada del pie con texto blanco.
- P2: decoración inicial demasiado plana. Sustituida por un recurso fotográfico navideño con transparencia, optimizado a WebP (144 KB), servido desde el propio sitio.
- P2: leyenda introductoria del cotizador compartía línea con el enlace de regreso. Separada en bloque.
- P2: proporción del logotipo en escritorio. Limitado a 72 px de alto dentro del encabezado.
- Retirados contador y textos públicos de Black Friday. Dos publicaciones de esa campaña despublicadas conservando sus registros.

## Evidencia

Capturas en `.backups/product-design/`: 01-home-before.png, 02-quote-before.png, 03-mobile-before.png, 04-mobile-after.png, 05-home-after.png y 06-quote-after.png. Comparación conjunta del cotizador antes/después: se conserva su estructura y mejora la lectura de enlaces y leyendas.

Móvil: probado a 375 y 320 px; ancho de contenido 360 y 305 px respectivamente, sin desbordamiento horizontal. Pausar/activar efectos comprobado en la interfaz. Animación decorativa mediante transformaciones/opacidad, con pausa y respeto de movimiento reducido.

Validación: compilación, pruebas SEO, caché pública, controles decorativos y ausencia de Black Friday en HTML público correctos.

final result: passed

## Revisión del dorado y contraste (30 de noviembre de 2026)

Se incorporó un degradado metálico en la franja navideña, el botón Cotizar del encabezado, la selección móvil y los acentos. El texto morado oscuro (#35123f) sobre los seis tonos del degradado tiene relaciones de contraste de 4,97:1 a 14,04:1. Los títulos pequeños dorados usan un degradado de tonos oscuros, con alternativa legible para colores forzados.

Medición de estilos renderizados y revisión visual en portada, cotización, novedades, visitas y plano. Se corrigieron enlaces lavanda heredados, descripción de galería, etiquetas oscuras sobre fotos, iconos de enlaces, pie del desarrollador, navegación de salto, estados hover, títulos del plano móvil, vista seleccionada y enlaces legales. En móvil de 375 px el ancho de contenido permanece en 360 px. La medición automatizada de fondos planos es una comprobación orientativa; no sustituye una auditoría integral de accesibilidad sobre imágenes y transparencias.

## Ficha móvil, cuotas y plano navideño

Se corrigió el precio de la ficha móvil (morado oscuro sobre blanco hueso) y la tarjeta de cuota mensual (texto blanco y monto dorado sobre morado oscuro). Se ampliaron controles de inicial/plazo a 44 px de alto y textos auxiliares a 13 px. Se comprobó A-04 en dólares: inicial de 30 % y 36 cuotas, y cambio a 40 % y 24 cuotas (USD 1.582,50/mes; inicial USD 25.320). Sin desbordamiento horizontal a 375 px.

El visor incorpora un árbol 3D de más de 70 unidades de altura dentro del parque, adornos agrupados por instancias y nevada mediante un único sistema de partículas. La huella del árbol se comprobó dentro del polígono del parque. Los objetos decorativos no forman parte de los objetivos de selección de lotes. La nieve tiene 720 partículas en móvil y 1.450 en PC; animación limitada a 30 actualizaciones por segundo, sin bucles adicionales y sin recalcular sombras cuando solo cambia la nieve. Pausa manual, movimiento reducido, suspensión cuando la pestaña está oculta y liberación de recursos al salir. Añadida opción «Ver árbol de Navidad» y aclaración de decoración virtual.

Prueba visual del árbol y la nevada en móvil: sin errores de consola. Revisión adicional del menú del visor: fondo claro y texto morado legible. Prueba automatizada de creación, límites de partículas, pausa, movimiento reducido y eliminación de recursos: tests/christmas-plan.mjs.

## Nieve progresiva y contrastes — 1 de diciembre de 2026

Revisados los textos del plano, la ficha móvil y el simulador. Corregidos la etiqueta Navidad y Actualizar estados en escritorio. Contrastes medidos para pares planos: precio 8,61:1; cuota dorada 9,43:1; texto de la tarjeta de cuotas 11,23:1; texto auxiliar 6,71:1. No se detectaron nuevos pares por debajo de 4,5:1 en los textos visibles comprobados de la ficha y el simulador; no constituye certificación integral de accesibilidad.

Acumulación progresiva sobre parque y corredores CAD mediante máscara local. Todos los polígonos de lotes se excluyen de esa máscara; no se altera su disponibilidad ni su selección. Crece durante 120 segundos activos y se limita al parámetro 0,65. El indicador normaliza ese límite a 100 %, sin afirmar que cubre el 100 % del terreno. La caída continúa al llegar al tope. Pausar detiene caída y acumulación. Movimiento reducido mantiene escena estática y su control lo indica.

Durante QA apareció un fallo del shader de acumulación por un identificador reservado; corregido y vuelto a comprobar en WebGL real, sin errores nuevos. Evidencia: .backups/product-design/07-snow-start.png y 08-snow-settled.png; se inspeccionó la capa en 20 %, 72 %, 99 % y 100 % del límite. La captura de inicio usa una vista distinta: referencia de progreso, no comparación de píxeles. Pausa comprobada en 42 %, sin avance durante la pausa. El mapa no desborda a 320 ni a 375 px. Los copos ahora tienen tamaño acotado según profundidad para evitar tapar el plano cuando se aleja.

Pruebas automatizadas: crecimiento intermedio, límite sostenido, continuación de caída al alcanzar el límite, pausa, movimiento reducido, entradas de tiempo inválidas y liberación de recursos.

## Diseño habitual y elección de apariencia

Retirada la campaña navideña de portada y plano: sin árbol, nevada, acumulación, adornos, franja ni mensajes festivos. Retirados sus archivos públicos y la prueba de la escena estacional. La noticia NAVIDAD EN LA MORADA se despublicó conservando el registro; copia del estado anterior en .backups/normal-theme-news-before.json. No hay promociones navideñas activas en el catálogo.

Nuevo sistema de apariencia con variables semánticas. Preferencia morada-color-mode en almacenamiento local, compatibilidad con preferencia del sistema cuando no hay selección previa y sincronización entre controles y pestañas. Icono sol/luna accesible en encabezado y pie; cambio sin recargar ni restablecer el lote o los importes. Documentada la preferencia en Cookies. Tema oscuro con fondo RGB(0,0,0) verificado en navegador. Eliminados bordes y sombras decorativos de superficies principales; se mantienen indicadores de foco de teclado. Degradado del video limitado al 64 % izquierdo con desvanecimiento hacia transparencia; el resto de la imagen permanece libre del degradado.

Revisión visual en claro/oscuro, PC y móvil; portadas, cotización, ficha, opciones del plano, noticias, contacto y preferencias de cookies. Ajustados textos heredados y botones de acción. Escaneo orientativo de contraste para fondos planos sin incidencias nuevas en las vistas móviles finales comprobadas; los textos sobre imágenes se revisaron visualmente. No supone una certificación integral de accesibilidad. Portada sin desbordamiento: contenido 360 px a viewport 375 y 305 px a viewport 320. Conservación de cotización comprobada: USD 517,22/mes antes y después de cambiar tema, mismo lote.

Pruebas: tests/appearance.mjs, SEO, caché, manejo de respuestas del administrador, seguridad del acceso y compilación. Publicación en Cloudflare y fuente en GitHub.

## Portada basada en el video del 4 de diciembre de 2026

Referencia: WhatsApp Video 2026-12-04 at 6.04.11 PM.mp4, 51,85 s, 2658 × 1440. Se inspeccionaron once momentos del recorrido y un fotograma ampliado de la portada. Evidencia en .backups/design-reference: contact-sheet.jpg, hero.jpg, comparison-first.jpg, comparison-final.jpg e implementation-desktop-final.jpg / implementation-mobile-final.jpg. Las comparaciones juntas normalizan el ancho de los contenidos; el video tiene una relación de aspecto distinta. Se evalúa una adaptación al producto, no una copia píxel a píxel.

Dirección: morado #2b0c64, acento #7715e9, blanco hueso #f8f7f2; Nunito Morada existente, titulares grandes y capítulos amplios. Fondo negro puro conservado en modo oscuro. Portada con texto a la izquierda y selección de manzana a la derecha; fotos y video reales sustituyen los espacios vacíos de la referencia. Financiamiento, banda continua, plano, galería, espacios, comunidad, ubicación, llamada a cotizar y preguntas frecuentes forman el recorrido.

Primera revisión: P1, la reorganización móvil anterior enviaba la portada detrás de las secciones nuevas; P2, tamaño mínimo heredado estiraba el video en PC; P2, escala heredada reducía el manifiesto móvil; P2, icono de ubicación sin límite; P2, precio e inicial ocupaban demasiado espacio en 320 px. Corregidos con una lectura común sin reordenamiento del diseño antiguo, filas explícitas en portada móvil, alto mínimo de imagen restablecido, tamaños específicos, iconos de 20 px y precios en dos columnas compactas. Revisión posterior: referencia CSS v5 comprobada, portada primero y texto antes de la tarjeta, documento 305 px en pantalla de 320 px y 375 px en pantalla de 390 px. Sin recortes del precio, botones o textos de novedades y propietarios en las capturas revisadas.

Movimiento: entrada del título por líneas con desfase de 70 ms; manifiesto al entrar en pantalla; transiciones de galería y desplegables; acercamiento sutil de fotos con ratón y banda de texto continua. Transformación y opacidad, sin interceptar desplazamiento ni retrasar navegación. Pausa/reanudación verificadas en navegador: aria-pressed true/false y animation-play-state paused/running. La banda pausa en segundo plano y por defecto con movimiento reducido; títulos omiten desplazamientos para esa preferencia. Prueba de preferencia reducida mediante tests/reference-home.mjs; no se cambió la preferencia del sistema del usuario.

Superficies de fidelidad: tipografía local y jerarquía comprobadas; espaciado y orden móvil corregidos; colores y claro/oscuro revisados; imágenes reales/render etiquetados y sin sustituciones ficticias; contenido conserva condiciones y precios del catálogo. No se copió el precio antiguo de US$24 mil ni se añadieron promesas de financiamiento de la referencia. Selector de manzana D produjo recorrido.html?manzana=D; pestaña Proyecto cambió el panel y preguntas frecuentes expandieron la respuesta. Consola sin errores en la última comprobación. Las secciones de fotos usan desplazamiento horizontal nativo en celular.

Verificación local bloqueada por la política del navegador para 127.0.0.1; revisión visual realizada en la dirección pública ya autorizada después de desplegar. Compilación y pruebas de apariencia, SEO, caché y controles de movimiento aprobadas. Sin dependencias nuevas, servicios de pago ni cambios en clientes/autenticación/analítica. Diferencias intencionales: selección de lote en lugar de un formulario duplicado de datos personales, imágenes existentes del proyecto y cotizador completo conservado en su ruta.

final result: passed

## Más protagonismo de imágenes y movimiento al deslizar

Portada ampliada a una proporción visual 0,8/1,2: video de 640 px frente a texto de 427 px en la vista revisada. En celular aparece primero el video y después el título. Selector trasladado junto al plano, conservando un único heroBlockSelect; selección de manzana E comprobada con recorrido.html?manzana=E. Galería adelantada a continuación de la portada, con imágenes/video de hasta el 70 % de la altura visible en PC y 54 % en móvil. Nueva imagen real del valle junto al manifiesto. Club, parque y alameda con fotografías más altas. Novedades y propietarios con imagen grande y ajuste contain para preservar íntegros los retratos y carteles; versión image-led-home.css?v=2 verificada en navegador, ambas imágenes cargadas y sin recorte.

Nuevos revelados con máscara, opacidad y desplazamiento lateral/vertical al entrar en pantalla, una vez por elemento. Parallax fotográfico nativo con animation-timeline:view(), verificado por estilo calculado reference-photo-drift/view(). Sin interceptar el scroll ni añadir bucles JS por fotograma. El movimiento se desactiva con prefers-reduced-motion y los revelados no se ejecutan al navegar con teclado. Si el navegador no soporta timelines, conserva imágenes y revelados habituales. Se mantienen pausa de banda, precios en vivo y controles estables. No se aplica parallax a los controles del reproductor de video.

Revisión visual PC claro/oscuro y móvil de 390 y 320 px. Documento 375/305 px respectivamente, sin desbordamiento horizontal. Galería El valle operativa; detalle Club Alegra expandido y foto cargada correctamente. Consola sin errores en las vistas comprobadas. Pruebas de movimiento ampliadas para revelar imágenes y omitirlo con movimiento reducido/teclado; apariencia, SEO, caché, análisis CSS y compilación aprobados. Sin librerías, imágenes generadas ni servicios de pago nuevos.

final result: passed
