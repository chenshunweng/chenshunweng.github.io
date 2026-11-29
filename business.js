(() => {
  for(const event of ['contextmenu','dragstart']) document.addEventListener(event,e=>{if(e.target.closest?.('img'))e.preventDefault();});
  const form=document.querySelector('#inquiry');
  if(!form)return;
  const query=new URLSearchParams(location.search);
  const topic=form.elements.topic;
  if(query.get('type')==='print')topic.value='Art print';
  if(query.get('type')==='license')topic.value='Image licensing';
  form.elements.photograph.value=(query.get('photo')||'').slice(0,240);
  if(query.get('type')==='print'){
    const size=query.get('size')||'', frame=query.get('frame')||'';
    if(/^\d{1,3} × \d{1,3}$/.test(size)&&['black','white','oak'].includes(frame)){
      const lang=document.documentElement.lang, mat=query.get('mat')==='1';
      if(lang==='zh-Hans'){
        const finish={black:'黑色',white:'白色',oak:'天然橡木'}[frame];
        form.elements.message.value='我想咨询约 '+size+' cm 的艺术微喷报价，搭配'+finish+'相框'+(mat?'及白色卡纸':'，不使用卡纸')+'。';
      }else if(lang==='de'){
        const finish={black:'schwarzem Rahmen',white:'weißem Rahmen',oak:'Rahmen aus Natur-Eiche'}[frame];
        form.elements.message.value='Ich hätte gern ein Angebot für einen Kunstdruck von ca. '+size+' cm mit '+finish+(mat?' und weißem Passepartout':' ohne Passepartout')+'.';
      }else form.elements.message.value='I would like a quote for an approximately '+size+' cm print, '+frame+' frame'+(mat?' with white mat':' without mat')+'.';
    }
  }
  const status=document.querySelector('#status'), button=form.querySelector('button');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(button.disabled)return;
    button.disabled=true;status.textContent='Sending your inquiry…';
    const submittedTopic=topic.value;
    try {
      const result=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if(!result.ok)throw Error('Delivery failed');
      window.portfolioAnalytics?.inquiry(submittedTopic);
      form.reset();status.textContent='Thank you. Your inquiry has been received.';
    }catch(err){status.textContent='Your inquiry could not be sent. Please try again later. Your message has been kept.';}
    finally{button.disabled=false;}
  });
})();
