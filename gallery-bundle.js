/*
 * Gallery bundle: archive data + gallery behaviour.
 * Localisation is single-sourced: dictionaries live in site-locales.js /
 * photo-locales.js and the translate engine in site-experience.js, which
 * every gallery page loads before this file. Do not embed copies here —
 * tools/check-i18n.mjs fails if this file defines CW_LOCALES,
 * CW_PHOTO_LOCALES or CW_TRANSLATE.
 */
/* Mobile portfolio menu (gallery pages). The summary label is localised
 * by site-experience.js via the shared dictionary ("Menu"). */
(() => {
  const header=document.querySelector('body > header');
  if(!header)return;
    const nav=header.querySelector('.navlinks');
    const work=nav?.querySelector('a[href$="#work"]'); // href may already carry ?lang= (engine ran first)
    if(work){
      const links=[...nav.querySelectorAll('a')].filter(link=>link!==work);
      const menu=document.createElement('details');
      menu.className='mobile-portfolio-menu';
      const summary=menu.appendChild(document.createElement('summary'));
      summary.textContent='Menu';
      const panel=menu.appendChild(document.createElement('div'));
      const mobile=matchMedia('(max-width:650px)');
      const syncNavigation=()=>{
        if(mobile.matches){
          nav.append(menu);
          panel.append(...links);
          nav.classList.add('navlinks-compact');
        }else{
          nav.append(...links);
          menu.remove();
          menu.open=false;
          nav.classList.remove('navlinks-compact');
        }
      };
      syncNavigation();
      mobile.addEventListener('change',syncNavigation);
      panel.addEventListener('click',event=>{if(event.target.closest('a'))menu.open=false;});
      document.addEventListener('click',event=>{if(!menu.contains(event.target))menu.open=false;});
      menu.addEventListener('keydown',event=>{
        if(event.key==='Escape'&&menu.open){menu.open=false;summary.focus();}
      });
    }})();

