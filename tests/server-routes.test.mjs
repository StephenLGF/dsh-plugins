import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import test from 'node:test'
import { apply as applyTomatoBoard } from '../plugins/tomato-board/lib/index.js'

function loadRoutes(apply, config = {}) {
  const routes = []
  const server = { register(route) { routes.push(route); return () => {} } }
  const ctx = {
    get(name) { assert.equal(name, 'webServer'); return server },
    effect(register) { register() },
  }
  apply(ctx, config)
  return routes
}

test('the workboard owns every PR endpoint without a standalone plugin or duplicate route', () => {
  const routes = loadRoutes(applyTomatoBoard)
  const pr = routes.filter(route => route.path.startsWith('/api/tomato-board/pr/'))
  assert.equal(pr.length, 8)
  assert.equal(new Set(routes.map(route => route.path)).size, routes.length)
  assert.ok(pr.some(route => route.path.endsWith('/conflict/push')))
  assert.ok(pr.some(route => route.path.endsWith('/review/comment')))
  assert.ok(pr.some(route => route.path.endsWith('/upgrade-doc')))
  assert.equal(routes.some(route => route.path.startsWith('/api/pr-assistant')), false)
})

async function invoke(route, request) {
  let body = ''
  const headers = {}
  const response = {
    statusCode: 0,
    setHeader(name, value) { headers[name] = value },
    end(value = '') { body = value },
  }
  await route.handler(request, response)
  return { status: response.statusCode, headers, body: body ? JSON.parse(body) : null }
}

test('tomato transition rejects cross-site mutation before invoking the CLI', async () => {
  const route = loadRoutes(applyTomatoBoard).find(item => item.path === '/api/tomato-board/transition')
  const result = await invoke(route, {
    method: 'POST',
    url: '/api/tomato-board/transition/Gitee-Test-2026-737?transition=done',
    headers: { host: 'localhost:3000', origin: 'https://attacker.example', 'sec-fetch-site': 'cross-site' },
  })
  assert.equal(result.status, 403)
})

test('PR routes reject relative repository paths', async () => {
  const route = loadRoutes(applyTomatoBoard).find(item => item.path === '/api/tomato-board/pr/repository')
  const result = await invoke(route, { method: 'GET', url: '/api/tomato-board/pr/repository?path=relative/repo' })
  assert.equal(result.status, 400)
})

test('opening a tomato item returns the external page instead of a local redirect target', async () => {
  const route = loadRoutes(applyTomatoBoard, {
    tomatoOrigin: 'https://osc.gitee.work',
    tomatoTenant: 'xly-poc',
  }).find(item => item.path === '/api/tomato-board/open')
  const result = await invoke(route, {
    method: 'GET',
    url: '/api/tomato-board/open/GiteeReport-3296',
    headers: { accept: 'application/json' },
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.tomatoUrl, 'https://osc.gitee.work/_team/xly-poc/item/GiteeReport-3296?workspace=GiteeReport&tenant=xly-poc&hiddenHeader=true&from=one&frameless=true')
})

test('read routes reject unsupported methods', async () => {
  const route = loadRoutes(applyTomatoBoard).find(item => item.path === '/api/tomato-board/pr/repository')
  const result = await invoke(route, { method: 'POST', url: '/api/tomato-board/pr/repository?path=/tmp/repo' })
  assert.equal(result.status, 405)
})

test('upgrade doc route reads the generated preview file from the repository root', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'tomato-board-upgrade-doc-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const route = loadRoutes(applyTomatoBoard).find(item => item.path === '/api/tomato-board/pr/upgrade-doc')

  const missing = await invoke(route, { method: 'GET', url: `/api/tomato-board/pr/upgrade-doc?path=${encodeURIComponent(dir)}&number=12` })
  assert.equal(missing.status, 404)

  await writeFile(join(dir, 'upgrade-preview-pr-12.md'), '# 升级文档\n\n- 需求 A\n', 'utf8')
  const found = await invoke(route, { method: 'GET', url: `/api/tomato-board/pr/upgrade-doc?path=${encodeURIComponent(dir)}&number=12` })
  assert.equal(found.status, 200)
  assert.equal(found.body.fileName, 'upgrade-preview-pr-12.md')
  assert.equal(found.body.content, '# 升级文档\n\n- 需求 A\n')
  assert.equal(found.body.truncated, false)
})

test('upgrade doc route rejects invalid input', async () => {
  const route = loadRoutes(applyTomatoBoard).find(item => item.path === '/api/tomato-board/pr/upgrade-doc')
  const relative = await invoke(route, { method: 'GET', url: '/api/tomato-board/pr/upgrade-doc?path=relative/repo&number=12' })
  assert.equal(relative.status, 400)
  const badNumber = await invoke(route, { method: 'GET', url: '/api/tomato-board/pr/upgrade-doc?path=/tmp&number=../../etc/passwd' })
  assert.equal(badNumber.status, 400)
  const wrongMethod = await invoke(route, { method: 'POST', url: '/api/tomato-board/pr/upgrade-doc?path=/tmp&number=12' })
  assert.equal(wrongMethod.status, 405)
})


test('the issue board includes tracking tasks without a type restriction', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'tomato-board-tracking-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const executable = join(dir, 'gitee')
  await writeFile(executable, `#!${process.execPath}
const args = process.argv.slice(2)
const iql = args[args.indexOf('--iql') + 1]
if (args[2] !== 'search' || iql !== '负责人 in [currentUser()]') process.exit(1)
console.log(JSON.stringify({count: 1, items: [{key: 'proxima-12345', name: '跟踪需求实施', itemType: {name: '跟踪任务'}, status: {name: '进行中'}}]}))
`, { mode: 0o755 })
  const route = loadRoutes(applyTomatoBoard, { executable }).find(route => route.path === '/api/tomato-board/items')
  const result = await invoke(route, { method: 'GET', url: '/api/tomato-board/items' })
  assert.equal(result.status, 200)
  assert.equal(result.body.items.length, 1)
  assert.equal(result.body.items[0].itemType, '跟踪任务')
  assert.equal(result.body.items[0].itemKey, 'proxima-12345')
})
