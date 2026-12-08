/**
 * 移除源码文件里的 UTF-8 BOM。
 *
 * 背景：Windows 上的编辑器 / PowerShell 写文件时可能带入 BOM。
 *       BOM 会让 YAML / JSON / TS 解析器在首字符处出错，
 *       也可能让站点在某些环境下出现隐藏字符。
 *
 * 处理：扫描仓库内受版本控制的文本文件，剥掉 BOM。
 */
import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(__dirname, '..')

const TEXT_EXT = new Set(['.md', '.mts', '.mjs', '.js', '.json', '.yml', '.yaml', '.toml', '.sh', '.txt', '.example', '.env', '.css', '.html'])
const BOM = Buffer.from([0xef, 0xbb, 0xbf])

// 只处理 git 已跟踪的文件 + 未跟踪但位于源码目录下的新文件
function candidateFiles() {
  const tracked = execSync('git ls-files', { cwd: REPO, encoding: 'utf8' })
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  const extra = execSync('git ls-files --others --exclude-standard', { cwd: REPO, encoding: 'utf8' })
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  return [...new Set([...tracked, ...extra])]
}

let fixed = 0
for (const rel of candidateFiles()) {
  const full = path.join(REPO, rel)
  if (!fs.existsSync(full)) continue

  const ext = path.extname(rel).toLowerCase()
  if (!TEXT_EXT.has(ext) && !rel.endsWith('.env.example')) continue
  if (rel.includes('node_modules') || rel.includes('dist') || rel.includes('package-lock.json')) continue

  const buf = fs.readFileSync(full)
  if (buf.length < 3 || !buf.subarray(0, 3).equals(BOM)) continue

  fs.writeFileSync(full, buf.subarray(3))
  console.log(`[strip-bom] ${rel}`)
  fixed++
}

console.log(`[strip-bom] 清理 ${fixed} 个文件`)
