"""Build the static Pages artifact without changing the editable website/ files."""
from base64 import b64encode
from pathlib import Path
import re
import shutil
import sys

SOURCE = Path(__file__).resolve().parents[1] / "website"
POEM = "samples/WenKai.woff2"


def build_page(page):
    # Only the poem is needed for the first screen. Keep examples, extra
    # slides, and full editing fonts as independently cacheable resources.
    home = page.name == "index.html"
    prefix = "../" if page.parent.name == "en" else ""
    css = "\n".join((SOURCE / name).read_text(encoding="utf-8")
                    for name in ("style.css", "try.css"))

    def font_url(match):
        url = match[1]
        if home and url.split("?")[0] == POEM:
            data = b64encode((SOURCE / POEM).read_bytes()).decode("ascii")
            return f'url("data:font/woff2;base64,{data}")'
        return f'url("{prefix}{url}")'

    css = re.sub(r'url\(([\w./?-]+(?:=\w[\w-]*)?)\)', font_url, css)
    html = page.read_text(encoding="utf-8")
    html, count = re.subn(r'(<link rel="stylesheet" href="[^"]+">\s*){2}',
                          lambda _: f"<style>\n{css}</style>\n", html)
    if count != 1:
        raise ValueError(f"Unexpected stylesheets in {page}")
    html = re.sub(r'<link rel="preload" [^>]*as="font"[^>]*>\s*', "", html)

    # Preserve script order and run after the DOM, just as with defer.
    scripts = []
    names = ["theme.js", "cases.js", "try.js", "samples/Song.js"] if home else ["theme.js", "guide.js"]
    for name in names:
        src = re.escape(prefix + name)
        html, count = re.subn(r'<script [^>]*src="' + src + r'(?:\?[^"]*)?"></script>\s*', "", html)
        if count != 1:
            raise ValueError(f"Expected one {name} in {page}")
        code = (SOURCE / name).read_text(encoding="utf-8")
        if "</script" in code.lower():
            raise ValueError(f"Cannot inline {name}")
        scripts.append(f"<script>\n{code}\n</script>\n")
    html = html.replace("</body>", "".join(scripts) + "</body>")
    page.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    out = Path(sys.argv[1])
    shutil.copytree(SOURCE, out)
    for directory in (out, out / "en"):
        for filename in ("index.html", "guide.html"):
            build_page(directory / filename)
