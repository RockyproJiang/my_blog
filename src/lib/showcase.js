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
    title: "北京物资学院 3D校园指南·bwu3dcampus",
    url: "https://campus.rockyjiang.cn",
    desc: "交互式三维校园地图与设施速查",
    img: "showcase/campus.jpg",
    color: ["#4a6b8a", "#2c3e50"],
  },
  {
    id: "site-syntaxlab",
    title: "语法实验室·SyntaxLab",
    url: "https://syntax.rockyjiang.cn",
    desc: "十门语言与工具，把基础语法一次学透",
    img: "showcase/syntaxlab.jpg",
    color: ["#4a6b8a", "#2c3e50"],
  },
  {
    id: "site-econ",
    title: "经济学堂 ·ECONOMICS MANAGEMENT STUDY",
    url: "https://econ.rockyjiang.cn",
    desc: "宏观经济学、基础会计、中央银行学、财政学。",
    img: "showcase/econ.jpg",
    color: ["#4a6b8a", "#2c3e50"],
  },
  {
    id: "site-resume",
    title: "简历工坊·Resume Studio",
    url: "https://resume.rockyjiang.cn",
    desc: "开始制作你的简历",
    img: "showcase/resume.jpg",
    color: ["#8e5390", "#5B2A56"],
  },
  {
    id: "site-huishi",
    title: "慧食图谱 · huishi",
    url: "https://huishi.rockyjiang.cn",
    desc: "三餐推荐、AI 营养师与舌诊",
    img: "showcase/huishi.jpg",
    color: ["#7d8f69", "#4e5f3d"],
  },
  {
    id: "site-eld",
    title: "医讯通 · 医养服务平台",
    url: "https://eld.rockyjiang.cn",
    desc: "政策原文、待遇测算、产品特征与 AI 顾问，一处查齐。不卖产品，只给依据。",
    img: "showcase/eld.jpg",
    color: ["#7d8f69", "#4e5f3d"],
  },
  {
    id: "site-crochet",
    title: "钩织小人偶公工坊·Crochet Doll Studio",
    url: "https://doll.rockyjiang.cn",
    desc: "钩针手作作品集与图解工具站",
    img: "showcase/doll.jpg",
    color: ["#c4693f", "#8c3b1e"],
  },
  {
    id: "site-cake",
    title: "巧克力九重奏·Chocolate Nonet Cake",
    url: "https://cake.rockyjiang.cn",
    desc: "手把手教你制作 巧克力九重奏蛋糕",
    img: "showcase/cake.jpg",
    color: ["#c4693f", "#8c3b1e"],
  },
]

/** 读取展示位列表（服务器没有该键或列表为空时用默认站点） */
export function loadSites() {
  const arr = getKey(KEY, null)
  if (Array.isArray(arr) && arr.length) return arr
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
