/* Apply the palette before the first paint; visitor's own local time. */
(() => {
  const root = document.documentElement;
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
  const params = new URLSearchParams(location.search);
  const pathLang = /^\/(zh|de)(?:\/|$)/.exec(location.pathname)?.[1];
  const valid = value => ['en','de','zh'].includes(value);
  const requested = params.get('lang');
  // URL is the only authority for page language (canonical/hreflang match).
  // A saved preference never re-languages the current page; on the root
  // path only, it redirects once to that language's directory.
  if (!pathLang && !valid(requested) && location.pathname === '/') {
    const saved = read('cw-language');
    if (valid(saved) && saved !== 'en') { location.replace('/' + saved + '/' + location.search + location.hash); return; }
  }
  // Subpages without a language directory keep the saved preference;
  // only the root (which has /de/ and /zh/ twins) is URL-strict.
  const lang = pathLang || (valid(requested) ? requested
    : (location.pathname === '/' ? 'en' : (valid(read('cw-language')) ? read('cw-language') : 'en')));
  if (valid(requested) || pathLang) write('cw-language',lang);
  root.lang = lang === 'zh' ? 'zh-Hans' : lang;
  root.dataset.language = lang;
  const apply = () => {
    const hour = new Date().getHours();
    root.dataset.theme = hour >= 18 || hour < 7 ? 'night' : 'day';
  };
  apply();
  window.CW_MODE = {lang};
  setInterval(apply,30000);
  addEventListener('focus',apply);
  document.addEventListener('visibilitychange',apply);
})();

/* Discourage native save actions on portfolio photos, including lazy cards.
   Keep image requests, taps, pinch zoom and text selection unchanged. */
(() => {
  const photo = 'img:not([data-allow-download])';
  const link = 'a:has(' + photo + ')';
  const style = document.createElement('style');
  style.textContent = photo + '{-webkit-touch-callout:none;-webkit-user-drag:none;-webkit-user-select:none;user-select:none}' +
    link + '{-webkit-touch-callout:none;-webkit-user-drag:none}' +
    // On touch screens let the containing card or viewer receive the gesture.
    // No touchstart cancellation: scrolling and two-finger zoom stay native.
    '@media (any-pointer:coarse){' +
      'img[src*="photos-v2/"]:not([data-allow-download]),' +
      'img[srcset*="photos-v2/"]:not([data-allow-download]),' +
      'img#lightboxImg:not([data-allow-download]),img.project-image:not([data-allow-download])' +
      '{pointer-events:none!important}' +
      'a:has(img:not([data-allow-download])),.lightbox-main,figure:has(>img:not([data-allow-download])),.photo-wrap' +
      '{-webkit-touch-callout:none!important}' +
    '}';
  document.head.appendChild(style);

  function guardPhoto(event) {
    const target = event.target;
    if (!target.closest || target.closest('input,textarea,[contenteditable], [data-allow-download]')) return;
    const anchor = target.closest('a');
    if (target.closest(photo) || anchor?.querySelector(photo)) event.preventDefault();
  }
  for (const type of ['contextmenu','dragstart']) {
    document.addEventListener(type, guardPhoto, true);
  }
})();
