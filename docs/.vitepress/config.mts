import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'DustP 的博客',
  description: '记录技术、踩坑与思考 —— VitePress + GitHub Pages',
  lang: 'zh-CN',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,

  // docs/public/ 下的静态资源（脚本、配置、清单）在构建时原样输出到站点根，
  // VitePress 的死链检查不扫描这些目录，需要显式忽略。
  ignoreDeadLinks: [
    /^\/k8s\/(public|containerd|kubernetes|manifests)\//
  ],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3b82f6' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'DustP 的博客' }],
    ['meta', { property: 'og:description', content: '记录技术、踩坑与思考' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],

  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' }
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'DustP',

    nav: [
      { text: '首页', link: '/' },
      { text: '文档', link: '/k8s/' },
      { text: '博客', link: '/blog/' },
      { text: '归档', link: '/archives/' },
      { text: '关于', link: '/about/' }
    ],

    sidebar: {
      '/k8s/': [
        {
          text: 'K8s 集群部署',
          collapsed: false,
          items: [
            { text: '部署总览', link: '/k8s/' },
            { text: '配置与参数', link: '/k8s/config' },
            { text: '手动部署', link: '/k8s/MANUAL' },
            { text: 'Worker 加入', link: '/k8s/WORKER' },
            { text: '集群规划', link: '/k8s/OVERVIEW' }
          ]
        }
      ]
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    editLink: {
      pattern: 'https://github.com/dustporridge/dustporridge.github.io/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/dustporridge' },
      // simple-icons 里没有通用的 mail 图标，maildotcom 是其中最接近的信封图标
      { icon: 'maildotcom', link: 'mailto:dustporridge@users.noreply.github.com' }
    ],
    footer: {
      message: '基于 VitePress + GitHub Pages 构建',
      copyright: 'Copyright © 2026 DustP'
    },

    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    mobileMenuLabel: '菜单',
    navMenuLabel: '导航',
    returnToTopLabel: '回到顶部',
    langMenuLabel: '切换语言'
  }
})
