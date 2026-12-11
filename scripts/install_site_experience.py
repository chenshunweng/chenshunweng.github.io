"""Attach shared locale and time-based theme to every published HTML page.

Run after regenerating artwork/collection pages.
"""
from pathlib import Path
from html import escape, unescape
from html.parser import HTMLParser
import re

root = Path(__file__).resolve().parents[1]
# Asset versions must match the pages; tools/check-i18n.mjs enforces this.
bundle = (
    '<script src="/site-mode.js?v=3"></script>'
    '<link rel="stylesheet" href="/site-experience.css?v=2">'
    '<script src="/site-locales.js?v=4" defer></script>'
    '<script src="/photo-locales.js?v=1" defer></script>'
    '<script src="/site-experience.js?v=5" defer></script>'
)
for path in [*root.glob("*.html"), *root.glob("photo/*.html")]:
    html = path.read_text()
    if "site-mode.js" not in html:
        html = html.replace("</head>", bundle + "</head>", 1)
    else:
        # Gallery pages must load the shared dictionaries + engine before
        # gallery-bundle.js (single source; bundle embeds no copies).
        if "site-locales.js" not in html:
            html = html.replace('<script defer src="/gallery-bundle.js', bundle + '<script defer src="/gallery-bundle.js', 1)
        html = re.sub(r'/site-mode\.js\?v=\d+', '/site-mode.js?v=3', html)
        html = re.sub(r'/site-locales\.js\?v=\d+', '/site-locales.js?v=4', html)
        html = re.sub(r'/photo-locales\.js\?v=\d+', '/photo-locales.js?v=1', html)
        html = re.sub(r'/site-experience\.js\?v=\d+', '/site-experience.js?v=5', html)
    if html != path.read_text():
        path.write_text(html)

# The previously simplified language entry pages now use the same complete
# archive and all its functions. Keep their localised SEO head metadata.
home = (root / "index.html").read_text()
rows = [line.split("|") for name in ("site-locales.js", "photo-locales.js")
        for line in (root / name).read_text().splitlines() if line.count("|") == 2]

def localized_text(value, language):
    """Translate the static landing page body as well as its runtime UI."""
    lookup = {row[0].lower(): row[1 if language == "zh" else 2] for row in rows}
    def convert(s):
        direct = lookup.get(s.lower())
        if direct:
            return direct
        if s.endswith(".") and s[:-1].lower() in lookup:
            return lookup[s[:-1].lower()] + ("。" if language == "zh" else ".")
        match = re.fullmatch(r"(\d+) photographic series · (\d+) photographs", s)
        if match:
            a, b = match.groups()
            return f"{a} 个摄影专题 · {b} 张作品" if language == "zh" else f"{a} Bildserien · {b} Fotografien"
        match = re.fullmatch(r"(\d+) photographs", s)
        if match:
            return f"{match[1]} 张作品" if language == "zh" else f"{match[1]} Fotografien"
        if " · " in s or " — " in s or " | " in s:
            return "".join(part if index % 2 else convert(part)
                           for index, part in enumerate(re.split(r"( · | — | \| )", s)))
        return s
    clean = value.strip()
    if not clean:
        return value
    return value.replace(clean, convert(clean), 1)

class LandingLocalizer(HTMLParser):
    def __init__(self, language):
        super().__init__(convert_charrefs=True)
        self.language = language
        self.parts = []
        self.raw = False
    def handle_starttag(self, tag, attrs):
        self.parts.append(self.get_starttag_text())
        if tag in ("script", "style"):
            self.raw = True
    def handle_startendtag(self, tag, attrs):
        self.parts.append(self.get_starttag_text())
    def handle_endtag(self, tag):
        self.parts.append(f"</{tag}>")
        if tag in ("script", "style"):
            self.raw = False
    def handle_data(self, data):
        self.parts.append(data if self.raw else escape(localized_text(data, self.language), quote=False))
    def handle_comment(self, data):
        self.parts.append(f"<!--{data}-->")
    def handle_decl(self, decl):
        self.parts.append(f"<!{decl}>")

for lang in ("de", "zh"):
    path = root / lang / "index.html"
    old = path.read_text()
    # Use the original localized metadata on first run, then retain it.
    def get(pattern):
        return re.search(pattern, old).group(0)
    title = get(r"<title>.*?</title>")
    description = get(r'<meta name="description"[^>]*>')
    localized = home.replace('<html lang="en">', '<html lang="' + ("zh-Hans" if lang == "zh" else lang) + '">', 1)
    localized = localized.replace("<head>", '<head><base href="/">', 1)
    localized = re.sub(r"<title>.*?</title>", lambda _: title, localized, count=1)
    localized = re.sub(r'<meta name="description"[^>]*>', lambda _: description, localized, count=1)
    localized = re.sub(r'<link rel="canonical"[^>]*>', '<link rel="canonical" href="https://www.chenshunweng.com/' + lang + '/">', localized, count=1)
    title_text = unescape(re.sub(r"</?title>", "", title))
    desc_text = unescape(re.search(r'content="([^"]*)"', description).group(1))
    localized = re.sub(r'<meta property="og:title"[^>]*>', '<meta property="og:title" content="' + escape(title_text, quote=True) + '">', localized, count=1)
    localized = re.sub(r'<meta property="og:description"[^>]*>', '<meta property="og:description" content="' + escape(desc_text, quote=True) + '">', localized, count=1)
    parser = LandingLocalizer(lang)
    parser.feed(localized)
    path.write_text("".join(parser.parts))
