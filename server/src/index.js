/**
 * 博客内容后端
 * =============
 * 解决的问题：原先所有可编辑内容（关于我 / 网站展示 / 兴趣内容）都存在浏览器的
 * localStorage 里，数据只属于那一台设备、那一个浏览器。换设备、清缓存、换浏览器
 * 都会看到"空白"或旧内容。
 *
 * 现在改为：内容统一存服务器 SQLite，所有设备读写同一份数据。
 *
 * 接口：
 *   GET  /api/health                 健康检查
 *   POST /api/login                  { password } -> { token }
 *   GET  /api/content                读取全部内容（公开，前台展示用）
 *   GET  /api/content/:key           读取单个键
 *   PUT  /api/content/:key           写入单个键（需 token）
 *   POST /api/content/bulk           批量写入（需 token，用于一次性迁移）
 *
 * 键名约定（与前端 localStorage 历史键保持一致，便于迁移）：
 *   site_about         关于我
 *   site_showcase_v1   首页网站展示
 *   interest_posts_*   各兴趣板块内容
 */

import http from "node:http"
import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { DatabaseSync } from "node:sqlite"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..")
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, "data")
const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, "blog.db")
const PORT = Number(process.env.PORT || 8790)
const HOST = process.env.HOST || "127.0.0.1"

// 管理员默认账号：admin / 1234（可用环境变量覆盖 ADMIN_PASSWORD）
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "1234"
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 30 // 30 天

// 单次请求体上限：图片以 dataURL 形式存放，给到 30MB 余量
const MAX_BODY = 30 * 1024 * 1024

fs.mkdirSync(DATA_DIR, { recursive: true })

const db = new DatabaseSync(DB_PATH)
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;

  CREATE TABLE IF NOT EXISTS content (
    key        TEXT PRIMARY KEY,
    value      TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token      TEXT PRIMARY KEY,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );
`)

const qGetAll = db.prepare("SELECT key, value, updated_at FROM content")
const qGetOne = db.prepare("SELECT key, value, updated_at FROM content WHERE key = ?")
const qPut = db.prepare(`
  INSERT INTO content (key, value, updated_at) VALUES (?, ?, ?)
  ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
