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
      <router-link v-for="(link, i) in links" :key="link.path" :to="link.path" class="navbar__mobile-link" :style="{ transitionDelay: (0.15 + i * 0.06) + 's' }" @click="closeDrawer">{{ link.label }}</router-link>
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
  { path: '/sites', label: '站点' },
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
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  height: var(--nav-height);
  display: flex;
  align-items: center;
  transition: background 0.4s var(--ease-out), box-shadow 0.4s var(--ease-out), border-color 0.4s var(--ease-out);
  background: rgba(244, 242, 237, 0.72);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  border-bottom: 1px solid transparent;
}
.navbar--scrolled {
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 6px 30px -12px rgba(35, 34, 32, 0.12);
  border-bottom-color: rgba(35, 34, 32, 0.06);
}
.navbar__inner { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.navbar__logo { display: flex; align-items: center; gap: 11px; font-family: var(--font-serif); font-weight: 700; font-size: 1.06rem; color: var(--color-text); letter-spacing: 0.02em; }
.navbar__logo-mark {
  width: 34px; height: 34px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--grad-brand);
  color: #fdfcf9;
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 0.95rem;
  box-shadow: 0 6px 16px -6px rgba(47, 86, 114, 0.5);
  transition: transform 0.5s var(--ease-spring), box-shadow 0.4s var(--ease-out);
}
.navbar__logo:hover .navbar__logo-mark { transform: rotate(-8deg) scale(1.08); box-shadow: 0 10px 22px -6px rgba(47, 86, 114, 0.55); }
.navbar__logo-text { letter-spacing: 0.01em; }
.navbar__right { display: flex; align-items: center; gap: 18px; }
.navbar__links { display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(255, 255, 255, 0.55); border: 1px solid rgba(35, 34, 32, 0.05); }
.navbar__link {
  position: relative;
  padding: 7px 16px;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: color 0.3s var(--ease-out), background 0.3s var(--ease-out);
  border-radius: 999px;
  letter-spacing: 0.02em;
}
.navbar__link:hover { color: var(--color-accent); }
.navbar__link.active { color: var(--color-accent); background: var(--color-accent-soft); }
.navbar__toggle { display: none; width: 28px; height: 28px; position: relative; z-index: 10; }
.navbar__toggle span { display: block; width: 100%; height: 1.5px; background: var(--color-text); border-radius: 1px; transition: var(--transition-soft); position: absolute; left: 0; }
.navbar__toggle span:nth-child(1) { top: 6px; }
.navbar__toggle span:nth-child(2) { top: 13px; }
.navbar__toggle span:nth-child(3) { top: 20px; }
.navbar__toggle.open span:nth-child(1) { top: 13px; transform: rotate(45deg); }
.navbar__toggle.open span:nth-child(2) { opacity: 0; }
.navbar__toggle.open span:nth-child(3) { top: 13px; transform: rotate(-45deg); }
.navbar__mobile {
  position: fixed;
  top: 0; right: -300px;
  width: 300px; height: 100vh;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  padding: 100px 40px 40px;
  transition: right 0.5s var(--ease-out), visibility 0.5s;
  visibility: hidden;
  border-left: 1px solid var(--color-border);
  box-shadow: var(--color-shadow-lg);
}
.navbar__mobile.open { right: 0; visibility: visible; }
.navbar__mobile.open .navbar__mobile-link { opacity: 1; transform: translateX(0); }
.navbar__mobile-link {
  display: block;
  padding: 16px 0;
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-text-muted);
  border-bottom: 1px solid var(--color-border);
  transition: color 0.3s var(--ease-out), opacity 0.45s var(--ease-out), transform 0.45s var(--ease-out);
  opacity: 0;
  transform: translateX(18px);
}
.navbar__mobile-link:hover { color: var(--color-accent); }
.navbar__scrim { position: fixed; inset: 0; top: var(--nav-height); background: rgba(35, 34, 32, 0.25); z-index: 90; animation: navbar-scrim-in 0.35s ease forwards; backdrop-filter: blur(2px); }
@keyframes navbar-scrim-in { from { opacity: 0; } to { opacity: 1; } }
@media (max-width: 768px) {
  .navbar__links { display: none; }
  .navbar__toggle { display: block; }
  .navbar { background: rgba(244, 242, 237, 0.85); }
}
</style>
