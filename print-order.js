(() => {
  const lang = window.CW_MODE?.lang || 'en';
  const t = (en, de, zh) => lang === 'de' ? de : lang === 'zh' ? zh : en;
  const grid = document.getElementById('printGrid');
  const dialog = document.getElementById('printOrder');
  const el = id => document.getElementById(id);
  const title = el('orderTitle'), photo = el('orderImage');
  const size = el('orderSize'), pay = el('payPrint');
  const frame = el('orderFrame');
  const options = [...document.querySelectorAll('.pricing td[data-checkout]')].map(cell => ({
    framed: cell.cellIndex === 2, size: cell.parentElement.cells[0].textContent.trim(),
    price: cell.textContent.trim(), url: cell.dataset.checkout
  }));
  const cta = t('Buy print','Druck kaufen','购买作品');
  const plain = t('Print only','Nur Druck','无框');
  const wood = t('Wooden frame','Holzrahmen','实木框');
  el('orderClose').ariaLabel = t('Close','Schließen','关闭');
  el('frameLabel').textContent = t('Finish','Ausführung','装框');
  frame.options[0].textContent = plain;
  frame.options[1].textContent = wood;
  el('sizeLabel').textContent = t('Print size','Druckformat','印刷尺寸');
  el('shipNote').textContent = t('EU shipping included — delivery within the EU only. Production takes 3–6 business days. You may withdraw within 14 days of delivery; damaged or wrong prints are reprinted or refunded.','Inkl. EU-Versand — Versand nur innerhalb der EU. Herstellung in 3–6 Werktagen. Widerruf innerhalb von 14 Tagen nach Lieferung; beschädigte oder falsche Drucke werden neu gedruckt oder erstattet.','含欧盟运费，仅配送欧盟境内，制作需 3–6 个工作日。收货后 14 天内可退货；损坏或印错免费重印或退款。');
  el('orderPreview').textContent=t('Frame preview','Rahmenvorschau','装框预览');
  const cards = [...grid.querySelectorAll('.print-card')];
  // Selected print cards use short slugs; the preview catalog keys works by
  // their exact artwork page path, so carry that identity explicitly.
  const artworkPaths = {
    'islands-and-blue-water':'/photo/coast-coast-28-islands-and-blue-water.html',
    'a-passage-of-light':'/photo/autumn-dscf4214-a-passage-of-light.html',
    'the-venetian-blue-hour':'/photo/night-night-32-the-venetian-blue-hour.html',
    'the-long-avenue':'/photo/berlin-berlin-20-the-long-avenue.html',
    'turquoise-among-the-pines':'/photo/coast-coast-10-turquoise-among-the-pines.html',
    'a-thousand-glimmers':'/photo/nature-ee4681ac642c-a-thousand-glimmers.html',
    'rails-into-the-mist':'/photo/autumn-dscf4248-rails-into-the-mist.html',
    'the-danube-at-blue-hour':'/photo/europe-35fc8cb5b503-the-danube-at-blue-hour.html',
    'sculpted-by-the-desert':'/photo/gulf-dscf9715-sculpted-by-the-desert.html',
    'a-pink-horizon':'/photo/berlin-berlin-22-a-pink-horizon.html',
    'a-village-aglow':'/photo/china-dscf0904-a-village-aglow.html'
  };
  let active;
  function refresh() {
    const variant = options[Number(size.value)];
    const url = new URL(variant.url);
    url.searchParams.set('locale', lang);
    url.searchParams.set('client_reference_id', active.id);
    pay.href = url.href;
    pay.textContent = t('Checkout','Zur Kasse','前往结账') + ' · ' + variant.price;
    const preview = new URL('/preview.html', location.href);
    preview.searchParams.set('art', artworkPaths[active.id] || '/photo/' + active.id + '.html');
    preview.searchParams.set('lang',lang);
    const tier = variant.size.replace(' × ','x').split(' ')[0];
    preview.searchParams.set('tier', tier === '30x40' ? '30x45' : tier);
    el('orderPreview').href = preview.href;
    el('orderPreview').hidden = false;
  }
  function formats(index = 0) {
    size.replaceChildren();
    options.forEach((v,i) => {
      if (v.framed === (frame.value === 'wood')) size.add(new Option(v.size + ' · ' + v.price, String(i)));
    });
    size.selectedIndex = Math.max(0, Math.min(index,size.length-1));
    refresh();
  }
  frame.onchange = () => formats(size.selectedIndex);
  size.onchange = refresh;
  let lastFocus = null;
  el('orderClose').onclick = () => dialog.close();
  dialog.addEventListener('close', () => { lastFocus?.focus?.(); });
  dialog.onclick = e => { if(e.target === dialog) dialog.close(); };
  function openOrder(card,tier) {
    active = card;
    title.textContent = card.querySelector('h3').textContent;
    photo.src = card.querySelector('img').src;
    photo.alt = title.textContent;
    openDialog(tier);
  }
  function openOrderData(data,tier) {
    active = {id:data.slug};
    title.textContent = data.title;
    photo.src = data.thumb || data.src;
    photo.alt = data.title;
    openDialog(tier);
  }
  function openDialog(tier) {
    frame.value = tier ? 'wood' : 'plain';
    formats(['30x45','40x50','50x70'].indexOf(tier));
    lastFocus = document.activeElement;
    if(!dialog.open) dialog.showModal();
    el('orderClose').focus();
  }

  // Bundle guard: packs exclude The Long Avenue. Stripe title fields are free
  // text, so confirm the rule before checkout and state the remedy up front.
  if(!window.__cwBundleGuard){
    window.__cwBundleGuard = true;
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href*="buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09"],a[href*="buy.stripe.com/fZudR98O90bx7f57UcbjW0a"]');
      if(!a) return;
      const lang = window.CW_MODE?.lang || document.documentElement.lang || 'en';
      const msg = lang === 'de'
        ? 'Die Pakete enthalten The Long Avenue nicht. Bitte geben Sie beim Kauf nur andere Fototitel an. Wird The Long Avenue doch angegeben, pausiert die Lieferung und Sie können den Titel tauschen oder das Paket vor der Lieferung erstattet bekommen. Weiter zum Kauf?'
        : lang === 'zh'
        ? '套装不含 The Long Avenue。结账时请只填其他照片标题。若误填主推图，交付会先暂停，您可换一张标题，或在交付前退掉整个套装。继续结账吗？'
        : 'The packs do not include The Long Avenue. Please enter other photo titles at checkout. If The Long Avenue is entered, delivery pauses and you can swap the title or have the pack refunded before delivery. Continue to checkout?';
      if(!window.confirm(msg)) e.preventDefault();
    });
  }

  for(const card of cards) {
    const hero = card.id === 'the-long-avenue';
    const staticRow = card.querySelector('.card-buy-row');
    if(staticRow) {
      // Quiet prints cards carry only the Buy print action. Download and
      // bundle live once in the pricing area, so both may be absent here.
      const dl = staticRow.querySelector('.download-trigger');
      if(dl) {
        const dlUrl = new URL(dl.href); dlUrl.searchParams.set('locale', lang); dl.href = dlUrl.href;
        dl.textContent = t('Download JPEG','JPEG herunterladen','下载 JPEG') + ' · ' + (hero ? '€12.90' : '€6.90');
      }
      const btn = staticRow.querySelector('.order-trigger');
      if(btn) {
        btn.textContent = cta + ' · ' + t('from €39','ab 39 €','€39 起');
        btn.setAttribute('aria-label',btn.textContent+' — '+card.querySelector('h3').textContent);
        const tier = new URL(btn.href, location.href).searchParams.get('tier');
        btn.onclick = e => { e.preventDefault(); openOrder(card, tier); };
        card.querySelector('img').onclick = () => btn.click();
      }
      const bundle = card.querySelector('.bundle-link');
      if(bundle && hero) bundle.remove();
      else if(bundle) {
        bundle.href = 'https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale=' + lang;
        bundle.textContent = t('3 for €14.90','3 für 14,90 €','3 张 €14.90');
      }
      continue;
    }
    const dl = document.createElement('a');
    dl.className = 'button download-trigger';
    const dlUrl = new URL(hero ? 'https://buy.stripe.com/4gMaEX4xTgavczpfmEbjW07' : 'https://buy.stripe.com/cNi9ATe8tf6rarh6Q8bjW08');
    dlUrl.searchParams.set('locale', lang);
    dlUrl.searchParams.set('client_reference_id', card.id);
    dl.href = dlUrl.href;
    dl.textContent = t('Download JPEG','JPEG herunterladen','下载 JPEG') + ' · ' + (hero ? '€12.90' : '€6.90');
    dl.setAttribute('aria-label',dl.textContent+' — '+card.querySelector('h3').textContent);
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'button order-trigger';
    btn.textContent = cta + ' · ' + t('from €39','ab 39 €','€39 起');
    btn.setAttribute('aria-haspopup','dialog');
    btn.setAttribute('aria-label',btn.textContent+' — '+card.querySelector('h3').textContent);
    btn.onclick = () => openOrder(card);
    const row = document.createElement('div');
    row.className = 'card-buy-row';
    const bundle = document.createElement('a');
    bundle.className = 'bundle-link';
    bundle.href = 'https://buy.stripe.com/8x2aEXe8t1fB8j95M4bjW09?locale=' + lang;
    bundle.textContent = t('3 for €14.90','3 für 14,90 €','3 张 €14.90');
    row.append(dl, btn);
    const quote = card.querySelector('a[href*="contact.html"]');
    quote.className = 'feature-button';
    if(!hero) card.querySelector('.feature-actions').prepend(bundle);
    card.querySelector('.feature-actions').append(quote);
    card.querySelector('.feature-actions').before(row);
    card.querySelector('img').onclick = () => btn.click();
  }
  const params = new URLSearchParams(location.search);
  const requested = params.get('buy');
  const selected = cards.find(c => c.id === requested);
  // A retired print must never turn into a different artwork at preview or checkout.
  const retired = ['a-peacock-in-profile','wild-e3d4724eca9c-a-peacock-in-profile'].includes(requested);
  if(retired || requested === 'coast-lindos-pano-the-bay-below-the-white-village') {
    const original = retired ? 'A Peacock in Profile' : 'The Bay Below the White Village';
    const note = document.createElement('aside');
    note.className = 'feature-actions';
    note.dataset.noLocalize = '';
    note.setAttribute('role','status');
    const copy = document.createElement('p');
    copy.textContent = original + ' · ' + (retired
      ? t('No longer available for direct purchase.','Nicht mehr direkt erhältlich.','已下架，无法直接购买。')
      : t('Panorama prints are quoted individually.','Panoramadrucke auf Anfrage.','全景作品单独报价。'));
    const ask = document.createElement('a');
    ask.className = 'button';
    ask.textContent = t('Ask about this print','Diesen Druck anfragen','咨询这张作品');
    ask.href = '/contact.html?type=print&photo=' + encodeURIComponent(original) + '&lang=' + lang;
    note.append(copy,ask);
    (document.querySelector('main .intro') || grid).before(note);
  } else if(selected) openOrder(selected,params.get('tier'));
  else if(requested) {
    fetch('/artwork-catalog.json?v=20261216-curated').then(r=>r.ok?r.json():Promise.reject()).then(list=>{
      const work=list.find(w=>w.path==='/photo/'+requested+'.html');
      if(work) openOrderData({slug:requested,title:work.title,thumb:work.thumb,src:work.src},params.get('tier'));
    }).catch(()=>{});
  }
})();