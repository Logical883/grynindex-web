// Turns the files in content/ into the `virtual:content` module.
// Only items with status "published" are included, so drafts and archived items never
// reach visitors' browsers. Files starting with "_" are templates. An item with a `date` in the
// future is held back until the first build on or after that date.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { marked } from 'marked'

const ID = 'virtual:content'
const COLLECTIONS = {
  articles: { name: 'articles', markdown: ['body'], required: ['title', 'author', 'date', 'category', 'summary', 'body'] },
  'case-studies': { name: 'caseStudies', markdown: ['scope'], required: ['title', 'institution', 'summary'] },
  resources: { name: 'resources', markdown: [], required: ['title', 'audience', 'type', 'file'] },
  vacancies: { name: 'vacancies', markdown: ['description'], required: ['title', 'location', 'employment', 'description', 'apply'] },
  events: { name: 'events', markdown: [], required: ['title', 'type', 'text', 'cover'] },
  testimonials: { name: 'testimonials', markdown: [], required: ['name', 'quote'] },
}
const STATUSES = ['draft', 'published', 'archived']

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch (e) {
    throw new Error(`${file} is not valid JSON: ${e.message}`, { cause: e })
  }
}

function load(root) {
  const today = new Date().toISOString().slice(0, 10)
  const out = {}
  for (const [folder, { name, markdown, required }] of Object.entries(COLLECTIONS)) {
    const dir = join(root, folder)
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json') && !f.startsWith('_')) : []
    out[name] = files.flatMap((f) => {
      const item = readJson(join(dir, f))
      const where = `content/${folder}/${f}`
      if (!/^[a-z0-9-]+\.json$/.test(f)) throw new Error(`${where}: use lower-case letters, numbers and hyphens in the file name.`)
      if (!STATUSES.includes(item.status)) throw new Error(`${where}: "status" must be draft, published or archived.`)
      if (item.status !== 'published' || (item.date && item.date > today)) return []
      const missing = required.filter((k) => !item[k] || item[k].length === 0)
      if (missing.length) throw new Error(`${where}: cannot be published without ${missing.join(', ')}.`)
      for (const k of markdown) if (item[k]) item[k] = marked.parse(item[k])
      return [{ ...item, slug: f.replace(/\.json$/, '') }]
    }).sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || (b.date || '').localeCompare(a.date || ''))
  }
  for (const s of ['portals', 'budget', 'comparison']) out[s] = readJson(join(root, 'settings', `${s}.json`))
  return out
}

export default function contentPlugin() {
  const root = resolve('content')
  return {
    name: 'site-content',
    resolveId: (id) => (id === ID ? `\0${ID}` : null),
    load(id) {
      if (id !== `\0${ID}`) return null
      return Object.entries(load(root)).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)}`).join('\n')
    },
    configureServer(server) {
      server.watcher.add(root)
      server.watcher.on('all', (_, file) => {
        if (!file.startsWith(root)) return
        const mod = server.moduleGraph.getModuleById(`\0${ID}`)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      })
    },
  }
}
