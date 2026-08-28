# Layout architecture

桌面采用 `256px sidebar + minmax(0, 1fr)`，顶部栏 sticky，主内容最大宽度 1600px。移动端隐藏侧栏，由遮罩抽屉承载全部导航；数据表在窄屏切换为卡片或允许横向滚动。

路由统一放入 Next.js `(workspace)` route group，共用 `AppShell`，不改变公开 URL。
