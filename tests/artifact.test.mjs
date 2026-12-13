import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { files, digest, publicFiles, canonicalPaths } from '../scripts/build.mjs';
import { startServer } from '../scripts/serve.mjs';
import { site, homepage } from '../src/content/homepage.mjs';
import { sectionPages } from '../src/content/section-pages.mjs';
import { escapeHTML as e } from '../src/components/html.mjs';
const articles=JSON.parse(await readFile('src/content/articles.json','utf8'));
const routeFiles=canonicalPaths.map(path=>path==='/'?'index.html':path.slice(1)+'index.html');

test('QA artifact is exact, self-contained, noindex and free of analytics',async()=>{
  const names=await files('dist');
  const manifest=JSON.parse(await readFile('dist/artifact-manifest.json','utf8'));
  const release=JSON.parse(await readFile('dist/release.json','utf8'));
  assert.equal(manifest.schema,3);assert.equal(manifest.environment,'qa');assert.equal(manifest.site,site.identity);
  assert.equal(release.gitSha,manifest.gitSha);assert.equal(release.buildId,manifest.buildId);
  const hashed=names.filter(name=>/^assets\/site\.[a-f0-9]{16}\.(css|js)$/.test(name));
  assert.equal(hashed.length,2);
  assert.deepEqual(names.sort(),[...publicFiles,...routeFiles,...hashed,'media-archives-and-memory/index.html','robots.txt','sitemap.xml','release.json','artifact-manifest.json'].sort());
  assert.deepEqual(Object.keys(manifest.files).sort(),names.filter(name=>name!=='artifact-manifest.json').sort());
  const allowed=new Set(['https://jaredgoldberg.ca/writing/',...articles.map(a=>a.href),...sectionPages.flatMap(p=>p.links.map(l=>l.href)),...canonicalPaths.map(path=>site.origin+path)]);
  for(const name of names){
    const data=await readFile('dist/'+name);
    if(name!=='artifact-manifest.json')assert.equal(digest(data),manifest.files[name],name);
    if(!/\.(html|css|js)$/.test(name))continue;
    const text=data.toString();assert.doesNotMatch(text,/googletagmanager|google-analytics|G-N6X517GEQ2|cloudflareinsights/);
    if(!name.endsWith('.html'))continue;
    assert.match(text,/<meta name="robots" content="noindex, nofollow">/);
    for(const match of text.matchAll(/(?:src|href)="([^"]+)"/g)){
      const ref=match[1];
      if(ref.startsWith('https://')){assert.ok(allowed.has(ref),ref);continue;}
      const [path,fragment]=ref.split('#');
      const target=path?(path==='/'?'index.html':path.slice(1)+(path.endsWith('/')?'index.html':'')):name;
      assert.ok(names.includes(target),`Missing ${ref}`);
      if(fragment)assert.ok((await readFile('dist/'+target,'utf8')).includes(`id="${fragment}"`),`Missing ${ref}`);
    }
  }
  assert.equal(await readFile('dist/robots.txt','utf8'),'User-agent: *\nDisallow: /\n');
  const sitemap=await readFile('dist/sitemap.xml','utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),canonicalPaths.map(p=>site.origin+p));
  assert.doesNotMatch(sitemap,/<lastmod>/);
});

