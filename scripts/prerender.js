// Injects the server-rendered page into dist/index.html so search engines and
// social previews get the full content without running JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = resolve(root, 'dist/index.html');
const ssrDir = resolve(root, 'dist-ssr');

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const template = readFileSync(htmlPath, 'utf8');

if (!template.includes('<!--app-html-->')) {
  throw new Error('Placeholder <!--app-html--> not found in dist/index.html');
}

writeFileSync(htmlPath, template.replace('<!--app-html-->', render()));
rmSync(ssrDir, { recursive: true, force: true });
console.log('✓ Pre-rendered dist/index.html');
