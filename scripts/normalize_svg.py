#!/usr/bin/env python3
"""
Normalize icon SVGs (e.g. Noun Project exports):
  - remove attribution <text>
  - drop unused attrs/styles
  - crop to artwork and center in a tight square viewBox (icons often ship
    with oversized viewBoxes that make them look tiny)

Usage:
  pip install -r scripts/requirements-svg.txt
  python scripts/normalize_svg.py ~/Downloads/yoga.svg
  python scripts/normalize_svg.py icon.svg -o cleaned/ --padding 4
  python scripts/normalize_svg.py *.svg --in-place
  python scripts/normalize_svg.py icon.svg --size 100   # fixed 100x100 grid
  python scripts/normalize_svg.py icon.svg --icomoon --in-place

Noun Project filenames are cleaned automatically:
  noun-speedmeter-6314990.svg -> speedmeter.svg
"""

from __future__ import annotations

import argparse
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

try:
    from svgelements import Matrix
    from svgelements import Path as SvgPath
    from svgelements import SVG
except ImportError:
    SVG = None  # type: ignore[misc, assignment]
    SvgPath = None  # type: ignore[misc, assignment]
    Matrix = None  # type: ignore[misc, assignment]

SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"

ET.register_namespace("", SVG_NS)
ET.register_namespace("xlink", XLINK_NS)

NOUN_FILENAME_PATTERN = re.compile(r"^noun-(.+)-\d+$", re.IGNORECASE)

REMOVABLE_TAGS = {"text", "tspan", "metadata", "desc"}
REMOVABLE_ROOT_ATTRS = {
    "version",
    "x",
    "y",
    "xml:space",
    "style",
    "enable-background",
}
REMOVABLE_PATH_ATTRS = {"class"}
GRAPHIC_TAGS = {
    "path",
    "circle",
    "rect",
    "ellipse",
    "line",
    "polyline",
    "polygon",
    "image",
    "use",
}


def _tag(elem: ET.Element) -> str:
    return elem.tag.split("}")[-1] if "}" in elem.tag else elem.tag


def _uses_xlink(root: ET.Element) -> bool:
    for elem in root.iter():
        for attr in elem.attrib:
            if attr == f"{{{XLINK_NS}}}href" or attr.startswith("xlink:"):
                return True
    return False


def _remove_nodes(root: ET.Element, names: set[str]) -> int:
    removed = 0
    for parent in root.iter():
        for child in list(parent):
            if _tag(child) in names:
                parent.remove(child)
                removed += 1
    return removed


def _strip_style_blocks(root: ET.Element) -> None:
    for parent in root.iter():
        for child in list(parent):
            if _tag(child) == "style":
                parent.remove(child)


def _clean_attributes(root: ET.Element) -> None:
    if _tag(root) == "svg":
        for attr in list(root.attrib):
            if attr in REMOVABLE_ROOT_ATTRS:
                del root.attrib[attr]
            if attr == "xmlns:xlink" and not _uses_xlink(root):
                del root.attrib[attr]

    for elem in root.iter():
        tag = _tag(elem)
        if tag == "path":
            for attr in REMOVABLE_PATH_ATTRS:
                elem.attrib.pop(attr, None)
            if "fill-rule" not in elem.attrib and elem.attrib.get("class") is None:
                elem.attrib.setdefault("fill-rule", "evenodd")


def _render(root: ET.Element) -> bytes:
    return ET.tostring(root, encoding="utf-8", xml_declaration=False)


