# Desplazamiento y barra de Icesi

En el tema público principal de Icesi se observó un pulgar #4CB979 sobre pista #ECF4FF, con ancho vertical de 10 px y extremos redondeados. El documento se desplaza mediante el control del navegador y el sitio personaliza su apariencia con CSS. La Biblioteca conserva la apariencia del sistema para la página. El verde es un patrón digital observado y su alcance lo decide cada producto. [Identidad digital](identidad-digital.md#detalles-confirmados-al-volver-a-las-referencias)

## Implementación

- Aplica el par de colores a la superficie que se desplaza. Empieza con el documento y usa un área interna solo si el contenido tiene un contexto independiente, como un menú modal largo o un diagrama de gran formato. Conserva la rueda, el tacto, el teclado, el arrastre y la posición al volver.
- Usa CSS scrollbar-color, ancho del sistema y scrollbar-gutter: stable cuando tener o perder una barra pueda mover el contenido. Si necesitas una alternativa WebKit, úsala cuando falte soporte para la propiedad estándar. El navegador y el sistema pueden mostrar la barra solo durante el desplazamiento. [Chrome, personalización de barras](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/customize-scrollbar-color-and-thickness) · [MDN, scrollbar-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-color)
- Da al pulgar al menos 3:1 frente a la pista en los dos temas. Deja responder a colores forzados con la apariencia del sistema. Conserva el radio 0 en las superficies de interfaz rectas y deja que el navegador determine la forma de su control de desplazamiento.
- Compensa la cabecera persistente con scroll-padding-top. Con un enlace profundo o un salto a contenido, coloca el encabezado por debajo de la franja. Al volver a una pantalla ya desplazada, restaura la posición y enfoca la región principal si el título quedó fuera de vista.

## Comprobación

Abre una página larga y llega al pie con rueda, Page Down y la barra cuando el sistema la muestre. Comprueba claro, oscuro y colores forzados. En tacto, desliza el contenido desde el centro. Abre y cierra un menú o diálogo tras bajar en una guía y comprueba que la lectura se conserve. Sigue un enlace profundo y confirma que el título se lea completo y que Tab continúe cerca de la sección.
