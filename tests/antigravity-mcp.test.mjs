import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import readline from 'node:readline'
import test from 'node:test'

const serverBin = resolve('antigravity/tomato-board/bin/tomato-board-server')
const repoRoot = resolve('.')

function createClient(dataDir) {
  const proc = spawn('bash', [serverBin, `--data-dir=${dataDir}`], {
    stdio: ['pipe', 'pipe', 'pipe'],
  })
  const pending = new Map()
  let nextId = 1
  const rl = readline.createInterface({ input: proc.stdout })
  rl.on('line', (line) => {
    if (!line.trim()) return
    const msg = JSON.parse(line)
    if (msg.id !== undefined && pending.has(msg.id)) {
      const { resolve: res } = pending.get(msg.id)
      pending.delete(msg.id)
      res(msg)
    }
  })
  return {
    send(method, params = {}) {
      const id = nextId++
      return new Promise((res, rej) => {
        const timer = setTimeout(() => {
          pending.delete(id)
          rej(new Error(`Timeout waiting for ${method}`))
        }, 10_000)
        pending.set(id, {
          resolve(val) {
            clearTimeout(timer)
            res(val)
          },
        })
        proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n')
      })
    },
    close() {
      rl.close()
      proc.kill('SIGTERM')
    },
  }
}

test('Antigravity Tomato Studio MCP server handshake, UI resource, tools, prefs, workspaces, and backend bridge', async () => {
  const tempDir = mkdtempSync(join(tmpdir(), 'tomato-studio-test-'))
  const client = createClient(tempDir)
  try {
    const init = await client.send('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } })
    assert.equal(init.result.serverInfo.name, 'tomato-board')
    assert.ok(init.result.capabilities.tools)
    assert.ok(init.result.capabilities.resources)

    const ping = await client.send('ping')
    assert.deepEqual(ping.result, {})

    const resources = await client.send('resources/list')
    const uiRes = resources.result.resources.find(r => r.uri === 'ui://tomato-board/app.html')
    assert.ok(uiRes, 'missing ui://tomato-board/app.html resource')
    assert.equal(uiRes.mimeType, 'text/html;profile=mcp-app')

    const readRes = await client.send('resources/read', { uri: 'ui://tomato-board/app.html' })
    const html = readRes.result.contents[0].text
    assert.equal(readRes.result.contents[0].mimeType, 'text/html;profile=mcp-app')
    assert.ok(Buffer.byteLength(html, 'utf8') < 10 * 1024 * 1024, 'HTML exceeds 10 MiB')
    assert.match(html, /ui\/initialize/, 'bundle should include MCP Apps SDK handshake')

    const toolsRes = await client.send('tools/list')
    const tools = toolsRes.result.tools
    const openTool = tools.find(t => t.name === 'open_tomato_board')
    assert.ok(openTool)
    assert.equal(openTool._meta.ui.resourceUri, 'ui://tomato-board/app.html')
    const entryTypes = openTool._meta['com.google.antigravity/ui'].entrypoints.map(e => e.type)
    assert.deepEqual(entryTypes, ['aux_pane', 'global'])

    for (const appToolName of ['app_api', 'app_prefs_get', 'app_prefs_set', 'app_workspaces_manage']) {
      const tool = tools.find(t => t.name === appToolName)
      assert.ok(tool, `missing ${appToolName}`)
      assert.deepEqual(tool._meta.ui.visibility, ['app'])
    }

    const openCall = await client.send('tools/call', { name: 'open_tomato_board', arguments: {} })
    assert.equal(openCall.result.isError, false)
    assert.equal(openCall.result.structuredContent.initialTab, 'board')

    const setPrefs = await client.send('tools/call', {
      name: 'app_prefs_set',
      arguments: { patch: { 'test.key': 'apple-hig' } },
    })
    assert.equal(setPrefs.result.structuredContent.prefs['test.key'], 'apple-hig')

    const getPrefs = await client.send('tools/call', { name: 'app_prefs_get', arguments: {} })
    assert.equal(getPrefs.result.structuredContent.prefs['test.key'], 'apple-hig')

    const addWs = await client.send('tools/call', {
      name: 'app_workspaces_manage',
      arguments: { action: 'add', path: repoRoot },
    })
    assert.equal(addWs.result.isError, false)
    const foundRepo = addWs.result.structuredContent.workspaces.find(w => w.path === repoRoot)
    assert.ok(foundRepo)

    const removeWs = await client.send('tools/call', {
      name: 'app_workspaces_manage',
      arguments: { action: 'remove', workspaceId: foundRepo.workspaceId },
    })
    assert.ok(!removeWs.result.structuredContent.workspaces.some(w => w.workspaceId === foundRepo.workspaceId))

    const apiCall = await client.send('tools/call', {
      name: 'app_api',
      arguments: { method: 'GET', path: '/api/tomato-board/open/Proxima-123' },
    })
    assert.equal(apiCall.result.structuredContent.status, 200)
    assert.equal(apiCall.result.structuredContent.ok, true)
    assert.match(apiCall.result.structuredContent.data.tomatoUrl, /Proxima-123/)
  } finally {
    client.close()
    rmSync(tempDir, { recursive: true, force: true })
  }
})
