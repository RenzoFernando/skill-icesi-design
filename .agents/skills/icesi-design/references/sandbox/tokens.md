# Tokens de interfaz de SandBox

El azul y el blanco son colores de marca. Los grises del modo oscuro y los pares semánticos son decisiones de SandBox informadas por el [portal y la web Icesi](../componentes/identidad-digital.md). El archivo de logotipo en blanco se sitúa sobre Azul Icesi en ambos temas.

| Token | Claro | Oscuro | Aplicación |
| --- | --- | --- | --- |
| `canvas` | `#FFFFFF` | `#121212` | Fondo general |
| `chrome` | `#FFFFFF` | `#161616` | Cabecera, barra y pie |
| `surface` | `#FFFFFF` | `#1D1D1D` | Paneles, formularios, menús y lector |
| `surface-subtle` | `#EEEEF8` | `#282828` | Código, franjas y agrupaciones |
| `text` | `#181829` | `#F5F5F5` | Texto principal |
| `text-muted` | `#53546C` | `#C2C2C2` | Metadatos y texto de apoyo |
| `border` | `#DADAE7` | `#3A3A3A` | Separador visual |
| `control-border` | `#818198` | `#858585` | Contorno funcional |
| `action` / `on-action` | `#5454E9` / `#FFFFFF` | `#5454E9` / `#FFFFFF` | Acción primaria y su texto |
| `action-hover` / `action-pressed` | `#4646CE` / `#3939B2` | `#5F5EF0` / `#4545CB` | Puntero y presión en acción primaria |
| `link` | `#4545CB` | `#B4B4FF` | Enlace subrayado o acción de texto |
| `focus` | `#4545CB` | `#E4EB60` | Contorno visible de foco |
| `scroll-thumb` / `scroll-track` | `#338756` / `#F0F5F2` | `#4CB979` / `#262626` | Pulgar y pista del documento y del menú superior |
| Plano del menú superior | `#161616` | `#161616` | Texto `#F5F5F5`, encabezados y foco `#E4EB60` |
| `selected` / `on-selected` | `#E8E8FF` / `#343499` | `#282828` / `#F5F5F5` | Fondo y texto del destino activo |
| `selection-marker` | `#343499` | `#E4EB60` | Línea lateral de 3 px |
| `success-bg` / `success-text` | `#E7F6EE` / `#176344` | `#203028` / `#9BDDB6` | Resultado confirmado |
| `warning-bg` / `warning-text` | `#F8F9CF` / `#494E13` | `#32331D` / `#E4EB60` | Atención o información pendiente |
| `error-bg` / `error-text` | `#FCEEE8` / `#8C351F` | `#382623` / `#FFB69F` | Error o acción destructiva |
| `info-bg` / `info-text` | `#ECECFF` / `#37379D` | `#282828` / `#D6D6D6` | Información y trabajo en curso |
| `diagram-bg` / `diagram-border` | `#30309A` / `#C3C3FF` | `#202020` / `#696969` | Bloque gráfico de la portada del prototipo |

Usar texto e icono para distinguir estados. Combinar el tono de cada aviso con el fondo de su mismo par. Usar el separador tenue para agrupar contenido y el contorno funcional cuando el borde permita reconocer un control. Sobre la celda de marca azul, usar un contorno blanco con separación visible.

## Contraste comprobado

- Blanco sobre Azul Icesi da 5,49:1. Blanco sobre el azul de puntero en oscuro da 4,83:1. El botón azul tiene 3,07:1 frente a la superficie oscura de lectura.
- En la superficie secundaria oscura, el texto auxiliar da 8,28:1, el enlace 7,66:1, el foco 11,48:1 y el contorno funcional 4,00:1.
- Los pares semánticos indicados en oscuro dan al menos 8,47:1. Recalcula al cambiar un color o al superponer texto sobre una imagen. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

El par de desplazamiento da 4,02:1 en claro y 6,14:1 en oscuro. El claro usa una variante más oscura para conservar contraste. En colores forzados se usan los del sistema. [Desplazamiento](../componentes/desplazamiento.md)

## Tipografía, geometría y movimiento

Las decisiones de SandBox tienen precedencia en este perfil. Las variables transversales y sus diferencias se recogen en [tokens CSS](../../assets/tokens.css).

| Propósito | Valor en SandBox |
| --- | --- |
| Tipografía | Plus Jakarta Sans. Título 25/33, 28/36 y 30/38 px por ancho. Texto de lectura 15/24 px. Pesos de producto 400, 450, 500, 550, 600 y 650 según función. |
| Espacio | 4, 8, 12, 16, 24, 32, 48 y 64 px; márgenes de 16–32 px. |
| Geometría | Radio 0, borde 1 px y marcador activo 3 px. |
| Elevación y capas | Tarjetas sin sombra. Paneles flotantes con sombra tenue. Franja persistente por encima de la barra lateral y diálogo nativo por encima del contenido. |
| Movimiento | Feedback de 120 ms, panel local de 160 ms, diálogo de 200 ms y menú superior de 220 ms. Apertura cubic-bezier(.2, 0, 0, 1). Movimiento reducido elimina la animación del prototipo. |

[Perfil SandBox](perfil.md) · [Movimiento compartido](../componentes/movimiento.md)
