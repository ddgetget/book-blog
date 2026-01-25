// docs/nav.config.js
export const nav = [
    { text: 'Home', link: '/' },


    {
        text: '软件',
        items: [
            {
                text: 'IOS', items: [
                    { text: 'play', link: '/app/ios/game' },
                    { text: 'work', link: '/app/ios/work' }
                ]
            },
            {
                text: 'Android', items: [
                    { text: 'game', link: '/app/android/game' },
                    { text: 'work', link: '/app/android/work' }
                ]
            },
            {
                text: '鸿蒙', items: [
                    { text: 'game', link: '/app/harmony/game' },
                    { text: 'index', link: '/app/harmony/index' }
                ]
            },

        ]
    }, {
        text: '混沌',
        items: [
            { text: '文理学院', link: '/hundun/ArtsSciences/index' },
            { text: '一思维', link: '/hundun/ArtsSciences/01' }
        ]
    }
]