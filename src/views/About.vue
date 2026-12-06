<template>
  <div class="page about-page">
    <!-- Hero Header -->
    <section class="about-hero">
      <div class="container">
        <div class="about-hero__inner reveal">
          <div class="about-hero__text">
            <span class="about-hero__greeting">Hello, I'm</span>
            <h1 class="about-hero__name">江乐瑜 <span class="about-hero__name-en">Rocky Jiang</span></h1>
            <p class="about-hero__title">2025级 金融科技 · 北京物资学院 经济学部</p>
            <p class="about-hero__motto">&ldquo;对不会的技术永远保持好奇，坚持通过项目实战自学新框架。相信技术赋能金融创新，渴望在金融科技领域持续深耕。&rdquo;</p>
            <div class="about-hero__pills">
              <span v-for="p in heroPills" :key="p" class="about-hero__pill">{{ p }}</span>
            </div>
          </div>
          <div class="about-hero__visual">
            <div class="about-hero__frame">
              <img src="https://github.com/RockyproJiang.png" alt="Rocky Jiang" class="about-hero__avatar" />
            </div>
            <div class="about-hero__seal" aria-hidden="true"><span>乐</span><span>瑜</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bio -->
    <section class="about-section">
      <div class="container">
        <div class="about-bio reveal">
          <p class="about-bio__motto">&ldquo;{{ bio }}&rdquo;</p>
          <p v-for="(p, i) in bioParagraphs" :key="i">{{ p }}</p>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="about-section">
      <div class="container">
        <div class="stats-row reveal">
          <div v-for="s in stats" :key="s.label" class="stats-row__item">
            <span class="stats-row__icon">{{ s.icon }}</span>
            <span class="stats-row__num">{{ s.number }}</span>
            <span class="stats-row__label">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Timeline</span>
          <h2 class="section-title">成长轨迹</h2>
          <span class="section-header__no" aria-hidden="true">01</span>
          <p class="section-subtitle">从 2025 年 9 月踏入北物校门开始——项目、竞赛与证书，按时间一一铺开。</p>
        </div>
        <div class="timeline">
          <article v-for="(t, i) in timeline" :key="i" class="timeline__item reveal" :class="'reveal-delay-' + (i % 4 + 1)">
            <span class="timeline__dot" :class="'timeline__dot--' + t.kind" aria-hidden="true"></span>
            <div class="timeline__card card">
              <div class="timeline__head">
                <span class="timeline__date mono">{{ t.dateLabel }}</span>
                <span class="timeline__tag" :class="'timeline__tag--' + t.kind">{{ t.tag }}</span>
              </div>
              <h3 class="timeline__title">{{ t.title }}</h3>
              <p class="timeline__desc">{{ t.desc }}</p>
              <img v-if="t.img" :src="t.img" class="timeline__thumb" :alt="t.title + ' 证书'" loading="lazy" @click="viewCert(t.img)" />
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Education -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Education</span>
          <h2 class="section-title">教育背景</h2>
          <span class="section-header__no" aria-hidden="true">02</span>
        </div>
        <div class="entry-list">
          <article class="entry reveal">
            <div class="entry__date">2025 – 至今</div>
            <div class="entry__body">
              <h3 class="entry__title">北京物资学院 · 经济学部</h3>
              <p class="entry__sub">金融科技专业 ｜ 全日制本科 · 大二</p>
              <ul class="dots">
                <li v-html="'核心课程：Python 程序设计、微观经济学、高等数学；<strong>GPA 3.52 / 4.0</strong>'"></li>
                <li>自学拓展：数据结构、爬虫技术、AI 工程化，跨学科融合金融 + 科技思维。</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Honors -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Honors</span>
          <h2 class="section-title">获奖荣誉 &amp; 证书</h2>
          <span class="section-header__no" aria-hidden="true">03</span>
        </div>
        <div class="honors-card card reveal reveal-delay-1">
          <div class="honors-card__grid">
            <div v-for="(h, i) in honors" :key="i" class="honors-card__cell" :class="'honors-card__cell--' + h.kind">
              <span class="honors-card__dot" :class="'honors-card__dot--' + h.kind"></span>
              <span class="honors-card__icon">{{ h.icon }}</span>
              <div class="honors-card__text">
                <span class="honors-card__title">{{ h.title }}</span>
                <span class="honors-card__detail">{{ h.detail }}</span>
              </div>
              <button v-if="h.img" type="button" class="honors-card__thumbwrap" @click="viewCert(h.img)" :aria-label="h.title + ' 证书图片，点击放大'">
                <img :src="h.img" class="honors-card__thumb" :alt="h.title + ' 证书'" loading="lazy" />
                <span class="honors-card__zoom">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
                </span>
              </button>
            </div>
          </div>
          <p v-if="hasCertImages" class="honors-card__hint">点击缩略图可查看证书大图</p>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Projects</span>
          <h2 class="section-title">项目实践</h2>
          <span class="section-header__no" aria-hidden="true">04</span>
          <p class="section-subtitle">从桌面工具到全栈 Web 服务，从数据采集到 AI 应用——每个项目都是一次自学成果的落地。</p>
        </div>
        <div class="entry-list">
          <article v-for="(p, i) in projects" :key="p.title" class="entry reveal" :class="'reveal-delay-' + Math.min(i, 4)">
            <div class="entry__date">{{ p.date }}</div>
            <div class="entry__body">
              <h3 class="entry__title">
                {{ p.title }}
                <span v-if="p.meta" class="entry__meta">{{ p.meta }}</span>
                <span v-if="p.note" class="entry__note">{{ p.note }}</span>
              </h3>
              <ul class="dots">
                <li v-for="(pt, j) in p.points" :key="j" v-html="pt"></li>
              </ul>
              <div class="chips">
                <span v-for="c in p.chips" :key="c" class="tag">{{ c }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Experience</span>
          <h2 class="section-title">实践经历</h2>
          <span class="section-header__no" aria-hidden="true">05</span>
        </div>
        <div class="entry-list">
          <article class="entry reveal">
            <div class="entry__date">2025.09 – 至今</div>
            <div class="entry__body">
              <h3 class="entry__title">校学生会宣传部 · 推送运营负责人</h3>
              <ul class="dots">
                <li v-html="'独立运营官方公众号与官网平台，累计编辑发布原创及活动推文 <strong>50+ 篇</strong>。'"></li>
                <li>熟练使用秀米 / 135 编辑器及 Canva 设计工具，协同多部门高效完成内容审核及发布，提升校园媒体影响力。</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Skills</span>
          <h2 class="section-title">技术栈 &amp; AI 工程化</h2>
          <span class="section-header__no" aria-hidden="true">06</span>
        </div>
        <div class="stack-grid">
          <div v-for="(card, i) in stackCards" :key="card.title" class="stack-card card reveal" :class="'reveal-delay-' + (i + 1)">
            <h3 class="stack-card__title">{{ card.title }}</h3>
            <div class="chips chips--tight">
              <span v-for="c in card.chips" :key="c" class="tag">{{ c }}</span>
            </div>
            <ul class="dots">
              <li v-for="(pt, j) in card.points" :key="j" v-html="pt"></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Qualities -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Character</span>
          <h2 class="section-title">综合素质</h2>
          <span class="section-header__no" aria-hidden="true">07</span>
        </div>
        <div class="entry-list">
          <article v-for="q in qualities" :key="q.label" class="entry entry--tight reveal">
            <div class="entry__date">{{ q.label }}</div>
            <div class="entry__body">
              <ul class="dots">
                <li v-for="(pt, j) in q.points" :key="j" v-html="pt"></li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Quote -->
    <section class="about-section">
      <div class="container">
        <blockquote class="quote-block reveal">
          &ldquo;对不会的技术永远保持好奇，坚持通过项目实战自学新框架。相信技术赋能金融创新，渴望在金融科技领域持续深耕，成为复合型开发者。&rdquo;
        </blockquote>
      </div>
    </section>

    <!-- Contact -->
    <section class="about-section">
      <div class="container">
        <div class="section-header section-header--compact reveal">
          <span class="section-label">Connect</span>
          <h2 class="section-title">联系我</h2>
          <span class="section-header__no" aria-hidden="true">08</span>
        </div>
        <div class="contact-row reveal">
          <div class="contact-row__main">
            <div v-for="c in contacts" :key="c.label" class="contact-item">
              <span class="contact-item__icon">{{ c.icon }}</span>
              <span class="contact-item__label">{{ c.label }}</span>
              <a v-if="c.href" :href="c.href" class="contact-item__value contact-item__value--link">{{ c.value }}</a>
              <span v-else class="contact-item__value">{{ c.value }}</span>
            </div>
            <div class="contact-social">
              <a href="https://github.com/RockyproJiang" target="_blank" rel="noopener" class="contact-social__btn">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                GitHub
              </a>
              <a href="https://www.douyin.com/user/self?from_tab_name=main" target="_blank" rel="noopener" class="contact-social__btn">抖音</a>
            </div>
          </div>
          <div class="contact-row__note card reveal reveal-delay-1">
            <p>Let's talk</p>
            <p>如果你对我的项目感兴趣，或者有合作的想法，都可以通过邮箱或微信联系我。乐于交流技术、书籍、或者任何有趣的事情。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- GitHub -->
    <section class="about-section about-section--compact">
      <div class="container">
        <div class="github-block card reveal">
          <h3 class="github-block__title">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            GitHub 仓库
            <a href="https://github.com/RockyproJiang?tab=repositories" target="_blank" rel="noopener" class="github-block__all">View all &rarr;</a>
          </h3>
          <div class="github-block__tags">
            <a v-for="repo in repos" :key="repo.name" :href="repo.link" target="_blank" rel="noopener" class="github-block__tag">
              <span class="lang-dot" :style="{ background: repo.color }"></span>
              {{ repo.name }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer note -->
    <section class="about-section about-section--footer">
      <div class="container">
        <div class="about-footer reveal">
          <p class="about-footer__text">实习经历 · 技能图谱 · 博客文章 — 持续补充中</p>
          <router-link to="/admin" class="about-footer__edit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
          </router-link>
        </div>
      </div>
    </section>

    <!-- 证书大图 -->
    <div v-if="lightboxImage" class="lightbox" role="dialog" aria-modal="true" aria-label="证书图片查看" @click="closeLightbox">
      <img :src="lightboxImage" class="lightbox__img" @click.stop alt="证书大图" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from "vue"
import { store, getKey } from "../lib/content.js"
import { useReveal } from "../lib/useReveal.js"

// 默认内容（管理面板保存的 site_about 会覆盖对应字段）
const heroPills = [
  "北京物资学院 · 金融科技",
  "大二（25级）· 20岁 · 男",
  "GPA 3.52 / 4.0",
  "求职意向：金融科技 / 数据分析 / AI 应用开发",
  "期望城市：北京",
]

const bio = ref("a college student's self learning diary.")
const bioParagraphs = ref([
  "我是 Rocky，一个对技术和创造充满热情的金融科技专业学生。热衷于将技术方案落地为实际产品——从桌面应用到 Web 服务，从数据爬取到 AI 对话，享受从 0 到 1 的构建过程。",
  "编程之外，我还是狂热的英语原版书读者，累计阅读 20+ 系列读物。生活中喜欢钓鱼、烘焙和钩针——这些安静的活动给了我另一种思考的方式。"
])

const stats = ref([
  { icon: "🎓", number: "3.52", label: "GPA / 4.0" },
  { icon: "🧩", number: "5", label: "项目实践" },
  { icon: "📦", number: "16", label: "开源项目" },
  { icon: "🏅", number: "11", label: "荣誉奖项" }
])

// 项目实践
const projects = [
  {
    date: "2026.09 – 2026.10",
    start: 202609,
    title: "财报智析 ｜ 上市公司年报财务分析工具",
    meta: "核心开发",
    tl: "Python + PDF 解析 + 规则引擎 + DeepSeek，自动完成年报三表抽取与风险归因",
    points: [
      "使用 Python 构建年报解析引擎，从上市公司 PDF 年报中自动抽取资产负债表、利润表、现金流量表三大报表数据。",
      "实现偿债、营运、盈利、成长与现金流质量等核心财务指标计算，执行会计勾稽校验，结合规则引擎识别异常并评估财务风险。",
      "接入 DeepSeek 大模型，对异常指标自动生成专项归因分析，输出可读性强的分析结论。",
    ],
    chips: ["Python", "Pandas", "PDF 解析", "规则引擎", "DeepSeek API"],
  },
  {
    date: "2026.05 – 至今",
    start: 202605,
    title: "慧食健康食谱平台",
    meta: "独立开发",
    note: "软件著作权申请中",
    tl: "Flask + MySQL 全栈，三餐推荐 / AI 问答 / 打卡闭环，软著申请中",
    points: [
      "独立完成 Flask 3.x + MySQL 全栈开发，实现用户注册登录、Session 认证、三餐智能推荐、AI 问答与签到打卡等完整业务闭环。",
      "集成 OpenAI 兼容接口（讯飞星火等）实现 AI 对话与个性化食谱推荐；前端基于 HTML / CSS / JavaScript + Vue 构建响应式界面。",
      "项目已提交软件著作权申请，当前处于审核阶段。",
    ],
    chips: ["Flask", "MySQL", "Vue", "AI 大模型接口", "PyMySQL"],
  },
  {
    date: "2025.11 – 2026.02",
    start: 202511,
    title: "12306 高铁票价查询工具",
    meta: "独立开发",
    tl: "Tkinter 图形界面 + Requests/XPath 数据解析，价位散点图对比",
    points: [
      "基于 Tkinter 开发图形界面，结合 Requests + XPath 解析 12306 公开余票及价格数据，实现车次筛选与票价对比。",
      "利用 Matplotlib 绘制不同车次价位散点图，集成异常处理与本地缓存，提升查询效率与用户体验。",
    ],
    chips: ["Tkinter", "XPath", "Matplotlib", "缓存机制"],
  },
  {
    date: "2025.12",
    start: 202512,
    title: "医智通 Medi_Info_Hub",
    meta: "独立开发",
    tl: "CustomTkinter 桌面端，集成讯飞星火 AI 医生与本地 SQLite 档案",
    points: [
      "Python + CustomTkinter 桌面端健康服务应用，集成讯飞星火 AI 医生，支持智能问诊与多轮对话记忆。",
      "聚合健康科普、医疗新闻与医院挂号入口，使用 SQLite 完成本地数据存储。",
    ],
    chips: ["Python", "CustomTkinter", "SQLite", "讯飞星火 API"],
  },
  {
    date: "2025.10 – 2025.12",
    start: 202510,
    title: "北京物资学院校园交互指南",
    meta: "独立开发",
    tl: "Vue 3 + Vite 交互式校园地图、建筑查询与路径导航",
    points: [
      "基于 Vue 3 + Vite 构建响应式前端，实现交互式地图、建筑信息查询与校内路径导航。",
      "组件化开发 + 动态数据绑定，优化移动端浏览体验与页面加载性能。",
    ],
    chips: ["Vue 3", "Vite", "JavaScript"],
  },
  {
    date: "2026.03 – 2026.06",
    start: 202603,
    title: "医讯通 · 智慧医养健康服务系统",
    meta: "团队项目 · 负责人",
    tl: "社区医养健康服务系统，获“挑战杯”首都大学生创业计划竞赛三等奖",
    points: [
      "面向社区医养场景的健康服务系统，覆盖在线问诊、健康档案与服务流程管理。",
      "作为“青砺基层”社会治理专项赛参赛项目，获“青创北京”2026 年“挑战杯”首都大学生创业计划竞赛三等奖。",
    ],
    chips: ["Python", "AI 应用", "团队协作"],
  },
  {
    date: "2026.09 – 2026.11",
    start: 202609,
    title: "一杯茶里的中国礼",
    meta: "团队项目 · 扬帆起航队",
    tl: "茶文化主题国际贸易实战项目，获全国总决赛二等奖",
    points: [
      "以中国茶文化为主题的国际贸易实战项目，完成市场分析、贸易流程设计与路演答辩。",
      "获 2026 年全国高校商业精英挑战赛国际贸易竞赛（国际贸易与商务专题赛道）全国总决赛二等奖。",
    ],
    chips: ["国际贸易", "路演答辩", "团队协作"],
  },
  {
    date: "2026.10 – 至今",
    start: 202610,
    title: "个人博客 My_Blog（多端同步版）",
    meta: "独立开发",
    tl: "Vue 3 + Vite + Node/SQLite，作品集 / 兴趣 / 关于我多页站点，内容多端同步",
    points: [
      "独立完成前端、内容与后台编辑面板：作品集、项目、兴趣爱好、关于我等多页展示。",
      "Node + SQLite 内容后端 + 本地缓存兜底，支持多设备同步与图片上传压缩。",
    ],
    chips: ["Vue 3", "Vite", "Node.js", "SQLite"],
  },
]

// 技术栈 & AI 工程化
const stackCards = [
  {
    title: "核心开发技能",
    chips: ["Python（精通）", "Java（熟练）", "MySQL", "Flask", "Vue", "Pandas / NumPy", "网络爬虫", "HTML5 / CSS3 / JS", "Git"],
    points: [
      "精通 Python 及 Pandas / NumPy 数据生态；熟练使用 Java、Flask 与 Vue 进行全栈开发，掌握 MySQL 数据库设计与 SQL 优化。",
      "具备网络爬虫、数据清洗与可视化能力，可独立完成从数据采集、处理到前端展示的完整链路，熟悉 Git 协作流程。",
    ],
  },
  {
    title: "AI 工作流 & 工具链",
    chips: ["LangChain", "Prompt 工程", "RAG", "MCP", "Harness Engineering", "Codex", "Claude Code", "Work Buddy", "DeepSeek Harness", "OpenClaw", "Cursor / Copilot"],
    points: [
      "深度使用 Claude、Claude Code、Codex 等主流模型与工具，擅长构建自动化 AI 工作流与智能体编排。",
      "具备 RAG 检索增强、MCP 工具调用协议与 Harness Engineering 的工程实践经验，持续提升模型输出精准度。",
    ],
  },
]

// 综合素质
const qualities = [
  {
    label: "自学驱动",
    points: [
      "<strong>极强的自驱力</strong> — 通过官方文档、开源项目与论文主动学习前沿框架，保持每日技术输入；对量化分析、AI + 金融方向抱有浓厚兴趣。",
      "熟练使用 Office / WPS，擅长制作高质量汇报文档与数据报表；GitHub 持续维护项目仓库，注重代码规范与文档撰写。",
    ],
  },
  {
    label: "协作沟通",
    points: [
      "在学生会宣传部统筹跨部门合作，参与 3 场校级活动宣发；善于清晰表达技术思路，曾为部门成员培训排版与基础设计工具。",
    ],
  },
]

// 获奖荣誉与证书（与「证书（带码）」文件夹一致，共 11 项；服务器有数据时覆盖）
const defaultHonors = [
  { icon: "✔", kind: "cert", date: "2025.12", title: "全国大学英语四级考试（CET-4）", detail: "603 分 · 口试优秀" },
  { icon: "✔", kind: "cert", date: "2026.03", title: "全国计算机等级考试（NCRE）· MS Office 高级应用与设计", detail: "二级合格" },
  { icon: "🏆", kind: "award", date: "2026.05", title: "2026 年全国大学生英语竞赛（NECCS）", detail: "C 类三等奖" },
  { icon: "🏆", kind: "award", date: "2026.06", title: "医讯通——智慧医养健康服务系统", detail: "三等奖 · “挑战杯”首都大学生创业计划竞赛 · 社会治理专项赛" },
  { icon: "✔", kind: "cert", date: "2026.06", title: "全国大学英语六级考试（CET-6）", detail: "538 分" },
  { icon: "🏆", kind: "award", date: "2026.07", title: "慧食图谱——基于中医舌诊辨识的私人健康营养管家", detail: "三等奖 · 第五届北京大学生创新创业大赛（民生服务赛道）" },
  { icon: "🏆", kind: "award", date: "2026.07", title: "慧食图谱", detail: "二等奖 · 北京物资学院第三届“潮头杯”创新创业大赛" },
  { icon: "✔", kind: "cert", date: "2026.09", title: "全国计算机等级考试（NCRE）· Python 语言程序设计", detail: "二级合格" },
  { icon: "🏆", kind: "award", date: "2026.10", title: "2026 中国国际大学生创新大赛", detail: "省级二等奖 · 负责人" },
  { icon: "🏆", kind: "award", date: "2026.11", title: "慧食图谱团队", detail: "一等奖 · 2026 年北京物资学院暑假社会实践活动" },
  { icon: "🏆", kind: "award", date: "2026.11", title: "一杯茶里的中国礼", detail: "全国总决赛二等奖 · 全国高校商业精英挑战赛国际贸易竞赛" },
]
const honors = ref(defaultHonors)
const hasCertImages = computed(() => honors.value.some((h) => h.img))

/* 成长轨迹：入学节点 + 项目 + 荣誉/证书，按时间升序 */
const timeline = computed(() => {
  const items = [
    {
      kind: "edu",
      tag: "教育",
      date: 202509,
      dateLabel: "2025.09",
      title: "入读北京物资学院 · 金融科技专业",
      desc: "2025 级本科生 · 经济学部 · 北京",
      img: "",
    },
  ]
  projects.forEach((p) => {
    if (!p.start) return
    items.push({
      kind: "project",
      tag: "项目",
      date: p.start,
      dateLabel: p.date,
      title: p.title,
      desc: p.tl || [p.meta, p.note].filter(Boolean).join(" · "),
      img: "",
    })
  })
  honors.value.forEach((h) => {
    if (!h.date) return
    const key = Number(String(h.date).replace(/\./g, ""))
    if (!key) return
    items.push({
      kind: h.kind === "cert" ? "cert" : "award",
      tag: h.kind === "cert" ? "证书" : "竞赛",
      date: key,
      dateLabel: h.date,
      title: h.title,
      desc: h.detail,
      img: h.img || "",
    })
  })
  return items.sort((a, b) => a.date - b.date)
})

const contacts = ref([
  { icon: "✉", label: "Email", value: "13146617300@163.com", href: "mailto:13146617300@163.com" },
  { icon: "☎", label: "电话", value: "13146617300", href: "tel:13146617300" },
  { icon: "💬", label: "微信", value: "13146617300" },
  { icon: "⌨", label: "GitHub", value: "RockyproJiang", href: "https://github.com/RockyproJiang" },
  { icon: "🎵", label: "抖音", value: "Rockypro", href: "https://www.douyin.com/user/self?from_tab_name=main" },
])

// 读取管理面板保存的内容（Admin 页 → site_about，存服务器），存在则覆盖
function applySavedAbout() {
  const d = getKey("site_about")
  if (!d || typeof d !== "object") return
  try {
    const paras = []
    if (d.bio1 && d.bio1.trim()) paras.push(d.bio1.trim())
    if (d.bio2 && d.bio2.trim()) paras.push(d.bio2.trim())
    if (paras.length) bioParagraphs.value = paras
    if (d.email) contacts.value = contacts.value.map(c => c.label === "Email" ? { ...c, value: d.email, href: "mailto:" + d.email } : c)
    if (d.phone) contacts.value = contacts.value.map(c => (c.label === "电话" || c.label === "Phone") ? { ...c, value: d.phone, href: "tel:" + d.phone } : c)
    if (d.wechat) contacts.value = contacts.value.map(c => (c.label === "微信" || c.label === "WeChat") ? { ...c, value: d.wechat } : c)
    if (d.statProjects) stats.value = stats.value.map(s => s.label === "开源项目" ? { ...s, number: d.statProjects } : s)
    // 获奖与证书：优先结构化奖项（可带证书图片），旧版按文本行解析
    const awards = Array.isArray(d.awardsList)
      ? d.awardsList.map((a) => ({
          icon: a.icon || "🏆",
          kind: a.kind || "award",
          date: String(a.date || ""),
          title: String(a.project || a.contest || ""),
          detail: [a.prize, a.project ? a.contest : ""].filter(Boolean).join(" · "),
          img: String(a.img || ""),
        })).filter((h) => h.title)
      : (d.awardsRaw || "").split("\n").map(l => l.trim()).filter(Boolean)
        .map(l => { const [title, prize, contest] = l.split(",").map(s => s.trim()); return { icon: "🏆", kind: "award", title: title || "", detail: [prize, contest].filter(Boolean).join(" · ") } })
        .filter(h => h.title)
    const certs = (d.certsRaw || "").split("\n").map(l => l.trim()).filter(Boolean)
      .map(l => { const [title, org] = l.split(",").map(s => s.trim()); return { icon: "✔", kind: "cert", title: title || "", detail: org || "" } })
      .filter(h => h.title)
    const merged = []
    const maxLen = Math.max(awards.length, certs.length)
    for (let i = 0; i < maxLen; i++) {
      if (awards[i]) merged.push(awards[i])
      if (certs[i]) merged.push(certs[i])
    }
    if (merged.length) {
      honors.value = merged
      stats.value = stats.value.map((s) => (s.label === "荣誉奖项" ? { ...s, number: String(merged.length) } : s))
    }
  } catch (e) { /* site_about 内容损坏时回退默认 */ }
}

// 数据可能晚于组件挂载到达（或后台编辑后返回本页），变化时重新套用
applySavedAbout()
watch(() => store.data["site_about"], applySavedAbout)

// 与 GitHub 仓库同步（https://api.github.com/users/RockyproJiang/repos，共 16 个）
const repos = [
  { name: "Crochet-Doll-Studio", color: "#e34c26", link: "https://github.com/RockyproJiang/Crochet-Doll-Studio" },
  { name: "research-report-fact-checker", color: "#3572A5", link: "https://github.com/RockyproJiang/research-report-fact-checker" },
  { name: "annual-report-financial-analyzer", color: "#3572A5", link: "https://github.com/RockyproJiang/annual-report-financial-analyzer" },
  { name: "Chocolate-Nonet-Cake-Recipe", color: "#e34c26", link: "https://github.com/RockyproJiang/Chocolate-Nonet-Cake-Recipe" },
  { name: "12306-Query-Tool-FastAPI", color: "#e34c26", link: "https://github.com/RockyproJiang/12306-Query-Tool-FastAPI" },
  { name: "Veg_price_grab", color: "#3572A5", link: "https://github.com/RockyproJiang/Veg_price_grab" },
  { name: "Local_deepseek_app", color: "#3572A5", link: "https://github.com/RockyproJiang/Local_deepseek_app" },
  { name: "Local_deepseek_web", color: "#3572A5", link: "https://github.com/RockyproJiang/Local_deepseek_web" },
  { name: "huishi-health-recipes", color: "#3572A5", link: "https://github.com/RockyproJiang/huishi-health-recipes" },
  { name: "beijing-wuzi-campus-guide", color: "#41b883", link: "https://github.com/RockyproJiang/beijing-wuzi-campus-guide" },
  { name: "exam-quiz-collection", color: "#e34c26", link: "https://github.com/RockyproJiang/2026fintech-wuzi-exam-quiz-collection" },
  { name: "Medi_Info_Hub", color: "#3572A5", link: "https://github.com/RockyproJiang/Medi_Info_Hub" },
  { name: "Student-Manager-Flask", color: "#3572A5", link: "https://github.com/RockyproJiang/Student-Manager-Flask" },
  { name: "Student-Manager-SQLite", color: "#3572A5", link: "https://github.com/RockyproJiang/Student-Manager-SQLite" },
  { name: "Student-manager", color: "#3572A5", link: "https://github.com/RockyproJiang/Student-manager" },
  { name: "12306-Query-Tool", color: "#3572A5", link: "https://github.com/RockyproJiang/12306-Query-Tool" }
]

const { observe } = useReveal()
onMounted(() => observe())

/* 证书大图灯箱 */
const lightboxImage = ref(null)
function viewCert(src) { lightboxImage.value = src }
function closeLightbox() { lightboxImage.value = null }
function onKeydown(e) { if (e.key === "Escape") closeLightbox() }
onMounted(() => window.addEventListener("keydown", onKeydown))
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown))
</script>

