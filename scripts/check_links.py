"""Validate local Markdown links and skill reference coverage."""

from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / ".agents" / "skills" / "icesi-design"
LINK = re.compile(r"\[[^\]\n]+\]\(([^)\s]+)\)")


def local_targets(source: Path) -> set[Path]:
    targets = set()
    for href in LINK.findall(source.read_text(encoding="utf-8")):
        url = urlsplit(href)
        if not url.scheme and not url.netloc and url.path:
            targets.add((source.parent / unquote(url.path)).resolve())
    return targets


def main() -> int:
    errors = []
    sources = [ROOT / "README.md", *SKILL.rglob("*.md"), *(ROOT / "evals").glob("*.md")]
    for source in sources:
        for target in sorted(local_targets(source)):
            if not target.is_relative_to(ROOT) or not target.exists():
                errors.append(f"{source.relative_to(ROOT)}: {target}")

    references = set((SKILL / "references").rglob("*.md"))
    unlinked = references - local_targets(SKILL / "SKILL.md")
    for reference in sorted(unlinked):
        errors.append(f"Sin enlace desde SKILL.md: {reference.relative_to(SKILL)}")

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1

    if not references:
        print("Falta el directorio de referencias", file=sys.stderr)
        return 1

    print(f"Enlaces locales válidos y {len(references)} referencias en SKILL.md.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
