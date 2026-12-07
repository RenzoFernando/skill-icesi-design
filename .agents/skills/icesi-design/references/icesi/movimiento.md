# Movimiento e intención del puntero

| Evento | Duración | Efecto |
| --- | --- | --- |
| Hover, presión y cambio de estado | 120 ms | Color de fondo, borde o texto. El foco aparece de inmediato. |
| Abrir o cerrar un menú local | 160 ms | Opacidad y hasta 4 px de desplazamiento. |
| Abrir o cerrar panel y diálogo | 200 ms | Opacidad y hasta 8 px de desplazamiento. |

Usar aceleración de entrada `cubic-bezier(0.2, 0, 0, 1)` para revelar y `cubic-bezier(0.4, 0, 1, 1)` para cerrar paneles. Usar transiciones dirigidas a propiedades concretas. En el flujo normal, mostrar la pantalla y habilitar la acción al estar disponible. Reservar animación para controles o paneles breves. Mantener estable la altura alrededor de actualizaciones y números. Evitar paralaje, rebotes, rotaciones de entrada, escalado de tarjetas, revelados por scroll y destellos repetidos de carga. Con `prefers-reduced-motion: reduce`, mostrar cambios de inmediato, usar progreso textual o estático y saltar directamente al ancla.

## Zonas que revelan navegación

Separar el tiempo de intención del puntero de la duración de la transición. Dar margen para volver al panel tras un cruce accidental del borde. Cancelar un cierre pendiente al volver a entrar. En teclado o tacto, responder a la activación explícita y preservar el foco. Aplicar el patrón de triángulo seguro solo donde hay un submenú lateral. [Google Chrome, submenús](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-components/menu.md)

## Movimiento editorial y de trabajo

Reserva una transición desde la parte superior para un menú anclado a la cabecera cuando ayude a explicar su origen. En páginas con foto inicial, una cabecera fija puede cambiar de transparente a una superficie sólida cuando sale del primer bloque. Conserva el tamaño útil de los controles y evita saltos de composición. Los carruseles y videos son decisiones editoriales. Da controles de pausa y navegación cuando se inicien o cambien automáticamente. Usa movimiento breve y reversible en los flujos de trabajo y reduce o suprime el desplazamiento de elementos con la preferencia de movimiento reducido. [Referencias visuales](identidad-digital.md)
