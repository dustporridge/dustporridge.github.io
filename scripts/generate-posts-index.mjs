/**
 * 生成博客文章索引 —— docs/blog/posts.data.json
 *
 * VitePress 页面无法在运行时读取文件系统，但可以通过一个 data 文件
 * （文件名以 .data.json 结尾）引入任意 JSON。构建前扫描 docs/blog/*.md，
 * 解析 front-matter 提取元信息，写入该文件。
 *
 * 由 prebuild 钩子自动调用。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const BLOG_DIR = path.resolve(__dirname, '../docs/blog')
const OUT_FILE = path.join(BLOG_DIR, 'posts.data.json')

/** 极简 YAML front-matter 解析：只处理本项目用到的简单标量与数组 */
function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) return {}

  const data = {}
  let currentKey = null
  let currentList = null

  for (const line of match[1].split(/\r?\n/)) {
    // 列表项 "- xxx"
    const listItem = line.match(/^\s*-\s+(.*)$/)
    if (listItem && currentKey) {
      if (!currentList) {
        currentList = []
        data[currentKey] = currentList
      }
      currentList.push(listItem[1].trim().replace(/^["']|["']$/g, ''))
      continue
    }

    // 键值 "key: value"
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/)
    if (!kv) continue

    const [, key, rawValue] = kv
    currentKey = key
    currentList = null

    const value = rawValue.trim()
    if (value === '') {
      // 可能是数组或空值，稍后由列表项填充
      data[key] = []
      currentList = data[key]
      continue
    }

    data[key] = value.replace(/^["']|["']$/g, '')
  }

  return data
}

function stripTitleFromBody(raw) {
  // 去掉 front-matter 后，用首个一级标题作为摘要来源
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').trim()
  const firstHeading = body.match(/^#\s+(.+)$/m)
  if (firstHeading) return firstHeading[1].trim()

  const firstPara = body.match(/^(?:\s*>\s*)?(.+)$/m)
  return firstPara ? firstPara[1].trim().slice(0, 80) : ''
}

function collectPosts(dir) {
  const posts = []

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name.startsWith('.')) continue
      posts.push(...collectPosts(full))
      continue
    }
    if (!entry.name.endsWith('.md')) continue
    // 排除 index.md —— 它是列表页本身，不是文章
    if (entry.name === 'index.md') continue

    const raw = fs.readFileSync(full, 'utf8')
    const data = parseFrontMatter(raw)
    const relative = path.relative(path.resolve(__dirname, '../docs'), full)
    const link = '/' + relative.replace(/\\/g, '/').replace(/\.md$/, '')

    posts.push({
      title: data.title || path.basename(entry.name, '.md'),
      description: data.description || stripTitleFromBody(raw),
      date: data.date || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      link
    })
  }

  return posts
}

const posts = collectPosts(BLOG_DIR).sort((a, b) => {
  // 日期倒序；无日期的排最后
  if (!a.date && !b.date) return a.title.localeCompare(b.title)
  if (!a.date) return 1
  if (!b.date) return -1
  return b.date.localeCompare(a.date)
})

fs.writeFileSync(OUT_FILE, JSON.stringify(posts, null, 2) + '\n', 'utf8')
console.log(`[posts-index] 生成 ${posts.length} 篇文章索引 -> ${path.relative(__dirname, OUT_FILE)}`)
