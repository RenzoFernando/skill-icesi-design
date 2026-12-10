# Formularios y trámites

**Observado.** En el formulario público de Protección de Datos, la etiqueta visible sube al enfocar un campo vacío. Un asterisco externo indica los campos requeridos. Se observan «Correo» y «Verifique su Correo», desplegable con búsqueda, enlace de ayuda y un indicador de tres pasos. «Siguiente» con el primer paso vacío marca seis campos obligatorios y mantiene el paso. Se verificaron clases de Material UI en etiqueta, campo, lista y pasos. [Mediciones y capturas](evidencia.md#formularios-públicos)

## Elegir la etiqueta

| Alcance | Regla |
| --- | --- |
| Propuesta compartida para un formulario nuevo | Mostrar arriba una etiqueta visible y persistente, vinculada con label/for o equivalente. Es el punto de partida para nombres largos, ayudas, traducciones y formularios de varias columnas. |
| Variante observada y compatible | La etiqueta flotante sirve en controles de texto compactos. Sigue siendo la etiqueta nativa y permanece visible en reposo, foco, con valor, autofill, error y deshabilitado. Pasa al borde superior sin cubrir texto ni asterisco. Si no cabe tras el reflujo, usa la etiqueta superior. |
| SandBox | Mantener etiquetas superiores en sus formularios. Cambiar esa variante requiere comprobar densidad y legibilidad con los campos reales. |

Usar el placeholder para un ejemplo breve o para indicar que la lista admite búsqueda. Mantener ayuda y unidades fuera del placeholder. Colocar «Campos obligatorios» cerca del inicio si se usa asterisco, y declarar required o aria-required según el tipo de control. Un asterisco visual puede quedar fuera del borde si comparte la línea y la etiqueta conserva su asociación. [NN/g, etiquetas y placeholders](https://www.nngroup.com/articles/form-design-placeholders/) · [W3C, instrucciones de formulario](https://www.w3.org/WAI/tutorials/forms/instructions/) · [Material Design 3, campos](https://m3.material.io/components/text-fields/overview)

## Comportamiento por estado

| Estado o control | Implementación y prueba |
| --- | --- |
| Reposo y foco | Borde visible y nombre estable. Al enfocar una etiqueta flotante, comprobar que el texto queda completo y que el anillo aparece inmediatamente. Probar también con autofill y zoom. |
| Error | Marca el campo con aria-invalid y vincula el mensaje mediante aria-describedby. Explica el problema y cómo corregirlo. Valida tras una oportunidad de completar el campo o al pedir avanzar. Tras una corrección, actualiza el aviso. Si hay varios fallos, da un resumen y lleva el foco al primero. |
| Correo y verificación | Usa type=email y autocomplete=email. Incluye la confirmación si un error de entrega tiene consecuencias y el flujo aún necesita esa comprobación. Si se incluye, permite pegar/autocompletar y expresa una discrepancia junto a la confirmación. Para un proceso continuo, aplica WCAG sobre entradas redundantes. |
| Selección con búsqueda | Usar select para listas cortas. Para catálogos extensos, ofrecer combobox con opciones, selección clara y estados de carga, vacío y fallo. Flechas mueven la opción activa, Enter confirma, Escape cierra y Tab continúa. Indicar qué pasó cuando se limpia o no hay opciones. |
| Deshabilitado y solo lectura | Distinguir una acción temporalmente inhabilitada de un valor consultable. Explicar por qué se bloquea y qué falta cuando la persona puede intervenir. |
| Paso y revisión | Nombrar el paso actual con aria-current="step". Al avanzar, validar la etapa abierta. «Anterior» conserva valores y permite ajustes. Tras el cambio, enfocar el título de la nueva etapa. Mostrar qué se enviará y qué puede editarse en la revisión. |
| Envío y pantalla final | Mantener el botón y el espacio del mensaje estables. Prevenir duplicados mientras haya una solicitud activa, anunciar espera y usar una confirmación que refleje el resultado real. Ante error, conservar entradas, describir el estado y permitir reintento. Incluir ayuda con un destino útil. |

[Sugerencias de error WCAG](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) · [Entrada redundante WCAG](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) · [NN/g, validación y errores](https://www.nngroup.com/articles/errors-forms-design-guidelines/) · [Validación de formularios WAI](https://www.w3.org/WAI/tutorials/forms/validation/) · [WAI-ARIA, combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)

Comprueba clic, teclado y tacto. Repite con campos largos, textos traducidos, valores recuperados, red lenta y movimiento reducido. Probar el paso y confirmación con datos ficticios en un prototipo o entorno de prueba. [Movimiento](movimiento.md)
