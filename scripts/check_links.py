"""Validate local Markdown paths, Markdown anchors and skill coverage."""

from collections import Counter
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / ".agents" / "skills" / "icesi-design"
LINK = re.compile(r"\[[^\]\n]+\]\(([^)\s]+)\)")
HEADING = re.compile(r"^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$")
FENCE = re.compile(r"^ {0,3}(`{3,}|~{3,})")


def local_targets(source: Path):
    for href in LINK.findall(source.read_text(encoding="utf-8")):
        url = urlsplit(href)
        if not url.scheme and not url.netloc:
            target = (source.parent / unquote(url.path)).resolve() if url.path else source
            yield target, unquote(url.fragment)


def markdown_anchors(source: Path) -> set[str]:
    anchors = set()
    counts = Counter()
    fence = None
    for line in source.read_text(encoding="utf-8").splitlines():
        marker = FENCE.match(line)
        if marker:
            token = marker.group(1)
            if fence is None:
                fence = token
            elif token.startswith(fence):
                fence = None
            continue
        if fence:
            continue
        match = HEADING.match(line)
        if not match:
            continue
        text = re.sub(r"!?\[([^\]]+)\]\([^)]+\)", r"\1", match.group(1))
        slug = re.sub(r"[^\w -]", "", text.lower()).replace(" ", "-")
        suffix = counts[slug]
        anchor = f"{slug}-{suffix}" if suffix else slug
        while anchor in anchors:
            suffix += 1
            anchor = f"{slug}-{suffix}"
        counts[slug] = suffix + 1
        anchors.add(anchor)
    return anchors


def main() -> int:
    errors = []
    anchors = {}
    sources = [ROOT / "README.md", *SKILL.rglob("*.md"), *(ROOT / "evals").glob("*.md")]
    for source in sources:
        for target, fragment in local_targets(source):
            if not target.is_relative_to(ROOT) or not target.exists():
                errors.append(f"{source.relative_to(ROOT)}: {target}")
            elif fragment and target.suffix == ".md":
                if target not in anchors:
                    anchors[target] = markdown_anchors(target)
                if fragment not in anchors[target]:
                    errors.append(f"{source.relative_to(ROOT)}: falta #{fragment} en {target.relative_to(ROOT)}")

    references = set((SKILL / "references").rglob("*.md"))
    unlinked = references - {target for target, _ in local_targets(SKILL / "SKILL.md")}
    for reference in sorted(unlinked):
        errors.append(f"Sin enlace desde SKILL.md: {reference.relative_to(SKILL)}")

    if not references:
        errors.append("Falta el directorio de referencias")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1

    print(f"Enlaces y anclas Markdown válidos. Referencias en SKILL.md: {len(references)}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
