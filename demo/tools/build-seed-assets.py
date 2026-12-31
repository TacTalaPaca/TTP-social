#!/usr/bin/env python3
"""Build the Vesparia seed photos and avatars.

Run from the repository root:
    python3 demo/tools/build-seed-assets.py

The script reads demo/tools/seed-manifest.json, downloads Picsum sources and
Personified avatars, crops each image to its post ratio, and writes one
1600px AVIF per photo and one 512px AVIF per avatar. It never runs in the app.
"""

import argparse
import concurrent.futures
import json
import pathlib
import shutil
import subprocess
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "demo" / "tools" / "seed-manifest.json"
CACHE = pathlib.Path("/tmp/ttp-social/seed/build")
PHOTO_OUT = ROOT / "demo" / "media" / "photos"
AVATAR_OUT = ROOT / "demo" / "media" / "avatars"

RATIOS = {
    "4:3": (1600, 1200),
    "3:4": (1200, 1600),
    "16:9": (1920, 1080),
    "1:1": (1440, 1440),
}

def run(args, **kwargs):
    return subprocess.run(args, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, **kwargs)

def download(url, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.stat().st_size > 0:
        return path
    tmp = path.with_suffix(path.suffix + ".part")
    with urllib.request.urlopen(url, timeout=60) as response, tmp.open("wb") as out:
        shutil.copyfileobj(response, out)
    tmp.replace(path)
    return path

def encode(source, target, quality, speed):
    subprocess.run([
        "avifenc",
        "-q", str(quality),
        "-s", str(speed),
        "-j", "2",
        "-y", "420",
        "--sharpyuv",
        "--ignore-exif",
        "--ignore-xmp",
        "--ignore-icc",
        "--ignore-gain-map",
        str(source),
        str(target),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def photo_task(photo, force):
    pid = str(photo["id"])
    width, height = RATIOS[photo["ratio"]]
    target = PHOTO_OUT / ("s" + pid + ".avif")
    if target.exists() and not force:
        return pid, width, height, target.stat().st_size, "cached"
    scale = 2000 / max(photo["width"], photo["height"])
    request_w = max(1, round(photo["width"] * scale))
    request_h = max(1, round(photo["height"] * scale))
    source = download(
        f"https://picsum.photos/id/{pid}/{request_w}/{request_h}",
        CACHE / "picsum" / (pid + ".jpg"),
    )
    png = CACHE / "png" / (pid + ".png")
    png.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([
        "magick", str(source),
        "-auto-orient",
        "-colorspace", "sRGB",
        "-resize", f"{width}x{height}^",
        "-gravity", "center",
        "-extent", f"{width}x{height}",
        "-strip",
        str(png),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    encode(png, target, 60, 6)
    return pid, width, height, target.stat().st_size, "built"

def avatar_task(avatar, force):
    aid = str(avatar["id"])
    target = AVATAR_OUT / (aid + ".avif")
    if target.exists() and not force:
        return aid, 512, 512, target.stat().st_size, "cached"
    source = download(
        f"https://cdn.jsdelivr.net/npm/personified@1/img/512/{aid}.webp",
        CACHE / "people" / (aid + ".webp"),
    )
    png = CACHE / "png-avatar" / (aid + ".png")
    png.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([
        "magick", str(source),
        "-auto-orient",
        "-colorspace", "sRGB",
        "-resize", "512x512^",
        "-gravity", "center",
        "-extent", "512x512",
        "-strip",
        str(png),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    encode(png, target, 60, 6)
    return aid, 512, 512, target.stat().st_size, "built"

def photo_credits(manifest):
    lines = [
        "# Seed photo credits",
        "",
        "These photos are bundled for the local demo. They come from Unsplash",
        "through [Lorem Picsum](https://picsum.photos) and are used under the",
        "[Unsplash License](https://unsplash.com/license).",
        "",
        "Each file is used once in the demo. The one AVIF is generated from the",
        "Picsum source, cropped to the post ratio, converted to sRGB, stripped",
        "of metadata, and written at the ratio maximum: 1600x1200, 1200x1600,",
        "1920x1080, or 1440x1440.",
        "",
        "| File | Photographer | Source |",
        "| --- | --- | --- |",
    ]
    for photo in sorted(manifest["photos"], key=lambda row: int(row["id"])):
        lines.append(f"| `s{photo['id']}.avif` | {photo['author']} | {photo['url']} |")
    (ROOT / "demo" / "credits" / "photos.md").write_text("\n".join(lines) + "\n")

def avatar_credits(manifest):
    lines = [
        "# Seed avatar credits",
        "",
        "The demo avatars are AI-generated portraits from",
        "[Personified](https://allsvgicons.com/personified-free-avatars/) by",
        "[All SVG Icons](https://allsvgicons.com/). None of the people exist.",
        "",
        "They are used as fictional demo data only. The Free Asset License is",
        "included in `licenses/avatars-LICENSE.md`. The files are 512px AVIF conversions of the",
        "published 512px source images.",
        "",
        "| File | Personified id | Region |",
        "| --- | --- | --- |",
    ]
    for avatar in sorted(manifest["avatars"], key=lambda row: row["id"]):
        lines.append(f"| `{avatar['id']}.avif` | {avatar['id']} | {avatar['region']} |")
    (ROOT / "demo" / "credits" / "avatars.md").write_text("\n".join(lines) + "\n")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="rebuild existing files")
    parser.add_argument("--photos-only", action="store_true")
    parser.add_argument("--avatars-only", action="store_true")
    args = parser.parse_args()

    manifest = json.loads(MANIFEST.read_text())
    PHOTO_OUT.mkdir(parents=True, exist_ok=True)
    AVATAR_OUT.mkdir(parents=True, exist_ok=True)
    CACHE.mkdir(parents=True, exist_ok=True)

    results = []
    if not args.avatars_only:
        print(f"photos: {len(manifest['photos'])}")
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            futures = [pool.submit(photo_task, photo, args.force) for photo in manifest["photos"]]
            for future in concurrent.futures.as_completed(futures):
                results.append(future.result())
        photo_credits(manifest)
    if not args.photos_only:
        print(f"avatars: {len(manifest['avatars'])}")
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            futures = [pool.submit(avatar_task, avatar, args.force) for avatar in manifest["avatars"]]
            for future in concurrent.futures.as_completed(futures):
                results.append(future.result())
        avatar_credits(manifest)
        # The Personified Free Asset License is committed at licenses/avatars-LICENSE.md.

    total = 0
    for _, w, h, size, _ in results:
        total += size
    print(f"files: {len(results)}")
    print(f"total: {total / 1024 / 1024:.2f}MB")
    if results:
        largest = sorted(results, key=lambda row: row[3], reverse=True)[:5]
        for name, w, h, size, state in largest:
            print(f"  {name}: {w}x{h} {size / 1024:.1f}KB {state}")

if __name__ == "__main__":
    main()
