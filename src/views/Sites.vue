<template>
  <div class="page sites">
    <div class="container">
      <div class="section-header sites__head reveal">
        <span class="section-label">Live Sites</span>
        <h1 class="section-title">我的线上站点</h1>
        <p class="section-subtitle">
          每一个站点都是从 0 到 1 的落地实践——点开卡片，就是能直接用的真实成品。
        </p>
      </div>

      <div class="sites-bento">
        <a
          v-for="(site, i) in sites"
          :key="site.id"
          :href="site.url"
          target="_blank"
          rel="noopener"
          class="site-card reveal"
          :class="[
            i === 0 ? 'site-card--feature' : '',
            i === 1 ? 'site-card--tall' : '',
            i >= 2 && i <= 5 ? 'site-card--mid' : '',
            i >= 6 ? 'site-card--wide' : '',
          ]"
          :style="{ transitionDelay: (0.07 * (i % 4)) + 's' }"
        >
          <div class="site-card__imgwrap">
            <span class="site-card__accent" :style="{ background: 'linear-gradient(180deg,' + site.color[0] + ',' + site.color[1] + ')' }"></span>
            <img :src="siteImage(site)" :alt="site.title" class="site-card__img" loading="lazy" />
            <span class="site-card__num">{{ String(i + 1).padStart(2, "0") }}</span>
            <span class="site-card__visit">
              立即访问
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M6 3h7v7M13 3L6.5 9.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </div>
          <div class="site-card__body">
            <div class="site-card__top">
              <h2 class="site-card__title">{{ site.title }}</h2>
              <span class="site-card__dot" :style="{ background: 'linear-gradient(135deg,' + site.color[0] + ',' + site.color[1] + ')' }"></span>
            </div>
            <p class="site-card__desc">{{ site.desc }}</p>
            <div class="site-card__foot">
              <span class="mono">{{ prettyUrl(site.url) }}</span>
              <span class="site-card__go">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
            </div>
          </div>
        </a>
      </div>

      <div class="sites__more reveal">
        <router-link to="/projects" class="btn btn-outline">
          浏览全部项目
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </router-link>
        <router-link to="/" class="btn btn-ghost">回到首页</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue"
import { loadSites, siteImage } from "../lib/showcase.js"
import { store } from "../lib/content.js"
import { useReveal } from "../lib/useReveal.js"

const { observe } = useReveal()

// 发布的网站（/admin 后台可自定义标题、网址与配图，存服务器）
const sites = ref(loadSites())
watch(() => store.data["site_showcase_v1"], () => { sites.value = loadSites() })

onMounted(() => observe())

const prettyUrl = (u) => (u || "").replace(/^https?:\/\//, "").replace(/\/$/, "")
</script>

<style scoped>
.mono { font-family: var(--font-mono, ui-monospace, monospace); }

.sites { padding: var(--section-gap) 0 40px; }
.sites__head { text-align: center; margin-bottom: 64px; }
.sites__head .section-subtitle { margin-left: auto; margin-right: auto; }

/* ============ Bento 网格：7+5 / 3×4 / 6×2 ============ */
.sites-bento {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
}
.site-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid rgba(35, 34, 32, 0.06);
  box-shadow: var(--color-shadow-sm);
  text-decoration: none;
  transition: transform 0.55s var(--ease-out), box-shadow 0.55s var(--ease-out), border-color 0.45s var(--ease-out);
}
.site-card::after {
  content: '';
  position: absolute;
  top: 0; bottom: 0;
  left: 0;
  width: 60px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  transform: translateX(-160px) skewX(-18deg);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s var(--ease-out);
}
.site-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--color-shadow-md);
  border-color: var(--color-accent-subtle);
}
.site-card:hover::after { opacity: 1; animation: shine-slide 0.9s var(--ease-out); }

/* 大幅特色卡（第 1 张） */
.site-card--feature { grid-column: span 7; }
.site-card--feature .site-card__img { aspect-ratio: 16 / 8.4; }
.site-card--feature .site-card__title { font-size: 1.32rem; }
.site-card--feature .site-card__desc { font-size: 0.88rem; }

