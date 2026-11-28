<template>
  <div id="app-root">
    <NavBar />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <!-- 过渡纯由 JS 定时器驱动（:css="false"），不依赖 animationend/transitionend 事件：
             即使系统禁用动画或浏览器节流，页面切换也不会卡死 -->
        <transition :css="false" mode="out-in" @enter="onEnter" @leave="onLeave">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'

// 离场：淡出 200ms 后 done()（动画只是视觉效果，done 由定时器兜底）
function onLeave(el, done) {
  try {
    el.animate?.(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 200, easing: 'ease-out', fill: 'forwards' }
    )
  } catch (e) { /* 不支持 WAAPI 时跳过动画 */ }
  setTimeout(done, 200)
}
// 入场：淡入 + 8px 上移 350ms，done 由定时器调用
function onEnter(el, done) {
  try {
    el.animate?.(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 350, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    )
  } catch (e) { /* 同上 */ }
  setTimeout(done, 350)
}
</script>

<style scoped>
#app-root { display: flex; flex-direction: column; min-height: 100vh; }
.main-content { flex: 1; padding-top: var(--nav-height); position: relative; z-index: 1; }
</style>