`)
const qDel = db.prepare("DELETE FROM content WHERE key = ?")
const qMaxUpdated = db.prepare("SELECT COALESCE(MAX(updated_at), 0) AS t FROM content")
const qNewSession = db.prepare("INSERT INTO sessions (token, created_at, expires_at) VALUES (?, ?, ?)")
const qGetSession = db.prepare("SELECT expires_at FROM sessions WHERE token = ?")
const qPurgeSessions = db.prepare("DELETE FROM sessions WHERE expires_at < ?")

/* ---------------- 工具 ---------------- */

function send(res, status, obj) {
  const body = JSON.stringify(obj)
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    // 内容接口不能被浏览器或 CDN 缓存，否则编辑后别的设备读到旧数据
    "Cache-Control": "no-store, must-revalidate",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, PUT, POST, OPTIONS",
  })
  res.end(body)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on("data", (c) => {
      size += c.length
      if (size > MAX_BODY) {
        reject(Object.assign(new Error("请求体过大"), { status: 413 }))
        req.destroy()
        return
      }
      chunks.push(c)
    })
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")))
    req.on("error", reject)
  })
}

function authHeaderToken(req) {
  const h = req.headers.authorization || ""
  const m = /^Bearer\s+(.+)$/i.exec(h)
  return m ? m[1].trim() : null
}

function isAuthorized(req) {
  const token = authHeaderToken(req)
  if (!token) return false
  const row = qGetSession.get(token)
  if (!row) return false
  if (row.expires_at < Date.now()) return false
  return true
}

function parseKey(key) {
  // 只允许安全字符，避免拼出奇怪的键
  return /^[A-Za-z0-9_.:-]{1,120}$/.test(key) ? key : null
}

/* ---------------- 路由 ---------------- */

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`)
  const pathname = decodeURIComponent(url.pathname)

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET, PUT, POST, OPTIONS",
    })
    res.end()
    return
  }

  if (pathname === "/api/health") {
    const t = qMaxUpdated.get().t
    send(res, 200, { ok: true, updatedAt: t, db: DB_PATH })
    return
  }

  // 登录
  if (pathname === "/api/login" && req.method === "POST") {
    const raw = await readBody(req)
    let body = {}
    try { body = JSON.parse(raw || "{}") } catch { /* ignore */ }
    const pwd = String(body.password ?? "")
    if (!pwd || pwd !== ADMIN_PASSWORD) {
      send(res, 401, { ok: false, error: "密码错误" })
      return
    }
    const token = crypto.randomBytes(32).toString("hex")
    const now = Date.now()
    qPurgeSessions.run(now)
    qNewSession.run(token, now, now + TOKEN_TTL_MS)
    send(res, 200, { ok: true, token, expiresAt: now + TOKEN_TTL_MS })
    return
  }

  // 读取全部内容（前台公开）
  if (pathname === "/api/content" && req.method === "GET") {
    const out = {}
    let maxT = 0
    for (const row of qGetAll.all()) {
      try { out[row.key] = JSON.parse(row.value) } catch { out[row.key] = null }
      if (row.updated_at > maxT) maxT = row.updated_at
    }
    send(res, 200, { ok: true, updatedAt: maxT, data: out })
    return
  }

  // 读取单个键
  if (pathname.startsWith("/api/content/") && req.method === "GET") {
    const key = parseKey(pathname.slice("/api/content/".length))
    if (!key) { send(res, 400, { ok: false, error: "键名不合法" }); return }
    const row = qGetOne.get(key)
    if (!row) { send(res, 404, { ok: false, error: "不存在" }); return }
    let value = null
    try { value = JSON.parse(row.value) } catch { /* ignore */ }
    send(res, 200, { ok: true, key, value, updatedAt: row.updated_at })
    return
  }

  // 批量写入（迁移用）
  if (pathname === "/api/content/bulk" && req.method === "POST") {
    if (!isAuthorized(req)) { send(res, 401, { ok: false, error: "未登录" }); return }
    const raw = await readBody(req)
    let body = {}
    try { body = JSON.parse(raw || "{}") } catch { send(res, 400, { ok: false, error: "JSON 解析失败" }); return }
    const items = body && typeof body === "object" ? body : {}
    const now = Date.now()
    let count = 0
    for (const [k, v] of Object.entries(items)) {
      const key = parseKey(k)
      if (!key) continue
      if (v === null) qDel.run(key)
      else qPut.run(key, JSON.stringify(v), now)
      count++
    }
    send(res, 200, { ok: true, written: count, updatedAt: now })
    return
  }

  // 写入单个键
  if (pathname.startsWith("/api/content/") && req.method === "PUT") {
    if (!isAuthorized(req)) { send(res, 401, { ok: false, error: "未登录" }); return }
    const key = parseKey(pathname.slice("/api/content/".length))
    if (!key) { send(res, 400, { ok: false, error: "键名不合法" }); return }
    const raw = await readBody(req)
    let value
    try { value = JSON.parse(raw) } catch { send(res, 400, { ok: false, error: "JSON 解析失败" }); return }
    // 允许 body 直接是数组/对象/字符串，也允许 { value: ... } 包装
    if (value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 1 && "value" in value) {
      value = value.value
    }
    const now = Date.now()
    if (value === null) {
      // null 表示"未自定义"：直接删掉，读取时前端回落默认值
      qDel.run(key)
    } else {
      qPut.run(key, JSON.stringify(value), now)
    }
    send(res, 200, { ok: true, key, updatedAt: now })
    return
  }

  send(res, 404, { ok: false, error: "Not Found" })
}

const server = http.createServer((req, res) => {
  handle(req, res).catch((err) => {
    const status = err && err.status ? err.status : 500
    if (!res.headersSent) send(res, status, { ok: false, error: err?.message || "服务器内部错误" })
    else res.end()
  })
})

server.listen(PORT, HOST, () => {
  console.log(`[blog-api] listening on http://${HOST}:${PORT}`)
  console.log(`[blog-api] db = ${DB_PATH}`)
  if (!process.env.ADMIN_PASSWORD) {
    console.warn("[blog-api] 警告：未设置 ADMIN_PASSWORD 环境变量，正在使用源码内置默认密码。公网部署前请务必修改！")
  }
})
