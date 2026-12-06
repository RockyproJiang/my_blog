# My Blog · Rocky Jiang 的个人主页

一个纸感文艺风格的个人主页：项目作品、成长轨迹、兴趣爱好与联系方式。

## 项目简介

My Blog 是江乐瑜（Rocky Jiang）的个人品牌主页：集中展示项目作品、竞赛经历、教育背景与阅读记录，并链接到 campus / syntax / econ / resume / huishi / eld / doll / cake 各子站。

前端是纯静态的 Vue 单页应用；可选挂一个轻量 Node.js + SQLite 内容后端，把"关于我 / 站点展示 / 兴趣内容"从浏览器 localStorage 搬到服务器，实现多设备同步。不挂后端也完全可用，内容走本地存储。

## 功能特性

| 模块 | 说明 |
| --- | --- |
| 首页 | Hero 区（姓名 / 格言 / 胶囊标签）+ 项目作品卡片墙，链接各子站 |
| 关于 | 成长轨迹时间线（项目 / 竞赛 / 证书）、教育背景、技能栈 |
| 项目 | 作品详情与演示链接（rockyjiang.cn 各子站） |
| 兴趣 / 阅读 | 兴趣板块内容与书单短评 |
| 内容后端（可选） | 内容统一存服务器 SQLite，多设备读写同一份数据 |

## 技术架构

```
浏览器（Vue 3 SPA，hash 路由）
  ├── 默认：内容读 localStorage（纯静态可用）
  └── 检测到后端：改为读写服务器 API
        └── Node.js 后端（node:http + node:sqlite）
              ├── /api/health      健康检查
              ├── /api/login       { password } → { token }
              ├── /api/content     读取全部内容（公开）
              ├── /api/content/:key 读单个键
              ├── PUT /api/content/:key 写单个键（需 token）
              └── POST /api/content/bulk 批量写入（需 token）
```

- 前端 hash 路由（`createWebHashHistory`），天然适配 GitHub Pages 等静态托管，无需服务端路由规则
- 后端零依赖：只用 Node.js 内置 `node:http` 与 `node:sqlite`，不装任何 npm 包
- 鉴权：登录返回 token（30 天有效），写接口需携带

## 项目结构

```
├── index.html            # 入口（SEO meta 已配齐）
├── vite.config.js        # Vite 配置（base: '/My_Blog/'）
├── package.json          # 前端依赖（vue / vue-router / vite）
├── public/
│   └── profile.png       # 头像与 favicon
├── server/               # 内容后端（可选）
│   ├── package.json
│   └── src/index.js      # 端口 8790，键值内容 API + 登录鉴权
└── src/
    ├── main.js           # 应用入口（先拉取服务器内容再挂载）
    ├── App.vue           # 根组件（NavBar + RouterView + Footer）
    ├── assets/styles/    # design tokens 与全局样式（奶油米黄 / 墨色 / 黛蓝）
    ├── components/       # NavBar（含移动端抽屉）/ Footer（含回到顶部）
    ├── lib/
    │   ├── api.js        # 后端 API 客户端
    │   ├── content.js    # 统一内容仓库（服务器为主，localStorage 兜底）
    │   └── showcase.js   # 首页作品数据（各子站链接与说明）
    └── views/            # Home / About / Projects 等页面
```

## 环境要求

- **前端**：Node.js ≥ 18
- **后端**：Node.js ≥ 22.5（`node:sqlite` 需要；推荐 24）
- 数据库：无需外部数据库，SQLite 文件由后端自动创建

## 安装与启动

**仅前端（最快）：**

```bash
npm install
npm run dev      # http://localhost:5173/My_Blog/
npm run build    # 产物 dist/
npm run preview
```

**前端 + 内容后端（多设备同步）：**

```bash
# 终端 1：启动后端
cd server
npm install
node src/index.js        # 监听 127.0.0.1:8790

# 终端 2：启动前端
npm run dev
```

打开页面后若检测到后端可用，内容自动从服务器读取；编辑后保存即写入服务器，任何设备登录同一后端看到的都是同一份内容。

### 配置项（后端环境变量）

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `PORT` | `8790` | 后端监听端口 |
| `HOST` | `127.0.0.1` | 后端监听地址 |
| `DATA_DIR` | `server/data` | SQLite 文件目录 |
| `DB_PATH` | `<DATA_DIR>/blog.db` | SQLite 文件路径 |
| `ADMIN_PASSWORD` | 内置默认值 | 管理登录密码；**生产环境务必用环境变量覆盖** |

内容键名约定（与历史 localStorage 键一致，便于迁移）：`site_about`（关于我）、`site_showcase_v1`（首页展示）、`interest_posts_*`（各兴趣板块）。

## 使用指南

1. 访问首页浏览项目作品墙，点击卡片直达各子站
2. 关于页查看成长轨迹时间线与教育背景
3. 若启用后端：用管理员密码登录后即可编辑"关于我 / 站点展示 / 兴趣内容"，保存后多设备同步
4. 部署到 GitHub Pages：`npm run build` 后把 `dist/` 拷到仓库，`vite.config.js` 的 `base: '/My_Blog/'` 已适配子路径

## 常见问题

**Q：换设备后内容空白 / 是旧内容？**
A：未启动后端时内容只存在那台设备的 localStorage。启动后端并登录后，内容以服务器为准，所有设备同步。

**Q：登录密码忘了？**
A：后端通过 `ADMIN_PASSWORD` 环境变量配置；未设置时使用内置默认值（仅便于首次部署）。生产环境请务必覆盖。

**Q：端口 8790 被占用？**
A：`PORT=9000 node src/index.js` 换端口；前端 `src/lib/api.js` 里同步改后端地址。

**Q：部署到 GitHub Pages 后 API 跨域被拦？**
A：后端与前端不同源时，需在后端加 CORS 头，或把后端与前端放在同一域名下（nginx 反代到同一源）。

**Q：`node:sqlite` 报错 "SQLite is not available"？**
A：Node 版本过低。`node:sqlite` 需要 Node ≥ 22.5，推荐升级到 Node 24。

## 设计思路

- **纸感视觉**：奶油米黄 + 墨色 + 黛蓝的 design tokens，纯 CSS 无 UI 框架，风格统一
- **内容后端可选**：默认纯静态零依赖，加一个 SQLite 服务即获得多设备同步，能力按需启用
- **键名兼容**：后端键名与历史 localStorage 键一致，老数据可无损迁移

## 技术栈

Vue 3（Composition API + `<script setup>`）· Vite 6 · vue-router 4（hash 模式）· Node.js 内置 node:http + node:sqlite

## 许可证

MIT
