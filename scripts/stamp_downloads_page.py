#!/usr/bin/env python3
"""Stamps the version of downloads.css and downloads.js in downloads-server/index.html. Run from the website repo root:

    python3 scripts/stamp_downloads_page.py          # rewrites index.html when a stamp is out of date
    python3 scripts/stamp_downloads_page.py --check  # only says whether the stamps are up to date (exit status 1 if not)

The download server sends these files without Cache-Control, so a browser keeps an earlier copy for a while: the URLs
carry ?v=<first 10 hexadecimal digits of the SHA-256 of the file>, which change when, and only when, the file changes.
Run this script after editing downloads.css or downloads.js; check_site.py fails when a stamp does not match its file.
Python standard library only.
"""
import argparse
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGE_DIR = ROOT / "downloads-server"
ASSETS = ["downloads.css", "downloads.js"]


def stamp(name: str) -> str:
    return hashlib.sha256((PAGE_DIR / name).read_bytes()).hexdigest()[:10]


def stamped_page(html: str):
    """The page with the stamps of today, and the list of the assets whose stamp changed"""
    changed = []
    for name in ASSETS:
        pattern = re.compile(r'(["\']/' + re.escape(name) + r')(\?v=[0-9a-f]*)?(["\'])')
        if not pattern.search(html):
            raise SystemExit(f"downloads-server/index.html does not reference /{name}")
        expected = f"?v={stamp(name)}"

        def replace(match):
            if match.group(2) != expected:
                changed.append(name)
            return match.group(1) + expected + match.group(3)

        html = pattern.sub(replace, html)
    return html, changed


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="say whether the stamps are up to date, change nothing")
    args = parser.parse_args()
    page = PAGE_DIR / "index.html"
    html, changed = stamped_page(page.read_text(encoding="utf-8"))
    if not changed:
        print("downloads-server/index.html: stamps up to date")
        return
    if args.check:
        print(f"downloads-server/index.html: stamp out of date for {', '.join(changed)}")
        sys.exit(1)
    page.write_text(html, encoding="utf-8")
    print(f"downloads-server/index.html: stamped {', '.join(changed)}")


if __name__ == "__main__":
    main()
