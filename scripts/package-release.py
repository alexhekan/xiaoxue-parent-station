#!/usr/bin/env python3
"""
Package clean, offline-ready release bundles with `index.html` directly at root.
Includes ONLY runtime files + required licenses; excludes tests, docs, scripts,
data/ raw CSVs, and wechat-miniprogram.

Outputs BOTH:
  - dist/xiaoxue-parent-station-offline-v3.zip (general offline bundle)
  - dist/xiaoxue-parent-station-xhs-v3.zip     (identical adaptive bundle for Xiaohongshu mini-tool)

Asserts ZIP size < 10,000,000 bytes (hard redline).
"""
import argparse
import pathlib
import shutil
import sys
import zipfile
from collections import defaultdict

MAX_ZIP_BYTES = 10_000_000
INCLUDE_ROOT_FILES = ["index.html", "LICENSE", "THIRD_PARTY_NOTICES.md"]
INCLUDE_DIRS = ["src", "assets"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-dir", default="dist/release", help="Output release folder")
    parser.add_argument("--zip-path", default="dist/xiaoxue-parent-station-offline-v3.zip", help="General offline ZIP path")
    parser.add_argument("--xhs-zip-path", default="dist/xiaoxue-parent-station-xhs-v3.zip", help="Xiaohongshu mini-tool ZIP path")
    args = parser.parse_args()

    repo = pathlib.Path(__file__).resolve().parent.parent
    out_dir = pathlib.Path(args.out_dir) if pathlib.Path(args.out_dir).is_absolute() else (repo / args.out_dir)
    zip_path = pathlib.Path(args.zip_path) if pathlib.Path(args.zip_path).is_absolute() else (repo / args.zip_path)
    xhs_zip_path = pathlib.Path(args.xhs_zip_path) if pathlib.Path(args.xhs_zip_path).is_absolute() else (repo / args.xhs_zip_path)

    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    xhs_zip_path.parent.mkdir(parents=True, exist_ok=True)

    copied = []
    for name in INCLUDE_ROOT_FILES:
        src = repo / name
        if not src.exists():
            sys.exit(f"Missing required root file: {src}")
        dst = out_dir / name
        shutil.copy2(src, dst)
        copied.append((name, dst.stat().st_size))

    for dname in INCLUDE_DIRS:
        src_dir = repo / dname
        if not src_dir.exists():
            sys.exit(f"Missing required dir: {src_dir}")
        for p in sorted(src_dir.rglob("*")):
            if not p.is_file():
                continue
            rel = p.relative_to(repo).as_posix()
            if "__pycache__" in rel or rel.endswith(".bak"):
                continue
            dst = out_dir / rel
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, dst)
            copied.append((rel, dst.stat().st_size))

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for rel, _sz in copied:
            zf.write(out_dir / rel, rel)

    shutil.copy2(zip_path, xhs_zip_path)

    uncompressed = sum(sz for _, sz in copied)
    zip_bytes = zip_path.stat().st_size

    by_group = defaultdict(int)
    by_count = defaultdict(int)
    for rel, sz in copied:
        parts = rel.split("/")
        grp = "/".join(parts[:2]) if len(parts) > 1 and parts[0] == "assets" else parts[0]
        by_group[grp] += sz
        by_count[grp] += 1

    print(f"RELEASE_DIR:  {out_dir}")
    print(f"OFFLINE_ZIP:  {zip_path} ({zip_bytes:,} bytes, {zip_bytes/1024/1024:.2f} MB)")
    print(f"XHS_ZIP:      {xhs_zip_path} ({xhs_zip_path.stat().st_size:,} bytes, {xhs_zip_path.stat().st_size/1024/1024:.2f} MB)")
    print(f"TOTAL_FILES:  {len(copied)}")
    print(f"UNCOMPRESSED: {uncompressed:,} bytes ({uncompressed/1024/1024:.2f} MB)")
    print("BREAKDOWN:")
    for grp, sz in sorted(by_group.items(), key=lambda kv: -kv[1]):
        print(f"  {grp:22s}  {by_count[grp]:4d} files  {sz:10,} bytes ({sz/1024/1024:.2f} MB)")

    if zip_bytes >= MAX_ZIP_BYTES:
        sys.exit(f"FAIL: ZIP size {zip_bytes:,} >= {MAX_ZIP_BYTES:,} bytes hard limit!")
    print("SIZE_CHECK_PASS: Both ZIP packages are strictly under 10,000,000 bytes.")


if __name__ == "__main__":
    main()
