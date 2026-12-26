import { execFileSync } from 'node:child_process'
import { stripTypeScriptTypes } from 'node:module'

const origin = 'https://madebykareem.com'
const key = 'eaf3d8c5bfe1a6bdb9866b72ac9f3faf'
const keyLocation = origin + '/' + key + '.txt'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
const head = process.argv[3] || 'HEAD'
const base = process.argv[2] || 'HEAD~1'
const changed = git('diff', '--name-only', base, head).split('\n').filter(Boolean)
const initial = changed.includes('scripts/indexnow.mjs') && !git('ls-tree', base, 'scripts/indexnow.mjs')
const all = initial || process.env.INDEXNOW_ALL === '1'
const siteChanges = changed.filter(path => /^(app\/|components\/|data\/|lib\/|public\/|next\.config\.|package(-lock)?\.json$)/.test(path))
if (!all && !siteChanges.length) {
  console.log('No published site changes; nothing to submit.')
  process.exit(0)
}
async function projectPaths(ref) {
  const ts = git('show', ref + ':data/projects.ts')
  const js = stripTypeScriptTypes(ts, { mode: 'strip' })
  const { published } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
  return published.map(p => '/work/' + p.slug)
}
const currentProjects = await projectPaths(head)
const oldProjects = changed.includes('data/projects.ts') ? await projectPaths(base) : currentProjects
function staticPages(ref) {
  return git('ls-tree', '-r', '--name-only', ref, '--', 'app').split('\n')
    .filter(path => /^app\/([^\[\]()]+\/)?page\.tsx$/.test(path))
    .map(path => '/' + path.slice(4).replace(/page\.tsx$/, '').replace(/\/$/, ''))
}
const expected = [...staticPages(head), ...currentProjects]
const oldPaths = [...staticPages(base), ...oldProjects]
const removed = oldPaths.filter(path => !expected.includes(path))
const target = process.env.GITHUB_REPOSITORY
if (!target || !process.env.GITHUB_TOKEN) throw new Error('Missing GitHub CI context')
const statusUrl = 'https://api.github.com/repos/' + target + '/commits/' + git('rev-parse', head) + '/status'
let deployed = false
for (let i = 0; i < 36; i++) {
  const res = await fetch(statusUrl, { headers: { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN, Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(10000) })
  if (!res.ok) throw new Error('GitHub deployment status HTTP ' + res.status)
  const data = await res.json()
  const status = data.statuses.find(entry => entry.context === 'Vercel')
  if (status?.state === 'success') { deployed = true; break }
  if (status && ['failure', 'error'].includes(status.state)) throw new Error('Vercel deployment failed')
  await pause(15000)
}
if (!deployed) throw new Error('Production deployment not confirmed; no URLs submitted')
let livePaths
for (let i = 0; i < 12; i++) {
  try {
    const keyRes = await fetch(keyLocation, { cache: 'no-store', signal: AbortSignal.timeout(10000) })
    const keyMatches = keyRes.ok && (await keyRes.text()).trim() === key
    const res = await fetch(origin + '/sitemap.xml', { cache: 'no-store', signal: AbortSignal.timeout(10000) })
    const xml = res.ok ? await res.text() : ''
    const paths = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(match => new URL(match[1])).filter(url => url.origin === origin).map(url => url.pathname)
    if (keyMatches && res.ok && expected.every(path => paths.includes(path)) && removed.every(path => !paths.includes(path))) {
      livePaths = paths; break
    }
  } catch (error) { console.log('Waiting for production: ' + error.message) }
  await pause(10000)
}
if (!livePaths) throw new Error('Production key or sitemap not ready; no URLs submitted')
// The portfolio shares a global footer, guide, project navigation and identity.
// Shared changes can affect all public pages; a change confined to a standalone page only submits that page.
const standalone = new Map([['app/page.tsx', '/'], ['app/privacy/page.tsx', '/privacy'], ['app/terms/page.tsx', '/terms'], ['app/travel-website-design/page.tsx', '/travel-website-design']])
let paths = all || siteChanges.some(path => !standalone.has(path)) ? livePaths : siteChanges.map(path => standalone.get(path))
paths = [...new Set([...paths, ...removed])]
const urlList = paths.map(path => origin + path)
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
  signal: AbortSignal.timeout(15000),
})
if (![200, 202].includes(response.status)) throw new Error('IndexNow HTTP ' + response.status + ': ' + await response.text())
console.log('IndexNow accepted submission: HTTP ' + response.status + '\n' + urlList.join('\n'))
