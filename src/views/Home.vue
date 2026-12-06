<template>
  <div class="page home">
    <!-- ===== Hero：两大入口（作品集 / 关于我） ===== -->
    <section class="hero" ref="heroEl" @mousemove="onHeroMouse">
      <div class="hero__bg" aria-hidden="true">
        <span class="hero__blob-wrap hero__blob-wrap--1"><span class="hero__blob"></span></span>
        <span class="hero__blob-wrap hero__blob-wrap--2"><span class="hero__blob"></span></span>
        <span class="hero__blob-wrap hero__blob-wrap--3"><span class="hero__blob"></span></span>
        <span class="hero__grid"></span>
      </div>

      <!-- 漂浮关键词小签 -->
      <span class="hero__chip hero__chip--1" aria-hidden="true">Vue 3 · 全栈开发</span>
      <span class="hero__chip hero__chip--2" aria-hidden="true">Python · 数据分析</span>
      <span class="hero__chip hero__chip--3" aria-hidden="true">AI 应用 · Ollama</span>
      <span class="hero__chip hero__chip--4" aria-hidden="true">钩针手作 · 烘焙</span>

      <div class="container hero__inner">
        <p class="hero__badge fade-up">
          <span class="hero__badge-dot"></span>
          金融科技专业学生 · 自学开发者
          <span class="hero__now" title="北京时间">{{ nowText }}</span>
        </p>

        <h1 class="hero__name">
          <span class="rise-mask"><span class="hero__name-cn">江乐瑜</span></span>
          <span class="hero__name-en rise-mask"><span>Rocky Jiang</span></span>
        </h1>
        <svg class="hero__scribble fade-up" style="animation-delay:.5s" viewBox="0 0 240 16" aria-hidden="true">
          <defs>
            <linearGradient id="hero-scribble" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#bf6440"></stop>
              <stop offset="1" stop-color="#2f5672" stop-opacity="0.15"></stop>
            </linearGradient>
          </defs>
          <path d="M4 10 C 30 2, 52 14, 78 8 S 130 2, 156 10 S 210 14, 236 6" fill="none" stroke="url(#hero-scribble)" stroke-width="2.5" stroke-linecap="round"></path>
        </svg>

        <p class="hero__tagline fade-up" style="animation-delay:.4s">
          把想法做成能上线的产品，把成长写进作品集。<br />
          这里收录我的线上作品、项目实践与兴趣爱好。
        </p>

        <div class="hero__cta fade-up" style="animation-delay:.55s">
          <router-link to="/sites" class="hero-panel hero-panel--primary">
            <span class="hero-panel__kicker">Portfolio</span>
            <span class="hero-panel__title">查看我的作品集</span>
            <span class="hero-panel__meta">{{ sites.length }} 个线上站点 · 16 个项目仓库</span>
            <span class="hero-panel__arrow">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </router-link>
          <router-link to="/about" class="hero-panel">
            <span class="hero-panel__kicker">About Me</span>
            <span class="hero-panel__title">关于我</span>
            <span class="hero-panel__meta">教育背景 · 获奖荣誉 · 技能与联系</span>
            <span class="hero-panel__arrow">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </router-link>
        </div>

        <div class="hero__stats fade-up" style="animation-delay:.7s">
          <div class="hero__stat"><b>{{ counters.sites }}</b><span>线上站点</span></div>
          <i></i>
          <div class="hero__stat"><b>{{ counters.repos }}</b><span>开源项目</span></div>
          <i></i>
          <div class="hero__stat"><b>{{ counters.awards }}</b><span>奖项证书</span></div>
          <i></i>
          <div class="hero__stat"><b>{{ counters.hobbies }}</b><span>兴趣板块</span></div>
        </div>
      </div>

      <a class="hero__scroll" href="#works" aria-label="向下滚动查看作品集">
        <span>Scroll</span>
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M8 3v10m0 0l-4-4m4 4l4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </section>

    <!-- ===== 关键词跑马灯 ===== -->
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <span v-for="n in 2" :key="n" class="marquee__group">
          <span v-for="(w, i) in marqueeWords" :key="i" class="marquee__item">
            {{ w }}<i class="marquee__star">✦</i>
          </span>
        </span>
      </div>
    </div>

    <!-- ===== 第一部分：线上作品集 ===== -->
    <section id="works" class="home-works">
      <div class="container">
        <div class="section-header home-works__head reveal">
          <span class="section-label">Live Sites</span>
          <h2 class="section-title">线上作品集</h2>
          <p class="section-subtitle">
            每一个站点都是从 0 到 1 的落地实践——点开卡片，就是能直接用的真实成品。
          </p>
        </div>

        <div class="sites-grid">
          <a
            v-for="(site, i) in sites"
            :key="site.id"
            :href="site.url"
            target="_blank"
            rel="noopener"
            class="site-card reveal"
            :class="'site-card--' + (i % 3)"
            :style="{ transitionDelay: (0.08 * (i % 3)) + 's' }"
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
                <h3 class="site-card__title">{{ site.title }}</h3>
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

        <div class="home-works__more reveal">
          <router-link to="/projects" class="btn btn-outline">
            浏览全部项目
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ===== 成长轨迹 ===== -->
    <section class="home-milestones">
      <div class="container">
        <div class="section-header home-milestones__head reveal">
          <span class="section-label">Milestones</span>
          <h2 class="section-title">成长轨迹</h2>
          <p class="section-subtitle">
            从第一行代码到一批能上线的产品，每一步都算数。
          </p>
        </div>

        <div class="timeline">
          <div class="timeline__line" aria-hidden="true"></div>
          <div
            v-for="(m, i) in milestones"
            :key="m.year"
            class="timeline__item reveal"
            :class="{ 'timeline__item--left': i % 2 === 0 }"
            :style="{ transitionDelay: (0.08 * (i % 2)) + 's' }"
          >
            <span class="timeline__dot" aria-hidden="true"></span>
            <span class="timeline__year">{{ m.year }}</span>
            <h3 class="timeline__title">{{ m.title }}</h3>
            <p class="timeline__desc">{{ m.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 常用工具箱 ===== -->
    <section class="home-skills">
      <div class="container">
        <div class="section-header home-skills__head reveal">
          <span class="section-label">Toolbox</span>
          <h2 class="section-title">常用工具箱</h2>
        </div>

        <div class="skills-grid">
          <div
            v-for="(s, i) in skills"
            :key="s.title"
            class="skill-card reveal"
            :style="{ transitionDelay: (0.07 * i) + 's' }"
          >
            <span class="skill-card__icon" :style="{ background: s.soft, color: s.color }" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path :d="s.icon" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>
            <h3 class="skill-card__title">{{ s.title }}</h3>
            <p class="skill-card__items">{{ s.items }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 第二部分：关于我 ===== -->
    <section id="about-teaser" class="home-about">
      <div class="container home-about__inner">
        <div class="home-about__visual reveal">
          <div class="home-about__frame">
            <img src="https://github.com/RockyproJiang.png" alt="Rocky Jiang" class="home-about__avatar" />
          </div>
          <span class="home-about__seal" aria-hidden="true"><span>乐</span><span>瑜</span></span>
          <span class="home-about__ring" aria-hidden="true"></span>
        </div>

        <div class="home-about__text">
          <div class="section-header home-about__head reveal reveal-delay-1">
            <span class="section-label">About Me</span>
            <h2 class="section-title">关于我</h2>
          </div>
          <p class="home-about__lead reveal reveal-delay-2" v-for="(p, i) in aboutParagraphs.slice(0, 2)" :key="i">{{ p }}</p>
          <ul class="home-about__pills reveal reveal-delay-3">
            <li v-for="p in aboutPills" :key="p">{{ p }}</li>
          </ul>
          <div class="home-about__cta reveal reveal-delay-4">
            <router-link to="/about" class="btn btn-primary">
              了解完整的我
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </router-link>
            <a href="mailto:13146617300@163.com" class="btn btn-ghost">直接联系我</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 结语 ===== -->
    <section class="home-quote">
      <svg class="doodle doodle--1" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M14 10 C 34 14, 40 30, 30 44 C 24 52, 20 54, 18 56" fill="none" stroke="#bf6440" stroke-width="2" stroke-linecap="round"></path>
        <circle cx="16" cy="12" r="3" fill="none" stroke="#bf6440" stroke-width="2"></circle>
      </svg>
      <svg class="doodle doodle--2" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18 54 L40 18" stroke="#2f5672" stroke-width="2" stroke-linecap="round"></path>
        <path d="M40 18 C 48 18, 50 24, 44 28" fill="none" stroke="#2f5672" stroke-width="2" stroke-linecap="round"></path>
        <circle cx="18" cy="54" r="3" fill="#2f5672"></circle>
      </svg>
      <svg class="doodle doodle--3" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M20 22 L10 32 L20 42" fill="none" stroke="#6f8559" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M44 22 L54 32 L44 42" fill="none" stroke="#6f8559" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M36 16 L28 48" stroke="#6f8559" stroke-width="2" stroke-linecap="round"></path>
      </svg>

      <div class="container home-quote__inner reveal">
        <p class="home-quote__mark" aria-hidden="true">“</p>
        <blockquote class="home-quote__text">
          把想法做成能上线的产品，把成长写进作品集。
        </blockquote>
        <div class="home-quote__cta">
          <router-link to="/sites" class="btn btn-primary">
            查看作品集
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </router-link>
          <a href="mailto:13146617300@163.com" class="btn btn-outline">联系我</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, reactive, ref, watch } from "vue"
import { loadSites, siteImage } from "../lib/showcase.js"
import { getKey, store } from "../lib/content.js"
import { useReveal } from "../lib/useReveal.js"

const { observe } = useReveal()

// 发布的网站（/admin 后台可自定义标题、网址与配图，存服务器）
const sites = ref(loadSites())
watch(() => store.data["site_showcase_v1"], () => { sites.value = loadSites() })

const prettyUrl = (u) => (u || "").replace(/^https?:\/\//, "").replace(/\/$/, "")

const marqueeWords = ["Vue 3", "Python", "Flask", "AI 应用", "数据分析", "交互设计", "全栈开发", "网络爬虫", "金融科技", "响应式"]

/* 成长轨迹 */
const milestones = [
  { year: "2023", title: "入学北物资", desc: "金融科技专业，开启编程自学之路，从第一行 Python 代码开始。" },
  { year: "2024", title: "第一个作品上线", desc: "从 Tkinter 桌面工具到 Web 全栈，第一个站点跑了起来。" },
  { year: "2025", title: "校园指南 · 3D 交互", desc: "北京物资学院 3D 校园指南上线，地图导航与设施速查走进真实场景。" },
  { year: "2026", title: "AI 应用矩阵", desc: "本地 AI 助手、医讯通、慧食图谱——把 AI 落进一个个具体需求。" },
]

/* 常用工具箱 */
const skills = [
  {
    title: "前端工程",
    items: "Vue 3 · Vite · 响应式布局",
    color: "#6f8559",
    soft: "rgba(111, 133, 89, 0.14)",
    icon: "M8 6 L2 12 L8 18 M16 6 L22 12 L16 18",
  },
  {
    title: "后端服务",
    items: "Flask · FastAPI · SQLite",
    color: "#2f5672",
    soft: "rgba(47, 86, 114, 0.10)",
    icon: "M9 3 h6 M10 3 v5 l-4 12 a2 2 0 0 0 2 3 h4 a2 2 0 0 0 2 -3 l-4 -12 V3",
  },
  {
    title: "数据采集",
    items: "爬虫 · Matplotlib · pandas",
    color: "#b8892e",
    soft: "rgba(184, 137, 46, 0.14)",
    icon: "M4 20 V12 M10 20 V6 M16 20 V10 M22 20 V14",
  },
  {
    title: "AI 应用",
    items: "Ollama · DeepSeek · 本地模型",
    color: "#bf6440",
    soft: "rgba(191, 100, 64, 0.12)",
    icon: "M12 3 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z M19 15 l1.5 3.5 L24 20 l-3.5 1.5 L19 24 l-1.5 -3.5 L14 20 l3.5 -1.5 z",
  },
]

/* 关于我：优先取后台保存的自我介绍 */
const aboutParagraphs = ref([
  "我是 Rocky，一个对技术和创造充满热情的金融科技专业学生。热衷于将技术方案落地为实际产品——从桌面应用到 Web 服务，从数据爬取到 AI 对话，享受从 0 到 1 的构建过程。",
  "编程之外，我还是狂热的英语原版书读者，生活中喜欢钓鱼、烘焙和钩针——这些安静的活动给了我另一种思考的方式。",
])
const aboutPills = ["北京物资学院 · 金融科技", "GPA 3.52 / 4.0", "求职意向：金融科技 / AI 应用开发", "期望城市：北京"]

function applySavedAbout() {
  const d = getKey("site_about")
  if (!d || typeof d !== "object") return
  const paras = [d.bio1, d.bio2].map((s) => String(s || "").trim()).filter(Boolean)
  if (paras.length) aboutParagraphs.value = paras
}
applySavedAbout()
watch(() => store.data["site_about"], applySavedAbout)

/* Hero 光斑跟随鼠标（轻微视差，营造灵动感） */
function onHeroMouse(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.setProperty("--mx", x.toFixed(3))
  el.style.setProperty("--my", y.toFixed(3))
}

/* 统计数字滚动 */
const counters = reactive({ sites: 0, repos: 0, awards: 0, hobbies: 0 })
function animateCounters() {
  const targets = { sites: sites.value.length, repos: 16, awards: 6, hobbies: 5 }
  const dur = 1400
  const start = performance.now() + 400
  function tick(t) {
    const p = Math.min(1, Math.max(0, (t - start) / dur))
    const e = 1 - Math.pow(1 - p, 3)
    counters.sites = Math.round(targets.sites * e)
    counters.repos = Math.round(targets.repos * e)
    counters.awards = Math.round(targets.awards * e)
    counters.hobbies = Math.round(targets.hobbies * e)
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/* 实时时钟小签 */
const nowText = ref("--:--")
function updateNow() {
  const d = new Date()
  nowText.value = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
}

/* 滚动视差：Hero 背景随滚动轻微位移 */
const heroEl = ref(null)
let rafId = 0
function onScroll() {
  cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(() => {
    if (heroEl.value) {
      heroEl.value.style.setProperty("--sy", (Math.min(window.scrollY, 1200) * 0.06).toFixed(1))
    }
  })
}

let clockTimer = 0
onMounted(() => {
  observe()
  animateCounters()
  updateNow()
  clockTimer = setInterval(updateNow, 30000)
  window.addEventListener("scroll", onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll)
  clearInterval(clockTimer)
  cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.mono { font-family: var(--font-mono, ui-monospace, monospace); }

/* ============ Hero ============ */
.hero {
  position: relative;
  min-height: calc(100vh - var(--nav-height));
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 72px 0 96px;
  overflow: hidden;
  background: var(--grad-hero);
  --mx: 0; --my: 0;
  --sy: 0px;
}
.hero__bg { position: absolute; inset: 0; pointer-events: none; transform: translateY(calc(var(--sy) * -1)); }
.hero__blob-wrap { position: absolute; transition: transform 0.6s var(--ease-out); }
.hero__blob-wrap--1 { width: 420px; height: 420px; left: -120px; top: -80px; transform: translate(calc(var(--mx) * -30px), calc(var(--my) * -22px)); }
.hero__blob-wrap--2 { width: 380px; height: 380px; right: -100px; top: 6%; transform: translate(calc(var(--mx) * 26px), calc(var(--my) * 18px)); }
.hero__blob-wrap--3 { width: 340px; height: 340px; left: 38%; bottom: -160px; transform: translate(calc(var(--mx) * -18px), calc(var(--my) * -14px)); }
.hero__blob {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.55;
  animation: float-slow 14s ease-in-out infinite;
}
.hero__blob-wrap--1 .hero__blob { background: radial-gradient(circle at 30% 30%, rgba(74, 107, 138, 0.30), transparent 65%); }
.hero__blob-wrap--2 .hero__blob { background: radial-gradient(circle at 60% 40%, rgba(191, 100, 64, 0.24), transparent 65%); animation-delay: -4s; }
.hero__blob-wrap--3 .hero__blob { background: radial-gradient(circle at 50% 50%, rgba(122, 108, 173, 0.18), transparent 65%); animation-delay: -8s; }
.hero__grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(47, 86, 114, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(47, 86, 114, 0.05) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(70% 60% at 50% 40%, #000 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(70% 60% at 50% 40%, #000 30%, transparent 100%);
}
.hero__inner { position: relative; z-index: 1; text-align: center; }

/* 漂浮关键词小签 */
@keyframes chip-float {
  0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--cr, 0deg)); }
  50% { transform: translate3d(10px, -14px, 0) rotate(calc(var(--cr, 0deg) + 2deg)); }
}
.hero__chip {
  position: absolute;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(35, 34, 32, 0.08);
  box-shadow: var(--color-shadow-sm);
  backdrop-filter: blur(8px);
  animation: chip-float 9s ease-in-out infinite;
}
.hero__chip::before {
  content: '';
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--grad-brand);
  flex-shrink: 0;
}
.hero__chip--1 { top: 15%; left: 7%; --cr: -6deg; animation-delay: -1s; }
.hero__chip--2 { top: 22%; right: 6%; --cr: 5deg; animation-delay: -3.5s; }
.hero__chip--3 { bottom: 24%; left: 10%; --cr: 4deg; animation-delay: -6s; }
.hero__chip--4 { bottom: 15%; right: 8%; --cr: -5deg; animation-delay: -8s; }

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(47, 86, 114, 0.16);
  box-shadow: 0 6px 20px -8px rgba(47, 86, 114, 0.25);
  backdrop-filter: blur(8px);
}
.hero__now {
  margin-left: 4px;
  padding-left: 12px;
  border-left: 1px solid rgba(47, 86, 114, 0.22);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  color: var(--color-accent);
}
.hero__badge-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--grad-brand);
  box-shadow: 0 0 0 0 rgba(191, 100, 64, 0.5);
  animation: pulse-dot 2.6s var(--ease-out) infinite;
}
@keyframes pulse-dot {
  0% { box-shadow: 0 0 0 0 rgba(191, 100, 64, 0.45); }
  70% { box-shadow: 0 0 0 9px rgba(191, 100, 64, 0); }
  100% { box-shadow: 0 0 0 0 rgba(191, 100, 64, 0); }
}

.hero__name {
  margin-top: 26px;
  font-family: var(--font-serif);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: 0.02em;
}
.hero__name-cn {
  font-size: clamp(3.2rem, 10vw, 6.2rem);
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  padding: 0 0.08em;
}
.hero__name-en {
  margin-left: 0.35em;
  font-size: clamp(1.2rem, 3.4vw, 2rem);
  font-weight: 500;
  font-style: italic;
  color: var(--color-text-muted);
  letter-spacing: 0.04em;
}
.hero__scribble {
  display: block;
  width: clamp(140px, 18vw, 200px);
  margin: 14px auto 0;
}

.hero__tagline {
  margin: 24px auto 0;
  max-width: 620px;
  font-size: clamp(0.92rem, 1.6vw, 1.04rem);
  line-height: 2;
  color: var(--color-text-muted);
  font-family: var(--font-cn);
}

/* 两个主入口面板 */
.hero__cta {
  margin-top: 46px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  max-width: 760px;
  margin-left: auto;
  margin-right: auto;
}
.hero-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 24px 26px;
  border-radius: var(--radius-lg);
  text-align: left;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(35, 34, 32, 0.07);
  backdrop-filter: blur(14px);
  overflow: hidden;
  box-shadow: var(--color-shadow-sm);
  transition: transform 0.5s var(--ease-out), box-shadow 0.5s var(--ease-out), border-color 0.4s var(--ease-out);
}
.hero-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 120% at 0% 0%, rgba(74, 107, 138, 0.10), transparent 60%);
  opacity: 0;
  transition: opacity 0.45s var(--ease-out);
}
.hero-panel:hover {
  transform: translateY(-5px);
  box-shadow: var(--color-shadow-md);
  border-color: var(--color-accent-subtle);
}
.hero-panel:hover::before { opacity: 1; }
.hero-panel--primary {
  background: linear-gradient(130deg, #2f5672 0%, #3d5b74 55%, #4a5a74 100%);
  color: #fdfcf9;
  border-color: rgba(255, 255, 255, 0.16);
  box-shadow: 0 18px 44px -16px rgba(47, 86, 114, 0.6);
}
.hero-panel--primary::before { background: radial-gradient(120% 120% at 100% 0%, rgba(191, 100, 64, 0.35), transparent 60%); }
.hero-panel--primary .hero-panel__meta { color: rgba(253, 252, 249, 0.72); }
.hero-panel--primary .hero-panel__arrow { background: rgba(255, 255, 255, 0.16); color: #fff; }
.hero-panel__kicker {
  font-size: 0.66rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  font-weight: 700;
  opacity: 0.68;
}
.hero-panel__title {
  font-family: var(--font-serif);
  font-size: 1.32rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.hero-panel__meta { font-size: 0.78rem; color: var(--color-text-muted); font-family: var(--font-cn); }
.hero-panel__arrow {
  position: absolute;
  right: 20px; top: 50%;
  transform: translateY(-50%) translateX(0);
  width: 40px; height: 40px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  transition: transform 0.45s var(--ease-spring), background 0.35s var(--ease-out), color 0.35s var(--ease-out);
}
.hero-panel:hover .hero-panel__arrow {
  transform: translateY(-50%) translateX(6px) rotate(-45deg);
  background: var(--color-terra);
  color: #fff;
}
.hero-panel--primary:hover .hero-panel__arrow { background: #bf6440; }

.hero__stats {
  margin-top: 46px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 26px;
  flex-wrap: wrap;
}
.hero__stats i { width: 1px; height: 26px; background: linear-gradient(to bottom, transparent, var(--color-border-hover), transparent); }
.hero__stat { display: flex; flex-direction: column; align-items: center; min-width: 74px; }
.hero__stat b {
  font-family: var(--font-serif);
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.1;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero__stat span { font-size: 0.72rem; color: var(--color-text-light); letter-spacing: 0.12em; margin-top: 4px; }

.hero__scroll {
  position: absolute;
  left: 50%; bottom: 22px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 0.62rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--color-text-light);
  animation: bounce-soft 2.4s ease-in-out infinite;
}
.hero__scroll:hover { color: var(--color-accent); }

/* ============ 跑马灯 ============ */
.marquee {
  overflow: hidden;
  padding: 26px 0;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(8px);
}
.marquee__track { display: flex; width: max-content; animation: marquee-x 34s linear infinite; }
.marquee:hover .marquee__track { animation-play-state: paused; }
.marquee__group { display: flex; align-items: center; }
.marquee__item {
  display: inline-flex;
  align-items: center;
  gap: 26px;
  padding-right: 26px;
  font-family: var(--font-serif);
  font-size: 1.02rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  white-space: nowrap;
}
.marquee__star { font-size: 0.7rem; color: var(--color-terra); }

/* ============ 作品集 ============ */
.home-works { padding: var(--section-gap) 0 40px; scroll-margin-top: var(--nav-height); }
.home-works__head { text-align: center; }
.home-works__head .section-subtitle { margin-left: auto; margin-right: auto; }

.sites-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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

.site-card__body { padding: 18px 22px 20px; display: flex; flex-direction: column; flex: 1; }
.site-card__top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.site-card__title { font-family: var(--font-serif); font-size: 1.06rem; font-weight: 700; color: var(--color-text); letter-spacing: 0.01em; line-height: 1.4; }
.site-card__dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; margin-top: 7px; box-shadow: 0 0 0 4px rgba(35, 34, 32, 0.04); }
.site-card__desc { font-size: 0.82rem; color: var(--color-text-muted); line-height: 1.75; font-family: var(--font-cn); flex: 1; }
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

.home-works__more { margin-top: 44px; text-align: center; }

/* ============ 成长轨迹 ============ */
.home-milestones { padding: var(--section-gap) 0 20px; }
.home-milestones__head { text-align: center; }
.home-milestones__head .section-subtitle { margin-left: auto; margin-right: auto; }

.timeline { position: relative; max-width: 880px; margin: 10px auto 0; }
.timeline__line {
  position: absolute;
  left: 50%; top: 8px; bottom: 8px;
  width: 2px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, transparent, var(--color-border-hover) 6%, var(--color-border-hover) 94%, transparent);
}
.timeline__item { position: relative; width: 50%; padding: 0 46px 54px 0; text-align: right; }
.timeline__item--left { margin-left: 50%; padding: 0 0 54px 46px; text-align: left; }
.timeline__dot {
  position: absolute;
  top: 5px; right: -8px;
  width: 14px; height: 14px;
  border-radius: 50%;
  background: var(--color-surface);
  border: 3px solid var(--color-terra);
  box-shadow: 0 0 0 5px rgba(191, 100, 64, 0.12);
}
.timeline__item--left .timeline__dot { right: auto; left: -8px; }
.timeline__year {
  display: inline-block;
  font-family: var(--font-serif);
  font-size: 1.55rem;
  font-weight: 700;
  line-height: 1.1;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.timeline__title { font-family: var(--font-serif); font-size: 1.08rem; font-weight: 700; margin: 8px 0 6px; }
.timeline__desc { font-size: 0.84rem; color: var(--color-text-muted); font-family: var(--font-cn); line-height: 1.8; }

/* ============ 工具箱 ============ */
.home-skills { padding: 20px 0 var(--section-gap); }
.home-skills__head { text-align: center; }

.skills-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.skill-card {
  position: relative;
  padding: 22px 20px 24px;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid rgba(35, 34, 32, 0.06);
  box-shadow: var(--color-shadow-sm);
  transition: transform 0.5s var(--ease-out), box-shadow 0.5s var(--ease-out), border-color 0.5s var(--ease-out);
}
.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--color-shadow-md);
  border-color: var(--color-accent-subtle);
}
.skill-card__icon {
  width: 42px; height: 42px;
  border-radius: 13px;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 14px;
  transition: transform 0.5s var(--ease-spring);
}
.skill-card:hover .skill-card__icon { transform: rotate(-8deg) scale(1.08); }
.skill-card__title { font-family: var(--font-serif); font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.skill-card__items { font-size: 0.78rem; color: var(--color-text-muted); font-family: var(--font-cn); line-height: 1.7; }

/* ============ 关于我 ============ */
.home-about {
  position: relative;
  padding: var(--section-gap) 0;
  background:
    radial-gradient(60% 80% at 90% 20%, rgba(191, 100, 64, 0.05), transparent 70%),
    radial-gradient(50% 60% at 5% 80%, rgba(47, 86, 114, 0.06), transparent 70%),
    var(--color-bg-alt);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
}
.home-about__inner {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(40px, 6vw, 90px);
  align-items: center;
}
.home-about__visual { position: relative; display: flex; justify-content: center; }
.home-about__frame {
  position: relative;
  width: min(320px, 78%);
  aspect-ratio: 1;
  border-radius: 34% 66% 58% 42% / 44% 42% 58% 56%;
  overflow: hidden;
  background: linear-gradient(135deg, #ece7dc, #dde4e2);
  border: 6px solid #fff;
  box-shadow: var(--color-shadow-lg), 0 0 0 1px rgba(35, 34, 32, 0.06);
  animation: blob-morph 12s ease-in-out infinite;
  transition: transform 0.6s var(--ease-out);
}
.home-about__frame:hover { transform: scale(1.02) rotate(-1deg); }
.home-about__avatar { width: 100%; height: 100%; object-fit: cover; }
.home-about__seal {
  position: absolute;
  right: 6%; bottom: 8%;
  width: 62px; height: 62px;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  border-radius: 50%;
  background: linear-gradient(150deg, #bf6440, #a04f2f);
  color: #fdf3ea;
  font-family: var(--font-serif);
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: 0.05em;
  box-shadow: 0 12px 30px -8px rgba(191, 100, 64, 0.55);
  transform: rotate(-8deg);
  animation: float-slow 8s ease-in-out infinite;
}
.home-about__ring {
  position: absolute;
  inset: 8% 4%;
  border: 1px dashed var(--color-border-hover);
  border-radius: 34% 66% 58% 42% / 44% 42% 58% 56%;
  animation: blob-morph 12s ease-in-out infinite reverse;
  pointer-events: none;
}
@keyframes blob-morph {
  0%, 100% { border-radius: 34% 66% 58% 42% / 44% 42% 58% 56%; }
  33% { border-radius: 56% 44% 40% 60% / 52% 58% 42% 48%; }
  66% { border-radius: 42% 58% 62% 38% / 58% 40% 60% 42%; }
}
.home-about__text { max-width: 560px; }
.home-about__head { margin-bottom: 22px; }
.home-about__lead {
  font-size: 0.94rem;
  line-height: 2;
  color: var(--color-text-muted);
  font-family: var(--font-cn);
  margin-bottom: 14px;
}
.home-about__pills { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 30px; }
.home-about__pills li {
  padding: 7px 15px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 500;
  color: var(--color-accent);
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(47, 86, 114, 0.14);
  backdrop-filter: blur(6px);
  transition: transform 0.35s var(--ease-spring), box-shadow 0.35s var(--ease-out);
}
.home-about__pills li:hover { transform: translateY(-2px); box-shadow: var(--color-shadow-sm); }
.home-about__cta { display: flex; gap: 12px; flex-wrap: wrap; }

/* ============ 结语 ============ */
.home-quote {
  position: relative;
  padding: clamp(80px, 12vw, 150px) 0;
  overflow: hidden;
  background:
    radial-gradient(60% 80% at 90% 20%, rgba(191, 100, 64, 0.05), transparent 70%),
    radial-gradient(50% 60% at 5% 80%, rgba(47, 86, 114, 0.06), transparent 70%),
    var(--color-bg-alt);
  border-top: 1px solid var(--color-border);
}
.home-quote__inner { position: relative; text-align: center; }
.home-quote__mark {
  font-family: var(--font-serif);
  font-size: 4.6rem;
  line-height: 1;
  color: rgba(191, 100, 64, 0.32);
  margin-bottom: -8px;
}
.home-quote__text {
  font-family: var(--font-serif);
  font-size: clamp(1.35rem, 3.2vw, 2.1rem);
  font-weight: 700;
  line-height: 1.75;
  letter-spacing: 0.02em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  max-width: 680px;
  margin: 0 auto 38px;
}
.home-quote__cta { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

.doodle { position: absolute; opacity: 0.55; animation: float-slow 12s ease-in-out infinite; pointer-events: none; }
.doodle--1 { width: 54px; left: 7%; top: 16%; }
.doodle--2 { width: 54px; right: 8%; bottom: 18%; animation-delay: -4s; }
.doodle--3 { width: 54px; left: 12%; bottom: 12%; animation-delay: -8s; }

@media (max-width: 960px) {
  .site-card { grid-column: span 2; }
  .home-about__inner { grid-template-columns: 1fr; gap: 48px; }
  .home-about__visual { order: -1; }
  .home-about__text { max-width: none; text-align: center; }
  .home-about__pills, .home-about__cta { justify-content: center; }
  .home-about__head { text-align: center; }
  .home-about__head .section-label::before { margin: 0 auto; }
  .skills-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 760px) {
  .hero__chip { display: none; }
  .timeline__line { left: 7px; transform: none; }
  .timeline__item, .timeline__item--left { width: 100%; margin-left: 0; padding: 0 0 40px 30px; text-align: left; }
  .timeline__item--left .timeline__dot,
  .timeline__dot { left: 0; right: auto; }
  .timeline__dot { left: 1px; }
  .doodle { display: none; }
}
@media (max-width: 700px) {
  .hero { padding: 56px 0 84px; min-height: auto; }
  .hero__cta { grid-template-columns: 1fr; }
  .hero__stats { gap: 16px; }
  .hero__stats i { display: none; }
  .hero__stat { min-width: 60px; }
  .hero__stat b { font-size: 1.5rem; }
  .site-card { grid-column: span 4; }
  .site-card__img { aspect-ratio: 16 / 10; }
  .skills-grid { grid-template-columns: 1fr; }
}
</style>
