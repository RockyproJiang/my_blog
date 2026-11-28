<template>
  <div class="page">
    <!-- 个人导览 -->
    <section class="home-intro">
      <div class="container home-intro__inner reveal">
        <p class="home-intro__hi">你好，我是</p>
        <h1 class="home-intro__name">江乐瑜 <span class="home-intro__name-en">Rocky Jiang</span></h1>
        <p class="home-intro__tagline">金融科技专业学生 · 自学开发者 —— 这里收录我的项目作品、兴趣爱好与成长记录。</p>
        <div class="home-intro__cta">
          <router-link to="/projects" class="btn btn-primary">看看我的项目</router-link>
          <router-link to="/about" class="btn btn-outline">关于我</router-link>
        </div>
      </div>
    </section>

    <!-- 首页直入：发布的网站选择 -->
    <section id="live-sites" class="sites-hero">
      <div class="container">
        <div class="section-header sites-hero__head">
          <span class="section-label">Live Sites</span>
          <h1 class="sites-hero__title">线上作品集</h1>
          <p class="section-subtitle">把想法做成东西，再把东西放上线上——点开卡片，就是能用的成品。</p>
        </div>
        <div class="sites__grid">
          <a v-for="(site, i) in sites" :key="site.id" :href="site.url" target="_blank" rel="noopener"
             class="site-card card reveal" :style="{ transitionDelay: (i * 0.1) + 's' }">
            <div class="site-card__imgwrap">
              <img :src="siteImage(site)" :alt="site.title" class="site-card__img" loading="lazy" />
              <span class="site-card__visit">
                立即访问
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M6 3h7v7M13 3L6.5 9.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
            </div>
            <div class="site-card__body">
              <h3 class="site-card__title">{{ site.title }}</h3>
              <p class="site-card__desc">{{ site.desc }}</p>
              <span class="site-card__url mono">{{ prettyUrl(site.url) }}</span>
            </div>
          </a>
        </div>
        <p class="sites__hint reveal">这些站点的标题、地址与配图可在 <router-link to="/admin" class="sites__admin-link">管理后台</router-link> 中自定义。</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue"
import { loadSites, siteImage } from "../lib/showcase.js"
import { store } from "../lib/content.js"
import { useReveal } from "../lib/useReveal.js"

const { observe } = useReveal()

// 发布的网站（/admin 后台可自定义标题、网址与配图，存服务器）
const sites = ref(loadSites())
watch(() => store.data["site_showcase_v1"], () => { sites.value = loadSites() })
const prettyUrl = (u) => (u || "").replace(/^https?:\/\//, "").replace(/\/$/, "")

onMounted(() => observe())
</script>

<style scoped>
/* 个人导览 */
.home-intro { padding: 88px 0 60px; text-align: center; }
.home-intro__hi { font-size: 0.78rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--color-text-light); margin-bottom: 12px; }
.home-intro__name { font-family: var(--font-serif); font-size: 2.9rem; font-weight: 700; color: var(--color-text); letter-spacing: 0.02em; line-height: 1.15; }
.home-intro__name-en { font-size: 1.15rem; font-weight: 500; color: var(--color-text-muted); letter-spacing: 0.06em; margin-left: 10px; }
.home-intro__tagline { margin: 16px auto 0; max-width: 520px; font-size: 0.92rem; color: var(--color-text-muted); line-height: 1.85; font-family: var(--font-cn); }
.home-intro__cta { margin-top: 28px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

.sites-hero {
  position: relative;
  padding: 72px 0 78px;
  overflow: hidden;
  /* 纸面肌理：极淡的横线，像稿纸（暖褐墨线） */
  background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 47px, rgba(90, 74, 54, 0.03) 47px, rgba(90, 74, 54, 0.03) 48px);
  border-bottom: 1px solid var(--color-border);
}
.sites-hero__head { margin-bottom: 40px; }
.sites-hero__title {
  font-family: var(--font-serif); font-size: 2.9rem; font-weight: 700;
  letter-spacing: 0.01em; color: var(--color-text); margin-top: 14px;
}
/* 发布的网站（首页重点区块：大卡 + 常驻跳转按钮） */
.sites__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; margin-bottom: 20px; }
.site-card { overflow: hidden; cursor: pointer; text-decoration: none; padding: 0; display: flex; flex-direction: column; }
.site-card__imgwrap { position: relative; overflow: hidden; }
.site-card__img { width: 100%; aspect-ratio: 600 / 340; object-fit: cover; display: block; transition: transform 0.45s var(--ease-soft, ease); }
.site-card:hover .site-card__img { transform: scale(1.045); }
.site-card__visit {
  position: absolute; right: 12px; bottom: 12px;
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 0.78rem; font-weight: 600; color: #fff;
  background: rgba(43, 42, 38, 0.78); backdrop-filter: blur(4px);
  border-radius: 4px; padding: 6px 12px;
  transition: var(--transition-soft);
}
.site-card:hover .site-card__visit { background: var(--color-accent); }
.site-card__body { padding: 18px 22px 20px; flex: 1; display: flex; flex-direction: column; }
.site-card__title { font-family: var(--font-serif); font-size: 1.08rem; font-weight: 600; color: var(--color-text); margin-bottom: 7px; letter-spacing: 0.02em; }
.site-card__desc { font-size: 0.85rem; color: var(--color-text-muted); line-height: 1.75; font-family: var(--font-cn); margin-bottom: 10px; flex: 1; }
.site-card__url { font-size: 0.68rem; color: var(--color-text-light); word-break: break-all; }
.sites__hint { text-align: center; font-size: 0.78rem; color: var(--color-text-light); padding-top: 4px; font-family: var(--font-cn); }
.sites__admin-link { color: var(--color-accent); text-decoration: none; border-bottom: 1px solid var(--color-accent-subtle); }
.mono { font-family: var(--font-mono, monospace); }

@media (max-width: 700px) { .sites__grid { grid-template-columns: 1fr; } }

@media (max-width: 768px) {
  .home-intro { padding: 56px 0 40px; }
  .home-intro__name { font-size: 2.1rem; }
  .sites-hero { padding: 44px 0 52px; }
  .sites-hero__title { font-size: 2rem; }
  }
</style>
