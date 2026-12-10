# Movimiento e intención del puntero

## Base para interfaces de trabajo

Los 120, 160 y 200 ms vienen de decisiones de interacción del prototipo de SandBox. Son referencias de implementación. La etiqueta flotante coincide en duración con el formulario observado, con su propia curva. Consulta [movimiento medido](evidencia.md#movimiento-medido) y [tokens](../../assets/tokens.css).

| Evento | Duración propuesta | Efecto |
| --- | --- | --- |
| Hover, presión y cambio de estado | 120 ms | Color de fondo, borde o texto. El foco aparece de inmediato. |
| Abrir o cerrar un menú local | 160 ms | Opacidad y hasta 4 px de desplazamiento. |
| Abrir o cerrar panel y diálogo | 200 ms | Opacidad y hasta 8 px de desplazamiento. |

Usar aceleración de entrada `cubic-bezier(0.2, 0, 0, 1)` para revelar y `cubic-bezier(0.4, 0, 1, 1)` para cerrar paneles. Usar transiciones dirigidas a propiedades concretas. En el flujo normal, mostrar la pantalla y habilitar la acción al estar disponible. Reservar animación para controles o paneles breves. Mantener estable la altura alrededor de actualizaciones y números. Evitar paralaje, rebotes, rotaciones de entrada, escalado de tarjetas, revelados por scroll y destellos repetidos de carga. Con `prefers-reduced-motion: reduce`, mostrar cambios de inmediato, usar progreso textual o estático y saltar directamente al ancla.

## Zonas que revelan navegación

Separar el tiempo de intención del puntero de la duración de la transición. Dar margen para volver al panel tras un cruce accidental del borde. Cancelar un cierre pendiente al volver a entrar. En teclado o tacto, responder a la activación explícita y preservar el foco. Aplicar el patrón de triángulo seguro solo donde hay un submenú lateral. [Google Chrome, submenús](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-components/menu.md)

## Movimiento editorial y de trabajo

Reserva una transición desde la parte superior para un menú anclado a la cabecera cuando ayude a explicar su origen. En páginas con foto inicial, una cabecera fija puede cambiar de transparente a una superficie sólida cuando sale del primer bloque. Conserva el tamaño útil de los controles y evita saltos de composición. Los carruseles y videos son decisiones editoriales. Da controles de pausa y navegación cuando se inicien o cambien automáticamente. Usa movimiento breve y reversible en los flujos de trabajo y reduce o suprime el desplazamiento de elementos con la preferencia de movimiento reducido. [Referencias visuales](identidad-digital.md)

## Campos, selección, pasos y espera

| Componente | Estado y propuesta compartida |
| --- | --- |
| Etiqueta flotante | 200 ms con cubic-bezier(0, 0, .2, 1) al subir o bajar si corresponde. Animar transform. Aplicar el foco funcional al instante. Con etiqueta superior, el nombre conserva su posición. |
| Selector con búsqueda | Apertura inmediata o aparición en 160 ms. Enfocar el campo desde el inicio; conservarlo al destacar resultados. Mantener mecanografía y teclado activos mientras se muestra la lista. |
| Indicador y cambio de paso | Actualizar estado y foco al mismo tiempo. Se puede revelar el panel nuevo con opacidad en 180 ms. Mantener la región y sus acciones ancladas mientras cambian los campos. |
| Carga y validación | Anunciar el cambio de estado. Reservar el espacio del mensaje, conservar valores y desactivar la acción mientras se procesa. Si el progreso es desconocido, usar texto y, si hace falta, un indicador breve. En movimiento reducido, usar texto o una marca estática. |
| Menú superior y tema | El ejemplo usa 220 ms para revelar un panel. Cambiar tema de inmediato en la muestra. Si el producto anima el cambio de color, usar propiedades concretas, evitar flashes y respetar movimiento reducido. |
| Carrusel editorial | Comparar la duración y la pausa automática con el contenido que se debe leer. Proveer pausa, anterior y siguiente. Al reducir movimiento, evita avance automático y transiciones largas. |

Verifica cambios reales de foco y estado. Inspecciona propiedades computadas y tiempos efectivos por componente, incluyendo interrupción, cierre, foco rápido y preferencia reducida. [Material Design 3, movimiento](https://m3.material.io/styles/motion/overview) · [WCAG, animación por interacción](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [WCAG, pausa y detención](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
