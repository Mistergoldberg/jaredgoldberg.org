import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { build, digest, files } from './build.mjs';
import { escapeHTML as e } from '../src/components/html.mjs';

// A local design exercise; the production build never reads prototypes/.
if (process.env.BUILD_ENV === 'production') throw new Error('Prototype is for local QA only.');
process.env.BUILD_ENV = 'qa';
await build();
await mkdir('dist/prototype', { recursive: true });
const articles = JSON.parse(await readFile('prototypes/articles.json', 'utf8'));
const cards = articles.map(article => `<li class="article-card">
  <img class="article-photo" src="./${e(article.image)}" alt="${e(article.alt)}" width="${article.width}" height="${article.height}" loading="lazy" decoding="async">
  <div class="article-copy"><h3><a href="${e(article.href)}">${e(article.title)}</a></h3><p>${e(article.summary)}</p><span class="article-onward" aria-hidden="true">Read article ↗</span></div>
</li>`).join('\n');
const template = await readFile('prototypes/minimal-index.html', 'utf8');
await writeFile('dist/prototype/index.html', template.replace('{{ARTICLE_CARDS}}', cards));
await copyFile('prototypes/article-carousel.js', 'dist/prototype/article-carousel.js');
await mkdir('dist/prototype/article-images', { recursive: true });
for (const article of articles) await copyFile(`prototypes/${article.image}`, `dist/prototype/${article.image}`);
const release = JSON.parse(await readFile('dist/release.json', 'utf8'));
release.prototype = { path: '/prototype/', productionEligible: false, design: 'minimal-index' };
await writeFile('dist/release.json', JSON.stringify(release, null, 2) + '\n');
const manifest = JSON.parse(await readFile('dist/artifact-manifest.json', 'utf8'));
for (const name of await files('dist')) {
  if (name !== 'artifact-manifest.json') manifest.files[name] = digest(await readFile(`dist/${name}`));
}
await writeFile('dist/artifact-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('Local prototype: http://127.0.0.1:18082/prototype/');
