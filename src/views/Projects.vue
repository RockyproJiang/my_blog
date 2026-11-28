<template>
  <div class="page">
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Projects</span>
          <h2 class="section-title">项目</h2>
          <p class="section-subtitle">从桌面工具到 Web 应用，每一行代码都是成长</p>
        </div>

        <div class="projects__tabs reveal">
          <button v-for="tab in tabs" :key="tab.key" class="projects__tab" :class="{ active: activeTab === tab.key }" @click="activeTab = tab.key">
            {{ tab.label }}
          </button>
        </div>

        <div v-for="(group, gIdx) in filteredGroups" :key="group.label" class="project-group" :class="'project-group--m' + (gIdx % 3)">
          <h3 class="project-group__title reveal">{{ group.label }}</h3>
          <div class="projects__grid">
            <a v-for="(proj, pIdx) in group.items" :key="proj.title"
               :href="proj.link" target="_blank" rel="noopener"
               class="project-card card reveal" :style="{ transitionDelay: (pIdx * 0.06) + 's' }">
              <div class="project-card__header">
                <span class="project-card__lang" v-if="proj.lang">
                  <span class="lang-dot" :style="{ background: proj.langColor }"></span>
                  {{ proj.lang }}
                </span>
                <span class="tag">{{ proj.type }}</span>
              </div>
              <h3 class="project-card__title">{{ proj.title }}</h3>
              <p class="project-card__desc">{{ proj.desc }}</p>
              <div class="project-card__techs" v-if="proj.techs && proj.techs.length">
                <span v-for="t in proj.techs" :key="t" class="tag tag--muted">{{ t }}</span>
              </div>
              <div class="project-card__footer">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 4v6M12 4H6m6 0L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { useReveal } from "../lib/useReveal.js"

const { observe } = useReveal()

const activeTab = ref("all")

const tabs = [
  { key: "all", label: "全部" },
  { key: "python", label: "Python" },
  { key: "web", label: "Web" },
  { key: "ai", label: "AI" },
  { key: "desktop", label: "桌面应用" }
]

