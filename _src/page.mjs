// Markup shared by every language. Texts come from _src/i18n/<lang>.json,
// settings from _src/config.json. Run `node _src/build.mjs` to regenerate the pages.

const TOQUE = 'M4 15.5V11.2a4.2 4.2 0 0 1 .9-8.2 5.4 5.4 0 0 1 10.2 0 4.2 4.2 0 0 1 .9 8.2v4.3zM4 17.2h12v3.4H4z';

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const toque = () => `<svg viewBox="0 -1 20 22" aria-hidden="true"><path d="${TOQUE}"></path></svg>`;
const toques3 = (attrs) => `<svg viewBox="0 -1 64 22" ${attrs}><path d="${TOQUE}"></path><path transform="translate(22 0)" d="${TOQUE}"></path><path transform="translate(44 0)" d="${TOQUE}"></path></svg>`;
const line = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const ICON = {
  bike: line('<circle cx="18.5" cy="17.5" r="3.5"></circle><circle cx="5.5" cy="17.5" r="3.5"></circle><circle cx="15" cy="5" r="1"></circle><path d="M12 17.5V14l-3-3 4-3 2 3h2"></path>'),
  hat: line('<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"></path><path d="M6 17h12"></path>'),
  sprout: line('<path d="M7 20h10"></path><path d="M10 20c5.5-2.5.8-6.4 3-10"></path><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"></path><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"></path>'),
  arrow: line('<path d="M5 12h14m-6-6 6 6-6 6"></path>'),
  down: line('<path d="m6 9 6 6 6-6"></path>'),
};

// Flags of the language switch, all drawn at 3:2 so they line up. English uses the Union Jack.
const cross = (cx, cy) => {
  const s = 2, a = 0.34, b = 1.05;
  const pts = [[-a, -a], [-b, -s], [b, -s], [a, -a], [s, -b], [s, b], [a, a], [b, s], [-b, s], [-a, a], [-s, b], [-s, -b]];
  return 'M' + pts.map(([x, y]) => `${+(cx + x).toFixed(2)} ${+(cy + y).toFixed(2)}`).join('L') + 'z';
};
const FLAG = {
  en: '<path fill="#012169" d="M0 0h30v20H0z"></path><path fill="none" stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"></path><path fill="none" stroke="#C8102E" stroke-width="1.6" d="M0 0l30 20M30 0L0 20"></path><path fill="none" stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30"></path><path fill="none" stroke="#C8102E" stroke-width="4" d="M15 0v20M0 10h30"></path>',
  ka: `<path fill="#fff" d="M0 0h30v20H0z"></path><path fill="#DA291C" d="M13 0h4v20h-4zM0 8h30v4H0z${cross(6.5, 4)}${cross(23.5, 4)}${cross(6.5, 16)}${cross(23.5, 16)}"></path>`,
  ru: '<path fill="#fff" d="M0 0h30v7H0z"></path><path fill="#0039A6" d="M0 6.67h30v7H0z"></path><path fill="#D52B1E" d="M0 13.33h30V20H0z"></path>',
  fr: '<path fill="#0055A4" d="M0 0h10.2v20H0z"></path><path fill="#fff" d="M10 0h10.2v20H10z"></path><path fill="#EF4135" d="M20 0h10v20H20z"></path>',
};
const flag = (code) => `<svg class="fl" viewBox="0 0 30 20" aria-hidden="true">${FLAG[code]}</svg>`;

const ORN = '<span class="orn" aria-hidden="true"><i></i><b></b><i></i></span>';
const FRAME = '<span class="frame" aria-hidden="true"><i></i></span>';

/**
 * @param {object} o
 * @param {object} o.t        texts of the page language
 * @param {string} o.lang     language code of the page
 * @param {object} o.cfg      _src/config.json
 * @param {(code: string) => string} o.langHref  link to another language
 * @param {(path: string) => string} o.asset     link to a file of the site
 * @param {number} o.year
 */
