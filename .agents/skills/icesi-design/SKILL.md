---
name: icesi-design
description: Diseña, implementa o revisa interfaces web de Universidad Icesi y del proyecto SandBox. Usa esta skill para pantallas, componentes, prototipos y auditorías de interfaz Icesi, incluidos navegación, estados, accesibilidad y flujos de guías en SandBox. Para tareas de backend, aplícala cuando el cambio afecte a un comportamiento visible.
---

# Skill Icesi Design

Identifica el producto, la pantalla, la persona usuaria y su siguiente acción. Confirma si la tarea pide explorar un diseño, implementar una interfaz o revisarla. Lee las referencias que correspondan a ese alcance.

## Flujo de trabajo

| Tarea | Qué hacer y entregar |
| --- | --- |
| Diseñar o prototipar | Identifica las decisiones de marca, la acción principal y los estados que cambian el recorrido. Entrega la composición, su adaptación a pantallas estrechas y los estados relevantes. Si usas datos ficticios, identifícalos. |
| Implementar | Revisa los componentes, tokens y patrones vigentes del proyecto. Cuando una acción dependa del servidor, comprueba su contrato antes de mostrarla como disponible. Prueba el recorrido y sus estados en la interfaz que se pueda ejecutar. |
| Revisar | Examina la pantalla y las reglas aplicables. Documenta hallazgos con evidencia, impacto, ubicación y corrección sugerida. Usa los [criterios de revisión](references/icesi/revision.md). |

Usa el manual vigente de Icesi para los activos y usos de marca. Aplica las decisiones aprobadas del producto a su interfaz. Trata los ejemplos del prototipo como referencia visual y verifica aparte las capacidades de producción. Para otro proyecto Icesi, consulta sus decisiones propias antes de usar valores de SandBox.

## Referencias compartidas

| Tarea | Consulta |
| --- | --- |
| Logotipo, colores y tipografía | [Marca](references/icesi/marca.md) |
| Evaluar una página frente al manual, la web y el Portal de Estudiantes | [Identidad digital](references/icesi/identidad-digital.md) |
| Encuadre, fotografías de comunidad y composición editorial | [Fotografía y composición](references/icesi/fotografia-editorial.md) |
| Usar el ancho disponible y ordenar espacios en blanco | [Retícula y espacio](references/icesi/reticula-y-espacio.md) |
| Barra, miga de pan, índice o submenú | [Navegación](references/icesi/navegacion.md) |
| Scroll, barra verde y cabeceras persistentes | [Desplazamiento](references/icesi/desplazamiento.md) |
| Botones, formularios, estados, mensajes y jerarquía | [Componentes y estados](references/icesi/componentes-y-estados.md) |
| Transiciones, retardos de puntero y movimiento reducido | [Movimiento](references/icesi/movimiento.md) |
| Teclado, tacto, foco, tamaño de controles y contraste | [Accesibilidad](references/icesi/accesibilidad.md) |
| Tema claro u oscuro, idioma y localización | [Temas e idioma](references/icesi/temas-e-idioma.md) |
| Iconos funcionales, ilustraciones y activos visuales | [Iconos e ilustración](references/icesi/ilustracion-e-iconos.md) |

## Perfil de SandBox

- [Perfil y disposición](references/sandbox/perfil.md) y [tokens](references/sandbox/tokens.md) para el lienzo, la tipografía, las superficies rectas y la barra.
- [Proyectos y clasificación](references/sandbox/proyectos-y-clasificacion.md), [lector y versiones](references/sandbox/lector-y-versiones.md) y [cuenta](references/sandbox/cuenta.md) para cada recorrido.
- [Contrato de referencia](references/sandbox/contrato-api.md) para identificar operaciones, estados y permisos que debas contrastar con el backend vigente. [Verificación](references/sandbox/verificacion.md) para los casos de SandBox.

## Entrega

Describe el cambio o hallazgo y las comprobaciones realizadas. Distingue la evidencia observada de lo que quedó sin probar. Si el encargo era visual, compara el resultado en el navegador con el diseño aprobado cuando tengas ambos y corrige diferencias relevantes.
