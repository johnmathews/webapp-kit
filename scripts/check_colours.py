"""Check the colours that the design-system gate does not see.

    uv run python scripts/check_colours.py

- Every colourway has the same seven tokens in light and dark, and the first one is what
  tokens.json holds.
- Every colourway meets WCAG AA in light and dark, and so does the main button under the pointer.
  How much it darkens is read from the app's stylesheet, so the check and the app cannot differ.
- Every chart colour is at least 3:1 on a card, and neighbours in a stacked bar stay apart for
  colour-blind people.

Exits with 1 and one line for each problem.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS = ROOT / "brand/design-system/project/tokens.json"
COLOURWAYS = ROOT / "brand/design-system/colourways.json"
STYLES = ROOT / "web/src/styles/main.css"

THEMES = ("light", "dark")
IDS = ["violet", "green", "emerald", "blue", "rose", "graphite"]
COLOURWAY_TOKENS = {
    "brand",
    "brand-fill",
    "on-brand",
    "brand-tint",
    "brand-on-tint",
    "brand-solid",
    "focus",
}
SERIES = [f"category-{n}" for n in range(1, 6)]
HEX = re.compile(r"#[0-9a-f]{6}")
HOVER = re.compile(
    r"--color-primary-hover:\s*color-mix\(in srgb, var\(--brand-fill\) (\d+)%, black\)"
)

# Text needs 4.5:1. The focus ring, and a mark that carries no text, need 3:1.
PAIRS = [
    ("brand", "canvas", 4.5),
    ("brand", "panel", 4.5),
    ("brand", "tile", 4.5),
    ("brand", "brand-tint", 4.5),
    ("on-brand", "brand-fill", 4.5),
    ("on-brand", "brand-fill under the pointer", 4.5),
    ("brand-on-tint", "brand-tint", 4.5),
    ("brand-solid", "panel", 3.0),
    ("focus", "canvas", 3.0),
    ("focus", "panel", 3.0),
    ("focus", "tile", 3.0),
]

# Distance between neighbours in OKLab, times 100. 8 is enough to tell two colours apart.
NEIGHBOURS_APART = 8.0
# Machado, Oliveira and Fernandes (2009), full red (protan) and green (deutan) blindness.
BLINDNESS = {
    "protan": (
        (0.152286, 1.052583, -0.204868),
        (0.114503, 0.786281, 0.099216),
        (-0.003882, -0.048116, 1.051998),
    ),
    "deutan": (
        (0.367322, 0.860646, -0.227968),
        (0.280085, 0.672501, 0.047413),
        (-0.011820, 0.042940, 0.968881),
    ),
}

type Rgb = tuple[float, float, float]
type Palette = dict[str, str]


def linear(colour: str) -> Rgb:
    """The colour's red, green and blue light, each from 0 to 1."""
    r, g, b = (int(colour[i : i + 2], 16) / 255 for i in (1, 3, 5))
    return _to_light(r), _to_light(g), _to_light(b)


