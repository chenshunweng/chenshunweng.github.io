(() => {
  const key='cw-saved-artworks-v1', validPath=p=>typeof p==='string'&&/^\/photo\/[a-z0-9_-]+\.html$/.test(p);
  let memory=new Set();
  function read(){try{const data=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(data))memory=new Set(data.filter(validPath));}catch{}return memory;}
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
  fetch('/artwork-catalog.json?v=1').then(r=>{if(!r.ok)throw Error();return r.json();}).then(list=>{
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
      const p=byPath.get(requested)||list.find(x=>x.title==='Islands and blue water')||list[0];
      const photoSelect=document.querySelector('#previewArtwork');for(const work of list){const o=el('option','',work.title+' — '+work.collection);o.value=work.path;photoSelect.append(o);}
      photoSelect.value=p.path;
      const size=document.querySelector('#previewSize'), frame=document.querySelector('#previewFrame'), mat=document.querySelector('#previewMat');
      const picture=document.querySelector('#previewImage'), frameBox=document.querySelector('#frameBox'), quote=document.querySelector('#previewQuote'), dimensions=document.querySelector('#previewDimensions'), title=document.querySelector('#previewTitle'), artwork=document.querySelector('#previewArtworkLink'), save=document.querySelector('#previewSave');
      const colors={black:'#282724',white:'#f7f6f2',oak:'#b9956c'};
      function render(){
        const work=byPath.get(photoSelect.value)||p, longest=Number(size.value), ratio=work.width/work.height;
        const w=ratio>=1?longest:longest*ratio,h=ratio>=1?longest/ratio:longest;
        title.textContent=work.title;picture.src=work.src;picture.alt=work.title;picture.width=work.width;picture.height=work.height;
        const scale=longest/90, widthLimit=ratio>=1?82:82*ratio*0.75;frameBox.style.width=widthLimit*scale+'%';
        frameBox.style.setProperty('--frame-color',colors[frame.value]);frameBox.dataset.mat=String(mat.checked);
        dimensions.textContent='Approx. '+Math.round(w)+' × '+Math.round(h)+' cm (image area)';
        artwork.href=work.path;save.dataset.saveArtwork=work.path;sync();
        quote.href='/contact.html?type=print&photo='+encodeURIComponent(work.title)+'&size='+encodeURIComponent(Math.round(w)+' × '+Math.round(h))+'&frame='+encodeURIComponent(frame.value)+(mat.checked?'&mat=1':'');
        status.textContent='Illustrative preview; frame proportions and print dimensions are approximate.';
      }
      [photoSelect,size,frame,mat].forEach(control=>control.addEventListener('change',render));render();
    }
  }).catch(()=>{if(status)status.textContent='Unable to load artworks. Please refresh the page.';});
})();
