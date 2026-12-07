# Verificación de SandBox

- Revisar en 320, 390, 768, 1024, 1200 y 1440 px CSS. Comprobar al menos un móvil táctil, una tablet horizontal y escritorio con teclado. En la vista más estrecha, verificar un nombre de proyecto largo y una guía con varios niveles.
- Llegar a una guía desde «Mis proyectos» y desde un enlace directo. Volver al proyecto por la miga y probar «Atrás» y «Adelante» del navegador. Confirmar enlaces de ancestros, nombre de la región, página actual y reflujo de nombres largos. Probar el índice con enlace profundo y cambio de tamaño.
- Para la variante expansible de v0.4, abrir la barra con ratón y con teclado. Comprobar que la expansión conserve la posición del contenido, que cambie el activo de marca y que «Escape» devuelva el foco en navegación por teclado. Probar trayecto diagonal a un submenú, movimiento en sentido contrario y activación táctil explícita.
- Comprobar claro y oscuro con ambos idiomas en el flujo que se modifique, incluyendo títulos largos, recursos de la guía, confirmaciones y controles de cuenta. Verificar tema de sistema y cambio de idioma sin perder datos ni contexto.
- Probar teclado completo y una lectura con tecnología de asistencia en el formulario y en la guía. Comprobar foco al entrar y salir de un diálogo, desplazamiento a anclas, zoom, reflujo y movimiento reducido. Verificar que el estado se entienda sin distinción cromática.
- Probar carga inicial, vacío, demora realista, reintento, falta de cobertura, clasificación desactualizada, acceso denegado y conexión interrumpida. Confirmar que consultar un trabajo o cambiar de pantalla no duplique la solicitud. Anunciar cambios de estado relevantes con `role="status"` o equivalente, sin anunciar cada consulta.
- Probar al menos una guía base, una mixta y un historial con una versión de trabajo distinta de la final. Revisar que restaurar, solicitar ajustes y aceptar muestren el destino y el efecto real. Comprobar que las pantallas de sesión distingan permiso denegado de sesión vencida una vez integrada la identidad.

Comprobar la vista amplia a 1920 px cuando se modifique la retícula. En la variante expansible, probar el retardo de entrada y de salida de la barra, la cancelación al volver a entrar y el recorrido diagonal hasta el submenú. Revisar el blanco y las separaciones en una lista, un formulario y una guía.

## Verificación cromática

Alterna Claro, Oscuro y Sistema desde inicio, una guía y un panel de acción. En oscuro, comprueba que lienzo, cabecera, barra, pie, panel y diagrama usan grises sin matiz azul. Revisa el marcador activo, el contorno al tabular, el estado bajo puntero de la acción primaria y la legibilidad de los avisos. Verifica que el selector respete el cambio de tema del dispositivo al elegir Sistema y que la ruta y el estado de trabajo sigan disponibles.

## Menú superior y lectura

- Abre el menú con clic, Enter y tacto. Comprueba que el puntero por sí solo no expanda la barra ni desplace el contenido. El menú muestra el logotipo completo, la ruta actual y grupos legibles en español e inglés. Prueba enlaces largos a 320 px y una ventana baja en la que el menú necesita scroll.
- Recorre los grupos con Tab y Shift+Tab. Prueba Escape, el botón visible y el clic fuera. Tras cerrar, vuelve al activador en el mismo punto de lectura. Tras elegir un destino, comprueba el título o la región enfocada.
- Entra en el lector desde una ruta nueva, sigue anclas y vuelve desde el historial del navegador. Comprueba que un título enfocado quede debajo de la cabecera o que se enfoque la región principal cuando se restaure una lectura avanzada. Verifica que los controles sigan mostrando el contorno con Tab.
- Comprueba la barra verde en claro y oscuro cuando el sistema la muestre, y la apariencia de usuario en colores forzados. Prueba rueda, teclado, tacto y arrastre. Con el menú abierto, desplaza sus destinos cuando sea necesario y comprueba que el fondo conserve su posición.
