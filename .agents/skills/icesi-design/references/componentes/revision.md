# Revisión de interfaz

## Preparar la revisión

Identifica la ruta, pantalla o componente, la acción principal y el alcance que pidió la persona. Si el entorno ejecuta la interfaz, abre el recorrido afectado con los datos necesarios. Si hay un diseño aprobado, compáralo con la pantalla en un estado y ancho equivalentes.

## Comprobar según el cambio

- **Flujo y estados.** Distingue estados de carga, vacío, éxito y error cuando entren en el recorrido. Comprueba que las acciones visibles correspondan a lo que puede hacer la persona.
- **Interacción y accesibilidad.** Recorre con teclado los controles modificados. Comprueba foco visible y devolución del foco en paneles. Si cambia una interacción de puntero, prueba también su alternativa con teclado o tacto.
- **Composición y contenido.** Revisa la jerarquía, los tokens y la legibilidad en los anchos afectados. Prueba tema oscuro, textos largos u otro idioma cuando el cambio pueda afectarles.
- **Resultado.** En una implementación visual, vuelve a recorrer la pantalla después de corregir. Una revisión de código ayuda a localizar la causa y una prueba en navegador muestra el comportamiento visible.

## Registrar un hallazgo

Ordena los hallazgos por impacto en la tarea. Para cada uno indica la pantalla o archivo y línea, el estado o los pasos para observarlo, la regla aplicable, el efecto y la corrección. Si alguna comprobación quedó pendiente, identifica cuál y por qué.

**Ejemplo.** En el historial de un documento, desde «Restaurar versión», abre el diálogo y pulsa Escape. Si el foco vuelve al inicio de la página, la persona pierde el punto desde el que estaba trabajando. Devuelve el foco al botón que abrió el diálogo y repite el recorrido con teclado.

## Revisar una referencia de la skill

Cada regla que cambie el resultado debe indicar de dónde sale, dónde aplica, qué hacer en sus estados relevantes y cómo comprobarla. Conserva las variantes anteriores con su alcance y el motivo del cambio. Para ponderar una revisión, toma una muestra de cada familia aplicable y anota las verificaciones pendientes.

| Familia | Comprobación mínima |
| --- | --- |
| Marca e identidad | Identifica versión del manual, variante oficial del activo, fondo y uso del color por función. |
| Fotografía, ilustración e iconos | Comprueba propósito, procedencia, recorte en dos anchos y cómo se comunica el mismo significado sin imagen. |
| Retícula, componentes y estados | Comprueba alineación, medida de lectura, una pantalla estrecha y la diferencia entre carga, vacío y error cuando apliquen. |
| Navegación y desplazamiento | Comprueba destino activo, ancla bajo cabecera, cierre de panel y retorno al punto de lectura. |
| Movimiento y accesibilidad | Comprueba movimiento reducido, teclado, tacto, foco visible y orden de lectura. |
| Temas e idioma | Comprueba contraste en ambos temas, cadenas largas, preferencias persistidas e idioma de contenido. |
| Recursos y contenido | Comprueba procedencia, alternativa, encuadre, controles, lectura en pantalla estrecha y estado del archivo o proveedor. |
