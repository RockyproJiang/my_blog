<template>
  <div class="page">
    <!-- Login -->
    <div v-if="!loggedIn" class="admin-login">
      <div class="admin-login__card card">
        <h1 class="admin-login__title">管理员登录</h1>
        <p class="admin-login__hint">内容已存服务器，登录后在任何设备编辑都会同步</p>
        <form @submit.prevent="doLogin" class="admin-login__form">
          <label class="admin-login__field">
            <span>账号</span>
            <input v-model="loginUser" type="text" placeholder="Rocky" class="admin-login__input" />
          </label>
          <label class="admin-login__field">
            <span>密码</span>
            <input v-model="loginPass" type="password" placeholder="输入密码" class="admin-login__input" />
          </label>
          <p v-if="loginError" class="admin-login__error">{{ loginError }}</p>
          <button type="submit" class="btn btn-primary admin-login__btn" :disabled="loginBusy">
            {{ loginBusy ? "登录中…" : "登录" }}
          </button>
        </form>
      </div>
    </div>

    <!-- Dashboard -->
    <div v-else class="admin-dash">
      <header class="admin-dash__header">
        <h2 class="admin-dash__logo">管理面板</h2>
        <div class="admin-dash__header-right">
          <button @click="activeTab = 'about'" class="admin-dash__tab" :class="{ active: activeTab === 'about' }">关于我</button>
          <button @click="activeTab = 'showcase'" class="admin-dash__tab" :class="{ active: activeTab === 'showcase' }">网站展示</button>
          <button @click="activeTab = 'interests'" class="admin-dash__tab" :class="{ active: activeTab === 'interests' }">兴趣内容</button>
          <button @click="activeTab = 'settings'" class="admin-dash__tab" :class="{ active: activeTab === 'settings' }">设置</button>
          <button @click="doLogout" class="btn btn-ghost admin-dash__logout">退出</button>
        </div>
      </header>

      <div class="container admin-dash__body">
        <!-- About Tab -->
        <div v-if="activeTab === 'about'" class="admin-panel">
          <h3 class="admin-panel__title">编辑“关于我”页面</h3>

          <div class="admin-panel__section card">
            <h4>个人简介</h4>
            <textarea v-model="aboutForm.bio1" rows="3" class="admin-panel__input" placeholder="第一段简介..."></textarea>
            <textarea v-model="aboutForm.bio2" rows="3" class="admin-panel__input" placeholder="第二段简介..."></textarea>
          </div>

          <div class="admin-panel__section card">
            <h4>联系方式</h4>
            <div class="admin-panel__row">
              <label>微信 <input v-model="aboutForm.wechat" class="admin-panel__input" /></label>
              <label>电话 <input v-model="aboutForm.phone" class="admin-panel__input" /></label>
              <label>邮箱 <input v-model="aboutForm.email" class="admin-panel__input" /></label>
            </div>
          </div>

          <div class="admin-panel__section card">
            <h4>统计数据</h4>
            <div class="admin-panel__row">
              <label>开源项目 <input v-model="aboutForm.statProjects" class="admin-panel__input" /></label>
            </div>
          </div>

          <div class="admin-panel__section card">
            <h4>获奖荣誉（可附证书图片）</h4>
            <p class="admin-panel__hint">每项一行：项目名 / 奖项 / 比赛名称，并可为该项上传一张证书图片；前台「个人」页会展示，点击图片可放大查看。</p>
            <div v-for="(a, i) in aboutForm.awardsList" :key="i" class="award-editor">
              <div class="award-editor__fields">
                <label>项目名 <input v-model="a.project" class="admin-panel__input" placeholder="慧食图谱" /></label>
                <label>奖项 <input v-model="a.prize" class="admin-panel__input" placeholder="二等奖" /></label>
                <label>比赛名称 <input v-model="a.contest" class="admin-panel__input" placeholder="潮头杯" /></label>
              </div>
              <div class="award-editor__imgrow">
                <img v-if="a.img" :src="a.img" class="award-editor__thumb" :alt="(a.project || '奖项') + ' 证书图片'" />
                <div class="award-editor__ops">
                  <label class="btn btn-ghost admin-panel__upload">
                    {{ a.img ? "更换证书图片" : "上传证书图片" }}
                    <input type="file" accept="image/*" hidden @change="onAwardImagePicked($event, a)" />
                  </label>
                  <button v-if="a.img" type="button" class="admin-panel__btn-sm" @click="a.img = ''">清除图片</button>
                </div>
                <div class="award-editor__ord">
                  <button type="button" class="admin-panel__btn-sm" :disabled="i === 0" @click="moveAward(i, -1)" title="上移">↑</button>
                  <button type="button" class="admin-panel__btn-sm" :disabled="i === aboutForm.awardsList.length - 1" @click="moveAward(i, 1)" title="下移">↓</button>
                  <button type="button" class="admin-panel__del" @click="aboutForm.awardsList.splice(i, 1)">删除</button>
                </div>
              </div>
            </div>
            <button type="button" class="btn btn-ghost" @click="addAward">＋ 添加奖项</button>
          </div>

          <div class="admin-panel__section card">
            <h4>证书（每行一条）</h4>
            <p class="admin-panel__hint">格式：证书名称,组织</p>
            <textarea v-model="aboutForm.certsRaw" rows="4" class="admin-panel__input" placeholder="全国大学生英语竞赛 C 类三等奖,NECCS"></textarea>
          </div>

          <button @click="saveAbout" class="btn btn-primary admin-panel__save">保存“关于我”</button>
          <span v-if="aboutSaved" class="admin-panel__saved">✔ 已保存</span>
        </div>

        <!-- Showcase Tab（首页"发布的网站"展示位管理） -->
        <div v-if="activeTab === 'showcase'" class="admin-panel">
          <h3 class="admin-panel__title">网站展示管理（首页 Live Sites 区块）</h3>
          <p class="admin-panel__hint">每条记录包含标题、网址、简介与配图。配图可上传本地图片；不上传则自动生成渐变占位图。保存后首页即时生效。</p>

          <div v-for="(s, i) in showcaseForm" :key="s.id" class="card admin-panel__section showcase-item">
            <div class="showcase-item__head">
              <h4>站点 {{ i + 1 }}</h4>
              <button @click="moveSite(i, -1)" class="admin-panel__btn-sm" :disabled="i === 0">↑</button>
              <button @click="moveSite(i, 1)" class="admin-panel__btn-sm" :disabled="i === showcaseForm.length - 1">↓</button>
              <button @click="deleteSite(i)" class="admin-panel__del">删除</button>
            </div>
            <div class="admin-panel__row">
              <label>标题 <input v-model="s.title" class="admin-panel__input" placeholder="站点名称" /></label>
              <label>网址（一键跳转目标） <input v-model="s.url" class="admin-panel__input" placeholder="https://..." /></label>
            </div>
            <label class="showcase-label">简介 <input v-model="s.desc" class="admin-panel__input" placeholder="一句话介绍" /></label>
            <div class="showcase-img-row">
              <img :src="siteImage(s)" class="showcase-img" :alt="s.title" />
              <div class="showcase-img-ops">
                <label class="btn btn-ghost admin-panel__upload">
                  上传配图
                  <input type="file" accept="image/*" hidden @change="onSiteImagePicked($event, s)" />
                </label>
                <button v-if="s.img" @click="s.img = ''" class="admin-panel__btn-sm">清除自定义图</button>
                <p class="admin-panel__hint">建议尺寸 600×340，自动裁剪展示</p>
              </div>
            </div>
          </div>

          <div class="admin-panel__section card">
            <button @click="addSite" class="btn btn-primary">＋ 添加站点</button>
            <button @click="resetSitesDefault" class="btn btn-ghost admin-panel__reset">恢复默认站点</button>
          </div>

          <button @click="saveShowcase" class="btn btn-primary admin-panel__save">保存网站展示</button>
          <span v-if="showcaseSaved" class="admin-panel__saved">✔ 已保存，首页已更新</span>
        </div>

        <!-- Interests Tab（内容上传管理：前台只读展示） -->
        <div v-if="activeTab === 'interests'" class="admin-panel">
          <h3 class="admin-panel__title">兴趣内容管理</h3>
          <p class="admin-panel__hint">在这里为每个兴趣板块上传内容（文字 + 图片），保存到服务器后所有设备的「兴趣」页都能看到。前台不可投稿，全部由这里维护。</p>

          <!-- 兴趣切换 -->
          <div class="interest-tabs">
            <button v-for="ik in interestKeys" :key="ik" class="interest-tab"
              :class="{ active: activeInterest === ik }" @click="selectInterest(ik)">
              {{ interestLabels[ik] }}
            </button>
          </div>

          <!-- 添加 / 编辑内容 -->
          <div class="admin-panel__section card">
            <h4 v-if="!editingPostId">＋ 添加内容到「{{ interestLabels[activeInterest] }}」</h4>
            <template v-else>
              <h4>✎ 正在编辑「{{ interestLabels[activeInterest] }}」中的一条</h4>
              <div class="admin-panel__editbar">
                <span>修改文字、图片或日期后点「保存修改」</span>
                <button type="button" class="admin-panel__btn-sm" @click="cancelEditPost">取消编辑</button>
              </div>
            </template>
            <textarea v-model="newText" rows="3" class="admin-panel__input" placeholder="写点什么……（可空，纯图片也可以）"></textarea>
            <div v-if="newImages.length" class="admin-panel__previews">
              <div v-for="(img, i) in newImages" :key="i" class="admin-panel__preview">
                <img :src="img" />
                <button class="admin-panel__preview-del" @click="newImages.splice(i, 1)">&times;</button>
              </div>
            </div>
            <div class="admin-panel__row" style="align-items: center;">
              <label class="btn btn-ghost admin-panel__upload" :class="{ 'is-busy': uploadBusy }">
                {{ uploadBusy ? "⏳ 处理中…" : "📷 上传图片（可多选）" }}
                <input type="file" accept="image/*" multiple hidden :disabled="uploadBusy" @change="onInterestImagesPicked" />
              </label>
              <label class="admin-panel__date-label">
                日期 <input v-model="newDate" type="date" class="admin-panel__input admin-panel__date" />
              </label>
              <button @click="submitInterestPost" class="btn btn-primary"
                :disabled="uploadBusy || (!newText.trim() && !newImages.length)">{{ editingPostId ? "保存修改" : "保存并发布" }}</button>
            </div>
            <p v-if="uploadMsg" class="admin-panel__upload-msg" :class="{ 'is-error': uploadIsError }">{{ uploadMsg }}</p>
            <p class="admin-panel__hint">图片会自动压缩到长边 1600px 后上传到服务器；内容对所有设备可见，换设备或清缓存都不会丢。单次内容建议不超过 10 张图。已有内容可以点「编辑」修改，或用 ↑ ↓ 调整顺序。</p>
          </div>

          <!-- 已有内容列表 -->
          <div class="admin-panel__section card">
            <h4>已有内容 <span class="admin-panel__count">({{ currentPosts.length }} 条)</span></h4>
            <div v-if="!currentPosts.length" class="admin-panel__empty">暂无内容，用上面的表单添加第一条</div>
            <div v-for="(post, pi) in currentPosts" :key="post.id" class="admin-panel__post">
              <span class="admin-panel__post-date">{{ post.displayDate || fmtDate(post.timestamp) }}</span>
              <span v-if="post.images?.length" class="admin-panel__post-count">🖼 {{ post.images.length }}图</span>
              <span class="admin-panel__post-preview">{{ (post.text || '(无文字)').substring(0, 50) }}</span>
              <button @click="startEditPost(post)" class="admin-panel__btn-sm">编辑</button>
              <button @click="moveInterestPost(activeInterest, post.id, -1)" :disabled="pi === 0" class="admin-panel__btn-sm" title="上移">↑</button>
              <button @click="moveInterestPost(activeInterest, post.id, 1)" :disabled="pi === currentPosts.length - 1" class="admin-panel__btn-sm" title="下移">↓</button>
              <button @click="removeInterestPost(activeInterest, post.id)" class="admin-panel__del">删除</button>
            </div>
          </div>
        </div>

        <!-- Settings Tab -->
        <div v-if="activeTab === 'settings'" class="admin-panel">
          <h3 class="admin-panel__title">设置</h3>
          <div class="admin-panel__section card">
            <h4>数据存储状态</h4>
            <p class="admin-panel__hint">
              内容现在统一保存在服务器，任何设备登录后都能看到同一份数据。
            </p>
            <p class="admin-panel__hint">
              服务器内容更新时间：{{ store.updatedAt ? new Date(store.updatedAt).toLocaleString() : '暂无内容' }}
              <span v-if="store.error" class="admin-panel__upload-msg is-error">（{{ store.error }}，当前显示本地缓存）</span>
            </p>
            <button @click="reloadFromServer" class="btn btn-ghost" :disabled="saveBusy">从服务器重新载入</button>
            <span v-if="reloadMsg" class="admin-panel__saved">{{ reloadMsg }}</span>
          </div>

          <div class="admin-panel__section card">
            <h4>从本机旧版数据迁移</h4>
            <p class="admin-panel__hint">
              如果这个浏览器里还有改造前编辑的内容（旧版本存在浏览器本地），点下面把本机数据上传到服务器。
              服务器上已有的键会被本机数据覆盖，请确认本机数据是最新的再操作。
            </p>
            <div class="admin-panel__row">
              <button @click="scanLocal" class="btn btn-ghost">检查本机旧数据</button>
              <button @click="runMigrate" class="btn btn-primary" :disabled="migrating">
                {{ migrating ? '上传中…' : '上传本机数据到服务器' }}
              </button>
            </div>
            <p v-if="migrateMsg" class="admin-panel__upload-msg" :class="{ 'is-error': migrateMsg.startsWith('迁移失败') }">{{ migrateMsg }}</p>
            <ul v-if="Object.keys(localOnly).length" class="admin-panel__hint" style="margin-top:8px;">
              <li v-for="(v, k) in localOnly" :key="k">
                <code>{{ k }}</code> — {{ Array.isArray(v) ? v.length + ' 条' : '1 份' }}
              </li>
            </ul>
            <p v-else-if="scanned" class="admin-panel__hint" style="margin-top:8px;">本机没有旧版本数据（可能已迁移过，或这台设备从没编辑过）。</p>
          </div>

          <div class="admin-panel__section card">
            <h4>关于密码</h4>
            <p class="admin-panel__hint">
              内容改为服务器存储后，登录由服务器校验。密码在服务器上通过环境变量
              <code>ADMIN_PASSWORD</code> 配置（systemd 服务文件里），改完重启服务生效。
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from "vue"
import { loadSites, saveSites, resetSites, siteImage } from "../lib/showcase.js"
import { getPosts as getPostsLib, addPost as addPostLib, deletePost as deletePostLib, updatePost as updatePostLib, movePost as movePostLib } from "../lib/interests.js"
import { compressImage } from "../lib/storage.js"
import { store, ensureLoaded, saveKey, getKey, collectLegacyData, migrateFromLocal, serverHasContent } from "../lib/content.js"
import { login as apiLogin, getToken, setToken, isLoggedIn } from "../lib/api.js"

