# My Blog · Rocky Jiang 的个人主页

一个纸感文艺风格的个人主页：项目作品、成长轨迹、兴趣爱好与联系方式。

## 是什么

个人品牌主页：集中展示项目作品、竞赛经历与阅读记录，并链接到各个 rockyjiang.cn 子站。纯前端构建，内容后端可选。

## 功能

- **项目展示**：作品卡片墙，链接到 campus / syntax / econ / resume / huishi / eld / doll / cake 各子站
- **成长轨迹**：时间线铺开项目、竞赛与证书
- **教育背景 / 技能栈 / 兴趣爱好**：结构化个人信息
- **阅读记录**：书单与短评
- **内容同步**：可选的 Node.js SQLite 后端，多设备同步内容（本地 localStorage 兜底）

## 项目结构

```
├── index.html            # 入口（SEO meta 已配齐）
├── vite.config.js        # Vite 配置（base: '/My_Blog/'）
├── public/               # 头像与 favicon
├── server/               # 内容后端（SQLite，端口 8790，键值 API + 登录鉴权）
└── src/
    ├── main.js           # 应用入口（先拉取服务器内容再挂载）
    ├── App.vue           # 根组件（NavBar + RouterView + Footer）
    ├── assets/styles/    # design tokens 与全局样式
    ├── components/       # NavBar / Footer 等
    ├── lib/              # api.js（后端客户端）/ content.js（内容仓库）/ showcase.js（作品数据）
    └── views/            # Home / About / Projects 等页面
```

## 怎么用

```bash
npm install
npm run dev      # http://localhost:5173/My_Blog/
npm run build
npm run preview
```

不启动 server/ 也能完整浏览（内容走 localStorage）；启动后端后可多设备同步。

## 设计思路

- **纸感视觉**：奶油米黄 + 墨色 + 黛蓝的 design tokens，无 UI 框架，纯 CSS
- **单页多视图**：vue-router hash 模式，天然适配 GitHub Pages 静态托管
- **内容后端可选**：默认纯静态，加一个 SQLite 服务即可获得同步能力

## 技术栈

Vue 3 · Vite 6 · vue-router 4 · Node.js 内置 node:sqlite
