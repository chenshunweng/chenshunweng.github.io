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
    finder.innerHTML = '<label for="collectionSearch">Collection index</label><div class="collection-finder-controls"><input id="collectionSearch" type="search" placeholder="Find a collection…" autocomplete="off"><span id="collectionSearchCount" role="status"></span></div><nav class="collection-quick-index" aria-label="Jump to a collection"></nav><p id="collectionEmpty" hidden>No matching collections.</p>';
    document.querySelector('#collections').before(finder);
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
  if (viewer) {
    let start = null;
    viewer.addEventListener('touchstart', e => {
      if (e.touches.length === 1 && !e.target.closest('button')) start = [e.touches[0].clientX,e.touches[0].clientY];
    }, {passive:true});
    viewer.addEventListener('touchend', e => {
      if (!start) return;
      const touch = e.changedTouches[0], dx=touch.clientX-start[0],dy=touch.clientY-start[1]; start=null;
      if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4) $(dx<0?'#lightboxNext':'#lightboxPrev').click();
    }, {passive:true});
    viewer.addEventListener('touchcancel',()=>{start=null;},{passive:true});
    viewer.addEventListener('keydown',e=>{
      if(e.key!=='Tab'||!viewer.classList.contains('open')) return;
      const controls=[...viewer.querySelectorAll('button,a[href]')];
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
        const buyActions=buyRow(photoLink(project.id,p),p.title);
        buyActions.classList.add('lightbox-buy-row');
        $('#lightboxCaption').append(buyActions);
        const actions=document.createElement('div');
        actions.className='photo-inquiry-actions';
        const artwork=document.createElement('a');
        artwork.href=photoLink(project.id,p);
        artwork.textContent='Artwork page';
        actions.append(artwork);
        if(window.portfolioFeatures){
          const path=photoLink(project.id,p);
          actions.append(window.portfolioFeatures.saveButton(path));
          const previewLink=document.createElement('a');
          previewLink.href=window.portfolioFeatures.previewURL(path);
          previewLink.textContent='Frame preview';
          actions.append(previewLink);
        }
        for(const [type,label] of [['print','Request a print'],['license','License this photograph']]){
          const a=document.createElement('a');
          a.href='/contact.html?type='+type+'&photo='+encodeURIComponent(p.title);
          a.textContent=label;
          actions.append(a);
        }
        $('#lightboxCaption').append(actions);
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
