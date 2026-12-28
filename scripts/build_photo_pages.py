"""Generate crawlable gallery cards and permanent artwork landing pages from the archive."""
from pathlib import Path
from html import escape
from urllib.parse import quote
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://www.chenshunweng.com"
PERSON = {"@type": "Person", "@id": BASE + "/#person", "name": "Chenshun Weng", "url": BASE + "/"}
DECODER = json.JSONDecoder()
volumes = DECODER.raw_decode((ROOT / "archive-data.js").read_text().split("=", 1)[1])[0]

def read_volume(path):
    return DECODER.raw_decode(path.read_text().split("]=", 1)[1])[0] if path.exists() else []

def artwork_path(v, p):
    slug = re.sub(r"[^a-z0-9]+", "-", p["title"].lower()).strip("-")
    return f'/photo/{v["id"]}-{p["id"].lower()}-{slug}.html'

def img_schema(p):
    return {"@type":"ImageObject","contentUrl":BASE+"/"+p["src"],
            "name":p["title"],"caption":p["title"]+" — "+(p.get("location") or "Photography"),
            "creator":PERSON,"creditText":"Chenshun Weng",
            "copyrightNotice":"© Chenshun Weng. All rights reserved.",
            "license":BASE+"/copyright.html","acquireLicensePage":BASE+"/contact.html?type=license&photo="+quote(p["title"])}

def jsonld(obj):
    return '<script type="application/ld+json">'+json.dumps(obj,ensure_ascii=False,separators=(",",":")).replace("<","\\u003c")+"</script>"

def image(p, lazy=True, detail=False):
    srcset = ", ".join("/"+s.strip() for s in p["srcset"].split(","))
    sizes = "(max-width: 540px) 90vw, (max-width: 850px) 45vw, 42vw" if not detail else "(max-width: 850px) 90vw, 78vw"
    alt = p["title"]+" — "+(p.get("location") or "Photography")+" | Chenshun Weng"
    return f'<img src="/{escape(p["src"])}" srcset="{escape(srcset)}" sizes="{sizes}" width="{p["width"]}" height="{p["height"]}" alt="{escape(alt,quote=True)}" decoding="async"'+(' loading="lazy"' if lazy else ' fetchpriority="high"')+'>'

nav = '<header><a class="brand" href="/">Chenshun Weng<small>PHOTOGRAPHY</small></a><nav aria-label="Main navigation"><a href="/#work">Work</a><a href="/prints.html">Prints</a><a href="/licensing.html">Licensing</a><a href="/#about">About</a><a href="/contact.html">Contact</a></nav></header>'
footer = '<footer>© Chenshun Weng · All rights reserved. <a href="/copyright.html">Copyright &amp; permissions</a> · <a href="/privacy.html">Privacy</a></footer><script src="/business.js?v=2" defer></script><script src="/analytics.js?v=1" defer></script>'

