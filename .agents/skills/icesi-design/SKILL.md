---
name: icesi-design
description: Diseña, implementa y audita portales, Biblioteca y demás interfaces digitales de Universidad Icesi. Cubre formularios y trámites, catálogos, páginas editoriales y aplicaciones académicas. Aplica marca, tokens, componentes, accesibilidad y patrones responsive. Incluye el perfil específico de SandBox para proyectos, guías y versiones.
---

# Skill Icesi Design

Identifica el producto, la pantalla, la persona usuaria y su siguiente acción. Confirma si la tarea pide explorar un diseño, implementar una interfaz o revisarla. Lee las referencias que correspondan a ese alcance.

## Flujo de trabajo

| Tarea | Qué hacer y entregar |
| --- | --- |
| Diseñar o prototipar | Identifica las decisiones de marca, la acción principal y los estados que cambian el recorrido. Entrega la composición, su adaptación a pantallas estrechas y los estados relevantes. Si usas datos ficticios, identifícalos. |
| Implementar | Revisa los componentes, tokens y patrones vigentes del proyecto. Cuando una acción dependa del servidor, comprueba su contrato antes de mostrarla como disponible. Prueba el recorrido y sus estados en la interfaz que se pueda ejecutar. |
| Revisar | Examina la pantalla y las reglas aplicables. Documenta hallazgos con evidencia, impacto, ubicación y corrección sugerida. Usa los [criterios de revisión](references/componentes/revision.md). |

Usa el manual vigente para los usos de marca. Identifica cada regla como **norma**, **observación con alcance**, **propuesta compartida** o **decisión de producto**. Toma los [tokens y activos locales](assets/tokens.css) como base de implementación ajustable y compara con la [evidencia visual y mediciones](references/componentes/evidencia.md). Verifica las capacidades de producción por separado. Carga el perfil SandBox cuando el trabajo corresponda a ese producto.

## Referencias compartidas

| Tarea | Consulta |
| --- | --- |
| Logotipo, colores y tipografía | [Marca](references/componentes/marca.md) |
| Evaluar una página frente al manual, la web y el Portal de Estudiantes | [Identidad digital](references/componentes/identidad-digital.md) |
| Encuadre, fotografías de comunidad y composición editorial | [Fotografía y composición](references/componentes/fotografia-editorial.md) |
| Usar el ancho disponible y ordenar espacios en blanco | [Retícula y espacio](references/componentes/reticula-y-espacio.md) |
| Barra, miga de pan, índice o submenú | [Navegación](references/componentes/navegacion.md) |
| Scroll, barra verde y cabeceras persistentes | [Desplazamiento](references/componentes/desplazamiento.md) |
| Botones, estados, mensajes y jerarquía | [Componentes y estados](references/componentes/componentes-y-estados.md) |
| Campos, búsqueda, validación, pasos y cierre de un trámite | [Formularios](references/componentes/formularios.md) |
| Orden y adaptación de portadas, servicios, formularios, catálogos y artículos | [Plantillas](references/componentes/plantillas.md) |
| Capturas de Icesi, estilos medidos, tema oscuro y límites del recorrido | [Evidencia](references/componentes/evidencia.md) |
| Transiciones, retardos de puntero y movimiento reducido | [Movimiento](references/componentes/movimiento.md) |
| Teclado, tacto, foco, tamaño de controles y contraste | [Accesibilidad](references/componentes/accesibilidad.md) |
| Tema claro u oscuro, idioma y localización | [Temas e idioma](references/componentes/temas-e-idioma.md) |
| Iconos funcionales, ilustraciones y activos visuales | [Iconos e ilustración](references/componentes/ilustracion-e-iconos.md) |

## Perfil de SandBox

- [Perfil y disposición](references/sandbox/perfil.md) y [tokens](references/sandbox/tokens.md) para el lienzo, la tipografía, las superficies rectas y la barra.
- [Proyectos y clasificación](references/sandbox/proyectos-y-clasificacion.md), [lector y versiones](references/sandbox/lector-y-versiones.md) y [cuenta](references/sandbox/cuenta.md) para cada recorrido.
- [Contrato de referencia](references/sandbox/contrato-api.md) para identificar operaciones, estados y permisos que debas contrastar con el backend vigente. [Verificación](references/sandbox/verificacion.md) para los casos de SandBox.

## Entrega

Describe el cambio o hallazgo y las comprobaciones realizadas. Distingue la evidencia observada de lo que quedó sin probar. Si el encargo era visual, compara el resultado en el navegador con el diseño aprobado cuando tengas ambos y corrige diferencias relevantes.
