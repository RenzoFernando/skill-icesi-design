# Evidencia pública y mediciones

Inspección realizada el **9 de diciembre de 2026** en Chrome, con ventanas de 360, 768, 1280 y 1920 px CSS y 900 px de alto. Las láminas muestran la vista pública y anotan medidas. El CSV recoge tamaños, posiciones, tipografía, peso e interlínea declarados por el navegador. Las medidas dependen de la plantilla, el ancho, la fuente cargada y el estado. [Mediciones CSV](../../assets/evidencia/mediciones.csv)

## Plantillas y referencias visuales

| Plantilla | Lámina | Fuente |
| --- | --- | --- |
| Portada | [360–1920 px](../../assets/evidencia/portada.webp) | [Icesi](https://www.icesi.edu.co/) |
| Lista de servicios | [360–1920 px](../../assets/evidencia/servicios.webp) | [Portal público de servicios](https://banner9.icesi.edu.co/ic_forms/) |
| Formulario | [360–1920 px](../../assets/evidencia/formulario.webp) | [Protección de Datos](https://banner9.icesi.edu.co/ic_forms/form/3) |
| Catálogo | [360–1920 px](../../assets/evidencia/catalogo.webp) | [Programas](https://www.icesi.edu.co/programas/) |
| Biblioteca interior | [360–1920 px](../../assets/evidencia/biblioteca.webp) | [Formación e investigación](https://www.icesi.edu.co/biblioteca/formacion-investigacion/) |
| Artículo | [360–1920 px](../../assets/evidencia/articulo.webp) | [Actualidad Icesi](https://www.icesi.edu.co/ciencia-de-datos-icesi-una-maestria-que-forma-lideres-de-analitica-e-ia-con-vision-estrategica/) |

En la Biblioteca, el título de la página interior mide 32/36,8 px y la descripción 14/23,1 px en los cuatro anchos. El mismo bloque de título mide 297 px en la vista estrecha y 1152 px en ambas vistas amplias. En Programas, el título medido pasa de 29,96/35,95 px a 56/61,6 px. El primer titular de la portada pública varía de 28,7/34,44 px a 49/53,9 px. Las capturas del artículo conservan la cabecera editorial superpuesta, con mayor ancho de línea al crecer el viewport. Estos ejemplos informan la [escala propuesta](../../assets/tokens.css).

## Formularios públicos

Desde los nueve enlaces de la lista se abrieron cinco formularios públicos: 3, 81, 201, 221 y 229. Los enlaces 4, 7, 8 y 13 mostraron acceso de Banner. La inspección pública cubrió el primer paso, foco, apertura de listas, cambio de tema y validación local de campos vacíos en el formulario 3 (diálogo de error y seis ayudas de campo), con las solicitudes de escritura bloqueadas en esa comprobación. Se dejaron los campos en blanco. El avance con datos, la duración del cambio de etapa y un eventual envío real quedan por verificar en un entorno de prueba. [Estados anotados](../../assets/evidencia/formulario-estados.webp)

- El portal de servicios mantiene una lista interna de 310 × 350 px a 360 de ancho y 516 × 280 px a 1280. El documento y esa lista tienen recorridos distintos.
- El formulario 3 muestra la navegación «Menú / Portal / Cambiar tema» y tres etapas. A 360 y 768 px el lateral inicia fuera de pantalla. Al redimensionar, seguía fuera a 559, 560, 561 y 1080 px, y estaba abierto desde la muestra de 1099 px en adelante. El cambio en esta prueba quedó entre 1080 y 1099 px. Usa estos intervalos como evidencia del ejemplo, no como un quiebre común a Banner y a toda la universidad.
- En el primer campo, el texto mide 14 px en las capturas de 360, 768 y 1920, y 11,2 px a 1280. En escritorio a 1280 px el campo mide 464 × 41 px, con 16 px entre su borde inferior y el campo siguiente. El núcleo de Material UI presenta 4 px de radio computado, mientras el input medido muestra 0,8 px en ese ancho. La propuesta compartida redondea a 0 los controles rectos y propone al menos 44 px de objetivo.
- En claro el cuerpo del formulario medido usa blanco y texto #1E1F26. En oscuro, cuerpo y región principal usan #333333 y texto blanco. La cabecera sigue en #5454E9. La observación previa del Portal de Estudiantes describe carbón y negro visualmente; la medición de #333333 corresponde a ic_forms. Biblioteca y la web editorial de la muestra se documentan en el tema claro que exponen.

## Movimiento medido

Se compararon los estilos computados antes y después del foco. Para interacciones breves se registraron transitionrun y getAnimations cuando el navegador las expuso. Las clases MuiInputLabel, MuiOutlinedInput, MuiAutocomplete y MuiStepLabel respaldan la identificación de Material UI. La versión de la biblioteca y el origen de cada personalización quedan abiertos. [Material UI, Text Field](https://mui.com/material-ui/react-text-field/) · [Material UI, Autocomplete](https://mui.com/material-ui/react-autocomplete/)

| Interacción | Resultado observado | Fuente |
| --- | --- | --- |
| Etiqueta al enfocar vacío | 200 ms para color, transform y max-width; cubic-bezier(0, 0, .2, 1). Transformación de translate(14px,16px) a translate(14px,-9px) y escala .75. Muesca 100 ms al abrir y 50 ms al cerrar. | [Formulario 3](https://banner9.icesi.edu.co/ic_forms/form/3) |
| Contorno de entrada | Eventos de color de borde de 300 ms con ease en el input. | [Formulario 3](https://banner9.icesi.edu.co/ic_forms/form/3) |
| Lista con búsqueda | El listbox abierto muestra animación none, duración de transición 0 y overflow auto. El cambio medido al abrir con flecha pertenece a la etiqueta y al campo. | [Formulario 3](https://banner9.icesi.edu.co/ic_forms/form/3) |
| Indicador de pasos | El texto de MuiStepLabel declara 150 ms para color con cubic-bezier(.4, 0, .2, 1). El contenedor medido declara 0 s. Esto no mide la navegación real entre pasos. | [Formulario 3](https://banner9.icesi.edu.co/ic_forms/form/3) |
| Cambiar tema | Cuerpo, zona principal y lateral declaran 500 ms con ease-out para las propiedades de color observadas. | [Formulario 3](https://banner9.icesi.edu.co/ic_forms/form/3) |
| Menú superior público | Plano fijo con transición declarada all 1 s ease. La misma declaración se observó al emular prefers-reduced-motion. | [Inicio institucional](https://www.icesi.edu.co/) |
| Carrusel principal | Al activar la primera flecha siguiente visible, la pista Splide emitió transform a 400 ms con cubic-bezier(.25, 1, .5, 1). | [Inicio institucional](https://www.icesi.edu.co/) |
| Movimiento reducido en campo | La transición de etiqueta medida mantuvo 200 ms bajo prefers-reduced-motion: reduce. La propuesta compartida reduce sus transiciones al respetar esa preferencia. | [Formulario 3](https://banner9.icesi.edu.co/ic_forms/form/3) |

En la portada pública se observó un botón de accesibilidad y un marco identificado como «UserWay Menú de Accesibilidad» tras cargar el widget. Mantén los controles nativos, el teclado y el contraste de la propia interfaz incluso sin ese complemento. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
