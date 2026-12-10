"""Copy or validate the website's public mirror of the packaged design assets."""

from argparse import ArgumentParser
from pathlib import Path
from shutil import copyfile


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / ".agents" / "skills" / "icesi-design" / "assets"
DESTINATION = ROOT / "site" / "assets"


def main() -> None:
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    paths = [SOURCE / "tokens.css", *(SOURCE / "marca").glob("*")]
    changed = []
    for source in paths:
        path = source.relative_to(SOURCE)
        destination = DESTINATION / path
        if args.check:
            if not destination.is_file() or source.read_bytes() != destination.read_bytes():
                changed.append(str(path))
        else:
            destination.parent.mkdir(parents=True, exist_ok=True)
            copyfile(source, destination)
    if changed:
        parser.error("Ejecuta scripts/stage_site_assets.py para sincronizar: " + ", ".join(changed))
    print("Activos públicos sincronizados.")


if __name__ == "__main__":
    main()
