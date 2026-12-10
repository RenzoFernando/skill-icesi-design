# Perfil de diseño de SandBox

## Propósito e identidad del producto

El anteproyecto *SANDBOX - Versión 3.0* plantea caracterizar proyectos tecnológicos, reconocer componentes de uno o más dominios y componer una orientación adaptada con fuentes metodológicas y decisión final humana. Los estudiantes y responsables de proyecto son usuarios directos. Los tutores y validadores aportan contexto de evaluación. Sus permisos y el acceso a proyectos ajenos dependen del alcance de producto y de la integración institucional. Anteproyecto, Contexto, Objetivo General, §§ 4.1–4.4, 5.3 y 8.

La disposición de módulos de «Mis proyectos» es fija. El índice desplegable es un control de lectura. SandBox conserva el azul Icesi, la geometría recta y la navegación lateral del prototipo, con los ajustes que siguen.

## Escala tipográfica

| Estilo | Tamaño / interlínea | Peso |
| --- | --- | --- |
| Nombre SandBox en encabezado | 16/24 | 650 |
| Navegación y cuenta en encabezado o barra | 13/20. Etiqueta lateral 12 px en v0.6. | 400–500. Destino activo 650. |
| Título de página | 25/33 móvil, 28/36 tablet, 30/38 escritorio | 650 |
| Sección | 19/27 móvil y tablet, 21/29 escritorio | 600 |
| Subsección y título de fila | 15–16/23 | 550 |
| Texto de lectura | 15/24 | 400 |
| Controles, tablas y ayuda | 13/20. Campos de entrada 16/24. | 400–550. Acción primaria 600. |
| Metadato y etiqueta de estado | 12/18 | 400–500 |

Expresar medidas de texto con unidades escalables. Alinear párrafos y títulos a la izquierda. Conservar la escala de lectura en 65–75 `ch` cuando el espacio lo permita. Dar jerarquía por posición, tamaño, espacio y color antes de subir el peso. En navegación, destacar solo el área activa y mantener una señal adicional de selección. Evitar pesos inferiores a 400 para texto funcional. Usar una jerarquía de encabezados semántica y `text-wrap: balance` para títulos cortos de varias líneas.

## Retícula y configuración de la aplicación

| Ancho CSS | Margen lateral | Retícula | Comportamiento |
| --- | --- | --- | --- |
| Móvil hasta 767 px | 16 px | 4 columnas, separación 16 px | Una columna funcional. Navegación en menú, índice de guía desplegable y edición como vista de ancho completo. |
| Tablet 768–1199 px | 20 px | 8 columnas, separación 20 px | Menú superior hasta 1023 px y barra lateral de 80 px desde 1024 px. Formulario de una columna, agrupaciones breves en dos cuando quepan. Índice desplegable o lateral con espacio suficiente. |
| Escritorio desde 1200 px | 24 px. Hasta 32 px desde 1600 px. | 12 columnas fluidas, separación 24 px. | Barra lateral fija de 80 px en v0.6. La variante expansible anterior medía 68 px plegada y unos 236 px abierta. Índice de 208–224 px junto a la columna de lectura. |

El encabezado y la superficie de trabajo tienen contenedores propios. Usar el ancho disponible para listas, historial, catálogo y paneles. Limitar la longitud del párrafo en la columna de lectura y el ancho de los formularios según sus campos. La barra fija mantiene el ancho de trabajo. Cualquier panel de navegación superpuesto conserva esa medida, como ocurría con la variante de barra expandida. El camino de regreso, el foco y la sección activa se conservan.

Usar escala de separación 4, 8, 12, 16, 24, 32, 48 y 64 px. Usar bordes de 1 px, indicador de selección de 3 px y radio 0 en tarjetas, campos, botones, etiquetas, paneles, menús y diálogos. Alinear bordes de superficies anidadas a la misma retícula. La regla `radio interior = max(0, radio exterior − separación interior)` explica cómo mantener esquinas concéntricas cuando existe un radio. En SandBox, ambas superficies usan 0 y los bordes se separan mediante espacio o una línea compartida. Los elementos gráficos con curvas propias, como el logotipo oficial o el círculo que forma una lupa, conservan su geometría.

## Encabezado, barra lateral, cuenta y pie

