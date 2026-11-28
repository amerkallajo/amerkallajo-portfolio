// GitHub Pages has no rewrites, so each client route gets its own copy of the app shell.
import { copyFile, mkdir, writeFile } from 'node:fs/promises';

const out = new URL('../dist-pages/', import.meta.url);
const shell = new URL('index.html', out);

for (const route of ['product', 'web', 'proof', 'profile', 'capabilities', 'recommend']) {
  await mkdir(new URL(`${route}/`, out), { recursive: true });
  await copyFile(shell, new URL(`${route}/index.html`, out));
}
await mkdir(new URL('context/', out), { recursive: true });
await writeFile(new URL('context/index.html', out), '<!doctype html><title>Profile</title><meta http-equiv="refresh" content="0;url=/profile.html">');
await copyFile(shell, new URL('404.html', out));
await writeFile(new URL('.nojekyll', out), '');
