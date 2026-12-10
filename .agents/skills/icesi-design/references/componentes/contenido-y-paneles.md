# Noticias, enlaces y paneles

## Enlaces, acciones y noticias

- **En texto.** Usa enlace semántico, contraste adecuado y subrayado visible con offset. El nombre identifica el tema o recurso. Conservar el subrayado con foco y puntero. Distingue un enlace interno, un archivo y un sitio externo solo cuando esa diferencia ayude a decidir. Si abre otra pestaña por necesidad, indícalo junto al enlace y conserva el foco del sitio de origen. Separa icono lineal y texto con 4–8 px.
- **En navegación.** Conserva la ubicación y el estilo de enlaces vecinos. Marca el destino activo con aria-current y una señal visible como subrayado o línea. Evita una flecha en cada destino. En contenido, la flecha puede orientar «Abrir» o «Ir al servicio» cuando realmente hay un desplazamiento o salida.
- **Acciones.** Un botón inicia una acción o cambia estado. Un enlace abre un destino. La descarga anuncia formato y tamaño cuando son conocidos. Si un enlace necesita autenticación o acceso limitado, indícalo antes de que la persona lo siga.
- **Noticias y eventos.** Ordena sección, titular, fecha, resumen y recurso visual. Un enlace por destino en cada tarjeta mantiene claro el recorrido. En el artículo, separa miga, autoría, fecha publicada y actualización si son pertinentes. Ubica créditos y pie junto a la imagen. Para eventos, muestra hora, zona, sede o modalidad y estado del registro. En móvil evita texto sobrepuesto o laterales fijos. En tablet y escritorio conserva la medida de lectura y agrupa artículos relacionados. [Plantillas](plantillas.md)

## Elegir cómo aparece una capa

| Patrón | Cuándo y cómo crearlo |
| --- | --- |
| Menú desplegable | Elegir destinos o acciones breves. Botón con estado expandido y nombre, teclado coherente con el patrón y Escape. Sitúalo con la misma retícula, ajusta al viewport y evita cortarlo en móvil. |
| Selector de tema | Control propio con iconos lineales de monitor, sol y luna, texto, foco y marca de selección. Mostrar Sistema, Claro y Oscuro. La elección respeta y conserva la preferencia. [Temas](temas-e-idioma.md) |
| Acordeón o panel incrustado | Mostrar contexto secundario en un encabezado reconocible. Reserva una tarjeta o fila por tema. En móvil usa el ancho completo y permite que el documento siga desplazándose. |
| Tooltip o ayuda breve | Información complementaria que aparece con puntero y foco. Conserva visibilidad al cruzar al contenido cuando aplique. Permite cerrar sin perder el control. Para ayuda necesaria, muestra texto junto al campo. |
| Confirmación o diálogo modal | Usa modal para una decisión o tarea que exige suspender el fondo. Título, contexto, cierre visible y acciones claras. Conserva el foco dentro, Escape y devolución al activador. Si el contenido es largo, enfoca el título; en móvil deja scroll interno y acceso al cierre. Para decisiones irreversibles, el foco inicial favorece la opción segura. |
| Mensaje breve, banner y avisos | Anuncia un resultado no intrusivo con status; usa alert cuando la respuesta sea urgente. Evita que una notificación temporal sea el único lugar donde se comunica un resultado o error importante. Un banner de sesión informa el alcance y el siguiente paso. |

En escritorio, alinea el menú local con su activador y reserva el modal para contenido independiente. En tablet verifica orientación y margen útil. En móvil haz que las capas quepan con teclado virtual y zoom, y devuelve al encabezado o al control sin perder avance. Prueba salir con Escape y Tab, tocar el fondo, abrir varias capas consecutivas y usar movimiento reducido.

[WCAG, propósito del enlace](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) · [WAI-ARIA, menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) · [WAI-ARIA, diálogo modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
