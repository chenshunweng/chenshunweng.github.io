(() => {
  const mode=window.CW_MODE;
  if(!mode)return;
  // The lean English home has no translation dictionaries.
  if (/^\/(index\.html)?$/.test(location.pathname) && ['de','zh'].includes(mode.lang) && !window.CW_LOCALES) {
    const target=new URL(location.href);
    target.pathname='/'+mode.lang+'/';
    location.replace(target.href);
    return;
  }
  const lang=mode.lang, zh=lang==='zh', de=lang==='de';
  const rectOf=el=>el.getBoundingClientRect();
  const dict=new Map();
  if(lang!=='en')for(const row of [window.CW_LOCALES,window.CW_PHOTO_LOCALES].filter(Boolean).join('\n').trim().split('\n')){
    const [en,cn,german]=row.split('|');
    if(en&&cn&&german)dict.set(en.toLowerCase(),zh?cn:de?german:en);
  }
  const choice=(en,cn,german)=>zh?cn:de?german:en;
  function translate(raw){
    if(lang==='en'||!raw)return raw;
    const s=raw.trim().replace(/\s+/g,' ');
    if(!s)return raw;
    const plain=dict.get(s.toLowerCase());
    let out=plain;
    if(!out && s.endsWith('.')) {
      const base=dict.get(s.slice(0,-1).toLowerCase());
      if(base)out=base+(zh?'。':'.');
    }
    if(!out){
      let m;
      if((m=s.match(/^(\d+) photographic series · (\d+) photographs$/i)))out=choice(s,`${m[1]} 个摄影专题 · ${m[2]} 张作品`,`${m[1]} Bildserien · ${m[2]} Fotografien`);
      else if((m=s.match(/^(\d+) selected photographs$/i)))out=choice(s,`${m[1]} 张精选作品`,`${m[1]} ausgewählte Fotografien`);
      else if((m=s.match(/^(\d+) photographs$/i)))out=choice(s,`${m[1]} 张作品`,`${m[1]} Fotografien`);
      else if((m=s.match(/^(\d+) \/ (\d+) collections$/i)))out=choice(s,`${m[1]} / ${m[2]} 个专题`,`${m[1]} / ${m[2]} Serien`);
      else if((m=s.match(/^Saved \((\d+)\)$/i)))out=choice(s,`收藏 (${m[1]})`,`Merkliste (${m[1]})`);
      else if((m=s.match(/^(\d+) saved artworks?$/i)))out=choice(s,`已收藏 ${m[1]} 张作品`,`${m[1]} gemerkte${m[1]==='1'?'s':''} Werk${m[1]==='1'?'':'e'}`);
      else if((m=s.match(/^(Previous|Next): (.+)$/i)))out=choice(s,(m[1]==='Previous'?'上一张：':'下一张：')+translate(m[2]),(m[1]==='Previous'?'Zurück: ':'Weiter: ')+translate(m[2]));
      else if((m=s.match(/^Image: (.+) cm · Framed: approx\. (.+) cm$/)))out=choice(s,`画面：${m[1]} cm · 装裱后：约 ${m[2]} cm`,`Bild: ${m[1]} cm · Gerahmt: ca. ${m[2]} cm`);
      else if((m=s.match(/^Print only €(\d+) · Framed €(\d+) — final price confirmed in writing before payment\.$/)))out=choice(s,`仅印刷品 €${m[1]} · 带框 €${m[2]}——最终价格在付款前书面确认。`,`Nur Druck €${m[1]} · Gerahmt €${m[2]} — der endgültige Preis wird vor der Zahlung schriftlich bestätigt.`);
      else if((m=s.match(/^(.+) · Photography by Chenshun Weng$/i)))out=choice(s,`${translate(m[1])} · 摄影：Chenshun Weng`,`${translate(m[1])} · Foto: Chenshun Weng`);
      else if((m=s.match(/^Photo by Chenshun Weng$/i)))out=choice(s,'摄影：Chenshun Weng','Foto: Chenshun Weng');
      else if(s.includes(' · ')||s.includes(' — ')||s.includes(' | ')){
        out=s.split(/( · | — | \| )/).map((part,i)=>i%2?part:translate(part)).join('');
      }
    }
    if(!out||out===s)return raw;
    return raw.replace(/\S[\s\S]*\S|\S/,out);
  }
  window.CW_TRANSLATE=translate;
  const ignore='script,style,noscript,textarea,[contenteditable],.site-preferences,[data-no-localize]';
  function localizeText(node){
    if(node.parentElement?.closest(ignore))return;
    const original=node.nodeValue;
    if(!original)return;
    const translated=translate(original);
    if(translated!==original)node.nodeValue=translated;
  }
  function localizeAttributes(el){
    // Textarea content stays untranslated, but its placeholder is UI copy and must localize.
    if(el.tagName==='TEXTAREA'){
      const before=el.getAttribute('placeholder'), after=translate(before);
      if(before!==after)el.setAttribute('placeholder',after);
      return;
    }
    if(el.closest(ignore))return;
    for(const attr of ['alt','aria-label','title','placeholder']){
      if(!el.hasAttribute(attr))continue;
      const before=el.getAttribute(attr), after=translate(before);
      if(before!==after)el.setAttribute(attr,after);
    }
    if(el.matches('a[href]')){
      const href=el.getAttribute('href');
      if(href&&!href.startsWith('#')){
        try{
          const url=new URL(href,document.baseURI);
          if(url.origin===location.origin&&!url.searchParams.has('lang')){
            url.searchParams.set('lang',lang);
            el.setAttribute('href',url.pathname+url.search+url.hash);
          }
        }catch{}
      }
    }
  }
  function localize(node){
    if(lang==='en')return;
    if(node.nodeType===Node.TEXT_NODE){localizeText(node);return;}
    if(node.nodeType!==Node.ELEMENT_NODE||node.closest(ignore))return;
    localizeAttributes(node);
    const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    while(walker.nextNode())localizeText(walker.currentNode);
    node.querySelectorAll('[alt],[aria-label],[title],[placeholder],a[href]').forEach(localizeAttributes);
  }
  // The locale is selected on this exact page, with query and hash preserved.
  const header=document.querySelector('body > header');
  if(header){
    const controls=document.createElement('div');controls.className='site-preferences';
    const language=document.createElement('select');
    language.setAttribute('aria-label',choice('Language','语言','Sprache'));
    for(const [value,name] of [['en','EN'],['de','DE'],['zh','中文']]){
      const option=new Option(name,value);option.lang=value==='zh'?'zh-Hans':value;language.add(option);
    }
    language.value=lang;
    // Cache card geometry so language switching never reads layout per card.
    // Geometry is measured once, then refreshed only when size can change.
    let cardGeometry=null,headerHeight=0;
    const measureGeometry=()=>{
      if(!headerHeight)headerHeight=rectOf(header).height;
      cardGeometry=[...document.querySelectorAll('.photo-card,.editorial-card')].map(card=>{
        const rect=rectOf(card);
        return {id:card.dataset.photoId||card.id||null,top:rect.top+scrollY,bottom:rect.bottom+scrollY};
      });
    };
    let measureQueued=false;
    const queueMeasure=()=>{
      if(measureQueued)return;measureQueued=true;
      requestAnimationFrame(()=>{measureQueued=false;measureGeometry();});
    };
    addEventListener('resize',queueMeasure,{passive:true});
    addEventListener('load',queueMeasure);
    if('ResizeObserver' in window)new ResizeObserver(queueMeasure).observe(document.body);
    queueMeasure();
    language.addEventListener('change',()=>{
      const url=new URL(location.href);
      if(/^\/((de|zh)\/?|index\.html)?$/.test(url.pathname))url.pathname=language.value==='en'?'/':'/'+language.value+'/';
      url.searchParams.set('lang',language.value);
      // Restore the closest visible card, even when translated captions change height.
      if(!cardGeometry)measureGeometry();
      const card=cardGeometry.find(c=>c.bottom-scrollY>headerHeight);
      try{sessionStorage.setItem('cw-language-position',JSON.stringify({
        path:url.pathname,y:scrollY, id:card?.id||null,
        offset:card?card.top-scrollY:0
      }));}catch{}
      try{window.CW_SAVE_INQUIRY_DRAFT?.();}catch{}
      location.assign(url.href);
    });
    controls.append(language);header.append(controls);
    const updateHeight=()=>{headerHeight=rectOf(header).height;document.documentElement.style.setProperty('--site-header-height',Math.round(headerHeight)+'px');};
    updateHeight();
    if('ResizeObserver' in window)new ResizeObserver(updateHeight).observe(header);
    // Old footer language links are replaced by the top control.
    document.querySelectorAll('footer a[lang],.footer a[lang]').forEach(a=>{
      const prev=a.previousSibling;
      if(prev?.nodeType===Node.TEXT_NODE&&/^\s*·\s*$/.test(prev.nodeValue))prev.remove();
      a.remove();
    });
  }
  // Keep stable inquiry and preview select values, even if the visible caption changes.
  document.querySelectorAll('option:not([value])').forEach(o=>o.value=o.value);
  const title=document.querySelector('title');if(title)localize(title);
  localize(document.body);
  try{
    const saved=JSON.parse(sessionStorage.getItem('cw-language-position')||'null');
    sessionStorage.removeItem('cw-language-position');
    if(saved?.path===location.pathname && saved.y>0){
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        const card=[...document.querySelectorAll('.photo-card,.editorial-card')].find(c=>(c.dataset.photoId||c.id)===saved.id);
        const y=card?scrollY+rectOf(card).top-saved.offset:saved.y;
        window.scrollTo({top:Math.max(0,y),behavior:'instant'});
      }));
    }
  }catch{}
  if(lang!=='en'){
    const observer=new MutationObserver(records=>{
      for(const r of records){
        if(r.type==='characterData')localizeText(r.target);
        else if(r.type==='attributes')localizeAttributes(r.target);
        else for(const n of r.addedNodes)localize(n);
      }
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['alt','aria-label','title','placeholder']});
    if(title)new MutationObserver(()=>localize(title)).observe(title,{subtree:true,childList:true,characterData:true});
  }

  // Instagram footer link on every page with a footer: separate social row
  // in the footer's own colour, no pill or underline; icon + label + 44px
  // touch target keep it recognisable without breaking the footer calm.
  if(!document.getElementById('footer-ig-style')){
    const style=document.createElement('style');style.id='footer-ig-style';
    style.textContent='.footer-ig-wrap{display:block;flex-basis:100%;margin-top:14px}'
      +'@media(max-width:850px){.footer::before{flex-basis:auto;flex-shrink:0;min-height:27px}}' // Legacy pages embed CSS; next generated build uses the same shared rule.
      +'.footer .footer-ig,footer .footer-ig{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 9px;min-height:44px;padding:10px 2px;box-sizing:border-box;max-width:100%;color:inherit;font-size:15px;font-weight:400;line-height:1.25;letter-spacing:.01em;text-decoration:none;text-transform:none}'
      +'.footer .footer-ig svg,footer .footer-ig svg{width:18px;height:18px;flex:none}'
      +'.footer .footer-ig .footer-ig-handle,footer .footer-ig .footer-ig-handle{text-decoration:none;white-space:nowrap}'
      +'.footer .footer-ig:hover,footer .footer-ig:hover{opacity:.75;text-decoration:none}'
      +'.footer .footer-ig:focus-visible,footer .footer-ig:focus-visible{outline:2px solid currentColor;outline-offset:3px}';
    document.head.append(style);
  }
  document.querySelectorAll('footer,.footer').forEach(f=>{
    if(f.querySelector('.footer-ig'))return;
    const a=document.createElement('a');
    a.className='footer-ig';a.href='https://www.instagram.com/chenshun.weng/';
    a.target='_blank';a.rel='noopener noreferrer';
    a.setAttribute('aria-label',choice('Follow on Instagram: @chenshun.weng','在 Instagram 关注 @chenshun.weng','Auf Instagram folgen: @chenshun.weng'));
    a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none"/></svg>'
      +'<span style="white-space:nowrap">'+choice('Follow on Instagram','Instagram 关注','Instagram folgen')+'</span>'
      +'<span class="footer-ig-handle">@chenshun.weng</span>';
    const wrap=document.createElement('span');wrap.className='footer-ig-wrap';wrap.setAttribute('data-no-localize','');
    wrap.append(a);f.append(wrap);
  });
})();

/* CW Cut icons (2026-12-28): pages without head icon links (artwork pages)
   get the CW PNG favicon, manifest and a PNG apple touch icon. */
(()=>{const h=document.head;if(!h||h.querySelector('link[rel="icon"]'))return;
const add=(rel,href,extra={})=>{const l=document.createElement('link');l.rel=rel;l.href=href;Object.assign(l,extra);h.appendChild(l);};
add('icon','/brand/cw-64.png',{type:'image/png'});
add('apple-touch-icon','/apple-touch-icon.png');
add('manifest','/brand/site.webmanifest');})();
