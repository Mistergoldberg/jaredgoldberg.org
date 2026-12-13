import { escapeHTML as e } from './html.mjs';
import { renderHeader, renderNavigation } from './navigation.mjs';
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
${analytics(site)}
<link rel="preload" href="/fonts/1Ptug8zYS_SKggPNyC0IT4ttDfA.woff2" as="font" type="font/woff2" crossorigin><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${e(stylesheet)}"><script type="module" src="${e(script)}"></script></head>
<body class="page ${e(bodyClass)}"><a class="skip-link" href="#main-content" data-page-background>Skip to main content</a>
${renderHeader()}${renderNavigation(navigation, path)}`;
}

export function renderFooter(site) {
  return `<footer class="site-footer" data-page-background><div class="layout-shell layout-shell--stage site-footer__inner"><p class="site-footer__identity type-utility">${e(site.footerIdentity)}</p><p class="type-caption">${e(site.role)}</p></div></footer></body></html>\n`;
}

function renderIndexEntry(section) {
  return `<article class="index-entry"><figure class="index-entry__media">${renderMediaSlot({media:section.media})}<figcaption class="type-caption">${e(section.caption)}</figcaption></figure>${renderHeading({level:3,text:section.title})}${renderRichParagraph(section.summary)}<div class="index-entry__action">${renderTextLink({ href: section.href, label: section.action })}</div></article>`;
}

export function renderHomePage({ site, navigation, homepage, stylesheet, script, environment }) {
  const nameLines = (site.nameLines ?? [site.name]).map(line => `<span class="heading-highlight" aria-hidden="true">${e(line)}</span>`).join('');
  const start = renderPageStart({site,navigation,title:site.title,description:homepage.introduction[0],stylesheet,script,path:'/',environment,bodyClass:'home-page'});
  return `${start}
<main id="main-content" tabindex="-1" data-page-background>
  <section class="home-hero" aria-labelledby="home-title"><div class="layout-shell layout-shell--stage home-hero__inner">
    <p class="home-hero__identity type-eyebrow">${e(site.identity)}</p>
    <div class="home-hero__heading"><h1 id="home-title" aria-label="${e(site.name)}">${nameLines}</h1><p class="home-hero__role">${e(site.role)}</p></div>
    <div class="home-hero__introduction">${homepage.introduction.slice(0,1).map(paragraph => `<p>${e(paragraph)}</p>`).join('')}</div>
    <p class="home-hero__index-note type-caption">An institutional index of Jared's practice</p>
  </div></section>
  <div class="home-contact-sheet layout-shell layout-shell--stage" aria-label="Images across the practice">
    <figure>${renderMediaSlot({media:{...homepage.sections.find(section => section.href === '/art/').media,loading:'eager'},variant:'square'})}<figcaption class="type-caption">Art / Duchamped</figcaption></figure>
    <figure>${renderMediaSlot({media:{...homepage.sections.find(section => section.href === '/640x480/').media,loading:'eager'},variant:'square'})}<figcaption class="type-caption">Archives / 640 × 480</figcaption></figure>
    <figure>${renderMediaSlot({media:{...homepage.sections.find(section => section.href === '/community-service/').media,loading:'eager'},variant:'square'})}<figcaption class="type-caption">Public projects / The Money Club</figcaption></figure>
  </div>
  <section id="practice-index" class="home-index" aria-labelledby="practice-index-title"><div class="layout-shell layout-shell--stage">
    <header class="home-index__header">${renderHeading({level:2,id:'practice-index-title',text:homepage.indexHeading})}</header>
    <div class="index-grid">${homepage.sections.map(renderIndexEntry).join('')}</div>
  </div></section>
</main>
${renderFooter(site)}`;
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
  const items = sectionRoutes.map(route => `<li><a href="${e(route.href)}"${route.href === currentPath ? ' aria-current="page"' : ''}>${e(route.label)}</a></li>`).join('');
  return `<nav class="section-page__siblings" aria-labelledby="explore-practice-title">${renderHeading({level:2,id:'explore-practice-title',text:"Explore Jared's practice"})}<ul>${items}</ul></nav>`;
}

export function renderSectionPage({ site, navigation, sectionRoutes, page, stylesheet, script, environment }) {
  const path = `/${page.slug}/`;
  const description = page.description ?? page.sections[0].paragraphs.find(paragraph => typeof paragraph === 'string');
  const toc = page.sections.map(section => `<li><a href="#${section.id ?? slugify(section.title)}">${e(section.tocLabel ?? section.title)}</a></li>`).join('');
  const links = page.links.map(link => `<li>${renderTextLink(link)}</li>`).join('');
  const start = renderPageStart({site,navigation,title:page.metaTitle ?? `${page.title} — ${site.name}`,description,stylesheet,script,path,environment,bodyClass:'section-page',openGraph:page.openGraph,mainEntity:page.mainEntity});
  return `${start}
<main id="main-content" tabindex="-1" data-page-background>
  <header class="section-page__hero"><div class="layout-shell layout-shell--stage">
    ${renderHeading({level:1,text:page.h1 ?? page.title})}
  </div></header>
  <div class="layout-shell layout-shell--stage section-page__media">${renderMediaSlot({media:page.media,placeholder:{label:'Image pending',decorative:true}})}</div>
  <div class="layout-shell layout-shell--stage section-page__layout">
    <aside class="section-page__toc"><nav aria-labelledby="table-of-contents-title">${renderHeading({level:2,id:'table-of-contents-title',text:'Table of contents'})}<ul>${toc}</ul></nav></aside>
    <article class="section-page__article">${page.sections.map(renderArticleSection).join('')}
      <section class="section-page__destinations" aria-labelledby="continue-title">${renderHeading({level:2,id:'continue-title',text:'Continue'})}<ul>${links}</ul></section>
    </article>
    ${renderSiblingNavigation(sectionRoutes, path)}
  </div>
</main>
${renderFooter(site)}`;
}
