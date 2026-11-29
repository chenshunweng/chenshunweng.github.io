"""Build the searchable artwork catalog, related artwork links and shared features."""
from pathlib import Path
from html import escape, unescape
from urllib.parse import quote
import re
import json

root=Path(__file__).resolve().parents[1]
decoder=json.JSONDecoder()
volumes=decoder.raw_decode((root/"archive-data.js").read_text().split("=",1)[1])[0]
catalog=[]
for v in volumes:
    for filename in [f'volume-{v["id"]}.js',f'volume-{v["id"]}-additions.js']:
        f=root/filename
        if not f.exists(): continue
        for p in decoder.raw_decode(f.read_text().split("]=",1)[1])[0]:
            slug=re.sub(r"[^a-z0-9]+","-",p["title"].lower()).strip("-")
            path=f'/photo/{v["id"]}-{p["id"].lower()}-{slug}.html'
            catalog.append({"path":path,"title":p["title"],"location":p.get("location") or "",
                "collection":v["title"],"collectionId":v["id"],"src":"/"+p["src"],"thumb":"/"+p["thumb"],
                "width":p["width"],"height":p["height"]})
assert len(catalog)==406 and len({p["path"] for p in catalog})==406
(root/"artwork-catalog.json").write_text(json.dumps(catalog,ensure_ascii=False,separators=(",",":")))
style='<link rel="stylesheet" href="/artwork-features.css?v=1">'
script='<script src="/artwork-features.js?v=1" defer></script>'
def shared(raw):
    if style not in raw: raw=raw.replace("</head>",style+"</head>",1)
    if script not in raw: raw=raw.replace("</body>",script+"</body>",1)
    if 'data-saved-count' not in raw:
        raw=re.sub(r'<a(?:\s+[^>]*?)?\s+href="/contact.html"[^>]*>',lambda m:'<a href="/saved.html" data-saved-count>Saved</a>'+m[0],raw,count=1)
    return raw
def actions(p):
    path=escape(p["path"],quote=True)
    return f'<a class="feature-button" href="/preview.html?art={quote(p["path"],safe="")}">Frame preview</a><button class="feature-button" type="button" data-save-artwork="{path}" aria-pressed="false">♡ Save artwork</button>'
def words(title):
    return set(re.findall(r"[a-z]{3,}",title.lower()))-{"the","and","over","with","from","through","into"}
def related(p):
    candidates=[q for q in catalog if q["collectionId"]==p["collectionId"] and q["path"]!=p["path"]]
    # Location, overlapping title words and matching orientation, in that order.
    candidates.sort(key=lambda q:(-(4*bool(p["location"] and q["location"]==p["location"])+2*len(words(q["title"])&words(p["title"]))+int((q["width"]>=q["height"])==(p["width"]>=p["height"]))),q["title"]))
    cards=[]
    for q in candidates[:3]:
        cards.append(f'<a href="{q["path"]}"><img src="{q["thumb"]}" width="{q["width"]}" height="{q["height"]}" loading="lazy" decoding="async" alt="{escape(q["title"],quote=True)}"><strong>{escape(q["title"])}</strong><small>{escape(q["location"] or q["collection"])}</small></a>')
    return '<section class="related-artworks"><p class="eyebrow">From the same collection</p><h2>Discover related works.</h2><div class="related-grid">'+''.join(cards)+'</div></section>'
for p in catalog:
    f=root/p["path"].lstrip("/")
    raw=shared(f.read_text())
    raw=re.sub(r'<!-- artwork-feature-actions -->.*?<!-- /artwork-feature-actions -->','',raw,flags=re.S)
    raw=re.sub(r'<!-- related-artworks -->.*?<!-- /related-artworks -->','',raw,flags=re.S)
    raw=raw.replace('</div><p class="artwork-note">','<!-- artwork-feature-actions -->'+actions(p)+'<!-- /artwork-feature-actions --></div><p class="artwork-note">',1)
    raw=raw.replace('</nav></main>','</nav><!-- related-artworks -->'+related(p)+'<!-- /related-artworks --></main>',1)
    f.write_text(raw)
for f in [root/"index.html",*root.glob("collection-*.html"),root/"prints.html",root/"licensing.html",root/"contact.html",root/"de/index.html",root/"zh/index.html"]:
    raw=shared(f.read_text())
    if f.name=="prints.html":
        lookup={p["title"]:p for p in catalog}
        def print_actions(m):
            block=m[0]
            block=re.sub(r'<!-- print-features -->.*?<!-- /print-features -->','',block,flags=re.S)
            title=unescape(re.search(r'<h3>(.*?)</h3>',block)[1])
            p=lookup[title]
            return block.replace('</article>','<!-- print-features --><div class="feature-actions">'+actions(p)+'</div><!-- /print-features --></article>')
        raw=re.sub(r'<article class="print-card">.*?</article>',print_actions,raw,flags=re.S)
    f.write_text(raw)
print("Integrated favorites, frame previews and related works across",len(catalog),"artworks.")
