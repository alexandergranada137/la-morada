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