;
window.ARCHIVE_VOLUMES=[{"id":"china","title":"China in Frames","subtitle":"Travel & heritage","note":"Ancient architecture, dramatic landscapes and the luminous textures of a journey through China.","cover":"cover-china.webp","ratio":1.5,"count":42,"coverSrcset":"photos-v2/cover-china-480.webp 480w, photos-v2/cover-china-800.webp 800w, cover-china.webp 1000w","coverThumb":"photos-v2/cover-china-480.webp","coverWidth":1000,"coverHeight":667},{"id":"berlin","title":"Berlin, Slowly","subtitle":"Streets & architecture","note":"The city I call home, seen through quiet streets, familiar buildings and the changing light.","cover":"cover-berlin.webp","ratio":0.6666224814422057,"count":50,"coverSrcset":"photos-v2/cover-berlin-480.webp 480w, cover-berlin.webp 667w","coverThumb":"photos-v2/cover-berlin-480.webp","coverWidth":667,"coverHeight":1000},{"id":"coast","title":"Where Water Meets Land","subtitle":"Coastlines & lakes","note":"From the Mediterranean coast to the turquoise lakes of Croatia, a study of water, stone and stillness.","cover":"cover-coast.webp","ratio":1.5,"count":36,"coverSrcset":"photos-v2/cover-coast-480.webp 480w, photos-v2/cover-coast-800.webp 800w, cover-coast.webp 1000w","coverThumb":"photos-v2/cover-coast-480.webp","coverWidth":1000,"coverHeight":667},{"id":"autumn","title":"Autumn Studies","subtitle":"Woodland & railway","note":"A quiet journey through golden forests and the rhythm of railway lines.","cover":"cover-autumn.webp","ratio":0.6666666666666666,"count":7,"coverSrcset":"photos-v2/cover-autumn-480.webp 480w, cover-autumn.webp 667w","coverThumb":"photos-v2/cover-autumn-480.webp","coverWidth":667,"coverHeight":1000},{"id":"wild","title":"Wild Encounters","subtitle":"Life in the wild","note":"Intimate encounters with animals, their quiet expressions and the spaces they inhabit.","cover":"cover-wild.webp","ratio":0.6666666666666666,"count":46,"coverSrcset":"photos-v2/cover-wild-480.webp 480w, cover-wild.webp 667w","coverThumb":"photos-v2/cover-wild-480.webp","coverWidth":667,"coverHeight":1000},{"id":"night","title":"After the Light","subtitle":"Twilight & city lights","note":"Cities after sunset, when their familiar shapes become silhouettes, reflections and pools of colour.","cover":"cover-night.webp","ratio":1.5,"count":35,"coverSrcset":"photos-v2/cover-night-480.webp 480w, photos-v2/cover-night-800.webp 800w, cover-night.webp 1000w","coverThumb":"photos-v2/cover-night-480.webp","coverWidth":1000,"coverHeight":667},{"id":"gulf","title":"Desert & Light","subtitle":"Architecture & coast","note":"Sculptural forms, ochre surfaces and the soft evening light of the Gulf.","cover":"cover-gulf.webp","ratio":1.5,"count":19,"coverSrcset":"photos-v2/cover-gulf-480.webp 480w, photos-v2/cover-gulf-800.webp 800w, cover-gulf.webp 1000w","coverThumb":"photos-v2/cover-gulf-480.webp","coverWidth":1000,"coverHeight":667},{"id":"europe","title":"European Impressions","subtitle":"Cities, history & form","note":"Stone, light, streets and architectural details encountered across Central Europe.","cover":"cover-europe.webp","ratio":0.6666666666666666,"count":50,"coverSrcset":"photos-v2/cover-europe-480.webp 480w, cover-europe.webp 667w","coverThumb":"photos-v2/cover-europe-480.webp","coverWidth":667,"coverHeight":1000},{"id":"med","title":"Southern Light","subtitle":"Mediterranean cities","note":"Sun-warmed streets, layered stone and the architecture of southern Europe.","cover":"cover-med.webp","ratio":0.6666666666666666,"count":34,"coverSrcset":"photos-v2/cover-med-480.webp 480w, cover-med.webp 667w","coverThumb":"photos-v2/cover-med-480.webp","coverWidth":667,"coverHeight":1000},{"id":"north","title":"Northern Lines","subtitle":"Harbours & cityscapes","note":"Waterways, streets and architectural rhythms in the cities of northern Europe.","cover":"cover-north.webp","ratio":1.5,"count":22,"coverSrcset":"photos-v2/cover-north-480.webp 480w, photos-v2/cover-north-800.webp 800w, cover-north.webp 1000w","coverThumb":"photos-v2/cover-north-480.webp","coverWidth":1000,"coverHeight":667},{"id":"nature","title":"Open Country","subtitle":"Landscapes & details","note":"Forests, open horizons, and the small details of the natural world.","cover":"cover-nature.webp","ratio":1.4558346839546192,"count":30,"coverSrcset":"photos-v2/cover-nature-480.webp 480w, photos-v2/cover-nature-800.webp 800w, cover-nature.webp 1000w","coverThumb":"photos-v2/cover-nature-480.webp","coverWidth":1000,"coverHeight":687},{"id":"rail","title":"In Transit","subtitle":"Railways & movement","note":"Journeys, stations, tracks and the structures that connect places.","cover":"cover-rail.webp","ratio":0.6666666666666666,"count":3,"coverSrcset":"photos-v2/cover-rail-480.webp 480w, cover-rail.webp 667w","coverThumb":"photos-v2/cover-rail-480.webp","coverWidth":667,"coverHeight":1000},{"id":"britain","title":"British Impressions","subtitle":"London & Oxford","note":"A journey through Britain’s historic streets, Gothic interiors, iconic landmarks and quiet architectural details.","cover":"cover-britain.webp","ratio":1.5,"count":17,"coverSrcset":"photos-v2/cover-britain-480.webp 480w, photos-v2/cover-britain-800.webp 800w, cover-britain.webp 1000w","coverThumb":"photos-v2/cover-britain-480.webp","coverWidth":1000,"coverHeight":667},{"id":"brussels","title":"Brussels, in Detail","subtitle":"Architecture & city life","note":"Ornate facades, Gothic spires, city streets and the intricate forms of Belgium’s capital.","cover":"cover-brussels.webp","ratio":0.6666666666666666,"count":14,"coverSrcset":"photos-v2/cover-brussels-480.webp 480w, cover-brussels.webp 667w","coverThumb":"photos-v2/cover-brussels-480.webp","coverWidth":667,"coverHeight":1000}];
window.PHOTO_VOLUMES=window.PHOTO_VOLUMES||{};window.PHOTO_ADDITIONS=window.PHOTO_ADDITIONS||{};
const additions=["nature", "coast", "night", "wild", "europe", "berlin"];
function loadPhotoScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error('Could not load photographs'));document.head.appendChild(s);});}
window.loadVolume=async function(id){if(window.PHOTO_VOLUMES[id]&&(!additions.includes(id)||window.PHOTO_ADDITIONS[id]))return [...window.PHOTO_VOLUMES[id],...(window.PHOTO_ADDITIONS[id]||[])];if(!window.ARCHIVE_VOLUMES.some(v=>v.id===id))throw new Error('Unknown collection');await Promise.all([loadPhotoScript('volume-'+id+'.js?v=20261216-curated'),...(additions.includes(id)?[loadPhotoScript('volume-'+id+'-additions.js?v=20261216-curated')]:[])]);return [...window.PHOTO_VOLUMES[id],...(window.PHOTO_ADDITIONS[id]||[])];};

;
const $=s=>document.querySelector(s),volumes=window.ARCHIVE_VOLUMES||[],params=new URLSearchParams(location.search),legacy=location.hash.slice(1),id=document.body.dataset.collection||params.get('collection')||(volumes.some(v=>v.id===legacy)?legacy:null);let photos=[],lightIndex=0,project=volumes.find(v=>v.id===id),lastFocus=null;
const link=v=>'/collection-'+encodeURIComponent(v)+'.html';
const photoLink=(collection,p)=>'/photo/'+collection+'-'+p.id.toLowerCase()+'-'+p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.html';

