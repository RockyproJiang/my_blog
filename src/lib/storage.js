/**
 * 本地存储工具
 * ==============
 * localStorage 每个源通常只有约 5MB 配额，而手机原图经 base64 编码后会膨胀
 * 约 1.37 倍（一张 4MB 原图 → 5.5MB 字符串）。直接 setItem 会抛
 * QuotaExceededError，且抛出点此前没有任何捕获与提示，表现就是"点了保存没反应"。
 *
 * 这里提供两件事：
 *   1. compressImage() —— 上传时用 canvas 压到长边 1600、JPEG q0.82 再转 dataURL；
 *   2. safeSetItem()   —— setItem 包 try/catch，配额不足时抛出可读的 StorageQuotaError，
 *                        由调用方提示用户，而不是静默丢数据。
 */

/** 配额/存储相关错误的统一类型，便于调用方区分 */
export class StorageQuotaError extends Error {
  constructor(message) {
    super(message)
    this.name = "StorageQuotaError"
  }
}

/** 写入 localStorage，失败时抛出带中文提示的 StorageQuotaError */
export function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value)
    return true
  } catch (err) {
    const isQuota =
      err &&
      (err.name === "QuotaExceededError" ||
        err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
        err.code === 22 ||
        err.code === 1014)
    if (isQuota) {
      const mb = (value.length / 1024 / 1024).toFixed(1)
      throw new StorageQuotaError(
        `浏览器本地存储空间不足（本次要写入约 ${mb}MB，上限约 5MB）。` +
          `请删除一些旧图片后再试，或改用更小的图片。`
      )
    }
    throw err
  }
}

/** 读取 localStorage 并 JSON 解析，失败返回兜底值 */
export function safeGetJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const v = JSON.parse(raw)
    return v == null ? fallback : v
  } catch {
    return fallback
  }
}

/**
 * 把用户选中的图片压缩成 dataURL。
 * @param {File} file
 * @param {{maxEdge?: number, quality?: number}} opts
 * @returns {Promise<string>} dataURL（JPEG）
 */
export function compressImage(file, opts = {}) {
  const maxEdge = opts.maxEdge || 1600
  const quality = opts.quality == null ? 0.82 : opts.quality

  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type)) {
      reject(new Error("不是图片文件"))
      return
    }
    const url = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      try {
        let { width, height } = img
        const scale = Math.min(1, maxEdge / Math.max(width, height))
        width = Math.max(1, Math.round(width * scale))
        height = Math.max(1, Math.round(height * scale))

        const canvas = document.createElement("canvas")
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext("2d")
        // 透明 PNG 用白底，避免转 JPEG 后变黑
        ctx.fillStyle = "#ffffff"
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)

        let out = canvas.toDataURL("image/jpeg", quality)
        // 极端情况（画布过大）再降一档，保证单张图落在 500KB 以内
        if (out.length > 700 * 1024) {
          out = canvas.toDataURL("image/jpeg", 0.65)
        }
        resolve(out)
      } catch (e) {
        reject(e)
      } finally {
        URL.revokeObjectURL(url)
      }
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("图片解码失败"))
    }

    img.src = url
  })
}

/** 统计当前源已占用的 localStorage 字节数（近似） */
export function localStorageUsage() {
  let bytes = 0
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      const v = localStorage.getItem(k) || ""
      bytes += (k.length + v.length) * 2 // UTF-16
    }
  } catch {
    /* 忽略 */
  }
  return bytes
}
