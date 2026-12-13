import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { build, digest, files } from './build.mjs';

// A local design exercise; the production build never reads prototypes/.
if (process.env.BUILD_ENV === 'production') throw new Error('Prototype is for local QA only.');
process.env.BUILD_ENV = 'qa';
await build();
await mkdir('dist/prototype', { recursive: true });
await copyFile('prototypes/minimal-index.html', 'dist/prototype/index.html');
const release = JSON.parse(await readFile('dist/release.json', 'utf8'));
release.prototype = { path: '/prototype/', productionEligible: false, design: 'minimal-index' };
await writeFile('dist/release.json', JSON.stringify(release, null, 2) + '\n');
const manifest = JSON.parse(await readFile('dist/artifact-manifest.json', 'utf8'));
for (const name of await files('dist')) {
  if (name !== 'artifact-manifest.json') manifest.files[name] = digest(await readFile(`dist/${name}`));
}
await writeFile('dist/artifact-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('Local prototype: http://127.0.0.1:18082/prototype/');