<style scoped>
/* === Hero === */
.about-hero { position: relative; padding: 8px 0 100px; overflow: hidden; background: var(--grad-hero); }
.about-hero__inner { position: relative; z-index: 1; display: flex; align-items: center; gap: 72px; }
.about-hero__text { flex: 1; }
.about-hero__name-en { font-size: 1.25rem; font-weight: 500; font-style: italic; color: var(--color-text-muted); letter-spacing: 0.06em; margin-left: 12px; }
.about-hero__motto {
  font-family: var(--font-serif); font-size: 0.98rem; color: var(--color-terra-deep);
  line-height: 1.85; margin-top: 16px; max-width: 46ch;
}
.about-hero__pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.about-hero__pill {
  font-size: 0.74rem; font-weight: 600; color: var(--color-accent);
  background: rgba(255, 255, 255, 0.75); border: 1px solid rgba(47, 86, 114, 0.16);
  border-radius: 999px; padding: 5px 13px; white-space: nowrap; font-family: var(--font-cn);
  backdrop-filter: blur(6px);
  transition: transform 0.35s var(--ease-spring), box-shadow 0.35s var(--ease-out);
}
.about-hero__pill:hover { transform: translateY(-2px); box-shadow: var(--color-shadow-sm); }
.about-hero__greeting { font-size: 0.74rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--color-accent); margin-bottom: 16px; display: inline-flex; align-items: center; gap: 10px; font-weight: 700; }
.about-hero__greeting::before { content: ''; width: 22px; height: 1px; background: var(--grad-brand); }
.about-hero__name {
  font-family: var(--font-serif); font-size: clamp(2.6rem, 6vw, 4.2rem); font-weight: 700; line-height: 1.08; letter-spacing: 0.01em; margin-bottom: 18px;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.about-hero__title { font-family: var(--font-serif); font-size: 1.05rem; color: var(--color-accent); font-weight: 500; margin-bottom: 6px; letter-spacing: 0.03em; }
.about-hero__visual { position: relative; flex-shrink: 0; }
/* 姓名印章：一点朱砂，压角 */
.about-hero__seal {
  position: absolute; right: -8px; bottom: -8px; z-index: 2;
  width: 60px; height: 60px; border-radius: 50%;
  background: linear-gradient(150deg, #c96f4a, #a04f2f); color: #fdf3ea;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-family: var(--font-serif); font-size: 1.05rem; font-weight: 700; line-height: 1.08;
  letter-spacing: 0; box-shadow: 0 12px 30px -8px rgba(191, 100, 64, 0.55); transform: rotate(-10deg);
  border: 2px solid rgba(255, 253, 246, 0.65);
  animation: float-slow 8s ease-in-out infinite;
}
.about-hero__frame {
  position: relative;
  width: 220px; height: 220px; overflow: hidden;
  border-radius: 38% 62% 55% 45% / 45% 42% 58% 55%;
  border: 6px solid #fff;
  box-shadow: var(--color-shadow-lg), 0 0 0 1px rgba(35, 34, 32, 0.06);
  animation: blob-morph 12s ease-in-out infinite;
}
.about-hero__avatar { width: 100%; height: 100%; object-fit: cover; filter: saturate(0.95); }
@keyframes blob-morph {
  0%, 100% { border-radius: 38% 62% 55% 45% / 45% 42% 58% 55%; }
  33% { border-radius: 58% 42% 40% 60% / 52% 58% 42% 48%; }
  66% { border-radius: 42% 58% 62% 38% / 58% 40% 60% 42%; }
}

/* === Section shells === */
.about-section { padding: 0; margin-bottom: var(--section-gap); }
.about-section--compact { padding: 0; margin-bottom: 64px; }
.about-section--footer { padding: 0; }
.section-header--compact { position: relative; margin-bottom: 36px; }
.section-header__no {
  position: absolute; right: 0; top: 50%; transform: translateY(-50%);
  font-family: var(--font-serif); font-size: 2.4rem; font-weight: 700; line-height: 1;
  color: var(--color-border); user-select: none;
}

/* === Bio === */
.about-bio { max-width: 640px; }
.about-bio p { font-size: 0.95rem; color: var(--color-text-muted); line-height: 1.85; font-family: var(--font-cn); margin-bottom: 16px; }
.about-bio p:last-child { margin-bottom: 0; }
.about-bio__motto {
  font-family: var(--font-serif) !important;
  font-size: 1.05rem !important;
  color: var(--color-terra-deep) !important;
  letter-spacing: 0.04em;
  padding-left: 16px;
  border-left: 2px solid var(--color-terra-subtle);
}
/* 正文首字下沉（仅第一段），书卷气 */
.about-bio .about-bio__motto + p::first-letter {
  font-family: var(--font-serif);
  font-size: 2.3em; line-height: 0.9;
  float: left; padding: 6px 10px 0 0;
  color: var(--color-terra-deep);
}

/* === Stats Row === */
.stats-row { display: flex; justify-content: center; gap: 0; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border); }
.stats-row__item { flex: 1; text-align: center; padding: 32px 16px; border-right: 1px solid var(--color-border); display: flex; flex-direction: column; align-items: center; gap: 2px; }
.stats-row__item:last-child { border-right: none; }
.stats-row__icon { font-size: 1.4rem; margin-bottom: 6px; }
.stats-row__num { font-family: var(--font-serif); font-size: 2rem; font-weight: 700; color: var(--color-accent); }
.stats-row__label { font-size: 0.82rem; color: var(--color-text-muted); font-family: var(--font-cn); }

/* === Entry list（教育 / 项目 / 实践 / 综合素质） === */
.entry-list { display: flex; flex-direction: column; }
.entry { display: grid; grid-template-columns: 132px 1fr; gap: 28px; padding: 24px 0; border-top: 1px solid var(--color-border); transition: background var(--transition-soft); }
.entry:last-child { border-bottom: 1px solid var(--color-border); }
.entry:hover { background: var(--color-surface); }
.entry--tight { padding: 18px 0; }
.entry__date { font-family: var(--font-sans); font-size: 0.76rem; font-weight: 600; letter-spacing: 0.03em; color: var(--color-terra-deep); padding-top: 4px; line-height: 1.5; }
.entry__title { font-family: var(--font-serif); font-size: 1.12rem; font-weight: 600; letter-spacing: 0.02em; line-height: 1.45; color: var(--color-text); }
.entry__meta {
  display: inline-block; margin-left: 8px; font-family: var(--font-sans);
  font-size: 0.66rem; font-weight: 600; letter-spacing: 0.04em; color: var(--color-accent);
  background: var(--color-accent-soft); border-radius: 2px; padding: 1px 7px; vertical-align: 2px;
}
.entry__note { display: inline-block; margin-left: 6px; font-family: var(--font-sans); font-size: 0.68rem; font-weight: 500; color: var(--color-moss-deep); background: var(--color-moss-soft); border-radius: 2px; padding: 1px 7px; vertical-align: 2px; }
.entry__sub { font-size: 0.82rem; color: var(--color-text-light); margin-top: 4px; font-family: var(--font-cn); }

/* === Dots === */
.dots { margin-top: 10px; display: flex; flex-direction: column; gap: 5px; }
.entry__body > .dots:first-child,
.dots:first-child { margin-top: 0; }
.dots li { position: relative; padding-left: 14px; font-size: 0.88rem; color: var(--color-text-muted); line-height: 1.75; font-family: var(--font-cn); }
.dots li::before { content: ""; position: absolute; left: 2px; top: 0.74em; width: 4px; height: 4px; border-radius: 50%; background: var(--color-border-hover); }
.dots li :deep(strong) { color: var(--color-text); font-weight: 600; }

/* === Chips === */
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.chips--tight { margin-top: 0; margin-bottom: 14px; }

/* === Honors Card === */
.honors-card { padding: 6px; overflow: hidden; }
.honors-card__grid { display: grid; grid-template-columns: 1fr 1fr; }
.honors-card__cell { display: flex; align-items: center; gap: 12px; padding: 16px 20px; position: relative; transition: var(--transition-soft); border-bottom: 1px solid var(--color-border); border-right: 1px solid var(--color-border); }
.honors-card__cell:nth-child(even) { border-right: none; }
.honors-card__cell:nth-last-child(-n+2) { border-bottom: none; }
.honors-card__cell:hover { background: var(--color-bg-alt); }
.honors-card__dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; background: var(--color-border-hover); }
.honors-card__dot--award { background: var(--color-terra); }
.honors-card__dot--cert { background: var(--color-moss); }
.honors-card__icon { font-size: 1.2rem; flex-shrink: 0; opacity: 0.85; }
.honors-card__text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.honors-card__title { font-size: 0.88rem; font-weight: 600; color: var(--color-text); line-height: 1.35; }
.honors-card__detail { font-size: 0.76rem; color: var(--color-text-muted); line-height: 1.45; margin-top: 2px; font-family: var(--font-cn); }

