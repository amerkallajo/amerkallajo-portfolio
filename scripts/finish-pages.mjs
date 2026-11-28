// GitHub Pages has no rewrites, so each client route gets its own copy of the app shell.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import en from '../src/i18n/en.js';

const out = new URL('../dist-pages/', import.meta.url);
const shell = new URL('index.html', out);
const html = await readFile(shell, 'utf8');

async function page(route, content) {
  await mkdir(new URL(`${route}/`, out), { recursive: true });
  await writeFile(new URL(`${route}/index.html`, out), content);
}

for (const route of ['product', 'web', 'proof', 'profile', 'capabilities', 'recommend']) await page(route, html);

const english = html
  .replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">')
  .replace(/<title>.*?<\/title>/, `<title>${en.meta.title}</title>`)
  .replace(/(<meta name="description" content=")[^"]*/, `$1${en.meta.description}`)
  .replace(/(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*/g, `$1${en.meta.title}`)
  .replace(/(<meta (?:property|name)="(?:og|twitter):description" content=")[^"]*/g, `$1${en.meta.description}`)
  .replace('<link rel="canonical" href="https://amerkallajo.github.io/"', '<link rel="canonical" href="https://amerkallajo.github.io/en/"')
  .replace('property="og:url" content="https://amerkallajo.github.io/"', 'property="og:url" content="https://amerkallajo.github.io/en/"');
await page('en', english);
await page('en/product', english);

await page('context', '<!doctype html><title>Profile</title><meta http-equiv="refresh" content="0;url=/profile.html">');
await copyFile(shell, new URL('404.html', out));
await writeFile(new URL('.nojekyll', out), '');