def _element_bbox(elem: ET.Element) -> tuple[float, float, float, float] | None:
    if SVG is None or SvgPath is None:
        raise RuntimeError(
            "svgelements is required. Install with:\n"
            "  pip install -r scripts/requirements-svg.txt"
        )

    tag = _tag(elem)

    if tag == "path":
        path_data = elem.get("d")
        if not path_data:
            return None
        box = SvgPath(path_data).bbox()
    elif tag == "circle":
        cx = float(elem.get("cx", 0))
        cy = float(elem.get("cy", 0))
        radius = float(elem.get("r", 0))
        box = (cx - radius, cy - radius, cx + radius, cy + radius)
    elif tag == "ellipse":
        cx = float(elem.get("cx", 0))
        cy = float(elem.get("cy", 0))
        rx = float(elem.get("rx", 0))
        ry = float(elem.get("ry", 0))
        box = (cx - rx, cy - ry, cx + rx, cy + ry)
    elif tag == "rect":
        x = float(elem.get("x", 0))
        y = float(elem.get("y", 0))
        width = float(elem.get("width", 0))
        height = float(elem.get("height", 0))
        box = (x, y, x + width, y + height)
    elif tag == "line":
        x1 = float(elem.get("x1", 0))
        y1 = float(elem.get("y1", 0))
        x2 = float(elem.get("x2", 0))
        y2 = float(elem.get("y2", 0))
        box = (min(x1, x2), min(y1, y2), max(x1, x2), max(y1, y2))
    elif tag in {"polyline", "polygon"}:
        points = elem.get("points", "")
        coords = [float(value) for value in re.findall(r"-?\d*\.?\d+(?:e[-+]?\d+)?", points, re.I)]
        if len(coords) < 2:
            return None
        xs = coords[0::2]
        ys = coords[1::2]
        box = (min(xs), min(ys), max(xs), max(ys))
    else:
        box = SVG.fromstring(ET.tostring(elem, encoding="utf-8")).bbox()

    if box is None:
        return None

    return float(box[0]), float(box[1]), float(box[2]), float(box[3])


def _union_bbox(root: ET.Element) -> tuple[float, float, float, float]:
    boxes: list[tuple[float, float, float, float]] = []

    for elem in root.iter():
        if _tag(elem) not in GRAPHIC_TAGS:
            continue

        box = _element_bbox(elem)
        if box is not None:
            boxes.append(box)

    if not boxes:
        raise ValueError("Could not determine bounding box for SVG artwork.")

    return (
        min(box[0] for box in boxes),
        min(box[1] for box in boxes),
        max(box[2] for box in boxes),
        max(box[3] for box in boxes),
    )


def _square_view_box(
    xmin: float,
    ymin: float,
    xmax: float,
    ymax: float,
    *,
    padding: float,
    fixed_size: float | None,
) -> str:
    width = xmax - xmin
    height = ymax - ymin
    cx = (xmin + xmax) / 2
    cy = (ymin + ymax) / 2

    natural_size = max(width, height) + (padding * 2)
    size = natural_size if fixed_size is None else max(fixed_size, natural_size)

    origin_x = cx - (size / 2)
    origin_y = cy - (size / 2)
    return f"{origin_x:g} {origin_y:g} {size:g} {size:g}"


def normalize_svg(
    source: bytes,
    *,
    padding: float = 2.0,
    fixed_size: float | None = None,
) -> bytes:
    root = ET.fromstring(source)

    _remove_nodes(root, REMOVABLE_TAGS)
    _strip_style_blocks(root)
    _clean_attributes(root)

    xmin, ymin, xmax, ymax = _union_bbox(root)

    if _tag(root) != "svg":
        raise ValueError("Root element is not <svg>.")

    root.set(
        "viewBox",
        _square_view_box(
            xmin,
            ymin,
            xmax,
            ymax,
            padding=padding,
            fixed_size=fixed_size,
        ),
    )
    root.attrib.pop("width", None)
    root.attrib.pop("height", None)

    for elem in root.iter():
        elem.attrib.pop("transform", None)

    output = '<?xml version="1.0" encoding="UTF-8"?>\n'
    output += ET.tostring(root, encoding="unicode")
    return output.encode("utf-8")


def _normalize_path_d(path_data: str) -> str:
    return re.sub(r"\s+", " ", path_data.replace(",", " ")).strip()


def _collect_paths(root: ET.Element) -> list[SvgPath]:
    if SvgPath is None or Matrix is None:
        raise RuntimeError(
            "svgelements is required. Install with:\n"
            "  pip install -r scripts/requirements-svg.txt"
        )

    paths: list[SvgPath] = []

    for elem in root.iter():
        if _tag(elem) != "path":
            continue

        path_data = elem.get("d")
        if not path_data:
            continue

        path = SvgPath(path_data)
        transform = elem.get("transform")
        if transform:
            path *= Matrix(transform)

        paths.append(path)

    if not paths:
        raise ValueError("No <path> elements found in SVG.")

    return paths


