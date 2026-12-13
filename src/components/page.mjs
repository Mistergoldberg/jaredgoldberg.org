import { escapeHTML as e } from './html.mjs';
import { readFileSync } from 'node:fs';
const articles = JSON.parse(readFileSync(new URL('../content/articles.json', import.meta.url), 'utf8'));
import { renderHeading, renderMediaSlot, renderTextLink } from './content-patterns.mjs';

function analytics(site) {
  if (site.googleTagId && !/^G-[A-Z0-9]+$/.test(site.googleTagId)) throw new Error('Invalid Google tag ID');
  return site.googleTagId ? `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${site.googleTagId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${site.googleTagId}');
</script>` : '';
}

function canonicalUrl(site, path) {
  if (site.origin !== 'https://jaredgoldberg.org') throw new Error('Invalid canonical site origin');
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//') || !path.endsWith('/')) {
    throw new Error('Canonical paths must be root-relative directory URLs');
  }
  return `${site.origin}${path}`;
}

function identityData({ site, title, description, canonical, mainEntity }) {
  const websiteId = `${site.origin}/#website`;
  const personId = `${site.origin}/#person`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${site.origin}/`,
        name: site.identity,
        about: {'@id': personId},
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        url: `${site.origin}/`,
        jobTitle: site.role,
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        isPartOf: {'@id': websiteId},
        about: {'@id': personId},
        ...(mainEntity ? {inLanguage: 'en', mainEntity} : {}),
      },
    ],
  };
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function renderPageStart({ site, navigation, title, description, stylesheet, script, path, environment, bodyClass = '', includeSeo = true, openGraph, mainEntity }) {
  if (!['qa','production'].includes(environment)) throw new Error('Invalid publication environment');
  const robots = environment === 'qa' ? '\n<meta name="robots" content="noindex, nofollow">' : openGraph ? '\n<meta name="robots" content="index, follow">' : '';
  const seo = includeSeo ? (() => {
    const canonical = canonicalUrl(site, path);
    const social = openGraph ? Object.entries({
      'og:title': openGraph.title,
      'og:description': openGraph.description,
      'og:type': openGraph.type,
      'og:url': canonical,
      'og:image': `${site.origin}${openGraph.image.src}`,
      'og:image:alt': openGraph.image.alt,
      'og:image:width': openGraph.image.width,
      'og:image:height': openGraph.image.height,
    }).map(([property, content]) => `<meta property="${e(property)}" content="${e(content)}">`).join('') : '';
    return `<link rel="canonical" href="${e(canonical)}">${social}<script type="application/ld+json">${identityData({site,title,description,canonical,mainEntity})}</script>`;
  })() : '';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${robots}<meta name="description" content="${e(description)}">${seo}<title>${e(title)}</title>
${environment === 'production' ? analytics(site) : ''}
<link rel="preload" href="/fonts/1Ptug8zYS_SKggPNyC0IT4ttDfA.woff2" as="font" type="font/woff2" crossorigin><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${e(stylesheet)}"><script type="module" src="${e(script)}"></script></head>
<body id="top" class="site-page ${e(bodyClass)}"><a class="skip" href="#main-content">Skip to content</a>
<div class="page">
<header class="masthead"><a class="name" href="/">${e(site.name)}</a><nav aria-label="Main navigation"><a href="${path === '/' ? '#work' : '/#work'}">The work</a><a href="https://jaredgoldberg.ca/writing/">The writing <span aria-hidden="true">↗</span></a></nav></header>`;
}

export function renderFooter(site) {
  return `<footer class="footer"><p>${e(site.copyright)}</p><p>Artist. Systems designer. Writer.</p><a href="#top">Back to top ↑</a></footer></div></body></html>\n`;
}

