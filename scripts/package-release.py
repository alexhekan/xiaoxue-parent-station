#!/usr/bin/env python3
"""
Package a clean, offline-ready release folder and ZIP with `index.html` at root.
Includes ONLY runtime files + required licenses; excludes tests, docs, scripts,
and wechat-miniprogram. Asserts both uncompressed and ZIP sizes < 10,000,000 bytes.
"""
import argparse
import pathlib
import shutil
import sys
import zipfile
from collections import defaultdict

MAX_BYTES = 10_000_000
INCLUDE_ROOT_FILES = ["index.html", "LICENSE", "THIRD_PARTY_NOTICES.md"]
INCLUDE_DIRS = ["src", "assets"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-dir", default="dist/release", help="Output release folder (relative to repo root or absolute)")
    parser.add_argument("--zip-path", default="dist/xiaoxue-parent-station-offline.zip", help="Output ZIP path")
    args = parser.parse_args()

    repo = pathlib.Path(__file__).resolve().parent.parent
    out_dir = pathlib.Path(args.out_dir) if pathlib.Path(args.out_dir).is_absolute() else (repo / args.out_dir)
    zip_path = pathlib.Path(args.zip_path) if pathlib.Path(args.zip_path).is_absolute() else (repo / args.zip_path)

    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    zip_path.parent.mkdir(parents=True, exist_ok=True)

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

    # Build ZIP with index.html directly at root
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for rel, _sz in copied:
            zf.write(out_dir / rel, rel)

    uncompressed = sum(sz for _, sz in copied)
    zip_bytes = zip_path.stat().st_size

    # Breakdown by top folder
    by_group = defaultdict(int)
    by_count = defaultdict(int)
    for rel, sz in copied:
        parts = rel.split("/")
        grp = "/".join(parts[:2]) if len(parts) > 1 and parts[0] == "assets" else parts[0]
        by_group[grp] += sz
        by_count[grp] += 1

    print(f"RELEASE_DIR: {out_dir}")
    print(f"RELEASE_ZIP: {zip_path}")
    print(f"TOTAL_FILES: {len(copied)}")
    print(f"UNCOMPRESSED: {uncompressed:,} bytes ({uncompressed/1024/1024:.2f} MB)")
    print(f"ZIP_SIZE:     {zip_bytes:,} bytes ({zip_bytes/1024/1024:.2f} MB)")
    print("BREAKDOWN:")
    for grp, sz in sorted(by_group.items(), key=lambda kv: -kv[1]):
        print(f"  {grp:22s}  {by_count[grp]:4d} files  {sz:10,} bytes ({sz/1024/1024:.2f} MB)")

    if uncompressed >= MAX_BYTES:
        sys.exit(f"FAIL: Uncompressed size {uncompressed:,} >= {MAX_BYTES:,} bytes limit!")
    if zip_bytes >= MAX_BYTES:
        sys.exit(f"FAIL: ZIP size {zip_bytes:,} >= {MAX_BYTES:,} bytes limit!")
    print("SIZE_CHECK_PASS: Both uncompressed and ZIP are strictly under 10,000,000 bytes.")


if __name__ == "__main__":
    main()
