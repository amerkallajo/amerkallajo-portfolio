import { mkdir, writeFile } from 'node:fs/promises';
import { content, languages, flows } from '../public/automation/copy.js';

export async function publishWorkflows(out, fonts) {
  const urls = [];
  for (const lang of languages) {
    const t = content[lang];
    for (const [i, flow] of flows.entries()) {
      const url = code => 'https://amerkallajo.github.io/automation/' + code + '/' + flow + '/';
      const title = t.title[i] + ' · ' + t.name;
      const folder = new URL('automation/' + lang + '/' + flow + '/', out);
      const home = lang === 'ar' ? '/' : '/portfolio/' + lang + '/';
      const font = fonts[lang];
      const fontCss = (name, unicode) => name ? '@font-face{font-family:Studio;src:url(/assets/' + name + ') format("woff2");font-weight:100 900;font-display:swap;' + unicode + '}' : '';
      const html = `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${t.intro[i]}">
  <meta name="theme-color" content="#10101b">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${t.intro[i]}">
  <meta property="og:url" content="${url(lang)}">
  <link rel="canonical" href="${url(lang)}">
  ${languages.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + url(code) + '">').join('\n  ')}
  <style>${fontCss(fonts.en, '')}${lang === 'ar' ? fontCss(font, 'unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF;') : ''}</style>
  <link rel="stylesheet" href="/automation/studio.css">
  <link rel="modulepreload" href="/automation/engine.js">
  <link rel="modulepreload" href="/automation/copy.js">
  <script type="module" src="/automation/studio.js"></script>
</head>
<body data-flow="${flow}">
  <div id="app"><main class="wrap"><a href="${home}#automation">${t.name}</a><h1>${t.title[i]}</h1><p>${t.intro[i]}</p><p>${t.scope}</p><noscript>${({ en: 'Enable JavaScript to run this demo.', de: 'Für die Demo bitte JavaScript aktivieren.', ar: 'فعّل جافاسكربت لتشغيل التجربة.' })[lang]}</noscript></main></div>
</body>
</html>\n`;
      await mkdir(folder, { recursive: true });
      await writeFile(new URL('index.html', folder), html);
      urls.push(url(lang));
    }
  }
  return urls;
}