const loggedIn = ref(false)
const activeTab = ref("about")
const loginUser = ref("Rocky")
const loginPass = ref("")
const loginError = ref("")
const loginBusy = ref(false)
const aboutSaved = ref(false)
const showcaseSaved = ref(false)
const saveBusy = ref(false)

/* ---------- 登录（服务器令牌） ---------- */
onMounted(async () => {
  await ensureLoaded()
  // 已有服务器令牌则直接进入；旧版本存在 "logged_in" 的假令牌要清掉
  const t = getToken()
  if (t && t !== "logged_in") {
    loggedIn.value = true
  } else if (t === "logged_in") {
    setToken("") // 旧版纯前端令牌，服务器不认
  }
  refreshFromStore()
})

async function doLogin() {
  if (!loginUser.value.trim() || !loginPass.value) {
    loginError.value = "请输入账号和密码"
    return
  }
  loginBusy.value = true
  loginError.value = ""
  try {
    const res = await apiLogin(loginUser.value.trim(), loginPass.value)
    setToken(res.token)
    loggedIn.value = true
    loginPass.value = ""
    await ensureLoaded({ force: true })
    refreshFromStore()
    // 首次登录自动把本机旧数据搬上服务器：
    // 服务器还没内容、而本机浏览器里有改造前编辑的内容时，直接上传，
    // 用户不需要手动点"迁移"，换设备后立刻能看到。
    if (!serverHasContent()) {
      const legacy = collectLegacyData()
      if (Object.keys(legacy).length) {
        try {
          const { written } = await migrateFromLocal({ overwrite: true })
          await ensureLoaded({ force: true })
          refreshFromStore()
          if (written.length) {
            setUploadMsg("✔ 已把本机 " + written.length + " 项内容同步到服务器，其他设备刷新即可看到")
          }
        } catch (e) {
          setUploadMsg("自动同步本机内容失败，可在「设置」页手动上传：" + (e?.message || e), true)
        }
      }
    }
  } catch (err) {
    loginError.value = err?.message || "登录失败"
  } finally {
    loginBusy.value = false
  }
}

