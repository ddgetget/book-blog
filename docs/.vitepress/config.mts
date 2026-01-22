import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Simon Book Store",
  description: "reading and thinking every day",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      {
        text: '最近在读', items: [
          { text: '罗振宇推荐', link: '/luozhenlyu' },
          {
            text: '狼图腾2', items: [
              { text: '狼图腾', link: '/recent' },
              { text: '狼图腾2', link: '/recent1' }]
          }, {
            text: '其他', items: [
              { text: '其他1', link: '/recent2' },
              { text: '其他2', link: '/recent3' }]
          }
        ]
      },
    ],

    sidebar: {
      "/recent": [
        {
          text: '最近',
          items: [
            { text: '狼图腾', link: '/recent/bxEYR1zAbZMmVzK4p1oxl67XeNaB83Olnow92GJERgryYQdDnqjkPLvO5eOZ8Nqr' },
            { text: '狼图腾2', link: '/recent/bxEYR1zAbZMmVzK4p1oxl67XeNaB83Olnow92GJERgryYQdDnqjkPLvO5eOZ8Nqr' },
          ]
        },

      ],
      "/luozhenlyu": [
        {
          text: '罗振宇推荐',
          items: [
            { text: '狼图腾', link: '/luozhenlyu/bxEYR1zAbZMmVzK4p1oxl67XeNaB83Olnow92GJERgryYQdDnqjkPLvO5eOZ8Nqr' },
            { text: '狼图腾2', link: '/luozhenlyu/bxEYR1zAbZMmVzK4p1oxl67XeNaB83Olnow92GJERgryYQdDnqjkPLvO5eOZ8Nqr' },
          ]
        },
      ],
    }
    ,
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ],
    // 上/下一篇导航
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },


    // 回到顶部按钮
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  }
})
