<template>
  <header class="navbar" :class="{ 'navbar--scrolled': scrolled }">
    <nav class="container navbar__inner">
      <router-link to="/" class="navbar__logo">
        <span class="navbar__logo-mark">R</span>
        <span class="navbar__logo-text">Rocky Jiang</span>
      </router-link>
      <div class="navbar__right">
        <ul class="navbar__links">
          <li v-for="link in links" :key="link.path">
            <router-link :to="link.path" class="navbar__link" :class="{ active: isActive(link.path) }">
              {{ link.label }}
            </router-link>
          </li>
        </ul>
        <button class="navbar__toggle" @click="toggleDrawer" :class="{ open: mobileOpen }" :aria-expanded="mobileOpen" :aria-label="mobileOpen ? '关闭菜单' : '打开菜单'">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    <div class="navbar__mobile" :class="{ open: mobileOpen }">
      <router-link v-for="link in links" :key="link.path" :to="link.path" class="navbar__mobile-link" @click="closeDrawer">{{ link.label }}</router-link>
    </div>
  </header>
  <div v-if="mobileOpen" class="navbar__scrim" @click="closeDrawer"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)
const links = [
  { path: '/', label: '首页' },
  { path: '/projects', label: '项目' },
  { path: '/interests', label: '兴趣' },
  { path: '/about', label: '个人' }
]
function isActive(path) { return route.path === path || (path === '/interests' && route.path.startsWith('/interests')) }
function handleScroll() { scrolled.value = window.scrollY > 20 }

/* 移动端抽屉：锁定背景滚动、Esc 关闭、遮罩点击关闭 */
function openDrawer() {
  mobileOpen.value = true
  document.body.style.overflow = 'hidden'
}
function closeDrawer() {
  mobileOpen.value = false
  document.body.style.overflow = ''
}
function toggleDrawer() { mobileOpen.value ? closeDrawer() : openDrawer() }
function onKeydown(e) { if (e.key === 'Escape') closeDrawer() }

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: var(--nav-height); display: flex; align-items: center; transition: var(--transition-soft); background: rgba(247, 242, 231, 0.92); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid var(--color-border); }
.navbar--scrolled { background: rgba(247, 242, 231, 0.97); box-shadow: var(--color-shadow-sm); }
.navbar__inner { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.navbar__logo { display: flex; align-items: center; gap: 10px; font-family: var(--font-serif); font-weight: 600; font-size: 1.08rem; color: var(--color-text); letter-spacing: 0.02em; }
.navbar__logo-mark { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--color-accent); color: var(--color-accent); border-radius: 50%; font-family: var(--font-serif); font-weight: 700; font-size: 0.95rem; transition: var(--transition-soft); }
.navbar__logo:hover .navbar__logo-mark { background: var(--color-accent); color: #fffdf6; }
.navbar__logo-text { letter-spacing: 0.01em; }
.navbar__right { display: flex; align-items: center; gap: 20px; }
.navbar__links { display: flex; gap: 4px; }
.navbar__link { position: relative; padding: 8px 14px; font-size: 0.85rem; font-weight: 500; color: var(--color-text-muted); transition: var(--transition-soft); border-radius: var(--radius-sm); }
.navbar__link::after { content: ''; position: absolute; left: 14px; right: 14px; bottom: 2px; height: 2px; background: var(--color-accent); transform: scaleX(0); transform-origin: left; transition: transform 0.25s var(--ease-out); border-radius: 1px; }
.navbar__link:hover { color: var(--color-accent); }
.navbar__link:hover::after { transform: scaleX(0.6); }
.navbar__link.active { color: var(--color-accent); }
.navbar__link.active::after { transform: scaleX(1); }
.navbar__toggle { display: none; width: 28px; height: 28px; position: relative; z-index: 10; }
.navbar__toggle span { display: block; width: 100%; height: 1.5px; background: var(--color-text); border-radius: 1px; transition: var(--transition-soft); position: absolute; left: 0; }
.navbar__toggle span:nth-child(1) { top: 6px; }
.navbar__toggle span:nth-child(2) { top: 13px; }
.navbar__toggle span:nth-child(3) { top: 20px; }
.navbar__toggle.open span:nth-child(1) { top: 13px; transform: rotate(45deg); }
.navbar__toggle.open span:nth-child(2) { opacity: 0; }
.navbar__toggle.open span:nth-child(3) { top: 13px; transform: rotate(-45deg); }
.navbar__mobile { position: fixed; top: 0; right: -280px; width: 280px; height: 100vh; background: var(--color-surface); padding: 100px 40px 40px; transition: right 0.4s var(--ease-out), visibility 0.4s; visibility: hidden; border-left: 1px solid var(--color-border); box-shadow: var(--color-shadow-lg); }
.navbar__mobile.open { right: 0; visibility: visible; }
.navbar__mobile-link { display: block; padding: 16px 0; font-family: var(--font-serif); font-size: 1.1rem; font-weight: 500; color: var(--color-text-muted); border-bottom: 1px solid var(--color-border); transition: var(--transition-soft); }
.navbar__mobile-link:hover { color: var(--color-accent); }
.navbar__scrim { position: fixed; inset: 0; top: var(--nav-height); background: rgba(51, 48, 42, 0.28); z-index: 90; animation: navbar-scrim-in 0.3s ease forwards; }
@keyframes navbar-scrim-in { from { opacity: 0; } to { opacity: 1; } }
@media (max-width: 768px) { .navbar__links { display: none; } .navbar__toggle { display: block; } }
</style>