function doLogout() {
  setToken("")
  loggedIn.value = false
}

/* ---------- 迁移向导（一次性把本机旧数据搬到服务器） ---------- */
const localOnly = ref({})
const migrating = ref(false)
const migrateMsg = ref("")
const scanned = ref(false)
const reloadMsg = ref("")

function scanLocal() {
  localOnly.value = collectLegacyData()
  scanned.value = true
}

async function reloadFromServer() {
  saveBusy.value = true
  reloadMsg.value = ""
  try {
    await ensureLoaded({ force: true })
    refreshFromStore()
    reloadMsg.value = "✔ 已从服务器载入最新内容"
  } catch (err) {
    reloadMsg.value = "载入失败：" + (err?.message || err)
  } finally {
    saveBusy.value = false
    setTimeout(() => { reloadMsg.value = "" }, 3000)
  }
}

async function runMigrate() {
  migrating.value = true
  migrateMsg.value = ""
  try {
    const { written, skipped } = await migrateFromLocal({ overwrite: true })
    if (!written.length && !skipped.length) {
      migrateMsg.value = "本机没有可迁移的旧数据"
    } else {
      migrateMsg.value = `✔ 已上传 ${written.length} 项` + (skipped.length ? `，跳过 ${skipped.length} 项` : "")
      localOnly.value = {}
    }
    await ensureLoaded({ force: true })
    refreshFromStore()
  } catch (err) {
    migrateMsg.value = "迁移失败：" + (err?.message || err)
  } finally {
    migrating.value = false
  }
}

