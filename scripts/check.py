"""Check the static site with Python 3 and no external dependencies."""
import json
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://ahmed0elsawy.github.io/"


class Site(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.urls = set()
        self.in_schema = False

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if "id" in data:
            assert data["id"] not in self.ids, data
            self.ids.add(data["id"])
        for key in ("href", "src"):
            if key in data:
                self.urls.add(data[key])
        if data.get("property") == "og:image" or data.get("name") == "twitter:image":
            self.urls.add(data["content"])
        self.in_schema = data.get("type") == "application/ld+json"

    def handle_data(self, data):
        if self.in_schema:
            assert json.loads(data)["url"] == BASE

    def handle_endtag(self, tag):
        self.in_schema = False


site = Site()
site.feed((ROOT / "index.html").read_text(encoding="utf8"))
for url in site.urls:
    if url.startswith("#"):
        assert url[1:] in site.ids, url
    elif url != BASE and (url.startswith(BASE) or ":" not in url):
        assert (ROOT / url.removeprefix(BASE)).is_file(), url
assert sum(url.endswith(".pdf") for url in site.urls) == 1
projects = {u for u in site.urls if u.startswith("https://github.com/Ahmed0Elsawy/") and u.count("/") == 4}
assert len(projects) == 5, projects
assert BASE in (ROOT / "sitemap.xml").read_text()
for path in [ROOT / "sitemap.xml", *ROOT.glob("assets/*.svg")]:
    ElementTree.parse(path)
print("Local assets, anchors, project count and metadata passed.")
