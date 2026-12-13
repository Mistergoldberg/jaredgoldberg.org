import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir,writeFile } from 'node:fs/promises';
import { startServer } from '../scripts/serve.mjs';
import { sectionPages } from '../src/content/section-pages.mjs';
const publicUrl=process.env.SITE_PUBLIC_URL||(process.env.QA_PUBLIC==='1'?'https://qa.jaredgoldberg.org':'');
const production=process.env.PUBLIC_BUILD_ENV==='production';
const routes=[{slug:'',title:'Who decideswhat has value?'},...sectionPages];
const normalize=s=>s.replace(/\s+/g,' ').trim();

test('approved homepage and shared project template: responsive, content, navigation and accessibility', {timeout:300000},async t=>{
 const server=publicUrl?null:await startServer({port:0});const base=publicUrl||`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{});
 const report=[];await mkdir('test-results/skin',{recursive:true});
 try{
  for(const pageData of routes)for(const [width,height]of [[1440,1000],[768,1024],[390,844],[320,568]])await t.test(`${pageData.slug||'home'} ${width}`,async()=>{
   const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
   if(production)await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({status:200,contentType:'text/javascript',body:''}));
   const page=await context.newPage(),errors=[],external=[],bad=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   page.on('request',r=>{if(!r.url().startsWith(base))external.push(r.url())});page.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
   const path=pageData.slug?`/${pageData.slug}/`:'/';assert.equal((await page.goto(base+path)).status(),200);await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('main').count(),1);
   if(!production)assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex, nofollow');
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://jaredgoldberg.org'+path);
   for(const img of await page.locator('img').all()){
    await img.scrollIntoViewIfNeeded();
    await page.waitForFunction(image=>image.complete&&image.naturalWidth>0,await img.elementHandle(),{timeout:15000});
    await img.evaluate(e=>e.decode());
   }
   const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,minFont:Math.min(...[...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize))),font:getComputedStyle(document.body).fontFamily}));
   assert.equal(layout.overflow,false);assert.ok(layout.minFont>=18);assert.match(layout.font,/Raleway/);
   assert.deepEqual((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[]);
   if(pageData.slug){
    assert.equal(await page.locator('h1').innerText(),pageData.h1??pageData.title);
    assert.equal(await page.locator('.project-toc a').count(),pageData.sections.length);
    assert.equal(await page.locator('.project-related a').count(),6);
    assert.equal(await page.locator('.project-related a[aria-current=page]').getAttribute('href'),path);
    for(const [i,section] of pageData.sections.entries()){
     const expected=(section.content??section.paragraphs).filter(b=>typeof b==='string'||b.parts).map(b=>typeof b==='string'?b:b.parts.map(p=>typeof p==='string'?p:(p.emphasis??p.strong??p.link?.label)).join('')).map(normalize);
     const actual=(await page.locator('.article-section').nth(i).locator(':scope > p').allTextContents()).map(normalize);assert.deepEqual(actual,expected);
    }
    assert.deepEqual(await page.locator('.project-destinations a').evaluateAll(a=>a.map(e=>e.getAttribute('href'))),pageData.links.map(l=>l.href));
    const first=page.locator('.project-toc a').first(),href=await first.getAttribute('href');await first.click();
    await page.waitForFunction(id=>document.activeElement?.id===id,href.slice(1));
    if(width===1440)assert.equal(await page.locator('.project-toc nav').evaluate(e=>getComputedStyle(e).position),'sticky');
   }else{
    assert.equal(await page.locator('.entry').count(),6);assert.equal(await page.locator('.article-card').count(),4);
    const frames=await page.locator('.entry').evaluateAll(entries=>entries.map(e=>{const r=(e.querySelector('.entry-photo-frame')??e.querySelector('img')).getBoundingClientRect(),text=e.querySelector('.entry-text').getBoundingClientRect();return {left:r.left,square:Math.abs(r.width-r.height)<1,top:Math.abs(r.top-text.top)<1,stacked:r.bottom<text.top&&Math.abs(r.width-text.width)<1};}));
    assert.ok(frames.every(r=>r.square&&(width<=620?r.stacked:r.top)&&Math.abs(r.left-frames[0].left)<1));
    const track=page.locator('.article-track');await track.focus();await page.keyboard.press('Home');await page.waitForFunction(()=>document.querySelector('.article-track').scrollLeft<2);
    await page.getByRole('button',{name:'Next articles'}).click();await page.waitForFunction(()=>document.querySelector('.article-track').scrollLeft>50);
    await track.focus();await page.keyboard.press('End');await page.waitForFunction(()=>document.querySelector('[data-next]').getAttribute('aria-disabled')==='true');
    await page.keyboard.press('Home');await page.waitForFunction(()=>document.querySelector('.article-track').scrollLeft<2);
   }
   await page.evaluate(()=>{document.activeElement.blur();scrollTo(0,0)});
   if(width===1440||width===390)await page.screenshot({path:`test-results/skin/${pageData.slug||'home'}-${width}.png`,fullPage:['art','picarty'].includes(pageData.slug)});
   assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);if(!production)assert.deepEqual(external,[]);
   report.push({path,width,...layout,axeViolations:0});await context.close();
  });
  for(const pageData of routes)await t.test(`${pageData.slug||'home'} enlarged text and skip navigation`,async()=>{
   const context=await browser.newContext({viewport:{width:720,height:900},reducedMotion:'reduce'});const page=await context.newPage();
   if(production)await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({status:200,body:''}));
   await page.goto(base+(pageData.slug?`/${pageData.slug}/`:'/'));await page.evaluate(()=>document.fonts.ready);
   await page.keyboard.press('Tab');assert.equal(await page.locator('.skip').evaluate(e=>e===document.activeElement),true);
   await page.keyboard.press('Enter');assert.equal(await page.locator('#main-content').evaluate(e=>e===document.activeElement),true);
   await page.addStyleTag({content:'html{font-size:200%}'});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   await context.close();
  });
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto(base+'/');assert.equal(await page.locator('.article-card a').count(),4);assert.equal(await page.locator('.carousel-controls').isVisible(),false);await context.close();
  await writeFile('test-results/skin/browser-validation.json',JSON.stringify({pages:report,enlargedText:true,noScriptCarousel:true},null,2));
 }finally{await browser.close();if(server)await new Promise(r=>server.close(r));}
});