/* ---------- 从 store 同步到页面 ---------- */
function refreshFromStore() {
  // 关于我
  const about = getKey("site_about")
  if (about && typeof about === "object") {
    Object.assign(aboutForm, about)
    aboutForm.awardsList = normalizeAwards(about)
  }
  // 网站展示
  showcaseForm.value = loadSites()
  // 兴趣内容
  interestPosts.value = Object.fromEntries(interestKeys.map((k) => [k, getPostsLib(k)]))
  // 奖项/证书：服务器无数据时预填默认，便于直接编辑
  ensureAboutDefaults()
}

/** 奖项：优先用结构化 awardsList；旧版只有 awardsRaw 文本时按行转换 */
function normalizeAwards(about) {
  if (Array.isArray(about.awardsList)) {
    return about.awardsList.map((a) => ({
      project: String(a.project || ""), prize: String(a.prize || ""), contest: String(a.contest || ""), img: String(a.img || ""),
      date: String(a.date || ""), kind: a.kind === "cert" ? "cert" : "award", icon: a.icon || "",
    }))
  }
  return (about.awardsRaw || "").split("\n").map((l) => l.trim()).filter(Boolean)
    .map((l) => { const [project, prize, contest] = l.split(",").map((s) => s.trim()); return { project: project || "", prize: prize || "", contest: contest || "", img: "" } })
}

