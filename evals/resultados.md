# Comprobaciones del 9 de diciembre de 2026

| Alcance | Resultado |
| --- | --- |
| Muestrario local en Chrome | Portada, catálogo, artículo, formulario y componentes verificados sin desbordamiento horizontal a 360, 768, 1280 y 1920 px. |
| Recorridos | Búsqueda con tildes y filtro, estado sin resultados, ancla con foco, validación de campos y correo, combobox con teclado, retorno de paso, revisión, simulación y reinicio. |
| Preferencias y controles | Tema oscuro persistido tras recarga, objetivo táctil de entrada al formulario y duración de etiqueta anulada en movimiento reducido. |
| Accesibilidad automatizada | Axe con etiquetas WCAG 2 A/AA en portada, catálogo filtrado, error del formulario, lista abierta y componentes en oscuro. |
| Skill | Frontmatter validado, archivos y anclas locales revisados. Instalación reproducida en la carpeta Claude de un proyecto temporal. |
| SandBox | La muestra original abre desde la barra principal del muestrario. |
| Evidencia en producción | Nueve enlaces del portal público consultados, cinco formularios públicos inspeccionados. Medición de duraciones limitada a los estados accesibles sin completar ni enviar un trámite. |

[Casos de evaluación](casos.md) · [Evidencia y método](../.agents/skills/icesi-design/references/componentes/evidencia.md)

Para repetir la prueba del muestrario, instala playwright-core y @axe-core/playwright en un entorno de Node y apunta ICESI_CHROME al ejecutable de Chrome o Chromium. Ejecuta node evals/check_demo.cjs. Puedes definir ICESI_DEMO_URL para comprobar una publicación.
