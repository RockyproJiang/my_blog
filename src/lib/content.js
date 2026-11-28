/**
 * 统一内容仓库（服务器为主，localStorage 仅作离线兜底）
 * ==================================================
 * 背景：此前所有可编辑内容（关于我 / 网站展示 / 兴趣内容）只写 localStorage，
 * 数据绑死在"那一台设备的那个浏览器"里，换设备、清缓存、换浏览器都看不到。
 *
 * 现在：
 *   1. 应用启动时（main.js）先 ensureLoaded() 从服务器拉全量内容；
 *   2. 页面渲染同步读 store，不需要每个组件各自 fetch；
 *   3. 编辑保存写服务器，成功后同步更新 store，其他设备刷新即可看到；
 *   4. 首次上线时用 migrateFromLocal() 把当前设备的历史数据一次性搬到服务器。
 */

import { reactive } from "vue"
import { fetchAllContent, putContent, putContentBulk, isLoggedIn, ApiError } from "./api.js"

export const CACHE_KEY = "blog_content_cache_v1"

export const store = reactive({
  loaded: false,
  loading: false,
  error: "",
  updatedAt: 0,
  data: {},
})

/* ---------------- 读取 ---------------- */

/**
 * 取某个键的值。
 *
 * 服务器上没有这个键时，回落到本机 localStorage 里的旧版本数据 —— 这样
 * "刚部署完、还没点迁移"的那台设备仍能看到自己原来的内容，不会突然变空白。
 * 迁移上传完成后服务器有值，就以服务器为准（多设备一致）。
 */
export function getKey(key, fallback = null) {
  const v = store.data[key]
  if (v !== undefined && v !== null) return v
  const legacy = readLegacy(key)
  if (legacy !== undefined && legacy !== null) return legacy
  return fallback
}

/** 读本机旧版 localStorage 数据（仅迁移过渡期使用） */
function readLegacy(key) {
  if (!LEGACY_KEYS.includes(key)) return undefined
  let raw
  try { raw = localStorage.getItem(key) } catch { return undefined }
  if (!raw) return undefined
  try {
    const v = JSON.parse(raw)
    if (v == null) return undefined
    if (Array.isArray(v) && v.length === 0) return undefined
    return v
  } catch { return undefined }
}

/** 从服务器加载全量内容；失败时退回本地缓存，保证页面仍能显示 */
export async function ensureLoaded({ force = false } = {}) {
  if (store.loaded && !force) return store
  if (store.loading) return store
  store.loading = true
  store.error = ""
  try {
    const res = await fetchAllContent()
    store.data = res.data || {}
    store.updatedAt = res.updatedAt || 0
    store.loaded = true
    // 落一份本地缓存，服务器暂时不可达时页面不至于空白
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ updatedAt: store.updatedAt, data: store.data }))
    } catch { /* 缓存失败不影响主流程 */ }
  } catch (err) {
    store.error = err?.message || "加载失败"
    // 退回本地缓存
    try {
      const raw = localStorage.getItem(CACHE_KEY)
      if (raw) {
        const c = JSON.parse(raw)
        if (c && c.data) {
          store.data = c.data
          store.updatedAt = c.updatedAt || 0
        }
      }
    } catch { /* ignore */ }
    store.loaded = true
  } finally {
    store.loading = false
  }
  return store
}

/* ---------------- 写入 ---------------- */

/**
 * 保存单个键到服务器。
 * @throws {ApiError} 未登录 / 网络失败 / 服务器错误
 */
export async function saveKey(key, value) {
  if (!isLoggedIn()) {
    throw new ApiError("登录已过期，请重新登录后再保存", 401)
  }
  const res = await putContent(key, value)
  store.data[key] = value
  store.updatedAt = res.updatedAt || Date.now()
  return res
}

/** 批量保存（迁移用） */
export async function saveKeys(map) {
  if (!isLoggedIn()) throw new ApiError("登录已过期，请重新登录后再保存", 401)
  const res = await putContentBulk(map)
  Object.assign(store.data, map)
  store.updatedAt = res.updatedAt || Date.now()
  return res
}

/* ---------------- 数据迁移 ---------------- */

/** 需要从旧版本 localStorage 迁移的键 */
export const LEGACY_KEYS = [
  "site_about",
  "site_showcase_v1",
  "interest_posts_fishing",
  "interest_posts_baking",
  "interest_posts_crochet",
  "interest_posts_calisthenics",
  "interest_posts_reading",
]

/** 收集本机 localStorage 里存在的旧数据（用于迁移预览/上传） */
export function collectLegacyData() {
  const out = {}
  for (const k of LEGACY_KEYS) {
    const raw = localStorage.getItem(k)
    if (!raw) continue
    try {
      const v = JSON.parse(raw)
      // 跳过空值，避免把"空数组/空对象"当成有效内容覆盖服务器
      if (v == null) continue
      if (Array.isArray(v) && v.length === 0) continue
      if (typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 0) continue
      out[k] = v
    } catch { /* 损坏数据跳过 */ }
  }
  return out
}

/**
 * 把本机旧数据上传到服务器。
 * @param {{overwrite?: boolean}} opts overwrite=false 时只补服务器上不存在的键
 * @returns {Promise<{written: string[], skipped: string[]}>}
 */
export async function migrateFromLocal({ overwrite = true } = {}) {
  const local = collectLegacyData()
  const keys = Object.keys(local)
  if (!keys.length) return { written: [], skipped: [] }

  const toSend = {}
  const skipped = []
  for (const k of keys) {
    if (!overwrite && store.data[k] !== undefined && store.data[k] !== null) {
      skipped.push(k)
      continue
    }
    toSend[k] = local[k]
  }
  if (!Object.keys(toSend).length) return { written: [], skipped }

  await saveKeys(toSend)
  return { written: Object.keys(toSend), skipped }
}

/** 服务器上是否已有内容（迁移向导用） */
export function serverHasContent() {
  return Object.keys(store.data).length > 0
}
