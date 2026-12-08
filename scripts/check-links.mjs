/**
 * 校验构建产物中的站内链接在 GitHub Pages 上能否正常访问。
 *
 * GitHub Pages 的规则：
 *   /dir/index.html  ->  /dir/   可访问
 *   /file.html       ->  /file   可访问；/file/ 会 404（Pages 不做 URL 重写）
 *
 * 把产物里的所有文件（页面 + 静态资源）建成索引，
 * 再逐页检查指向站内的 href 是否真的有对应文件。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '../docs/.vitepress/dist')

// 这些扩展名按静态资源处理，不参与页面死链判定
const ASSET_EXT = /\.(js|css|svg|png|jpe?g|webp|woff2?|ttf|eot|ico|xml|txt|json|webmanifest|ya?ml|toml|sh|env|example)$/i

/** 递归收集产物中的所有文件，返回相对 ROOT 的 POSIX 风格路径 */
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full, out)
    } else {
      out.push(path.relative(ROOT, full).split(path.sep).join('/'))
    }
  }
  return out
}

/** 建立页面 URL 集合与静态文件 URL 集合 */
function buildIndex() {
  const pages = new Set()
  const files = new Set()

  for (const rel of walk(ROOT)) {
    if (rel.startsWith('assets/')) continue
    if (rel.endsWith('.html')) {
      if (rel === '404.html') continue
      // /dir/index.html -> /dir/   /file.html -> /file
      pages.add(rel.endsWith('/index.html') ? '/' + rel.slice(0, -'index.html'.length) : '/' + rel.slice(0, -'.html'.length))
    } else {
      files.add('/' + rel)
    }
  }

  return { pages, files }
}

/** 该 URL 在 GitHub Pages 上能否取到内容 */
function resolves(url, pages, files) {
  const clean = url.split('#')[0].split('?')[0]
  if (!clean || clean === '/') return true
  if (clean.endsWith('/')) {
    // 目录型路由：Pages 去找 <dir>/index.html
    return pages.has(clean)
  }
  // 单文件：Pages 把 /foo 映射到 /foo.html
  return pages.has(clean) || files.has(clean)
}

const { pages, files } = buildIndex()
console.log(`[check-links] 页面 ${pages.size} 个，静态资源 ${files.size} 个`)

const problems = []
for (const rel of walk(ROOT).filter((r) => r.endsWith('.html') && !r.startsWith('assets/') && r !== '404.html')) {
  const content = fs.readFileSync(path.join(ROOT, rel), 'utf8')
  const hrefs = new Set()
  for (const m of content.matchAll(/href="(\/[^"#]*)"/g)) hrefs.add(m[1])

  for (const href of hrefs) {
    if (ASSET_EXT.test(href)) continue
    if (!resolves(href, pages, files)) problems.push([rel, href])
  }
}

if (problems.length === 0) {
  console.log('[check-links] OK — 未发现站内死链')
  process.exit(0)
}

console.error(`[check-links] 发现 ${problems.length} 条死链：`)
for (const [src, dst] of problems) console.error(`  ${src.padEnd(24)} -> ${dst}`)
process.exit(1)