function renderIndexEntry(section) {
  const image = `<img class="entry-photo${section.href === '/art/' ? ' entry-photo--duchamped' : ''}" src="${e(section.media.src)}" alt="${e(section.media.alt)}" width="${section.media.width}" height="${section.media.height}" loading="lazy" decoding="async">`;
  return `<article class="entry">${section.href === '/art/' ? `<div class="entry-photo-frame">${image}</div>` : image}<div class="entry-text"><h3><a href="${e(section.href)}">${e(section.title)}</a></h3><p>${e(section.summary)}</p></div><span class="arrow" aria-hidden="true">↗</span></article>`;
}

function renderArticleCarousel() {
  const cards = articles.map(article => `<li class="article-card"><img class="article-photo" src="${e(article.image)}" alt="${e(article.alt)}" width="${article.width}" height="${article.height}" loading="lazy" decoding="async"><div class="article-copy"><h3><a href="${e(article.href)}">${e(article.title)}</a></h3><p>${e(article.summary)}</p><span class="article-onward" aria-hidden="true">Read article ↗</span></div></li>`).join('');
  return `<section id="context" class="context" aria-labelledby="context-heading" aria-roledescription="carousel"><div class="context-header"><div><h2 id="context-heading">The work has context.</h2><p class="context-intro">Articles from Jared Goldberg’s Field Guide.</p></div><div class="carousel-controls" hidden><button type="button" class="carousel-button" data-previous aria-label="Previous articles" aria-controls="article-track" aria-disabled="true">←</button><p class="carousel-status" aria-live="polite" aria-atomic="true"></p><button type="button" class="carousel-button" data-next aria-label="Next articles" aria-controls="article-track" aria-disabled="false">→</button></div></div><ol id="article-track" class="article-track" tabindex="0" aria-label="Articles from jaredgoldberg.ca">${cards}</ol><a class="all-writing" href="https://jaredgoldberg.ca/writing/">Explore all writing <span aria-hidden="true">↗</span></a></section>`;
}

export function renderHomePage({ site, navigation, homepage, stylesheet, script, environment }) {
  const start = renderPageStart({site,navigation,title:site.title,description:homepage.introduction.join(" "),stylesheet,script,path:'/',environment,bodyClass:'home-page'});
  return `${start}<main id="main-content" tabindex="-1"><section class="hero" aria-labelledby="headline"><p class="discipline">${e(homepage.hero.discipline)}</p><h1 id="headline">${e(homepage.hero.firstLine)}<br>${e(homepage.hero.secondLine)} <em>${e(homepage.hero.emphasis)}</em></h1><p class="introduction">${homepage.introduction.map(e).join("<br>")}</p></section><section id="work" aria-labelledby="work-heading"><header class="index-heading"><h2 id="work-heading">${e(homepage.indexHeading)}</h2></header>${homepage.sections.map(renderIndexEntry).join('')}</section>${renderArticleCarousel()}</main>${renderFooter(site)}`;
}

