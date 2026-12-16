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
const urlOf = (l) => `${base}/${l.dir ? l.dir + '/' : ''}`;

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

function head({ t, l, rel, noindex }) {
  const alternates = cfg.languages
    .map((x) => `<link rel="alternate" hreflang="${x.code}" href="${urlOf(x)}">`)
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
        areaServed: (t.areas || texts.en.areas).list.map((name) => ({ '@type': 'City', name })),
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
        '@id': `${urlOf(l)}#webpage`,
        url: urlOf(l),
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: l.code,
        isPartOf: { '@id': `${base}/#website` },
        about: { '@id': `${base}/#organization` },
      },
    ],
  };
  // The English home sends first-time visitors to their own language, once.
  const redirect = l.dir === '' && !noindex
    ? `<script>(function(){try{var k='l3t-lang',s=localStorage.getItem(k),l=s||(navigator.language||'').slice(0,2).toLowerCase();if(l==='ka'||l==='ru'||l==='fr'){if(!s)localStorage.setItem(k,l);location.replace(l+'/'+location.hash)}}catch(e){}})();</script>\n`
    : '';
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${urlOf(l)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${base}/">`}
<meta name="theme-color" content="${cfg.themeColor}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(cfg.siteName)}">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(t.meta.description)}">
<meta property="og:url" content="${urlOf(l)}">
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

function page(l) {
  const t = texts[l.code];
  const rel = l.dir ? '../' : '';
  const body = renderBody({
    t,
    lang: l.code,
    cfg,
    year,
    langHref: (code) => {
      const x = cfg.languages.find((y) => y.code === code);
      return (rel + (x.dir ? x.dir + '/' : '')) || './';
    },
    asset: (p) => rel + p.replace(/^\//, ''),
  });
  return `<!doctype html>
<html lang="${l.code}">
<head>
${head({ t, l, rel })}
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
for (const l of cfg.languages) write(`${l.dir ? l.dir + '/' : ''}index.html`, page(l));

// 404 (served from any path, so its links start at the site root)
{
  const l = cfg.languages[0];
  const t = texts[l.code];
  write('404.html', `<!doctype html>
<html lang="${l.code}">
<head>
${head({ t: { meta: { title: `${t.notFound.title} | ${cfg.siteName}`, description: t.notFound.p } }, l, rel: '/', noindex: true })}
</head>
<body>
<div class="site">
<main class="wrap nf">
<h1 class="d h1">${esc(t.notFound.title)}</h1>
<p class="lead">${esc(t.notFound.p)}</p>
<a href="/">${esc(t.notFound.cta)}</a>
</main>
</div>
</body>
</html>
`);
}

console.log('SEO files');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${cfg.languages.map((l) => `  <url>
    <loc>${urlOf(l)}</loc>
${cfg.languages.map((x) => `    <xhtml:link rel="alternate" hreflang="${x.code}" href="${urlOf(x)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/"/>
  </url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`);
{
  const t = texts.en;
  write('llms.txt', `# ${cfg.siteName}

> French chefs' kitchen in Batumi, Georgia, home of two restaurants available for delivery: French Tacos and Casa Divina. Status: opening soon.

## Restaurants

- French Tacos: Lyon-style French tacos (grilled tortilla, meat, fries, melted cheese sauce). The first Lyon-style French tacos restaurant in Georgia. By Hippolyte Lecaille, who lived in Lyon for years, with a team of born-and-raised Lyonnais.
- Casa Divina: pasta restaurant devoted to truffle and to its truffle cream, known all over Paris. By chef Charles Cauchye, who started at 15 in one of the great names of Italian cooking in Paris, stayed almost ten years, then worked in French restaurants in the south of France and in Canada.

## Key facts

- Kitchen: Batumi, Georgia.
- Delivery area: ${t.areas.list.join(', ')} ${t.areas.more}.
- Story: ${t.story.p}
- Produce: Georgian, French and Italian.
- Delivery partners at launch: ${cfg.partners.map((p) => p.name).join(', ')}.

## Languages

${cfg.languages.map((l) => `- ${l.name}: ${urlOf(l)}`).join('\n')}
`);
}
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