export function renderBody({ t, lang, cfg, langHref, asset, year, view, pageHref }) {
  const e = esc;
  const current = cfg.languages.find((l) => l.code === lang);
  // Language links: a flag alone in the header, flag and name in the menus.
  // Names use the system font, so no page downloads another script's font for one word.
  const langLink = (l, withName) => {
    const attrs = `href="${langHref(l.code)}" lang="${l.code}" hreflang="${l.code}" data-lang="${l.code}"${l.code === lang ? ' aria-current="true"' : ''}`;
    return withName
      ? `<a class="ln" ${attrs}>${flag(l.code)}<span>${e(l.name)}</span></a>`
      : `<a ${attrs} aria-label="${e(l.name)}" title="${e(l.name)}">${flag(l.code)}</a>`;
  };
  const v = t.v2;
  const soon = (cls = '') => `<span class="soon${cls}"><i class="dot"></i>${e(t.status)}</span>`;
  const img = cfg.images || {};
  const photo = (src) => (src ? `<img class="pan-photo" src="${asset(src)}" alt="" decoding="async">` : '');
  const brands = [{id:'french-tacos',name:'French Tacos'},{id:'casa-divina',name:'Casa Divina'}];
  const safeUrl = (value) => { try { const u = new URL(value); return u.protocol === 'https:' ? e(u.href) : ''; } catch { return ''; } };
  const brandDest = (brand) => {
    const settings = cfg.brands?.[brand.id] || {};
    return safeUrl(settings.orderUrl) || safeUrl(settings.menuUrl) || safeUrl(settings.website);
  };
  const button = (i, extra = '') => {
    const brand = brands[i], settings = cfg.brands?.[brand.id] || {};
    const order = safeUrl(settings.orderUrl), menu = safeUrl(settings.menuUrl), site = safeUrl(settings.website);
    const href = order || menu || site || (view === 'cuisines' ? '' : pageHref('cuisines') + '#' + brand.id);
    const title = order ? v.order : menu ? v.viewMenu : v.discover;
    return href ? `<a class="brand-link ${extra}" href="${href}">${e(title)}${ICON.arrow}</a>` : soon(extra === 'cd-link' ? ' soon-cd' : '');
  };
  const nav = `<a href="${pageHref('cuisines')}"${view === 'cuisines' ? ' aria-current="page"' : ''}>${e(v.cuisinesTitle)}</a>
<a href="${pageHref('story')}"${view === 'story' ? ' aria-current="page"' : ''}>${e(v.storyTitle)}</a>
<a href="#contact">${e(v.contactTitle)}</a>`;
  const marquee = ['French Tacos','Casa Divina','Batumi'].map((m) => `<span>${e(m)}</span>${toque()}`).join('');
  const contact = cfg.contact || {};
  const contactCol = `<div class="ftr-col" id="contact"><h3>${e(v.contactTitle)}</h3>${contact.email ? `<a href="mailto:${e(contact.email)}">${e(contact.email)}</a>` : `<p>${e(v.contactPending)}</p>`}${contact.instagram ? `<a href="https://www.instagram.com/${encodeURIComponent(contact.instagram)}/" rel="noopener">Instagram</a>` : ''}</div>`;
  const notify = `<section class="wrap sec notify" aria-labelledby="notify-title">
<div class="sec-head"><h2 class="d h2" id="notify-title">${e(v.alertTitle)}</h2><p class="lead">${e(v.alertBody)}</p></div>
<fieldset disabled aria-describedby="notify-status" class="notify-fields"><legend>${e(v.cuisinesTitle)}</legend>
<div class="notify-choices">${['French Tacos','Casa Divina',v.both].map((name,i)=>`<label><input type="radio" name="brand" value="${i}"> ${e(name)}</label>`).join('')}</div>
<label>${e(v.emailLabel)} <input type="email" autocomplete="email" placeholder="email@example.com"></label><button type="button" disabled>${e(v.alertButton)}</button></fieldset>
<p id="notify-status">${e(v.alertPending)}</p></section>`;

  return `<a class="skip" href="#main">${e(t.skip)}</a>
<div class="bar"><i class="dot"></i><span>${e(t.bar.a)}</span></div>

<header class="hdr">
<div class="wrap hdr-in">
<details class="mobnav"><summary aria-label="${e(v.menu)}"><span></span><span></span><span></span></summary><nav aria-label="${e(v.menu)}">${nav}</nav></details>
<a class="logo" href="${pageHref('home')}" aria-label="Les 3 Toques">${toques3('aria-hidden="true"')}<span>Les 3 Toques</span></a>
<nav class="nav" aria-label="${e(v.menu)}">${nav}</nav>
<div class="langs" role="group" aria-label="${e(t.lang.label)}">${cfg.languages.map((l) => langLink(l, false)).join('')}</div>
<details class="langdd">
<summary aria-label="${e(t.lang.label)}: ${e(current.name)}">${flag(lang)}${ICON.down}</summary>
<ul>${cfg.languages.map((l) => `<li>${langLink(l, true)}</li>`).join('')}</ul>
</details>
</div>
</header>

<main id="main">
<section class="wrap hero" id="top">
<h1 class="d h1">${e(view === 'home' ? v.homeTitle : view === 'cuisines' ? v.cuisinesTitle : v.storyTitle)}</h1>
<p class="lead">${e(view === 'home' ? v.homeIntro : view === 'cuisines' ? v.cuisinesIntro : v.storyIntro)}</p>
${view === 'home' ? `<div class="quick-brands">${brands.map((brand,i) => `<a class="${i===0?'quick-ft':'quick-cd'}" href="${brandDest(brand) || (pageHref('cuisines')+'#'+brand.id)}">${brand.name}${ICON.arrow}</a>`).join('')}</div>` : ''}
</section>

${view !== 'story' ? `
<section class="wrap" id="restaurants" aria-label="${e(t.restaurants.label)}">
<div class="duo">
<article class="pan pan-ft" id="french-tacos">
${photo(img.frenchTacos)}<div class="pan-top">
<span class="tq">${toque()}01</span>

</div>
<div class="plate">
<h2 class="d">French Tacos</h2>
<p>${e(v.tacoBody)}</p>
${view==='cuisines' ? `<figure class="taco-cut"><svg viewBox="0 0 260 95" aria-hidden="true"><path d="M25 65Q23 49 48 36L79 22q48-14 101 0l35 15q23 12 20 28-5 25-47 25H75Q32 89 25 65Z" fill="#f4c17b" stroke="#20160c" stroke-width="3"/><ellipse cx="130" cy="57" rx="87" ry="24" fill="#62422b" stroke="#20160c" stroke-width="3"/><path d="M47 62q19-17 41-2t38-1 40-2 48 4" fill="none" stroke="#fff0ad" stroke-width="9" stroke-linecap="round"/><path d="m70 53 19-10m20 8 25-9m14 10 22-9m14 10 11-5" stroke="#f6bb45" stroke-width="8" stroke-linecap="round"/><path d="m89 23 12-3m23 1 13-2m24 3 12 2" stroke="#925832" stroke-width="3" stroke-linecap="round"/></svg><figcaption><ul class="cutaway">${t.ft.parts.map(x=>`<li>${e(x)}</li>`).join('')}</ul></figcaption></figure>` : ''}
${button(0)}
</div>
</article>
<article id="casa-divina" class="pan pan-cd${img.casaDivina ? ' has-photo' : ''}">
${photo(img.casaDivina)}${FRAME}
<div class="pan-top"><span class="tq">${toque()}02</span></div>
<div class="cd-mid">
<span class="mono" aria-hidden="true">CD</span>
<h2 class="serif">Casa Divina</h2>
${ORN}
<p class="caps">${e(t.cd.descriptor)}</p>
</div>
<div class="cd-foot">
<p>${e(v.pastaBody)}</p>
${button(1, 'cd-link')}
</div>
</article>
</div>
</section>

<div class="mq" aria-hidden="true">
<div class="mq-track">
<div class="mq-set d">${marquee}</div>
<div class="mq-set d">${marquee}</div>
</div>
</div>

` : ''}
${view === 'home' ? `<section class="wrap sec story"><div class="sec-head"><h2 class="d h2">${e(v.storyTitle)}</h2><p class="lead">${e(v.storyIntro)}</p><p><a class="brand-link" href="${pageHref('story')}">${e(v.storyTitle)} ${ICON.arrow}</a></p></div></section>` : ''}
${view === 'story' ? `<section class="wrap story v2-editorial"><p class="lead">${e(v.storyBody)}</p></section>
<section class="wrap chefs" id="chefs">
<h2 class="d h2">${e(t.chefs.h2)}</h2>
<div class="chef-grid">
<article class="chef chef-ft">
<div class="chef-head"><span class="chef-brand d">French Tacos</span><span class="tag">${e(t.ft.tag)}</span></div>
${img.hippolyte
    ? `<img class="chef-photo" src="${asset(img.hippolyte)}" alt="Hippolyte Lecaille" loading="lazy" decoding="async">`
    : `<div class="chef-block ftb">
<p class="ftb-q">${e(t.ft.what)}</p>
<p class="ftb-eq d">${t.ft.parts.map((p, i, all) => `<span>${e(p)}${i < all.length - 1 ? '\u00A0<i>+</i>' : ''}</span>`).join('')}</p>
</div>`}
<div class="chef-body">
<h3 class="d">Hippolyte Lecaille</h3>
<p>${e(v.tacoBody)}</p>
</div>
</article>
<article class="chef chef-cd">
<div class="chef-head"><span class="chef-brand serif">Casa Divina</span><span class="tag">${e(t.cd.tag)}</span></div>
${img.charles
    ? `<img class="chef-photo" src="${asset(img.charles)}" alt="Charles Cauchye" loading="lazy" decoding="async">`
    : `<div class="chef-block cdb">
${FRAME}
<span class="serif">Pasta</span>
${ORN}
<span class="serif">Tartufo</span>
${ORN}
<span class="serif">Crème de truffe</span>
</div>`}
<div class="chef-body">
<h3 class="serif">Charles Cauchye</h3>
<p>${e(v.pastaBody)}</p>
</div>
</article>
</div>
</section>

` : ''}
${view === 'home' ? notify : ''}
</main>

<footer class="ftr">
<div class="wrap ftr-in">
<div class="ftr-top">
<div class="ftr-brand">${toques3('role="img" aria-label="Les 3 Toques"')}<p>${e(v.homeIntro)}</p></div>
<div class="ftr-cols">
<div class="ftr-col"><h3>${e(t.footer.restaurants)}</h3><a href="${pageHref('cuisines')}#french-tacos">French Tacos</a><a href="${pageHref('cuisines')}#casa-divina">Casa Divina</a></div>
<div class="ftr-col"><h3>${e(t.footer.house)}</h3><a href="${pageHref('story')}">${e(v.storyTitle)}</a></div>
<div class="ftr-col"><h3>${e(t.footer.language)}</h3>${cfg.languages.map((l) => langLink(l, true)).join('')}</div>
${contactCol}
</div>
</div>
<div class="ftr-big" aria-hidden="true">Les 3 Toques</div>
<div class="ftr-bot"><span>© ${year} Les 3 Toques. ${e(t.footer.place)}</span><span>3toques.ge</span></div>
</div>
</footer>`;
}