const buyLang=window.CW_MODE?.lang||'en';
const buyT=(en,de,zh)=>buyLang==='de'?de:buyLang==='zh'?zh:en;
function buyRow(path,title){
  const slug=path.split('/').pop().replace(/\.html$/,'');
  const hero=slug.endsWith('the-long-avenue');
  const row=document.createElement('div');row.className='card-buy-row';row.dataset.noLocalize='';
  const dl=document.createElement('a');dl.className='buy-btn download-btn';
  dl.href=(hero?'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07':'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08')+'?locale='+buyLang+'&client_reference_id='+encodeURIComponent(slug);
  dl.textContent=buyT('Download JPEG','JPEG herunterladen','下载 JPEG')+' · '+(hero?'€12.90':'€6.90');
  dl.setAttribute('aria-label',dl.textContent+' — '+title);
  const buy=document.createElement('a');buy.className='buy-btn print-btn';
  buy.href='/prints.html?lang='+buyLang+'&buy='+encodeURIComponent(slug)+(hero?'&tier=30x45':'');
  buy.textContent=buyT('Buy print','Druck kaufen','购买作品')+' · '+buyT('from €39','ab 39 €','€39 起');
  buy.setAttribute('aria-label',buy.textContent+' — '+title);
  const bundle=document.createElement('a');bundle.className='bundle-link';bundle.href='https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale='+buyLang;bundle.textContent=buyT('3 for €14.90','3 für 14,90 €','3 张 €14.90')+(hero?buyT(' (excl. The Long Avenue)',' (ohne The Long Avenue)','（不含主推）'):'');row.append(buy,dl,bundle);return row;
}
function bindPhotoCard(card,i){card.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();openPhoto(i,card);});}
if(!project){
 if(!$('#collections').children.length){const order=volumes.map(v=>v.id);for(const key of order){const v=volumes.find(v=>v.id===key);if(!v)continue;const a=document.createElement('a');a.className='editorial-card';a.href=link(key);a.innerHTML=`<div class="photo-wrap"><img src="${v.coverThumb}" srcset="${v.coverSrcset}" sizes="(max-width: 850px) 90vw, 58vw" alt="${v.title}" loading="lazy" decoding="async" style="aspect-ratio:${v.ratio}"></div><div class="card-bottom"><div><h3 class="card-title">${v.title}</h3><div class="card-note">${v.subtitle} · ${v.count} photographs</div></div><span class="card-index">View project</span></div>`;$('#collections').append(a);}}$('#collectionTotal').textContent=`${volumes.length} photographic series · ${volumes.reduce((n,v)=>n+v.count,0)} photographs`;
 function header(){ $('#header').classList.toggle('solid',scrollY>90); }header();addEventListener('scroll',header,{passive:true});if(legacy==='work'||legacy==='about')requestAnimationFrame(()=>document.getElementById(legacy)?.scrollIntoView());
}else{document.body.classList.add('project-mode');document.title=project.title+' | Chenshun Weng Photography';document.querySelector('link[rel=canonical]').href="https://www.chenshunweng.com"+link(id);$('#projectLabel').textContent=project.subtitle+' · Photography';$('#projectTitle').textContent=project.title+'.';$('#projectNote').textContent=project.note;const cover=$('#projectCover');if(cover&&!cover.hasAttribute('srcset')){cover.sizes='90vw';cover.srcset=project.coverSrcset;cover.src=project.coverThumb;cover.width=project.coverWidth;cover.height=project.coverHeight;cover.fetchPriority='high';}if(cover)cover.alt=project.title;$('#projectCount').textContent=project.count+' selected photographs';const next=volumes[(volumes.indexOf(project)+1)%volumes.length];
const commerceLine=document.createElement('p');commerceLine.className='collection-commerce';commerceLine.dataset.noLocalize='';
commerceLine.textContent=buyT('Most photographs are available as a print from \u20ac39 or a JPEG download for \u20ac6.90. The Lindos panorama is offered by inquiry. Open a work to see sizes and buy.','Die meisten Fotos sind als Druck ab 39 \u20ac oder als JPEG Download f\u00fcr 6,90 \u20ac erh\u00e4ltlich. Das Lindos Panorama gibt es auf Anfrage. \u00d6ffnen Sie ein Werk f\u00fcr Gr\u00f6\u00dfen und Kauf.','大多数作品可购买 \u20ac39 起的印刷品，或 \u20ac6.90 的 JPEG 下载。Lindos 全景通过询价提供。打开作品查看尺寸并购买。');
$('#projectNote')?.after(commerceLine);$('#nextProject').href=link(next.id);$('#nextProjectTitle').textContent=next.title;window.loadVolume(id).then(list=>{photos=document.querySelector('.pano-feature--hero')?list.filter(p=>p.id!=='lindos-pano'):list;const existing=[...document.querySelectorAll('#photoGrid .photo-card')];if(existing.length===photos.length&&existing.every((card,i)=>card.dataset.photoId===photos[i].id)){existing.forEach(bindPhotoCard);return;}$('#photoGrid').replaceChildren();let row=[],total=0;function flush(){if(!row.length)return;const el=document.createElement('div');el.className='photo-row';el.style.setProperty('--row-fill',Math.min(100,Math.max(76,total/2.6*100))+'%');for(const [p,i] of row){const b=document.createElement('a');b.className='photo-card';b.href=photoLink(id,p);b.dataset.photoId=p.id;b.style.setProperty('--ratio',p.ratio);b.innerHTML=`<img loading="lazy" decoding="async" src="${p.thumb}" srcset="${p.srcset}" sizes="(max-width: 540px) 90vw, (max-width: 850px) 45vw, 42vw" width="${p.width}" height="${p.height}" alt="${p.title} — ${p.location||project.title} | Chenshun Weng Photography" style="aspect-ratio:${p.ratio}"><div class="photo-caption"><span>${p.title}</span><small>${p.location&&p.location!==p.title?p.location:String(i+1).padStart(2,'0')}</small></div>`;el.append(b);bindPhotoCard(b,i);}$('#photoGrid').append(el);row=[];total=0;}const costs=Array(photos.length+1).fill(0), widths=Array(photos.length).fill(1);for(let i=photos.length-1;i>=0;i--){let best=Infinity,sum=0;for(let k=1;k<=4&&i+k<=photos.length;k++){sum+=photos[i+k-1].ratio;const cost=(sum-2.85)**2+(k===1&&sum<2.6?3.4:0)+Math.max(0,sum-4)*4+costs[i+k];if(cost<=best){best=cost;widths[i]=k;}}costs[i]=best;}for(let i=0;i<photos.length;){const k=widths[i];for(let j=i;j<i+k;j++){row.push([photos[j],j]);total+=photos[j].ratio;}flush();i+=k;}}).catch(()=>{if($('#photoGrid').querySelector('.photo-card'))return;$('#photoGrid').innerHTML='<p class="loading">The collection could not be loaded. Please refresh.</p>';});}
function openPhoto(i,trigger){if(!photos.length)return;lastFocus=trigger||lastFocus;lightIndex=(i+photos.length)%photos.length;const p=photos[lightIndex];$('#lightboxImg').src=p.src;$('#lightboxImg').alt=p.title;$('#lightboxSeries').textContent=project.title;$('#lightboxCaption').innerHTML=`${p.title}<small>${lightIndex+1} / ${photos.length}</small>`;$('#lightbox').classList.add('open');$('#lightbox').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#lightboxClose').focus();}function closePhoto(){$('#lightbox').classList.remove('open');$('#lightbox').setAttribute('aria-hidden','true');document.body.style.overflow='';lastFocus?.focus();}$('#lightboxClose').onclick=closePhoto;$('#lightboxPrev').onclick=()=>openPhoto(lightIndex-1);$('#lightboxNext').onclick=()=>openPhoto(lightIndex+1);addEventListener('keydown',e=>{if(!$('#lightbox').classList.contains('open'))return;if(e.key==='Escape')closePhoto();if(e.key==='ArrowLeft')openPhoto(lightIndex-1);if(e.key==='ArrowRight')openPhoto(lightIndex+1);});

;
/* Site-wide gallery usability and rights notice. No third-party runtime calls. */
(() => {
  const $ = s => document.querySelector(s);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // Animate only as sections enter the viewport; content is never hidden waiting for JS.
  if ('IntersectionObserver' in window && !matchMedia('(max-width:650px)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!reducedMotion.matches) entry.target.classList.add('gallery-reveal');
      }
    }, { threshold:0, rootMargin:'0px 0px -24px 0px' });
    const watch = node => {
      if (node.matches?.('.editorial-card,.photo-card,.intro-section,.about,.collection-header')) observer.observe(node);
      node.querySelectorAll?.('.editorial-card,.photo-card,.intro-section,.about,.collection-header').forEach(el=>observer.observe(el));
    };
    watch(document.body);
    const grid = $('#photoGrid');
    if (grid) new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) watch(node);
    }).observe(grid,{childList:true,subtree:true});
  }
  // A quiet collection reading progress indicator and scroll-sensitive header.
  if (document.body.classList.contains('project-mode')) {
    const progress = document.createElement('div');
    progress.className='gallery-progress';
    progress.setAttribute('aria-hidden','true');
    document.body.append(progress);
    let scheduled=false;
    function updateProgress() {
      scheduled=false;
      const max=document.documentElement.scrollHeight-innerHeight;
      progress.style.transform='scaleX('+Math.min(1,Math.max(0,max>0?scrollY/max:0))+')';
      $('#header')?.classList.toggle('scrolled',scrollY>24);
    }
    function scheduleProgress(){ if(!scheduled){scheduled=true;requestAnimationFrame(updateProgress);} }
    addEventListener('scroll',scheduleProgress,{passive:true});
    addEventListener('resize',scheduleProgress,{passive:true});
    if ('ResizeObserver' in window) new ResizeObserver(scheduleProgress).observe(document.body);
    updateProgress();
  }
  const photoSelector = 'img:not([data-allow-download])';
  for (const event of ['contextmenu', 'dragstart']) {
    document.addEventListener(event, e => {
      if (e.target.closest?.(photoSelector)) e.preventDefault();
    });
  }
  const cards = [...document.querySelectorAll('#collections > .editorial-card')];
  if (cards.length) {
    const finder = document.createElement('div');
    finder.className = 'collection-finder';
    finder.innerHTML = '<label for="collectionSearch">Collection index</label><div class="collection-finder-controls"><input id="collectionSearch" type="search" placeholder="Find a collection…" autocomplete="off"><span id="collectionSearchCount" role="status"></span></div><details class="collection-jump"><summary>Jump to a collection</summary><nav class="collection-quick-index" aria-label="Jump to a collection"></nav></details><p id="collectionEmpty" hidden>No matching collections.</p>';
    document.querySelector('#collections').before(finder);
    const jump=finder.querySelector('details');
    const mobile=matchMedia('(max-width:650px)');
    const syncJump=()=>{jump.open=!mobile.matches;};
    syncJump();
    mobile.addEventListener('change',syncJump);
    jump.addEventListener('click',event=>{
      if(!mobile.matches||!event.target.closest('nav a'))return;
      jump.open=false;
      jump.querySelector('summary').focus({preventScroll:true});
    });
    cards.forEach((card,i) => {
      card.id = `collection-${i+1}`;
      const a = document.createElement('a');
      a.href = '#' + card.id;
      a.textContent = card.querySelector('.card-title').textContent;
      finder.querySelector('nav').append(a);
    });
    const search = finder.querySelector('input');
    const entries = [...finder.querySelectorAll('nav a')];
    function filter() {
      const q = search.value.trim().toLocaleLowerCase();
      let shown = 0;
      cards.forEach((card,i) => {
        const match = card.textContent.toLocaleLowerCase().includes(q);
        card.hidden = !match;
        entries[i].hidden = !match;
        shown += Number(match);
      });
      $('#collections').classList.toggle('filtered', Boolean(q));
      $('#collectionSearchCount').textContent = `${shown} / ${cards.length} collections`;
      $('#collectionEmpty').hidden = shown !== 0;
    }
    search.addEventListener('input', filter); filter();
  }
  // On narrow screens a deliberate horizontal swipe changes the open photograph.
  const viewer = $('#lightbox');

    function ensureLightboxStage(){
      let stage=viewer.querySelector('.lightbox-stage');
      if(stage)return stage;
      stage=document.createElement('div');stage.className='lightbox-stage';
      const rail=document.createElement('nav');rail.className='lightbox-rail';
      rail.setAttribute('aria-label',buyT('Photographs in this series','Fotos dieser Serie','本系列作品'));
      const main=viewer.querySelector('.lightbox-main');
      const panel=document.createElement('aside');panel.className='lightbox-panel';
      viewer.append(stage);
      stage.append(rail,main,panel);
      return stage;
    }
    function syncLightboxRail(stage){
      const rail=stage.querySelector('.lightbox-rail');
      if(rail.childElementCount!==photos.length){
        rail.replaceChildren();
        photos.forEach((item,i)=>{
          const b=document.createElement('button');b.type='button';b.className='lightbox-thumb';
          b.setAttribute('aria-label',item.title);
          const im=document.createElement('img');im.src=item.thumb;im.alt='';im.loading='lazy';im.decoding='async';
          if(item.width&&item.height){im.width=item.width;im.height=item.height;}
          b.append(im);
          b.addEventListener('click',()=>openPhoto(i));
          rail.append(b);
        });
      }
      [...rail.children].forEach((b,i)=>{
        const active=i===lightIndex;
        b.classList.toggle('is-current',active);
        if(active)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
      });
      rail.children[lightIndex]?.scrollIntoView({block:'nearest',inline:'nearest'});
    }
  if (viewer) {
    let start = null;
    viewer.addEventListener('touchstart', e => {
      if (e.touches.length === 1 && !e.target.closest('button, a, summary')) start = [e.touches[0].clientX,e.touches[0].clientY];
    }, {passive:true});
    viewer.addEventListener('touchend', e => {
      if (!start || viewer.classList.contains('is-pano')) return;
      const touch = e.changedTouches[0], dx=touch.clientX-start[0],dy=touch.clientY-start[1]; start=null;
      if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4) $(dx<0?'#lightboxNext':'#lightboxPrev').click();
    }, {passive:true});
    viewer.addEventListener('touchcancel',()=>{start=null;},{passive:true});
    viewer.addEventListener('keydown',e=>{
      if(e.key!=='Tab'||!viewer.classList.contains('open')) return;
      const controls=[...viewer.querySelectorAll('button,a[href],summary')].filter(control=>control.getClientRects().length);
      if(e.shiftKey&&document.activeElement===controls[0]){e.preventDefault();controls.at(-1).focus();}
      else if(!e.shiftKey&&document.activeElement===controls.at(-1)){e.preventDefault();controls[0].focus();}
    });
    // Show the already-loaded gallery thumbnail immediately, then the full-quality file.
    if (typeof openPhoto === 'function') {
      const originalOpen = openPhoto;
      let generation = 0;
      let imageMotion;
      openPhoto = function(index,trigger) {
        if (!photos.length) return;
        const p=photos[(index+photos.length)%photos.length];
        const card=document.querySelectorAll('.photo-card')[(index+photos.length)%photos.length];
        const preview=card?.querySelector('img')?.currentSrc||p.thumb;
        // Request the smallest variant that covers the actual viewer at native pixel density.
        const ratio=p.ratio||p.width/p.height||1;
        const compact=matchMedia('(max-width:600px) and (orientation:portrait)').matches;
        const availableWidth=Math.max(160,innerWidth-(compact?24:150));
        const availableHeight=Math.max(160,innerHeight-(compact?210:155));
        const density=navigator.connection?.saveData?Math.min(devicePixelRatio,1.5):devicePixelRatio;
        const required=Math.ceil(Math.min(availableWidth,availableHeight*ratio)*density);
        const variants=(p.srcset||'').split(',').map(s=>s.trim().split(/\s+/)).map(([url,w])=>({url,width:parseInt(w,10)})).filter(v=>v.url&&v.width).sort((a,b)=>a.width-b.width);
        const chosen=(variants.find(v=>v.width>=required)||variants.at(-1))?.url||p.src;
        const absolute=url=>new URL(url,document.baseURI).href;
        const img=$('#lightboxImg');
        const seq=++generation;
        const wasOpen=viewer.classList.contains('open');
        // The original handler updates the caption, focus and modal state.
        const full=p.src;
        p.src=preview;
        originalOpen(index,trigger);
        p.src=full;
        window.portfolioAnalytics?.photo(p,project);
        // Three zone artwork view: series rail, photograph, information panel.
        const stage=ensureLightboxStage();
        const panel=stage.querySelector('.lightbox-panel');
        const caption=$('#lightboxCaption');
        caption.replaceChildren();
        const titleEl=document.createElement('span');titleEl.className='lightbox-title';titleEl.textContent=p.title;
        const placeEl=document.createElement('small');placeEl.className='lightbox-place';placeEl.textContent=p.location||project.title;
        const counterEl=document.createElement('small');counterEl.className='lightbox-counter';counterEl.textContent=(lightIndex+1)+' / '+photos.length;
        const priceEl=document.createElement('p');priceEl.className='lightbox-price';priceEl.dataset.noLocalize='';
        const heroWork=photoLink(project.id,p).endsWith('the-long-avenue.html');
        const panoWork=(p.ratio||0)>3;
        viewer.classList.toggle('is-pano',panoWork);
        const mainEl=stage.querySelector('.lightbox-main');
        if(panoWork&&matchMedia('(max-width:860px)').matches){mainEl.style.overflowX='auto';img.style.width='1600px';img.style.maxWidth='none';img.style.height='auto';}
        else{mainEl.style.overflowX='';img.style.width='';img.style.maxWidth='';img.style.height='';}
        priceEl.textContent=panoWork?buyT('Panorama edition by inquiry','Panorama Edition auf Anfrage','全景版询价'):buyT('Print from \u20ac39 \u00b7 JPEG '+(heroWork?'\u20ac12.90':'\u20ac6.90'),'Druck ab 39 \u20ac \u00b7 JPEG '+(heroWork?'12,90 \u20ac':'6,90 \u20ac'),'印刷品 \u20ac39 起 \u00b7 JPEG '+(heroWork?'\u20ac12.90':'\u20ac6.90'));
        caption.append(titleEl,placeEl,counterEl,priceEl);
        let buyActions;
        if(panoWork){buyActions=document.createElement('div');buyActions.dataset.noLocalize='';const q=document.createElement('a');q.className='buy-btn print-btn';q.href='/contact.html?type=print&photo='+encodeURIComponent(p.title);q.textContent=buyT('Request panorama print','Panorama Druck anfragen','询价全景打印');const d=document.createElement('a');d.className='buy-btn download-btn';d.href='/contact.html?type=license&photo='+encodeURIComponent(p.title);d.textContent=buyT('Ask about download','Download anfragen','询问下载');buyActions.append(q,d);}
        else buyActions=buyRow(photoLink(project.id,p),p.title);
        buyActions.classList.add('lightbox-buy-row');
        caption.append(buyActions);
        const actions=document.createElement('div');
        actions.className='photo-inquiry-actions lightbox-secondary';
        const artwork=document.createElement('a');
        artwork.href=photoLink(project.id,p);
        artwork.textContent='Artwork page';
        if(window.portfolioFeatures){
          const path=photoLink(project.id,p);
          actions.append(window.portfolioFeatures.saveButton(path));
          actions.append(artwork);
          const previewLink=document.createElement('a');
          previewLink.href=window.portfolioFeatures.previewURL(path);
          previewLink.textContent='Frame preview';
          actions.append(previewLink);
        }else actions.append(artwork);
        for(const [type,label] of [['print','Request a print'],['license','License this photograph']]){
          const a=document.createElement('a');
          a.href='/contact.html?type='+type+'&photo='+encodeURIComponent(p.title);
          a.textContent=label;
          actions.append(a);
        }
        caption.append(actions);
        panel.replaceChildren(caption);
        syncLightboxRail(stage);
        imageMotion?.cancel();
        if (!reducedMotion.matches && !matchMedia('(max-width:650px)').matches && img.animate) {
          imageMotion=img.animate([{opacity:.58,transform:wasOpen?'scale(.99)':'scale(.965)'},{opacity:1,transform:'scale(1)'}],{duration:wasOpen?180:280,easing:'cubic-bezier(.2,.7,.25,1)'});
        }
        if(absolute(preview)!==absolute(chosen)){
          const high=new Image(); high.decoding='async';
          high.onload=()=>{if(seq===generation&&viewer.classList.contains('open')) img.src=chosen;};
          high.src=chosen;
        }
      };
      $('#lightboxPrev').onclick=()=>openPhoto(lightIndex-1);
      $('#lightboxNext').onclick=()=>openPhoto(lightIndex+1);
    }
  }
  const next=$('#nextProject');
  if(next&&typeof project!=='undefined'&&project){
    const previous=volumes[(volumes.indexOf(project)-1+volumes.length)%volumes.length];
    const nav=document.createElement('nav'); nav.className='collection-pagination'; nav.setAttribute('aria-label','Collection navigation');
    const prev=document.createElement('a'); prev.href=link(previous.id);
    prev.innerHTML='<span class="section-label">Previous collection</span><strong></strong>';prev.querySelector('strong').textContent=previous.title;
    next.before(nav); nav.append(prev,next);
  }
})();

