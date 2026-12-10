#!/usr/bin/env python3
"""Keep the website's copyable API example identical to the public SDK."""

import argparse
import html
from pathlib import Path
import re


def main():
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sdk", type=Path, default=root.parent / "ghost-plugin-sdk")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    page = root / "docs-plugin-sdk.html"
    original = page.read_text(encoding="utf-8")
    updated = original
    for code_id, filename in [("code_32", "manifest.json"), ("code_33", "main.py")]:
        source = (args.sdk / "examples" / "flow-guard" / filename).read_text(encoding="utf-8").rstrip()
        pattern = r'(<code id="' + code_id + r'"[^>]*>).*?(</code>)'
        updated, count = re.subn(pattern, lambda m: m[1] + html.escape(source) + m[2], updated, flags=re.S)
        if count != 1:
            parser.error("expected one code block: " + code_id)
    if args.check:
        if updated != original:
            print("Website example differs from SDK. Run this script without --check.")
            return 1
        print("Website example matches public SDK.")
    else:
        page.write_bytes(updated.encode("utf-8"))
        print("Updated website example from public SDK.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
