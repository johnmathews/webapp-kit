"""The colour check passes on the kit, and each of its rules can fail."""

import json
from collections.abc import Callable
from pathlib import Path
from typing import Any

import check_colours as cc
import pytest

type Change = Callable[[dict[str, Any], list[dict[str, Any]]], None]


def run(tmp_path: Path, change: Change, styles: str | None = None) -> list[str]:
    """The check's answer after `change` edits a copy of the tokens and the colourways."""
    tokens = json.loads(cc.TOKENS.read_text())
    ways = json.loads(cc.COLOURWAYS.read_text())
    change(tokens, ways)
    paths = [tmp_path / name for name in ("tokens.json", "colourways.json", "main.css")]
    paths[0].write_text(json.dumps(tokens))
    paths[1].write_text(json.dumps(ways))
    paths[2].write_text(styles or cc.STYLES.read_text())
    return cc.problems(*paths)


def set_token(tokens: dict[str, Any], name: str, theme: str, value: str) -> None:
    next(t for t in tokens["color"]["tokens"] if t["name"] == name)["value"][theme] = value


def test_the_kit_passes(capsys: pytest.CaptureFixture[str]) -> None:
    assert cc.main() == 0
    assert "6 colourways and 6 chart colours pass" in capsys.readouterr().out


def test_main_prints_each_problem(
    monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    monkeypatch.setattr(cc, "problems", lambda: ["one", "two"])
    assert cc.main() == 1
    assert capsys.readouterr().out == "one\ntwo\n"


def test_known_values() -> None:
    assert cc.contrast("#000000", "#ffffff") == pytest.approx(21)
    assert cc.contrast("#777777", "#ffffff") == pytest.approx(4.48, abs=0.005)
    assert cc.darken("#15803d", 90) == "#137337"
    assert cc.apart("#3b82f6", "#3b82f6", "deutan") == 0


def test_text_that_is_too_pale_fails_in_the_theme_it_is_in(tmp_path: Path) -> None:
    found = run(tmp_path, lambda _, ways: ways[1]["dark"].update(brand="#15803d"))
    assert any(line.startswith("green in dark: brand on panel") for line in found)
    assert not any("green in light" in line for line in found)


def test_the_main_button_is_measured_under_the_pointer_too(tmp_path: Path) -> None:
    found = run(tmp_path, lambda _, ways: ways[4]["light"].update({"brand-fill": "#f43f5e"}))
    assert any("rose in light: on-brand on brand-fill under the pointer" in line for line in found)


def test_the_pointer_colour_must_be_in_the_stylesheet(tmp_path: Path) -> None:
    with pytest.raises(ValueError, match="no --color-primary-hover"):
        run(tmp_path, lambda *_: None, styles=":root {}")


@pytest.mark.parametrize(
    ("change", "says"),
    [
        (lambda _, ways: ways.pop(), "expected violet, green"),
        (lambda _, ways: ways[2]["light"].pop("focus"), "emerald in light: must set exactly"),
        (lambda _, ways: ways[2].pop("dark"), "emerald in dark: must set exactly"),
        (lambda _, ways: ways[3]["light"].update(extra="#000000"), "blue in light: must set"),
        (lambda _, ways: ways[3]["dark"].update(brand="blue"), "blue in dark: brand should be"),
        (lambda _, ways: ways[0]["light"].update(brand="#000000"), "but tokens.json has"),
    ],
)
def test_a_colourway_with_the_wrong_shape_fails(tmp_path: Path, change: Change, says: str) -> None:
    assert any(says in line for line in run(tmp_path, change))


def test_a_chart_colour_that_is_too_pale_fails(tmp_path: Path) -> None:
    found = run(tmp_path, lambda t, _: set_token(t, "category-other", "light", "#cccccc"))
    assert found == ["category-other on a card in light is 1.61:1, and needs 3:1"]


def test_neighbours_that_look_alike_fail(tmp_path: Path) -> None:
    # Blue beside purple is the pair that some colour-blind people cannot tell apart.
    found = run(tmp_path, lambda t, _: set_token(t, "category-2", "dark", "#9333ea"))
    assert any(line.startswith("category-1 beside category-2 in dark") for line in found)
