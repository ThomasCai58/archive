#!/usr/bin/env python3
"""
Helper to add a new photobook series to the website.
Usage:
  python3 scripts/prepare_series.py <series-id> <source-folder>

Example:
  python3 scripts/prepare_series.py winter-harbor "/Users/lixingsu/Desktop/冬日港口"
"""

import json
import os
import subprocess
import sys

SITE_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    if len(sys.argv) < 3:
        print("Usage: python3 scripts/prepare_series.py <series-id> <source-folder>")
        sys.exit(1)

    series_id = sys.argv[1].strip().lower().replace(" ", "-")
    src_dir = os.path.abspath(sys.argv[2])
    if not os.path.isdir(src_dir):
        print(f"Error: folder not found: {src_dir}")
        sys.exit(1)

    full_dir = os.path.join(SITE_ROOT, "assets", series_id, "full")
    thumb_dir = os.path.join(SITE_ROOT, "assets", series_id, "thumb")
    os.makedirs(full_dir, exist_ok=True)
    os.makedirs(thumb_dir, exist_ok=True)

    files = sorted(
        f for f in os.listdir(src_dir)
        if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))
    )
    if not files:
        print("No image files found.")
        sys.exit(1)

    cleaned = []
    for f in files:
        clean = f.replace(" ", "_")
        src_path = os.path.join(src_dir, f)
        subprocess.run(
            ["magick", src_path, "-auto-orient", "-resize", "2000x2000>", "-strip", "-interlace", "Plane", "-quality", "84", os.path.join(full_dir, clean)],
            check=True,
        )
        subprocess.run(
            ["magick", src_path, "-auto-orient", "-resize", "640x640>", "-strip", "-interlace", "Plane", "-quality", "78", os.path.join(thumb_dir, clean)],
            check=True,
        )
        cleaned.append(clean)

    layouts = ["classic", "left", "right", "full", "intimate"]
    seq = [{"layout": layouts[i % len(layouts)], "file": name} for i, name in enumerate(cleaned)]

    entry = {
        "id": series_id,
        "number": "02",
        "titleZh": "新系列标题",
        "titleEn": series_id.replace("-", " ").upper(),
        "subtitleZh": "副标题",
        "subtitleEn": "Subtitle",
        "locationZh": "北京",
        "locationEn": "Beijing",
        "coordinates": "",
        "year": "2026",
        "cover": cleaned[0],
        "assetBase": f"assets/{series_id}",
        "introZh": ["在这里填写中文序言段落。"],
        "introEn": ["Add English introduction paragraph here."],
        "sequence": seq,
    }

    print(f"\nDone! Optimized {len(cleaned)} images into assets/{series_id}/.")
    print("\nPaste the following object into `books` in data/books.js:\n")
    print(json.dumps(entry, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
