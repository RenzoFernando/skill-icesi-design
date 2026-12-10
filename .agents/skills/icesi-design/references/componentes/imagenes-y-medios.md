# Imágenes, video y audio

Aplica el estilo de fotografía, iconografía y composición del manual. Las proporciones, tamaños y límites siguientes son propuestas web que se ajustan al contenido y la tarea. [Fotografía editorial](fotografia-editorial.md) · [Banco institucional](https://banco-de-insumos-institucional.lovable.app/)

## Imágenes y fondos

| Tipo | Proporción y tratamiento | Móvil, tablet y escritorio |
| --- | --- | --- |
| Portada o destacado | 16:9 o 2:1 en pantallas amplias. Escena real e iluminada, punto de interés identificado y área de descanso para el texto. Usar una placa de fondo sólido cuando el contraste de la zona sea variable. | Preparar versión 4:3 o retrato para móvil si cambia el encuadre. Apilar texto e imagen si la foto pierde contexto. En tablet comprobar que caras, actividad y titulares sigan completos. |
| Tarjeta editorial | Una proporción común por fila, de preferencia 3:2 o 16:9. Usar cover y fijar el punto de interés. Mantener fecha y titular fuera de la imagen. | Una tarjeta móvil sin truncar textos. Dos columnas en tablet si cada tarjeta conserva espacio. Tres o más en escritorio solo si las imágenes siguen siendo reconocibles. |
| Retrato o ficha | 4:5 o 1:1, luz natural, fondo neutro o contextual. Deja aire alrededor del rostro. | 96–160 px CSS en fichas compactas. Aumenta si la tarea exige reconocer a la persona. Conserva el mismo tipo de encuadre dentro de un equipo. |
| Ilustración, logotipo, diagrama o captura | Fondo plano blanco o neutro claro para un original diseñado en claro; usa variante oscura solo si el autor la ofrece. Activo vectorial para ilustración o logotipo. Proporción original y contain para documentos, capturas y diagramas. | Mantener fondos requeridos para la legibilidad. Ofrecer ampliación o versión detallada para etiquetas pequeñas. Usa el activo oficial de marca en el fondo previsto. |

Elige escenas auténticas, sin deformación, filtros agresivos, sombras decorativas ni recortes que eliminen caras o información. Conserva la proporción al redimensionar. El texto de la interfaz vive fuera de la imagen salvo un tratamiento editorial que preserve el mismo contenido en HTML. Articula acentos de marca con fondos planos y separaciones rectas. El modo oscuro cambia la superficie que rodea una foto. Conserva el tratamiento cromático de la fotografía.

Para una foto de 400 px CSS, exporta por ejemplo 400 y 800 px. Para portadas, prepara 640, 960, 1280 y 1920 px si el ancho real lo requiere. Usa picture para distintos encuadres, srcset/sizes para distintas resoluciones y width/height para reservar espacio. Comienza con WebP/AVIF para fotos, JPEG como respaldo, PNG para transparencia o captura de líneas finas y SVG para vectores autorizados. Carga bajo demanda las imágenes inferiores. Trata 80–180 KB por miniatura y 250–450 KB de portada como presupuestos iniciales y ajusta tras revisar nitidez, red y LCP. [MDN, imágenes adaptables](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)

Para imágenes informativas escribe un alt específico según el contexto. Una imagen decorativa usa alt vacío. Incluye pie y crédito cuando aporten identificación o procedencia. Para una galería, usa miniaturas y ampliación opcional, con cierre por Escape y navegación por teclado. Si la imagen falla, conserva el espacio, título, pie y enlace útil. [WAI, tutorial de imágenes](https://www.w3.org/WAI/tutorials/images/)

## Video y audio

| Medio | Composición y controles | Alternativa |
| --- | --- | --- |
| Video horizontal, entrevista o clase | Área 16:9 por defecto, fondo carbón para bandas, póster legible, título y duración fuera de la imagen. Controles de reproducción, pausa, tiempo, volumen, subtítulos y pantalla completa cuando apliquen. Usa playsinline en móvil y deja que el reproductor llegue al ancho disponible. | Subtítulos sincronizados con habla y sonidos relevantes. Transcripción descriptiva y audiodescripción cuando la imagen aporta información que el audio omite. Identifica idioma y disponibilidad. |
| Video vertical | Área 9:16 sin estiramiento. Centrar con un límite razonable en escritorio; respetar el alto útil de la pantalla sin cortar controles. | Mantener texto, transcripción y enlace al original fuera del reproductor. |
| Audio, entrevista o pódcast | Título, duración, idioma, reproductor y acceso a transcripción. En móvil, apilar los metadatos y mantener los controles a todo el ancho. En escritorio limitar a la columna de lectura. | Texto íntegro con identificación de hablantes y sonidos relevantes, y descarga si está autorizada. |

Inicia reproducción por acción explícita. Usa preload none o metadata según el caso, y póster o ficha para servicios externos que cargan al pedirlo. Conserva enlace al origen y fallback si el proveedor restringe la incrustación. Con un directo, indica cuándo inicia, estado de emisión, subtítulos disponibles y ubicación de la repetición. Respeta movimiento reducido en animaciones y transiciones de la interfaz. [WAI, audio y video accesibles](https://www.w3.org/WAI/media/av/) · [Biblioteca Icesi, audiovisual](https://audiovisuales.icesi.edu.co/)
