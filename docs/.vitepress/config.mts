import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Simon Book Store",
  description: "reading and thinking every day",
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]   // 或 /logo.png
  ],

  themeConfig: {
    logo: '/favicon.ico',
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
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' },
      { icon: 'github', link: 'https://github.com/you' },
      { icon: 'twitter', link: 'https://twitter.com/you' },
      {
        icon: {
          svg: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>GitLab</title><path d="m23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z"/></svg>`
        },
        link: 'https://gitlab.com/you'
      }
    ],
    // 上/下一篇导航
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          /**
           * @type {Pick<import('minisearch').Options, 'extractField' | 'tokenize' | 'processTerm'>}
           */
          options: {
            /* ... */
          },
          /**
           * @type {import('minisearch').SearchOptions}
           * @default
           * { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } }
           */
          searchOptions: {
            /* ... */
          }
        }
      }
    },

    // 回到顶部按钮
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  },
  // lastUpdated: true,
  lastUpdated: {
    text: 'Updated at',
    formatOptions: {
      dateStyle: 'full',
      timeStyle: 'medium'
    }
  }
})
