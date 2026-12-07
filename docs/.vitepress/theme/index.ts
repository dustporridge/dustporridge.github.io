/**
 * VitePress 主题扩展入口
 *
 * 基于默认主题，增加：
 *   - 全局品牌样式
 *   - 底部仓库快捷链接
 */
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './index.css'
import RepoLink from './components/RepoLink.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 注册全局组件，页脚显示仓库链接
    app.component('RepoLink', RepoLink)
  }
} satisfies Theme
