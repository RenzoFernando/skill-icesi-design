# Skill Icesi Design

Skill de diseño para interfaces web vinculadas a la Universidad Icesi. SandBox es el primer perfil de producto. Las guías institucionales de marca se consultan en su fuente oficial.

- [Entrada de la skill](.agents/skills/icesi-design/SKILL.md)
- [Reglas compartidas de Icesi](.agents/skills/icesi-design/references/icesi/)
- [Identidad digital observada](.agents/skills/icesi-design/references/icesi/identidad-digital.md)
- [Perfil de SandBox](.agents/skills/icesi-design/references/sandbox/)
- [Prototipo SandBox en GitHub Pages](https://renzofernando.github.io/skill-icesi-design/)
- [Archivo index.html](index.html)

## Uso

Abre el repositorio en Codex y pide una tarea de diseño, implementación o revisión. Puedes invocar la skill con `$icesi-design`. Para usarla desde otros proyectos, coloca la carpeta `.agents/skills/icesi-design` en tu directorio personal `.agents/skills`. [Ubicaciones de skills en Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

Abre `index.html` en la raíz del clon para recorrer la demostración con datos ficticios. Las referencias de SandBox identifican qué partes son decisiones de producto y cuáles son valores del prototipo.

## Mantenimiento

Edita una regla compartida en `references/icesi/` y una decisión de SandBox en `references/sandbox/`. Tras cambiar rutas o agregar una referencia, ejecuta `python scripts/check_links.py` desde la raíz. Usa los [casos de evaluación](evals/casos.md) para comprobar la selección de la skill y la calidad de las entregas. Consulta los [ejemplos en los que se basa la estructura](evals/referencias.md).