def _to_light(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else float(((c + 0.055) / 1.055) ** 2.4)


def contrast(a: str, b: str) -> float:
    """The WCAG contrast ratio of two colours."""
    light = [0.2126 * r + 0.7152 * g + 0.0722 * b for r, g, b in (linear(a), linear(b))]
    return (max(light) + 0.05) / (min(light) + 0.05)


def darken(colour: str, keep: int) -> str:
    """CSS `color-mix(in srgb, <colour> <keep>%, black)`."""
    return "#" + "".join(f"{round(int(colour[i : i + 2], 16) * keep / 100):02x}" for i in (1, 3, 5))


def _oklab(rgb: Rgb) -> Rgb:
    r, g, b = rgb
    l_ = max(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b, 0) ** (1 / 3)
    m_ = max(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b, 0) ** (1 / 3)
    s_ = max(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b, 0) ** (1 / 3)
    return (
        0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
        1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
        0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_,
    )


def apart(a: str, b: str, blindness: str) -> float:
    """How far apart two colours look with this kind of colour blindness (OKLab times 100)."""
    seen: list[Rgb] = []
    for colour in (a, b):
        light = linear(colour)
        x, y, z = (
            min(max(sum(k * c for k, c in zip(row, light, strict=True)), 0.0), 1.0)
            for row in BLINDNESS[blindness]
        )
        seen.append(_oklab((x, y, z)))
    return 100 * float(sum((p - q) ** 2 for p, q in zip(*seen, strict=True)) ** 0.5)


def hover_share(styles: str) -> int:
    """How much of `brand-fill` the main button keeps under the pointer, in percent."""
    found = HOVER.search(styles)
    if not found:
        raise ValueError("main.css: no --color-primary-hover mixed from --brand-fill and black")
    return int(found.group(1))


def base_colours(tokens: dict[str, object]) -> dict[str, Palette]:
    """Every colour in tokens.json, by theme."""
    colours = tokens["color"]["tokens"]  # type: ignore[index]
    return {theme: {t["name"]: t["value"][theme] for t in colours} for theme in THEMES}


def shape_problems(colourways: list[dict[str, object]], base: dict[str, Palette]) -> list[str]:
    ids = [way["id"] for way in colourways]
    if ids != IDS:
        return [f"colourways.json: expected {', '.join(IDS)}, found {', '.join(map(str, ids))}"]
    problems = []
    for way in colourways:
        for theme in THEMES:
            values = way.get(theme)
            where = f"{way['id']} in {theme}"
            if not isinstance(values, dict) or set(values) != COLOURWAY_TOKENS:
                problems.append(f"{where}: must set exactly {', '.join(sorted(COLOURWAY_TOKENS))}")
                continue
            problems += [
                f"{where}: {name} should be #rrggbb in lower case, got {value}"
                for name, value in values.items()
                if not HEX.fullmatch(value)
            ]
            if way["id"] == IDS[0]:
                problems += [
                    f"{where}: {name} is {value}, but tokens.json has {base[theme][name]}"
                    for name, value in values.items()
                    if value != base[theme][name]
                ]
    return problems


def contrast_problems(
    colourways: list[dict[str, object]], base: dict[str, Palette], keep: int
) -> list[str]:
    problems = []
    for way in colourways:
        for theme in THEMES:
            values = way[theme]
            assert isinstance(values, dict)
            colours = base[theme] | values
            colours["brand-fill under the pointer"] = darken(colours["brand-fill"], keep)
            for front, back, least in PAIRS:
                ratio = contrast(colours[front], colours[back])
                if ratio < least:
                    problems.append(
                        f"{way['id']} in {theme}: {front} on {back} is {ratio:.2f}:1, "
                        f"and needs {least}:1"
                    )
    return problems


def chart_problems(base: dict[str, Palette]) -> list[str]:
    problems = []
    for theme in THEMES:
        colours = base[theme]
        for name in [*SERIES, "category-other"]:
            ratio = contrast(colours[name], colours["panel"])
            if ratio < 3:
                problems.append(f"{name} on a card in {theme} is {ratio:.2f}:1, and needs 3:1")
        for a, b in zip(SERIES, SERIES[1:], strict=False):
            for blindness in BLINDNESS:
                distance = apart(colours[a], colours[b], blindness)
                if distance < NEIGHBOURS_APART:
                    problems.append(
                        f"{a} beside {b} in {theme} is {distance:.1f} apart for {blindness} "
                        f"readers, and needs {NEIGHBOURS_APART:g}"
                    )
    return problems


def problems(
    tokens: Path = TOKENS, colourways: Path = COLOURWAYS, styles: Path = STYLES
) -> list[str]:
    base = base_colours(json.loads(tokens.read_text()))
    ways = json.loads(colourways.read_text())
    if wrong := shape_problems(ways, base):
        return wrong
    keep = hover_share(styles.read_text())
    return contrast_problems(ways, base, keep) + chart_problems(base)


def main() -> int:
    found = problems()
    for line in found:
        print(line)
    if not found:
        print(f"{len(IDS)} colourways and {len(SERIES) + 1} chart colours pass in light and dark.")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
