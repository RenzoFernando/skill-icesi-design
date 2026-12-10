# Proyectos, clasificación y generación

«Mis proyectos» reúne el recorrido privado y «Catálogo de guías» abre las guías base. El proyecto mantiene un contexto reconocible desde la caracterización hasta el historial. «Trabajos» puede aparecer como actividad dentro del proyecto. Usar nombres de pantallas y navegación visibles aunque varias vistas compartan un mismo diseño. Mostrar el árbol de ubicación con la [miga de pan](../componentes/navegacion.md), incluida al seguir un enlace directo a una guía o versión histórica.

## Clasificación y cobertura

| Señal | Mensaje y siguiente paso |
| --- | --- |
| Sin clasificación | «Clasificar proyecto» cuando la caracterización esté lista. Si falta información en el formulario, mostrar qué completar primero. |
| `information_insufficient` | «Necesitamos más información». Enlazar a «Responder aclaraciones» y mostrar las preguntas vigentes. |
| Clasificación no vigente o reclasificación en curso | Rotular el resultado anterior si se mantiene visible. Ofrecer reclasificar o consultar el trabajo en curso. Dejar «Generar guía» condicionada al resultado vigente. |
| `classifiable` y cobertura suficiente | Mostrar dominios confirmados y, cuando el contrato lo indique, el carácter mixto. Habilitar «Generar guía». Presentar las implicaciones metodológicas que los datos permitan sustentar. |
| Clasificación válida y cobertura incompleta | Mostrar el dominio o etapa transversal faltante y la explicación de por qué se bloquea «Generar guía». Ofrecer consultar el catálogo si es útil. |
| `out_of_scope` | «El proyecto está fuera del alcance del catálogo». Explicar el siguiente paso disponible y mantener la caracterización accesible. |

Usar el estado y la elegibilidad devueltos por el backend. Convertir razones a microtexto comprensible y localizable. Si la API solo ofrece una razón libre, evitar inferir reglas de negocio a partir de coincidencias textuales. Mostrar el estado localizado y el detalle original cuando resulte útil, y acordar códigos estructurados para la integración completa.

## Trabajos asíncronos

La API distingue `PENDING`, `PROCESSING`, `COMPLETED`, `FAILED` y `CANCELLED`. La pantalla muestra acción, estado y, si existe, etapa o dominio de `progress`. Usar un indicador indeterminado cuando el servidor carezca de un porcentaje real. Nunca convertir tiempos experimentales en promesas de entrega. Al regresar al proyecto o recargar, retomar la consulta por identificador y verificar si ya existe un trabajo activo. Al terminar, presentar «Ver clasificación», «Ver guía» o «Ver versión ajustada» según el resultado.

Un fallo de conexión durante la consulta muestra «No pudimos consultar el estado» y «Volver a consultar». Un fallo confirmado del trabajo permite «Reintentar» cuando la operación esté habilitada. Un estado cancelado se presenta como resultado. Mostrar un control de cancelación solo si se confirma un endpoint que pueda ejecutarlo. La evaluación del anteproyecto registró recorridos integrados de varios minutos, por lo que el estado debe entenderse al volver al proyecto, incluso si la pantalla de origen ya se cerró. Anteproyecto, § 8.
