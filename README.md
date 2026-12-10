# Skill Icesi Design

Guía de diseño digital de referencia para quienes construyen interfaces vinculadas a la Universidad Icesi. Reúne identidad institucional, patrones observados y decisiones de implementación para formularios, catálogos, portadas, artículos y aplicaciones de trabajo. SandBox conserva su perfil y demostración propios.

- [Muestrario interactivo en GitHub Pages](https://renzofernando.github.io/skill-icesi-design/)
- [Entrada de la skill](.agents/skills/icesi-design/SKILL.md)
- [Referencias por componente](.agents/skills/icesi-design/references/componentes/)
- [Capturas y mediciones](.agents/skills/icesi-design/references/componentes/evidencia.md)
- [Tokens CSS](.agents/skills/icesi-design/assets/tokens.css)
- [Demostración de SandBox](sandbox/index.html) y [perfil de producto](.agents/skills/icesi-design/references/sandbox/)

## Uso

- En Codex, abre el repositorio y pide una tarea de diseño, implementación o revisión. Puedes invocar la skill con $icesi-design. Para instalarla en otro proyecto, copia el directorio completo .agents/skills/icesi-design en el .agents/skills del proyecto o en tu directorio personal. [Ubicaciones en Codex](https://developers.openai.com/codex/skills/)
- En Claude Code, copia ese mismo directorio completo a .claude/skills/icesi-design en el proyecto de destino, o a ~/.claude/skills/icesi-design para tu usuario. También puedes usar python scripts/install_skill.py claude --project "ruta-al-proyecto" desde este clon. [Ubicaciones en Claude Code](https://code.claude.com/docs/en/skills)
- Abre index.html en el navegador para recorrer las muestras y sandbox/index.html para probar el flujo de guías con datos ficticios.

## Mantenimiento

Actualiza la regla transversal bajo references/componentes/ y la decisión específica de SandBox bajo references/sandbox/. Registra las mediciones con fuente, fecha y alcance. Conserva la evidencia pública o visualizaciones propias. Si editas los tokens o activos del paquete, ejecuta python scripts/stage_site_assets.py para sincronizar la copia pública. Ejecuta python scripts/check_links.py desde la raíz y consulta los [casos de evaluación](evals/casos.md) y las [referencias de estructura](evals/referencias.md).
