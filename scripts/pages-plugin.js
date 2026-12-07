// After the build, writes one HTML file per page (dist/_pages/students.html, ...) with that page's
// own title, description and sharing tags, plus 404.html, sitemap.xml and robots.txt.
// public/.htaccess serves /students from _pages/students.html; an address without a file is a 404.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { createServer } from 'vite'
import contentPlugin from './content-plugin.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export default function pagesPlugin() {
  let env = {}
  let outDir = 'dist'
  return {
    name: 'site-pages',
    apply: 'build',
    configResolved(c) { env = c.env; outDir = c.build.outDir },
    async closeBundle() {
      // Vercel hosts a preview copy, which must not compete with the official site.
      const indexable = env.VITE_ALLOW_INDEXING === 'true' && !process.env.VERCEL
      const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', plugins: [contentPlugin()], server: { middlewareMode: true, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } })
      try {
        const { allPaths, seoFor, tagsFor, SITE_URL } = await server.ssrLoadModule('/src/seo.js')
        const { socials } = await server.ssrLoadModule('/src/data.js')
        const template = readFileSync(resolve(outDir, 'index.html'), 'utf8')
          .replace(/<title>[\s\S]*?<\/title>\s*/, '').replace(/<meta name="(description|robots)"[^>]*>\s*/g, '')
        const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Gryn Index', url: SITE_URL, logo: `${SITE_URL}/images/gryn-logo.svg`, sameAs: socials.map((s) => s.href) }
        const write = (file, path) => {
          const { title, url, metas } = tagsFor(path, indexable)
          const known = file !== '404.html'
          const head = [
            `<title>${esc(title)}</title>`,
            ...metas.map(([attr, key, content]) => `<meta ${attr}="${key}" content="${esc(content)}" />`),
            known && `<link rel="canonical" href="${esc(url)}" />`,
            path === '/' && `<script type="application/ld+json">${JSON.stringify(org).replace(/</g, '\\u003c')}</script>`,
          ].filter(Boolean).join('\n    ')
          const noscript = `<noscript><h1>${esc(title)}</h1><p>${esc(metas[0][2])}</p><p>Please turn on JavaScript to use this website.</p></noscript>`
          const to = resolve(outDir, file)
          mkdirSync(dirname(to), { recursive: true })
          writeFileSync(to, template.replace('</head>', () => `  ${head}\n  </head>`).replace('<div id="root"></div>', () => `<div id="root"></div>\n    ${noscript}`))
        }
        const paths = allPaths()
        for (const p of paths) write(p === '/' ? 'index.html' : `_pages${p}.html`, p)
        write('404.html', '/404')
        writeFileSync(resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.filter((p) => !seoFor(p).pending).map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
        writeFileSync(resolve(outDir, 'robots.txt'), indexable ? `User-agent: *\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n')
      } finally {
        await server.close()
      }
    },
  }
}