def detail(v, p, previous, following):
    url=BASE+artwork_path(v,p)
    title=f'{p["title"]} | {p.get("location") or v["title"]} | Chenshun Weng Photography'
    desc=f'{p["title"]}, a photograph by Berlin-based photographer Chenshun Weng. From the {v["title"]} collection'+(f', photographed in {p["location"]}' if p.get("location") else '')+'. Explore the image and enquire about fine art prints or licensing.'
    schema={"@context":"https://schema.org","@type":"WebPage","name":p["title"],"url":url,"description":desc,"primaryImageOfPage":img_schema(p),"creator":PERSON,"isPartOf":{"@type":"CollectionPage","name":v["title"],"url":BASE+"/collection-"+v["id"]+".html"}}
    breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Photography","item":BASE+"/"},{"@type":"ListItem","position":2,"name":v["title"],"item":BASE+"/collection-"+v["id"]+".html"},{"@type":"ListItem","position":3,"name":p["title"],"item":url}]}
    q=quote(p["title"])
    page_slug=artwork_path(v,p).split('/')[-1][:-5]
    buy_slugs={"/photo/coast-coast-28-islands-and-blue-water.html":"islands-and-blue-water","/photo/autumn-dscf4214-a-passage-of-light.html":"a-passage-of-light","/photo/night-night-32-the-venetian-blue-hour.html":"the-venetian-blue-hour","/photo/berlin-berlin-20-the-long-avenue.html":"the-long-avenue","/photo/coast-coast-10-turquoise-among-the-pines.html":"turquoise-among-the-pines","/photo/wild-e3d4724eca9c-a-peacock-in-profile.html":"a-peacock-in-profile","/photo/nature-ee4681ac642c-a-thousand-glimmers.html":"a-thousand-glimmers","/photo/autumn-dscf4248-rails-into-the-mist.html":"rails-into-the-mist","/photo/europe-35fc8cb5b503-the-danube-at-blue-hour.html":"the-danube-at-blue-hour","/photo/gulf-dscf9715-sculpted-by-the-desert.html":"sculpted-by-the-desert","/photo/berlin-berlin-22-a-pink-horizon.html":"a-pink-horizon","/photo/china-dscf0904-a-village-aglow.html":"a-village-aglow"}
    slug=buy_slugs.get(artwork_path(v,p),page_slug); hero=slug=='the-long-avenue'
    dl='https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07' if hero else 'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08'
    buy_row=f'<div class="card-buy-row"><a class="button download-trigger" href="{dl}?client_reference_id={slug}">Download JPEG · {"€12.90" if hero else "€6.90"}</a><a class="button order-trigger" href="/prints.html?buy={slug}{"&amp;tier=30x45" if hero else ""}" aria-haspopup="dialog">Buy print · from €39</a><a class="bundle-link" href="https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09">3 for €14.90{" (excl. The Long Avenue)" if hero else ""}</a></div>'
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{escape(desc,quote=True)}"><link rel="icon" href="/brand/cw-64.png" type="image/png" sizes="64x64"><link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180"><link rel="manifest" href="/brand/site.webmanifest"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="{url}"><title>{escape(title)}</title><meta property="og:type" content="website"><meta property="og:site_name" content="Chenshun Weng Photography"><meta property="og:title" content="{escape(title,quote=True)}"><meta property="og:description" content="{escape(desc,quote=True)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}/{p["src"]}"><meta property="og:image:alt" content="{escape(p["title"],quote=True)}"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="/business.css?v=2">{jsonld(schema)}{jsonld(breadcrumb)}</head><body>{nav}<main class="wrap artwork"><p class="eyebrow"><a href="/#work">Photography</a> / <a href="/collection-{v["id"]}.html">{escape(v["title"])}</a></p><h1>{escape(p["title"])}</h1><p class="artwork-location">{escape(p.get("location") or v["subtitle"])} · Photography by Chenshun Weng</p><figure>{image(p,lazy=False,detail=True)}<figcaption>© Chenshun Weng · All rights reserved</figcaption></figure><div class="artwork-actions">{buy_row}<a class="feature-button" href="/contact.html?type=print&amp;photo={q}">Request a print quote</a><a class="button" href="/contact.html?type=license&amp;photo={q}">License this photograph</a></div><p class="artwork-note">{escape(v["note"])} <a href="/collection-{v["id"]}.html">Explore the full collection.</a></p><nav class="artwork-pagination" aria-label="Photograph navigation"><a href="{artwork_path(v,previous)}">Previous: {escape(previous["title"])}</a><a href="/collection-{v["id"]}.html">All photographs</a><a href="{artwork_path(v,following)}">Next: {escape(following["title"])}</a></nav></main>{footer}</body></html>'''

def gallery_cards(v, photos):
    rows=[]; row=[]; total=0
    def flush():
        nonlocal row,total
        if not row: return
        cards=[]
        for p,i in row:
            caption=p.get("location") or str(i+1).zfill(2)
            cards.append(f'<a class="photo-card" data-photo-id="{escape(p["id"],quote=True)}" href="{artwork_path(v,p)}" style="--ratio:{p["ratio"]}">{image(p)}<div class="photo-caption"><span>{escape(p["title"])}</span><small>{escape(caption)}</small></div></a>')
        rows.append(f'<div class="photo-row" style="--row-fill:{min(100,total/2.8*100):.4f}%">'+''.join(cards)+'</div>')
        row=[];total=0
    for i,p in enumerate(photos):
        row.append((p,i)); total+=p["ratio"]
        if total>=2.8 or len(row)>=4: flush()
    flush()
    return ''.join(rows)

NS="http://www.sitemaps.org/schemas/sitemap/0.9"
IMG="http://www.google.com/schemas/sitemap-image/1.1"
ET.register_namespace("",NS);ET.register_namespace("image",IMG)
sitemap=ET.parse(ROOT/"sitemap.xml"); root=sitemap.getroot()
for url in list(root):
    if (url.findtext(f"{{{NS}}}loc") or "").startswith(BASE+"/photo/"): root.remove(url)
def add_url(path, picture):
    el=ET.SubElement(root,f"{{{NS}}}url")
    ET.SubElement(el,f"{{{NS}}}loc").text=BASE+path
    im=ET.SubElement(el,f"{{{IMG}}}image")
    ET.SubElement(im,f"{{{IMG}}}loc").text=BASE+"/"+picture

(ROOT/"photo").mkdir(exist_ok=True)
all_paths=set()
for v in volumes:
    photos=read_volume(ROOT/f'volume-{v["id"]}.js')+read_volume(ROOT/f'volume-{v["id"]}-additions.js')
    assert len(photos)==v["count"]
    for i,p in enumerate(photos):
        path=artwork_path(v,p)
        assert path not in all_paths and (ROOT/p["src"]).is_file()
        all_paths.add(path)
        (ROOT/path.lstrip("/")).write_text(detail(v,p,photos[i-1],photos[(i+1)%len(photos)]))
        add_url(path,p["src"])
    file=ROOT/f'collection-{v["id"]}.html'
    raw=file.read_text()
    pattern=r'(<div class="photo-grid" id="photoGrid">).*?(</div></section><a id="nextProject")'
    raw,n=re.subn(pattern,lambda m:m[1]+gallery_cards(v,photos)+m[2],raw,flags=re.S)
    assert n==1
    raw=raw.replace(f'<link rel="canonical" href="/collection-{v["id"]}.html">',f'<link rel="canonical" href="{BASE}/collection-{v["id"]}.html">')
    # Add one structured image record per real gallery item.
    raw=re.sub(r'<script type="application/ld\+json" id="gallery-images">.*?</script>','',raw,flags=re.S)
    records=jsonld({"@context":"https://schema.org","@graph":[img_schema(p) for p in photos]}).replace('<script type="application/ld+json">','<script type="application/ld+json" id="gallery-images">',1)
    raw=raw.replace("</head>",records+"</head>",1)
    file.write_text(raw)
assert len(all_paths)==sum(v["count"] for v in volumes)==406
ET.indent(sitemap,space="  ")
sitemap.write(ROOT/"sitemap.xml",encoding="utf-8",xml_declaration=True)
print(f"Generated {len(all_paths)} artwork pages and {len(volumes)} crawlable galleries.")
if (ROOT/"scripts/build_artwork_features.py").exists():
    import runpy
    runpy.run_path(str(ROOT/"scripts/build_artwork_features.py"))
