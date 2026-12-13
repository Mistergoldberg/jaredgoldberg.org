// QA-only prototype adapter. The production build does not read prototypes/.
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { build, digest, files } from './build.mjs';
if (process.env.BUILD_ENV === 'production') throw new Error('The index prototype is local QA only.');
process.env.BUILD_ENV = 'qa';
await build();
await mkdir('dist/prototype', { recursive: true });
for (const name of ['index.html', 'index.css']) await copyFile(`prototypes/index-refresh/${name}`, `dist/prototype/${name}`);
// Keep preview identity and checksums honest after adding the prototype route.
const release = JSON.parse(await readFile('dist/release.json', 'utf8'));
release.prototype = { project: 'JGOR-INDEX-REFRESH-01', path: '/prototype/', productionEligible: false };
await writeFile('dist/release.json', JSON.stringify(release, null, 2) + '\n');
const manifest = JSON.parse(await readFile('dist/artifact-manifest.json', 'utf8'));
for (const name of await files('dist')) if (name !== 'artifact-manifest.json') manifest.files[name] = digest(await readFile(`dist/${name}`));
await writeFile('dist/artifact-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('Index prototype: http://127.0.0.1:18082/prototype/');
