# Componentes, jerarquía y estados

- Mostrar cerca del título el contexto y la acción a los que el usuario vino. Separar visualmente navegación, contenido y controles. Agrupar mediante espacio, alineación y separadores. Llevar detalles secundarios a un panel, al índice o al historial según el caso. [Apple HIG, Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- Usar el mismo verbo para la misma acción en menús, formularios y confirmaciones. Emplear verbos distintos para efectos distintos, como «Abrir», «Restaurar» y «Aceptar». En el formulario, mantener campos, etiquetas y ayudas juntos y elegir valores iniciales cuando se puedan justificar. [Apple HIG, Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles/)
- Confirmar resultados cerca de la acción. Enviar el foco a un error que requiere intervención y explicar cómo recuperarse. Antes de sustituir una versión final, identificar la versión entrante y la que quedará en el historial. Preservar el texto de un ajuste al cancelar su confirmación de descarte. [Nielsen Norman Group, heurísticas de usabilidad](https://www.nngroup.com/articles/ten-usability-heuristics/)

Estas fuentes orientan el comportamiento. Los colores, la tipografía, la geometría y el uso del logotipo siguen el Manual de Icesi y los tokens de SandBox.

## Comportamientos

| Componente | Regla |
| --- | --- |
| Acción primaria | Una por contexto, con verbo y objeto. Alto de 44 px como mínimo. En escritorio, alinear al final del bloque de acciones o junto al título si aplica a la página. En móvil, permitir ancho completo sin truncar. |
| Acción secundaria y enlace | Botón con contorno para una operación secundaria. Enlace subrayado en texto de lectura y para destinos. Los destinos abren en la misma pestaña por defecto. Identificar tipo de archivo o nueva pestaña cuando corresponda. |
| Campos y selección | Etiqueta persistente encima, ayuda antes del error, requerido indicado por texto o leyenda. Operar opciones con grupos semánticos. Hacer visible el estado elegido con forma y texto. |
| Tarjeta y fila de proyecto | Título accionable, estado, contexto y siguiente paso. Si hay acciones adicionales, darles un control propio. Mantener fila o tarjeta sin salto de tamaño al pasar el puntero. |
| Etiqueta de estado | Rectangular, 12–14 px, breve y con texto. Es informativa. Cuando filtre o cambie estado, usar un control identificado como tal. |
| Índice y navegación | Mostrar página o sección activa con texto y marcador. Usar enlaces para URL o anclas y botones para expandir. Las pestañas se reservan para paneles relacionados y se operan con teclado. |
| Panel y confirmación | Usar panel contextual para ajustes. Confirmación modal para aceptación final, sustitución de una final vigente o descarte de cambios pendientes. Mostrar qué objeto se verá afectado y dónde quedará el usuario. |
| Mensajes | Error de campo junto al control. Si fallan varios campos, incluir un resumen enlazado y enfocarlo al enviar. Confirmación persistente en contexto para cambios de versión. Aviso breve para eventos secundarios sin robar el foco. |
| Carga y reintento | Para lecturas, conservar la estructura y mostrar un indicador estático si hace falta. Para escrituras, conservar datos introducidos, bloquear la repetición de esa misma acción mientras responde y distinguir «Consultando estado» de «Enviado». Ante respuesta incierta, volver a consultar antes de reenviar. |
| Vacío | Separar primera visita, colección vacía, filtros sin resultados, acceso denegado y fallo de carga. Ofrecer un siguiente paso adecuado para cada caso. Un fallo de red conserva la selección y los filtros. |

Comprobar estado normal, hover cuando haya puntero, foco visible, presionado, selección cuando aplique, deshabilitado, envío y error. Si hay una acción bloqueada, explicar qué condición falta junto al control. La acción secundaria y las salidas siguen disponibles cuando el backend procese un trabajo que puede continuar en segundo plano.

## Composición estable

- **Títulos balanceados.** Aplicar `text-wrap: balance` a los encabezados cortos y probar los nombres largos en ambos idiomas. Mantener el flujo normal como respaldo y dejar que palabras o códigos muy largos puedan partirse. Los párrafos extensos conservan su composición de lectura. [MDN, text-wrap-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style)
- **Ancho estable.** Reservar el espacio de la barra de desplazamiento con `scrollbar-gutter: stable` donde su aparición mueva columnas. Mantener el tamaño de botones y filas al pasar el puntero o recibir foco. Usar fondo, contorno o marcador existente para indicar estado sin desplazar el contenido. [MDN, scrollbar-gutter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter)
- **Números comparables.** Usar `font-variant-numeric: tabular-nums` en números de versión, datos tabulados y medidas que se actualizan. Mantener la tipografía normal en texto corrido. [MDN, font-variant-numeric](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric)

## Variantes de componentes

La etiqueta superior es la predeterminada de implementación y permanece en SandBox. La variante flotante de ic_forms tiene etiqueta persistente y puede aplicarse cuando el espacio, el nombre y los estados lo permitan. El [contrato de formularios](formularios.md) cubre campos, opciones, errores y pasos.

La elevación de la propuesta compartida es cero en tarjetas y superficies de trabajo. Un menú o diálogo superpuesto puede tener una sombra leve para separar planos. Mantén radio cero en controles y tarjetas del muestrario. Las esquinas computadas de un producto existente se registran en [evidencia](evidencia.md) y se evalúan dentro de su perfil.
