#!/usr/bin/env node
/*
 * check-i18n.mjs — localisation regression guard for chenshunweng.com
 *
 * Run after ANY copy change, before pushing:
 *   node tools/check-i18n.mjs
 * Exit code 0 = clean, 1 = failures listed. No dependencies; reads files as
 * text only and never executes site code.
 *
 * What it enforces (each rule exists because it broke in production):
 *  1. Dictionary integrity — every en|zh|de row complete, trimmed, unique.
 *  2. Single source of truth — CW_LOCALES lives only in site-locales.js,
 *     CW_PHOTO_LOCALES only in photo-locales.js, the translate engine only
 *     in site-experience.js; gallery-bundle.js must not embed copies.
 *  3. Loading contract — every page loads site-mode, then both locale
 *     files, then site-experience (before gallery-bundle when present),
 *     and every page + generator script references the same ?v= versions.
 *  4. Coverage — every visible string (HTML text nodes, placeholder /
 *     aria-label / title / alt attributes, <title>, photo & collection
 *     data, JS UI literals) must translate with zero English residue in
 *     zh and de. A page paragraph edited without updating its dictionary
 *     key fails here (the prints/licensing paragraph incidents).
 *  5. Named regression cases — the prints and licensing paragraphs must
 *     render fully translated.
 *
 * Intentionally out of scope: <meta> descriptions and JSON-LD (SEO
 * metadata the runtime engine does not localise; /zh/ and /de/ carry
 * their own), URLs, and file paths.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const fail = (section, where, detail) => failures.push({ section, where, detail });
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const list = (dir, ext) => {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) return [];
  return readdirSync(abs).filter((f) => f.endsWith(ext)).sort().map((f) => (dir ? `${dir}/${f}` : f));
};

/* ------------------------------------------------------------------ */
/* Whitelists (every entry needs a reason)                             */
/* ------------------------------------------------------------------ */
// Latin phrases/words allowed to remain in Chinese output.
const ZH_OK_PHRASES = [
  'Chenshun Weng', // brand name, Latin in all languages
  '@jthan_weng', // Instagram handle
  'Instagram', // platform name
  'Fujifilm', // camera brand (proper noun)
  'Formspree', // form service name (proper noun)
  'GoatCounter', // analytics service name (proper noun)
  'Do Not Track', // browser signal name (proper noun)
  'Global Privacy Control', // browser signal name (proper noun)
];
const ZH_OK_WORDS = new Set([
  'cm', 'mm', // units
  'eu', // appears in de text; zh uses 欧盟 but "EU" is acceptable in addresses
  'en', 'de', // language codes in the language switcher
  'pdf', // file format
  'x-t5', 'x-t10', // camera models (proper nouns)
  'ip', 'cookie', // technical loanwords used in the zh privacy text
  'chenshun', 'weng', // brand name split across <br> text nodes
  'ustg', 'ddg', 'mstv', // German statute abbreviations kept in zh legal text
  'github', 'pages', // hosting provider name in zh privacy text
]);
// Dictionary rows whose German legitimately equals the English (proper nouns).
const DE_IDENTICAL_OK = new Set([
  // Place names identical in German:
  'Berlin', 'Zhangjiajie', 'Furong', 'Suzhou', 'Jiangnan', 'Barcelona',
  'Budapest', 'Dresden', 'Hamburg', 'China', 'Potsdam', 'Doha',
  'Bratislava', 'Toulouse', 'Amsterdam', 'Oxford', 'London', 'EU',
  'Buckingham Palace', 'Big Ben', 'Tower Bridge',
  'Chenshun Weng', // brand name
  'Instagram', // platform name
  'Fujifilm', // camera brand
  'Impressum', 'Hosting', // German legal/loan words identical to the English key
]);
// Dictionary rows whose Chinese legitimately equals the English.
const ZH_IDENTICAL_OK = new Set([
  'Chenshun Weng', // brand name
  'Instagram', // platform name
  'Fujifilm', // camera brand
]);
// Distinctive English words that must not survive in German output.
// (German look-alikes such as "in" are deliberately excluded.)
const EN_STOPWORDS = new Set(('the and with your you please this that from about full view saved collection collections photograph photographs request license discover related works empty matching jump find close previous next navigation viewer loading refresh could loaded written before payment final price prices shipping business days damaged reprinted refunded starting confirmed premium matte paper shipped within takes quoted individually exclusivity prominence circulation territory duration licence license fees fee image images artwork artworks inquiry send message email valid enter check marked fields try again connection failed service returned error later kept thank received usually reply confirm quote after receive on request framed only size sizes framed solid wood plexiglass choose size framing options delivery policy read').split(' '));

