(() => {
  for(const event of ['contextmenu','dragstart']) document.addEventListener(event,e=>{if(e.target.closest?.('img'))e.preventDefault();});
  const form=document.querySelector('#inquiry');
  if(!form)return;
  const lang=(window.CW_MODE&&window.CW_MODE.lang)||(document.documentElement.lang==='zh-Hans'?'zh':document.documentElement.lang)||'en';
  const zh=lang==='zh', de=lang==='de';
  const T={
    sending:['Sending your inquiry…','正在发送…','Anfrage wird gesendet…'],
    success:['Thank you. Your inquiry has been received. I usually reply within 2 business days to confirm the quote; after confirmation you receive payment details.','感谢你的留言，已成功收到。我通常在 2 个工作日内回复确认报价；确认后会发送付款信息。','Vielen Dank. Ihre Anfrage ist eingegangen. Ich antworte in der Regel innerhalb von 2 Werktagen zur Bestätigung des Angebots; danach erhalten Sie die Zahlungsdetails.'],
    network:['Your inquiry could not be sent because the connection failed. Please check your connection and try again. Your message has been kept.','因网络连接失败，留言未能发送。请检查网络后重试，你填写的内容已保留。','Ihre Anfrage konnte wegen einer fehlgeschlagenen Verbindung nicht gesendet werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut. Ihre Nachricht wurde behalten.'],
    service:['Your inquiry could not be sent because the sending service returned an error. Please try again later. Your message has been kept.','发送服务返回错误，留言未能发送。请稍后再试，你填写的内容已保留。','Ihre Anfrage konnte nicht gesendet werden, weil der Versanddienst einen Fehler zurückgab. Bitte versuchen Sie es später erneut. Ihre Nachricht wurde behalten.'],
    errName:['Please enter your name.','请填写姓名。','Bitte geben Sie Ihren Namen ein.'],
    errEmail:['Please enter a valid email address.','请填写有效的电子邮箱。','Bitte geben Sie eine gültige E-Mail-Adresse ein.'],
    errMessage:['Please write a short message.','请填写留言。','Bitte schreiben Sie eine kurze Nachricht.'],
    summary:['Please check the marked fields and try again.','请检查标出的字段后重试。','Bitte prüfen Sie die markierten Felder und versuchen Sie es erneut.'],
    priceRequest:['Price on request — confirmed in writing before payment.','价格询价——付款前书面确认。','Preis auf Anfrage — wird vor der Zahlung schriftlich bestätigt.'],
    framedOnly:['Framed {f} — final price confirmed in writing before payment.','带框 {f}——最终价格在付款前书面确认。','Gerahmt {f} — der endgültige Preis wird vor der Zahlung schriftlich bestätigt.'],
    printOnlyLine:['Print only {p} — final price confirmed in writing before payment.','仅印刷品 {p}——最终价格在付款前书面确认。','Nur Druck {p} — der endgültige Preis wird vor der Zahlung schriftlich bestätigt.']
  };
  const t=k=>T[k][zh?1:de?2:0];
  const status=document.querySelector('#status'), button=form.querySelector('button[type=submit]')||form.querySelector('button');
  const summary=document.querySelector('#formErrors');
  const fields={name:form.elements.name,email:form.elements.email,message:form.elements.message};
  const topic=form.elements.topic;
  const query=new URLSearchParams(location.search);
  const draftKey='cw-inquiry-draft-v1', handoffKey='cw-inquiry-lang-handoff';
  const draftFields=['name','email','topic','photograph','message','printSize','printFrame','frameFinish','printMat','licenseUse','licenseTerritory','licenseDuration','licenseAudience'];
  function readDraft(){
    try{const h=sessionStorage.getItem(handoffKey);if(h){sessionStorage.removeItem(handoffKey);return JSON.parse(h);}}catch{}
    try{return JSON.parse(localStorage.getItem(draftKey)||'null');}catch{return null;}
  }
  function saveDraft(){
    const data={};
    for(const key of draftFields){const el=form.elements[key];if(el)data[key]=el.type==='checkbox'?el.checked:el.value;}
    try{localStorage.setItem(draftKey,JSON.stringify(data));}catch{}
  }
  function clearDraft(){try{localStorage.removeItem(draftKey);}catch{}}
  const draft=readDraft();
  if(draft){for(const key of draftFields){const el=form.elements[key];if(el&&draft[key]!==undefined){if(el.type==='checkbox')el.checked=!!draft[key];else el.value=draft[key];}}}
  if(query.get('type')==='print')topic.value='Art print';
  if(query.get('type')==='license')topic.value='Image licensing';
  const photoParam=(query.get('photo')||'').slice(0,240);
  if(photoParam)form.elements.photograph.value=(window.CW_TRANSLATE?window.CW_TRANSLATE(photoParam):photoParam);
  const prices={'30x40':[39,null],'30x45':[null,79],'40x50':[49,99],'50x70':[59,119]};
  const printBlock=document.querySelector('#printOptions'), licenseBlock=document.querySelector('#licenseOptions');
  const sizeSel=form.elements.printSize, frameSel=form.elements.printFrame, finishSel=form.elements.frameFinish, matBox=form.elements.printMat;
  const priceLine=document.querySelector('#printPrice');
  function euro(n){return '€'+n;}
  function updatePrint(){
    if(!printBlock)return;
    const framed=frameSel&&frameSel.value==='framed';
    if(sizeSel && sizeSel.querySelector('[value="30x45"]')){
      if(framed&&sizeSel.value==='30x40')sizeSel.value='30x45';
      if(!framed&&sizeSel.value==='30x45')sizeSel.value='30x40';
      sizeSel.querySelector('[value="30x40"]').disabled=framed;
      sizeSel.querySelector('[value="30x45"]').disabled=!framed;
    }
    if(finishSel)finishSel.disabled=!framed;
    if(matBox)matBox.disabled=!framed;
    if(!priceLine)return;
    const tier=prices[sizeSel?sizeSel.value:''];
    if(!tier||!tier[framed?1:0]){priceLine.textContent=t('priceRequest');return;}
    priceLine.textContent=framed?t('framedOnly').replace('{f}',euro(tier[1])):t('printOnlyLine').replace('{p}',euro(tier[0]));
  }
  function syncBlocks(){
    if(printBlock)printBlock.hidden=topic.value!=='Art print';
    if(licenseBlock)licenseBlock.hidden=topic.value!=='Image licensing';
    updatePrint();
  }
  if(query.get('type')==='print'){
    const tierParam=query.get('tier'), legacy=query.get('size')||'', frame=query.get('frame')||'';
    let tier=prices[tierParam]?tierParam:null;
    if(!tier&&/^\d{1,3} × \d{1,3}$/.test(legacy)){
      const longest=Math.max(...legacy.split(' × ').map(Number));
      tier=longest<=40?'30x40':longest<=50?'40x50':'50x70';
    }
    if(['The Bay Below the White Village','A Peacock in Profile'].includes(photoParam)){
      // Do not suggest a fixed-price standard size on a quote-only link.
      tier=null;
      if(sizeSel)sizeSel.value='larger';
    }else if(tier&&sizeSel)sizeSel.value=tier;
    if(frameSel)frameSel.value=query.get('framed')==='0'?'print-only':'framed';
    if(['black','white','oak'].includes(frame)&&finishSel)finishSel.value=frame;
    if(matBox)matBox.checked=query.get('mat')==='1';
    if(tier&&!fields.message.value.trim()){
      const sizeLabel=tier.replace('x',' × ')+' cm';
      const finish={black:['black frame','黑色相框','schwarzem Rahmen'],white:['white frame','白色相框','weißem Rahmen'],oak:['natural oak frame','天然橡木相框','Rahmen aus Natur-Eiche']}[frame]||['frame','相框','Rahmen'];
      const mat=query.get('mat')==='1';
      fields.message.value=zh?('我想咨询 '+sizeLabel+' 艺术微喷报价，搭配'+finish[1]+(mat?'及白色卡纸':'，不使用卡纸')+'。')
        :de?('Ich hätte gern ein Angebot für einen Kunstdruck '+sizeLabel+' mit '+finish[2]+(mat?' und weißem Passepartout':' ohne Passepartout')+'.')
        :('I would like a quote for a '+sizeLabel+' print with a '+finish[0]+(mat?' and white mat':' without mat')+'.');
    }
  }
  syncBlocks();
  topic.addEventListener('change',()=>{syncBlocks();saveDraft();});
  [sizeSel,frameSel,finishSel,matBox].forEach(el=>{if(el)el.addEventListener('change',()=>{updatePrint();saveDraft();});});
  ['licenseUse','licenseTerritory','licenseDuration','licenseAudience'].forEach(key=>{const el=form.elements[key];if(el){el.addEventListener('change',saveDraft);el.addEventListener('input',saveDraft);}});
  const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const validators={
    name:v=>v.trim()?null:t('errName'),
    email:v=>emailOk(v)?null:t('errEmail'),
    message:v=>v.trim()?null:t('errMessage')
  };
  function markField(key){
    const el=fields[key], err=document.querySelector('#err-'+key);
    const msg=validators[key](el.value);
    el.setAttribute('aria-invalid',msg?'true':'false');
    if(err){err.textContent=msg||'';err.hidden=!msg;}
    return !msg;
  }
  for(const key of Object.keys(fields)){
    const el=fields[key];
    el.addEventListener('blur',()=>markField(key));
    el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')markField(key);saveDraft();});
  }
  form.elements.photograph.addEventListener('input',saveDraft);
  function structuredLines(){
    const lines=[];
    if(topic.value==='Art print'&&sizeSel){
      const tier=prices[sizeSel.value];
      const sizeLabel=tier?sizeSel.value.replace('x',' × ')+' cm':(zh?'更大尺寸（询价）':de?'Größeres Format (auf Anfrage)':'Larger size (on request)');
      const framed=frameSel&&frameSel.value==='framed';
      const finishLabel=finishSel?finishSel.options[finishSel.selectedIndex].textContent:'';
      lines.push((zh?'印刷规格：':de?'Druckformat: ':'Print size: ')+sizeLabel);
      lines.push((zh?'装框：':de?'Rahmung: ':'Framing: ')+(framed?(zh?'实木框 + 有机玻璃':de?'Massivholzrahmen, Acrylglas':'Solid wood frame, plexiglass'):(zh?'仅印刷品':de?'Nur Druck':'Print only')));
      if(framed&&finishLabel)lines.push((zh?'框色：':de?'Rahmenfarbe: ':'Frame finish: ')+finishLabel+(matBox&&matBox.checked?(zh?'，白色卡纸':de?', weißes Passepartout':', white mat'):''));
      if(tier?.[framed?1:0])lines.push((zh?'参考价：':de?'Richtpreis: ':'Indicative price: ')+euro(framed?tier[1]:tier[0]));
    }
    if(topic.value==='Image licensing'){
      const use=form.elements.licenseUse, terr=form.elements.licenseTerritory, dur=form.elements.licenseDuration, aud=form.elements.licenseAudience;
      const selText=el=>el?el.options[el.selectedIndex].textContent:'';
      if(use)lines.push((zh?'授权用途：':de?'Nutzung: ':'Intended use: ')+selText(use));
      if(terr)lines.push((zh?'地域：':de?'Gebiet: ':'Territory: ')+selText(terr));
      if(dur)lines.push((zh?'期限：':de?'Dauer: ':'Duration: ')+selText(dur));
      if(aud&&aud.value.trim())lines.push((zh?'受众/发行量：':de?'Publikum/Auflage: ':'Audience/circulation: ')+aud.value.trim());
    }
    return lines;
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(button.disabled)return;
    const results=Object.keys(fields).map(markField);
    if(results.includes(false)){
      if(summary){summary.textContent=t('summary');summary.hidden=false;}
      const firstBad=Object.keys(fields).find(k=>fields[k].getAttribute('aria-invalid')==='true');
      if(firstBad){fields[firstBad].scrollIntoView({behavior:'smooth',block:'center'});fields[firstBad].focus({preventScroll:true});}
      window.portfolioAnalytics?.inquiryFail?.('validation');
      return;
    }
    if(summary)summary.hidden=true;
    button.disabled=true;status.textContent=t('sending');
    const submittedTopic=topic.value;
    const data=new FormData(form);
    // Hidden sections still participate in FormData. Keep the draft intact, not in unrelated inquiries.
    if(submittedTopic!=='Art print'){
      for(const key of ['printSize','printFrame','frameFinish','printMat'])data.delete(key);
    }
    if(submittedTopic!=='Image licensing'){
      for(const key of ['licenseUse','licenseTerritory','licenseDuration','licenseAudience'])data.delete(key);
    }
    const lines=structuredLines();
    if(lines.length)data.set('message',lines.join('\n')+'\n\n'+fields.message.value.trim());
    try {
      const result=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
      if(!result.ok)throw Object.assign(new Error('Delivery failed'),{kind:'service'});
      window.portfolioAnalytics?.inquiry(submittedTopic);
      form.reset();clearDraft();syncBlocks();
      status.textContent=t('success');
    }catch(err){
      const kind=err&&err.kind==='service'?'service':'network';
      status.textContent=t(kind);
      window.portfolioAnalytics?.inquiryFail?.(kind);
    }
    finally{button.disabled=false;}
  });
  window.CW_SAVE_INQUIRY_DRAFT=()=>{
    const data={};
    for(const key of draftFields){const el=form.elements[key];if(el)data[key]=el.type==='checkbox'?el.checked:el.value;}
    try{sessionStorage.setItem(handoffKey,JSON.stringify(data));localStorage.setItem(draftKey,JSON.stringify(data));}catch{}
  };
})();