function slugify(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function renderRichParagraph(paragraph) {
  if (typeof paragraph === 'string') return `<p>${e(paragraph)}</p>`;
  if (!Array.isArray(paragraph?.parts)) throw new Error('Unsupported paragraph structure');
  const body = paragraph.parts.map(part => {
    if (typeof part === 'string') return e(part);
    if (typeof part?.emphasis === 'string') return `<em>${e(part.emphasis)}</em>`;
    if (typeof part?.strong === 'string') return `<strong>${e(part.strong)}</strong>`;
    if (typeof part?.link?.label === 'string') {
      if (new URL(part.link.href).protocol !== 'https:') throw new Error('Inline links must use HTTPS');
      return `<a href="${e(part.link.href)}">${e(part.link.label)}</a>`;
    }
    throw new Error('Unsupported rich-text part');
  }).join('');
  return `<p>${body}</p>`;
}

function renderResponsiveImage(image) {
  if (typeof image?.src !== 'string' || !image.src.startsWith('/') || image.src.startsWith('//')) throw new Error('Image src must be a root-relative local path');
  if (typeof image.alt !== 'string') throw new Error('Image alt is required');
  if (!Number.isInteger(image.width) || image.width < 1 || !Number.isInteger(image.height) || image.height < 1) throw new Error('Image dimensions must be positive integers');
  if (typeof image.srcset !== 'string' || typeof image.sizes !== 'string') throw new Error('Responsive image srcset and sizes are required');
  return `<img src="${e(image.src)}" srcset="${e(image.srcset)}" sizes="${e(image.sizes)}" alt="${e(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" fetchpriority="low">`;
}

function renderArticleContent(block) {
  if (typeof block === 'string' || Array.isArray(block?.parts)) return renderRichParagraph(block);
  if (block?.type === 'gallery') {
    const images = block.images.map(image => `<div class="narcissus-gallery__item">${renderResponsiveImage(image)}</div>`).join('');
    return `<figure class="article-media narcissus-gallery"><div class="narcissus-gallery__grid">${images}</div><figcaption class="article-media__caption">${e(block.caption)}</figcaption></figure>`;
  }
  if (block?.type === 'figure') {
    if (block.variant && block.variant !== 'portrait-row-height') throw new Error('Unsupported figure variant');
    const variant = block.variant ? ` narcissus-figure--${block.variant}` : '';
    return `<figure class="article-media narcissus-figure${variant}">${renderResponsiveImage(block.image)}<figcaption class="article-media__caption">${e(block.caption)}</figcaption></figure>`;
  }
  throw new Error('Unsupported article content block');
}

function renderArticleSection(section) {
  const id = section.id ?? slugify(section.title);
  const content = section.content ?? section.paragraphs;
  return `<section class="article-section" aria-labelledby="${id}">${renderHeading({level:2,id,text:section.title})}${content.map(renderArticleContent).join('')}</section>`;
}

function renderSiblingNavigation(sectionRoutes, currentPath) {
  const items = sectionRoutes.map(route => `<li><a href="${e(route.href)}"${route.href === currentPath ? ' aria-current="page"' : ''}><span>${e(route.label)}</span><span aria-hidden="true">${route.href === currentPath ? '—' : '↗'}</span></a></li>`).join('');
  return `<nav class="project-related" aria-labelledby="explore-practice-title"><h2 id="explore-practice-title">Explore the practice.</h2><ul>${items}</ul></nav>`;
}

export function renderSectionPage({ site, navigation, sectionRoutes, page, stylesheet, script, environment }) {
  const path = `/${page.slug}/`;
  const description = page.description ?? page.sections[0].paragraphs.find(paragraph => typeof paragraph === 'string');
  const toc = page.sections.map(section => `<li><a href="#${section.id ?? slugify(section.title)}">${e(section.tocLabel ?? section.title)}</a></li>`).join('');
  const links = page.links.map(link => `<li>${renderTextLink(link)}</li>`).join('');
  const start = renderPageStart({site,navigation,title:page.metaTitle ?? `${page.title} — ${site.name}`,description,stylesheet,script,path,environment,bodyClass:'project-page',openGraph:page.openGraph,mainEntity:page.mainEntity});
  return `${start}
<main id="main-content" tabindex="-1">
  <header class="project-hero"><a class="project-return" href="/#work">← All projects</a><h1>${e(page.h1 ?? page.title)}</h1>${page.subtitle ? `<p class="project-subtitle">${e(page.subtitle)}</p>` : ''}</header>
  <div class="project-media">${renderMediaSlot({media:page.media,placeholder:{label:'Image pending',decorative:true}})}</div>
  <div class="project-layout">
    <aside class="project-toc"><nav aria-labelledby="table-of-contents-title"><h2 id="table-of-contents-title">On this page</h2><ul>${toc}</ul></nav></aside>
    <article class="project-article">${page.sections.map(renderArticleSection).join('')}
      <section class="project-destinations" aria-labelledby="continue-title"><h2 id="continue-title">Continue the exploration.</h2><ul>${links}</ul></section>
    </article>
  </div>
  ${renderSiblingNavigation(sectionRoutes, path)}
</main>
${renderFooter(site)}`;
}
