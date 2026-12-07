/**
 * 清理 VitePress 构建产物与缓存
 * 用 Node 内置 API，避免引入 rimraf 依赖
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const targets = [
  path.resolve(__dirname, '../docs/.vitepress/dist'),
  path.resolve(__dirname, '../docs/.vitepress/cache')
]

for (const target of targets) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true })
    console.log(`[clean] 已删除 ${path.relative(__dirname, target)}`)
  } else {
    console.log(`[clean] 跳过（不存在）${path.relative(__dirname, target)}`)
  }
}
