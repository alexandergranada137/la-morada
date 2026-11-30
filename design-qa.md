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
