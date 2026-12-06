import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import About from '@/views/About.vue'
import Projects from '@/views/Projects.vue'
import Sites from '@/views/Sites.vue'
import Interests from '@/views/Interests.vue'
import Admin from '@/views/Admin.vue'
import NotFound from '@/views/NotFound.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: '/projects', name: 'Projects', component: Projects },
  { path: '/sites', name: 'Sites', component: Sites },
  { path: '/interests', name: 'Interests', component: Interests },
  // 兴趣已整合进单页：旧详情链接重定向到 /interests（锚点定位到对应板块）
  { path: '/interests/:id', redirect: (to) => ({ path: '/interests', hash: '#interest-' + (to.params.id || '') }) },
  // 站点结构精简为四页（首页/项目/兴趣/个人）：
  // 阅读归入兴趣页的「阅读」板块；联系方式并入「个人」页
  { path: '/reading', redirect: { path: '/interests', hash: '#interest-reading' } },
  { path: '/contact', redirect: { path: '/about' } },
  { path: '/admin', name: 'Admin', component: Admin },
  // 未匹配的任何路径统一进 404（hash 模式下防空白页）
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
]

const router = createRouter({
  // GitHub Pages 没有单页应用的 fallback 重写规则，history 模式刷新非根路径会 404；
  // hash 模式把路由放在 # 后，刷新始终命中 index.html，部署最省心。
  history: createWebHashHistory(),
  routes,
  // 每次换页回到顶部（hash 路由默认会保留上一次的滚动位置）
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