def prepare_for_icomoon(
    source: bytes,
    *,
    grid_size: int = 32,
    padding: float = 2.0,
    thicken: float = 1.08,
    fill: str = "currentColor",
) -> bytes:
    root = ET.fromstring(source)

    _remove_nodes(root, REMOVABLE_TAGS | {"title"})
    _strip_style_blocks(root)

    combined = SvgPath()
    for path in _collect_paths(root):
        combined += path

    if thicken != 1.0:
        xmin, ymin, xmax, ymax = combined.bbox()
        center_x = (xmin + xmax) / 2
        center_y = (ymin + ymax) / 2
        combined *= Matrix(
            f"translate({center_x},{center_y}) "
            f"scale({thicken}) "
            f"translate({-center_x},{-center_y})"
        )

    xmin, ymin, xmax, ymax = combined.bbox()
    width = xmax - xmin
    height = ymax - ymin
    max_side = max(width, height)
    inner_size = grid_size - (padding * 2)
    scale = inner_size / max_side
    center_x = (xmin + xmax) / 2
    center_y = (ymin + ymax) / 2
    combined *= Matrix(
        f"translate({grid_size / 2},{grid_size / 2}) "
        f"scale({scale}) "
        f"translate({-center_x},{-center_y})"
    )

    path_data = _normalize_path_d(combined.d())
    output = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="{SVG_NS}" viewBox="0 0 {grid_size} {grid_size}">\n'
        f'  <path fill="{fill}" d="{path_data}" />\n'
        "</svg>\n"
    )
    return output.encode("utf-8")


def _normalized_filename(input_path: Path) -> str:
    match = NOUN_FILENAME_PATTERN.match(input_path.stem)
    if match:
        return f"{match.group(1)}{input_path.suffix}"
    return input_path.name


def _output_path(input_path: Path, output_dir: Path | None, in_place: bool) -> Path:
    filename = _normalized_filename(input_path)

    if in_place:
        return input_path.with_name(filename)

    if output_dir is not None:
        output_dir.mkdir(parents=True, exist_ok=True)
        return output_dir / filename

    return input_path.with_name(filename)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Normalize icon SVG files.")
    parser.add_argument("files", nargs="+", type=Path, help="SVG files to process")
    parser.add_argument(
        "-o",
        "--output-dir",
        type=Path,
        help="Directory for normalized files (default: <name>.normalized.svg)",
    )
    parser.add_argument(
        "--in-place",
        action="store_true",
        help="Overwrite input files",
    )
    parser.add_argument(
        "--padding",
        type=float,
        default=2.0,
        help="Padding around artwork inside the square viewBox (default: 2)",
    )
    parser.add_argument(
        "--size",
        type=float,
        default=0.0,
        help=(
            "Minimum square viewBox size; 0 fits artwork tightly so icons "
            "fill the frame (default: 0). Use e.g. 100 for a fixed grid."
        ),
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print actions without writing files",
    )
    args = parser.parse_args(argv)

    if args.in_place and args.output_dir is not None:
        parser.error("Use either --in-place or --output-dir, not both.")

    if SVG is None:
        print("Error: svgelements is not installed.", file=sys.stderr)
        print("Run: pip install -r scripts/requirements-svg.txt", file=sys.stderr)
        return 1

    fixed_size = None if args.size == 0 else args.size
    exit_code = 0

    for input_path in args.files:
        if not input_path.exists():
            print(f"Skip (not found): {input_path}", file=sys.stderr)
            exit_code = 1
            continue

        try:
            source = input_path.read_bytes()
            result = normalize_svg(
                source,
                padding=args.padding,
                fixed_size=fixed_size,
            )
            target = _output_path(input_path, args.output_dir, args.in_place)

            if args.dry_run:
                rename_note = ""
                if target.name != input_path.name:
                    rename_note = f" (renamed from {input_path.name})"
                print(f"[dry-run] {input_path} -> {target}{rename_note}")
                continue

            target.write_bytes(result)

            if args.in_place and target.resolve() != input_path.resolve():
                input_path.unlink()

            rename_note = ""
            if target.name != input_path.name:
                rename_note = f" (renamed from {input_path.name})"
            print(f"Normalized: {target}{rename_note}")
        except Exception as error:  # noqa: BLE001 - CLI tool reports all failures
            print(f"Failed ({input_path}): {error}", file=sys.stderr)
            exit_code = 1

    return exit_code


if __name__ == "__main__":
    raise SystemExit(main())
