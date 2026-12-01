import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteUrl = 'https://stalarvision.ru';
const seo = JSON.parse(await readFile(path.join(root, 'src/data/legalPageSeo.json'), 'utf8'));
const template = await readFile(path.join(root, 'scripts/legal-page.template.html'), 'utf8');

const escapeHtml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const render = (page) => {
  const canonical = page.path ? escapeHtml(siteUrl + page.path) : null;
  const values = {
    title: escapeHtml(page.title),
    description: escapeHtml(page.description),
    robots: escapeHtml(page.robots ?? 'index,follow'),
    ogTitle: escapeHtml(page.title),
    ogDescription: escapeHtml(page.ogDescription ?? page.description),
    ogType: 'website',
    canonicalTag: canonical ? '  <link rel="canonical" href="' + canonical + '">\n' : '',
    ogUrlTag: canonical ? '  <meta property="og:url" content="' + canonical + '">\n' : '',
  };
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error('Unknown SEO placeholder: ' + key);
    return values[key];
  });
};

for (const [key, page] of Object.entries(seo)) {
  if (key !== 'notFound' && !/^\/[a-z-]+$/.test(page.path)) {
    throw new Error('Invalid canonical legal path: ' + page.path);
  }
  const output = path.join(root, key === 'notFound' ? '404.html' : page.path.slice(1) + '/index.html');
  const html = render(page);
  const old = await readFile(output, 'utf8').catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (old !== html) {
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html, 'utf8');
  }
  console.log((old === html ? 'unchanged ' : 'generated ') + path.relative(root, output));
}
