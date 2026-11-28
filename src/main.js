import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/styles/main.css'
import { ensureLoaded } from './lib/content.js'

// 内容改为服务器存储：启动时先拉全量数据，再挂载应用，
// 避免各页面在数据到达前渲染出"空内容"再跳变。
ensureLoaded().finally(() => {
  const app = createApp(App)
  app.use(router)
  app.mount('#app')
})