/* 证书缩略图 */
.honors-card__thumbwrap { position: relative; flex-shrink: 0; margin-left: auto; border-radius: 6px; overflow: hidden; cursor: zoom-in; line-height: 0; }
.honors-card__thumb { width: 84px; height: 56px; object-fit: cover; display: block; transition: transform 0.3s var(--ease-out); }
.honors-card__thumbwrap:hover .honors-card__thumb { transform: scale(1.06); }
.honors-card__zoom { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(43, 42, 38, 0.35); color: #fff; opacity: 0; transition: opacity 0.2s; }
.honors-card__thumbwrap:hover .honors-card__zoom { opacity: 1; }
.honors-card__hint { padding: 10px 18px 12px; font-size: 0.76rem; color: var(--color-text-light); border-top: 1px solid var(--color-border); font-family: var(--font-cn); }

/* === Timeline（成长轨迹） === */
.timeline { position: relative; max-width: 860px; margin: 0 auto; padding-left: 34px; }
.timeline::before {
  content: ""; position: absolute; left: 9px; top: 8px; bottom: 8px; width: 1px;
  background: linear-gradient(to bottom, var(--color-border-hover), var(--color-border));
}
.timeline__item { position: relative; margin-bottom: 16px; }
.timeline__dot {
  position: absolute; left: -34px; top: 24px; width: 19px; height: 19px;
  display: flex; align-items: center; justify-content: center;
}
.timeline__dot::after {
  content: ""; width: 9px; height: 9px; border-radius: 50%;
  background: var(--color-surface); border: 2px solid var(--color-border-hover);
}
.timeline__dot--edu::after { border-color: var(--color-accent); background: var(--color-accent); }
.timeline__dot--project::after { border-color: var(--color-moss); background: var(--color-moss); }
.timeline__dot--award::after { border-color: var(--color-terra); background: var(--color-terra); }
.timeline__dot--cert::after { border-color: var(--color-amber); background: var(--color-amber); }
.timeline__card { padding: 18px 22px; transition: var(--transition-soft); }
.timeline__card:hover { transform: translateY(-2px); box-shadow: var(--color-shadow-md); }
.timeline__head { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
.timeline__date {
  font-family: var(--font-sans); font-size: 0.74rem; font-weight: 600;
  letter-spacing: 0.04em; color: var(--color-terra-deep);
}
.timeline__tag {
  font-size: 0.64rem; font-weight: 600; padding: 2px 9px; border-radius: 999px;
  border: 1px solid var(--color-border); color: var(--color-text-muted); font-family: var(--font-cn);
}
.timeline__tag--edu { color: var(--color-accent); border-color: var(--color-accent-subtle); background: var(--color-accent-soft); }
.timeline__tag--project { color: var(--color-moss-deep); border-color: rgba(111, 133, 89, 0.3); background: var(--color-moss-soft); }
.timeline__tag--award { color: var(--color-terra-deep); border-color: var(--color-terra-subtle); background: var(--color-terra-soft); }
.timeline__tag--cert { color: var(--color-amber-deep); border-color: rgba(184, 137, 46, 0.3); background: var(--color-amber-soft); }
.timeline__title { font-family: var(--font-serif); font-size: 1.02rem; font-weight: 600; line-height: 1.45; color: var(--color-text); }
.timeline__desc { font-size: 0.84rem; color: var(--color-text-muted); line-height: 1.7; margin-top: 4px; font-family: var(--font-cn); }
.timeline__thumb {
  margin-top: 10px; width: 128px; border-radius: 8px; border: 1px solid var(--color-border);
  cursor: zoom-in; transition: transform 0.3s var(--ease-out);
}
.timeline__thumb:hover { transform: scale(1.04); }

/* 证书大图灯箱 */
.lightbox { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); z-index: 200; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.lightbox__img { max-width: 90vw; max-height: 90vh; border-radius: 8px; }

/* === Stack === */
.stack-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; }
.stack-card { padding: 26px 28px; }
.stack-card__title { font-family: var(--font-serif); font-size: 1.02rem; font-weight: 600; letter-spacing: 0.03em; margin-bottom: 14px; color: var(--color-text); }
.stack-card .dots { margin-top: 14px; }

/* === Quote === */
.quote-block {
  font-family: var(--font-serif); font-size: 1.02rem; line-height: 1.95; letter-spacing: 0.02em;
  color: var(--color-terra-deep); border-left: 2px solid var(--color-terra-subtle);
  padding: 4px 0 4px 20px; max-width: 780px;
}

/* === Contact === */
.contact-row { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: start; }
.contact-item { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--color-border); }
.contact-item:last-of-type { border-bottom: none; margin-bottom: 18px; }
.contact-item__icon {
  font-size: 1.2rem; width: 38px; height: 38px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%; background: var(--color-accent-soft); border: 1px solid var(--color-accent-subtle);
}
.contact-item__label { font-size: 0.72rem; color: var(--color-text-light); text-transform: uppercase; letter-spacing: 0.1em; min-width: 60px; }
.contact-item__value { font-size: 0.92rem; font-weight: 500; color: var(--color-text); margin-left: auto; }
.contact-item__value--link { transition: var(--transition-soft); }
.contact-item__value--link:hover { color: var(--color-accent); }
.contact-social { display: flex; gap: 10px; }
.contact-social__btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-size: 0.84rem; color: var(--color-text-muted); transition: var(--transition-soft); }
.contact-social__btn:hover { border-color: var(--color-accent); color: var(--color-accent); background: var(--color-accent-soft); }
.contact-row__note { padding: 32px; text-align: center; display: flex; flex-direction: column; justify-content: center; }
.contact-row__note p:first-child { font-family: var(--font-serif); font-size: 1.25rem; font-weight: 600; margin-bottom: 12px; color: var(--color-text); letter-spacing: 0.04em; }
.contact-row__note p:last-child { font-size: 0.88rem; color: var(--color-text-muted); line-height: 1.85; font-family: var(--font-cn); }

