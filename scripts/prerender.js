// Runs after `vite build`. Renders the page to HTML and writes it into dist/index.html, so
// visitors and crawlers get the content before (or without) JavaScript, and preloads the font.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const ssrDir = `${root}node_modules/.prerender`;
const page = `${root}dist/index.html`;
const EMPTY_ROOT = '<div id="root"></div>';

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
  ssr: { noExternal: ['react-icons'] },
});
const { render } = await import(new URL('../node_modules/.prerender/entry-server.js', import.meta.url));

const html = await readFile(page, 'utf8');
if (!html.includes(EMPTY_ROOT)) throw new Error('prerender: no empty #root in dist/index.html');

const font = (await readdir(`${root}dist/assets`)).find(f => /^overpass-latin-wght-normal.*\.woff2$/.test(f));
if (!font) throw new Error('prerender: the Overpass latin font is missing from dist/assets');
const preload = `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin />`;

await writeFile(page, html
  .replace('</title>', () => `</title>\n    ${preload}`)
  .replace(EMPTY_ROOT, () => `<div id="root">${render()}</div>`));
await rm(ssrDir, { recursive: true });
console.log('prerendered dist/index.html');
