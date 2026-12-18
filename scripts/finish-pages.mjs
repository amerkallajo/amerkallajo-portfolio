import { publishWorkflows } from './automation-pages.mjs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { cases } from '../src/pages/Portfolio/cases.js';
import { editorial } from '../src/pages/Portfolio/editorial.js';
import ar from '../src/i18n/ar.js';
import en from '../src/i18n/en.js';
import de from '../src/i18n/de.js';
import { PAGE_CONTENT } from '../src/utils/constants.js';
import { localizeProjects } from '../src/i18n/localize.js';
import { PROFILE } from '../src/data/humanApi.js';
import { animationLabPaths, animationLabV2Paths } from '../src/pages/AnimationLab/routes.js';
import { labCopy } from '../src/pages/AnimationLab/labCopy.js';
import { labCopyV2 } from '../src/pages/AnimationLabV2/labCopy.js';

const out = new URL('../dist-pages/', import.meta.url);
const shell = new URL('index.html', out);
const html = await readFile(shell, 'utf8');
const origin = 'https://amerkallajo.github.io';
const dictionaries = { ar, en, de };
const prefixes = { ar: '', en: 'portfolio/en/', de: 'portfolio/de/' };
const assets = await readdir(new URL('assets/', out));
const homeFont = {
  ar: assets.find((name) => name.startsWith('alexandria-arabic-wght-normal-')),
  en: assets.find((name) => name.startsWith('space-grotesk-latin-wght-normal-')),
  de: assets.find((name) => name.startsWith('space-grotesk-latin-wght-normal-')),
};

function escape(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function metadata({ lang = 'ar', route = '', title, description, photo = lang === 'en' ? '/og-image.png' : `/og-image-${lang}.jpg`, fallback, home = false, lab = false, previewId }) {
  const local = dictionaries[lang];
  const canonical = `${origin}/${route ? `${route}/` : ''}`;
  const direction = lang === 'ar' ? 'rtl' : 'ltr';
  const pageTitle = escape(title ?? local.meta.title);
  const pageDescription = escape(description ?? local.meta.description);
  const relative = route.replace(/^(?:portfolio\/)?(?:en|de)(?:\/|$)/, '');
  const localized = code => {
    if (previewId) return new URL(localizeProjects(code).find(p => p.id === previewId).url, origin).href;
    return origin + (lab ? lab[code] : '/' + prefixes[code] + (relative ? relative + '/' : ''));
  };
  const arUrl = localized('ar');
  const enUrl = localized('en');
  const deUrl = localized('de');

  const preload = (home || lab) ? [
    home && '<link rel="preload" as="image" href="/images/hero/camera.webp" fetchpriority="high">',
    homeFont[lang] && `<link rel="preload" as="font" type="font/woff2" href="/assets/${homeFont[lang]}" crossorigin>`,
  ].filter(Boolean).join('\n    ') : '';

  const template = lab ? html.replace(/name="robots" content="([^"]*)"/, 'name="robots" content="noindex,nofollow" data-lab-robots="$1"') : html;
  return template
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
    .replace(/<link rel="alternate" hreflang="x-default"/, `<link rel="alternate" hreflang="de" href="${deUrl}" />\n    <link rel="alternate" hreflang="x-default"`)
    .replace(/(<meta property="og:locale" content=")[^"]*/, (_, prefix) => prefix + ({ ar: 'ar_SY', en: 'en_US', de: 'de_DE' }[lang]))
    .replace(/(<meta property="og:locale:alternate" content=")[^"]*/, (_, prefix) => prefix + (lang === 'ar' ? 'en_US' : 'ar_SY'))
    .replace(/(<meta property="og:image:alt" content=")[^"]*/, (_, prefix) => prefix + pageTitle)
    .replace(/(<meta (?:property|name)="(?:og|twitter):image" content=")[^"]*/g, (match, prefix) => photo ? prefix + origin + photo : match)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, (match) => fallback ? `<noscript>${fallback}</noscript>` : match);
}

const link = (href, label) => `<a href="${escape(href)}">${escape(label)}</a>`;

function homeFallback(lang) {
  const copy = editorial[lang];
  const path = '/' + prefixes[lang];
  const projects = cases.map((project) => `<li>${link(`${path}case-studies/${project.id}/`, project[lang].title)}</li>`).join('');
  const demos = localizeProjects(lang).filter(p => p.interactive).map(p => `<li>${link(p.url, p.title)}</li>`).join('');
  const email = `mailto:${PROFILE.email}?subject=${encodeURIComponent(copy.projectSubject)}`;
  return `<main><h1>${escape(copy.brand)}</h1><p>${escape(copy.intro)}</p><p>${link(email, copy.projectInquiry)}</p><h2>${copy.selectedTitle.join(' ')}</h2><ul>${projects}${demos}</ul><p>${link(`${path}work/`, copy.all)} · ${link(`${path}product/`, copy.photosTitle)} · ${link('/human-api.json', 'Human API')} · ${link('/evidence.json', copy.humanProof)} · ${link(lang === 'ar' ? '/ar/' : '/profile.html', copy.aboutProfile)} · ${link('/de/', copy.german)} · ${link(`mailto:${PROFILE.email}`, copy.contactAction)}</p></main>`;
}

