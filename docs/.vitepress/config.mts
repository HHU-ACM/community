import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  base: '/community/',
  title: "黄淮学院程序设计社论坛",
  description: "A forum.",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: '讨论区', link: 'https://github.com/HHU-ACM/community/discussions' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/HHU-ACM/community' }
    ]
  }
})