/** 把结构化奖项还原成旧版文本（兼容旧前端与迁移） */
function awardsToRaw(list) {
  return list.map((a) => [a.project, a.prize, a.contest].filter(Boolean).join(",")).filter(Boolean).join("\n")
}

/* 后台未填写过时，预填一份与前台默认一致的奖项/证书，方便直接编辑与配图 */
const DEFAULT_AWARDS = [
  { project: "", prize: "603 分 · 口试优秀", contest: "全国大学英语四级考试（CET-4）", img: "", date: "2025.12", kind: "cert", icon: "✔" },
  { project: "", prize: "二级合格", contest: "全国计算机等级考试（NCRE）· MS Office 高级应用与设计", img: "", date: "2026.03", kind: "cert", icon: "✔" },
  { project: "", prize: "C 类三等奖", contest: "2026 年全国大学生英语竞赛（NECCS）", img: "", date: "2026.05" },
  { project: "医讯通——智慧医养健康服务系统", prize: "三等奖", contest: "“青创北京”2026 年“挑战杯”首都大学生创业计划竞赛 · “青砺基层”社会治理专项赛", img: "", date: "2026.06" },
  { project: "", prize: "538 分", contest: "全国大学英语六级考试（CET-6）", img: "", date: "2026.06", kind: "cert", icon: "✔" },
  { project: "慧食图谱——基于中医舌诊辨识的私人健康营养管家", prize: "三等奖 · 负责人", contest: "第五届北京大学生创新创业大赛（民生服务赛道）", img: "", date: "2026.07" },
  { project: "慧食图谱", prize: "二等奖", contest: "北京物资学院第三届“潮头杯”创新创业大赛", img: "", date: "2026.07" },
  { project: "", prize: "二级合格", contest: "全国计算机等级考试（NCRE）· Python 语言程序设计", img: "", date: "2026.09", kind: "cert", icon: "✔" },
  { project: "", prize: "省级二等奖 · 负责人", contest: "2026 中国国际大学生创新大赛", img: "", date: "2026.10" },
  { project: "慧食图谱团队", prize: "一等奖", contest: "2026 年北京物资学院暑假社会实践活动", img: "", date: "2026.11" },
  { project: "一杯茶里的中国礼", prize: "全国总决赛二等奖", contest: "2026 年全国高校商业精英挑战赛国际贸易竞赛（国际贸易与商务专题赛道）", img: "", date: "2026.11" },
]
const DEFAULT_CERTS_RAW = ""

function ensureAboutDefaults() {
  if (!aboutForm.awardsList.length && !aboutForm.awardsRaw) {
    aboutForm.awardsList = DEFAULT_AWARDS.map((a) => ({ ...a }))
  }
  if (!aboutForm.certsRaw) aboutForm.certsRaw = DEFAULT_CERTS_RAW
}

/* ---------- 网站展示 ---------- */
const showcaseForm = ref([])
async function saveShowcase() {
  if (saveBusy.value) return
  saveBusy.value = true
  try {
    await saveSites(showcaseForm.value.map(s => ({ ...s })))
    showcaseSaved.value = true
    setTimeout(() => { showcaseSaved.value = false }, 2200)
  } catch (err) {
    showcaseSaved.value = false
    setUploadMsg((err?.message || "保存失败"), true)
  } finally {
    saveBusy.value = false
  }
}
function addSite() {
  showcaseForm.value.push({ id: "site-" + Date.now(), title: "新站点", url: "https://", desc: "", img: "" })
}
function deleteSite(i) {
  if (!confirm("确定删除该站点展示？")) return
  showcaseForm.value.splice(i, 1)
}
function moveSite(i, dir) {
  const j = i + dir
  if (j < 0 || j >= showcaseForm.value.length) return
  ;[showcaseForm.value[i], showcaseForm.value[j]] = [showcaseForm.value[j], showcaseForm.value[i]]
}
function onSiteImagePicked(e, site) {
  const f = e.target.files?.[0]
  if (!f) return
  e.target.value = ""
  compressImage(f, { maxEdge: 1200, quality: 0.8 })
    .then((dataUrl) => { site.img = dataUrl })
    .catch((err) => setUploadMsg("图片处理失败：" + (err?.message || err), true))
}
async function resetSitesDefault() {
  if (!confirm("恢复为默认站点列表？自定义内容将被清除。")) return
  try {
    await resetSites()
    showcaseForm.value = loadSites()
    setUploadMsg("✔ 已恢复默认站点")
  } catch (err) {
    setUploadMsg("恢复失败：" + (err?.message || err), true)
  }
}