async function page(route, content) {
  if (route) await mkdir(new URL(`${route}/`, out), { recursive: true });
  await writeFile(new URL(route ? `${route}/index.html` : 'index.html', out), content);
}

const arabic = metadata({ fallback: homeFallback('ar') });
await page('', metadata({ fallback: homeFallback('ar'), home: true }));
await page('en', metadata({ lang: 'en', route: 'en', fallback: homeFallback('en'), home: true }));
for (const route of ['web', 'proof', 'profile', 'capabilities', 'recommend']) await page(route, arabic);
await page('en/work', metadata({ lang: 'en', route: 'en', fallback: homeFallback('en') }));

for (const [paths, copies] of [[animationLabPaths, labCopy], [animationLabV2Paths, labCopyV2]]) for (const [lang, path] of Object.entries(paths)) {
  const { title, noScript } = copies[lang];
  await page(path.slice(1, -1), metadata({
    lang, route: path.slice(1, -1), lab: paths,
    title: `${title} | ${editorial[lang].brand}`, description: title,
    fallback: `<main><h1>${escape(title)}</h1><p>${escape(noScript)}</p>${link('/' + prefixes[lang], editorial[lang].brand)}</main>`,
  }));
}

const indexed = await publishWorkflows(out, homeFont);
for (const lang of ['en', 'de']) {
  const route = prefixes[lang].replace(/\/$/, '');
  await page(route, metadata({ lang, route, fallback: homeFallback(lang), home: true }));
  await page(route + '/work', metadata({ lang, route, fallback: homeFallback(lang) }));
  indexed.push(origin + '/' + route + '/');
}
for (const [lang, prefix] of [['ar', ''], ['en', 'en/'], ['en', prefixes.en], ['de', prefixes.de]]) {
  const copy = editorial[lang];
  const gallery = `${prefix}product`;
  const samples = PAGE_CONTENT.product.items.map(({ image, id }) =>
    `<a href="${image}"><img loading="lazy" src="${image}" alt="${escape(copy.photosTitle)} ${id}" style="width: min(100%, 340px);height:auto"></a>`
  ).join(' ');
  await page(gallery, metadata({
    lang, route: gallery, 
    title: `${copy.photosTitle} | ${copy.brand}`, description: copy.photosIntro,
    fallback: `<main><h1>${copy.photosTitle}</h1><p>${copy.photosIntro}</p><p>${link('/' + prefix, copy.explore)}</p>${samples}</main>`,
  }));
  indexed.push(origin + '/' + gallery + '/');
  const projects = localizeProjects(lang);
  for (const project of projects.filter(p => p.interactive)) {
    const route = prefix + 'projects/' + project.id;
    const fallback = `<main><h1>${escape(project.title)}</h1><p>${escape(project.summary)}</p><img src="${project.image}" alt="${escape(copy.screenshot(project.title))}" style="max-width:100%"><p>${link('/' + prefix + '#software', copy.explore)}</p></main>`;
    await page(route, metadata({
      lang, route, title: project.title + ' | ' + copy.brand, description: project.summary,
      photo: project.image, fallback,
    }));
    if (prefix !== 'en/') indexed.push(origin + project.url);
  }
  for (const project of projects.filter(p => p.preview)) {
    const route = prefix + 'preview/' + project.id;
    await page(route, metadata({
      lang, route, previewId: project.id, title: project.title + ' | ' + copy.brand, description: project.summary,
      photo: project.image, fallback: '<main>' + link(project.preview, project.title) + '</main>',
    }));
  }
  for (const project of cases) {
    const item = project[lang];
    const { domain, url: primary, source, image: photo, demo } = projects.find(({ id }) => id === project.id);
    const route = `${prefix}case-studies/${project.id}`;
    const action = item.action ?? (demo ? copy.demo : copy.live);
    const links = [[primary, action], [domain, copy.live], [source, copy.source], ['/' + prefix, copy.explore]];
    const fallback = `<main><h1>${escape(item.title)}</h1><p>${escape(item.lead)}</p><a href="${escape(primary)}"><img src="${photo}" alt="${escape(copy.screenshot(item.title))}" style="width:min(100%, 780px);height:auto"></a>${[[copy.challenge, item.brief], [copy.approach, item.approach], [item.outcomeLabel ?? copy.outcome, item.outcome]].map(([heading, paragraph]) => `<h2>${heading}</h2><p>${escape(paragraph)}</p>`).join('')}<p>${links.filter(([href]) => href).map(([href, label]) => link(href, label)).join(' · ')}</p></main>`;
    await page(route, metadata({
      lang, route, 
      title: `${item.title} | ${copy.brand}`, description: item.lead,
      photo: ['vantera', 'kern', 'ovela', 'lodge'].includes(project.theme) ? photo.replace('.webp', '-share.jpg') : photo,
      fallback,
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
