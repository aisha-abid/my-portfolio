// Runs after `vite build`: writes one static HTML file per page, plus sitemap.xml.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import server from '../dist-ssr/entry-server.js'

const { render, pages, notFoundPage, SITE_URL } = server
const dist = fileURLToPath(new URL('../dist', import.meta.url))
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const HEAD = /<!--head-start-->[\s\S]*<!--head-end-->/
const ROOT = '<div id="root"></div>'

if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html is missing the head markers or the empty root element')
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const head = ({ path: route, title, description, schema, noindex }) => {
  const url = `${SITE_URL}${route}`
  const image = `${SITE_URL}/og-image.png`
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
  ]
  if (noindex) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Ayesha Naz" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Ayesha Naz, Full Stack Web Developer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
  )
  return tags.join('\n    ')
}

for (const page of [...pages, notFoundPage]) {
  const html = template
    .replace(HEAD, () => head(page))
    .replace(ROOT, () => `<div id="root">${render(page.path)}</div>`)
  const file = path.join(dist, page.path.endsWith('/') ? `${page.path}index.html` : page.path)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

const urls = pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join('\n')
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
console.log(`Pre-rendered ${pages.length} pages, 404.html and sitemap.xml`)
