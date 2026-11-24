#!/usr/bin/env node
// Generates the static site from projects.json.
//   node build.js         -> writes index.html and <slug>/index.html
// Edit projects.json (order, titles, videos, images, text) and run it again.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'projects.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function vimeoSrc(id, autoplay) {
  const q = autoplay ? 'autoplay=1&muted=1&loop=1&' : '';
  return `https://player.vimeo.com/video/${id}?${q}byline=0&title=0&portrait=0&dnt=1`;
}

function video(v, title) {
  return `<div class="video" style="aspect-ratio:${v.ratio}">
      <iframe src="${vimeoSrc(v.vimeo, v.autoplay)}" title="${esc(title)} — film" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
    </div>`;
}

function img(i, pre, alt, cls = '') {
  const tag = `<img src="${pre}${i.src}" width="${i.w}" height="${i.h}" alt="${esc(alt)}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`;
  return i.href ? `<a href="${esc(i.href)}" target="_blank" rel="noopener">${tag}</a>` : tag;
}

function block(b, p, pre) {
  switch (b.type) {
    case 'video':
      return `<section class="blk reveal">${video(b, p.title)}</section>`;
    case 'text':
      return `<section class="blk txt ${b.size}${b.align === 'center' ? ' center' : ''} reveal"><p>${b.html}</p></section>`;
    case 'columns': {
      const cols = b.columns.map((c) => {
        const inner = c.items.map((i) => (i.vimeo ? video(i, p.title) : img(i, pre, p.title))).join('\n');
        return `<div class="col" style="flex:${c.width} 1 0">${inner}</div>`;
      });
      return `<section class="blk cols${cols.length > 1 ? ' multi' : ''} reveal">${cols.join('\n')}</section>`;
    }
    case 'feature':
      return `<section class="blk feature reveal">${img(b, pre, p.title)}
      <div class="feature-cap"><span>${esc(b.label)}</span>${esc(b.caption)}</div></section>`;
    case 'stills':
      return `<section class="blk stills reveal">${b.items
        .map((i, n) => `<figure><figcaption>(${n + 1})</figcaption>${img(i, pre, `${p.title} — still ${n + 1}`)}</figure>`)
        .join('\n')}</section>`;
    case 'poster':
      return `<section class="blk poster reveal">${img(b, pre, `${p.title} — poster`)}<p>${b.caption}</p></section>`;
    default:
      throw new Error(`Unknown block type "${b.type}" in ${p.slug}`);
  }
}

function header(pre) {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="bar">
    <a class="logo" href="${pre || './'}" aria-label="${esc(site.name)} — home"><img src="${pre}${site.logo}" width="46" height="46" alt=""></a>
    <a class="contact" href="mailto:${site.email}">Contact</a>
  </div>
</header>`;
}

function page({ title, description, pre, bodyClass, main }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:site_name" content="hugoanddean">
<link rel="icon" href="${pre}${site.logo}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${pre}assets/style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${bodyClass}">
${header(pre)}
<main id="main">
${main}
</main>
<script src="${pre}assets/site.js" defer></script>
</body>
</html>
`;
}

// Home
const work = site.projects
  .map(
    (p, n) => `<li class="reveal"><a href="${p.slug}/">
    <img src="${p.thumb}" alt="${esc(p.title)}" ${n < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    <span class="tag">${esc(p.title)}</span></a></li>`
  )
  .join('\n');
fs.writeFileSync(
  path.join(ROOT, 'index.html'),
  page({
    title: site.title,
    description: 'Hugo & Dean — writers, directors and creative directors. Films, commercials and campaigns.',
    pre: '',
    bodyClass: 'home',
    main: `<h1 class="sr-only">${esc(site.name)} — work</h1>\n<ul class="work">\n${work}\n</ul>`,
  })
);

// Projects
site.projects.forEach((p, n) => {
  const next = site.projects[(n + 1) % site.projects.length];
  const dir = path.join(ROOT, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  const main = `<h1 class="sr-only">${esc(p.title)}</h1>
${p.blocks.map((b) => block(b, p, '../')).join('\n')}
<nav class="pager" aria-label="Projects">
  <a href="../">&larr; All work</a>
  <a href="../${next.slug}/">Next: ${esc(next.title)} &rarr;</a>
</nav>`;
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    page({
      title: `${p.title} | hugoanddean`,
      description: `${p.title} — Hugo & Dean.`,
      pre: '../',
      bodyClass: `project${p.theme === 'dark' ? ' dark' : ''}`,
      main,
    })
  );
});

console.log(`Built index.html and ${site.projects.length} project pages.`);
