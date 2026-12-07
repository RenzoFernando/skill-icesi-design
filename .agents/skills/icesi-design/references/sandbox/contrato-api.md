# Referencia del contrato de SandBox

La revisión estática del backend se hizo sobre `f97e033` de `sandbox-backend`. La guía usa como referencias `README.md`, `docs/architecture.md`, `docs/estructura_lectura_guias.md`, `docs/saamfi-devops.md`, `app/api/routes/`, `app/schemas/api.py`, `app/db/enums.py` y `app/prototype/guide-workspace/`. Las rutas de la tabla se abrevian bajo el prefijo habitual `/api`. La interfaz web seguirá siendo independiente de las vistas de mantenimiento.

Esta referencia proviene de una revisión concreta. Verificar el contrato vigente del backend al implementar, y vincular la versión consultada cuando cambie una operación, estado o permiso.

## Vistas y operaciones

| Vista | Experiencia propuesta | Contrato actual o condición |
| --- | --- | --- |
| Mis proyectos | Listado con título, fecha, estado y punto de reanudación. Acción «Nuevo proyecto». Distinguir primera visita y error. | `GET /projects` con `limit` y `offset`. `GET /projects/ready-for-guide` aporta disponibilidad, motivo, guía reciente o trabajo activo cuando existan. |
| Nuevo proyecto y caracterización | Campos agrupados por intención. Mostrar qué se guardó y qué falta. Solicitar el enunciado como texto y separar registro del proyecto del envío a clasificar. | `POST /projects`, `POST /projects/{id}/documents`, `GET /catalog/characteristics`, `PUT /projects/{id}/characteristics`. El enunciado se envía como `content_markdown`. Un flujo de carga de archivos y la recuperación de campos de un borrador entre dispositivos requieren verificar o ampliar el contrato. |
| Resumen del proyecto | Datos del proyecto, clasificación vigente, dominios, cobertura y siguiente acción. Permitir volver al punto de decisión con el contexto a la vista. | `GET /projects/{id}`, `GET /projects/{id}/classifications/latest` y elegibilidad de generación. |
| Aclaraciones | Preguntas del ciclo actual, estado de respuestas y acción «Enviar respuestas». Conservar lo escrito al fallar el envío. | Lectura y guardado en `/projects/{id}/classifications/{run_id}/clarifications`. El envío a reclasificar usa `/submit`. Aplicar la identidad de cada pregunta según el contrato. |
| Clasificación, generación y refinamiento | Resumen contextual que puede cerrarse o abandonarse para seguir trabajando. Enlaces al trabajo y a su resultado. | Clasificación comenzada con `POST /projects/{id}/classify`, generación con `POST /projects/{id}/guides`, ajuste con `POST /guides/{id}/feedback`. Consultar `GET /jobs/{job_id}` y `GET /projects/{id}/jobs`. |
| Catálogo y lector de guía base | Guías por dominio y transversales. Anunciar idioma, versión y propósito. Ofrecer un lector estable y navegación entre fases. | `GET /guides?guide_type=base`, `GET /guides/{id}`. Se exponen bases publicadas o aprobadas. El catálogo descrito incluye Software, IA/ML, IoT, Concepción y Cierre. La guía base IAG forma parte del trabajo previsto para PdG II. |
| Lector de guía personalizada | Leer el documento y sus fuentes, abrir observaciones, solicitar un ajuste o acceder al historial. | `GET /guides/{id}` y `GET /guides/{id}/feedback`. El backend comprueba titularidad. |
| Historial | Versión, fecha, relación de origen y resumen de cambios cuando existan. Abrir, restaurar y aceptar son acciones distintas. | `GET /projects/{id}/guides`, `POST /guides/{id}/restore` y `POST /guides/{id}/accept`. |
| Cuenta y acceso | Inicio institucional, estado de sesión, apariencia e idioma. Cerrar sesión desde cuenta. | Identidad SAAMFI pendiente de integración. El modo de desarrollo local usa un usuario configurado. La disponibilidad pública del catálogo como experiencia de producto se decide con Icesi. |

## Decisiones abiertas del piloto

1. **Primera vista y alcance del piloto.** La propuesta abre «Mis proyectos» al entrar y enlaza el catálogo desde la barra lateral. Confirmar si el piloto necesita también una portada pública y qué puede ver un visitante.
2. **Edición de guías y roles.** Confirmar si el refinamiento versionado cubre el piloto o si se necesita edición manual directa. Validar quién puede consultar, ajustar o aceptar, especialmente para tutores y proyectos compartidos.
3. **Integración y contenido bilingüe.** Acordar el flujo aprobado de identidad y cierre de sesión, la firma de marca disponible y si las guías académicas requieren ediciones en ambos idiomas. La interfaz se diseña bilingüe desde el inicio.
4. **Implementación.** Definir stack, librerías y estrategia de pruebas después de cerrar los patrones del lector y una primera secuencia de pantallas. El diseño se puede aplicar en un frontend separado conectado al contrato local existente.
