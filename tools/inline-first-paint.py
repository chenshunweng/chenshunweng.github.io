"""Regenerate the inline assets after editing their canonical CSS or JS."""
from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
def read(name):
    return (root/name).read_text()
for page in ['index.html','de/index.html','zh/index.html','prints.html', *sorted(p.name for p in root.glob('collection-*.html'))]:
    html = read(page)
    if 'gallery-bundle.css' not in html and page != 'prints.html':
        continue
    sheets = ['business.css','artwork-features.css','site-experience.css'] if page == 'prints.html' else ['gallery-bundle.css']
    if page in ('index.html','de/index.html','zh/index.html') and 'data-inline="/gallery-bundle.css"' not in html:
        sheets = []
    for name in ['site-mode.js', *sheets]:
        src = read(name)
        if name == 'business.css':
            fonts = read('fonts-v2/fonts.css').replace('url(', 'url(/fonts-v2/')
            src = src.replace("@import url('/fonts-v2/fonts.css');", fonts)
        if name == 'site-mode.js' and not page.startswith('collection-'):
            src = '/* inlined v4 2026-12-14 perf; keep in sync with /site-mode.js */\n' + src
        tag = 'script' if name.endswith('.js') else 'style'
        assert '</'+tag not in src.lower()
        url = '/' + re.escape(name)
        old = r'<script src="'+url+r'\?v=\d+"></script>' if tag=='script' else r'<link rel="stylesheet" href="'+url+r'\?v=\d+">'
        pattern = old + '|<' + tag + ' data-inline="'+url+'">.*?</'+tag+'>'
        block = '<'+tag+' data-inline="/'+name+'">'+src+'</'+tag+'>'
        html,n = re.subn(pattern,lambda _:block,html,flags=re.S)
        assert n==1,(page,name,n)
    (root/page).write_text(html)
