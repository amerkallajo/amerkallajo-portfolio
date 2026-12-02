import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { cases } from '../src/pages/Portfolio/cases.js';
import { editorial } from '../src/pages/Portfolio/editorial.js';
import ar from '../src/i18n/ar.js';
import en from '../src/i18n/en.js';
import { PROJECTS } from '../src/data/projects.js';

const out = new URL('../dist-pages/', import.meta.url);
const shell = new URL('index.html', out);
const html = await readFile(shell, 'utf8');
const origin = 'https://amerkallajo.github.io';
const dictionaries = { ar, en };
const assets = await readdir(new URL('assets/', out));
const homeFont = {
  ar: assets.find((name) => name.startsWith('alexandria-arabic-wght-normal-')),
  en: assets.find((name) => name.startsWith('space-grotesk-latin-wght-normal-')),
};

function escape(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function metadata({ lang = 'ar', route = '', alternate = 'en', title, description, photo, fallback, home = false }) {
  const local = dictionaries[lang];
  const canonical = `${origin}/${route ? `${route}/` : ''}`;
  const alternateUrl = `${origin}/${alternate ? `${alternate}/` : ''}`;
  const direction = lang === 'ar' ? 'rtl' : 'ltr';
  const pageTitle = escape(title ?? local.meta.title);
  const pageDescription = escape(description ?? local.meta.description);
  const arUrl = lang === 'ar' ? canonical : alternateUrl;
  const enUrl = lang === 'en' ? canonical : alternateUrl;

  const preload = home ? [
    '<link rel="preload" as="image" href="/images/studio/ribbon-small.webp" media="(max-width: 600px)" fetchpriority="high">',
    '<link rel="preload" as="image" href="/images/studio/ribbon.webp" media="(min-width: 600.01px)" fetchpriority="high">',
    homeFont[lang] && `<link rel="preload" as="font" type="font/woff2" href="/assets/${homeFont[lang]}" crossorigin>`,
  ].filter(Boolean).join('\n    ') : '';

  return html
    .replace('<meta name="theme-color"', preload ? `${preload}\n    <meta name="theme-color"` : '<meta name="theme-color"')
    .replace('<html lang="ar" dir="rtl">', `<html lang="${lang}" dir="${direction}">`)
    .replace(/<title>.*?<\/title>/, `<title>${pageTitle}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, prefix) => prefix + pageDescription)
    .replace(/(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*/g, (_, prefix) => prefix + pageTitle)
    .replace(/(<meta (?:property|name)="(?:og|twitter):description" content=")[^"]*/g, (_, prefix) => prefix + pageDescription)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, prefix) => prefix + canonical)
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, prefix) => prefix + canonical)
    .replace(/(<link rel="alternate" hreflang="ar" href=")[^"]*/, (_, prefix) => prefix + arUrl)
    .replace(/(<link rel="alternate" hreflang="en" href=")[^"]*/, (_, prefix) => prefix + enUrl)
    .replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*/, (_, prefix) => prefix + arUrl)
    .replace(/(<meta property="og:locale" content=")[^"]*/, (_, prefix) => prefix + (lang === 'ar' ? 'ar_SY' : 'en_US'))
    .replace(/(<meta property="og:locale:alternate" content=")[^"]*/, (_, prefix) => prefix + (lang === 'ar' ? 'en_US' : 'ar_SY'))
    .replace(/(<meta property="og:image:alt" content=")[^"]*/, (_, prefix) => prefix + pageTitle)
    .replace(/(<meta (?:property|name)="(?:og|twitter):image" content=")[^"]*/g, (match, prefix) => photo ? prefix + origin + photo : match)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, (match) => fallback ? `<noscript>${fallback}</noscript>` : match);
}

const link = (href, label) => `<a href="${escape(href)}">${escape(label)}</a>`;

function homeFallback(lang) {
  const copy = editorial[lang];
  const path = lang === 'ar' ? '/' : '/en/';
  const projects = cases.map((project) => `<li>${link(`${path}case-studies/${project.id}/`, project[lang].title)}</li>`).join('');
  return `<main><h1>${copy.brand}</h1><p>${copy.intro}</p><h2>${copy.selectedTitle.join(' ')}</h2><ul>${projects}</ul><p>${link('/work/', copy.all)} · ${link('/human-api.json', 'Human API')} · ${link('/evidence.json', copy.humanProof)} · ${link(lang === 'ar' ? '/ar/' : '/profile.html', copy.aboutProfile)} · ${link('/de/', copy.german)} · ${link('mailto:Amerkallajoo@gmail.com', copy.contactAction)}</p></main>`;
}

async function page(route, content) {
  if (route) await mkdir(new URL(`${route}/`, out), { recursive: true });
  await writeFile(new URL(route ? `${route}/index.html` : 'index.html', out), content);
}

const arabic = metadata({ fallback: homeFallback('ar') });
await page('', metadata({ fallback: homeFallback('ar'), home: true }));
await page('en', metadata({ lang: 'en', route: 'en', alternate: '', fallback: homeFallback('en'), home: true }));
for (const route of ['web', 'proof', 'profile', 'capabilities', 'recommend']) await page(route, arabic);

const indexed = [];
for (const lang of ['ar', 'en']) {
  const copy = editorial[lang];
  const prefix = lang === 'ar' ? '' : 'en/';
  const otherPrefix = lang === 'ar' ? 'en/' : '';
  const gallery = `${prefix}product`;
  await page(gallery, metadata({
    lang, route: gallery, alternate: `${otherPrefix}product`,
    title: `${copy.photosTitle} | ${copy.brand}`, description: copy.photosIntro,
    fallback: `<main><h1>${copy.photosTitle}</h1><p>${copy.photosIntro}</p>${link(prefix ? '/en/' : '/', copy.explore)}</main>`,
  }));
  for (const project of cases) {
    const item = project[lang];
    const { domain, url, source } = PROJECTS.find(({ id }) => id === project.id);
    const route = `${prefix}case-studies/${project.id}`;
    const links = [[domain ?? url, copy.live], [domain ? url : null, copy.demo], [source, copy.source]];
    const fallback = `<main><h1>${escape(item.title)}</h1><p>${escape(item.lead)}</p>${[[copy.challenge, item.brief], [copy.approach, item.approach], [copy.outcome, item.outcome]].map(([heading, paragraph]) => `<h2>${heading}</h2><p>${escape(paragraph)}</p>`).join('')}<p>${links.filter(([href]) => href).map(([href, label]) => link(href, label)).join(' · ')}</p></main>`;
    await page(route, metadata({
      lang, route, alternate: `${otherPrefix}case-studies/${project.id}`,
      title: `${item.title} | ${copy.brand}`, description: item.lead,
      photo: `/images/studio/${project.id}.webp`, fallback,
    }));
    indexed.push(`${origin}/${route}/`);
  }
}

await page('context', '<!doctype html><html lang="en"><title>Profile</title><meta http-equiv="refresh" content="0;url=/profile.html"><a href="/profile.html">Read Amer Kallajo’s profile</a></html>');
await writeFile(new URL('404.html', out), arabic.replace('name="robots" content="index,follow', 'name="robots" content="noindex,follow'));
await writeFile(new URL('.nojekyll', out), '');
const sitemap = new URL('sitemap.xml', out);
const xml = await readFile(sitemap, 'utf8');
await writeFile(sitemap, xml.replace('</urlset>', `${indexed.map((url) => `  <url><loc>${url}</loc></url>\n`).join('')}</urlset>`));