/* ---------- 关于我 ---------- */
const aboutForm = reactive({
  bio1: "", bio2: "",
  wechat: "", phone: "", email: "",
  statProjects: "",
  awardsList: [],
  certsRaw: ""
})

async function saveAbout() {
  if (saveBusy.value) return
  saveBusy.value = true
  try {
    await saveKey("site_about", { ...aboutForm, awardsRaw: awardsToRaw(aboutForm.awardsList) })
    aboutSaved.value = true
    setTimeout(() => { aboutSaved.value = false }, 2000)
  } catch (err) {
    setUploadMsg("保存失败：" + (err?.message || err), true)
  } finally {
    saveBusy.value = false
  }
}

/* ---------- 奖项编辑（结构化 + 证书图片） ---------- */
function addAward() {
  aboutForm.awardsList.push({ project: "", prize: "", contest: "", img: "" })
}
function moveAward(i, dir) {
  const j = i + dir
  const list = aboutForm.awardsList
  if (j < 0 || j >= list.length) return
  ;[list[i], list[j]] = [list[j], list[i]]
}
function onAwardImagePicked(e, award) {
  const f = e.target.files?.[0]
  if (!f) return
  e.target.value = ""
  compressImage(f, { maxEdge: 1600, quality: 0.85 })
    .then((dataUrl) => { award.img = dataUrl })
    .catch((err) => setUploadMsg("证书图片处理失败：" + (err?.message || err), true))
}

/* ---------- 兴趣内容 ---------- */
const interestKeys = ["fishing", "baking", "crochet", "calisthenics", "reading"]
const interestLabels = {
  fishing: "🎣 钓鱼", baking: "🍞 烘焙",
  crochet: "🧶 钩针", calisthenics: "🏋️ 街健",
  reading: "📖 阅读"
}

const activeInterest = ref("fishing")
const newText = ref("")
const newImages = ref([])
const newDate = ref(new Date().toISOString().split("T")[0])
const interestPosts = ref({})
const uploadBusy = ref(false)
const uploadMsg = ref("")
const uploadIsError = ref(false)

const currentPosts = computed(() => interestPosts.value[activeInterest.value] || [])

function refreshPosts() {
  interestKeys.forEach((k) => { interestPosts.value[k] = getPostsLib(k) })
}

function setUploadMsg(text, isError = false) {
  uploadMsg.value = text
  uploadIsError.value = isError
  if (text) {
    setTimeout(() => {
      if (uploadMsg.value === text) uploadMsg.value = ""
    }, isError ? 12000 : 2600)
  }
}

/* 读取图片 → canvas 压缩 → dataURL（服务器上限 30MB，仍建议压缩以省流量） */
async function onInterestImagesPicked(e) {
  const files = Array.from(e.target.files || [])
  if (!files.length) return
  uploadBusy.value = true
  setUploadMsg("正在压缩 " + files.length + " 张图片…")
  try {
    for (const f of files) {
      const dataUrl = await compressImage(f, { maxEdge: 1600, quality: 0.82 })
      newImages.value.push(dataUrl)
    }
    setUploadMsg("已添加 " + files.length + " 张（单张约 " +
      Math.round(newImages.value[newImages.value.length - 1].length / 1024) + "KB）")
  } catch (err) {
    setUploadMsg("图片处理失败：" + (err?.message || err), true)
  } finally {
    uploadBusy.value = false
    e.target.value = ""
  }
}

async function submitInterestPost() {
  if (!newText.value.trim() && !newImages.value.length) return
  if (uploadBusy.value) return
  uploadBusy.value = true
  const payload = {
    text: newText.value,
    images: [...newImages.value],
    displayDate: newDate.value || null,
  }
  try {
    if (editingPostId.value) {
      interestPosts.value[activeInterest.value] =
        await updatePostLib(activeInterest.value, editingPostId.value, payload)
      cancelEditPost()
      setUploadMsg("✔ 已保存修改")
    } else {
      interestPosts.value[activeInterest.value] = await addPostLib(activeInterest.value, payload)
      clearComposer()
      setUploadMsg("✔ 已发布，其他设备刷新即可看到")
    }
  } catch (err) {
    const prefix = editingPostId.value ? "保存失败：" : "发布失败："
    setUploadMsg(prefix + (err?.message || err), true)
  } finally {
    uploadBusy.value = false
  }
}