test('homepage and all six project pages retain content, destinations and SEO',async()=>{
  const home=await readFile('dist/index.html','utf8');
  assert.equal(home.match(/class="entry"/g)?.length,6);assert.equal(home.match(/class="article-card"/g)?.length,4);
  assert.match(home,/Who decides<br>what has <em>value\?<\/em>/);
  assert.doesNotMatch(home,/Six ways into the question|home-contact-sheet/);
  for(const section of homepage.sections){assert.ok(home.includes(e(section.summary)));assert.ok(home.includes(`href="${section.href}"`));}
  for(const article of articles){assert.ok(home.includes(e(article.title)));assert.ok(home.includes(`href="${article.href}"`));assert.equal(digest(await readFile('dist'+article.image)),article.sha256);}
  for(const [index,file] of routeFiles.entries()){
    const html=await readFile('dist/'+file,'utf8'),path=canonicalPaths[index];
    assert.equal(html.match(/<h1\b/g)?.length,1);assert.equal(html.match(/<main\b/g)?.length,1);
    assert.ok(html.includes(`<link rel="canonical" href="${site.origin+path}">`));
    const data=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.equal(data['@graph'].find(n=>n['@type']==='WebPage').url,site.origin+path);
    assert.equal(data['@graph'].find(n=>n['@type']==='Person').name,site.name);
    assert.match(html,/class="masthead"/);assert.match(html,/class="footer"/);
    if(!index)continue;
    const page=sectionPages[index-1];
    assert.ok(html.includes(`<title>${e(page.metaTitle??`${page.title} — ${site.name}`)}</title>`));
    assert.ok(html.includes(`<h1>${e(page.h1??page.title)}</h1>`));
    assert.ok(html.includes(`src="${page.media.src}"`));assert.ok(html.includes(`alt="${e(page.media.alt)}"`));
    assert.equal(html.match(/class="article-section"/g)?.length,page.sections.length);
    for(const section of page.sections){
      assert.ok(html.includes(e(section.title)));
      for(const block of section.content??section.paragraphs){
        if(typeof block==='string')assert.ok(html.includes(`<p>${e(block)}</p>`),`${page.slug}: lost paragraph`);
        else if(block.parts)assert.ok(html.includes(`<p>${block.parts.map(p=>typeof p==='string'?e(p):p.emphasis?`<em>${e(p.emphasis)}</em>`:p.strong?`<strong>${e(p.strong)}</strong>`:`<a href="${e(p.link.href)}">${e(p.link.label)}</a>`).join('')}</p>`));
        else {assert.ok(html.includes(e(block.caption)));for(const image of block.images??[block.image]){assert.ok(html.includes(`src="${image.src}"`));assert.ok(html.includes(`srcset="${e(image.srcset)}"`));}}
      }
    }
    for(const link of page.links)assert.ok(html.includes(`href="${e(link.href)}"`));
    assert.equal(html.match(/aria-current="page"/g)?.length,1);
    if(page.mainEntity)assert.deepEqual(data['@graph'].find(n=>n['@type']==='WebPage').mainEntity,page.mainEntity);
  }
});

test('licensed Raleway and supplied favicon are preserved',async()=>{
  const policy=JSON.parse(await readFile('tests/font-policy.json','utf8'));
  const manifest=JSON.parse(await readFile('dist/artifact-manifest.json','utf8'));
  assert.deepEqual(Object.keys(manifest.files).filter(n=>/\.(woff2?|ttf|otf)$/.test(n)).sort(),policy.requiredFiles.slice().sort());
  for(const file of policy.requiredFiles)assert.equal(digest(await readFile('dist/'+file)),policy.sha256);
  assert.match(await readFile('dist/fonts/OFL.txt','utf8'),/SIL OPEN FONT LICENSE Version 1.1/);
  const css=await readFile('dist/'+Object.keys(manifest.files).find(n=>n.endsWith('.css')),'utf8');
  assert.match(css,/font-weight: 100 900/);assert.match(css,/font-display: swap/);assert.match(css,/font-synthesis: none/);
  const favicon=await readFile('dist/favicon.svg','utf8');
  const embedded=favicon.match(/href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/);
  assert.equal(digest(Buffer.from(embedded[1],'base64')),'53d1047bd69bd42fe824e1a8027f8c19b39dd3d1bfcef421048a2a261d92980c');
});

test('HTTP exposes only built files and preserves QA headers',async()=>{
 const server=await startServer({port:0}),base=`http://127.0.0.1:${server.address().port}`;
 try{
  for(const file of await files('dist')){const r=await fetch(base+'/'+file);assert.equal(r.status,200,file);assert.equal(r.headers.get('x-robots-tag'),'noindex, nofollow');assert.match(r.headers.get('cache-control'),/\.[a-f0-9]{16}\.(css|js)$/.test(file)?/immutable/:/no-store/);}
  for(const path of canonicalPaths)assert.equal((await fetch(base+path)).status,200);
  for(const path of ['/.git/config','/.env','/src/site.js','/package.json','/missing'])assert.equal((await fetch(base+path)).status,404);
  assert.equal((await fetch(base+'/',{method:'POST'})).status,405);
 }finally{await new Promise(r=>server.close(r));}
});
