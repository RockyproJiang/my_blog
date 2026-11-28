<template>
  <footer class="footer">
    <div class="divider"></div>
    <div class="container footer__inner">
      <p class="footer__copy">&copy; {{ year }} Rocky Jiang &mdash; Built with Vue &amp; Vite</p>
      <div class="footer__links">
        <a href="https://github.com/RockyproJiang" target="_blank" rel="noopener">GitHub</a>
        <span class="footer__sep">&middot;</span>
        <a href="mailto:13146617300@163.com">Email</a>
        <span class="footer__sep">&middot;</span>
        <router-link to="/admin">Admin</router-link>
        <span class="footer__sep">&middot;</span>
        <button type="button" class="footer__top" @click="toTop">回到顶部 ↑</button>
      </div>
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
.footer { padding: 48px 0; margin-top: 48px; }
.footer__inner { display: flex; justify-content: space-between; align-items: center; padding-top: 24px; }
.footer__copy { font-size: 0.82rem; color: var(--color-text-light); letter-spacing: 0.02em; }
.footer__links { display: flex; align-items: center; gap: 10px; }
.footer__links a { font-size: 0.82rem; color: var(--color-text-muted); transition: var(--transition-soft); }
.footer__links a:hover { color: var(--color-accent); }
.footer__sep { color: var(--color-border-hover); font-size: 0.82rem; }
.footer__top { border: none; background: none; padding: 0; cursor: pointer; font: inherit; font-size: 0.82rem; color: var(--color-text-muted); transition: var(--transition-soft); }
.footer__top:hover { color: var(--color-accent); }
@media (max-width: 600px) { .footer__inner { flex-direction: column; gap: 10px; text-align: center; } }
</style>
