# Cronologías, árboles, diagramas y datos

Elige qué debe entender la persona antes de diseñar la forma. La secuencia, las relaciones y los valores se pueden leer mediante una alternativa HTML. Titula lo que se muestra, indica fuente, versión, fecha o unidades, y añade una descripción textual que explique los hallazgos. Usa superficies rectas, etiquetas de interfaz y colores que conserven contraste en ambos temas.

| Patrón | Estructura y comportamiento |
| --- | --- |
| Línea de tiempo | Lista ordenada con fecha, título y descripción breve por hito. Usa time con datetime. Diferencia programado, en curso y finalizado con texto. Una línea vertical conserva orden y reflujo en móvil. Una horizontal solo cuando el tiempo es eje de comparación y hay espacio. |
| Árbol de contenidos u organización | Jerarquía de listas y detalles desplegables para lectura. Incluye iniciales o cargos en texto y niveles reconocibles por sangría, línea y etiqueta. Si la función exige selección y navegación de archivo, aplica el patrón treeview con flechas, Inicio/Fin y focos gestionados. En móvil usa niveles consecutivos si el ancho limita la sangría. |
| Diagrama de flujo, dependencias u organigrama | Nombres que se entiendan sin color y flechas con dirección. En pantallas amplias usa SVG o HTML con proporción y una jerarquía de lectura coherente. En móvil ofrece lista ordenada o tabla de relaciones. Si hay zoom o arrastre, agrega botones de ampliar, reducir y restablecer y un equivalente de teclado. |
| Gráfico y tabla | Leyenda, unidades, período y datos. Acompaña la gráfica con resumen de tendencias y tabla cuando se necesiten valores exactos. Usa patrones, símbolos y etiquetas junto al color. En móvil elige un gráfico sencillo o una tabla de pocas columnas. Limita el desplazamiento horizontal a la región nombrada. |
| Mapa | Dirección o lugares en HTML, lista de destinos y enlace de indicaciones. Carga el mapa interactivo por acción cuando sea pesado. Da controles visibles y permite salir sin capturar scroll o teclado. Conserva la atribución. |
| Contenido 3D o interactivo | Póster inicial, objetivo, leyenda y controles de giro, zoom y restablecer si se ofrecen. Incluye capturas, descripción o ficha para equipos sin aceleración, con movimiento reducido o con conectividad limitada. |

Comprueba que el significado siga completo a 360, 768, 1280 y 1920 px, con zoom y teclado. Si el recurso contiene mucho detalle, proporciona una opción voluntaria para expandirlo y centra primero lo que aporta a la tarea. [WAI, imágenes complejas](https://www.w3.org/WAI/tutorials/images/complex/) · [WAI-ARIA, Tree View](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) · [WAI, tablas](https://www.w3.org/WAI/tutorials/tables/)
