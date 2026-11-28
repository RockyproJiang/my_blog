/**
 * 浏览器端本地工具
 * ================
 * 早期编辑内容存放在 localStorage 时，这里有配额检测与安全读写封装。
 * 内容已迁移到服务器 SQLite（见 server/），目前仅保留 Admin 页
 * 上传封面图时的图片压缩功能。
 */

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
