# My_Blog · Rocky Jiang 的个人文集

一个纸感文艺风格的个人主页：项目集、兴趣爱好、阅读记录与联系方式。基于 Vue 3 + Vite 6 构建，纯 CSS design tokens，无 UI 库依赖。

## 预览

```bash
npm install
npm run dev
```

启动后访问 http://localhost:5173/My_Blog/ （配置了 `base: '/My_Blog/'`，dev server 会自动以此子路径访问）。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

## 技术栈

- **Vue 3**（Composition API + `<script setup>`）
- **Vite 6**（构建与 dev server）
- **vue-router 4**（hash 模式，适配 GitHub Pages）
- 纯 CSS design tokens（暖纸白 / 墨色 / 赭石强调色），无 UI 框架

## 目录结构

```
My_Blog/
├── index.html               # 入口 HTML
├── vite.config.js           # Vite 配置（base 子路径）
├── public/
│   └── profile.png          # 头像与 favicon
└── src/
    ├── main.js              # 应用入口
    ├── App.vue              # 根组件（NavBar + RouterView + Footer）
    ├── assets/styles/
    │   └── main.css         # design tokens 与全局样式
    ├── components/
    │   ├── NavBar.vue       # 顶部导航（含移动端抽屉）
    │   └── Footer.vue       # 页脚
    ├── router/
    │   └── index.js         # 路由（hash 模式）
    └── views/
        ├── Home.vue         # 首页（hero + 精选项目）
        ├── About.vue        # 关于我（bio、荣誉、联系、仓库）
        ├── Projects.vue     # 项目列表（tab 筛选，数据来自 GitHub 仓库）
        ├── Interests.vue    # 兴趣爱好列表
        ├── InterestDetail.vue # 兴趣动态（localStorage 持久化）
        ├── Reading.vue      # 阅读
        ├── Contact.vue      # 联系方式
        └── Admin.vue        # 管理登录（localStorage token）
```

## 部署到 GitHub Pages

项目已配置 `base: '/My_Blog/'` 与 hash 路由，两种方式任选：

**方式一：gh-pages 分支**

1. `npm run build` 生成 `dist/`
2. 将 `dist` 内容推送到 `gh-pages` 分支（可用 `npx gh-pages -d dist`）：
   ```bash
   npx gh-pages -d dist
   ```
3. 仓库 Settings → Pages → Source 选择 `gh-pages` 分支 `/ (root)`，保存即可。

**方式二：GitHub Actions（推荐，push 自动部署）**

在仓库根新建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

随后在 Settings → Pages → Source 选择 **GitHub Actions**。

## License

建议使用 [MIT License](https://opensource.org/licenses/MIT)——宽松、允许自由使用与修改，只需保留版权声明。在根目录添加 `LICENSE` 文件并在 `package.json` 中加 `"license": "MIT"` 即可。
