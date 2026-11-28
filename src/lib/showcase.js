/**
 * 发布的网站 · 展示位数据（服务器持久化，多设备同步）
 *
 * 每条记录：{ id, title, url, desc, img }
 * img 为空时自动生成一张带站点首字的渐变占位图（SVG data URI）。
 *
 * 存储位置：服务器 SQLite（键 site_showcase_v1），由 lib/content.js 统一读写。
 */

import { getKey, saveKey } from "./content.js"

const KEY = "site_showcase_v1"

const svg = (title, c1, c2) => {
  const chars = (title || "").replace(/[^A-Za-z0-9\u4e00-\u9fa5]/g, "").slice(0, 2) || "站"
  const t = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="600" height="340" fill="url(#g)"/><circle cx="300" cy="140" r="58" fill="rgba(255,255,255,.22)"/><text x="300" y="158" font-size="46" text-anchor="middle" fill="#fff" font-family="Georgia,serif">${chars}</text><text x="300" y="245" font-size="24" text-anchor="middle" fill="rgba(255,255,255,.92)" font-family="sans-serif">${title.slice(0, 14)}</text><text x="300" y="278" font-size="13" text-anchor="middle" fill="rgba(255,255,255,.6)" letter-spacing="4">LIVE SITE</text></svg>`,
  )
  return "data:image/svg+xml," + t
}

export const DEFAULT_SITES = [
  {
    id: "site-campus",
    title: "北京物资学院 · 3D 校园指南",
    url: "https://github.com/RockyproJiang/beijing-wuzi-campus-guide",
    desc: "交互式三维校园地图与设施速查，Vue 3 + three.js",
    img: "",
    color: ["#4a6b8a", "#2c3e50"],
  },
  {
    id: "site-huishi",
    title: "慧食图谱 · AI 健康饮食平台",
    url: "https://github.com/RockyproJiang/huishi-health-recipes",
    desc: "三餐推荐、AI 营养师与舌诊，Flask + MySQL 全栈",
    img: "",
    color: ["#7d8f69", "#4e5f3d"],
  },
  {
    id: "site-crochet",
    title: "Crochet Doll Studio",
    url: "https://github.com/RockyproJiang/Crochet-Doll-Studio",
    desc: "钩针手作作品集与图解工具站",
    img: "",
    color: ["#c4693f", "#8c3b1e"],
  },
  {
    id: "site-resume",
    title: "个人简历站",
    url: "https://github.com/RockyproJiang",
    desc: "可交互的在线简历（编辑 / 导出）",
    img: "",
    color: ["#8e5390", "#5B2A56"],
  },
]

/** 读取展示位列表（服务器没有该键时用默认站点） */
export function loadSites() {
  const arr = getKey(KEY, null)
  if (Array.isArray(arr)) return arr
  return DEFAULT_SITES.map((s) => ({ ...s }))
}

/** 保存展示位列表到服务器 */
export async function saveSites(list) {
  await saveKey(KEY, list)
}

/** 恢复默认：写空数组代表"未自定义"，读取时回落默认列表 */
export async function resetSites() {
  await saveKey(KEY, null)
}

/** 生成展示图：自定义图优先，否则用主题色占位图 */
export function siteImage(site) {
  if (site.img) return site.img
  const fallback = DEFAULT_SITES.find((d) => d.title === site.title)
  const [c1, c2] = site.color || fallback?.color || ["#4a6b8a", "#2c3e50"]
  return svg(site.title, c1, c2)
}