// 仓库数据来源：https://api.github.com/users/RockyproJiang/repos（2026-11 同步，共 16 个）
const projectGroups = [
  { label: "数据采集与分析", tags: ["python"], items: [
    { title: "12306 火车票查询与可视化", type: "数据采集", techs: ["Python","Tkinter","Matplotlib","爬虫"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/12306-Query-Tool", desc: "基于 Python Tkinter 的图形化车票查询工具，支持实时查询、价格与历时散点图可视化、多维度对比分析、CSV 导出。" },
    { title: "12306 查询 FastAPI 版", type: "Web 后端", techs: ["FastAPI","Python","爬虫"], lang: "HTML", langColor: "#e34c26", link: "https://github.com/RockyproJiang/12306-Query-Tool-FastAPI", desc: "FastAPI RESTful 后端 + 响应式前端，调用 12306 官方接口获取实时车次数据，散点图可视化票价与历时。" },
    { title: "蔬菜价格爬取与监测", type: "数据采集", techs: ["Python","爬虫","数据可视化"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/Veg_price_grab", desc: "自动抓取全国蔬菜批发市场价格数据，生成高清价格趋势图表与 CSV 导出，模块化设计支持自动获取市场列表与数据清洗。" }
  ] },
  { label: "金融研报 · 数据核验", tags: ["python"], items: [
    { title: "研报数字事实核查", type: "数据核验", techs: ["Python","pdfplumber","pandas","财务分析"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/research-report-fact-checker", desc: "券商研报里的财务数字常有抄错年份、单位混用、口径串用。用 pdfplumber 解析年报 PDF，标准化三大报表并重算流动比率、资产负债率、毛利率，交叉核验研报数据的真实性。" },
    { title: "年报财务分析流水线", type: "数据分析", techs: ["Python","pdfplumber","报表标准化"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/annual-report-financial-analyzer", desc: "面向上市公司年度报告的 Python 分析流水线，从 PDF 年报自动提取合并资产负债表、利润表与现金流量表，完成科目标准化与多年度对比分析。" }
  ] },
  { label: "AI 应用", tags: ["ai","python"], items: [
    { title: "本地 AI 聊天助手", type: "AI 桌面", techs: ["Python","Ollama","DeepSeek","Tkinter"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/Local_deepseek_app", desc: "类 macOS 风格本地 AI 聊天助手，支持流式输出、多对话管理、持久化记忆系统，完全离线运行保护隐私。" },
    { title: "AI 伴侣 Web 版", type: "AI Web", techs: ["Python","Streamlit","Ollama"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/Local_deepseek_web", desc: "基于 Streamlit 的智能对话应用，支持长期记忆、多会话管理、自定义 AI 角色性格，对话历史自动保存与导出。" }
  ] },
  { label: "Web 应用", tags: ["web","python"], items: [
    { title: "学生管理系统 Flask 版", type: "Web 全栈", techs: ["Python","Flask","SQLite","Bootstrap"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/Student-Manager-Flask", desc: "基于 Flask 的全功能学生信息管理系统，用户认证 + 学生 CRUD + 多条件搜索，响应式设计适配 PC 与移动端。" },
    { title: "慧食图谱 — 智能膳食平台", type: "Web 全栈", techs: ["Flask","MySQL","AI","ECharts"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/huishi-health-recipes", desc: "AI 智能饮食管理与健康推荐系统，三餐推荐、体质分析、AI 问答、签到打卡、收藏管理，集成 MySQL 与 Spark AI。" },
    { title: "北京物资学院校园指南", type: "Web SPA", techs: ["Vue 3","Vite","交互地图"], lang: "Vue", langColor: "#41b883", link: "https://github.com/RockyproJiang/beijing-wuzi-campus-guide", desc: "Vue 3 构建的校园交互指南，含地图导航、建筑信息查询、校历查看，适配移动端与桌面端。" },
    { title: "考试刷题助手合集", type: "Web SPA", techs: ["HTML","Vue","互动题库"], lang: "HTML", langColor: "#e34c26", link: "https://github.com/RockyproJiang/2026fintech-wuzi-exam-quiz-collection", desc: "三大刷题工具合集：微观经济学（1-8 章）、中国近现代史纲要、Python 编程练习，全部本地运行无需服务器。" }
  ] },
  { label: "生活与手作", tags: ["web"], items: [
    { title: "钩织小人偶工坊", type: "纯前端", techs: ["HTML","SVG","单文件应用"], lang: "HTML", langColor: "#e34c26", link: "https://github.com/RockyproJiang/Crochet-Doll-Studio", desc: "纯前端的钩织风格人偶搭配器，整个应用只有一个 index.html，双击即可使用，无需安装、构建或联网。自由挑选发型、帽子与服饰，搭配你的小人偶。" },
    { title: "巧克力九重奏 · 蛋糕教程", type: "交互教程", techs: ["HTML","SVG 动画","烘焙"], lang: "HTML", langColor: "#e34c26", link: "https://github.com/RockyproJiang/Chocolate-Nonet-Cake-Recipe", desc: "纯前端的交互式烘焙教程，用 SVG 动画完整演示一款六寸十四层巧克力蛋糕的制作过程，像翻阅一册甜品绘本。" }
  ] },
  { label: "桌面应用", tags: ["desktop","python"], items: [
    { title: "医智通 — 医疗信息服务系统", type: "桌面应用", techs: ["Python","CustomTkinter","AI","SQLite"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/Medi_Info_Hub", desc: "集成讯飞星火 AI 医生、健康科普、医疗新闻、多家医院挂号入口的桌面医疗信息平台，支持个人档案管理与后台配置。" },
    { title: "学生管理系统 Tkinter 版", type: "桌面应用", techs: ["Python","Tkinter","MySQL"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/Student-manager", desc: "Tkinter + MySQL 桌面端学生信息管理系统，用户注册/登录、学生增删改查、多条件搜索，界面简洁美观。" },
    { title: "学生管理系统 SQLite 版", type: "桌面应用", techs: ["Python","Tkinter","SQLite"], lang: "Python", langColor: "#3572A5", link: "https://github.com/RockyproJiang/Student-Manager-SQLite", desc: "Tkinter + SQLite 轻量版学生管理系统，零配置即可运行，模块化设计支持用户认证与多条件模糊搜索。" }
  ] }
]

const filteredGroups = computed(() => {
  if (activeTab.value === "all") return projectGroups
  return projectGroups.filter(g => g.tags.includes(activeTab.value))
})

onMounted(() => observe())
</script>

<style scoped>
.projects__tabs { display: inline-flex; gap: 6px; margin-bottom: 52px; flex-wrap: wrap; padding: 5px; border-radius: 999px; background: rgba(255,255,255,.7); border: 1px solid var(--color-border); }
.projects__tab {
  padding: 8px 20px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 0.82rem; font-weight: 500;
  color: var(--color-text-muted);
  background: transparent;
  cursor: pointer;
  transition: var(--transition-soft);
  letter-spacing: 0.03em;
}
.projects__tab:hover { color: var(--color-accent); background: var(--color-accent-soft); }
.projects__tab.active { background: var(--color-accent); color: #fdfcf9; box-shadow: 0 8px 20px -8px rgba(47,86,114,.55); }

.project-group { margin-bottom: 64px; }
.project-group:last-child { margin-bottom: 0; }
.project-group__title {
  font-family: var(--font-serif); font-size: 1.3rem; font-weight: 700;
  margin-bottom: 26px; color: var(--color-text); letter-spacing: 0.04em;
  padding-bottom: 12px; border-bottom: 1px solid var(--color-border);
  display: flex; align-items: center; gap: 12px;
}
.project-group__title::before { content: ''; width: 22px; height: 3px; border-radius: 2px; flex-shrink: 0; }
.project-group--m0 .project-group__title::before { background: linear-gradient(90deg, #bf6440, #e08a5f); }
.project-group--m1 .project-group__title::before { background: linear-gradient(90deg, #6f8559, #93a87c); }
.project-group--m2 .project-group__title::before { background: linear-gradient(90deg, #b8892e, #dcb45c); }
.projects__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
.project-card { display: flex; flex-direction: column; padding: 28px; position: relative; text-decoration: none; }
.project-card:hover { border-color: var(--color-border-hover); box-shadow: var(--color-shadow-md); transform: translateY(-2px); }
.project-card__header { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; }
.project-card__lang { display: flex; align-items: center; gap: 5px; font-size: 0.72rem; color: var(--color-text-muted); font-weight: 500; }
.lang-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex-shrink: 0; opacity: 0.85; }
.project-card__title { font-family: var(--font-serif); font-size: 1.02rem; font-weight: 600; margin-bottom: 8px; color: var(--color-text); letter-spacing: 0.02em; }
.project-card__desc { font-size: 0.85rem; color: var(--color-text-muted); line-height: 1.75; margin-bottom: 16px; flex: 1; }
.project-card__techs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.project-card__footer { display: flex; justify-content: flex-end; color: var(--color-text-light); transition: var(--transition-soft); }
.project-card:hover .project-card__footer { color: var(--color-accent); }

@media (max-width: 768px) { .projects__grid { grid-template-columns: 1fr; } }
</style>