import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { paths, render, origin } from '../dist-ssr/server.js';
const template = await readFile('dist/index.html', 'utf8');
for (const path of [...paths, '/404']) {
  const file = 'dist' + (path === '/' ? '/index' : path) + '.html';
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, await render(template, path));
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => '<url><loc>' + origin + p + '</loc></url>').join('\n') +
    '\n</urlset>\n',
);
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