/* === GitHub Block === */
.github-block { padding: 28px 32px; }
.github-block__title { display: flex; align-items: center; gap: 8px; font-family: var(--font-serif); font-size: 1rem; font-weight: 600; margin-bottom: 18px; letter-spacing: 0.03em; }
.github-block__all { margin-left: auto; font-family: var(--font-sans); font-size: 0.82rem; color: var(--color-accent); font-weight: 500; }
.github-block__tags { display: flex; flex-wrap: wrap; gap: 8px; }
.github-block__tag { display: flex; align-items: center; gap: 6px; padding: 6px 12px; border: 1px solid var(--color-border); border-radius: 2px; font-size: 0.77rem; color: var(--color-text-muted); transition: var(--transition-soft); text-decoration: none; }
.github-block__tag:hover { border-color: var(--color-accent); color: var(--color-accent); background: var(--color-accent-soft); }
.lang-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; opacity: 0.85; }

/* === Footer === */
.about-footer { display: flex; justify-content: space-between; align-items: center; }
.about-footer__text { font-size: 0.84rem; color: var(--color-text-light); }
.about-footer__edit { display: inline-flex; align-items: center; gap: 5px; font-size: 0.78rem; color: var(--color-text-light); padding: 6px 12px; border-radius: var(--radius-sm); transition: var(--transition-soft); }
.about-footer__edit:hover { color: var(--color-text-muted); background: var(--color-bg-alt); }

