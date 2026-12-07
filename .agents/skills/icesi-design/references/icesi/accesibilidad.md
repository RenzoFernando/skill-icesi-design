# Accesibilidad, teclado y tacto

- Usar contorno visible de 2 px con 2 px de separación, al menos 3:1 contra la superficie adyacente. El foco debe quedar fuera de las franjas persistentes. Incorporar enlace «Saltar al contenido», regiones y nombres accesibles.
- Ordenar el DOM según la lectura. Usar `aria-current="page"` en la navegación principal y `aria-current="location"` en el enlace de la sección activa. En navegación a una pantalla nueva, llevar el foco al título o al contenido principal. Al cerrar un panel o diálogo, volver al control que lo abrió, o al encabezado relacionado si dicho control ya desapareció.
- Cuando un panel sea modal, trasladar el foco al panel, mantenerlo dentro y gestionar Escape. Si hay datos pendientes, reutilizar la misma confirmación de descarte de la acción «Cancelar». Mantener los paneles laterales persistentes en el orden natural de tabulación.
- Usar objetivos de 44 × 44 px para controles accionables, incluyendo menús, iconos, enlaces de la miga y botones de diagrama. Los enlaces en texto corrido pueden permanecer en línea. Los flujos deben poder operarse con teclado y tacto, incluidos los recursos interactivos.
- Mantener ampliación del navegador y pellizco. A 320 px CSS y con texto al 200 %, conservar lectura y acciones. Limitar el desbordamiento horizontal al interior de tablas, código y diagramas que requieran dos dimensiones.
- Meta de producto WCAG 2.2 AA. Contraste mínimo de 4,5:1 para texto normal y 3:1 para texto grande y elementos no textuales necesarios para identificar el control. Probar con teclado, pantalla táctil y lector de pantalla. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Foco en lectura y navegación

Mantén el contorno visible en enlaces, botones y campos. Al cambiar de ruta o seguir un ancla, la región principal y los encabezados con tabindex="-1" pueden anunciar el contexto sin recibir el mismo tratamiento visual que un botón. Cuando el título visible queda debajo de una cabecera persistente, enfoca la región principal y conserva el punto de lectura. Comprueba el siguiente Tab, la lectura del título con tecnología de asistencia y los controles cerca de una franja fija. [WCAG, foco sin ocultar](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
