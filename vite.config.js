import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  // GitHub Pages 子路径部署：仓库部署在 https://rockyprojiang.github.io/My_Blog/ 下，
  // 静态资源需要以 /My_Blog/ 为前缀。Vite dev server 会自动以此路径访问（http://localhost:5173/My_Blog/）。
  base: '/My_Blog/',
  // 本地开发时把接口代理到内容后端（server/src/index.js，默认 127.0.0.1:8790），
  // 这样 npm run dev 下也能直接登录后台、读写服务器内容。
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:8790'
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
