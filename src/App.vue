<template>
  <div id="app-root">
    <div class="scroll-progress" :style="{ transform: 'scaleX(' + progress + ')' }"></div>
    <NavBar />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <!-- 过渡纯由 JS 定时器驱动（:css="false"），不依赖 animationend/transitionend 事件 -->
        <transition :css="false" mode="out-in" @enter="onEnter" @leave="onLeave">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'

// 顶部滚动进度条
const progress = ref(0)
function onScroll() {
  const h = document.documentElement
  const max = h.scrollHeight - h.clientHeight
  progress.value = max > 0 ? Math.min(1, h.scrollTop / max) : 0
}

/* 离场：快速淡出，轻微上移 */
function onLeave(el, done) {
  try {
    el.animate?.(
      [{ opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
       { opacity: 0, transform: 'translateY(-8px)', filter: 'blur(4px)' }],
      { duration: 180, easing: 'ease-in', fill: 'forwards' }
    )
  } catch (e) { /* 不支持 WAAPI 时跳过动画 */ }
  setTimeout(done, 180)
}
/* 入场：淡入 + 下移 + 去模糊，丝滑展开 */
function onEnter(el, done) {
  try {
    el.animate?.(
      [{ opacity: 0, transform: 'translateY(16px)', filter: 'blur(6px)' },
       { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }],
      { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' }
    )
  } catch (e) { /* 同上 */ }
  setTimeout(done, 520)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  onScroll()
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<style scoped>
#app-root { display: flex; flex-direction: column; min-height: 100vh; }
.main-content { flex: 1; padding-top: var(--nav-height); position: relative; z-index: 1; }
</style>