/* 高幅卡（第 2 张） */
.site-card--tall { grid-column: span 5; }
.site-card--tall .site-card__img { aspect-ratio: 16 / 10; }

/* 中幅卡（第 3–6 张） */
.site-card--mid { grid-column: span 3; }
.site-card--mid .site-card__img { aspect-ratio: 16 / 10; }
.site-card--mid .site-card__title { font-size: 0.98rem; }
.site-card--mid .site-card__desc { font-size: 0.78rem; }

/* 宽幅横版卡（第 7 张起）：图左文右 */
.site-card--wide { grid-column: span 6; flex-direction: row; align-items: stretch; }
.site-card--wide .site-card__imgwrap { flex: 0 0 38%; position: relative; }
.site-card--wide .site-card__img { aspect-ratio: auto; height: 100%; }
.site-card--wide .site-card__body { flex: 1; justify-content: center; }
.site-card--wide .site-card__title { font-size: 1.16rem; }
.site-card--wide .site-card__desc { max-width: 46ch; }

.site-card__imgwrap { position: relative; overflow: hidden; }
.site-card__accent {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  z-index: 2;
}
.site-card__img { width: 100%; aspect-ratio: 16 / 9.4; object-fit: cover; display: block; transition: transform 0.8s var(--ease-out), filter 0.8s var(--ease-out); }
.site-card:hover .site-card__img { transform: scale(1.05); filter: saturate(1.1); }

.site-card__num {
  position: absolute;
  left: 14px; top: 12px;
  padding: 4px 11px;
  border-radius: 999px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.68rem;
  font-weight: 600;
  color: #fdfcf9;
  background: rgba(35, 34, 32, 0.55);
  backdrop-filter: blur(6px);
  letter-spacing: 0.08em;
}
.site-card__visit {
  position: absolute;
  right: 14px; bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  color: #fdfcf9;
  background: rgba(35, 34, 32, 0.55);
  backdrop-filter: blur(8px);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s var(--ease-out), transform 0.4s var(--ease-spring), background 0.3s var(--ease-out);
}
.site-card:hover .site-card__visit { opacity: 1; transform: translateY(0); background: var(--color-accent); }

.site-card__body { padding: 20px 22px 22px; display: flex; flex-direction: column; flex: 1; }
.site-card__top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.site-card__title { font-family: var(--font-serif); font-size: 1.1rem; font-weight: 700; color: var(--color-text); letter-spacing: 0.01em; line-height: 1.4; }
.site-card__dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; margin-top: 7px; box-shadow: 0 0 0 4px rgba(35, 34, 32, 0.04); }
.site-card__desc { font-size: 0.84rem; color: var(--color-text-muted); font-family: var(--font-cn); line-height: 1.75; flex: 1; }
.site-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed var(--color-border);
  font-size: 0.7rem;
  color: var(--color-text-light);
}
.site-card__go {
  width: 28px; height: 28px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  transition: transform 0.4s var(--ease-spring), background 0.3s var(--ease-out), color 0.3s var(--ease-out);
}
.site-card:hover .site-card__go { transform: translateX(3px) rotate(-45deg); background: var(--color-terra); color: #fff; }

.sites__more { margin-top: 52px; display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

@media (max-width: 1080px) {
  .site-card--feature { grid-column: span 12; }
  .site-card--tall { grid-column: span 12; }
  .site-card--mid { grid-column: span 6; }
}
@media (max-width: 700px) {
  .site-card--mid { grid-column: span 12; }
  .site-card--wide { grid-column: span 12; flex-direction: column; }
  .site-card--wide .site-card__imgwrap { flex: 0 0 auto; }
  .site-card--wide .site-card__img { aspect-ratio: 16 / 9.4; height: auto; }
  .site-card__img { aspect-ratio: 16 / 9.6; }
}
</style>
