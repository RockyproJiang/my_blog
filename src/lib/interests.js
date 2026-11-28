/**
 * 兴趣内容数据层（服务器持久化，多设备同步）
 * ==========================================
 * 内容模型：管理员在 /admin 后台上传维护，前台只读展示。
 * 数据结构沿用原有 posts 格式（兼容历史数据）：
 *   { id, text, images: [dataURL], files: [], timestamp, displayDate }
 *
 * 存储位置：服务器 SQLite（键 interest_posts_<id>），由 lib/content.js 统一读写。
 * 此前存 localStorage，换设备就看不到内容，现已改为服务器存储。
 */

import { ref } from "vue"
import { getKey, saveKey } from "./content.js"

export const INTERESTS = [
  { id: "fishing", icon: "🎣", title: "钓鱼", desc: "享受水边的宁静与等待的乐趣。钓鱼让我学会耐心，也让我有更多时间思考和放空。" },
  { id: "baking", icon: "🍞", title: "烘焙", desc: "从称量到出炉，烘焙是一场精确又治愈的创作。面包的香气就是最好的成就感。" },
  { id: "crochet", icon: "🧶", title: "钩针", desc: "一针一线，把毛线变成温暖的织物。钩针让我在手作的世界里找到另一种创造性表达。" },
  { id: "calisthenics", icon: "🏋️", title: "街健", desc: "自重训练，打造身体的最佳方式。引体向上、体操环，每一次吐纳都是前进的一步。" },
  { id: "reading", icon: "📖", title: "阅读", desc: "二十多个英语原版书系列，从 My Weird School 到 Agatha Christie，阅读是看世界的方式。" }
]

const sk = (id) => "interest_posts_" + id

/* 阅读板块书单种子（服务器上还没有该键时，前台临时展示这一份） */
const BOOK_SEED = [
  { s: "入门 — 章节书", t: "My Weird School, Magic Tree House, Big Nate, Encyclopedia Brown, Geronimo Stilton, Diary of a Wimpy Kid, Dork Diaries, Princess Diaries" },
  { s: "进阶 — 青少年文学", t: "Harry Potter, The 39 Clues, Warriors, Infinity Ring, Chronicles of Narnia, Roald Dahl" },
  { s: "高阶 — 青年 & 经典", t: "Twilight, The Hunger Games, Agatha Christie, The Hobbit, Lord of the Rings, Vampire Academy, Game of Thrones" }
]

function seedPosts() {
  return BOOK_SEED.map((b, i) => ({
    id: 1700000000000 + i,
    text: "【" + b.s + "】\n" + b.t,
    images: [], files: [],
    timestamp: 1700000000000,
    displayDate: null,
  }))
}

/**
 * 读取某板块内容。
 * 服务器上没有该键且是"阅读"板块时返回种子书单（只读展示，不写库）。
 */
export function getPosts(id) {
  const v = getKey(sk(id), null)
  if (Array.isArray(v)) return v
  if (id === "reading") return seedPosts()
  return []
}

/**
 * 新增一条内容并写入服务器。
 * @throws {ApiError} 未登录 / 网络失败
 */
export async function addPost(id, { text, images = [], files = [], displayDate = null }) {
  const posts = getPosts(id).slice()
  posts.unshift({
    id: Date.now(),
    text: (text || "").trim(),
    images, files,
    timestamp: Date.now(),
    displayDate,
  })
  await saveKey(sk(id), posts)
  return posts
}

/** 删除一条内容并写入服务器 */
export async function deletePost(id, postId) {
  const posts = getPosts(id).filter((p) => p.id !== postId)
  await saveKey(sk(id), posts)
  return posts
}

/** 更新一条已有内容（编辑文字 / 图片 / 日期）并写入服务器 */
export async function updatePost(id, postId, patch) {
  const posts = getPosts(id).map((p) =>
    p.id === postId
      ? {
          ...p,
          text: typeof patch.text === "string" ? patch.text : p.text,
          images: Array.isArray(patch.images) ? patch.images : p.images,
          displayDate: patch.displayDate === undefined ? p.displayDate : patch.displayDate,
        }
      : p,
  )
  await saveKey(sk(id), posts)
  return posts
}

/** 调整一条内容的顺序（前台按数组顺序展示） */
export async function movePost(id, postId, dir) {
  const posts = getPosts(id).slice()
  const i = posts.findIndex((p) => p.id === postId)
  const j = i + dir
  if (i < 0 || j < 0 || j >= posts.length) return posts
  ;[posts[i], posts[j]] = [posts[j], posts[i]]
  await saveKey(sk(id), posts)
  return posts
}

/* 供响应式页面使用 */
export function usePosts(id) {
  return ref(getPosts(id))
}

export function formatDate(ts) {
  const d = new Date(ts)
  return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate()
}

