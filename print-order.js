(() => {
  const lang = window.CW_MODE?.lang || 'en';
  const t = (en, de, zh) => lang === 'de' ? de : lang === 'zh' ? zh : en;
  const grid = document.getElementById('printGrid');
  const dialog = document.getElementById('printOrder');
  const el = id => document.getElementById(id);
  const title = el('orderTitle'), photo = el('orderImage'), copy = el('copyTitle');
  const size = el('orderSize'), pay = el('payPrint'), code = el('orderCode');
  const frame = el('orderFrame');
  const options = [...document.querySelectorAll('.pricing td[data-checkout]')].map(cell => ({
    framed: cell.cellIndex === 2, size: cell.parentElement.cells[0].textContent.trim(),
    price: cell.textContent.trim(), url: cell.dataset.checkout
  }));
  const cta = t('Buy print','Druck kaufen','购买作品');
  const plain = t('Print only','Nur Druck','无框');
  const wood = t('Wooden frame','Holzrahmen','实木框');
  const copyText = t('Copy title','Titel kopieren','复制标题');
  el('orderClose').ariaLabel = t('Close','Schließen','关闭');
  el('frameLabel').textContent = t('Finish','Ausführung','装框');
  frame.options[0].textContent = plain;
  frame.options[1].textContent = wood;
  el('sizeLabel').textContent = t('Print size','Druckformat','印刷尺寸');
  el('copyHelp').textContent = t('Paste this title into the “Photo title” field at checkout.','Diesen Titel an der Kasse in das Feld „Werktitel“ einfügen.','结账时将下方标题粘贴到「作品标题」栏。');
  el('shipNote').textContent = t('EU shipping included — delivery within the EU only. Production takes 3–6 business days.','Inkl. EU-Versand — Versand nur innerhalb der EU. Herstellung in 3–6 Werktagen.','含欧盟运费，仅配送欧盟境内，制作需 3–6 个工作日。');
  el('orderPreview').textContent=t('Frame preview','Rahmenvorschau','装框预览');
  const cards = [...grid.querySelectorAll('.print-card')];
  let active;
  function refresh() {
    const variant = options[Number(size.value)];
    const url = new URL(variant.url);
    url.searchParams.set('locale', lang);
    url.searchParams.set('client_reference_id', active.id);
    pay.href = url.href;
    pay.textContent = t('Checkout','Zur Kasse','前往结账') + ' · ' + variant.price;
    const preview = new URL(active.querySelector('a[href*="preview.html"]').href);
    preview.searchParams.set('lang',lang);preview.searchParams.set('tier',variant.size.replace(' × ','x').split(' ')[0]);
    el('orderPreview').href = preview.href;
    el('orderPreview').hidden = !variant.framed;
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
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.value);
      copy.textContent = t('Copied','Kopiert','已复制');
    } catch {
      code.focus(); code.select();
      copy.textContent = t('Copy manually','Manuell kopieren','手动复制');
    }
  };
  el('orderClose').onclick = () => dialog.close();
  dialog.onclick = e => { if(e.target === dialog) dialog.close(); };
  function openOrder(card,tier) {
    active = card;
    title.textContent = card.querySelector('h3').textContent;
    photo.src = card.querySelector('img').src;
    photo.alt = title.textContent;
    code.value = card.dataset.title;
    copy.textContent = copyText;
    frame.value = tier ? 'wood' : 'plain';
    formats(['30x45','40x50','50x70'].indexOf(tier));
    dialog.showModal();
  }
  for(const card of cards) {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'button order-trigger';
    btn.textContent = cta + ' · ' + t('from €39','ab 39 €','€39 起');
    btn.setAttribute('aria-haspopup','dialog');
    btn.setAttribute('aria-label',btn.textContent+' — '+card.querySelector('h3').textContent);
    btn.onclick = () => openOrder(card);
    const quote = card.querySelector('a[href*="contact.html"]');
    quote.className = 'feature-button';
    card.querySelector('.feature-actions').append(quote);
    card.querySelector('.feature-actions').before(btn);
    card.querySelector('img').onclick = () => btn.click();
  }
  const params = new URLSearchParams(location.search);
  const selected = cards.find(c => c.id === params.get('buy'));
  if(selected) openOrder(selected,params.get('tier'));
})();