/* ---------- 兴趣内容：编辑 / 排序 ---------- */
const editingPostId = ref(null)

function startEditPost(post) {
  editingPostId.value = post.id
  newText.value = post.text || ""
  newImages.value = [...(post.images || [])]
  newDate.value = post.displayDate || new Date().toISOString().split("T")[0]
  window.scrollTo({ top: 0, behavior: "smooth" })
}

function cancelEditPost() {
  editingPostId.value = null
  clearComposer()
}

async function moveInterestPost(key, postId, dir) {
  try {
    interestPosts.value[key] = await movePostLib(key, postId, dir)
  } catch (err) {
    setUploadMsg("调整顺序失败：" + (err?.message || err), true)
  }
}

function selectInterest(ik) {
  activeInterest.value = ik
  if (editingPostId.value) cancelEditPost()
}

function clearComposer() {
  newText.value = ""
  newImages.value = []
  newDate.value = new Date().toISOString().split("T")[0]
}

async function removeInterestPost(key, postId) {
  if (!confirm("确定删除这条内容？")) return
  try {
    interestPosts.value[key] = await deletePostLib(key, postId)
    setUploadMsg("✔ 已删除")
  } catch (err) {
    setUploadMsg("删除失败：" + (err?.message || err), true)
  }
}

/* ---------- 设置 ---------- */
function fmtDate(ts) {
  const d = new Date(ts)
  return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate()
}
</script>

