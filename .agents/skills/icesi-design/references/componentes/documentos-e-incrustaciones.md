# Documentos, presentaciones y vistas incrustadas

## Ficha de un archivo

Muestra título descriptivo, formato, tamaño conocido, idioma, versión o fecha y acción. Distingue «Abrir», «Descargar» y «Editar» cuando sean operaciones disponibles y tengan efectos distintos. Para un formulario, calendario o procedimiento, muestra la información imprescindible en el HTML de la pantalla y enlaza la edición original cuando el fin sea trabajar sobre el archivo. Mantén la apariencia original de las páginas sobre un fondo claro o neutro; la interfaz cambia con el tema.

| Tipo | Presentación y fallback |
| --- | --- |
| PDF | Usa encabezados etiquetados, orden de lectura, búsqueda y texto seleccionable. Para un escaneo, prepara OCR y corrige la estructura. Si se ofrece vista previa, cargarla a petición en un iframe con title y enlace visible al original. |
| Word / DOCX | Publica una versión HTML estructurada para lectura o un PDF etiquetado para una edición de consulta. Ofrece el DOCX para editar. Un visor aprobado puede mostrar el original previa confirmación de permisos y compatibilidad. Conserva siempre el enlace y la versión legible. |
| Presentación o diapositivas | Mostrar una vista con título, diapositiva actual y total, controles anterior/siguiente y opción de ampliar. Mantener relaciones, títulos y orden de lectura en un equivalente HTML o textual. Ofrecer archivo original para reutilización autorizada. |
| Hoja, tabla y datos | Extraer una vista acotada al propósito, con encabezados de tabla, unidad, fecha de corte y fuente. Ofrecer CSV/XLSX cuando la tarea requiera manipulación. Si hay scroll horizontal, limitarlo a la tabla. |
| Código, texto o versión | Exponer HTML semántico, copia cuando sea útil, nombres de versión y descripción de cambios. El documento previo y el vigente deben tener rutas identificables. |

## Por ancho y estado

- **Móvil.** Muestra la ficha y la versión HTML primero. Para un archivo de página completa abre el lector del sistema desde un enlace voluntario. No fuerces navegación dentro de un visor fijo y pequeño.
- **Tablet.** La ficha y una vista opcional pueden coexistir si el área de lectura conserva tamaño y controles. Apila si el scroll interno estorba la tarea.
- **Escritorio.** Empieza con una vista de 420–700 px de alto según el documento, con acciones fuera de la región desplazable. Usa pantalla completa cuando la lectura lo requiera.
- **Cargando, bloqueado o vencido.** Reserva el espacio después de activar la vista, rotula el estado y conserva el enlace que sí se pueda usar. Un timeout no prueba que el archivo falle si el visor navega en un iframe ajeno; no anuncies éxito por un evento load sin verificar contenido.
- **Persistencia y acceso.** Respeta la autenticación institucional. Evita enviar archivos restringidos a visores externos. Para iframes de terceros, revisa permisos, cookies, política de carga e identidad del sitio. Usa título y permisos mínimos compatibles. Mantén las descargas en la ficha aunque el iframe deje de operar.

[W3C, técnicas PDF](https://www.w3.org/WAI/WCAG22/Techniques/#pdf) · [MDN, iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) · [Imagen institucional, plantillas](https://www.icesi.edu.co/imagen-institucional/)

El muestrario incrusta una ficha local etiquetada y ofrece un enlace al manual oficial. La respuesta del servidor de ese manual restringe la incrustación a los dominios autorizados. Para Word, el muestrario usa una versión HTML propia y enlaza la plantilla DOCX del banco. [Ejemplos de documentos](https://renzofernando.github.io/skill-icesi-design/#recursos/documentos)
