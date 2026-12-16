(() => {
  const key='cw-saved-artworks-v1', validPath=p=>typeof p==='string'&&/^\/photo\/[a-z0-9_-]+\.html$/.test(p);
  const allowedSources=new Set(['instagram','ig','pinterest','xiaohongshu','rednote','wechat','weixin','facebook','linkedin','reddit','nebenan','sparkuche','kleinanzeigen','google','bing','500px']);
  function safeUtm(){
    const s=new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
    return s&&allowedSources.has(s)?'&utm_source='+encodeURIComponent(s):'';
  }
  const buySlugs={
    "/photo/coast-coast-28-islands-and-blue-water.html":"islands-and-blue-water",
    "/photo/autumn-dscf4214-a-passage-of-light.html":"a-passage-of-light",
    "/photo/night-night-32-the-venetian-blue-hour.html":"the-venetian-blue-hour",
    "/photo/berlin-berlin-20-the-long-avenue.html":"the-long-avenue",
    "/photo/coast-coast-10-turquoise-among-the-pines.html":"turquoise-among-the-pines",
    "/photo/wild-e3d4724eca9c-a-peacock-in-profile.html":"a-peacock-in-profile",
    "/photo/nature-ee4681ac642c-a-thousand-glimmers.html":"a-thousand-glimmers",
    "/photo/autumn-dscf4248-rails-into-the-mist.html":"rails-into-the-mist",
    "/photo/europe-35fc8cb5b503-the-danube-at-blue-hour.html":"the-danube-at-blue-hour",
    "/photo/gulf-dscf9715-sculpted-by-the-desert.html":"sculpted-by-the-desert",
    "/photo/berlin-berlin-22-a-pink-horizon.html":"a-pink-horizon",
    "/photo/china-dscf0904-a-village-aglow.html":"a-village-aglow"
  };
  let memory=new Set();
  function read(){try{const data=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(data))memory=new Set(data.filter(validPath));}catch{}return memory;}
  function write(){try{localStorage.setItem(key,JSON.stringify([...memory]));}catch{}}
  const previewURL=path=>'/preview.html?lang='+(window.CW_MODE?.lang||'en')+'&art='+encodeURIComponent(path)+safeUtm();
  function toggle(path){if(!validPath(path))return;read();if(memory.has(path))memory.delete(path);else memory.add(path);write();sync();document.dispatchEvent(new Event('artwork-saved-change'));}
  function sync(){
    const saved=read();
    document.querySelectorAll('[data-save-artwork]').forEach(button=>{
      const active=saved.has(button.dataset.saveArtwork);
      button.setAttribute('aria-pressed',String(active));
      button.textContent=active?'♥ Saved':'♡ Save artwork';
    });
    document.querySelectorAll('[data-saved-count]').forEach(link=>{link.textContent=saved.size?'Saved ('+saved.size+')':'Saved';});
  }
  function saveButton(path){const b=document.createElement('button');b.type='button';b.className='feature-button';b.dataset.saveArtwork=path;b.setAttribute('aria-pressed',String(read().has(path)));b.textContent=read().has(path)?'♥ Saved':'♡ Save artwork';return b;}
  window.portfolioFeatures={saveButton,previewURL};
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-save-artwork]');if(b){e.preventDefault();e.stopPropagation();toggle(b.dataset.saveArtwork);}});
  addEventListener('storage',e=>{if(e.key===key){sync();document.dispatchEvent(new Event('artwork-saved-change'));}});
  sync();
  const pageSlug=validPath(location.pathname)?location.pathname.split('/').pop().replace(/\.html$/,''):null;
  const slug=buySlugs[location.pathname]||pageSlug;
  const actionsEl=slug&&document.querySelector('.artwork-actions');
  const staticDl=actionsEl&&actionsEl.querySelector('.download-trigger');
  const staticBuy=actionsEl&&actionsEl.querySelector('.order-trigger');
  if(actionsEl&&staticDl&&staticBuy){
    const lang=window.CW_MODE?.lang||'en';
    const hero=slug==='the-long-avenue';
    staticDl.textContent=(lang==='de'?'JPEG herunterladen':lang==='zh'?'下载 JPEG':'Download JPEG')+' · '+(hero?'€12.90':'€6.90');
    staticDl.href=(hero?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+lang+'&client_reference_id='+slug;
    staticBuy.textContent=(lang==='de'?'Druck kaufen':lang==='zh'?'购买作品':'Buy print')+' · '+(lang==='de'?'ab 39 €':lang==='zh'?'€39 起':'from €39');
    staticBuy.href='/prints.html?lang='+lang+'&buy='+slug+(hero?'&tier=30x45':'')+safeUtm();
    const bundle=actionsEl.querySelector('.bundle-link');
    if(bundle){bundle.href='https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale='+lang;bundle.textContent=(lang==='de'?'3 für 14,90 €':lang==='zh'?'3 张 €14.90':'3 for €14.90')+(hero?(lang==='de'?' (ohne The Long Avenue)':lang==='zh'?'（不含主推）':' (excl. The Long Avenue)'):'');}
  }else if(actionsEl){
    const quote=actionsEl.querySelector('a[href*="/contact.html"][href*="type=print"]');
    const lang=window.CW_MODE?.lang||'en';
    const buy=document.createElement('a');
    buy.className='button';
    buy.dataset.noLocalize='';
    buy.textContent=lang==='de'?'Druck kaufen':lang==='zh'?'购买作品':'Buy print';
    buy.href='/prints.html?lang='+lang+'&buy='+slug+(slug==='the-long-avenue'?'&tier=30x45':'')+safeUtm();
    const dl=document.createElement('a');
    dl.className='button'; dl.dataset.noLocalize='';
    const hero=slug==='the-long-avenue';
    dl.textContent=(lang==='de'?'JPEG herunterladen':lang==='zh'?'下载 JPEG':'Download JPEG')+' · '+(hero?'€12.90':'€6.90');
    dl.href=(hero?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+lang+'&client_reference_id='+slug;
    const previewLink=actionsEl.querySelector('a[href*="/preview.html"]');
    if(previewLink&&safeUtm())previewLink.href=previewURL(location.pathname);
    const bundle=document.createElement('a');
    bundle.className='bundle-link'; bundle.dataset.noLocalize='';
    bundle.href='https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale='+lang;
    bundle.textContent=(lang==='de'?'3 für 14,90 €':lang==='zh'?'3 张 €14.90':'3 for €14.90')+(hero?(lang==='de'?' (ohne The Long Avenue)':lang==='zh'?'（不含主推）':' (excl. The Long Avenue)'):'');
    if(quote){
      quote.className='feature-button';
      quote.before(dl,buy,bundle);
      actionsEl.append(quote);
    }else actionsEl.prepend(dl,buy,bundle);
  }
  const relLang=window.CW_MODE?.lang||'en';
  document.querySelectorAll('.related-grid > a[href^="/photo/"]').forEach(a=>{
    const rSlug=a.getAttribute('href').split('/').pop().replace(/\.html$/,'');
    const hero=rSlug.endsWith('the-long-avenue');
    const row=document.createElement('div');row.className='card-buy-row';row.dataset.noLocalize='';
    const dl=document.createElement('a');dl.className='buy-btn download-btn';
    dl.href=(hero?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+relLang+'&client_reference_id='+encodeURIComponent(rSlug);
    dl.textContent=(relLang==='de'?'JPEG herunterladen':relLang==='zh'?'下载 JPEG':'Download JPEG')+' · '+(hero?'€12.90':'€6.90');
    const buy=document.createElement('a');buy.className='buy-btn print-btn';
    buy.href='/prints.html?lang='+relLang+'&buy='+encodeURIComponent(rSlug)+(hero?'&tier=30x45':'');
    buy.textContent=(relLang==='de'?'Druck kaufen':relLang==='zh'?'购买作品':'Buy print')+' · '+(relLang==='de'?'ab 39 €':relLang==='zh'?'€39 起':'from €39');
    const bundle=document.createElement('a');bundle.className='bundle-link';bundle.href='https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale='+relLang;bundle.textContent=(relLang==='de'?'3 für 14,90 €':relLang==='zh'?'3 张 €14.90':'3 for €14.90')+(hero?(relLang==='de'?' (ohne The Long Avenue)':relLang==='zh'?'（不含主推）':' (excl. The Long Avenue)'):'');row.append(dl,buy,bundle);a.after(row);
  });
  const savedGrid=document.querySelector('#savedGrid'), preview=document.querySelector('#printPreview');
  if(!savedGrid&&!preview)return;
  const status=document.querySelector('#featureStatus');
  function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node;}
  function link(text,href,cls='feature-button'){const a=el('a',cls,text);a.href=href;return a;}
  function image(p){const img=el('img');img.src=p.thumb;img.alt=p.title;img.width=p.width;img.height=p.height;img.loading='lazy';return img;}
  fetch('/artwork-catalog.json?v=2').then(r=>{if(!r.ok)throw Error();return r.json();}).then(list=>{
    const byPath=new Map(list.map(p=>[p.path,p]));
    if(savedGrid){
      function render(){
        savedGrid.replaceChildren();const saved=[...read()].map(p=>byPath.get(p)).filter(Boolean);
        status.textContent=saved.length?saved.length+' saved artwork'+(saved.length===1?'':'s'):'Your collection is empty.';
        document.querySelector('#savedEmpty').hidden=Boolean(saved.length);
        for(const p of saved){const card=el('article','saved-card');const a=link('',p.path,'');a.append(image(p),el('h3','',p.title));card.append(a,el('p','',p.location||p.collection));const actions=el('div','feature-actions');actions.append(link('Frame preview',previewURL(p.path)),saveButton(p.path));card.append(actions);
        const sSlug=p.path.split('/').pop().replace(/\.html$/,'');const sHero=sSlug.endsWith('the-long-avenue');
        const sRow=el('div','card-buy-row');sRow.dataset.noLocalize='';
        sRow.append(link((relLang==='de'?'JPEG herunterladen':relLang==='zh'?'下载 JPEG':'Download JPEG')+' · '+(sHero?'€12.90':'€6.90'),(sHero?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+relLang+'&client_reference_id='+encodeURIComponent(sSlug),'buy-btn download-btn'),link((relLang==='de'?'Druck kaufen':relLang==='zh'?'购买作品':'Buy print')+' · '+(relLang==='de'?'ab 39 €':relLang==='zh'?'€39 起':'from €39'),'/prints.html?lang='+relLang+'&buy='+encodeURIComponent(sSlug)+(sHero?'&tier=30x45':''),'buy-btn print-btn'));
        const sBundle=link((relLang==='de'?'3 für 14,90 €':relLang==='zh'?'3 张 €14.90':'3 for €14.90')+(sHero?(relLang==='de'?' (ohne The Long Avenue)':relLang==='zh'?'（不含主推）':' (excl. The Long Avenue)'):''),'https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale='+relLang,'bundle-link');sRow.append(sBundle);card.append(sRow);savedGrid.append(card);}
      }
      render();document.addEventListener('artwork-saved-change',render);
    }
    if(preview){
      const requested=new URLSearchParams(location.search).get('art');
      const p=byPath.get(requested)||list.find(x=>x.title==='Islands and blue water')||list[0];
      const photoSelect=document.querySelector('#previewArtwork');for(const work of list){const o=el('option','',work.title+' — '+work.collection);o.value=work.path;photoSelect.append(o);}
      photoSelect.value=p.path;
      const size=document.querySelector('#previewSize'), frame=document.querySelector('#previewFrame'), mat=document.querySelector('#previewMat');
      const picture=document.querySelector('#previewImage'), frameBox=document.querySelector('#frameBox'), quote=document.querySelector('#previewQuote'), dimensions=document.querySelector('#previewDimensions'), title=document.querySelector('#previewTitle'), artwork=document.querySelector('#previewArtworkLink'), save=document.querySelector('#previewSave');
      const colors={black:'#282724',white:'#f7f6f2',oak:'#b9956c'};
      // The interior concepts have a fixed assumed furniture width.
      // Scale is percentage of scene width per centimetre.
      const scenes={
        living:{src:'/preview-scenes/living-room.webp',nightSrc:'/preview-scenes/living-room-night.webp',alt:'Illustrative living room with a linen sofa',reference:'Sofa width: approx. 220 cm',scale:.35,x:49,y:32.5,label:'≈ 220 cm'},
        bedroom:{src:'/preview-scenes/bedroom.webp',nightSrc:'/preview-scenes/bedroom-night.webp',alt:'Illustrative bedroom with a natural oak headboard',reference:'Headboard width: approx. 180 cm',scale:.35,x:53,y:35,label:'≈ 180 cm'},
        studio:{src:null,alt:'',reference:'White studio · enlarged artwork view',scale:.52,x:50,y:50,label:''}
      };
      let scene='living';
      const stage=document.querySelector('#frameStage'), sceneImage=document.querySelector('#sceneImage'), light=document.querySelector('#previewLight');
      const sceneChoices=[...document.querySelectorAll('[data-scene-choice]')];
      const tiers={'30x45':{w:30,h:45,framed:79},'40x50':{w:40,h:50,print:49,framed:99},'50x70':{w:50,h:70,print:59,framed:119}};
      const buy = document.createElement('a');
      buy.className='button';
      buy.dataset.noLocalize='';
      quote.before(dl,buy);
      const initialTier=new URLSearchParams(location.search).get('tier');
      if(Object.hasOwn(tiers,initialTier))size.value=initialTier;
      function render(){
        const work=byPath.get(photoSelect.value)||p, tier=tiers[size.value]||tiers['40x50'], ratio=work.width/work.height;
        const boxW=ratio>=1?tier.h:tier.w, boxH=ratio>=1?tier.w:tier.h;
        const w=Math.min(boxW,boxH*ratio), h=w/ratio;
        title.textContent=work.title;if(picture.getAttribute('src')!==work.src)picture.src=work.src;picture.alt=work.title;picture.width=work.width;picture.height=work.height;
        const s=scenes[scene], outerW=w+4+(mat.checked?7:0),outerH=h+4+(mat.checked?7:0);
        frameBox.style.width=outerW*s.scale+'%';
        frameBox.style.left=s.x+'%';frameBox.style.top=s.y+'%';
        frameBox.style.setProperty('--frame-border',(2*s.scale)+'cqw');
        frameBox.style.setProperty('--frame-mat',(3.5*s.scale)+'cqw');
        frameBox.style.setProperty('--frame-color',colors[frame.value]);frameBox.dataset.mat=String(mat.checked);
        frameBox.dataset.finish=frame.value;
        stage.dataset.scene=scene;stage.dataset.light=light.value;
        const sceneSrc=light.value==='warm'&&s.nightSrc?s.nightSrc:s.src;
        if(sceneSrc&&sceneImage.getAttribute('src')!==sceneSrc)sceneImage.src=sceneSrc;
        sceneImage.alt=s.alt+(sceneSrc===s.nightSrc&&s.nightSrc?' illuminated by warm indoor lamps at night':'');sceneImage.hidden=!sceneSrc;
        document.querySelector('#sceneReference').textContent=s.reference;
        document.querySelector('#sceneScaleLabel').textContent=s.label;
        document.querySelector('#sceneScale').hidden=!s.src;
        document.querySelector('#sceneScaleNote').textContent=s.src?'Same furniture scale at every print size.':'No furniture reference; shown at a larger scale.';
        sceneChoices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.sceneChoice===scene)));
        dimensions.textContent='Image: '+Math.round(w)+' × '+Math.round(h)+' cm · Framed: approx. '+Math.round(outerW)+' × '+Math.round(outerH)+' cm';
        artwork.href=work.path;save.dataset.saveArtwork=work.path;sync();
        const priceEl=document.querySelector('#previewPrice');
        const slug=buySlugs[work.path], lang=window.CW_MODE?.lang||'en';
        const label=lang==='de'?'Gerahmt':lang==='zh'?'带框':'Framed';
        if(priceEl)priceEl.textContent=slug?label+' · €'+tier.framed:'';
        buy.hidden=!slug;
        buy.style.display=slug?'inline-flex':'none';
        buy.textContent=lang==='de'?'Druck kaufen':lang==='zh'?'购买作品':'Buy print';
        if(slug)buy.href='/prints.html?lang='+lang+'&buy='+slug+'&tier='+size.value+safeUtm();
        else buy.removeAttribute('href');
        quote.href='/contact.html?type=print&photo='+encodeURIComponent(work.title)+'&tier='+encodeURIComponent(size.value)+'&framed=1&frame='+encodeURIComponent(frame.value)+(mat.checked?'&mat=1':'');
        status.textContent='Illustrative interior concept; furniture, frame dimensions and lighting are approximate. Original photograph colors are unchanged.';
      }
      [photoSelect,size,frame,mat,light].forEach(control=>control.addEventListener('change',render));
      sceneChoices.forEach(button=>button.addEventListener('click',()=>{scene=button.dataset.sceneChoice;render();}));
      render();
    }
  }).catch(()=>{if(status)status.textContent='Unable to load artworks. Please refresh the page.';});
})();
