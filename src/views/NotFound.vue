<template>
  <div class="page nf-page">
    <div class="container">
      <div class="nf-card card">
        <span class="nf-code mono">404</span>
        <h1 class="nf-title">页面走丢了</h1>
        <p class="nf-desc">你要找的地址不存在，或它已经被移动到别处。</p>
        <div class="nf-actions">
          <router-link to="/" class="btn btn-primary">回到首页</router-link>
          <router-link to="/projects" class="btn btn-outline">看看项目</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nf-page { display: flex; align-items: center; justify-content: center; padding: 80px 0; }
.nf-card { max-width: 460px; width: 100%; text-align: center; padding: 56px 36px; }
.nf-code { font-family: var(--font-serif); font-size: 3.2rem; font-weight: 700; color: var(--color-terra-deep); letter-spacing: 0.08em; display: block; margin-bottom: 8px; }
.nf-title { font-family: var(--font-serif); font-size: 1.4rem; font-weight: 700; margin-bottom: 10px; }
.nf-desc { font-size: 0.88rem; color: var(--color-text-muted); margin-bottom: 28px; line-height: 1.8; font-family: var(--font-cn); }
.nf-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.mono { font-family: var(--font-mono, monospace); }
</style>
