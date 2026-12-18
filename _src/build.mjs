// Generates the static pages of 3toques.ge.
// Usage: node _src/build.mjs   (no dependency, Node 18 or newer)
// Edit texts in _src/i18n/*.json and settings in _src/config.json, then run it again.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderBody, esc } from './page.mjs';

const SRC = dirname(fileURLToPath(import.meta.url));
const ROOT = join(SRC, '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const write = (p, s) => {
  mkdirSync(dirname(join(ROOT, p)), { recursive: true });
  writeFileSync(join(ROOT, p), s);
  console.log('  ' + p);
};
const hash = (p) => createHash('sha1').update(readFileSync(join(ROOT, p))).digest('hex').slice(0, 8);

const cfg = json('_src/config.json');
const base = cfg.baseUrl.replace(/\/$/, '');
const year = new Date().getFullYear();
const views = { home: '', cuisines: 'cuisines', story: 'story' };
const preview = process.env.PREVIEW === '1';
const portable = process.env.PORTABLE === '1';
const pathOf = (l, view = 'home') => [l.dir, views[view]].filter(Boolean).join('/');
const urlOf = (l, view = 'home') => `${base}/${pathOf(l, view) ? pathOf(l, view) + '/' : ''}`;
const localLink = (l, view, rel) => `${rel}${pathOf(l, view) ? pathOf(l, view) + '/' : ''}${portable ? 'index.html' : ''}` || './';

// French typography: no line break before : ; ! ?
const frTypo = (v) =>
  typeof v === 'string' ? v.replace(/ ([:;!?])/g, ' $1')
  : Array.isArray(v) ? v.map(frTypo)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, frTypo(x)]))
  : v;

const texts = {};
for (const l of cfg.languages) {
  const t = json(`_src/i18n/${l.code}.json`);
  texts[l.code] = l.code === 'fr' ? frTypo(t) : t;
}

// Fonts worth preloading, by language
const FONTS = {
  en: ['anton-latin', 'geist-latin'],
  fr: ['anton-latin', 'geist-latin'],
  ru: ['sofia-sans-extra-condensed-cyrillic', 'geist-cyrillic'],
  ka: ['noto-sans-georgian'],
};

const cssV = hash('assets/css/site.css');
const jsV = hash('assets/js/site.js');

