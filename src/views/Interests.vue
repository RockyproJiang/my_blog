<template>
  <div class="page">
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Interests</span>
          <h2 class="section-title">兴趣爱好</h2>
          <p class="section-subtitle">编程之外，我也享受安静的另一方面——五个世界，都在这一页</p>
        </div>

        <!-- 单页整合：每个兴趣一个板块（后台维护，前台只读展示） -->
        <div v-for="(item, i) in interests" :key="item.id" :id="'interest-' + item.id"
             class="interest-section card reveal" :class="'reveal-delay-' + Math.min(i + 1, 5)">
          <div class="interest-section__header">
            <span class="interest-section__icon">{{ item.icon }}</span>
            <div>
              <h3 class="interest-section__name">{{ item.title }}</h3>
              <p class="interest-section__desc">{{ item.desc }}</p>
            </div>
            <span class="interest-section__count mono">{{ (posts[item.id] || []).length }} 条</span>
          </div>

          <!-- 内容卡片网格（后台上传的内容） -->
          <div v-if="(posts[item.id] || []).length" class="entry-grid">
            <article v-for="post in posts[item.id]" :key="post.id" class="entry card">
              <div v-if="post.images?.length" class="entry__imgs" :class="'entry__imgs--' + Math.min(post.images.length, 3)">
                <img v-for="(img, i) in post.images.slice(0, 3)" :key="i" :src="img" class="entry__img" @click="viewImage(img)" />
              </div>
              <div class="entry__body">
                <span class="entry__date mono">{{ post.displayDate || formatDate(post.timestamp) }}</span>
                <p v-if="post.text" class="entry__text">{{ post.text }}</p>
              </div>
            </article>
          </div>
          <div v-else class="entry-empty">
            <span class="entry-empty__icon">{{ item.icon }}</span>
            <p>内容整理中，敬请期待</p>
          </div>
        </div>

        <!-- 页内快速导航 -->
        <nav class="interest-nav card reveal">
          <span class="interest-nav__title">快速跳转</span>
          <a v-for="item in interests" :key="item.id" :href="'#interest-' + item.id" class="interest-nav__link">
            {{ item.icon }} {{ item.title }}
          </a>
        </nav>

        <div class="interests__social card reveal">
          <h3 class="interests__social-title">关注我</h3>
          <div class="interests__social-links">
            <a :href="social.douyin" target="_blank" rel="noopener" class="social-btn">抖音 &mdash; Rockypro</a>
            <a href="https://github.com/RockyproJiang" target="_blank" rel="noopener" class="social-btn">GitHub &mdash; RockyproJiang</a>
          </div>
        </div>
      </div>
    </section>

    <div v-if="lightboxImage" class="lightbox" role="dialog" aria-modal="true" aria-label="图片查看" @click="closeLightbox">
      <img :src="lightboxImage" class="lightbox__img" @click.stop alt="放大查看" />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, watch } from "vue"
import { INTERESTS, getPosts, formatDate } from "../lib/interests.js"
import { store } from "../lib/content.js"
import { useReveal } from "../lib/useReveal.js"

const interests = INTERESTS
const social = { douyin: "https://www.douyin.com/user/self?from_tab_name=main" }

const lightboxImage = ref(null)
function viewImage(src) { lightboxImage.value = src }
function closeLightbox() { lightboxImage.value = null }
function onKeydown(e) { if (e.key === "Escape") closeLightbox() }
onMounted(() => window.addEventListener("keydown", onKeydown))
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown))

const { observe } = useReveal()

const posts = reactive({})
function refreshPosts() {
  interests.forEach(i => { posts[i.id] = getPosts(i.id) })
}
// 服务器数据到达（或后台编辑后切回本页）时刷新
watch(() => store.updatedAt, refreshPosts)
onMounted(() => {
  refreshPosts()
  observe()
})
</script>

