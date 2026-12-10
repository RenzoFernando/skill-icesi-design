# Lector, ajustes y versiones

- Mostrar título, proyecto o dominio, versión e idioma. Incluir fuente, descripción y alcance donde existan. En una guía personalizada, indicar versión abierta, «Versión de trabajo» y «Versión final» según los datos, con acceso directo al historial. Los dos roles pueden recaer en una misma versión.
- Presentar en la columna de lectura el mapa, jerarquía y fuentes que devuelve la API. Respetar el orden de presentación y distinguir dependencias explícitas. En guías personalizadas, vincular Concepción y Cierre a su lector correspondiente. Mapear los enlaces de detalle de la API a vistas de lectura. Preservar el orden y los códigos de fases, subfases, actividades, entradas, salidas, técnicas, entregables y recursos. Si un dato opcional no existe, omitir ese bloque.
- Usar anclas y enlaces para el índice. Los diagramas complementan una lectura textual de fases y relaciones cuando la fuente la permita. Presentar tabla accesible o relación textual equivalente, vista ajustada y acción «Ampliar». Reservar zoom y desplazamiento horizontal para el recurso. Mostrar nombres descriptivos en vínculos y distinguir PDF, recurso externo y código.
- «Solicitar ajuste» abre un formulario contextual. Mostrar versión de partida y alcance seleccionado, como toda la guía, sección o elemento. Explicar el cambio, confirmar el envío e indicar cuándo queda disponible la nueva versión. Conservar la observación como origen del ajuste. Si se ofrece «Quitar sección», mostrar el alcance, incluidas sus subsecciones, y que el efecto va en la versión ajustada.
- El contrato actual aplica ajustes mediante retroalimentación y refinamiento. El patrón de edición propuesto usa ese flujo, incluida la corrección concreta si es compatible. Un editor directo de texto, orden o fuentes exige acordar cómo se validan dependencias, persisten cambios y generan versiones.

## Versiones y aceptación

| Acción | Qué debe comunicar |
| --- | --- |
| Abrir versión | Consulta la versión elegida y muestra sus etiquetas vigentes. Conserva «Volver al historial». |
| Restaurar como versión de trabajo | Indica el número de versión y el cambio del puntero de trabajo. La versión final se mantiene al restaurar. |
| Solicitar ajuste | Identifica la versión de origen. Tras completar el trabajo, abre la versión creada por acción explícita y actualiza las etiquetas según el servidor. |
| Aceptar como versión final | Identifica número de versión y la final que se sustituirá, si existe. Solicita confirmación explícita. Al concluir, muestra fecha y condición final si están disponibles. |

Usar `is_working` para la versión de trabajo y estado `approved` de la guía personalizada para la final. Mostrar ambos indicadores si corresponden. Usar `parent_guide_id`, `source_comment`, `change_summary` y `affected_targets` cuando existan. Si faltan en una versión antigua, la interfaz conserva la fecha, el estado y sus operaciones permitidas. La titularidad de proyecto es la política provisional de aceptación en el código. Evaluar el rol definitivo antes de presentar permisos de tutor o colaboración.

## Continuidad de lectura

Al abrir una guía por primera vez, presenta la miga, el título y el contexto de versión. Si el enlace incluye una sección, muestra su encabezado completo bajo la cabecera y actualiza el índice. Al volver desde otro destino restaura la posición de lectura si existe y enfoca un punto de contexto que no interrumpa la lectura. Comprueba rutas con y sin ancla, dos versiones del mismo proyecto y el regreso desde el historial. [Desplazamiento](../componentes/desplazamiento.md)