@media (max-width: 860px) {
  .stack-grid { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .about-hero__inner { flex-direction: column-reverse; gap: 32px; text-align: center; }
  .about-hero__seal { width: 50px; height: 50px; font-size: 0.9rem; right: 0; bottom: 0; }
  .section-header__no { display: none; }
  .timeline { padding-left: 26px; }
  .timeline::before { left: 8px; }
  .timeline__dot { left: -26px; }
  .about-hero__name { font-size: 2.4rem; }
  .about-hero__frame { width: 150px; height: 150px; }
  .about-hero__motto { margin-left: auto; margin-right: auto; }
  .about-bio { max-width: none; }
  .stats-row { flex-wrap: wrap; }
  .stats-row__item { flex: 1 1 50%; border-right: none; border-bottom: 1px solid var(--color-border); }
  .stats-row__item:nth-child(n+3) { border-bottom: none; }
  .entry { grid-template-columns: 1fr; gap: 8px; padding: 20px 0; }
  .entry__date { padding-top: 0; }
  .honors-card__grid { grid-template-columns: 1fr; }
  .honors-card__cell { border-right: none; border-bottom: 1px solid var(--color-border) !important; }
  .honors-card__cell:last-child { border-bottom: none !important; }
  .contact-row { grid-template-columns: 1fr; }
  .about-footer { flex-direction: column; gap: 12px; text-align: center; }
}
</style>
