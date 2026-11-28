/**
 * 滚动进入动画（reveal）
 * ======================
 * 把原先分散在各页面的 IntersectionObserver 逻辑收敛到一处：
 *   - 组件挂载后调用 observe() 扫描 `.reveal` 元素；
 *   - 元素进入视口即加 `.visible`，只触发一次；
 *   - 系统开启"减少动态效果"时直接全部显示，不做动画；
 *   - 组件卸载时自动断开观察者。
 */
import { onBeforeUnmount } from "vue"

export function useReveal() {
  let io = null
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  function observe(root) {
    const scope = root || document
    const items = Array.from(scope.querySelectorAll(".reveal:not(.visible)"))
    if (!items.length) return
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"))
      return
    }
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    )
    items.forEach((el) => io.observe(el))
  }

  onBeforeUnmount(() => {
    if (io) io.disconnect()
    io = null
  })

  return { observe }
}
