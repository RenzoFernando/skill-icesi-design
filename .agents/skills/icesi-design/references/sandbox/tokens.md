# Tokens de interfaz de SandBox

El encabezado institucional conserva un área azul y blanca compatible con el archivo del logo. Los tokens de acción son independientes del color de ese activo.

| Token | Claro | Oscuro | Aplicación |
| --- | --- | --- | --- |
| `canvas` | `#FFFFFF` | `#11111C` | Fondo general |
| `surface` | `#FFFFFF` | `#191927` | Paneles, formularios y lector |
| `surface-subtle` | `#EEEEF8` | `#232336` | Código, franjas y agrupaciones |
| `text` | `#181829` | `#F4F4FA` | Texto principal |
| `text-muted` | `#53546C` | `#B7B8CD` | Metadatos y texto de apoyo |
| `border` | `#DADAE7` | `#36364C` | Separador visual sin significado propio |
| `control-border` | `#818198` | `#818199` | Contorno visible de campo y control |
| `action` | `#5454E9` | `#A6A7FF` | Acción primaria |
| `action-hover` | `#4646CE` | `#BBBBFF` | Acción primaria bajo puntero |
| `action-pressed` | `#3939B2` | `#9294FB` | Acción primaria presionada |
| `on-action` | `#FFFFFF` | `#14142A` | Texto e icono de la acción primaria |
| `link` y `focus` | `#4545CB` | `#B0B1FF` | Enlace y contorno de foco sobre superficies |
| `selected` / `on-selected` | `#E8E8FF` / `#343499` | `#2A2A51` / `#D9D9FF` | Ítem actual, con marcador lateral y semántica de selección |
| `success-bg` / `success-text` | `#E7F6EE` / `#176344` | `#1B3329` / `#A5E4BF` | Resultado confirmado |
| `warning-bg` / `warning-text` | `#F8F9CF` / `#494E13` | `#33351E` / `#EEF29D` | Atención o información pendiente |
| `error-bg` / `error-text` | `#FCEEE8` / `#8C351F` | `#422A25` / `#FFBDAB` | Error o acción destructiva |
| `info-bg` / `info-text` | `#ECECFF` / `#37379D` | `#29294C` / `#CECFFF` | Información y trabajos en curso |

Usar texto e indicador con forma reconocible para estados. Para iconos funcionales fuera de controles, preferir negro o Azul Icesi en claro y blanco en oscuro. Para navegación, usar fondo `selected`, texto y línea lateral de 3 px en `on-selected`. Enfrentar texto de estados con su propio fondo. `border` queda reservado para separación decorativa. Usar `control-border` cuando el borde permita identificar un control. Sobre la celda azul, usar contorno blanco y un espacio visible hasta el borde del control.

Contrastes sRGB calculados para esta propuesta. Blanco sobre azul principal, 5,49:1. El mínimo de texto secundario sobre las tres superficies base es 6,39:1 en claro y 7,88:1 en oscuro. El borde funcional llega como mínimo a 3,30:1 en claro y 4,05:1 en oscuro. Las combinaciones de fondo y texto de estados alcanzan al menos 6,48:1 en claro y 8,25:1 en oscuro. Comprobar de nuevo al combinar los colores con capturas, código resaltado u otras superficies. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