/* ------------------------------------------------------------------ */
/* 1. Dictionaries                                                     */
/* ------------------------------------------------------------------ */
function parseDict(file, varName) {
  const src = read(file);
  const m = src.match(new RegExp(`window\\.${varName} = \`([\\s\\S]*?)\`;`));
  if (!m) { fail('dictionary', file, `${varName} template literal not found`); return new Map(); }
  const map = new Map();
  m[1].split('\n').forEach((line, i) => {
    if (!line.trim()) return;
    const parts = line.split('|');
    if (parts.length !== 3) { fail('dictionary', `${file}:${i + 2}`, `row must have exactly en|zh|de: ${line.slice(0, 80)}`); return; }
    const [en, zh, de] = parts;
    if (parts.some((p) => p !== p.trim() || !p.trim())) fail('dictionary', `${file}:${i + 2}`, `row parts must be non-empty and trimmed: ${line.slice(0, 80)}`);
    const key = en.toLowerCase();
    if (map.has(key)) fail('dictionary', `${file}:${i + 2}`, `duplicate key: ${en}`);
    if (zh === en && !ZH_IDENTICAL_OK.has(en)) fail('dictionary', `${file}:${i + 2}`, `zh equals en (untranslated?): ${en}`);
    if (de === en && !DE_IDENTICAL_OK.has(en)) fail('dictionary', `${file}:${i + 2}`, `de equals en (untranslated?): ${en}`);
    map.set(key, { en, zh, de });
  });
  return map;
}
const siteDict = parseDict('site-locales.js', 'CW_LOCALES');
const photoDict = parseDict('photo-locales.js', 'CW_PHOTO_LOCALES');
const dict = new Map([...siteDict, ...photoDict]);
for (const [k, v] of photoDict) {
  if (siteDict.has(k) && (siteDict.get(k).zh !== v.zh || siteDict.get(k).de !== v.de)) {
    fail('dictionary', 'photo-locales.js', `key also in site-locales.js with different translation: ${v.en}`);
  }
}

/* ------------------------------------------------------------------ */
/* Translate replica — mirrors site-experience.js. Section 6 asserts   */
/* the engine still contains every pattern mirrored here.              */
/* ------------------------------------------------------------------ */
const PATTERN_MARKERS = [
  'photographic series', 'selected photographs', 'saved artworks',
  'Previous|Next', 'Framed: approx', 'Print only €',
  'Photography by Chenshun Weng', 'Photo by Chenshun Weng', 'collections$',
];
function makeTranslate(lang) {
  const zh = lang === 'zh', de = lang === 'de';
  const choice = (en, cn, german) => (zh ? cn : de ? german : en);
  function translate(raw) {
    if (lang === 'en' || !raw) return raw;
    const s = String(raw).trim().replace(/\s+/g, ' ');
    if (!s) return raw;
    let out = dict.get(s.toLowerCase())?.[zh ? 'zh' : 'de'];
    if (!out && s.endsWith('.')) {
      const base = dict.get(s.slice(0, -1).toLowerCase())?.[zh ? 'zh' : 'de'];
      if (base) out = base + (zh ? '。' : '.');
    }
    if (!out) {
      let m;
      if ((m = s.match(/^(\d+) photographic series · (\d+) photographs$/i))) out = choice(s, `${m[1]} 个摄影专题 · ${m[2]} 张作品`, `${m[1]} Bildserien · ${m[2]} Fotografien`);
      else if ((m = s.match(/^(\d+) selected photographs$/i))) out = choice(s, `${m[1]} 张精选作品`, `${m[1]} ausgewählte Fotografien`);
      else if ((m = s.match(/^(\d+) photographs$/i))) out = choice(s, `${m[1]} 张作品`, `${m[1]} Fotografien`);
      else if ((m = s.match(/^(\d+) \/ (\d+) collections$/i))) out = choice(s, `${m[1]} / ${m[2]} 个专题`, `${m[1]} / ${m[2]} Serien`);
      else if ((m = s.match(/^Saved \((\d+)\)$/i))) out = choice(s, `收藏 (${m[1]})`, `Merkliste (${m[1]})`);
      else if ((m = s.match(/^(\d+) saved artworks?$/i))) out = choice(s, `已收藏 ${m[1]} 张作品`, `${m[1]} gemerkte${m[1] === '1' ? 's' : ''} Werk${m[1] === '1' ? '' : 'e'}`);
      else if ((m = s.match(/^(Previous|Next): (.+)$/i))) out = choice(s, (m[1] === 'Previous' ? '上一张：' : '下一张：') + translate(m[2]), (m[1] === 'Previous' ? 'Zurück: ' : 'Weiter: ') + translate(m[2]));
      else if ((m = s.match(/^Image: (.+) cm · Framed: approx\. (.+) cm$/))) out = choice(s, `画面：${m[1]} cm · 装裱后：约 ${m[2]} cm`, `Bild: ${m[1]} cm · Gerahmt: ca. ${m[2]} cm`);
      else if ((m = s.match(/^Print only €(\d+) · Framed €(\d+) — final price confirmed in writing before payment\.$/))) out = choice(s, `仅印刷品 €${m[1]} · 带框 €${m[2]}——最终价格在付款前书面确认。`, `Nur Druck €${m[1]} · Gerahmt €${m[2]} — der endgültige Preis wird vor der Zahlung schriftlich bestätigt.`);
      else if ((m = s.match(/^(.+) · Photography by Chenshun Weng$/i))) out = choice(s, `${translate(m[1])} · 摄影：Chenshun Weng`, `${translate(m[1])} · Foto: Chenshun Weng`);
      else if ((m = s.match(/^Photo by Chenshun Weng$/i))) out = choice(s, '摄影：Chenshun Weng', 'Foto: Chenshun Weng');
      else if (s.includes(' · ') || s.includes(' — ') || s.includes(' | ')) {
        out = s.split(/( · | — | \| )/ ).map((part, i) => (i % 2 ? part : translate(part))).join('');
      }
    }
    if (!out || out === s) return raw;
    return String(raw).replace(/\S[\s\S]*\S|\S/, out);
  }
  return translate;
}
const translateZh = makeTranslate('zh');
const translateDe = makeTranslate('de');

