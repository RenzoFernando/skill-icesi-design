# Orden visual por plantilla

Estas composiciones son propuestas reutilizables. Biblioteca orienta los servicios y catálogos. La web principal aporta portadas y artículos. Banner aporta orientación por áreas de trabajo e ic_forms aporta trámites. Las [capturas y mediciones](evidencia.md) permiten ver cuáles son patrones compartidos y cuáles dependen de una plantilla.

| Plantilla | Orden recomendado | Acción y espacio |
| --- | --- | --- |
| Portada | Marca y navegación → encabezado editorial → accesos frecuentes → contenido agrupado → pie. | Integrar la acción principal con el encabezado. Usar 32 a 64 px entre bandas según ancho. Si hay foto, conservar foco y una superficie legible para el mensaje. |
| Portal y lista de servicios | Encabezado → título y descripción corta → búsqueda → servicios → ayuda o pie. | Alinear búsqueda con resultados. Expandir el área de resultados si hay pocas filas. Usar scroll interno solo con muchos resultados y con región operable. Entre búsqueda y resultados usar 16–24 px. |
| Formulario | Miga o regreso → título → contexto → pasos → grupo de campos → acciones → confirmación. | Poner ayuda junto al contexto o después del formulario en móvil. Separar grupos 24–32 px y controles relacionados 12–16 px. «Siguiente» o el envío aparecen en un lugar predecible. |
| Catálogo | Miga → título → filtros → recuento o estado → resultados → paginación si hace falta. | Separar filtros y resultados 16–24 px. Conservar los filtros al volver de una ficha. Poner la acción dentro de cada recurso con un nombre comprensible. |
| Artículo | Miga y categoría → título y resumen → imagen con atribución si aplica → contenido → recursos relacionados. | Conservar 65–75 caracteres aproximados por línea. Distribuir 16–24 px entre párrafos y 32–48 px entre secciones. En artículos largos, incluir un índice que se pueda recorrer con teclado. |

## Adaptación

- **360 px.** Una sola columna y desplazamiento vertical continuo. Apila filtros y acciones cuando los textos no quepan. Mantén nombres, foco y botones alcanzables.
- **768 px.** Añade una segunda columna únicamente cuando los elementos conservan su ancho útil. Mantén la navegación disponible en el mismo orden. La guía y el formulario pueden conservar una sola columna.
- **1280 y 1920 px.** Amplía listas, tarjetas y paneles comparables. Acota la prosa y los campos a su medida funcional. Verifica trama, títulos y acciones con contenido real. Rellena el espacio disponible cuando aporte comparación u orientación.

Los valores numéricos son una propuesta CSS común. Los quiebres del producto se eligen cuando fallan las medidas mínimas, la jerarquía o el recorrido con teclado. Mide cada región; un título centrado en una vista amplia puede pertenecer a un bloque editorial y requerir una medida diferente en móvil. [Retícula y espacio](reticula-y-espacio.md) · [Tokens CSS](../../assets/tokens.css)
