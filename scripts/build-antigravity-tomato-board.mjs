import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, chmodSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const repoRoot = fileURLToPath(new URL('..', import.meta.url))
const pluginSrcDir = resolve(repoRoot, 'antigravity/tomato-board')
const backendLib = resolve(repoRoot, 'plugins/tomato-board/lib/index.js')
const backendTarget = resolve(pluginSrcDir, 'server/tomato-backend.mjs')
const distDir = resolve(pluginSrcDir, 'dist')
const outHtml = resolve(distDir, 'app.html')
const installDir = join(homedir(), '.gemini/config/plugins/tomato-board')

// 1. Ensure Harness tomato-board backend is built
if (!existsSync(backendLib)) {
  const buildRes = spawnSync(process.execPath, [resolve(repoRoot, 'scripts/build-tomato-board.mjs')], {
    cwd: repoRoot,
    stdio: 'inherit',
  })
  if (buildRes.status !== 0) process.exit(buildRes.status ?? 1)
}

// 2. Copy compiled Node backend into Antigravity server/
mkdirSync(resolve(pluginSrcDir, 'server'), { recursive: true })
cpSync(backendLib, backendTarget)

// 3. Load esbuild & lightningcss from antigravity/tomato-board/node_modules
const req = createRequire(resolve(pluginSrcDir, 'package.json'))
const esbuild = req('esbuild')
const { transform } = req('lightningcss')

const cssChunks = []
const primitivesShim = resolve(pluginSrcDir, 'src/primitives-shim.tsx')

const cssPlugin = {
  name: 'tomato-css-collector',
  setup(build) {
    build.onResolve({ filter: /^@deepseek-ai\/dsh-client-ui-primitives$/ }, () => ({
      path: primitivesShim,
    }))

    build.onLoad({ filter: /\.module\.css$/ }, (args) => {
      const source = readFileSync(args.path)
      const { code, exports: cssExports } = transform({
        filename: args.path,
        code: source,
        cssModules: { pattern: '[hash]_[local]' },
        minify: true,
      })
      cssChunks.push(`/* ${basename(args.path)} */\n${code.toString()}`)
      const map = {}
      const entries = Object.entries(cssExports ?? {}).sort(([a], [b]) => a.localeCompare(b))
      for (const [key, exp] of entries) map[key] = exp.name
      return {
        contents: `export default ${JSON.stringify(map)};`,
        loader: 'js',
      }
    })

    build.onLoad({ filter: /\.css$/ }, (args) => {
      if (args.path.endsWith('.module.css')) return null
      const source = readFileSync(args.path)
      const { code } = transform({
        filename: args.path,
        code: source,
        minify: true,
      })
      cssChunks.push(`/* ${basename(args.path)} */\n${code.toString()}`)
      return { contents: 'export {};', loader: 'js' }
    })
  },
}

const bundleResult = await esbuild.build({
  entryPoints: [resolve(pluginSrcDir, 'src/AntigravityApp.tsx')],
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'automatic',
  minify: true,
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  nodePaths: [resolve(pluginSrcDir, 'node_modules')],
  plugins: [cssPlugin],
  logLevel: 'info',
})

const jsCode = bundleResult.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const cssCode = cssChunks.join('\n').replace(/<\/style/gi, '<\\/style')

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Tomato Studio</title>
<style>${cssCode}</style>
</head>
<body>
<div id="root"></div>
<script>${jsCode}</script>
</body>
</html>
`

mkdirSync(distDir, { recursive: true })
writeFileSync(outHtml, html, 'utf8')
const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)
if (Buffer.byteLength(html, 'utf8') >= 10 * 1024 * 1024) {
  throw new Error(`dist/app.html exceeds 10 MiB limit (${sizeKb} KiB)`)
}
console.log(`Built ${outHtml} (${sizeKb} KiB)`)

// 4. Sync runtime files to ~/.gemini/config/plugins/tomato-board/
mkdirSync(installDir, { recursive: true })
for (const entry of ['plugin.json', 'mcp_config.json', 'assets', 'bin', 'server', 'dist', 'skills']) {
  const src = join(pluginSrcDir, entry)
  const dst = join(installDir, entry)
  cpSync(src, dst, { recursive: true, force: true })
}
chmodSync(join(installDir, 'bin/tomato-board-server'), 0o755)
console.log(`Synced plugin to ${installDir}`)
