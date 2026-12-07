/**
 * 构建前规范化静态资源的换行符
 *
 * 背景：Windows 上 core.autocrlf=true，工作区里的 .sh 是 CRLF。
 *       VitePress 从工作区拷贝 docs/public/ 到 dist/，导致下载到的
 *       shell 脚本在 Linux 上执行时报 `$'\r': command not found`。
 *
 * 处理：把 docs/public/k8s/ 下的文本类资源统一转成 LF。
 *       这些是下载后要在 Linux 执行的脚本/配置，必须是 Unix 换行。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.resolve(__dirname, '../docs/public')

// 需要 LF 的扩展名
const LF_EXTENSIONS = new Set(['.sh', '.yaml', '.yml', '.toml', '.env', '.example', '.txt', '.md'])

function walk(dir) {
  const files = []
  if (!fs.existsSync(dir)) return files

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...walk(full))
    } else {
      files.push(full)
    }
  }
  return files
}

let converted = 0
let skipped = 0

for (const file of walk(PUBLIC_DIR)) {
  const ext = path.extname(file).toLowerCase()
  if (!LF_EXTENSIONS.has(ext)) continue
  // .env.example 的扩展名是 .example，单独判断
  if (file.endsWith('.env.example') && !LF_EXTENSIONS.has(ext)) continue

  const buf = fs.readFileSync(file)
  // 检测是否含 CRLF
  let hasCrlf = false
  for (let i = 1; i < buf.length; i++) {
    if (buf[i] === 0x0a && buf[i - 1] === 0x0d) {
      hasCrlf = true
      break
    }
  }
  if (!hasCrlf) {
    skipped++
    continue
  }

  // 全部转换为 LF
  const out = Buffer.allocUnsafe(buf.length)
  let j = 0
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0d && buf[i + 1] === 0x0a) continue // 丢弃 CR
    out[j++] = buf[i]
  }
  fs.writeFileSync(file, out.subarray(0, j))
  console.log(`[normalize-eol] ${path.relative(__dirname, file)} -> LF`)
  converted++
}

console.log(`[normalize-eol] 转换 ${converted} 个文件，${skipped} 个已是 LF`)
