export const sidebar = {
    '/app/ios/game': [
        { text: '首页vgames', link: '/app/ios/index.md' },
        { text: '游戏game', link: '/app/ios/play/game.md' },
        { text: '工作game', link: '/app/ios/work/index.md' },
    ],
    '/app/ios/work': [
        { text: '首页work', link: '/app/ios/work/index.md' },
        { text: '游戏work', link: '/app/ios/work/game.md' },
    ],
    '/app/android/game': [

        { text: '游戏game', link: '/app/android/play/game.md' },
        { text: '工作game', link: '/app/android/work/work.md' },
    ],
    '/app/android/work': [

        {
            text: '游戏work', collapsed: true, items: [
                { text: '游戏work', link: '/app/android/splay/game.md' },
                { text: '游戏work2', link: '/app/android/play/game.md' },
                { text: '游戏work3', link: '/app/android/play/game.md' },
            ]
        },
        {
            text: '工作work', collapsed: true, items: [
                {
                    text: '工作work', items: [{ text: '工作work', link: '/app/android/work/index.md' },
                    { text: '工作work', link: '/app/android/work/index.md' }]
                },
                {
                    text: '工作work', items: [{ text: '工作work', link: '/app/android/work/index.md' },
                    { text: '工作work', items: [{ text: '工作work', link: '/app/android/work/index.md' }] }]
                }
            ]
        },
    ],
    '/hundun/ArtsSciences/index': [
        { text: '首页index', link: '/hundun/ArtsSciences/index.md' },
        { text: '01古希腊科学的人文起源', link: '/hundun/ArtsSciences/01.md' },
        { text: '02现代科学的基督教起源', link: '/hundun/ArtsSciences/02.md' },
        { text: '03古典宇宙观', link: '/hundun/ArtsSciences/03.md' },
        { text: '04 牛顿机械论', link: '/hundun/ArtsSciences/04.md' },
    ]
}
