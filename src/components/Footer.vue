<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <span class="footer__word">Rocky Jiang</span>
        <p class="footer__copy">&copy; {{ year }} 江乐瑜 · 用 Vue &amp; Vite 手工打造</p>
      </div>
      <nav class="footer__links">
        <a href="https://github.com/RockyproJiang" target="_blank" rel="noopener">GitHub</a>
        <a href="mailto:13146617300@163.com">Email</a>
        <router-link to="/admin">Admin</router-link>
        <button type="button" class="footer__top" @click="toTop">
          回到顶部
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M8 13V3M8 3L3.5 7.5M8 3l4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </nav>
    </div>
    <div class="footer__beian">
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">京ICP备2026078608号</a>
      <span class="footer__beian-sep">&middot;</span>
      <a href="https://beian.mps.gov.cn/#/query/webSearch?code=11010502064463" target="_blank" rel="noopener noreferrer"><img src="/beian-icon.png" alt="" class="footer__beian-icon" />京公网安备11010502064463号</a>
    </div>
  </footer>
</template>
<script setup>
const year = new Date().getFullYear()

function toTop() {
  window.scrollTo({ top: 0, behavior: "smooth" })
}
</script>
<style scoped>
.footer {
  position: relative;
  padding: 84px 0 56px;
  margin-top: 60px;
  background:
    radial-gradient(50% 60% at 85% 10%, rgba(191, 100, 64, 0.06), transparent 70%),
    radial-gradient(50% 60% at 10% 90%, rgba(47, 86, 114, 0.07), transparent 70%);
  border-top: 1px solid var(--color-border);
  overflow: hidden;
}
.footer::before {
  content: '';
  position: absolute;
  top: -40px; left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 80px;
  background: radial-gradient(closest-side, rgba(47, 86, 114, 0.10), transparent);
  filter: blur(10px);
  pointer-events: none;
}
.footer__inner { display: flex; justify-content: space-between; align-items: flex-end; gap: 28px; position: relative; }
.footer__word {
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.1;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.footer__copy { margin-top: 12px; font-size: 0.82rem; color: var(--color-text-light); letter-spacing: 0.02em; }
.footer__links { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.footer__links a,
.footer__top {
  font-size: 0.82rem;
  color: var(--color-text-muted);
  padding: 8px 14px;
  border-radius: 999px;
  transition: var(--transition-soft);
  letter-spacing: 0.02em;
}
.footer__links a:hover,
.footer__top:hover {
  color: var(--color-accent);
  background: var(--color-accent-soft);
  transform: translateY(-1px);
}
.footer__top { display: inline-flex; align-items: center; gap: 6px; }
.footer__beian {
  max-width: 1180px;
  margin: 26px auto 0;
  padding-top: 18px;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px 10px;
  font-size: 12px;
  letter-spacing: 0.01em;
  color: var(--color-text-soft, #8a8a8a);
}
.footer__beian a {
  display: inline-flex;
  align-items: center;
  color: inherit;
  text-decoration: none;
  transition: color 0.2s;
}
.footer__beian a:hover { color: var(--color-accent, #bf6440); }
.footer__beian-sep { opacity: 0.45; }
.footer__beian-icon {
  display: inline-block;
  width: 16px;
  height: 16px;
  max-width: none;
  flex: 0 0 auto;
  margin-right: 4px;
  vertical-align: -3px;
}

@media (max-width: 600px) {
  .footer { padding: 60px 0 44px; }
  .footer__inner { flex-direction: column; align-items: flex-start; gap: 22px; }
  .footer__beian { padding-left: 24px; padding-right: 24px; }
}
</style>