function head({ t, l, rel, noindex, view = 'home' }) {
  const alternates = cfg.languages
    .map((x) => `<link rel="alternate" hreflang="${x.code}" href="${urlOf(x, view)}">`)
    .join('\n');
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: cfg.siteName,
        url: `${base}/`,
        logo: `${base}/assets/img/icon-512.png`,
        description: t.meta.description,
        address: { '@type': 'PostalAddress', addressLocality: 'Batumi', addressCountry: 'GE' },
        brand: [
          { '@type': 'Brand', name: 'French Tacos' },
          { '@type': 'Brand', name: 'Casa Divina' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: `${base}/`,
        name: cfg.siteName,
        inLanguage: cfg.languages.map((x) => x.code),
        publisher: { '@id': `${base}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${urlOf(l, view)}#webpage`,
        url: urlOf(l, view),
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: l.code,
        isPartOf: { '@id': `${base}/#website` },
        about: { '@id': `${base}/#organization` },
      },
    ],
  };
  // The English home sends first-time visitors to their own language, once.
  const redirect = view === 'home' && !portable && l.dir === '' && !noindex
    ? `<script>(function(){try{var k='l3t-lang',s=localStorage.getItem(k),l=s||(navigator.language||'').slice(0,2).toLowerCase();if(l==='ka'||l==='ru'||l==='fr'){if(!s)localStorage.setItem(k,l);location.replace(l+'/'+location.hash)}}catch(e){}})();</script>\n`
    : '';
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
${noindex || preview ? '<meta name="robots" content="noindex,nofollow">' : ''}
${noindex ? '' : `<link rel="canonical" href="${urlOf(l, view)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${urlOf(cfg.languages.find(x=>x.code==='en'),view)}">`}
<meta name="theme-color" content="${cfg.themeColor}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(cfg.siteName)}">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(t.meta.description)}">
<meta property="og:url" content="${urlOf(l, view)}">
<meta property="og:image" content="${base}/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${l.locale}">
${cfg.languages.filter((x) => x.code !== l.code).map((x) => `<meta property="og:locale:alternate" content="${x.locale}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${rel}favicon.ico" sizes="32x32">
<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${rel}assets/img/apple-touch-icon.png">
<link rel="manifest" href="${rel}site.webmanifest">
${FONTS[l.code].map((f) => `<link rel="preload" href="${rel}assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${rel}assets/css/site.css?v=${cssV}">
${redirect}<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

function page(l, view) {
  const t = texts[l.code];
  const rel = '../'.repeat(pathOf(l, view).split('/').filter(Boolean).length);
  const v = t.v2;
  const prefix = {home:'home',cuisines:'cuisines',story:'story'}[view];
  const meta = {title:v[prefix+'SeoTitle'],description:v[prefix+'SeoDescription']};
  const body = renderBody({
    t, lang:l.code, cfg, year, view,
    pageHref: (key) => localLink(l, key, rel),
    langHref: (code) => localLink(cfg.languages.find(x=>x.code===code), view, rel),
    asset: (p) => rel + p.replace(/^\//, ''),
  });
  return `<!doctype html>
<html lang="${l.code}">
<head>
${head({ t: {...t,meta}, l, rel, view })}
</head>
<body>
<div class="site">
${body}
</div>
<script src="${rel}assets/js/site.js?v=${jsV}" defer></script>
</body>
</html>
`;
}

console.log('Pages');
for (const l of cfg.languages) {
  for (const view of Object.keys(views)) {
    const path = pathOf(l,view);
    write(`${path ? path + '/' : ''}index.html`,page(l,view));
  }
}

// Production hosts serve the root 404 at any path. Preview also includes localized samples.
for (const l of cfg.languages) {
  const {v2:v} = texts[l.code];
  const rel = portable ? (l.dir ? '../' : './') : '/';
  write(`${l.dir ? l.dir + '/' : ''}404.html`, `<!doctype html>
<html lang="${l.code}"><head>
${head({t:{meta:{title:v.notFoundTitle+' | '+cfg.siteName,description:v.notFoundBody}},l,rel,noindex:true})}
</head><body><main class="wrap nf">
<h1 class="d h1">${esc(v.notFoundTitle)}</h1><p class="lead">${esc(v.notFoundBody)}</p>
<div class="quick-brands"><a href="${localLink(l,'cuisines',rel)}#french-tacos">French Tacos</a><a href="${localLink(l,'cuisines',rel)}#casa-divina">Casa Divina</a></div>
<a href="${localLink(l,'home',rel)}">${esc(v.backHome)}</a>
</main></body></html>
`);
}

console.log('SEO files');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(views).flatMap(view => cfg.languages.map(l => `  <url>
    <loc>${urlOf(l,view)}</loc>
${cfg.languages.map(x => `    <xhtml:link rel="alternate" hreflang="${x.code}" href="${urlOf(x,view)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(cfg.languages.find(x=>x.code==='en'),view)}"/>
  </url>`)).join('\n')}
</urlset>
`);
write('robots.txt', preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`);
write('llms.txt', `# ${cfg.siteName}

> ${texts.en.v2.homeIntro}

## Cuisines
- French Tacos: ${texts.en.v2.tacoBody}
- Casa Divina: ${texts.en.v2.pastaBody}

## Languages
${cfg.languages.map(l => `- ${l.name}: ${urlOf(l)}`).join('\n')}
`);
write('site.webmanifest', JSON.stringify({
  name: cfg.siteName,
  short_name: '3 Toques',
  start_url: '/',
  display: 'browser',
  background_color: cfg.themeColor,
  theme_color: cfg.themeColor,
  icons: [
    { src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
}, null, 2) + '\n');
console.log('Done.');
