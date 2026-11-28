/**
 * 后端 API 客户端
 * ================
 * 内容统一存服务器（server/src/index.js + SQLite），所有设备读写同一份数据。
 * 此前内容只存浏览器 localStorage，换设备就"看不见"——这是本次改造的原因。
 */

const BASE = "/api"

/** 管理员 token（登录后写入，用于写接口鉴权） */
const TOKEN_KEY = "admin_token"

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ""
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

export function isLoggedIn() {
  return !!getToken()
}

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = {}
  if (body !== undefined) headers["Content-Type"] = "application/json"
  if (auth) {
    const t = getToken()
    if (t) headers["Authorization"] = "Bearer " + t
  }

  let res
  try {
    res = await fetch(BASE + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    })
  } catch (err) {
    throw new ApiError("无法连接服务器，请检查网络后重试", 0)
  }

  let payload = null
  try {
    payload = await res.json()
  } catch {
    /* 非 JSON 响应 */
  }

  if (!res.ok) {
    const msg = payload?.error || `请求失败（HTTP ${res.status}）`
    throw new ApiError(msg, res.status)
  }
  return payload
}

/** 健康检查 */
export function health() {
  return request("/health")
}

/** 登录：返回 { ok, token, expiresAt } */
export function login(username, password) {
  return request("/login", { method: "POST", body: { username, password } })
}

/** 读取全部内容：{ ok, updatedAt, data: { key: value } } */
export function fetchAllContent() {
  return request("/content")
}

/** 写入单个键（需登录） */
export function putContent(key, value) {
  return request("/content/" + encodeURIComponent(key), { method: "PUT", body: value, auth: true })
}

/** 批量写入（首次迁移本地数据用，需登录） */
export function putContentBulk(map) {
  return request("/content/bulk", { method: "POST", body: map, auth: true })
}

export { ApiError }
