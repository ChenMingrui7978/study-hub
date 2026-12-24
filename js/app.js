window.App = (() => {
  const LEVELS = ['未评估', '需加强', '基本理解', '已掌握']
  const SCOPES = ['待确认', '必考', '重点', '一般', '了解', '不考']
  const REASONS = ['未归类', '概念不清', '公式遗忘', '适用条件', '符号/方向', '计算错误', '单位换算', '拍照收录']

  // Load any user-imported custom courses before booting
  for (const cc of window.StudyStore.loadCustomCourses()) {
    try { window.StudyCourses.register(cc) } catch {}
  }

  let state = window.StudyStore.loadState()
  if (!window.StudyCourses.has(state.course)) {
    state.course = window.StudyCourses.list()[0]?.id || 'circuit'
  }

  let view = 'overview'
  let practice = null   // { qs, k, isExam, endAt, totalScore, submitted }
  let examTimer = null
  let formulaFilter = ''
  let formulaCh = -1
  let mistakeFilter = 'open' // 'open' | 'done' | 'all'
  let mistakeCh = -1
  let deferredInstall = null
  const isWebHost = () => /github\.io$/.test(location.hostname) || location.hostname === 'localhost'
  let toastTimer = null

  const $ = s => document.querySelector(s)
  const esc = s => window.MathRender.esc(s)
  const round = x => +Number(x).toPrecision(5)
  const todayStr = () => new Date().toISOString().slice(0, 10)

  function getCourse() { return window.StudyCourses.get(state.course) }
  function getCourseProgress(cid = state.course) { return window.StudyStore.ensureCourse(state, cid) }
  function save() {
    window.StudyStore.saveState(state)
    window.CloudSync?.scheduleSync()
  }

  function syncBadgeHtml() {
    const s = window.CloudSync?.getStatus() || { status: 'off', statusText: '仅本机保存' }
    const cls = s.status === 'conflict' || s.status === 'error' ? 'danger' : s.status === 'synced' ? '' : ''
    const icon = s.status === 'synced' ? '☁️' : s.status === 'syncing' ? '🔄' : s.status === 'offline' ? '📴' : s.status === 'conflict' ? '⚠️' : s.status === 'error' ? '❗' : '💾'
    return `<button type="button" id="topSyncBtn" class="${cls}" onclick="window.CloudSync.openSyncModal()" title="跨设备云同步设置与状态">${icon} <span class="hide-sm">${esc(s.statusText)}</span></button>`
  }

  function refreshSyncBadge() {
    const el = $('#topSyncBtn')
    if (el) el.outerHTML = syncBadgeHtml()
  }

  function toast(msg) {
    const el = $('#toast')
    if (!el) return
    el.textContent = msg
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { el.textContent = '' }, 2800)
  }

  function openModal(title, bodyHtml) {
    const dlg = $('#modal')
    if (!dlg) return
    dlg.innerHTML = `<div class="bar mb"><h2>${esc(title)}</h2><button type="button" class="ghost" onclick="window.App.closeModal()">关闭 ✕</button></div>${bodyHtml}`
    if (!dlg.open) dlg.showModal()
  }

  function closeModal() {
    const dlg = $('#modal')
    if (dlg?.open) dlg.close()
  }

  function enlargeFormula(tex) {
    openModal('公式详情与 LaTeX 源码', `
      ${window.MathRender.mathBlock(tex)}
      <textarea id="formulaCopyArea" rows="3" readonly>${esc(tex)}</textarea>
      <div class="tools mt">
        <button type="button" class="primary" onclick="window.App.copyFormulaTex()">复制 LaTeX 源码</button>
      </div>
    `)
  }

  function enlargeDiagram(figEl) {
    const svg = figEl?.querySelector('svg')
    const cap = figEl?.querySelector('figcaption')?.textContent || '教学图解'
    if (!svg) return
    openModal(cap.replace('（点击放大）', ''), `<div style="overflow:auto">${svg.outerHTML}</div>`)
  }

  async function copyFormulaTex() {
    const el = $('#formulaCopyArea')
    if (!el) return
    try { await navigator.clipboard.writeText(el.value); toast('已复制 LaTeX 公式源码') } catch { el.select(); document.execCommand('copy'); toast('已选中公式源码') }
    closeModal()
  }

  function applyThemeAndCourse() {
    const c = getCourse()
    document.body.classList.toggle('dark', Boolean(state.dark))
    document.body.dataset.course = state.course
    document.body.dataset.view = view
    if (c && c.id !== 'circuit' && c.id !== 'complex' && view !== 'ai') {
      document.documentElement.style.setProperty('--accent', state.dark ? c.accentDark : c.accent)
    } else {
      document.documentElement.style.removeProperty('--accent')
    }
  }

  function parseNumericInput(raw, unit) {
    const s = String(raw ?? '').trim().replace(/\s+/g, '').replaceAll('−', '-')
    if (!s) return NaN
    const m = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?:\/([+-]?\d+\.?\d*))?(.*)$/i)
    if (!m) return NaN
    const val = Number(m[1]) / (m[2] ? Number(m[2]) : 1)
    const suf = m[3]
    if (!suf || suf === unit) return val
    if (unit && suf.slice(1) === unit) {
      const mul = { m: 1e-3, k: 1e3, M: 1e6, μ: 1e-6, u: 1e-6, n: 1e-9 }[suf[0]]
      if (mul) return val * mul
    }
    return NaN
  }

  function buildQuestion(topicIdx, x) {
    const c = getCourse()
    const t = c.topics[topicIdx]
    const ans = typeof t.answer === 'function' ? t.answer(x) : Number(t.answer)
    const expr = typeof t.expr === 'function' ? t.expr(x) : String(ans)
    return {
      i: topicIdx,
      ch: t.ch,
      x,
      name: t.name,
      title: t.question.replaceAll('#', String(x)),
      a: ans,
      expr,
      u: t.unit || '',
      f: t.formula || '',
      hint: (t.hint || '').replaceAll('#', String(x)),
      pitfall: t.pitfall || '',
      userAns: '',
      ok: null,
      help: false
    }
  }

  function renderNav() {
    const courses = window.StudyCourses.list()
    const c = getCourse()
    const cp = getCourseProgress()
    const openMistakes = cp.mistakes.filter(m => !m.done).length

    const navItems = [
      { id: 'overview', label: '学习总览', icon: '🏠' },
      { id: 'chapters', label: '章节学习', icon: '📚', pill: `${c.chapters.length}章` },
      ...(c.id === 'circuit' ? [{ id: 'sprint', label: '考前避坑专题', icon: '🔥', pill: '22坑' }] : []),
      { id: 'formulas', label: '公式手册', icon: '∑' },
      ...(c.hasLab ? [{ id: 'lab', label: '电路实验室', icon: '🔬', pill: '14' }] : []),
      { id: 'drill', label: '刷题与 AI 批改', icon: '📝', pill: '拍照' },
      { id: 'practice', label: '参数计算与模考', icon: '✍️' },
      { id: 'mistakes', label: '错题本', icon: '📌', pill: openMistakes ? String(openMistakes) : '' },
      { id: 'notes', label: '笔记与计划', icon: '🗒️' }
    ]

    $('#sidebar').innerHTML = `
      <div class="brand">
        <div class="brand-logo">S</div>
        <div>
          <b>期末复习工作台</b>
          <small>多学科 · 开源跨平台 PWA</small>
        </div>
      </div>

      <div class="nav-group">切换课程（可扩展）</div>
      <div class="course-switch" style="${courses.length > 2 ? 'grid-template-columns:1fr' : ''}">
        ${courses.map(item => `
          <button type="button" class="${item.id === state.course ? 'active' : ''}" onclick="window.App.switchCourse('${esc(item.id)}')">
            ${item.icon} ${esc(item.shortName)}
          </button>
        `).join('')}
      </div>

      <div class="nav-group">${esc(c.shortName)} · 学习模块</div>
      ${navItems.map(n => `
        <button type="button" class="nav-btn ${view === n.id ? 'active' : ''}" onclick="window.App.go('${n.id}')">
          <span>${n.icon}</span><span>${n.label}</span>
          ${n.pill ? `<span class="pill">${esc(n.pill)}</span>` : ''}
        </button>
      `).join('')}

      <div class="nav-group">跨学科通用工具</div>
      <button type="button" class="nav-btn ai-pill ${view === 'ai' ? 'active' : ''}" onclick="window.App.go('ai')">
        <span>📷</span><span>AI 拍照识题 / 笔记</span><span class="pill">AI</span>
      </button>
      <button type="button" class="nav-btn ${view === 'upload' ? 'active' : ''}" onclick="window.App.go('upload')">
        <span>📤</span><span>上传资料 · AI 入库</span><span class="pill">扩展</span>
      </button>
      <button type="button" class="nav-btn ${view === 'pdf' ? 'active' : ''}" onclick="window.App.go('pdf')">
        <span>📖</span><span>本地 PDF 笔记</span>${state.pdfs.length ? `<span class="pill">${state.pdfs.length}</span>` : ''}
      </button>
      <button type="button" class="nav-btn ${view === 'settings' ? 'active' : ''}" onclick="window.App.go('settings')">
        <span>⚙️</span><span>设置与学科扩展</span>
      </button>
    `

    const titles = {
      overview: '学习总览', chapters: '章节学习', sprint: '考前避坑与冲刺专题', formulas: '公式手册', lab: '电路实验室',
      drill: '刷题中心与 AI 拍照批改', practice: '参数计算与模拟考试', mistakes: '错题本', notes: '学习笔记与复习计划',
      ai: 'AI 拍照识题与知识点整理', upload: '上传资料 · 自己的大模型整理并同步', pdf: '个人本地 PDF 笔记阅读器', settings: '设置、AI 模型与学科扩展'
    }

    $('#topbar').innerHTML = `
      <button type="button" class="ghost menu-btn" aria-label="打开菜单" onclick="window.App.toggleDrawer()">☰</button>
      <div class="row fill" style="min-width:0">
        <span class="tag">${c.icon} ${esc(c.shortName)}</span>
        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${titles[view] || ''}</strong>
      </div>
      <div class="tools">
        ${syncBadgeHtml()}
        <button type="button" class="violet hide-sm" onclick="window.App.go('ai')">📷 拍照识题</button>
        ${isWebHost() ? `<a class="btn hide-sm" href="https://github.com/ChenMingrui7978/study-hub/releases/latest" target="_blank" rel="noopener noreferrer">📲 安装应用</a>` : ''}
        <button type="button" class="ghost" aria-label="切换深浅色主题" onclick="window.App.toggleDark()">${state.dark ? '☀️ 浅色' : '🌙 深色'}</button>
      </div>
    `

    $('#mobileNav').innerHTML = [
      ['overview', '🏠', '总览'],
      ['chapters', '📚', '章节'],
      ['drill', '📝', '刷题'],
      ['ai', '📷', '识题'],
      ['mistakes', '📌', '错题']
    ].map(([id, ic, lb]) => `
      <button type="button" class="${view === id ? 'active' : ''}" onclick="window.App.go('${id}')">
        <span style="font-size:17px;line-height:1">${ic}</span><span>${lb}</span>
      </button>
    `).join('')
  }

  // ===== VIEWS =====
  function viewOverview() {
    const c = getCourse()
    const cp = getCourseProgress()
    const totalSections = c.chapters.reduce((a, ch) => a + (ch.sections?.length || 0), 0)
    const doneSections = Object.keys(cp.secDone).filter(k => cp.secDone[k]).length
    const masteredChs = c.chapters.filter((_, idx) => Number(cp.chLevel[idx] || 0) === 3).length
    const openMistakes = cp.mistakes.filter(m => !m.done).length
    const recent = cp.log.slice(-30)
    const acc = recent.length ? Math.round(recent.filter(x => x.ok).length * 100 / recent.length) + '%' : '未开始'

    // Build smart next-step recommendation (default to Exam Spine start if user hasn't picked a chapter yet)
    const spine = window.StudyDeepGuides?.getExamSpine?.(c.id) || []
    const defaultStartCh = spine.length ? spine[0].ch : 0
    const nextChIdx = Math.min(c.chapters.length - 1, Math.max(0, cp.lastCh || defaultStartCh))
    const nextCh = c.chapters[nextChIdx]
    const spineMap = new Map(spine.map(item => [item.ch, item]))

    const renderChapterRow = (ch, idx) => {
      const secs = ch.sections?.length || 0
      const done = (ch.sections || []).filter((_, sIdx) => cp.secDone[`${idx}-${sIdx}`]).length
      const lv = Number(cp.chLevel[idx] || 0)
      const sc = Number(cp.scope[idx] || 0)
      const sp = spineMap.get(idx)
      return `
        <div class="line">
          <div class="bar">
            <div>
              <strong>${esc(ch.num)}　${esc(ch.title)}</strong>
              <div class="tools" style="margin-top:4px">
                ${sp ? `<span class="tag danger">🎯 课堂主线 · ${esc(sp.lecture)}</span>` : ''}
                <span class="tag ${lv === 3 ? 'good' : lv === 1 ? 'warn' : 'neutral'}">${LEVELS[lv]}</span>
                ${sc ? `<span class="tag ${sc === 5 ? 'danger' : 'neutral'}">${SCOPES[sc]}</span>` : ''}
                <small>${done} / ${secs} 节</small>
              </div>
            </div>
            <div class="tools">
              ${sp ? `<button type="button" onclick="window.App.openDrillChapter(${idx})">刷本章题</button>` : ''}
              ${ch.notesUrl ? `<a class="btn" href="${esc(ch.notesUrl)}" target="_blank" rel="noopener noreferrer">读书笔记 ↗</a>` : ''}
              <button type="button" class="primary" onclick="window.App.openChapter(${idx})">进入学习</button>
            </div>
          </div>
          <div class="track"><i style="width:${secs ? Math.round(done * 100 / secs) : 0}%"></i></div>
        </div>`
    }

    return `
      <section class="hero">
        <h1>${c.icon} ${esc(c.name)}</h1>
        <p>${c.id === 'circuit'
          ? '以课堂 L1–L17 期末核心考点为主线（第 3 / 4 / 7 / 13 / 14 / 15 章，含 §15-4/15-5 矩阵受控源与逆向反推），内置 285 道全章原创全解大题、AI 找同类型题、24 条考前避坑与 14 个交互电路实验'
          : c.id === 'complex'
            ? '提炼 6 大期末高频核心考点主线（解析调和 / 柯西积分 / 收敛半径与洛朗 / 留数复实积分 / 共形映射 / 拉氏与傅氏变换），内置 120 道原创全解大题与 AI 拍照批改'
            : esc(c.subtitle)}</p>
        <div class="tools">
          <button type="button" class="hero-main" onclick="window.App.openChapter(${nextChIdx})">${spine.length ? '🎯 主线继续：' : '继续学习：'}${esc(nextCh?.num || '')} ${esc(nextCh?.title || '')}</button>
          ${c.id === 'circuit' ? `<button type="button" onclick="window.App.go('sprint')">🔥 考前冲刺与 24 条避坑</button>` : ''}
          <button type="button" onclick="window.App.openDrillChapter(${spine.length ? -2 : -1})">📝 ${spine.length ? '刷期末主线大题' : '刷题与 AI 拍照批改'}</button>
          <button type="button" onclick="window.App.go('practice')">✍️ 参数化练习</button>
          <button type="button" onclick="window.App.go('ai')">📷 拍照识题 / 整理笔记</button>
          <button type="button" onclick="window.App.go('upload')">📤 上传资料 AI 入库</button>
          ${c.hasLab ? `<button type="button" onclick="window.App.go('lab')">🔬 电路实验室</button>` : ''}
          ${(c.externalLinks || []).map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">↗ ${esc(l.label)}</a>`).join('')}
        </div>
      </section>

      <div class="kpi-grid">
        <div class="kpi"><b>${doneSections} / ${totalSections}</b><span>已学小节进度</span></div>
        <div class="kpi"><b>${masteredChs} / ${c.chapters.length}</b><span>已掌握章节</span></div>
        <div class="kpi"><b>${openMistakes} 题</b><span>待巩固错题（含拍照收录）</span></div>
        <div class="kpi"><b>${acc}</b><span>近期练习正确率（共 ${cp.log.length} 题）</span></div>
      </div>

      ${spine.length ? `
        <section class="card">
          <div class="bar mb">
            <div>
              <h2>${c.id === 'circuit' ? '🎯 期末核心考点主线（L1–L17 · 按课堂进度逐级推进）' : '🎯 复变函数期末高频考纲主线（六大必考题型 · 提分直通车）'}</h2>
              <small>${c.id === 'circuit' ? '紧扣期末必考六大模块（第 3 → 4 → 7 → 13 → 14 → 15 章），建议优先沿主线顺序完成精讲与刷题' : '紧扣期末核心大题与高频填空分布，覆盖解析调和、复积分、收敛半径与洛朗、留数实积分、共形映射及积分变换'}</small>
            </div>
            <button type="button" class="primary" onclick="window.App.openDrillChapter(-2)">📝 集中刷主线必考大题</button>
          </div>
          <div class="grid-2">
            ${spine.map(item => {
              const chObj = c.chapters[item.ch]
              const secs = chObj?.sections?.length || 0
              const done = (chObj?.sections || []).filter((_, sIdx) => cp.secDone[`${item.ch}-${sIdx}`]).length
              return `
                <div class="sec-item">
                  <div class="bar">
                    <div>
                      <span class="tag danger">${esc(item.lecture)}</span>
                      <strong style="margin-left:6px">${esc(item.module)}</strong>
                    </div>
                    <span class="tag ${item.weight === '核心压轴' ? 'danger' : 'warn'}">${esc(item.weight)}</span>
                  </div>
                  <div class="mt" style="font-size:13.5px">${window.MathRender.renderRichText(item.points)}</div>
                  ${item.checkpoints?.length ? `<div class="tools mt">${item.checkpoints.map(p => `<span class="tag neutral">✓ ${esc(p)}</span>`).join('')}</div>` : ''}
                  <div class="track mt"><i style="width:${secs ? Math.round(done * 100 / secs) : 0}%"></i></div>
                  <div class="bar mt">
                    <small>本章小节进度：${done} / ${secs} 节</small>
                    <div class="tools">
                      <button type="button" onclick="window.App.openDrillChapter(${item.ch})">📝 刷本章大题</button>
                      <button type="button" class="primary" onclick="window.App.openChapter(${item.ch})">进入${esc(chObj?.num || `第 ${item.ch} 章`)}精讲 →</button>
                    </div>
                  </div>
                </div>`
            }).join('')}
          </div>
        </section>` : ''}

      <div class="split">
        <section class="card">
          <div class="bar mb">
            <h2>${spine.length ? '🎯 主线章节与全书目录' : '课程章节总览'}</h2>
            <small>${esc(c.editionNote)}</small>
          </div>
          ${spine.length ? `
            <h3 style="margin:6px 0 8px">一、期末核心考点主线（6 章必考）</h3>
            ${spine.map(item => c.chapters[item.ch] ? renderChapterRow(c.chapters[item.ch], item.ch) : '').join('')}
            <details class="mt">
              <summary style="cursor:pointer;font-weight:700;padding:8px 0">二、先修基础与拓展参考章节（其余 ${c.chapters.length - spine.length} 章 · 点击展开）</summary>
              ${c.chapters.map((ch, idx) => spineMap.has(idx) ? '' : renderChapterRow(ch, idx)).join('')}
            </details>
          ` : c.chapters.map((ch, idx) => renderChapterRow(ch, idx)).join('')}
        </section>

        <div>
          <section class="card">
            <h2 class="mb">考前核心方法提示</h2>
            ${(c.examTips || []).map(tip => `<div class="line">${window.MathRender.renderRichText(tip)}</div>`).join('')}
          </section>

          <section class="card">
            <h2>🙏 公开致谢与来源声明</h2>
            <div class="line">
              <strong>1. 特别致谢 Muon（木木 · mumuowo.online 知识图谱站主）</strong>
              <p class="mut" style="margin:4px 0 6px">衷心感谢站主公开分享极具系统性与可读性的《电路》学习读书笔记。本站电路分析各章/各节均提供原文直达外链，欢迎前往原作者站点支持阅读。</p>
              <a class="btn" href="https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%94%B5%E8%B7%AF.html" target="_blank" rel="noopener noreferrer">↗ 访问 Muon 知识图谱 · 电路读书笔记原站</a>
            </div>
            <div class="line">
              <strong>2. 致谢本校电路课程辅助讲义（《电路》读书笔记系列 · 卫延老师整理）</strong>
              <p class="mut" style="margin:4px 0 0">感谢老师授权公开整理与使用 9 章读书笔记，本站已将其中核心直觉、工程落点、「深一度」数学视角、经典例题及第 9 章《备考与避坑》（含无效伴随元件剔除专题与 24 条避坑总表）完整融入电路分析章节精讲与刷题库。</p>
            </div>
            <p class="mut mt" style="font-size:12.5px">本公开版不包含任何受版权保护的第三方出版物原件，全部内置学习资料均为原创结构化整理或获授权使用的学习讲义。</p>
          </section>

          <section class="card">
            <h2>🤝 开放扩展更多学科</h2>
            <p class="mut">本项目为公开协作复习工作台，已预留标准学科插件接口（<code>courses/_template.js</code>）。欢迎同学们一起补充几何光学、大学物理、线性代数、信号与系统等新科目！</p>
            <div class="tools mt">
              <button type="button" onclick="window.App.go('settings')">导入/扩展新学科</button>
              <button type="button" onclick="window.App.go('pdf')">📖 导入个人 PDF 笔记</button>
            </div>
          </section>
        </div>
      </div>
    `
  }

  function viewChapters() {
    const c = getCourse()
    const cp = getCourseProgress()
    const chIdx = Math.min(c.chapters.length - 1, Math.max(0, cp.lastCh || 0))
    const ch = c.chapters[chIdx]
    const chTopics = c.topics.map((t, i) => ({ ...t, _idx: i })).filter(t => t.ch === chIdx)
    const lv = Number(cp.chLevel[chIdx] || 0)
    const sc = Number(cp.scope[chIdx] || 0)
    const diagramHtml = window.StudyDiagrams?.get(c.id, chIdx) || ''
    const deep = window.StudyDeepGuides?.get(c.id, chIdx) || null
    const spineList = window.StudyDeepGuides?.getExamSpine?.(c.id) || []
    const spineInfo = window.StudyDeepGuides?.getSpineByChapter?.(c.id, chIdx) || null

    return `
      <section class="card">
        <div class="bar mb">
          <div class="tools fill">
            <button type="button" ${chIdx <= 0 ? 'disabled' : ''} onclick="window.App.openChapter(${chIdx - 1})">← 上一章</button>
            <select aria-label="选择章节" class="fill" style="max-width:380px" onchange="window.App.openChapter(+this.value)">
              ${c.chapters.map((x, i) => {
                const sp = window.StudyDeepGuides?.getSpineByChapter?.(c.id, i) || null
                return `<option value="${i}" ${i === chIdx ? 'selected' : ''}>${sp ? `🎯[${sp.item.lecture}] ` : ''}${esc(x.num)} ${esc(x.title)}</option>`
              }).join('')}
            </select>
            <button type="button" ${chIdx >= c.chapters.length - 1 ? 'disabled' : ''} onclick="window.App.openChapter(${chIdx + 1})">下一章 →</button>
          </div>
          <div class="tools">
            <label><small>掌握度</small>
              <select onchange="window.App.setChLevel(${chIdx}, +this.value)">
                ${LEVELS.map((l, i) => `<option value="${i}" ${i === lv ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </label>
            <label><small>考纲范围</small>
              <select onchange="window.App.setChScope(${chIdx}, +this.value)">
                ${SCOPES.map((s, i) => `<option value="${i}" ${i === sc ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </label>
          </div>
        </div>

        <h1>${esc(ch.num)}　${esc(ch.title)}</h1>
        ${spineList.length ? (spineInfo ? `
          <div class="deep-box example mb" style="margin-top:10px">
            <div class="bar">
              <div>
                <span class="tag danger">🎯 期末核心主线 · ${spineInfo.index + 1} / ${spineInfo.total}（${esc(spineInfo.item.lecture)}）</span>
                <span class="tag warn" style="margin-left:6px">${esc(spineInfo.item.weight)}</span>
              </div>
              <div class="tools">
                ${spineInfo.prevCh != null ? `<button type="button" onclick="window.App.openChapter(${spineInfo.prevCh})">← 上一主线（${esc(c.chapters[spineInfo.prevCh]?.num || '')}）</button>` : ''}
                ${spineInfo.nextCh != null ? `<button type="button" class="primary" onclick="window.App.openChapter(${spineInfo.nextCh})">下一主线（${esc(c.chapters[spineInfo.nextCh]?.num || '')}）→</button>` : (c.id === 'circuit' ? `<button type="button" class="primary" onclick="window.App.go('sprint')">🔥 进入考前冲刺总表 →</button>` : `<button type="button" class="primary" onclick="window.App.openDrillChapter(-2)">📝 刷主线必考大题 →</button>`)}
              </div>
            </div>
            <div class="mt" style="font-size:13.5px">${window.MathRender.renderRichText(spineInfo.item.points)}</div>
            ${spineInfo.item.checkpoints?.length ? `<div class="tools mt">${spineInfo.item.checkpoints.map(p => `<span class="tag neutral">✓ ${esc(p)}</span>`).join('')}</div>` : ''}
          </div>` : `
          <div class="bar mb" style="margin-top:8px;padding:8px 12px;border-radius:10px;background:var(--bg)">
            <small class="mut">📚 本章为先修基础 / 拓展参考章节（可用于巩固概念与小题提分）</small>
            <button type="button" onclick="window.App.openChapter(${spineList[0].ch})">🎯 返回期末主线起点（${esc(c.chapters[spineList[0].ch]?.num || '')}）</button>
          </div>`) : ''}
        ${ch.summary ? `<p>${window.MathRender.renderRichText(ch.summary)}</p>` : ''}
        <div class="src-bar">
          ${ch.sourceNote ? `<span class="tag neutral">📌 ${esc(ch.sourceNote)}</span>` : ''}
          ${ch.notesUrl ? `<a class="btn" href="${esc(ch.notesUrl)}" target="_blank" rel="noopener noreferrer">📖 打开本章读书笔记 (mumuowo) ↗</a>` : ''}
          <button type="button" class="primary" onclick="window.App.openDrillChapter(${chIdx})">📝 刷本章全解大题</button>
          <button type="button" onclick="window.App.openTopicDrill('${esc(ch.title)}')">🔍 AI 找知识点相关题</button>
          ${chTopics.length ? `<button type="button" onclick="window.App.startChapterPractice(${chIdx})">✍️ 本章参数化练习（${chTopics.length} 组）</button>` : ''}
          <button type="button" class="violet" onclick="window.AiStudio.setChapter(${chIdx});window.App.go('ai')">📷 拍本章题/板书</button>
        </div>
      </section>

      ${(diagramHtml || deep) ? `
        <section class="card">
          <div class="bar mb">
            <div>
              <h2>🎓 本章深度精讲、核心图解与完整例题</h2>
              <small>精准矢量图解（点击放大）· 原理直觉 · 解题 SOP · 完整推导</small>
            </div>
            <span class="tag good">精讲图文</span>
          </div>
          ${diagramHtml}
          ${deep ? `
            <div class="deep-box">
              <h3>💡 核心原理与知识脉络</h3>
              ${window.MathRender.renderRichText(deep.principle)}
            </div>
            <div class="deep-grid">
              <div class="deep-box">
                <h3>🧭 标准解题步骤（SOP）</h3>
                <ol class="sop-list">
                  ${(deep.sop || []).map(step => `<li>${window.MathRender.renderRichText(step)}</li>`).join('')}
                </ol>
              </div>
              <div class="deep-box example">
                <h3>✏️ 经典例题与完整推导</h3>
                ${window.MathRender.renderRichText(deep.example)}
              </div>
            </div>
            ${(deep.engineering || deep.deepDive) ? `
              <div class="deep-grid mt">
                ${deep.engineering ? `
                  <div class="deep-box">
                    <h3>🛠️ 工程落点与物理直觉</h3>
                    ${window.MathRender.renderRichText(deep.engineering)}
                  </div>` : ''}
                ${deep.deepDive ? `
                  <div class="deep-box">
                    <h3>🔭 深一度 · 数学结构与对称视角</h3>
                    ${window.MathRender.renderRichText(deep.deepDive)}
                  </div>` : ''}
              </div>` : ''}
            ${(deep.pitfalls && deep.pitfalls.length) ? `
              <div class="deep-box pitfall mt">
                <h3>⚠️ 高频易错与期末避坑清单</h3>
                <ul class="sop-list">
                  ${deep.pitfalls.map(p => `<li>${window.MathRender.renderRichText(p)}</li>`).join('')}
                </ul>
              </div>` : ''}
          ` : ''}
        </section>` : ''}

      <section class="card">
        <div class="bar mb">
          <h2>小节导读与核心公式（共 ${ch.sections?.length || 0} 节）</h2>
          <small>勾选复选框标记已学小节</small>
        </div>
        ${(ch.sections || []).map((sec, sIdx) => {
          const checked = Boolean(cp.secDone[`${chIdx}-${sIdx}`])
          return `
            <div class="sec-item ${checked ? 'done' : ''}">
              <div class="bar">
                <label class="row" style="cursor:pointer;font-weight:700">
                  <input type="checkbox" ${checked ? 'checked' : ''} onchange="window.App.toggleSection(${chIdx}, ${sIdx}, this.checked)">
                  <span>§${esc(sec.code)}　${esc(sec.title)}</span>
                </label>
                <div class="tools">
                  ${sec.notesUrl ? `<a class="btn" href="${esc(sec.notesUrl)}" target="_blank" rel="noopener noreferrer">Muon 笔记 ↗</a>` : ''}
                </div>
              </div>
              ${sec.guide ? `<div class="mt">${window.MathRender.renderRichText(sec.guide)}</div>` : ''}
              ${sec.formula ? window.MathRender.mathBlock(sec.formula) : ''}
            </div>`
        }).join('')}
      </section>

      ${chTopics.length ? `
        <section class="card">
          <div class="bar mb">
            <h2>本章核心考点与参数化题型</h2>
            <small>勾选掌握标记、收藏重点或标记薄弱点</small>
          </div>
          <div class="grid-2">
            ${chTopics.map(t => {
              const done = Boolean(cp.topicDone[t._idx])
              const fav = Boolean(cp.fav[t._idx])
              const weak = Boolean(cp.weak[t._idx])
              return `
                <div class="sec-item ${done ? 'done' : ''}">
                  <div class="bar">
                    <label class="row" style="cursor:pointer;font-weight:700">
                      <input type="checkbox" ${done ? 'checked' : ''} onchange="window.App.toggleTopic('topicDone', ${t._idx})">
                      <span>${esc(t.name)}</span>
                    </label>
                    <div class="tools">
                      <button type="button" class="ghost" onclick="window.App.toggleTopic('fav', ${t._idx})">${fav ? '★ 已收藏' : '☆ 收藏'}</button>
                      <button type="button" class="ghost" onclick="window.App.toggleTopic('weak', ${t._idx})">${weak ? '🚩 薄弱' : '标薄弱'}</button>
                    </div>
                  </div>
                  ${t.formula ? window.MathRender.mathBlock(t.formula) : ''}
                  <div class="mt">${window.MathRender.renderRichText(t.explain)}</div>
                  ${t.pitfall ? `<p class="mut">⚠️ 易错：${window.MathRender.renderRichText(t.pitfall)}</p>` : ''}
                  <button type="button" class="mt" onclick="window.App.startSingleTopicPractice(${t._idx})">练一组同类题</button>
                </div>`
            }).join('')}
          </div>
        </section>` : ''}

      <section class="card">
        <div class="bar mb">
          <h2>本章学习笔记（支持 $...$ / $$...$$ 公式）</h2>
          <button type="button" class="violet" onclick="window.AiStudio.setChapter(${chIdx});window.AiStudio.setMode('notes');window.App.go('ai')">📷 拍照整理板书/笔记追加到本章</button>
        </div>
        <textarea rows="6" placeholder="写下本章推导步骤、适用条件、老师强调重点（支持 LaTeX 公式）…" oninput="window.App.saveNote(${chIdx}, this.value)">${esc(cp.notes[chIdx] || '')}</textarea>
        <div id="chNotePreview" class="mt">${renderNoteWithImagesPlaceholder(cp.notes[chIdx] || '')}</div>
      </section>
    `
  }

  function renderNoteWithImagesPlaceholder(md) {
    if (!md) return '<small class="mut">笔记实时预览将显示在此处。</small>'
    const html = window.MathRender.renderRichText(md)
    return html.replace(/\[photo:(img-[a-z0-9-]+)\]/gi, (_, id) => `<div class="mt"><img class="thumb-img" data-img-id="${esc(id)}" alt="笔记附图" onclick="window.App.zoomImage('${esc(id)}')"></div>`)
  }

  async function hydrateIndexedDbImages() {
    const imgs = document.querySelectorAll('img[data-img-id]')
    for (const img of imgs) {
      const id = img.dataset.imgId
      if (!id || img.src) continue
      const dataUrl = await window.StudyStore.getImage(id).catch(() => null)
      if (dataUrl) img.src = dataUrl
      else img.alt = '（本机未找到该图片）'
    }
  }

  async function zoomImage(imgId) {
    const dataUrl = await window.StudyStore.getImage(imgId).catch(() => null)
    if (!dataUrl) return toast('未在本机找到图片')
    openModal('原图查看', `<img src="${dataUrl}" alt="原图" style="width:100%;border-radius:12px">`)
  }

  function viewSprint() {
    const sg = window.StudyDeepGuides?.getCircuitSprintGuide?.()
    if (!sg) return '<section class="card"><p class="mut">当前课程暂无考前避坑专题。</p></section>'
    return `
      <section class="hero">
        <h1>🔥 电路分析 · 考前避坑与冲刺专题</h1>
        <p>${esc(sg.sourceCredit)}</p>
        <div style="margin-top:8px;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.15)">
          ${window.MathRender.renderRichText(sg.masterOneLine)}
        </div>
        <div class="tools mt">
          <button type="button" class="hero-main" onclick="window.App.openDrillChapter(-2)">📝 去刷 127 道 L1–L17 期末主线大题（全书 285 题）</button>
          <button type="button" onclick="window.print()">🖨️ 打印考前 3 分钟避坑总表</button>
        </div>
      </section>

      ${sg.examBlueprint?.length ? `
        <section class="card">
          <div class="bar mb">
            <div>
              <h2>🎯 期末核心考纲主线（L1–L17 六大模块全对齐）</h2>
              <small>按课堂核心教学进度直击必考大题与压轴推导，点击即可跳转精讲或刷题</small>
            </div>
            <span class="tag danger">期末主线</span>
          </div>
          <div class="grid-2">
            ${sg.examBlueprint.map(item => `
              <div class="sec-item">
                <div class="bar">
                  <div>
                    <span class="tag danger">${esc(item.lecture)}</span>
                    <strong style="margin-left:6px">${esc(item.module)}</strong>
                  </div>
                  <span class="tag ${item.weight === '核心压轴' ? 'danger' : 'warn'}">${esc(item.weight)}</span>
                </div>
                <div class="mt">${window.MathRender.renderRichText(item.points)}</div>
                <div class="tools mt">
                  <button type="button" class="primary" onclick="window.App.openChapter(${item.ch})">进入第 ${item.ch} 章深度精讲 →</button>
                  <button type="button" onclick="window.App.openDrillChapter(${item.ch})">📝 刷本章大题</button>
                </div>
              </div>`).join('')}
          </div>
        </section>` : ''}

      <section class="card">
        <h2 class="mb">🧭 L1–L17 主线解题思维总纲</h2>
        <div class="grid-2">
          ${sg.fiveLines.map(item => `
            <div class="sec-item">
              <strong>${esc(item.name)}</strong>
              <div class="mt">${window.MathRender.renderRichText(item.desc)}</div>
            </div>`).join('')}
        </div>
      </section>

      <section class="card">
        <div class="bar mb">
          <h2>${esc(sg.deadElements.title)}</h2>
          <span class="tag danger">最高频失分点</span>
        </div>
        <div class="deep-box pitfall mb">${window.MathRender.renderRichText(sg.deadElements.mantra)}</div>
        <div class="deep-grid">
          <div class="deep-box">
            <h3>🔍 考场三分钟扫图四步法</h3>
            <ol class="sop-list">
              ${sg.deadElements.scanSteps.map(s => `<li>${window.MathRender.renderRichText(s)}</li>`).join('')}
            </ol>
          </div>
          <div class="deep-box pitfall">
            <h3>🚫 六种绝对不能划掉的反向清单</h3>
            <ul class="sop-list">
              ${sg.deadElements.neverDelete.map(s => `<li>${window.MathRender.renderRichText(s)}</li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="deep-box example mt">
          <h3>✏️ 经典实战（50 W vs 30 W 警钟）</h3>
          ${window.MathRender.renderRichText(sg.deadElements.caseStudy)}
        </div>
      </section>

      <section class="card">
        <h2 class="mb">🧩 四大核心难点拆解</h2>
        <div class="grid-2">
          ${sg.hardTopics.map(t => `
            <div class="deep-box">
              <h3>${esc(t.title)}</h3>
              ${window.MathRender.renderRichText(t.body)}
            </div>`).join('')}
        </div>
      </section>

      <section class="card">
        <div class="bar mb">
          <h2>✅ 考前 3 分钟 · 24 条避坑速查总表</h2>
          <span class="tag good">考前必过一遍</span>
        </div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:13.5px">
            <thead>
              <tr style="border-bottom:2px solid var(--bd);text-align:left">
                <th style="padding:8px 6px;width:44px">#</th>
                <th style="padding:8px 8px;width:150px">核心主题</th>
                <th style="padding:8px 8px">⚠️ 致命暗坑</th>
                <th style="padding:8px 8px">✅ 正确做法与口诀</th>
              </tr>
            </thead>
            <tbody>
              ${sg.pitfalls22.map(([num, topic, trap, fix]) => `
                <tr style="border-bottom:1px solid var(--bd)">
                  <td style="padding:8px 6px;font-weight:700;color:var(--accent)">${esc(num)}</td>
                  <td style="padding:8px 8px;font-weight:600">${window.MathRender.renderRichText(topic)}</td>
                  <td style="padding:8px 8px;color:var(--mut)">${window.MathRender.renderRichText(trap)}</td>
                  <td style="padding:8px 8px">${window.MathRender.renderRichText(fix)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `
  }

  function viewFormulas() {
    const c = getCourse()
    const items = []
    c.chapters.forEach((ch, chIdx) => {
      ;(ch.sections || []).forEach(sec => {
        if (sec.formula) items.push({ chIdx, chLabel: `${ch.num} ${ch.title}`, title: `§${sec.code} ${sec.title}`, formula: sec.formula, note: sec.guide })
      })
    })
    c.topics.forEach(t => {
      if (t.formula) {
        const ch = c.chapters[t.ch]
        items.push({ chIdx: t.ch, chLabel: `${ch?.num || ''} ${ch?.title || ''}`, title: t.name, formula: t.formula, note: t.explain })
      }
    })

    const q = formulaFilter.trim().toLowerCase()
    const filtered = items.filter(it => (formulaCh < 0 || it.chIdx === formulaCh) && (!q || (it.title + it.note + it.formula + it.chLabel).toLowerCase().includes(q)))

    return `
      <section class="card">
        <div class="bar mb">
          <div>
            <h2>公式手册（点击任意公式放大并复制 LaTeX）</h2>
            <small>共收录 ${items.length} 条公式，当前匹配 ${filtered.length} 条</small>
          </div>
          <button type="button" onclick="window.print()">🖨️ 打印公式表</button>
        </div>
        <div class="tools">
          <input class="fill" placeholder="搜索公式名称、关键词或符号（如：留数、戴维宁、Laplace）…" value="${esc(formulaFilter)}" oninput="window.App.setFormulaFilter(this.value)">
          <select onchange="window.App.setFormulaCh(+this.value)">
            <option value="-1">全部章节</option>
            ${c.chapters.map((ch, i) => `<option value="${i}" ${i === formulaCh ? 'selected' : ''}>${esc(ch.num)} ${esc(ch.title)}</option>`).join('')}
          </select>
        </div>
      </section>
      <div class="grid-2">
        ${filtered.map(it => `
          <section class="card">
            <div class="bar">
              <h3>${esc(it.title)}</h3>
              <span class="tag neutral">${esc(it.chLabel)}</span>
            </div>
            ${window.MathRender.mathBlock(it.formula)}
            ${it.note ? `<div class="mut">${window.MathRender.renderRichText(it.note)}</div>` : ''}
          </section>
        `).join('') || '<section class="card"><p class="mut">没有匹配的公式条目。</p></section>'}
      </div>
    `
  }

  function viewPractice() {
    const c = getCourse()
    const cp = getCourseProgress()

    if (!practice) {
      return `
        <div class="grid-2">
          <section class="card">
            <h2>✍️ 参数化专题练习</h2>
            <p class="mut">从题库随机生成不同参数的计算题；支持小数、分数（如 <code>-3/4</code>）及带单位前缀（如 <code>200 mA</code>）自动判分，答错自动加入错题本。</p>
            <div class="tools mt">
              <select id="pracCh">
                <option value="-1">全部未排除章节</option>
                ${c.chapters.map((ch, i) => Number(cp.scope[i]) !== 5 && c.topics.some(t => t.ch === i) ? `<option value="${i}">${esc(ch.num)} ${esc(ch.title)}</option>` : '').join('')}
              </select>
              <label>题数 <input id="pracNum" class="thin" type="number" min="1" max="30" value="5"></label>
              <button type="button" class="primary" onclick="window.App.launchPractice(false)">开始练习</button>
            </div>
          </section>

          <section class="card">
            <h2>⏱️ 限时模拟考试</h2>
            <p class="mut">倒计时自动交卷评分，支持标疑与考后逐题复盘。</p>
            <div class="tools mt">
              <label>题数 <input id="examNum" class="thin" type="number" min="3" max="30" value="10"></label>
              <label>时长(分) <input id="examMin" class="thin" type="number" min="5" max="180" value="45"></label>
              <button type="button" class="primary" onclick="window.App.launchPractice(true)">开始模拟考试</button>
            </div>
          </section>
        </div>

        ${cp.examLog.length ? `
          <section class="card">
            <h2 class="mb">历史模拟考成绩</h2>
            ${cp.examLog.slice(0, 8).map(r => `
              <div class="line bar">
                <strong>${esc(r.date)} · ${r.score} / ${r.total} 分</strong>
                <span class="tag neutral">用时 ${r.time} 分钟</span>
              </div>
            `).join('')}
          </section>` : ''}
      `
    }

    if (practice.isExam && !practice.submitted) {
      return `
        <section class="card">
          <div class="bar mb">
            <h2>⏱️ 模拟考试进行中 · 剩余 <span id="examClock">--:--</span></h2>
            <div class="tools">
              <button type="button" class="primary" onclick="window.App.submitExam()">交卷评分</button>
              <button type="button" class="danger" onclick="window.App.exitPractice()">放弃本次</button>
            </div>
          </div>
          ${practice.qs.map((q, idx) => `
            <div class="line">
              <p><strong>${idx + 1}. [${esc(q.name)}]</strong></p>
              ${window.MathRender.renderRichText(q.title)}
              <div class="tools mt">
                <input placeholder="输入数值或分数…" value="${esc(q.userAns)}" oninput="window.App.setExamAns(${idx}, this.value)">
                ${q.u ? `<strong>${esc(q.u)}</strong>` : ''}
              </div>
            </div>
          `).join('')}
        </section>`
    }

    if (practice.isExam && practice.submitted) {
      const right = practice.qs.filter(q => q.ok).length
      const score = Math.round(right * 100 / practice.qs.length)
      return `
        <section class="card">
          <div class="bar mb">
            <h2>模拟考成绩：${score} / 100 分（答对 ${right} / ${practice.qs.length} 题）</h2>
            <div class="tools">
              <button type="button" class="primary" onclick="window.App.exitPractice()">返回练习中心</button>
              <button type="button" onclick="window.App.go('mistakes')">查看错题本</button>
            </div>
          </div>
          ${practice.qs.map((q, idx) => `
            <div class="line">
              <div class="bar">
                <strong>${idx + 1}. ${esc(q.name)}</strong>
                <span class="tag ${q.ok ? 'good' : 'danger'}">${q.ok ? '正确' : '需复习（已收错题本）'}</span>
              </div>
              ${window.MathRender.renderRichText(q.title)}
              <p class="mut">你的答案：${esc(q.userAns || '未填')} ｜ 参考答案：<strong>${round(q.a)} ${esc(q.u)}</strong></p>
              ${window.MathRender.mathBlock(q.f)}
              <p class="mut">${window.MathRender.renderRichText(q.hint)}</p>
            </div>
          `).join('')}
        </section>`
    }

    // Step-by-step practice
    const q = practice.qs[practice.k]
    if (!q) {
      const right = practice.qs.filter(x => x.ok).length
      return `
        <section class="card">
          <h2>本轮练习完成 · 正确率 ${Math.round(right * 100 / practice.qs.length)}%（${right} / ${practice.qs.length}）</h2>
          <div class="tools mt">
            <button type="button" class="primary" onclick="window.App.exitPractice()">重新组卷</button>
            <button type="button" onclick="window.App.go('mistakes')">去错题本复盘</button>
          </div>
        </section>`
    }

    return `
      <section class="card">
        <div class="bar mb">
          <h3>专题练习 · 第 ${practice.k + 1} / ${practice.qs.length} 题（${esc(q.name)}）</h3>
          <button type="button" class="ghost" onclick="window.App.exitPractice()">结束本轮</button>
        </div>
        <div class="track"><i style="width:${Math.round(practice.k * 100 / practice.qs.length)}%"></i></div>
        <div class="mt" style="font-size:16px">${window.MathRender.renderRichText(q.title)}</div>

        ${q.ok === null ? `
          <div class="tools mt">
            <input id="pracInput" placeholder="输入数值或分数（如 -3/4）…" autofocus onkeydown="if(event.key==='Enter')window.App.submitCurrentQ()">
            ${q.u ? `<strong>${esc(q.u)}</strong>` : ''}
            <button type="button" class="primary" onclick="window.App.submitCurrentQ()">提交核对</button>
            <button type="button" onclick="window.App.showHint()">💡 解题提示</button>
          </div>
          ${q.help ? `<div class="sec-item mt"><strong>提示：</strong>${window.MathRender.renderRichText(q.hint)}${window.MathRender.mathBlock(q.f)}</div>` : ''}
        ` : `
          <div class="sec-item mt ${q.ok ? 'done' : ''}">
            <p><span class="tag ${q.ok ? 'good' : 'danger'}">${q.ok ? '回答正确 ✓' : '再检查一下（已自动加入错题本）'}</span>　你的答案：<strong>${esc(q.userAns)}</strong>　参考答案：<strong>${round(q.a)} ${esc(q.u)}</strong></p>
            ${window.MathRender.mathBlock(q.f)}
            ${window.MathRender.mathBlock(`${q.expr} \\approx ${round(q.a)}`)}
            <p>${window.MathRender.renderRichText(q.hint)}</p>
            ${q.pitfall ? `<p class="mut">⚠️ 易错：${window.MathRender.renderRichText(q.pitfall)}</p>` : ''}
          </div>
          <div class="tools mt">
            <button type="button" class="primary" onclick="window.App.nextQ()">${practice.k + 1 < practice.qs.length ? '下一题 →' : '查看本轮总结'}</button>
            <button type="button" onclick="window.App.openChapter(${q.ch})">回到对应章节</button>
          </div>
        `}
      </section>`
  }

  function viewMistakes() {
    const c = getCourse()
    const cp = getCourseProgress()
    const list = cp.mistakes.filter(m =>
      (mistakeCh < 0 || m.ch === mistakeCh) &&
      (mistakeFilter === 'all' || (mistakeFilter === 'open' ? !m.done : m.done))
    )

    return `
      <section class="card">
        <div class="bar mb">
          <div>
            <h2>📌 错题本（共 ${cp.mistakes.length} 题，待巩固 ${cp.mistakes.filter(m => !m.done).length} 题）</h2>
            <small>支持自动收录练习错题与 AI 拍照识题原图归档</small>
          </div>
          <div class="tools">
            <button type="button" class="violet" onclick="window.AiStudio.setMode('solve');window.App.go('ai')">📷 拍照新增错题</button>
            <button type="button" onclick="window.App.openManualMistakeModal()">＋ 手动录入</button>
          </div>
        </div>
        <div class="tools">
          <button type="button" class="${mistakeFilter === 'open' ? 'primary' : ''}" onclick="window.App.setMistakeFilter('open')">待巩固</button>
          <button type="button" class="${mistakeFilter === 'done' ? 'primary' : ''}" onclick="window.App.setMistakeFilter('done')">已解决</button>
          <button type="button" class="${mistakeFilter === 'all' ? 'primary' : ''}" onclick="window.App.setMistakeFilter('all')">全部</button>
          <select onchange="window.App.setMistakeCh(+this.value)">
            <option value="-1">全部章节</option>
            ${c.chapters.map((ch, i) => `<option value="${i}" ${i === mistakeCh ? 'selected' : ''}>${esc(ch.num)} ${esc(ch.title)}</option>`).join('')}
          </select>
        </div>
      </section>

      ${list.map(m => {
        const ch = c.chapters[m.ch]
        return `
          <section class="card">
            <div class="bar mb">
              <div class="tools">
                <span class="tag ${m.done ? 'good' : 'warn'}">${m.done ? '已解决' : '待巩固'}</span>
                <span class="tag neutral">${esc(ch ? `${ch.num} ${ch.title}` : '通用')}</span>
                ${m.source ? `<span class="tag violet">${esc(m.source)}</span>` : ''}
                <small>${esc(m.date || '')}</small>
              </div>
              <div class="tools">
                <button type="button" onclick="window.App.toggleMistakeDone('${esc(m.id)}')">${m.done ? '重新巩固' : '标记已掌握 ✓'}</button>
                <button type="button" class="danger" onclick="window.App.deleteMistake('${esc(m.id)}')">删除</button>
              </div>
            </div>
            ${m.imgId ? `<div class="mb"><img class="thumb-img" data-img-id="${esc(m.imgId)}" alt="原题照片" onclick="window.App.zoomImage('${esc(m.imgId)}')"></div>` : ''}
            <div>${window.MathRender.renderRichText(m.q)}</div>
            ${(m.userAns || m.ans) ? `<p class="mut mt">原答案：${esc(m.userAns || '无')} ｜ 参考答案：<strong>${esc(m.ans || '见解析')}</strong></p>` : ''}
            <details class="mt">
              <summary>展开解析与复盘</summary>
              <div class="mt">${window.MathRender.renderRichText(m.explain || '暂无解析')}</div>
            </details>
            <div class="tools mt">
              <select onchange="window.App.updateMistakeField('${esc(m.id)}','reason',this.value)">
                ${REASONS.map(r => `<option ${m.reason === r ? 'selected' : ''}>${r}</option>`).join('')}
              </select>
              <input class="fill" placeholder="写下错因提醒或重做心得…" value="${esc(m.note || '')}" oninput="window.App.updateMistakeField('${esc(m.id)}','note',this.value)">
            </div>
          </section>`
      }).join('') || '<section class="card"><p class="mut">当前筛选下没有错题，可以通过练习中心或「📷 AI 拍照识题」一键收录题目。</p></section>'}
    `
  }

  function viewNotes() {
    const c = getCourse()
    const cp = getCourseProgress()
    const chIdx = Math.min(c.chapters.length - 1, Math.max(0, cp.lastCh || 0))

    // Priority review plan
    const plan = c.chapters.map((ch, idx) => {
      const mCount = cp.mistakes.filter(m => m.ch === idx && !m.done).length
      const lv = Number(cp.chLevel[idx] || 0)
      const sc = Number(cp.scope[idx] || 0)
      const score = (sc === 5 ? -999 : 0) + (sc === 1 ? 30 : sc === 2 ? 20 : 0) + mCount * 25 + (lv === 1 ? 40 : lv === 0 ? 15 : lv === 2 ? 10 : 0)
      const action = mCount ? `先重做 ${mCount} 道错题` : lv === 1 ? '薄弱章专项突破' : lv === 0 ? '通读导读与核心公式' : lv === 2 ? '随机练习检验掌握' : '快速过一遍公式卡'
      return { idx, ch, score, action, sc }
    }).filter(x => x.sc !== 5).sort((a, b) => b.score - a.score)

    return `
      <div class="split">
        <section class="card">
          <div class="bar mb">
            <h2>🗒️ 章节学习笔记</h2>
            <select onchange="window.App.openNotesCh(+this.value)">
              ${c.chapters.map((ch, i) => `<option value="${i}" ${i === chIdx ? 'selected' : ''}>${esc(ch.num)} ${esc(ch.title)}</option>`).join('')}
            </select>
          </div>
          <p class="mut">支持 Markdown 与 LaTeX（行内 <code>$...$</code>，独立 <code>$$...$$</code>），自动保存到本机。</p>
          <textarea rows="10" oninput="window.App.saveNote(${chIdx}, this.value)">${esc(cp.notes[chIdx] || '')}</textarea>
          <h3 class="mt">实时渲染预览</h3>
          <div id="chNotePreview" class="ai-output mt">${renderNoteWithImagesPlaceholder(cp.notes[chIdx] || '')}</div>
        </section>

        <section class="card">
          <h2 class="mb">📅 智能复习优先级队列</h2>
          <p class="mut">根据各章待巩固错题数、自评掌握度与考纲范围动态排序。</p>
          ${plan.slice(0, 10).map((item, rank) => `
            <div class="line bar">
              <div>
                <strong>${rank + 1}. ${esc(item.ch.num)} ${esc(item.ch.title)}</strong>
                <div><small>${esc(item.action)}</small></div>
              </div>
              <button type="button" onclick="window.App.openChapter(${item.idx})">去复习</button>
            </div>
          `).join('')}
        </section>
      </div>
    `
  }

  function viewSettings() {
    const aiCfg = window.StudyStore.loadAiConfig()
    const customList = window.StudyStore.loadCustomCourses()
    return `
      <div class="grid-2">
        <section class="card">
          <h2>🤖 大模型与拍照识题设置</h2>
          <p class="mut">默认接入 OpenAI ChatGPT，支持一键切换阿里云通义千问 Qwen（中国大陆直连稳定）、Google Gemini、DeepSeek、智谱 GLM、硅基流动或自定义兼容接口。</p>
          <p class="mt">当前服务商：<strong>${esc(window.AiStudio.PRESETS[aiCfg.provider]?.name || aiCfg.provider)}</strong>（模型：<code>${esc(aiCfg.model)}</code>）</p>
          <div class="tools mt">
            <button type="button" class="violet" onclick="window.AiStudio.openConfigModal()">⚙️ 配置模型 / API Key</button>
            <button type="button" onclick="window.App.go('ai')">打开拍照识题工作台</button>
          </div>
        </section>

        <section class="card">
          <h2>📲 多端安装（Windows / macOS / Android / iOS）</h2>
          <p class="mut">本应用为标准 PWA，所有公式字体（KaTeX）与 PDF 引擎均已本地托管，在中国大陆网络环境下秒开且离线可用：</p>
          <ul style="margin:6px 0 12px;padding-left:20px;font-size:13.5px;color:var(--mut)">
            <li><strong>Windows / macOS（Chrome / Edge）</strong>：点地址栏右侧「安装」图标，或点击下方安装按钮生成桌面独立应用。</li>
            <li><strong>iPhone / iPad（Safari）</strong>：点底部分享按钮 → 选择「添加到主屏幕」。</li>
            <li><strong>Android（Chrome / Edge）</strong>：点右上角菜单 →「安装应用 / 添加到主屏幕」。</li>
          </ul>
          <div class="tools">
            ${isWebHost() ? `<a class="btn primary" href="https://github.com/ChenMingrui7978/study-hub/releases/latest" target="_blank" rel="noopener noreferrer">📲 前往 GitHub 下载 Windows / Android 安装包</a>` : '<span class="tag good">已安装客户端，离线可用</span>'}
            <button type="button" onclick="window.App.toggleDark()">${state.dark ? '☀️ 切回浅色模式' : '🌙 切换深色模式'}</button>
          </div>
        </section>

        <section class="card">
          <h2>🎓 扩展新学科接口（开放给朋友共同维护）</h2>
          <p class="mut">朋友们既可以通过 GitHub PR 新增 <code>courses/&lt;学科id&gt;.js</code>，也可以直接在此导入 JSON 学科包立即启用！</p>
          <div class="tools mt">
            <button type="button" class="primary" onclick="document.getElementById('courseJsonInput').click()">＋ 导入自定义学科 JSON 包</button>
            <input id="courseJsonInput" type="file" accept=".json,application/json" style="display:none" onchange="window.App.importCustomCourse(this.files[0]);this.value=''">
            <button type="button" onclick="window.App.downloadCourseTemplate()">⬇️ 下载学科 JSON 模板</button>
          </div>
          ${customList.length ? `
            <div class="mt">
              <small><strong>已加载的本机自定义学科：</strong></small>
              ${customList.map(cc => `
                <div class="line bar">
                  <span>${cc.icon || '📘'} <strong>${esc(cc.name)}</strong>（${cc.chapters?.length || 0} 章）</span>
                  <button type="button" class="danger" onclick="window.App.deleteCustomCourse('${esc(cc.id)}')">移除</button>
                </div>
              `).join('')}
            </div>` : ''}
        </section>

        <section class="card">
          <h2>☁️ 跨设备自动云同步（双模式可选）</h2>
          <p class="mut">支持两种免费/自有云同步方案：<strong>① GitHub 私有 Gist</strong>（每人独立私有 Gist，零后端免费同步）与 <strong>② 自定义云接口</strong>（兼容 Cloudflare D1 Worker / 阿里云）。均带断网暂存与多设备版本冲突检测。</p>
          <p class="mt">当前状态：<strong>${esc(window.CloudSync?.getStatus()?.statusText || '仅本机保存')}</strong></p>
          <div class="tools mt">
            <button type="button" class="primary" onclick="window.CloudSync.openSyncModal()">☁️ 配置云同步</button>
            <button type="button" onclick="window.CloudSync.syncNow()">🔄 立即同步</button>
          </div>
        </section>

        <section class="card">
          <h2>💾 学习记录备份与跨设备迁移</h2>
          <p class="mut">导出全部学科的学习进度、笔记、错题与考纲设置（<strong>不会</strong>包含你的 AI API Key，可安全备份）。</p>
          <div class="tools mt">
            <button type="button" class="primary" onclick="window.StudyStore.exportBackup(window.App.getState())">⬇️ 导出完整 JSON 备份</button>
            <button type="button" onclick="document.getElementById('backupImportInput').click()">⬆️ 导入 JSON 恢复</button>
            <input id="backupImportInput" type="file" accept=".json,application/json" style="display:none" onchange="window.App.importBackupFile(this.files[0]);this.value=''">
          </div>
        </section>

        <section class="card">
          <h2>🙏 公开致谢与合规声明</h2>
          <p class="mut">• 公开致谢 <strong>Muon（木木 · <a href="https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%94%B5%E8%B7%AF.html" target="_blank" rel="noopener noreferrer">mumuowo.online 知识图谱</a>）</strong> 无私开放电路分析读书笔记。</p>
          <p class="mut mt">• 致谢 <strong>本校电路课程辅助讲义（《电路》读书笔记系列 · 卫延老师整理）</strong> 授权使用，极大丰富了工程直觉、数学深一度视角与考前避坑专题。</p>
          <p class="mut mt">• 本公开版严格遵循开源合规底线，不内置任何受版权保护的第三方出版物原件；离线安装包内置内容采用双层 AES-256-GCM 加密保护。</p>
        </section>
      </div>
    `
  }

  function render() {
    applyThemeAndCourse()
    renderNav()
    const c = getCourse()
    const root = $('#app')
    if (view !== 'lab') window.CircuitLab.stop()
    if (view !== 'practice' && examTimer) { clearInterval(examTimer); examTimer = null }

    const views = {
      overview: viewOverview,
      chapters: viewChapters,
      sprint: viewSprint,
      formulas: viewFormulas,
      lab: () => window.CircuitLab.renderHtml(),
      drill: () => window.DrillGrader.renderHtml(c, getCourseProgress()),
      practice: viewPractice,
      mistakes: viewMistakes,
      notes: viewNotes,
      ai: () => window.AiStudio.renderHtml(c),
      upload: () => window.StudyMaterialSync.renderHtml(c),
      pdf: () => window.PdfReader.renderHtml(),
      settings: viewSettings
    }
    root.innerHTML = (views[view] || viewOverview)()

    if (view === 'lab') window.CircuitLab.mount()
    if (view === 'drill') window.DrillGrader.mount()
    if (view === 'ai') window.AiStudio.mount()
    if (view === 'pdf') window.PdfReader.mount()
    hydrateIndexedDbImages()
  }

  function startExamClock() {
    if (examTimer) clearInterval(examTimer)
    const tick = () => {
      if (!practice?.isExam || practice.submitted) { clearInterval(examTimer); examTimer = null; return }
      const left = Math.max(0, Math.ceil((practice.endAt - Date.now()) / 1000))
      const el = $('#examClock')
      if (el) el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
      if (left <= 0) submitExam()
    }
    tick()
    examTimer = setInterval(tick, 1000)
  }

  function gradeQuestion(q, rawInput) {
    const val = parseNumericInput(rawInput, q.u)
    const ok = Number.isFinite(val) && Math.abs(val - q.a) <= Math.max(1e-5, Math.abs(q.a) * 0.002)
    q.userAns = rawInput
    q.ok = ok
    const cp = getCourseProgress()
    cp.log.push({ i: q.i, ch: q.ch, ok, day: todayStr() })
    if (!ok) {
      cp.mistakes.unshift({
        id: 'm-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        ch: q.ch,
        q: q.title,
        userAns: rawInput || '未答',
        ans: `${round(q.a)} ${q.u}`.trim(),
        explain: `${q.hint}\n\n$$${q.f}$$\n\n$$${q.expr} \\approx ${round(q.a)}$$${q.pitfall ? '\n\n**易错提醒**：' + q.pitfall : ''}`,
        reason: '未归类',
        note: '',
        imgId: '',
        done: false,
        date: todayStr(),
        source: '自动判分错题'
      })
    }
    save()
  }

  function submitExam() {
    if (!practice?.isExam || practice.submitted) return
    clearInterval(examTimer); examTimer = null
    practice.qs.forEach(q => gradeQuestion(q, q.userAns))
    practice.submitted = true
    const right = practice.qs.filter(q => q.ok).length
    const cp = getCourseProgress()
    cp.examLog.unshift({
      date: todayStr(),
      score: Math.round(right * 100 / practice.qs.length),
      total: 100,
      time: Math.max(1, Math.ceil((Date.now() - practice.beginAt) / 60000))
    })
    save()
    render()
  }

  // Event wiring
  $('#backdrop')?.addEventListener('click', () => document.body.classList.remove('nav-open'))
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault()
    deferredInstall = e
    renderNav()
  })

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
  }

  render()
  window.CloudSync?.init()

  return {
    getState: () => state,
    getCourse,
    getCourseProgress,
    getView: () => view,
    save,
    render,
    refreshSyncBadge,
    toast,
    openModal,
    closeModal,
    enlargeFormula,
    enlargeDiagram,
    copyFormulaTex,
    zoomImage,
    toggleDrawer() { document.body.classList.toggle('nav-open') },
    toggleDark() { state.dark = !state.dark; save(); render() },
    go(nextView) {
      view = nextView
      document.body.classList.remove('nav-open')
      window.scrollTo(0, 0)
      render()
    },
    switchCourse(cid) {
      if (!window.StudyCourses.has(cid)) return
      state.course = cid
      practice = null
      formulaCh = -1
      mistakeCh = -1
      if (view === 'lab' && !getCourse().hasLab) view = 'overview'
      if (view === 'sprint' && cid !== 'circuit') view = 'overview'
      save()
      document.body.classList.remove('nav-open')
      render()
    },
    openChapter(idx) {
      const cp = getCourseProgress()
      cp.lastCh = idx
      save()
      this.go('chapters')
    },
    openNotesCh(idx) {
      const cp = getCourseProgress()
      cp.lastCh = idx
      save()
      render()
    },
    toggleSection(chIdx, secIdx, checked) {
      const cp = getCourseProgress()
      if (checked) cp.secDone[`${chIdx}-${secIdx}`] = 1
      else delete cp.secDone[`${chIdx}-${secIdx}`]
      save()
      render()
    },
    toggleTopic(field, tIdx) {
      const cp = getCourseProgress()
      if (cp[field][tIdx]) delete cp[field][tIdx]
      else cp[field][tIdx] = 1
      save()
      render()
    },
    setChLevel(chIdx, lv) { const cp = getCourseProgress(); cp.chLevel[chIdx] = lv; save(); toast('已更新掌握度') },
    setChScope(chIdx, sc) { const cp = getCourseProgress(); cp.scope[chIdx] = sc; save(); toast('已更新考纲范围') },
    saveNote(chIdx, text) {
      const cp = getCourseProgress()
      cp.notes[chIdx] = text
      save()
      const el = $('#chNotePreview')
      if (el) { el.innerHTML = renderNoteWithImagesPlaceholder(text); hydrateIndexedDbImages() }
    },
    setFormulaFilter(v) { formulaFilter = v; render() },
    setFormulaCh(v) { formulaCh = v; render() },
    startChapterPractice(chIdx) {
      const c = getCourse()
      const pool = c.topics.map((t, i) => ({ t, i })).filter(x => x.t.ch === chIdx)
      if (!pool.length) return toast('本章暂无参数化计算题')
      const qs = Array.from({ length: Math.min(6, pool.length * 2) }, (_, k) => buildQuestion(pool[k % pool.length].i, 3 + Math.floor(Math.random() * 9)))
      practice = { qs, k: 0, isExam: false }
      this.go('practice')
    },
    startSingleTopicPractice(tIdx) {
      const qs = Array.from({ length: 4 }, (_, k) => buildQuestion(tIdx, 3 + k * 2 + Math.floor(Math.random() * 3)))
      practice = { qs, k: 0, isExam: false }
      this.go('practice')
    },
    launchPractice(isExam) {
      const c = getCourse()
      const cp = getCourseProgress()
      const chSel = isExam ? -1 : Number($('#pracCh')?.value ?? -1)
      const count = Number($(isExam ? '#examNum' : '#pracNum')?.value || 5)
      const pool = c.topics.map((t, i) => ({ t, i })).filter(x => (chSel < 0 ? Number(cp.scope[x.t.ch]) !== 5 : x.t.ch === chSel))
      if (!pool.length) return toast('所选范围内暂无题目')
      const qs = Array.from({ length: Math.min(30, Math.max(1, count)) }, () => {
        const pick = pool[Math.floor(Math.random() * pool.length)]
        return buildQuestion(pick.i, 3 + Math.floor(Math.random() * 10))
      })
      if (isExam) {
        const mins = Math.max(5, Number($('#examMin')?.value || 45))
        practice = { qs, k: 0, isExam: true, submitted: false, beginAt: Date.now(), endAt: Date.now() + mins * 60000 }
        render()
        startExamClock()
      } else {
        practice = { qs, k: 0, isExam: false }
        render()
      }
    },
    submitCurrentQ() {
      const q = practice?.qs?.[practice.k]
      const raw = $('#pracInput')?.value || ''
      if (!q || !raw.trim()) return toast('请先输入数值答案')
      if (!Number.isFinite(parseNumericInput(raw, q.u))) return toast('无法识别数值，请检查数字、分数或单位格式')
      gradeQuestion(q, raw)
      render()
    },
    showHint() { if (practice?.qs?.[practice.k]) { practice.qs[practice.k].help = true; render() } },
    nextQ() { if (practice) { practice.k++; render() } },
    setExamAns(idx, val) { if (practice?.qs?.[idx]) practice.qs[idx].userAns = val },
    submitExam,
    exitPractice() { practice = null; if (examTimer) { clearInterval(examTimer); examTimer = null } render() },
    setMistakeFilter(f) { mistakeFilter = f; render() },
    setMistakeCh(v) { mistakeCh = v; render() },
    toggleMistakeDone(id) {
      const cp = getCourseProgress()
      const m = cp.mistakes.find(x => x.id === id)
      if (m) { m.done = !m.done; save(); render() }
    },
    updateMistakeField(id, field, val) {
      const cp = getCourseProgress()
      const m = cp.mistakes.find(x => x.id === id)
      if (m) { m[field] = val; save() }
    },
    async deleteMistake(id) {
      const cp = getCourseProgress()
      const m = cp.mistakes.find(x => x.id === id)
      if (!m || !confirm('确定删除这道错题？')) return
      if (m.imgId) await window.StudyStore.deleteImage(m.imgId).catch(() => {})
      cp.mistakes = cp.mistakes.filter(x => x.id !== id)
      save()
      render()
    },
    openManualMistakeModal() {
      const c = getCourse()
      openModal('手动录入错题（支持 $...$ 公式）', `
        <label><strong>所属章节</strong>
          <select id="mmCh" style="width:100%;margin:6px 0 12px">${c.chapters.map((ch, i) => `<option value="${i}">${esc(ch.num)} ${esc(ch.title)}</option>`).join('')}</select>
        </label>
        <label><strong>题目描述</strong><textarea id="mmQ" rows="3" placeholder="输入题目，支持 $...$ 公式…"></textarea></label>
        <label class="mt" style="display:block"><strong>参考答案与解析</strong><textarea id="mmExp" rows="4" placeholder="输入标准答案与推导步骤…"></textarea></label>
        <div class="tools mt"><button type="button" class="primary" onclick="window.App.saveManualMistake()">保存到错题本</button></div>
      `)
    },
    saveManualMistake() {
      const q = ($('#mmQ')?.value || '').trim()
      if (!q) return toast('请填写题目描述')
      const cp = getCourseProgress()
      cp.mistakes.unshift({
        id: 'm-' + Date.now(),
        ch: Number($('#mmCh')?.value || 0),
        q,
        userAns: '',
        ans: '',
        explain: ($('#mmExp')?.value || '').trim(),
        reason: '未归类',
        note: '',
        imgId: '',
        done: false,
        date: todayStr(),
        source: '手动录入'
      })
      save()
      closeModal()
      render()
      toast('已加入错题本')
    },
    async importCustomCourse(file) {
      if (!file) return
      try {
        const obj = JSON.parse(await file.text())
        if (!obj.id || !obj.name || !Array.isArray(obj.chapters)) throw new Error('JSON 缺少 id、name 或 chapters 字段')
        window.StudyCourses.register(obj)
        window.StudyStore.saveCustomCourse(obj)
        state.course = obj.id
        save()
        render()
        toast(`已导入并切换至新学科：${obj.name}`)
      } catch (e) {
        toast('学科包导入失败：' + e.message)
      }
    },
    deleteCustomCourse(cid) {
      if (!confirm('确定从本机移除该自定义学科？')) return
      window.StudyStore.removeCustomCourse(cid)
      location.reload()
    },
    downloadCourseTemplate() {
      const sample = {
        id: 'optics',
        name: '几何光学（自定义学科模板）',
        shortName: '几何光学',
        icon: '🔭',
        accent: '#ea580c',
        accentDark: '#fb923c',
        subtitle: '由同学自行维护的扩展复习学科示例',
        editionNote: '自定义 JSON 学科包',
        examTips: ['画光路图务必标注物方/像方正负号规则。'],
        chapters: [
          {
            num: '第1章',
            title: '几何光学基本定律与成像概念',
            summary: '掌握折射定律、全反射条件与高斯公式符号规则。',
            sections: [
              { code: '1.1', title: '折射定律与全反射', guide: '光密射向光疏且入射角大于临界角发生全反射。', formula: 'n_1\\sin i_1 = n_2\\sin i_2' }
            ]
          }
        ],
        topics: []
      }
      const url = URL.createObjectURL(new Blob([JSON.stringify(sample, null, 2)], { type: 'application/json' }))
      const a = document.createElement('a')
      a.href = url
      a.download = 'study-hub-course-template.json'
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 3000)
    },
    async importBackupFile(file) {
      if (!file) return
      try {
        const imported = await window.StudyStore.importBackup(file)
        if (!confirm('导入备份将替换本机当前学习进度，确认继续？')) return
        state = { ...window.StudyStore.defaultState(), ...imported }
        save()
        render()
        toast('已成功恢复备份数据！')
      } catch (e) {
        toast('导入失败：' + e.message)
      }
    },
    async installPwa() {
      if (!deferredInstall) return
      deferredInstall.prompt()
      await deferredInstall.userChoice.catch(() => {})
      deferredInstall = null
      renderNav()
    },
    openDrillChapter(chIdx) {
      window.DrillGrader?.setChFilter?.(chIdx)
      this.go('drill')
    },
    openTopicDrill(query) {
      window.DrillGrader?.openTopicSearch?.(query)
      this.go('drill')
    }
  }
})()
