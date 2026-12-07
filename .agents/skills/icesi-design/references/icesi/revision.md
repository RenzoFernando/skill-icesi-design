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

**Ejemplo.** En el historial de SandBox, desde «Restaurar versión», abre el diálogo y pulsa Escape. Si el foco vuelve al inicio de la página, la persona pierde el punto desde el que estaba trabajando. Devuelve el foco al botón que abrió el diálogo y repite el recorrido con teclado.
