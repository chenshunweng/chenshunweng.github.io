/* Privacy-conscious, non-blocking portfolio analytics. */
(() => {
  const optKeys=['gc-opt-out','cw-analytics-optout','sparkueche-analytics-optout','gc-optout'];
  const button=document.querySelector('#analyticsPreference');
  const status=document.querySelector('#analyticsPreferenceStatus');
  // Self-test opt-out: ?selftest=1 or utm_source=selftest marks this browser
  // (all legacy keys, shared same-origin across the three sites) and the
  // current visit is not counted either. ?selftest=0 clears the mark.
  const query=new URLSearchParams(location.search);
  const marking=query.get('selftest')==='1'||(query.get('utm_source')||'').toLowerCase()==='selftest';
  (function(){
    try{
      const q=new URLSearchParams(query);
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
  if(marking||automated||optedOut()||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  const queue=[];
  let ready=false;
  const sourceNames={instagram:'Instagram',ig:'Instagram',pinterest:'Pinterest',xiaohongshu:'Xiaohongshu',rednote:'Xiaohongshu',wechat:'WeChat',weixin:'WeChat',facebook:'Facebook',linkedin:'LinkedIn',reddit:'Reddit',nebenan:'nebenan.de',sparkuche:'SparKüche',wedding3d:'Wedding 3D Print',photo:'Photography portfolio',qr:'Wedding flyer QR',kleinanzeigen:'Kleinanzeigen',google:'Google',bing:'Bing','500px':'500px'};
  const sourceKey='cw-utm-source';
  const source=new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
  let channel='';
  if(source&&Object.prototype.hasOwnProperty.call(sourceNames,source)){
    channel=sourceNames[source];
    try{sessionStorage.setItem(sourceKey,source);}catch{}
  }else{
    try{
      const saved=sessionStorage.getItem(sourceKey);
      if(saved&&Object.prototype.hasOwnProperty.call(sourceNames,saved))channel=sourceNames[saved];
    }catch{}
  }
  let referrer=channel;
  if(!referrer&&document.referrer){try{const r=new URL(document.referrer);if(r.origin!==location.origin&&['http:','https:'].includes(r.protocol))referrer=r.origin;}catch{}}
  // Never include query strings, free-form input, full referrer URLs or email addresses.
  window.goatcounter={no_onload:true,path:()=>location.pathname==='/index.html'?'/':location.pathname,referrer};
  function count(data){try{window.goatcounter.count(data);}catch{}}
  function emit(path,title){
    const data={path,title,event:true,referrer};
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
    },
    inquiryFail(kind){
      const kinds=['validation','network','service'];
      emit('inquiry-fail-'+(kinds.includes(kind)?kind:'other'),'Inquiry failed: '+(kinds.includes(kind)?kind:'other'));
    },
    quoteClick(){emit('quote-click','Print quote click');},
    licenseClick(){emit('license-click','Licensing click');},
    calendarClick(){emit('calendar-click-berlin-2027','Berlin 2027 calendar click');},
    checkoutClick(slug){
      const clean=/^[a-z0-9-]+$/i.test(slug||'')?'-'+slug.toLowerCase():'';
      emit('checkout-click'+clean,'Stripe checkout click'+clean);
    },
    orderOpen(slug){
      const clean=/^[a-z0-9-]+$/i.test(slug||'')?'-'+slug.toLowerCase():'';
      emit('print-order-open'+clean,'Print order modal opened'+clean);
    }
  };
  // Conversion clicks (paths only, no personal data).
  document.addEventListener('click',e=>{
    const card=e.target.closest?.('.print-card');
    if(card&&(e.target.closest('.order-trigger')||e.target.tagName==='IMG')){
      window.portfolioAnalytics?.orderOpen(card.id);
    }
    const link=e.target.closest?.('a[href]');
    if(!link)return;
    const href=link.getAttribute('href')||'';
    if(href.includes('/contact.html')&&href.includes('type=print'))window.portfolioAnalytics?.quoteClick();
    else if(href.includes('/contact.html')&&href.includes('type=license'))window.portfolioAnalytics?.licenseClick();
    else if(link.hasAttribute('data-calendar-cta')&&href.startsWith('https://shunwen.gumroad.com/l/berlin-slowly-2027-calendar?'))window.portfolioAnalytics?.calendarClick();
    else if(href.includes('buy.stripe.com')){
      let ref='';
      try{ref=new URL(href,location.origin).searchParams.get('client_reference_id')||'';}catch{}
      window.portfolioAnalytics?.checkoutClick(ref);
    }
  });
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
    const counter=window.goatcounter;
    // The current public count.js serializes location.search as "q", even
    // when the supplied path is clean. Omit it; keep the allowlisted source
    // captured above. Fail closed if a future version cannot be sanitized.
    if(typeof counter?.count!=='function'||typeof counter.get_data!=='function'){queue.length=0;return;}
    const getData=counter.get_data;
    counter.get_data=function(vars){const data=getData.call(this,vars);return {...data,q:''};};
    ready=true;
    count({path:location.pathname==='/index.html'?'/':location.pathname,title:document.title,referrer});
    queue.splice(0).forEach(count);
  });
  const start=()=>{if('requestIdleCallback' in window)requestIdleCallback(()=>document.head.append(script),{timeout:2500});else setTimeout(()=>document.head.append(script),1200);};
  if(document.readyState==='complete')start();else addEventListener('load',start,{once:true});
})();
