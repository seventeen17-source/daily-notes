import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '随手记',
  description: '记录学习、技术与成长',
  base: '/daily-notes/',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts' }
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/seventeen17-source/daily-notes'
      }
    ],
    footer: {
      message: '记录学习，也记录成长。',
      copyright: 'Powered by VitePress'
    }
  }
})