<style scoped>
.interest-section { padding: 30px 34px 28px; margin-bottom: 26px; scroll-margin-top: 130px; }
.interest-section__header { display: flex; align-items: center; gap: 18px; padding-bottom: 20px; margin-bottom: 22px; border-bottom: 1px solid var(--color-border); }
.interest-section__icon {
  position: relative;
  font-size: 1.9rem; flex-shrink: 0;
  width: 60px; height: 60px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: var(--color-accent-soft);
  border: 1px solid var(--color-accent-subtle);
  transition: transform 0.5s var(--ease-spring), box-shadow 0.4s var(--ease-out);
}
.interest-section:hover .interest-section__icon { transform: rotate(-8deg) scale(1.06); box-shadow: 0 10px 24px -10px rgba(47, 86, 114, 0.4); }
.interest-section__name { font-family: var(--font-serif); font-size: 1.4rem; font-weight: 700; color: var(--color-text); letter-spacing: .05em; }
.interest-section__desc { color: var(--color-text-muted); font-size: .88rem; font-family: var(--font-cn); }
.interest-section__count {
  margin-left: auto; font-size: .74rem; color: var(--color-accent); white-space: nowrap;
  background: var(--color-accent-soft); border: 1px solid var(--color-accent-subtle);
  border-radius: 20px; padding: 3px 12px;
}

/* 内容卡片网格 */
.entry-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 18px; }
.entry { padding: 0; overflow: hidden; display: flex; flex-direction: column; transition: transform 0.5s var(--ease-out), box-shadow 0.5s var(--ease-out); }
.entry:hover { transform: translateY(-4px); box-shadow: var(--color-shadow-md); }
.entry__imgs { display: grid; gap: 3px; overflow: hidden; }
.entry__imgs--1 { grid-template-columns: 1fr; }
.entry__imgs--2, .entry__imgs--3 { grid-template-columns: 1fr 1fr; }
.entry__img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; cursor: pointer; display: block; transition: transform 0.45s var(--ease-out); }
.entry:hover .entry__img { transform: scale(1.05); }
.entry__body { padding: 12px 15px 14px; }
.entry__date { display: inline-block; font-size: .68rem; color: var(--color-text-light); background: var(--color-bg-alt); border-radius: 4px; padding: 2px 8px; margin-bottom: 8px; }
.entry__text { font-size: .86rem; line-height: 1.8; color: var(--color-text-muted); white-space: pre-wrap; font-family: var(--font-cn); }

.entry-empty {
  text-align: center; padding: 44px 20px; color: var(--color-text-light);
  border: 1px dashed var(--color-border-hover); border-radius: var(--radius-md);
}
.entry-empty__icon { font-size: 2.4rem; display: block; margin-bottom: 10px; opacity: .8; }
.entry-empty p { font-size: .88rem; }

/* 快速跳转：吸顶胶囊 */
.interest-nav {
  position: sticky; top: calc(var(--nav-height) + 14px); z-index: 40;
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 14px 20px; margin-bottom: 30px;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(14px) saturate(1.3);
  border-color: rgba(35, 34, 32, 0.07);
  box-shadow: var(--color-shadow-sm);
}
.interest-nav__title { font-size: .8rem; color: var(--color-text-light); margin-right: 4px; letter-spacing: .08em; }
.interest-nav__link {
  font-size: .82rem; color: var(--color-text-muted); text-decoration: none;
  padding: 6px 14px; border: 1px solid var(--color-border); border-radius: 999px;
  transition: var(--transition-soft);
}
.interest-nav__link:hover { color: var(--color-accent); border-color: var(--color-accent); background: var(--color-accent-soft); }

.interests__social { padding: 22px 26px; }
.interests__social-title { font-family: var(--font-serif); font-size: 1.05rem; font-weight: 600; margin-bottom: 18px; letter-spacing: 0.04em; }
.interests__social-links { display: flex; gap: 14px; }
.social-btn { padding: 11px 22px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--color-text-muted); transition: var(--transition-soft); }
.social-btn:hover { border-color: var(--color-accent); color: var(--color-accent); background: var(--color-accent-soft); }

.lightbox { position: fixed; inset: 0; background: rgba(0,0,0,.85); z-index: 200; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.lightbox__img { max-width: 90vw; max-height: 90vh; border-radius: 8px; }
.mono { font-family: var(--font-mono, monospace); }
@media (max-width: 768px) { .interest-section { padding: 20px 18px; } .interests__social-links { flex-direction: column; } }
</style>
