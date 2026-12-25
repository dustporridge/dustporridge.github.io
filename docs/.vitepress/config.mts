import { defineConfig } from 'vitepress'

const siteUrl = 'https://dustporridge.github.io'
const description = 'Codial 是面向多工程项目的可视化开发工作台：看清功能经过的代码，把改动写成可检查、可验收的任务。'

export default defineConfig({
  title: 'Codial',
  description,
  lang: 'zh-CN',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: siteUrl
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['meta', { name: 'author', content: 'DustP' }],
    ['meta', { name: 'keywords', content: 'Codial,多工程,代码架构,静态分析,ACP,MCP,Spec 驱动开发,GPUI,Rust,业务域,组件预览' }],
    ['link', { rel: 'canonical', href: `${siteUrl}/` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Codial' }],
    ['meta', { property: 'og:title', content: 'Codial · 一个按钮，牵动几个工程？' }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: `${siteUrl}/` }],
    ['meta', { property: 'og:image', content: `${siteUrl}/og.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Codial · 一个按钮，牵动几个工程？' }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: `${siteUrl}/og.svg` }]
  ],

  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' }
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Codial',

    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/' },
      { text: '功能', link: '/guide/architecture' },
      { text: 'Agent', link: '/guide/agent' },
      { text: 'Spec', link: '/guide/spec' },
      { text: 'UI', link: '/guide/ui' },
      { text: '博客', link: 'https://dustporridge.github.io/blog/', target: '_self' }
    ],

    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '产品简介与快速开始', link: '/guide/' }
          ]
        },
        {
          text: '核心概念',
          items: [
            { text: '架构与 L0–L5 分层', link: '/guide/architecture' },
            { text: 'ACP Agent 与 MCP', link: '/guide/agent' },
            { text: 'Spec 驱动开发', link: '/guide/spec' },
            { text: 'UI 设计模式', link: '/guide/ui' }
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
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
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

    socialLinks: [
      { icon: 'github', link: 'https://github.com/dustporridge/codial' }
    ],

    editLink: {
      pattern: 'https://github.com/dustporridge/dustporridge.github.io/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    footer: {
      message: 'Codial · 面向多工程项目的可视化开发工作台 · MIT License',
      copyright: 'Copyright © 2026 DustP'
    },

    docFooter: { prev: '上一页', next: '下一页' },
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    lastUpdatedText: '最后更新于'
  }
})