<style scoped>
/* 上传状态提示 */
.admin-panel__upload-msg { margin-top: 12px; font-size: 0.86rem; color: #1f7a4d; line-height: 1.6; }
.admin-panel__upload-msg.is-error { color: #b3261e; font-weight: 500; }
.admin-panel__upload.is-busy { opacity: 0.6; cursor: progress; }
/* Login */
.admin-login { display: flex; align-items: center; justify-content: center; min-height: 80vh; padding: 40px 20px; }
.admin-login__card { width: 100%; max-width: 400px; padding: 48px 36px; text-align: center; }
.admin-login__title { font-family: var(--font-serif); font-size: 1.6rem; font-weight: 700; margin-bottom: 8px; }
.admin-login__hint { font-size: 0.88rem; color: var(--color-text-muted); margin-bottom: 32px; }
.admin-login__form { display: flex; flex-direction: column; gap: 18px; text-align: left; }
.admin-login__field { display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; font-weight: 500; color: var(--color-text-muted); }
.admin-login__input { width: 100%; padding: 12px 14px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-size: 0.9rem; background: var(--color-bg); color: var(--color-text); outline: none; transition: var(--transition); }
.admin-login__input:focus { border-color: var(--color-accent); }
.admin-login__error { color: #EF4444; font-size: 0.82rem; }
.admin-login__btn { width: 100%; margin-top: 4px; }

/* Dashboard */
.admin-dash__header { position: sticky; top: var(--nav-height); z-index: 50; display: flex; align-items: center; justify-content: space-between; padding: 16px 32px; background: var(--color-surface); border-bottom: 1px solid var(--color-border); }
.admin-dash__logo { font-family: var(--font-serif); font-size: 1.2rem; font-weight: 700; }
.admin-dash__header-right { display: flex; align-items: center; gap: 4px; }
.admin-dash__tab { padding: 8px 16px; font-size: 0.85rem; color: var(--color-text-muted); border-radius: var(--radius-sm); transition: var(--transition); background: none; border: none; cursor: pointer; }
.admin-dash__tab:hover { color: var(--color-text); background: var(--color-bg-alt); }
.admin-dash__tab.active { color: var(--color-accent); background: var(--color-accent-soft); }
.admin-dash__logout { margin-left: 12px; }
.admin-dash__body { padding: 40px 0; }

/* Panel */
.admin-panel__title { font-family: var(--font-serif); font-size: 1.4rem; font-weight: 700; margin-bottom: 28px; }
.admin-panel__section { margin-bottom: 20px; }
.admin-panel__section h4 { font-size: 0.95rem; font-weight: 600; margin-bottom: 14px; }
.admin-panel__hint { font-size: 0.78rem; color: var(--color-text-light); margin-bottom: 8px; }
.admin-panel__input { width: 100%; padding: 10px 12px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-size: 0.88rem; background: var(--color-bg); color: var(--color-text); outline: none; transition: var(--transition); font-family: var(--font-cn); margin-bottom: 12px; resize: vertical; }
.admin-panel__input:focus { border-color: var(--color-accent); }
.admin-panel__row { display: flex; gap: 16px; flex-wrap: wrap; }
.admin-panel__row label { flex: 1; min-width: 180px; font-size: 0.85rem; color: var(--color-text-muted); display: flex; flex-direction: column; gap: 6px; }
.admin-panel__save { margin-top: 8px; }
.admin-panel__saved { display: inline-block; margin-left: 12px; color: #10B981; font-size: 0.88rem; font-weight: 500; }
.admin-panel__count { font-weight: 400; color: var(--color-text-light); font-size: 0.85rem; }
.admin-panel__empty { font-size: 0.88rem; color: var(--color-text-light); padding: 12px 0; }
.admin-panel__post { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--color-border); font-size: 0.85rem; }
.admin-panel__post:last-child { border-bottom: none; }
.admin-panel__post-date { color: var(--color-text-light); font-size: 0.78rem; white-space: nowrap; min-width: 80px; }
.admin-panel__post-preview { flex: 1; color: var(--color-text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.admin-panel__del { color: #EF4444; font-size: 0.8rem; padding: 4px 10px; border: 1px solid #FECACA; border-radius: 4px; transition: var(--transition); cursor: pointer; background: #FEF2F2; }
.admin-panel__del:hover { background: #FEE2E2; }
.admin-panel__btn-sm { padding: 3px 9px; font-size: .78rem; border: 1px solid var(--color-border); border-radius: 4px; background: var(--color-bg); color: var(--color-text-muted); cursor: pointer; transition: var(--transition); }
.admin-panel__btn-sm:hover:not(:disabled) { color: var(--color-accent); border-color: var(--color-accent); }
.admin-panel__btn-sm:disabled { opacity: .35; cursor: default; }
.admin-panel__reset { margin-left: 10px; }
.showcase-item__head { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.showcase-item__head h4 { margin-bottom: 0; flex: 1; }
.showcase-label { display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 12px; }
.showcase-img-row { display: flex; gap: 16px; align-items: flex-start; }
.showcase-img { width: 180px; aspect-ratio: 600 / 340; object-fit: cover; border: 1px solid var(--color-border); border-radius: var(--radius-sm); }
.showcase-img-ops { display: flex; flex-direction: column; gap: 8px; }
.admin-panel__upload { display: inline-flex; align-items: center; cursor: pointer; }

/* 兴趣内容管理 */
.interest-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 18px; }
.interest-tab {
  padding: 7px 16px; font-size: 0.85rem; border: 1px solid var(--color-border);
  border-radius: 20px; background: var(--color-bg); color: var(--color-text-muted);
  transition: var(--transition); font-family: var(--font-cn);
}
.interest-tab:hover { border-color: var(--color-accent); color: var(--color-accent); }
.interest-tab.active { background: var(--color-accent); border-color: var(--color-accent); color: #fffdf6; }
.admin-panel__previews { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.admin-panel__preview { position: relative; width: 76px; height: 76px; border-radius: 6px; overflow: hidden; border: 1px solid var(--color-border); }
.admin-panel__preview img { width: 100%; height: 100%; object-fit: cover; }
.admin-panel__preview-del {
  position: absolute; top: 2px; right: 2px; width: 20px; height: 20px; border-radius: 50%;
  background: rgba(0,0,0,.5); color: #fff; font-size: .9rem; display: flex;
  align-items: center; justify-content: center; cursor: pointer;
}
.admin-panel__date-label { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--color-text-muted); flex: none; }
.admin-panel__date { width: 160px !important; margin-bottom: 0 !important; }
.admin-panel__post-count { font-size: 0.75rem; color: var(--color-accent); white-space: nowrap; }
.admin-panel__post .admin-panel__btn-sm { flex: none; }

/* 编辑提示条 */
.admin-panel__editbar {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 8px 12px; margin-bottom: 14px;
  background: var(--color-accent-soft); border: 1px solid var(--color-accent-subtle);
  border-radius: var(--radius-sm); font-size: 0.8rem; color: var(--color-accent);
}

/* 奖项结构化编辑器 */
.award-editor { padding: 14px 16px; margin-bottom: 12px; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-bg); }
.award-editor__fields { display: flex; gap: 12px; flex-wrap: wrap; }
.award-editor__fields label { flex: 1; min-width: 160px; display: flex; flex-direction: column; gap: 5px; font-size: 0.8rem; color: var(--color-text-muted); }
.award-editor__imgrow { display: flex; align-items: center; gap: 14px; margin-top: 12px; flex-wrap: wrap; }
.award-editor__thumb { width: 96px; height: 64px; object-fit: cover; border-radius: 6px; border: 1px solid var(--color-border); cursor: pointer; }
.award-editor__ops { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.award-editor__ord { margin-left: auto; display: flex; align-items: center; gap: 6px; }

@media (max-width: 768px) {
  .admin-dash__header { flex-direction: column; gap: 12px; align-items: flex-start; }
  .admin-dash__header-right { flex-wrap: wrap; }
}
</style>
