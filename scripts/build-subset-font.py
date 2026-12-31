#!/usr/bin/env python3
"""
Build an OFL-compliant subset KaiTi font for offline web & PDF embedding:
  assets/fonts/ParentStationKai-Regular.ttf

Includes:
  - GB2312 Level-1 standard Simplified Chinese characters (3,755 chars)
  - All characters referenced in src/data/textbook-data.js (built-in chars, pinyin, phrases)
  - All UI/code characters in index.html, src/*.js, assets/js/*.js
  - Pinyin tone-marked vowels, ASCII printable, math symbols, Chinese punctuation

SIL OFL 1.1 Reserved Font Name compliance:
  Rewrites name table entries so the modified subset uses family name
  'ParentStationKai' instead of reserved names ('霞鹜', '落霞孤鹜', 'LXGW').
  Original copyright notices & OFL 1.1 text are preserved in
  assets/fonts/OFL-ParentStationKai.txt.

Usage:
  python scripts/build-subset-font.py --input <path-to-LXGWWenKaiGBLite-Regular.ttf>
"""
import argparse
import json
import pathlib
import re
from fontTools import subset
from fontTools.ttLib import TTFont

FAMILY = "ParentStationKai"
SUBFAMILY = "Regular"
FULL_NAME = "ParentStationKai Regular"
PS_NAME = "ParentStationKai-Regular"
UNIQUE_ID = "1.000;PSKW;ParentStationKai-Regular"
VERSION_STR = "Version 1.000 (subset derived from LXGW WenKai GB Lite v1.530)"


def gb2312_level1_chars():
    chars = set()
    # GB2312 Level-1: high byte 0xB0-0xD7, low byte 0xA1-0xFE (3,755 chars)
    for hi in range(0xB0, 0xD8):
        for lo in range(0xA1, 0xFF):
            try:
                ch = bytes([hi, lo]).decode("gb2312")
                if len(ch) == 1:
                    chars.add(ch)
            except UnicodeDecodeError:
                pass
    return chars


def collect_project_chars(repo_root):
    chars = set()
    # ASCII printable
    for cp in range(0x20, 0x7F):
        chars.add(chr(cp))
    # Math, pinyin tone vowels, Chinese punctuation, stars/arrows
    extra = (
        "āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüêńňḿɡ"
        "ĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜ"
        "×÷±−≈≠≤≥°%‰＋－×÷＝（）【】《》「」『』、。，．；：？！“”‘’…—·～"
        "→←↑↓✓✔★☆·•●○■□▲△"
    )
    chars.update(extra)

    # All text from runtime files
    scan_paths = [
        repo_root / "index.html",
        repo_root / "src" / "data" / "textbook-data.js",
        repo_root / "src" / "app.js",
        repo_root / "src" / "math-engine.js",
        repo_root / "src" / "zitie-engine.js",
        repo_root / "src" / "dictation-engine.js",
        repo_root / "src" / "pdf-exporter.js",
        repo_root / "src" / "image-exporter.js",
        repo_root / "src" / "xhs-bridge.js",
        repo_root / "assets" / "js" / "icons.js",
    ]
    for p in scan_paths:
        if p.exists():
            chars.update(p.read_text(encoding="utf-8"))

    # Add GB2312 Level-1 standard Chinese chars (covers almost all common custom words)
    chars.update(gb2312_level1_chars())

    # Remove control chars
    return {c for c in chars if ord(c) >= 0x20 and c != "\x7f"}


