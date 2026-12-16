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
export function renderBody({ t, lang, cfg, langHref, asset, year }) {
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
  const areas = (tag) => t.areas.list.map((a) => `<li>${tag ? `<${tag}>${e(a)}</${tag}>` : e(a)}</li>`).join('');
  const soon = (cls = '') => `<span class="soon${cls}"><i class="dot"></i>${e(t.status)}</span>`;
  const img = cfg.images || {};
  const photo = (src) => (src ? `<img class="pan-photo" src="${asset(src)}" alt="" decoding="async">` : '');

  const marquee = t.marquee.map((m) => `<span>${e(m)}</span>${toque()}`).join('');
  const partners = cfg.partners
    .map((p) => `<li>${p.url ? `<a href="${e(p.url)}" rel="noopener">${e(p.name)}</a>` : `<span>${e(p.name)}</span>`}</li>`)
    .join('');
  const contact = cfg.contact || {};
  const contactCol = contact.email || contact.instagram
    ? `<div class="ftr-col"><h3>${e(t.footer.contact)}</h3>${contact.email ? `<a href="mailto:${e(contact.email)}">${e(contact.email)}</a>` : ''}${contact.instagram ? `<a href="https://www.instagram.com/${e(contact.instagram)}/" rel="noopener">Instagram @${e(contact.instagram)}</a>` : ''}</div>`
    : '';

  const third = cfg.thirdToque
    ? `<!--third-->
<section class="wrap third" aria-label="${e(t.toque[2])}">
<div class="third-in">
<div class="third-l">
<svg viewBox="-1 -2 22 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round" stroke-dasharray="1.6 1.6" aria-hidden="true"><path d="${TOQUE}"></path></svg>
<div><span class="third-k">${e(t.toque[2])}</span><h2 class="d">${e(t.third.h)}</h2></div>
</div>
<p>${e(t.third.p)}</p>
</div>
</section>
<!--/third-->`
    : '';

  return `<a class="skip" href="#main">${e(t.skip)}</a>
<div class="bar"><i class="dot"></i><span>${e(t.bar.a)}</span><span class="bar-x">${e(t.bar.b)}</span></div>

<header class="hdr">
<div class="wrap hdr-in">
<a class="logo" href="#top" aria-label="Les 3 Toques">${toques3('aria-hidden="true"')}<span>Les 3 Toques</span></a>
<nav class="nav" aria-label="${e(t.nav.label)}">
<a href="#restaurants">${e(t.nav.restaurants)}</a>
<a href="#story">${e(t.nav.story)}</a>
<a href="#chefs">${e(t.nav.chefs)}</a>
<a href="#delivery">${e(t.nav.delivery)}</a>
</nav>
<div class="langs" role="group" aria-label="${e(t.lang.label)}">${cfg.languages.map((l) => langLink(l, false)).join('')}</div>
<details class="langdd">
<summary aria-label="${e(t.lang.label)}: ${e(current.name)}">${flag(lang)}${ICON.down}</summary>
<ul>${cfg.languages.map((l) => `<li>${langLink(l, true)}</li>`).join('')}</ul>
</details>
</div>
</header>

<main id="main">
<section class="wrap hero" id="top">
<h1 class="d h1">${e(t.hero.h1)}</h1>
<div class="hero-row">
<p class="lead">${e(t.hero.sub)}</p>
<ul class="chips" aria-label="${e(t.areas.label)}">
<li class="chips-k">${ICON.bike}${e(t.areas.short)}</li>
${areas('')}
<li class="chips-more">${e(t.areas.more)}</li>
</ul>
</div>
</section>

<section class="wrap" id="restaurants" aria-label="${e(t.restaurants.label)}">
<div class="duo">
<article class="pan pan-ft">
${photo(img.frenchTacos)}<div class="pan-top">
<span class="tq">${toque()}${e(t.toque[0])}</span>
<div class="sticker d"><span class="sticker-a">${e(t.ft.stickerA)}</span><span class="sticker-b">${e(t.ft.stickerB)}</span></div>
</div>
<div class="plate">
<h2 class="d">French Tacos</h2>
<p>${e(t.ft.line)}</p>
${soon()}
</div>
</article>
<article class="pan pan-cd${img.casaDivina ? ' has-photo' : ''}">
${photo(img.casaDivina)}${FRAME}
<div class="pan-top"><span class="tq">${toque()}${e(t.toque[1])}</span></div>
<div class="cd-mid">
<span class="mono" aria-hidden="true">CD</span>
<h2 class="serif">Casa Divina</h2>
${ORN}
<p class="caps">${e(t.cd.descriptor)}</p>
</div>
<div class="cd-foot">
<p>${e(t.cd.line)}</p>
${soon(' soon-cd')}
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

<section class="wrap sec story" id="story">
<div class="sec-head">
<h2 class="d h2"><span>${e(t.story.h2[0])}</span><span>${e(t.story.h2[1])}</span></h2>
<p class="lead">${e(t.story.p)}</p>
</div>
<div class="facts">
<div class="fact">${ICON.hat}<div><h3>${e(t.story.facts[0].t)}</h3><p>${e(t.story.facts[0].p)}</p></div></div>
<div class="fact">${ICON.sprout}<div><h3>${e(t.story.facts[1].t)}</h3><p>${e(t.story.facts[1].p)}</p></div></div>
<div class="fact">${ICON.bike}<div><h3>${e(t.story.facts[2].t)}</h3><p>${e(t.story.facts[2].p)}</p></div></div>
</div>
</section>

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
<p>${e(t.ft.bio)}</p>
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
<p>${e(t.cd.bio)}</p>
</div>
</article>
</div>
</section>

${third}

<section class="wrap sec delivery" id="delivery">
<div class="sec-head">
<h2 class="d h2 h2-xl"><span>${e(t.delivery.h2[0])}</span><span>${e(t.delivery.h2[1])}</span></h2>
<p class="lead lead-s">${e(t.delivery.p)}</p>
</div>
<div class="lanes">
<div class="lane lane-ft"><span class="lane-word d">French Tacos</span>${soon()}</div>
<div class="lane lane-cd">${FRAME}<span class="lane-word serif">Casa Divina</span>${soon(' soon-cd')}</div>
</div>
<div class="dl">
<div class="dl-row"><span class="dl-k">${e(t.delivery.partners)}</span><ul>${partners}</ul></div>
<div class="dl-row"><span class="dl-k">${e(t.areas.label)}</span><ul>${areas('span')}<li class="dl-more"><span>${e(t.areas.more)}</span></li></ul></div>
</div>
</section>
</main>

<footer class="ftr">
<div class="wrap ftr-in">
<div class="ftr-top">
<div class="ftr-brand">${toques3('role="img" aria-label="Les 3 Toques"')}<p>${e(t.footer.tagline)}</p></div>
<div class="ftr-cols">
<div class="ftr-col"><h3>${e(t.footer.restaurants)}</h3><a href="#restaurants">French Tacos</a><a href="#restaurants">Casa Divina</a></div>
<div class="ftr-col"><h3>${e(t.footer.house)}</h3><a href="#story">${e(t.nav.story)}</a><a href="#chefs">${e(t.nav.chefs)}</a><a href="#delivery">${e(t.nav.delivery)}</a></div>
<div class="ftr-col"><h3>${e(t.footer.language)}</h3>${cfg.languages.map((l) => langLink(l, true)).join('')}</div>
${contactCol}
</div>
</div>
<div class="ftr-big" aria-hidden="true">Les 3 Toques</div>
<div class="ftr-bot"><span>© ${year} Les 3 Toques. ${e(t.footer.place)}</span><span>3toques.ge</span></div>
</div>
</footer>`;
}