- **Encabezado**. Nombre SandBox y botón del menú de navegación a la izquierda. Cuenta, idioma y tema a la derecha. La cabecera es compacta, con altura mínima de 56 px y tipografía propia. Permitir expansión cuando aumente el texto. Reservar el tamaño de título grande para el contenido.
- **Variante expansible del prototipo v0.4**. Plegada, mostrar el símbolo institucional y los accesos con iconos de 20 px. Expandida, revelar el logotipo horizontal completo, etiquetas de navegación y acceso a las guías base. Usar el azul Icesi detrás de la versión blanca. Tomar el símbolo del recurso institucional que lo proporciona. En escritorio, abrir al entrar con un puntero preciso y cerrar al salir. Proveer botón con estado expandido, apertura explícita para teclado y tacto y cierre con Escape. En móvil, mostrar un panel de navegación activado por el botón.
- **Cuenta**. Mostrar avatar lineal y nombre legible cuando haya espacio. El desplegable identifica persona y rol con el dato respaldado por la sesión, seguido de «Cerrar sesión». En formato compacto conservar la etiqueta accesible y el nombre dentro del desplegable.
- **Contexto de página**. Colocar la miga de pan sobre el título de las páginas internas, alineada con la columna de contenido. Título y acción principal en el bloque de contenido. En lector, integrar la versión visible y el acceso al historial a ese bloque. Limitar la cabecera persistente a una franja y compensarla al enfocar o navegar a un ancla. Aplicar el [patrón de navegación](../componentes/navegacion.md).
- **Pie**. En flujo normal, alineado con el contenido. Identificación «SandBox · Universidad Icesi». Incluir ayuda, accesibilidad o privacidad únicamente con destinos reales aprobados. En móvil, apilar los enlaces. Mantener la acción de cerrar sesión en cuenta, en una posición coherente entre tamaños.

## Ritmo de la barra y fondo claro

Como valores del prototipo v0.4, abrir al pasar el puntero después de 120 ms, esperar 280 ms al salir y animar el ancho en 220 ms. Volver a entrar cancela el cierre pendiente. El botón responde de inmediato y la preferencia de movimiento reducido suprime la animación. Evaluar estos valores en el uso real antes de trasladarlos a otro producto.

El modo claro v0.4 usa lienzo blanco. Los límites de paneles, el espaciado y un acento institucional indican agrupaciones. Las vistas de trabajo siguen siendo fluidas y el lector conserva su ancho de línea. La ilustración del prototipo es un ejemplo. Los recursos ilustrados futuros se rigen por la [guía de ilustración](../componentes/ilustracion-e-iconos.md).

## Oscuro en el prototipo v0.5

El lienzo y la interfaz de trabajo usan grises de carbón. Azul Icesi identifica la celda del logotipo y las acciones principales. El amarillo marca el destino activo y el foco. El diagrama destacado cambia a una superficie gris neutral y conserva su señal amarilla. Esta adaptación traslada el criterio del Portal de Estudiantes a la navegación propia de SandBox. [Tokens](tokens.md)

## Navegación en el prototipo v0.6

En escritorio, la barra fija toma del Portal de Estudiantes la idea de acceso rápido. Muestra «Proyectos» y «Guías» con iconos de 20 px, etiqueta visible y una línea lateral para el área activa. Mantiene ancho y contenido al pasar el puntero. La cabecera usa el símbolo oficial en celda azul y el menú abierto muestra el logotipo completo.

El botón «Menú» abre bajo la cabecera un plano carbón inspirado en la apertura superior de la web de Icesi. Agrupa Proyectos, Catálogo y Guías base en tres columnas amplias y en una columna en móvil. El plano usa amarillo para encabezados y selección. El cierre queda en su cabecera, incluso cuando el menú debe desplazarse. Entra en 220 ms con un recorrido vertical corto. Con movimiento reducido se abre sin transición.

Por debajo de 1024 px, el botón reúne todos los destinos y la barra lateral queda fuera de la vista. Se conserva el punto de lectura al cerrar con Escape, el botón de cierre o el fondo. Seleccionar un enlace lleva a su destino y actualiza la miga o el título. La variante expansible de v0.4 documenta una interacción distinta que se puede evaluar en otras superficies. [Navegación](../componentes/navegacion.md) · [Desplazamiento](../componentes/desplazamiento.md) · [Tokens](tokens.md)

## Formularios de SandBox

Mantén la etiqueta superior de forma persistente. Usa la referencia compartida para estados, validación, ayuda, agrupación y foco. La etiqueta flotante queda disponible como variante general para otros productos y se muestra en el muestrario. [Formularios](../componentes/formularios.md)