;
/* Privacy-conscious, non-blocking portfolio analytics. */
(() => {
  const optKeys=['gc-opt-out','cw-analytics-optout','sparkueche-analytics-optout','gc-optout'];
  const button=document.querySelector('#analyticsPreference');
  const status=document.querySelector('#analyticsPreferenceStatus');
  // Self-test opt-out: ?selftest=1 or utm_source=selftest marks this browser
  // (all legacy keys, shared same-origin across the three sites) and the
  // current visit is not counted either. ?selftest=0 clears the mark.
  (function(){
    try{
      const q=new URLSearchParams(location.search);
      const marking=q.get('selftest')==='1'||(q.get('utm_source')||'').toLowerCase()==='selftest';
      const clearing=q.get('selftest')==='0';
      if(marking)optKeys.forEach(k=>localStorage.setItem(k,'1'));
      else if(clearing)optKeys.forEach(k=>localStorage.removeItem(k));
      if(marking||clearing){
        q.delete('selftest');
        if((q.get('utm_source')||'').toLowerCase()==='selftest')q.delete('utm_source');
        const rest=q.toString();
        history.replaceState(null,'',location.pathname+(rest?'?'+rest:'')+location.hash);
      }
    }catch{}
  })();
  const automated=navigator.webdriver===true||/HeadlessChrome|Playwright|Puppeteer/i.test(navigator.userAgent||'');
  function optedOut(){try{return optKeys.some(k=>localStorage.getItem(k)==='1');}catch{return false;}}
  function preference(){
    if(button)button.textContent=optedOut()?'Enable optional statistics':'Disable optional statistics';
    if(status)status.textContent=optedOut()?'Optional statistics are disabled in this browser.':'Optional statistics are enabled unless your browser requests otherwise.';
  }
  if(button){preference();button.addEventListener('click',()=>{
    try{const v=optedOut()?'0':'1';optKeys.forEach(k=>localStorage.setItem(k,v));location.reload();}
    catch{if(status)status.textContent='Your browser does not permit saving this preference.';}
  });}
  if(!['www.chenshunweng.com','chenshunweng.com'].includes(location.hostname))return;
  if(automated||optedOut()||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  const queue=[];
  let ready=false;
  const sourceNames={instagram:'Instagram',ig:'Instagram',pinterest:'Pinterest',xiaohongshu:'Xiaohongshu',rednote:'Xiaohongshu',wechat:'WeChat',weixin:'WeChat',facebook:'Facebook',linkedin:'LinkedIn',google:'Google',bing:'Bing','500px':'500px'};
  const source=new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
  let referrer='';
  if(source&&Object.prototype.hasOwnProperty.call(sourceNames,source))referrer=sourceNames[source];
  else if(document.referrer){try{const r=new URL(document.referrer);if(r.origin!==location.origin&&['http:','https:'].includes(r.protocol))referrer=r.origin;}catch{}}
  // Never include query strings, free-form input, full referrer URLs or email addresses.
  window.goatcounter={no_onload:true,path:()=>location.pathname==='/index.html'?'/':location.pathname,referrer};
  function count(data){try{window.goatcounter.count(data);}catch{}}
  function emit(path,title){
    const data={path,title,event:true,referrer:''};
    if(ready)count(data);else if(queue.length<40)queue.push(data);
  }
  window.portfolioAnalytics={
    photo(photo,collection){
      if(!photo||!collection||!/^[a-z0-9-]+$/i.test(photo.id)||!/^[a-z0-9-]+$/i.test(collection.id))return;
      emit('photo-view-'+collection.id+'-'+photo.id,'Photo view: '+photo.title);
    },
    inquiry(topic){
      const topics={'Art print':'print','Image licensing':'license','Photography project':'project','General inquiry':'general'};
      const type=Object.prototype.hasOwnProperty.call(topics,topic)?topics[topic]:'general';
      emit('inquiry-success-'+type,'Successful inquiry: '+type);
    }
  };
  // Count reached inquiry forms rather than clicks that may be lost during navigation.
  if(location.pathname==='/contact.html'){
    const type=new URLSearchParams(location.search).get('type');
    if(type==='print'||type==='license')emit('inquiry-start-'+type,'Inquiry started: '+type);
  }
  const script=document.createElement('script');
  script.async=true;
  script.src='https://gc.zgo.at/count.js';
  script.referrerPolicy='no-referrer';
  script.setAttribute('data-goatcounter','https://chenshunweng.goatcounter.com/count');
  script.addEventListener('load',()=>{
    if(typeof window.goatcounter?.count!=='function')return;
    ready=true;
    count({path:location.pathname==='/index.html'?'/':location.pathname,title:document.title,referrer});
    queue.splice(0).forEach(count);
  });
  const start=()=>{if('requestIdleCallback' in window)requestIdleCallback(()=>document.head.append(script),{timeout:2500});else setTimeout(()=>document.head.append(script),1200);};
  if(document.readyState==='complete')start();else addEventListener('load',start,{once:true});
})();

;
(() => {
  const key='cw-saved-artworks-v1', validPath=p=>typeof p==='string'&&/^\/photo\/[a-z0-9_-]+\.html$/.test(p);
  let memory=new Set();
  const curatedAliases={"/photo/berlin-berlin-32-a-dome-in-the-city.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-d16bd8981ca1-copper-and-cloud.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-854e1b85ae70-beneath-the-copper-dome.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-8f1c39297049-berlin-cathedral.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-a3f0771be48d-across-museum-island.html":"/photo/berlin-0955fe100afd-cathedral-in-evening-light.html","/photo/berlin-ad98be45e858-above-the-red-tiles.html":"/photo/berlin-0e93efa64eec-a-crown-of-copper.html","/photo/coast-539dbbf7bfc6-lighthouse-and-meadow.html":"/photo/coast-96795d584ea4-a-distant-lighthouse.html","/photo/wild-dscf0524-in-the-canopy.html":"/photo/wild-dscf0446-a-curious-gaze.html","/photo/wild-d7e6836c73c8-a-perch-above-the-city.html":"/photo/wild-71064c9866a5-a-feathered-companion.html","/photo/wild-e3d4724eca9c-a-peacock-in-profile.html":"/photo/wild-237389bf11ad-the-peacock-s-gaze.html","/photo/nature-30cb9662e382-a-cluster-of-pink.html":"/photo/nature-612a2335fc3c-blossoms-in-soft-focus.html","/photo/nature-7830bfcee776-petals-and-shadows.html":"/photo/nature-612a2335fc3c-blossoms-in-soft-focus.html","/photo/nature-4a73f6335ba2-between-moss-and-stone.html":"/photo/china-dscf0780-water-and-stone.html","/photo/autumn-dscf4243-among-the-autumn-trees.html":"/photo/autumn-dscf4185-the-forest-tram.html","/photo/autumn-dscf4161-a-distant-arrival.html":"/photo/autumn-dscf4185-the-forest-tram.html","/photo/autumn-dscf4238-the-long-way-home.html":"/photo/autumn-dscf4248-rails-into-the-mist.html"};
  const canonicalArtwork=path=>Object.hasOwn(curatedAliases,path)?curatedAliases[path]:path;
  function read(){try{const data=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(data))memory=new Set(data.filter(validPath).map(canonicalArtwork));}catch{}return memory;}
  function write(){try{localStorage.setItem(key,JSON.stringify([...memory]));}catch{}}
  const previewURL=path=>'/preview.html?art='+encodeURIComponent(path);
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
        for(const p of saved){const card=el('article','saved-card');const a=link('',p.path,'');a.append(image(p),el('h3','',p.title));card.append(a,el('p','',p.location||p.collection));const actions=el('div','feature-actions');actions.append(link('Frame preview',previewURL(p.path)),saveButton(p.path));card.append(actions);savedGrid.append(card);}
      }
      render();document.addEventListener('artwork-saved-change',render);
    }
    if(preview){
      const requested=new URLSearchParams(location.search).get('art');
      const p=byPath.get(canonicalArtwork(requested))||list.find(x=>x.title==='Islands and blue water')||list[0];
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
      function render(){
        const work=byPath.get(photoSelect.value)||p, longest=Number(size.value), ratio=work.width/work.height;
        const w=ratio>=1?longest:longest*ratio,h=ratio>=1?longest/ratio:longest;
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
        quote.href='/contact.html?type=print&photo='+encodeURIComponent(work.title)+'&size='+encodeURIComponent(Math.round(w)+' × '+Math.round(h))+'&frame='+encodeURIComponent(frame.value)+(mat.checked?'&mat=1':'');
        status.textContent='Illustrative interior concept; furniture, frame dimensions and lighting are approximate. Original photograph colors are unchanged.';
      }
      [photoSelect,size,frame,mat,light].forEach(control=>control.addEventListener('change',render));
      sceneChoices.forEach(button=>button.addEventListener('click',()=>{scene=button.dataset.sceneChoice;render();}));
      render();
    }
  }).catch(()=>{if(status)status.textContent='Unable to load artworks. Please refresh the page.';});
})();