/* ------------------------------------------------------------------ */
/* Residue detection                                                   */
/* ------------------------------------------------------------------ */
function stripAllowed(s) {
  let out = String(s)
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, ' ')
    .replace(/@[\w.]+/g, ' ');
  for (const p of ZH_OK_PHRASES) out = out.split(p).join(' ');
  return out;
}
function residueZh(s) {
  const words = stripAllowed(s).match(/[A-Za-z]{2,}[A-Za-z'’-]*/g) || []; // 1-letter fragments (§ 44b) are not residue
  return [...new Set(words.filter((w) => !ZH_OK_WORDS.has(w.toLowerCase())))];
}
function residueDe(s) {
  const words = stripAllowed(s).toLowerCase().match(/[a-z][a-z'’-]*/g) || [];
  return [...new Set(words.filter((w) => EN_STOPWORDS.has(w)))];
}
function checkString(where, raw, { prelocalized = null } = {}) {
  const s = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (!s || !/[A-Za-z]/.test(s)) return;
  if (/^https?:\/\//.test(s) || /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(s)) return;
  if (prelocalized === 'zh') {
    const r = residueZh(translateZh(s));
    if (r.length) fail('residue-zh', where, `"${s.slice(0, 90)}" → English left: ${r.join(', ')}`);
    return;
  }
  if (prelocalized === 'de') {
    const r = residueDe(translateDe(s));
    if (r.length) fail('residue-de', where, `"${s.slice(0, 90)}" → English left: ${r.join(', ')}`);
    return;
  }
  const rz = residueZh(translateZh(s));
  if (rz.length) fail('coverage-zh', where, `"${s.slice(0, 90)}" → English left: ${rz.join(', ')}`);
  const rd = residueDe(translateDe(s));
  if (rd.length) fail('coverage-de', where, `"${s.slice(0, 90)}" → English left: ${rd.join(', ')}`);
  // A multi-word English string the engine leaves untouched is a miss even
  // when its words are not on the stopword list.
  if (s.split(' ').length >= 3 && translateDe(s).trim() === s && /[a-z]{3,}/.test(s)) {
    const parts = s.split(/ · | — | \| /).map((x) => x.trim());
    const covered = parts.every((x) => !/[A-Za-z]/.test(x) || dict.has(x.toLowerCase()) || ZH_OK_PHRASES.includes(x));
    if (!covered && !rz.length) fail('coverage-de', where, `"${s.slice(0, 90)}" → not translated at all`);
  }
}

/* ------------------------------------------------------------------ */
/* HTML extraction (text-only tokenizer)                               */
/* ------------------------------------------------------------------ */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const SKIP_TAGS = new Set(['script', 'style', 'noscript', 'textarea']);
function unescapeHtml(s) {
  return String(s)
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function parseAttrs(tagText) {
  const attrs = {};
  const re = /([a-zA-Z-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  const body = tagText.replace(/^<\/?[a-zA-Z][a-zA-Z0-9-]*/, '');
  while ((m = re.exec(body))) attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return attrs;
}
function extractHtml(html) {
  const strings = []; // {kind, value}
  const scripts = [];
  const stack = [];
  const tokenRe = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+/gi;
  let m;
  const skipped = () => stack.some((f) => f.skip);
  while ((m = tokenRe.exec(html))) {
    const tok = m[0];
    if (tok.startsWith('<!--') || /^<!doctype/i.test(tok)) continue;
    if (tok.startsWith('</')) {
      const name = tok.slice(2, -1).trim().toLowerCase();
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i].tag === name) { stack.length = i; break; }
      continue;
    }
    if (tok.startsWith('<')) {
      const name = (tok.match(/^<([a-zA-Z][a-zA-Z0-9-]*)/) || [])[1]?.toLowerCase();
      if (!name) continue;
      const attrs = parseAttrs(tok);
      const selfClose = VOID.has(name) || /\/>$/.test(tok);
      const skip = SKIP_TAGS.has(name) || 'data-no-localize' in attrs || (attrs.class || '').split(/\s+/).includes('site-preferences')
        || (name === 'a' && 'lang' in attrs); // language-name links are intentionally in their own language
      if (name === 'script' && (attrs.src || attrs['data-inline'])) scripts.push(attrs.src || attrs['data-inline']);
      const inSkip = skipped();
      if (!inSkip) {
        for (const a of ['placeholder', 'aria-label', 'title', 'alt']) {
          if (attrs[a]) strings.push({ kind: a, value: unescapeHtml(attrs[a]) });
        }
        if (name === 'input' && ['submit', 'button', 'reset'].includes((attrs.type || '').toLowerCase()) && attrs.value) {
          strings.push({ kind: 'input-value', value: unescapeHtml(attrs.value) });
        }
      } else if (name === 'textarea' && attrs.placeholder) {
        strings.push({ kind: 'placeholder', value: unescapeHtml(attrs.placeholder) });
      }
      if (!selfClose) stack.push({ tag: name, skip });
      continue;
    }
    if (!skipped()) {
      const v = unescapeHtml(tok);
      if (v.trim()) strings.push({ kind: stack.some((f) => f.tag === 'title') ? 'title' : 'text', value: v });
    }
  }
  return { strings, scripts };
}

/* ------------------------------------------------------------------ */
/* 2+3. Single source + loading contract                               */
/* ------------------------------------------------------------------ */
const JS_FILES = list('', '.js');
for (const f of JS_FILES) {
  const src = read(f);
  if (/window\.CW_LOCALES\s*=/.test(src) && f !== 'site-locales.js') fail('single-source', f, 'defines CW_LOCALES outside site-locales.js');
  if (/window\.CW_PHOTO_LOCALES\s*=/.test(src) && f !== 'photo-locales.js') fail('single-source', f, 'defines CW_PHOTO_LOCALES outside photo-locales.js');
  if (/window\.CW_TRANSLATE\s*=/.test(src) && f !== 'site-experience.js') fail('single-source', f, 'defines CW_TRANSLATE outside site-experience.js');
  if (f === 'gallery-bundle.js' && /function translate\(/.test(src)) fail('single-source', f, 'embeds a duplicate translate engine');
}
const ASSETS = ['site-mode.js', 'site-locales.js', 'photo-locales.js', 'site-experience.js', 'gallery-bundle.js'];
const versions = new Map(ASSETS.map((a) => [a, new Map()]));
const HTML_FILES = [...list('', '.html'), ...list('photo', '.html'), ...list('zh', '.html'), ...list('de', '.html')].filter(f => {
  // A retired artwork is a static local redirect, not a localised content page.
  if (!f.startsWith('photo/')) return true;
  const src = read(f);
  const target = src.match(/<meta http-equiv="refresh" content="0;url=(\/photo\/[a-z0-9-]+\.html)">/)?.[1];
  return !target || !existsSync(join(ROOT, target.slice(1))) ||
    !src.includes('rel="canonical" href="https://www.chenshunweng.com' + target + '"') ||
    !src.includes('location.replace("' + target + '"+location.search+location.hash)');
});
const pageScripts = new Map();
for (const f of HTML_FILES) {
  const { scripts } = extractHtml(read(f));
  pageScripts.set(f, scripts);
  const idx = (a) => scripts.findIndex((s) => s.includes('/' + a) || s.startsWith(a));
  for (const s of scripts) {
    for (const a of ASSETS) {
      if (s.includes(a)) {
        const v = (s.match(/[?&]v=([^&]+)/) || [])[1] || '(none)';
        if (!versions.get(a).has(v)) versions.get(a).set(v, []);
        versions.get(a).get(v).push(f);
      }
    }
  }
  for (const need of ['site-mode.js', 'site-locales.js', 'photo-locales.js', 'site-experience.js']) {
    if (idx(need) < 0) fail('loading', f, `missing ${need}`);
  }
  if (idx('site-mode.js') > idx('site-experience.js') && idx('site-experience.js') >= 0) fail('loading', f, 'site-mode.js must load before site-experience.js');
  if (idx('site-locales.js') > idx('site-experience.js') || idx('photo-locales.js') > idx('site-experience.js')) fail('loading', f, 'locale files must load before site-experience.js');
  if (idx('gallery-bundle.js') >= 0 && idx('site-experience.js') > idx('gallery-bundle.js')) fail('loading', f, 'site-experience.js must load before gallery-bundle.js');
}
for (const [a, vs] of versions) {
  if (vs.size > 1) fail('versions', a, `mixed ?v= across pages: ${[...vs.entries()].map(([v, fs]) => `${v} (${fs.length} pages)`).join(', ')}`);
}
// Generator scripts must emit the same versions as the pages.
for (const f of list('scripts', '.py')) {
  const src = read(f);
  for (const a of ASSETS) {
    const re = new RegExp(a.replace('.', '\\.') + '\\?v=([0-9A-Za-z-]+)', 'g');
    let m;
    while ((m = re.exec(src))) {
      const pageV = [...versions.get(a).keys()];
      if (pageV.length === 1 && m[1] !== pageV[0]) fail('versions', f, `${a}?v=${m[1]} but pages use ?v=${pageV[0]}`);
    }
  }
}

/* ------------------------------------------------------------------ */
/* 4a. HTML coverage                                                   */
/* ------------------------------------------------------------------ */
const seenStrings = new Map(); // value -> first where
for (const f of HTML_FILES) {
  const pre = f.startsWith('zh/') ? 'zh' : f.startsWith('de/') ? 'de' : null;
  const { strings } = extractHtml(read(f));
  for (const { kind, value } of strings) {
    const v = value.replace(/\s+/g, ' ').trim();
    if (!v) continue;
    if (kind === 'input-value') { fail('coverage', f, `input value="${v}" is a visible label the engine does not localise`); continue; }
    const key = `${pre || ''}|${v}`;
    if (seenStrings.has(key)) continue;
    seenStrings.set(key, f);
    checkString(`${f} [${kind}]`, v, { prelocalized: pre });
  }
}

/* ------------------------------------------------------------------ */
/* 4b. Data coverage (collections, photos, catalog)                    */
/* ------------------------------------------------------------------ */
function parseJsArray(file, splitOn) {
  const src = read(file);
  const i = src.indexOf(splitOn);
  if (i < 0) { fail('data', file, `array marker ${splitOn} not found`); return []; }
  const rest = src.slice(i + splitOn.length).trim();
  let depth = 0, inStr = false, esc = false, end = -1;
  for (let k = 0; k < rest.length; k++) {
    const c = rest[k];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = k + 1; break; } }
  }
  try { return JSON.parse(rest.slice(0, end)); }
  catch (e) { fail('data', file, `JSON parse failed: ${e.message}`); return []; }
}
const volumes = parseJsArray('archive-data.js', '=');
const volumeTitle = new Map();
for (const v of volumes) {
  volumeTitle.set(v.id, v.title);
  checkString(`archive-data.js [${v.id} title]`, v.title);
  checkString(`archive-data.js [${v.id} subtitle]`, v.subtitle);
  checkString(`archive-data.js [${v.id} note]`, v.note);
}
function checkPhoto(where, p, collectionTitle) {
  checkString(`${where} [title]`, p.title);
  if (p.location) checkString(`${where} [location]`, p.location);
  checkString(`${where} [alt]`, `${p.title} — ${p.location || collectionTitle} | Chenshun Weng Photography`);
  checkString(`${where} [caption]`, `${p.location || collectionTitle} · Photography by Chenshun Weng`);
}
for (const f of JS_FILES.filter((x) => /^volume-.*\.js$/.test(x))) {
  const id = f.replace(/^volume-/, '').replace(/(-additions)?\.js$/, '');
  for (const p of parseJsArray(f, ']=')) checkPhoto(`${f} [${p.id}]`, p, volumeTitle.get(id) || '');
}
for (const p of parseJsArray('editorial-data.js', '=')) checkPhoto(`editorial-data.js [${p.id}]`, p, volumeTitle.get(p.volume) || '');
try {
  for (const p of JSON.parse(read('artwork-catalog.json'))) {
    checkString(`artwork-catalog.json [${p.path} title]`, p.title);
    if (p.location) checkString(`artwork-catalog.json [${p.path} location]`, p.location);
    checkString(`artwork-catalog.json [${p.path} collection]`, p.collection);
  }
} catch (e) { fail('data', 'artwork-catalog.json', e.message); }

/* ------------------------------------------------------------------ */
/* 4c. JS UI literals                                                  */
/* ------------------------------------------------------------------ */
function extractLiterals(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 2; continue; }
    if (c === "'" || c === '"' || c === '`') {
      const quote = c; let j = i + 1; let val = '';
      while (j < src.length) {
        if (src[j] === '\\') { val += src[j + 1] === 'n' ? '\n' : src[j + 1]; j += 2; continue; }
        if (quote === '`' && src[j] === '$' && src[j + 1] === '{') {
          let depth = 1; let k = j + 2; let expr = '';
          while (k < src.length && depth) { if (src[k] === '{') depth++; if (src[k] === '}') depth--; if (depth) expr += src[k]; k++; }
          val += '${' + expr + '}'; j = k; continue;
        }
        if (src[j] === quote) break;
        val += src[j]; j++;
      }
      out.push({ value: val, pos: i, end: j + 1, before: src.slice(Math.max(0, i - 90), i) });
      i = j + 1; continue;
    }
    i++;
  }
  return out;
}
const SAMPLE_TITLE = [...photoDict.values()][0]?.en || 'Berlin';
function sampleTemplate(v) {
  return v.replace(/\$\{([^}]*)\}/g, (_, expr) => {
    if (/title/i.test(expr)) return SAMPLE_TITLE;
    if (/location/i.test(expr)) return 'Berlin';
    return '3'; // counts, sizes, prices and other numeric interpolations
  });
}
const NON_UI = [
  /:\/\//, /^\//, /^\./, /^#/, /^\[/, /\{[^}]*:[^}]*\}/, /px|vw|vh|svh|rem|em\b/,
  /cubic|translate|scale|rotate|opacity|transform/, /max-width|min-width|prefers-/,
  /querySelector|closest|matches|addEventListener/, /\.(html|js|css|webp|jpg|json|xml)/,
  /^(GET|POST|application|text)\//, /^\d{4}-\d{2}/, /cw-|data-|aria-|role=/,
  /@media/, /:has\(/, / > /, /^[a-z]+(, [a-z]+)+$/, /^[a-z0-9.-]+\.[a-z]{2,}$/, /-\d+$/,
  /[?&][a-z]+=/, /^\$/, /^--/,
];
// DOM/attribute identifiers and internal tokens, not copy:
const NON_UI_TOKENS = new Set(['div','span','strong','nav','summary','title','placeholder','src','srcset','href','hidden','lazy','textarea','living','bedroom','studio','service','validation','network','zh','zh-hans','en','de','true','false','click','change','input','submit','keydown','resize','scroll','load','error','warm','framed','print-only','black','white','oak','print','license','photo','summary','details','cqw','http:','https:','id']);
function looksUi({ value, before }) {
  const v = value.trim();
  if (!/[A-Za-z]/.test(v)) return false;
  if (NON_UI.some((re) => re.test(v))) return false;
  if (NON_UI_TOKENS.has(v.toLowerCase())) return false;
  if (/new Error\($/.test(before.trimEnd())) return false; // internal error, mapped to localised UI text
  if (/\.loading\s*=$|className\s*=$|\.dataset\.[a-zA-Z]+\s*=$/.test(before.trimEnd())) return false;
  if (v.includes('[') && v.includes(']')) return false; // selector
  if (/\bt\($/.test(before.trimEnd())) return false; // translation-table key, not copy
  if (/^[a-z0-9_-]+$/i.test(v)) {
    if (v.includes('-') && v === v.toLowerCase()) return /textContent|innerHTML|aria-label|placeholder/.test(before.slice(-30));
    return /textContent|innerHTML|aria-label|placeholder|setAttribute|new Option|summary|label|title\s*=|alt\s*=/.test(before);
  }
  if (/^[\w-]+(\s+[\w-]+)*$/.test(v) && /(class|className|closest|querySelector|matches|dataset)/.test(before)) return false;
  return true;
}
function checkJsLiteral(file, lit) {
  if (/\bemit\($/.test(lit.before.trimEnd()) || /\bemit\([^)]*$/.test(lit.before)) return; // analytics event label, not UI
  let v = sampleTemplate(lit.value).replace(/\s+/g, ' ').trim();
  if (!v) return;
  if (/^\d+ [a-z%]+$/.test(v)) return; // CSS unit value
  if (NON_UI.some((re) => re.test(v)) || NON_UI_TOKENS.has(v.toLowerCase())) return;
  if (/^ /.test(lit.value)) {
    // Suffix fragment appended to a base string at runtime: pass when a
    // dictionary key exists for the composed string.
    const frag = v;
    const composed = [...dict.values()].some((d) => d.en.endsWith(frag));
    if (composed) return;
    fail('coverage', `${file} [js-suffix]`, `no dictionary key ends with suffix "${frag.slice(0, 60)}"`);
    return;
  }
  if (/[\u4e00-\u9fff]/.test(v)) { // Chinese literal: must be residue-free Chinese
    const r = residueZh(v.replace(/\{[a-z]\}/g, '€3'));
    if (r.length) fail('js-zh', file, `"${v.slice(0, 90)}" → English left: ${r.join(', ')}`);
    return;
  }
  if (/[äöüß]|\b(Ich|und|mit|für|ohne|gern|Angebot|Ihre|Bitte|wird|werden)\b/.test(v)) {
    const r = residueDe(v.replace(/\{[a-z]\}/g, '€3'));
    if (r.length) fail('js-de', file, `"${v.slice(0, 90)}" → English left: ${r.join(', ')}`);
    return;
  }
  if (v.includes('<')) {
    for (const { kind, value } of extractHtml(v).strings) checkString(`${file} [js-html ${kind}]`, value);
    return;
  }
  checkString(`${file} [js]`, v);
}
// analytics.js is excluded: it only sends event labels, no visible UI copy.
for (const f of ['business.js', 'artwork-features.js', 'gallery-enhancements.js', 'gallery-core.js', 'gallery-bundle.js', 'site-experience.js', 'site-mode.js']) {
  if (!existsSync(join(ROOT, f))) continue;
  const src = read(f);
  // Trilingual triples: ['en','zh','de'] arrays and choice(en,zh,de) calls.
  const tripleRe = /\[\s*'((?:[^'\\]|\\.)*)'\s*,\s*'((?:[^'\\]|\\.)*)'\s*,\s*'((?:[^'\\]|\\.)*)'\s*\]|choice\(\s*(?:'((?:[^'\\]|\\.)*)'|`([^`]*)`)\s*,\s*(?:'((?:[^'\\]|\\.)*)'|`([^`]*)`)\s*,\s*(?:'((?:[^'\\]|\\.)*)'|`([^`]*)`)\s*\)/g;
  let m; const tripleSpans = [];
  while ((m = tripleRe.exec(src))) {
    const en = m[1] ?? m[4] ?? m[5], zh = m[2] ?? m[6] ?? m[7], de = m[3] ?? m[8] ?? m[9];
    if (!en || !/[A-Za-z]/.test(en) || !/[\u4e00-\u9fff]/.test(zh || '')) continue; // only true trilingual triples
    tripleSpans.push([m.index, m.index + m[0].length]);
    const rz = residueZh(zh.replace(/\{[a-z]\}/g, '€3'));
    if (rz.length) fail('js-triple-zh', f, `"${en.slice(0, 60)}" zh → English left: ${rz.join(', ')}`);
    const rd = residueDe(de.replace(/\{[a-z]\}/g, '€3'));
    if (rd.length) fail('js-triple-de', f, `"${en.slice(0, 60)}" de → English left: ${rd.join(', ')}`);
  }
  // Language-ternary fragments (zh?'…':de?'…':'…') are copy selected by
  // language branch in code (inquiry e-mail body, prefilled message).
  // Validate the zh/de branches; the en branch is the source language.
  const branchSpans = [];
  {
    const zhRe = /\bzh\?/g; let zm;
    const skipWs = (i) => { while (i < src.length && /\s/.test(src[i])) i++; return i; };
    const parseBranch = (i) => {
      i = skipWs(i);
      if (src[i] === '(') {
        let depth = 0;
        for (let k = i; k < src.length; k++) {
          if (src[k] === '(') depth++;
          else if (src[k] === ')') { depth--; if (!depth) return [i, k + 1]; }
        }
        return [i, src.length];
      }
      if (src[i] === "'") {
        let k = i + 1;
        while (k < src.length && src[k] !== "'") { if (src[k] === '\\') k++; k++; }
        return [i, k + 1];
      }
      let k = i;
      while (k < src.length && !':;)'.includes(src[k])) k++;
      return [i, k];
    };
    while ((zm = zhRe.exec(src))) {
      let i = zm.index + 3;
      const [za, zb] = parseBranch(i);
      i = skipWs(zb);
      if (src[i] !== ':') continue;
      i = skipWs(i + 1);
      if (!src.startsWith('de?', i)) continue;
      const [da, db] = parseBranch(i + 3);
      i = skipWs(db);
      if (src[i] !== ':') continue;
      const [ea, eb] = parseBranch(i + 1);
      branchSpans.push({ a: za, b: zb, lang: 'zh' }, { a: da, b: db, lang: 'de' }, { a: ea, b: eb, lang: 'en' });
    }
  }
  // Join '+' concatenation chains ('Image: '+w+' cm · Framed: approx. '+h…)
  // into one candidate, sampling interpolated expressions.
  const sampleExpr = (expr) => {
    if (/\.title/.test(expr)) return SAMPLE_TITLE;
    if (/location/.test(expr)) return 'Berlin';
    if (/sizeLabel/.test(expr)) return '30 × 40 cm';
    if (/'s'/.test(expr)) return 's';
    if (expr.includes('?')) return ''; // ternary fragment joins directly
    return '3';
  };
  const rawLits = extractLiterals(src);
  const lits = [];
  for (let li = 0; li < rawLits.length; li++) {
    let cur = { ...rawLits[li] };
    if (/\+$/.test(cur.before.trimEnd())) cur.value = '3 ' + cur.value;
    while (li + 1 < rawLits.length) {
      const gap = src.slice(cur.end, rawLits[li + 1].pos);
      if (!/^\s*\+/.test(gap) || gap.includes(';')) break;
      let depth = 0, topComma = false;
      for (const ch of gap) { if (ch === '(') depth++; else if (ch === ')') depth--; else if (ch === ',' && depth === 0) topComma = true; }
      if (topComma) break; // comma separates call arguments, not a '+' chain
      const expr = gap.replace(/^\s*\+/, '').replace(/\+\s*$/, '');
      cur.value += (expr.trim() ? sampleExpr(expr) : '') + rawLits[li + 1].value;
      cur.end = rawLits[li + 1].end;
      li++;
    }
    const tail = src.slice(cur.end, cur.end + 60);
    if (/^\s*\+[^;]*'s'/.test(tail)) cur.value += 's';
    lits.push(cur);
  }
  const choiceSpans = [];
  {
    const cRe = /\bchoice\(/g; let cm;
    while ((cm = cRe.exec(src))) {
      let i = cm.index + 7, depth = 1, argStart = i, arg = 0;
      const spans = [];
      for (; i < src.length && depth > 0; i++) {
        const c = src[i];
        if (c === '(' || c === '[' || c === '{') depth++;
        else if (c === ')' || c === ']' || c === '}') { depth--; if (!depth) spans.push([argStart, i]); }
        else if (c === ',' && depth === 1) { spans.push([argStart, i]); argStart = i + 1; arg++; }
        else if (c === "'" || c === '"' || c === '`') { const q = c; i++; while (i < src.length && src[i] !== q) { if (src[i] === '\\') i++; i++; } }
      }
      if (spans.length === 3) choiceSpans.push({ en: spans[0], zh: spans[1], de: spans[2] });
    }
  }
  for (const lit of lits) {
    const pos = lit.pos;
    if (tripleSpans.some(([a, b]) => pos >= a && pos <= b)) continue;
    const cs = choiceSpans.find(({ en, zh, de }) => (pos >= en[0] && pos <= en[1]) || (pos >= zh[0] && pos <= zh[1]) || (pos >= de[0] && pos <= de[1]));
    if (cs) {
      if (/===?$|!==?$/.test(lit.before.trimEnd())) continue; // comparison operand, not copy
      const v = lit.value.replace(/\s+/g, ' ').trim();
      if (pos >= cs.en[0] && pos <= cs.en[1]) continue; // source-language branch
      if (!v || !/[A-Za-z\u4e00-\u9fff]/.test(v)) continue;
      if (pos >= cs.zh[0] && pos <= cs.zh[1]) {
        const r = residueZh(sampleTemplate(v));
        if (r.length) fail('js-choice-zh', f, `"${v.slice(0, 90)}" → English left: ${r.join(', ')}`);
      } else {
        const r = residueDe(sampleTemplate(v));
        if (r.length) fail('js-choice-de', f, `"${v.slice(0, 90)}" → English left: ${r.join(', ')}`);
      }
      continue;
    }
    const branch = branchSpans.find(({ a, b }) => pos >= a && pos <= b);
    if (branch) {
      if (branch.lang === 'en') continue; // source-language branch
      const v = lit.value.replace(/\s+/g, ' ').trim();
      if (!v || !/[A-Za-z\u4e00-\u9fff]/.test(v)) continue;
      if (branch.lang === 'zh') {
        const r = residueZh(v);
        if (r.length) fail('js-branch-zh', f, `"${v.slice(0, 90)}" → English left: ${r.join(', ')}`);
      } else {
        const r = residueDe(v);
        if (r.length) fail('js-branch-de', f, `"${v.slice(0, 90)}" → English left: ${r.join(', ')}`);
      }
      continue;
    }
    if (looksUi(lit)) checkJsLiteral(f, lit);
  }
}

/* ------------------------------------------------------------------ */
/* 5+6. Pattern parity + named regression cases                        */
/* ------------------------------------------------------------------ */
const engineSrc = read('site-experience.js');
for (const marker of PATTERN_MARKERS) {
  if (!engineSrc.includes(marker)) fail('pattern-parity', 'site-experience.js', `engine pattern marker missing (checker replica would drift): ${marker}`);
}
function namedCase(file, marker, expectZh, expectDe) {
  const { strings } = extractHtml(read(file));
  const hit = strings.map((s) => s.value.replace(/\s+/g, ' ').trim()).find((v) => v.includes(marker));
  if (!hit) { fail('regression', file, `case paragraph not found (marker: ${marker})`); return; }
  if (!translateZh(hit).includes(expectZh)) fail('regression', file, `zh rendering lacks "${expectZh}": ${translateZh(hit).slice(0, 90)}`);
  if (!translateDe(hit).includes(expectDe)) fail('regression', file, `de rendering lacks "${expectDe}": ${translateDe(hit).slice(0, 90)}`);
}
namedCase('prints.html', 'printed on demand', '按需', 'Bestellung');
namedCase('licensing.html', 'Fees are quoted per image', '书面确认', 'schriftlich');

/* ------------------------------------------------------------------ */
if (failures.length) {
  console.error(`check-i18n: ${failures.length} failure(s)\n`);
  for (const f of failures) console.error(`[${f.section}] ${f.where}\n  ${f.detail}`);
  process.exit(1);
}
console.log(`check-i18n: OK — ${dict.size} dictionary keys, ${HTML_FILES.length} pages, ${seenStrings.size} distinct page strings, all covered in zh/de.`);
