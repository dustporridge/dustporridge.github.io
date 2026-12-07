/**
 * VitePress 主题扩展入口
 *
 * 基于默认主题，增加：
 *   - 全局品牌样式（index.css）
 *
 * 页脚的「在 GitHub 上编辑此页」由默认主题的 editLink 配置提供，
 * 无需再自定义 Layout 包装。
 */
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './index.css'

export default {
  extends: DefaultTheme
} satisfies Theme
