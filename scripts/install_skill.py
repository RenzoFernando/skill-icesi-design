"""Copy the canonical skill to the discovery folder of Codex or Claude Code."""

import argparse
from pathlib import Path
from shutil import copytree


SOURCE = Path(__file__).resolve().parents[1] / ".agents" / "skills" / "icesi-design"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("agent", choices=("codex", "claude"))
    parser.add_argument("--project", type=Path, help="Raíz del proyecto. Si se omite, la instalación es personal.")
    args = parser.parse_args()

    location = Path.home() if args.project is None else args.project.expanduser().resolve()
    if not location.is_dir():
        parser.error(f"Directorio de proyecto inexistente: {location}")

    folder = ".agents" if args.agent == "codex" else ".claude"
    target = location / folder / "skills" / SOURCE.name
    if target.resolve() == SOURCE.resolve():
        print(f"La skill ya está disponible en {target}")
        return

    try:
        copytree(SOURCE, target)
    except FileExistsError:
        parser.error(f"Ya existe una skill en {target}. Revisa esa copia antes de actualizarla.")
    print(f"Skill instalada en {target}")


if __name__ == "__main__":
    main()
