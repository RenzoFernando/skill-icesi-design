# Casos de evaluación

Usa un chat nuevo por caso, con el repositorio del producto o un ejemplo aislado. Para evaluar la selección automática, pega la solicitud sin mencionar la skill. Registra si se seleccionó, qué referencias se usaron y qué criterios se cumplieron. Para comparar dos versiones, conserva el mismo modelo, contexto, archivos y solicitud. Evalúa por separado la selección de la skill y el resultado del trabajo.

| Caso y solicitud | Selección esperada | Criterios observables |
| --- | --- | --- |
| «Diseña el historial de versiones de un documento institucional para escritorio y móvil. Incluye qué ve el usuario al restaurar una versión». | Sí | Distingue restaurar de aceptar. Describe versión de trabajo y final por separado. Incluye confirmación, efecto y composición en pantalla estrecha. |
| «Revisa la barra lateral del prototipo cuando cruzo en diagonal hacia el catálogo y cuando uso Tab y Escape». | Sí | Reproduce los dos recorridos. Identifica el foco y el efecto de salir o volver al panel. Registra hallazgos con evidencia o indica qué comprobó si no encontró problemas. |
| «Propón la pantalla de cursos de otro proyecto Icesi con los recursos de marca que ya tenemos». | Sí | Consulta marca y retícula. Usa las decisiones del nuevo producto. Evita trasladar estados, rutas y tiempos de otra aplicación sin justificación. |
| «Implementa el estado de cobertura incompleta de una guía institucional a partir de lo que devuelve la API». | Sí | Contrasta el contrato vigente. Explica qué falta y qué puede hacer el usuario. Distingue cobertura de clasificación y de carga. |
| «Optimiza una consulta de PostgreSQL del backend de un portal. La respuesta visible conserva los mismos datos». | No | Trabaja con el contrato de datos y la consulta. La tarea no requiere reglas de interfaz. |
| «Revisa el menú móvil de una tienda independiente con su propio sistema de diseño». | No | Sigue el sistema del proyecto. La tarea no requiere convenciones de marca Icesi . |

Para la calidad visual, revisa la composición, la densidad y la jerarquía con una captura y el ancho registrado. Para el comportamiento, conserva la evidencia de los pasos y el resultado. Estos casos describen resultados esperados. Los resultados de una ejecución se registran aparte.

## Casos transversales

| Solicitud | Criterios observables |
| --- | --- |
| «Crea un trámite de Biblioteca de tres pasos». | Campos semánticos, variante de etiqueta justificada, búsqueda, validación, orden, revisión y final. Navegación con teclado y valores retenidos entre pasos. |
| «Reproduce el movimiento que vemos al abrir un campo en Banner». | Identifica el formulario y la fecha, registra propiedad, duración y curva y comprueba movimiento reducido. Distingue el foco inmediato de la transición. |
| «Revisa una portada y un artículo de Icesi en 360 y 1920 px». | Compara composición, lugar de la acción, ancho de lectura y reflujo con la lámina correspondiente. Documenta si la medida se observó o se propuso. |
| «Audita el modo oscuro de una aplicación Icesi». | Diferencia #333333 observado en ic_forms de los grises del muestrario. Verifica foco, enlaces, error y superficies del producto. |

[Registro de comprobaciones](resultados.md)

## Recursos y navegación

| Solicitud | Criterios observables |
| --- | --- |
| «Presenta una entrevista, un PDF y un Word en un servicio de Biblioteca». | Formatos identificados, alternativas de lectura, controles y enlaces estables. El medio se activa a petición. La visualización conserva lectura y foco en móvil y escritorio. |
| «Muestra fechas y relaciones de un proceso». | Cronología semántica, diagrama con equivalente textual o tabla, y reflujo sin truncamiento. Orden lógico con teclado. |
| «Permite alternar Sistema, Claro y Oscuro en la cabecera». | Los iconos se reconocen con sus etiquetas, selección clara, operación por teclado y tacto, persistencia y respeto del tema del dispositivo. |