def rewrite_font_names(font):
    name_table = font["name"]
    replacements = {
        1: FAMILY,       # Font Family
        2: SUBFAMILY,    # Font Subfamily
        3: UNIQUE_ID,    # Unique font identifier
        4: FULL_NAME,    # Full font name
        5: VERSION_STR,  # Version
        6: PS_NAME,      # PostScript name
        16: FAMILY,      # Typographic Family
        17: SUBFAMILY,   # Typographic Subfamily
    }
    # Clear existing records for those name IDs (and any CN reserved-name entries)
    keep = []
    reserved_ids = set(replacements.keys()) | {0, 7, 13, 14, 18, 20, 21, 22, 25}
    for rec in name_table.names:
        if rec.nameID in reserved_ids:
            continue
        keep.append(rec)
    name_table.names = keep

    def add_name(name_id, text):
        # Windows Unicode BMP (3, 1, 0x0409)
        name_table.setName(text, name_id, 3, 1, 0x0409)
        # Mac Roman (1, 0, 0)
        try:
            text.encode("mac_roman")
            name_table.setName(text, name_id, 1, 0, 0)
        except UnicodeEncodeError:
            pass

    for nid, val in replacements.items():
        add_name(nid, val)

    add_name(
        0,
        "ParentStationKai (subset derived from LXGW WenKai GB Lite v1.530, Copyright 2024-2026 LXGW; Copyright 2020 The Klee Project Authors). Licensed under SIL OFL 1.1.",
    )
    add_name(13, "This Font Software is licensed under the SIL Open Font License, Version 1.1.")
    add_name(14, "https://openfontlicense.org")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, help="Path to original LXGWWenKaiGBLite-Regular.ttf")
    args = parser.parse_args()

    repo_root = pathlib.Path(__file__).resolve().parent.parent
    src_font = pathlib.Path(args.input)
    out_font = repo_root / "assets" / "fonts" / "ParentStationKai-Regular.ttf"
    out_charset = repo_root / "src" / "data" / "font-charset.js"

    chars = collect_project_chars(repo_root)
    print(f"Target charset size: {len(chars)} characters", flush=True)

    # Subset font preserving cmap, metrics, outlines, and safe TrueType structure
    options = subset.Options()
    options.layout_features = ["kern", "mark", "mkmk", "liga"]
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    options.notdef_glyph = True
    options.notdef_outline = True
    options.recalc_bounds = True
    options.recalc_timestamp = False
    options.drop_tables += ["DSIG"]
    options.hinting = False  # reduces size dramatically while keeping crisp vector outlines

    font = TTFont(str(src_font))
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text="".join(sorted(chars)))
    subsetter.subset(font)

    rewrite_font_names(font)
    out_font.parent.mkdir(parents=True, exist_ok=True)
    font.save(str(out_font))

    # Build verified supported-codepoint set directly from saved subset cmap
    saved = TTFont(str(out_font))
    cmap = saved.getBestCmap() or {}
    supported_cps = sorted(cmap.keys())
    # Verify NO reserved names remain in saved name table
    for rec in saved["name"].names:
        s = rec.toUnicode()
        if rec.nameID in (1, 2, 3, 4, 6, 16, 17):
            for bad in ("LXGW", "霞鹜", "霞鶩", "落霞孤鹜", "落霞孤鶩", "WenKai", "文楷"):
                if bad.lower() in s.lower():
                    raise RuntimeError(f"Reserved name {bad!r} leaked in nameID={rec.nameID}: {s!r}")

    # Compact JS charset string for instant browser missing-glyph detection
    supported_str = "".join(chr(cp) for cp in supported_cps if cp >= 0x20 and cp != 0x7F)
    js = (
        "/**\n"
        " * Supported character set of assets/fonts/ParentStationKai-Regular.ttf\n"
        " * Auto-generated by scripts/build-subset-font.py\n"
        " */\n"
        "(function (root, factory) {\n"
        "  if (typeof module === 'object' && module.exports) module.exports = factory();\n"
        "  else root.FontCharset = factory();\n"
        "})(typeof globalThis !== 'undefined' ? globalThis : this, function () {\n"
        f"  var CHARS = {json.dumps(supported_str, ensure_ascii=False)};\n"
        "  var SET = new Set(Array.from(CHARS));\n"
        "  return {\n"
        "    count: SET.size,\n"
        "    has: function (ch) { return SET.has(ch); },\n"
        "    findMissing: function (text) {\n"
        "      var missing = [];\n"
        "      var seen = new Set();\n"
        "      var arr = Array.from(String(text || ''));\n"
        "      for (var i = 0; i < arr.length; i++) {\n"
        "        var c = arr[i];\n"
        "        if (c === '\\n' || c === '\\r' || c === '\\t' || c === ' ') continue;\n"
        "        if (!SET.has(c) && !seen.has(c)) { seen.add(c); missing.push(c); }\n"
        "      }\n"
        "      return missing;\n"
        "    }\n"
        "  };\n"
        "});\n"
    )
    out_charset.write_text(js, encoding="utf-8")

    # Verify all textbook chars are included
    tb_text = (repo_root / "src" / "data" / "textbook-data.js").read_text(encoding="utf-8")
    tb_cjk = sorted({c for c in tb_text if "\u4e00" <= c <= "\u9fff" or "\u3400" <= c <= "\u4dbf"})
    missing_tb = [c for c in tb_cjk if ord(c) not in cmap]
    print(
        f"FONT_OK: {out_font.name} = {out_font.stat().st_size} bytes ({out_font.stat().st_size/1024/1024:.2f} MB) | "
        f"glyphs={len(cmap)} | missing_textbook_cjk={len(missing_tb)} {missing_tb[:10]}"
    )


if __name__ == "__main__":
    main()
