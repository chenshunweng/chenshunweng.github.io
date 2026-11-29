/* Apply the palette before the first paint; visitor's own local time. */
(() => {
  const root = document.documentElement;
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
  const params = new URLSearchParams(location.search);
  const pathLang = /^\/(zh|de)(?:\/|$)/.exec(location.pathname)?.[1];
  const valid = value => ['en','de','zh'].includes(value);
  const requested = params.get('lang');
  const lang = pathLang || (valid(requested) ? requested : (valid(read('cw-language')) ? read('cw-language') : 'en'));
  if (valid(requested) || pathLang) write('cw-language',lang);
  root.lang = lang === 'zh' ? 'zh-Hans' : lang;
  root.dataset.language = lang;
  const apply = () => {
    const setting = read('cw-theme');
    const hour = new Date().getHours();
    root.dataset.theme = setting === 'day' || setting === 'night' ? setting : (hour >= 18 || hour < 7 ? 'night' : 'day');
    root.dataset.themePreference = ['day','night'].includes(setting) ? setting : 'auto';
  };
  apply();
  window.CW_MODE = {lang, setTheme(value) { write('cw-theme',value); apply(); }};
  setInterval(apply,30000);
  addEventListener('focus',apply);
  addEventListener('storage',e=>{if(e.key==='cw-theme')apply();});
})();
