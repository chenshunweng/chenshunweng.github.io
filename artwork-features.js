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
  const curatedAliases={"/photo/berlin-berlin-32-a-dome-in-the-city.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-d16bd8981ca1-copper-and-cloud.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-854e1b85ae70-beneath-the-copper-dome.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-8f1c39297049-berlin-cathedral.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-a3f0771be48d-across-museum-island.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-ad98be45e858-above-the-red-tiles.html":"/photo/berlin-0e93efa64eec-a-crown-of-copper.html","/photo/coast-539dbbf7bfc6-lighthouse-and-meadow.html":"/photo/coast-96795d584ea4-a-distant-lighthouse.html","/photo/wild-dscf0524-in-the-canopy.html":"/photo/wild-dscf0446-a-curious-gaze.html","/photo/wild-d7e6836c73c8-a-perch-above-the-city.html":"/photo/wild-71064c9866a5-a-feathered-companion.html","/photo/wild-e3d4724eca9c-a-peacock-in-profile.html":"/photo/wild-237389bf11ad-the-peacock-s-gaze.html","/photo/nature-30cb9662e382-a-cluster-of-pink.html":"/photo/nature-612a2335fc3c-blossoms-in-soft-focus.html","/photo/nature-7830bfcee776-petals-and-shadows.html":"/photo/nature-612a2335fc3c-blossoms-in-soft-focus.html","/photo/nature-4a73f6335ba2-between-moss-and-stone.html":"/photo/china-dscf0780-water-and-stone.html","/photo/autumn-dscf4243-among-the-autumn-trees.html":"/photo/autumn-dscf4185-the-forest-tram.html","/photo/autumn-dscf4161-a-distant-arrival.html":"/photo/autumn-dscf4185-the-forest-tram.html","/photo/autumn-dscf4238-the-long-way-home.html":"/photo/autumn-dscf4248-rails-into-the-mist.html"};
  const canonicalArtwork=path=>Object.hasOwn(curatedAliases,path)?curatedAliases[path]:path;
  function read(){try{const data=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(data))memory=new Set(data.filter(validPath).map(canonicalArtwork));}catch{}return memory;}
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

  function layoutArtworkActions(root,lang,hero){
    if(!root||root.dataset.quietLayout)return;
    const buy=root.querySelector('.order-trigger')||[...root.querySelectorAll('a')].find(a=>a.href.includes('buy='));
    const dl=root.querySelector('.download-trigger');
    const bundle=root.querySelector('.bundle-link');
    if(!buy||!dl)return;
    root.dataset.quietLayout='1';
    const price=document.createElement('p');
    price.className='artwork-price';price.dataset.noLocalize='';
    price.textContent=lang==='de'?'Druck ab 39 \u20ac \u00b7 JPEG '+(hero?'12,90':'6,90')+' \u20ac':lang==='zh'?'\u5370\u5237\u54c1 \u20ac39 \u8d77 \u00b7 JPEG \u20ac'+(hero?'12.90':'6.90'):'Print from \u20ac39 \u00b7 JPEG \u20ac'+(hero?'12.90':'6.90');
    buy.classList.add('artwork-buy-primary');
    dl.classList.add('artwork-download-secondary');
    const quiet=document.createElement('div');
    quiet.className='artwork-quiet-links';
    const rest=[...root.querySelectorAll('a,button')].filter(el=>el!==buy&&el!==dl&&el!==bundle);
    // Quiet order: save, frame preview, request print, license.
    const rank=el=>el.hasAttribute('data-save-artwork')?0:el.href?.includes('/preview.html')?1:el.href?.includes('type=print')?2:el.href?.includes('type=license')?3:4;
    rest.sort((a,b)=>rank(a)-rank(b)).forEach(el=>{el.classList.remove('button');el.classList.add('feature-button','artwork-quiet-link');quiet.append(el);});
    root.querySelector('.card-buy-row')?.remove();
    root.replaceChildren(price,buy,dl,...(bundle?[bundle]:[]),quiet);
  }
  const inquiryOnlyPath='/photo/coast-lindos-pano-the-bay-below-the-white-village.html';
  const pageSlug=validPath(location.pathname)?location.pathname.split('/').pop().replace(/\.html$/,''):null;
  const slug=buySlugs[location.pathname]||pageSlug;
  const actionsEl=slug&&location.pathname!==inquiryOnlyPath&&document.querySelector('.artwork-actions');
  const staticDl=actionsEl&&actionsEl.querySelector('.download-trigger');
  const staticBuy=actionsEl&&actionsEl.querySelector('.order-trigger');
  if(actionsEl&&staticDl&&staticBuy){
    const lang=window.CW_MODE?.lang||'en';
    const hero=slug==='the-long-avenue';
    staticDl.textContent=(lang==='de'?'JPEG herunterladen':lang==='zh'?'下载 JPEG':'Download JPEG')+' · '+(hero?(lang==='de'?'12,90 €':'€12.90'):(lang==='de'?'6,90 €':'€6.90'));
    staticDl.href=(hero?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+lang+'&client_reference_id='+slug;
    staticBuy.textContent=(lang==='de'?'Druck kaufen':lang==='zh'?'购买作品':'Buy print')+' · '+(lang==='de'?'ab 39 €':lang==='zh'?'€39 起':'from €39');
    staticBuy.href='/prints.html?lang='+lang+'&buy='+slug+(hero?'&tier=30x45':'')+safeUtm();
    const bundle=actionsEl.querySelector('.bundle-link');
    if(bundle){bundle.href='https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale='+lang;bundle.textContent=(lang==='de'?'3 für 14,90 €':lang==='zh'?'3 张 €14.90':'3 for €14.90')+(hero?(lang==='de'?' (ohne The Long Avenue)':lang==='zh'?'（不含主推）':' (excl. The Long Avenue)'):'');}
    layoutArtworkActions(actionsEl,lang,hero);
  }else if(actionsEl){
    const quote=actionsEl.querySelector('a[href*="/contact.html"][href*="type=print"]');
    const lang=window.CW_MODE?.lang||'en';
    const buy=staticBuy&&staticBuy!==quote?staticBuy:document.createElement('a');
    buy.classList.add('button');
    buy.dataset.noLocalize='';
    buy.textContent=lang==='de'?'Druck kaufen':lang==='zh'?'购买作品':'Buy print';
    buy.href='/prints.html?lang='+lang+'&buy='+slug+(slug==='the-long-avenue'?'&tier=30x45':'')+safeUtm();
    const dl=staticDl||document.createElement('a');
    dl.classList.add('button'); dl.dataset.noLocalize='';
    const hero=slug==='the-long-avenue';
    dl.textContent=(lang==='de'?'JPEG herunterladen':lang==='zh'?'下载 JPEG':'Download JPEG')+' · '+(hero?(lang==='de'?'12,90 €':'€12.90'):(lang==='de'?'6,90 €':'€6.90'));
    dl.href=(hero?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+lang+'&client_reference_id='+slug;
    const previewLink=actionsEl.querySelector('a[href*="/preview.html"]');
    if(previewLink&&safeUtm())previewLink.href=previewURL(location.pathname);
    const bundle=actionsEl.querySelector('.bundle-link')||document.createElement('a');
    bundle.classList.add('bundle-link'); bundle.dataset.noLocalize='';
    bundle.href='https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale='+lang;
    bundle.textContent=(lang==='de'?'3 für 14,90 €':lang==='zh'?'3 张 €14.90':'3 for €14.90')+(hero?(lang==='de'?' (ohne The Long Avenue)':lang==='zh'?'（不含主推）':' (excl. The Long Avenue)'):'');
    if(quote){
      quote.className='feature-button';
      quote.before(dl,buy,bundle);
      actionsEl.append(quote);
    }else actionsEl.prepend(dl,buy,bundle);
    buy.classList.add('order-trigger');dl.classList.add('download-trigger');
    layoutArtworkActions(actionsEl,lang,slug==='the-long-avenue');
  }
  const relLang=window.CW_MODE?.lang||'en';
  const savedGrid=document.querySelector('#savedGrid'), preview=document.querySelector('#printPreview');
  if(!savedGrid&&!preview)return;
  const status=document.querySelector('#featureStatus');
  function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node;}
  function link(text,href,cls='feature-button'){const a=el('a',cls,text);a.href=href;return a;}
  function image(p){const img=el('img');img.src=p.thumb;img.alt=p.title;img.width=p.width;img.height=p.height;img.loading='lazy';return img;}
  fetch('/artwork-catalog.json?v=20261216-curated').then(r=>{if(!r.ok)throw Error();return r.json();}).then(list=>{
    const byPath=new Map(list.map(p=>[p.path,p]));
    if(savedGrid){
      function render(){
        savedGrid.replaceChildren();const saved=[...read()].map(p=>byPath.get(p)).filter(Boolean);
        status.textContent=saved.length?saved.length+' saved artwork'+(saved.length===1?'':'s'):'Your collection is empty.';
        document.querySelector('#savedEmpty').hidden=Boolean(saved.length);
        for(const p of saved){const card=el('article','saved-card');const a=link('',p.path,'');a.append(image(p),el('h3','',p.title));card.append(a,el('p','',p.location||p.collection));const actions=el('div','feature-actions');actions.append(link('Frame preview',previewURL(p.path)),saveButton(p.path));card.append(actions);
savedGrid.append(card);}
      }
      render();document.addEventListener('artwork-saved-change',render);
    }
    if(preview){
      const requested=new URLSearchParams(location.search).get('art');
      const p=byPath.get(canonicalArtwork(requested))||list.find(x=>requested&&x.path.endsWith('-'+requested.replace(/^\/photo\//,'').replace(/\.html$/,'')+'.html'))||list.find(x=>x.title==='Islands and blue water')||list[0];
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
      const tiers={'30x40':{w:30,h:40,print:39},'30x45':{w:30,h:45,framed:79},'40x50':{w:40,h:50,print:49,framed:99},'50x70':{w:50,h:70,print:59,framed:119}};
      const buy = document.createElement('a');
      buy.className='button';
      buy.dataset.noLocalize='';
      const dl = document.createElement('a');
      dl.className='button';
      dl.dataset.noLocalize='';
      quote.before(dl,buy);
      const routeParams=new URLSearchParams(location.search),initialTier=routeParams.get('tier'),previewLang=window.CW_MODE?.lang||'en';
      const plainLabel=previewLang==='de'?'Nur Druck':previewLang==='zh'?'无框':'Print only';
      document.querySelector('label[for=previewFrame]').textContent=previewLang==='de'?'Ausführung':previewLang==='zh'?'装框方式':'Print finish';
      const noneOption=frame.querySelector('option[value=none]');if(noneOption)noneOption.textContent=plainLabel;
      if(routeParams.get('finish')==='plain'||initialTier==='30x40')frame.value='none';
      function syncSizes(preferred=size.value){
        const allowed=Object.entries(tiers).filter(([,v])=>frame.value==='none'?v.print!=null:v.framed!=null);
        const previous=preferred==='30x45'&&frame.value==='none'?'30x40':preferred==='30x40'&&frame.value!=='none'?'30x45':preferred;
        size.replaceChildren(...allowed.map(([key,v])=>new Option(v.w+' × '+v.h+' cm',key)));
        size.value=allowed.some(([key])=>key===previous)?previous:'40x50';
        mat.disabled=frame.value==='none';if(mat.disabled)mat.checked=false;
      }
      syncSizes(Object.hasOwn(tiers,initialTier)?initialTier:'40x50');
      function render(){
        const work=byPath.get(photoSelect.value)||p, tier=tiers[size.value]||tiers['40x50'], ratio=work.width/work.height,framed=frame.value!=='none';
        const inquiryOnly=work.path===inquiryOnlyPath;
        const boxW=ratio>=1?tier.h:tier.w, boxH=ratio>=1?tier.w:tier.h;
        const w=Math.min(boxW,boxH*ratio), h=w/ratio;
        title.textContent=work.title;if(picture.getAttribute('src')!==work.src)picture.src=work.src;picture.alt=work.title;picture.width=work.width;picture.height=work.height;
        const s=scenes[scene], outerW=w+(framed?4+(mat.checked?7:0):0),outerH=h+(framed?4+(mat.checked?7:0):0);
        frameBox.style.width=outerW*s.scale+'%';
        frameBox.style.left=s.x+'%';frameBox.style.top=s.y+'%';
        frameBox.style.setProperty('--frame-border',(framed?2*s.scale:0)+'cqw');
        frameBox.style.setProperty('--frame-mat',(3.5*s.scale)+'cqw');
        frameBox.style.setProperty('--frame-color',framed?colors[frame.value]:'transparent');frameBox.dataset.mat=String(framed&&mat.checked);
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
        const imageLabel=previewLang==='de'?'Bild':previewLang==='zh'?'画面':'Image',frameLabel=previewLang==='de'?'Gerahmt, ca.':previewLang==='zh'?'装框约':'Framed: approx.';
        dimensions.textContent=imageLabel+': '+Math.round(w)+' × '+Math.round(h)+' cm · '+(framed?frameLabel+' '+Math.round(outerW)+' × '+Math.round(outerH)+' cm':plainLabel);
        artwork.href=work.path;save.dataset.saveArtwork=work.path;sync();
        const priceEl=document.querySelector('#previewPrice');
        const slug=buySlugs[work.path]||work.path.split('/').pop().replace(/\.html$/,''), lang=window.CW_MODE?.lang||'en';
        const label=framed?(lang==='de'?'Gerahmt':lang==='zh'?'带框':'Framed'):plainLabel;
        if(priceEl)priceEl.textContent=inquiryOnly?(lang==='de'?'Panorama auf Anfrage':lang==='zh'?'全景版询价':'Panorama by inquiry'):slug?label+' · €'+(framed?tier.framed:tier.print):'';
        const direct=Boolean(slug&&!inquiryOnly);
        buy.hidden=!direct;
        buy.style.display=direct?'inline-flex':'none';
        dl.hidden=!direct;
        dl.style.display=direct?'inline-flex':'none';
        dl.textContent=(lang==='de'?'JPEG herunterladen':lang==='zh'?'下载 JPEG':'Download JPEG')+' · '+(slug==='the-long-avenue'?(lang==='de'?'12,90 €':'€12.90'):(lang==='de'?'6,90 €':'€6.90'));
        if(direct)dl.href=(slug==='the-long-avenue'?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+lang+'&client_reference_id='+slug;
        else dl.removeAttribute('href');
        buy.textContent=lang==='de'?'Druck kaufen':lang==='zh'?'购买作品':'Buy print';
        if(direct)buy.href='/prints.html?lang='+lang+'&buy='+slug+'&tier='+size.value+'&finish='+(framed?'framed':'plain')+safeUtm();
        else buy.removeAttribute('href');
        quote.href='/contact.html?type=print&photo='+encodeURIComponent(work.title)+'&lang='+lang+safeUtm()+(inquiryOnly?'':'&tier='+encodeURIComponent(size.value)+'&framed='+(framed?'1&frame='+encodeURIComponent(frame.value)+(mat.checked?'&mat=1':''):'0'));
        status.textContent='Illustrative interior concept; furniture, frame dimensions and lighting are approximate. Original photograph colors are unchanged.';
      }
      [photoSelect,size,mat,light].forEach(control=>control.addEventListener('change',render));
      frame.addEventListener('change',()=>{syncSizes();render()});
      sceneChoices.forEach(button=>button.addEventListener('click',()=>{scene=button.dataset.sceneChoice;render();}));
      render();
    }
  }).catch(()=>{if(status)status.textContent='Unable to load artworks. Please refresh the page.';});
})();
