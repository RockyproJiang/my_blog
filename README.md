# My_Blog · Rocky Jiang 的个人主页

一个纸感文艺风格的个人主页：项目集、兴趣爱好、阅读记录与联系方式。基于 Vue 3 + Vite 6 构建，纯 CSS design tokens，无 UI 库依赖。

## 快速开始

```bash
npm install
npm run dev      # http://localhost:5173/My_Blog/
```

`vite.config.js` 配置了 `base: '/My_Blog/'`，dev server 会自动以该子路径访问。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

## 技术栈

- **Vue 3**（Composition API + `<script setup>`）
- **Vite 6**（构建与 dev server）
- **vue-router 4**（hash 模式，适配 GitHub Pages）
- 纯 CSS design tokens（奶油米黄 / 墨色 / 黛蓝 + 赤陶双色系），无 UI 框架
- **Node.js 内置 `node:sqlite`**（内容后端，无需额外数据库）

## 目录结构

```
My_Blog/
├── index.html               # 入口 HTML（SEO meta 已配齐）
├── vite.config.js           # Vite 配置（base 子路径）
├── public/
│   └── profile.png          # 头像与 favicon
├── server/                  # 内容后端（SQLite，可选，用于多设备同步）
│   ├── package.json
│   └── src/index.js         # 端口 8790，键值内容 API + 登录鉴权
└── src/
    ├── main.js              # 应用入口（先拉取服务器内容再挂载）
    ├── App.vue              # 根组件（NavBar + RouterView + Footer）
    ├── assets/styles/
    │   └── main.css         # design tokens 与全局样式
    ├── components/
    │   ├── NavBar.vue       # 顶部导航（含移动端抽屉）
    │   └── Footer.vue       # 页脚（含回到顶部）
    ├── lib/
    │   ├── api.js           # 后端 API 客户端
    │   ├── content.js       # 统一内容仓库（服务器为主，localStorage 兜底）
    │   ├── interests.js     # 兴趣板块数据层
    │   ├── showcase.js      # 首页「线上作品集」数据层
    │   ├── storage.js       # 图片压缩（上传前 canvas 压缩）
    │   └── useReveal.js     # 滚动进入动画 composable
    ├── router/
    │   └── index.js         # 路由（hash 模式，含 404）
    └── views/
        ├── Home.vue         # 首页（个人导览 + 线上作品集）
        ├── About.vue        # 关于我（简介、荣誉、项目、联系、仓库）
        ├── Projects.vue     # 项目列表（tab 筛选）
        ├── Interests.vue    # 兴趣爱好（五板块 + 快速跳转）
        ├── Admin.vue        # 管理后台（登录后编辑内容）
        └── NotFound.vue     # 404 页面
```

## 内容管理：本地模式 vs 服务器模式

网站的展示内容有两层来源，按优先级叠加：

1. **代码内置默认值**：页面首次打开就能正常显示；
2. **服务器内容（键值存储）**：在 `/admin` 登录后编辑保存，所有设备共享同一份数据。

只运行前端（不启动 `server/`）时，站点照常工作，只是编辑功能不可用。

### 启动内容后端（可选）

需要 Node.js >= 22.5（用到内置 `node:sqlite`）：

```bash
cd server
npm start          # 默认监听 127.0.0.1:8790
```

常用环境变量：

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `PORT` | `8790` | 监听端口 |
| `HOST` | `127.0.0.1` | 监听地址（公网部署建议配合反向代理） |
| `ADMIN_PASSWORD` | 源码内置默认值 | **部署到公网前务必修改**，启动时若未设置会打印警告 |
| `DATA_DIR` / `DB_PATH` | `server/data` / `server/data/blog.db` | SQLite 文件位置 |

接口一览：`GET /api/health`、`POST /api/login`、`GET /api/content`、`GET/PUT /api/content/:key`、`POST /api/content/bulk`。

## 部署到 GitHub Pages

项目已配置 `base: '/My_Blog/'` 与 hash 路由。推荐方式：推送 `main` 分支后由 GitHub Actions 自动部署（`.github/workflows/deploy.yml` 已就位），然后在 Settings → Pages → Source 选择 **GitHub Actions** 即可。注意站点是项目页，访问地址带仓库名子路径（`https://<user>.github.io/My_Blog/`），这与 `base` 配置正好对应。

也可以手动部署：`npm run build` 生成 `dist/`，把 `dist` 内容推到 `gh-pages` 分支（如 `npx gh-pages -d dist`），Settings → Pages → Source 选 `gh-pages` 分支根目录。

## License

[MIT](LICENSE) © 2026 Rocky Jiang
