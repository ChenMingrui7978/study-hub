// 同学自主上传资料 → 自己的大模型整理 → 立即同步进网站（本机 + 个人 GitHub Gist/D1 云同步 + 导出 PR 学科插件）
// 开放外部接口：window.StudyMaterialSync.importBundle(bundle) / getPromptTemplate(mode) / exportCoursePluginJs(course)
window.StudyMaterialSync = (() => {
  const CUSTOM_DRILL_KEY = 'study-hub-custom-drill-v1'
  let pdfEngine = null

  let mode = 'drill' // 'drill' | 'notes' | 'course'
  let targetCh = 3
  let rawText = ''
  let sourceName = ''
  let pdfStart = 1
  let pdfEnd = 10
  let imgs = [] // optional photo dataUrls for vision models
  let aiRunning = false
  let aiOutput = ''
  let parsedBundle = null
  let parseError = ''
  let abortCtrl = null

  const esc = s => window.MathRender.esc(s)

  async function ensurePdfEngine() {
    if (pdfEngine) return pdfEngine
    pdfEngine = await import('./vendor/pdf.min.mjs')
    pdfEngine.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', location.href).href
    return pdfEngine
  }

  function compressImg(file) {
    return new Promise((resolve, reject) => {
      const rd = new FileReader()
      rd.onerror = () => reject(new Error('读图失败'))
      rd.onload = () => {
        const im = new Image()
        im.onerror = () => reject(new Error('图片格式无效'))
        im.onload = () => {
          const max = 1400
          let { width: w, height: h } = im
          if (w > max || h > max) { const k = max / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k) }
          const cv = document.createElement('canvas'); cv.width = w; cv.height = h
          const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(im, 0, 0, w, h)
          resolve(cv.toDataURL('image/jpeg', 0.84))
        }
        im.src = rd.result
      }
      rd.readAsDataURL(file)
    })
  }

  async function extractPdfText(file, fromPage = 1, toPage = 10) {
    const eng = await ensurePdfEngine()
    const buf = new Uint8Array(await file.arrayBuffer())
    const doc = await eng.getDocument({ data: buf, isEvalSupported: false, useSystemFonts: true }).promise
    const s = Math.max(1, Math.min(doc.numPages, Number(fromPage) || 1))
    const e = Math.max(s, Math.min(doc.numPages, Number(toPage) || s + 9))
    const parts = []
    for (let p = s; p <= e; p++) {
      const pg = await doc.getPage(p)
      const tc = await pg.getTextContent()
      const line = tc.items.map(x => x.str || '').join(' ').replace(/\s+/g, ' ').trim()
      if (line) parts.push(`【第 ${p} 页】\n${line}`)
    }
    return { numPages: doc.numPages, extractedRange: [s, e], text: parts.join('\n\n') }
  }

  function getPromptTemplate(m, course, chIdx) {
    const chObj = course?.chapters?.[chIdx]
    const chHint = chObj ? `${chObj.num} ${chObj.title}（章节索引 ch=${chIdx}）` : `章节索引 ch=${chIdx}`
    if (m === 'drill') {
      return `你是严谨的理工科课程助教（当前课程：《${course?.name || '电路分析'}》，目标章节：${chHint}）。
请根据下方学生上传的资料/讲义/题目图片，整理并输出**严格可解析的 JSON**（不要在 JSON 外面加多余解释，或只用一个 \`\`\`json 代码块包裹）：
\`\`\`json
{
  "mode": "drill",
  "courseId": "${course?.id || 'circuit'}",
  "problems": [
    {
      "ch": ${chIdx},
      "tag": "考点短标签（如 割集电压法 / 冲激响应）",
      "diff": "基础 | 中等 | 重点 | 必考 | 压轴",
      "q": "完整清晰题干（全部数学公式用规范 LaTeX $...$，JSON 中反斜杠请双写如 \\\\mathrm{V}）",
      "solution": "完整分步标准解答与最终答案（含 $$...$$ 独立公式与验算）",
      "rubric": "10 分制逐步骤评分细则（供 AI 批改手写照片使用）"
    }
  ]
}
\`\`\`
要求：尽可能完整提炼资料中的全部典型例题与习题，保证计算推导严谨准确、LaTeX 规范、反斜杠正确转义。`
    }
    if (m === 'notes') {
      return `你是严谨的理工科课程助教（当前课程：《${course?.name || '电路分析'}》，目标章节：${chHint}）。
请根据下方学生上传的资料，整理出一份结构清晰、适合期末速览的**章节精讲笔记**，并输出**严格 JSON**：
\`\`\`json
{
  "mode": "notes",
  "courseId": "${course?.id || 'circuit'}",
  "ch": ${chIdx},
  "markdown": "### 核心原理\\n...（支持 Markdown 与 $...$ / $$...$$ LaTeX 公式）\\n### 标准解题步骤\\n1. ...\\n### 高频避坑提醒\\n- ..."
}
\`\`\``
    }
    return `你是大学理工科课程设计师。请根据下方学生上传的资料，生成一门**全新学科的结构化复习插件包**，严格输出 JSON：
\`\`\`json
{
  "mode": "course",
  "course": {
    "id": "english-kebab-id",
    "name": "学科全称（如 大学物理·电磁学）",
    "shortName": "简称",
    "icon": "🧲",
    "accent": "#2563eb",
    "accentDark": "#60a5fa",
    "subtitle": "一句话课程简介",
    "editionNote": "由同学自主整理",
    "examTips": ["考前方法提示 1", "考前方法提示 2"],
    "chapters": [
      {
        "num": "第1章",
        "title": "章节标题",
        "summary": "本章主线导读",
        "sections": [
          { "code": "1.1", "title": "小节名", "guide": "核心讲解与适用条件", "formula": "E=mc^2" }
        ]
      }
    ],
    "topics": []
  },
  "problems": [
    { "ch": 0, "tag": "核心题型", "diff": "必考", "q": "题干", "solution": "分步详解", "rubric": "10 分细则" }
  ]
}
\`\`\``
  }

  function extractJsonFromText(text) {
    const s = String(text || '').trim()
    if (!s) throw new Error('内容为空')
    const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/i)
    const candidate = fenced ? fenced[1].trim() : s
    try {
      return JSON.parse(candidate)
    } catch {
      const start = candidate.indexOf('{')
      const end = candidate.lastIndexOf('}')
      if (start >= 0 && end > start) return JSON.parse(candidate.slice(start, end + 1))
      const aStart = candidate.indexOf('[')
      const aEnd = candidate.lastIndexOf(']')
      if (aStart >= 0 && aEnd > aStart) {
        return { mode: 'drill', problems: JSON.parse(candidate.slice(aStart, aEnd + 1)) }
      }
      throw new Error('未能从输出中解析出合法 JSON（请检查双引号与 LaTeX 反斜杠转义）')
    }
  }

  function loadCustomDrill() {
    try {
      const arr = JSON.parse(localStorage.getItem(CUSTOM_DRILL_KEY) || '[]')
      return Array.isArray(arr) ? arr : []
    } catch { return [] }
  }

  function saveCustomDrill(arr) {
    try { localStorage.setItem(CUSTOM_DRILL_KEY, JSON.stringify(arr)) } catch {}
  }

  // ===== Open Programmatic Interface: Import structured bundle into live website =====
  function importBundle(bundle) {
    if (!bundle || typeof bundle !== 'object') throw new Error('导入对象无效')
    const curCourse = window.App?.getCourse?.()
    const cid = bundle.courseId || bundle.course?.id || curCourse?.id || 'circuit'
    const summary = []

    // 1. Register new/updated custom course if present
    if (bundle.course && bundle.course.id && bundle.course.name && Array.isArray(bundle.course.chapters)) {
      const normalizedCourse = {
        icon: '📘',
        shortName: bundle.course.shortName || bundle.course.name.slice(0, 6),
        accent: '#2563eb',
        accentDark: '#60a5fa',
        subtitle: '同学上传资料并由 AI 整理的自定义学科',
        editionNote: '自主上传 · AI 结构化入库',
        examTips: [],
        topics: [],
        ...bundle.course
      }
      window.StudyCourses.register(normalizedCourse)
      const list = window.StudyStore.loadCustomCourses().filter(x => x.id !== normalizedCourse.id)
      list.push(normalizedCourse)
      window.StudyStore.saveCustomCourses(list)
      summary.push(`已新增/更新学科《${normalizedCourse.name}》（${normalizedCourse.chapters.length} 章）`)
    }

    // 2. Import drill problems if present
    if (Array.isArray(bundle.problems) && bundle.problems.length) {
      const existing = loadCustomDrill()
      const now = Date.now()
      const added = bundle.problems
        .filter(x => x && x.q)
        .map((x, idx) => ({
          id: x.id || `user-${now}-${idx}`,
          course: x.course || cid,
          ch: Number.isInteger(x.ch) ? x.ch : targetCh,
          tag: String(x.tag || '自主上传整理'),
          diff: String(x.diff || '重点'),
          q: String(x.q),
          solution: String(x.solution || '（暂未提供详解）'),
          rubric: String(x.rubric || '按公式正确性、步骤完整度与计算准确性评分。')
        }))
      if (added.length) {
        saveCustomDrill([...added, ...existing])
        summary.push(`已入库 ${added.length} 道全解刷题大题（立即可刷 & 支持 AI 找同类题）`)
      }
    }

    // 3. Append structured chapter notes if present
    if (bundle.markdown && typeof bundle.markdown === 'string') {
      const chIdx = Number.isInteger(bundle.ch) ? bundle.ch : targetCh
      const state = window.App?.getState?.()
      if (state) {
        const cp = window.StudyStore.ensureCourse(state, cid)
        const prev = cp.notes[chIdx] || ''
        cp.notes[chIdx] = (prev ? prev + '\n\n---\n\n' : '') + bundle.markdown.trim()
        window.App?.save?.()
        summary.push(`已将精讲笔记同步至第 ${chIdx} 章笔记区`)
      }
    }

    if (!summary.length) throw new Error('JSON 中未包含可导入的 problems / markdown / course 字段')

    // Switch to new course if created, trigger cloud sync, and re-render
    if (bundle.course?.id) {
      window.App?.switchCourse?.(bundle.course.id)
    } else {
      window.App?.save?.()
      window.App?.render?.()
    }
    window.CloudSync?.scheduleSync?.()
    return summary
  }

  function exportCoursePluginJs(courseObj) {
    if (!courseObj || !courseObj.id) return window.App?.toast('当前没有可导出的学科对象')
    const js = `// 由同学自主整理并通过 Study Hub 导出的原创学科插件\n// 使用方式：保存至 courses/${courseObj.id}.js 并在 index.html 与 sw.js 中注册即可提 PR 合并全站\n(() => {\n  window.StudyCourses.register(${JSON.stringify(courseObj, null, 2)})\n})()\n`
    const url = URL.createObjectURL(new Blob([js], { type: 'application/javascript;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${courseObj.id}.js`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 3000)
    window.App?.toast(`已导出标准学科插件 ${courseObj.id}.js，可直接提交 GitHub PR！`)
  }

  async function handleFiles(fileList) {
    if (!fileList?.length) return
    for (const f of [...fileList]) {
      const name = f.name || '未命名文件'
      sourceName = name
      if (f.type.startsWith('image/')) {
        try {
          const url = await compressImg(f)
          imgs.push(url)
          window.App?.toast(`已添加资料图片：${name}`)
        } catch (e) { window.App?.toast(e.message) }
      } else if (/\.pdf$/i.test(name) || f.type === 'application/pdf') {
        window.App?.toast(`正在本地提取 PDF 文字（第 ${pdfStart}–${pdfEnd} 页）…`)
        try {
          const r = await extractPdfText(f, pdfStart, pdfEnd)
          rawText = (rawText ? rawText + '\n\n' : '') + r.text
          window.App?.toast(`已本地提取 ${name} 第 ${r.extractedRange[0]}–${r.extractedRange[1]} 页（共 ${r.numPages} 页，${r.text.length} 字）`)
        } catch (e) {
          window.App?.toast('PDF 文本提取失败（若是纯扫描版请截图上传图片交由视觉模型整理）：' + e.message)
        }
      } else if (/\.json$/i.test(name)) {
        try {
          const txt = await f.text()
          aiOutput = txt
          parsedBundle = extractJsonFromText(txt)
          parseError = ''
          window.App?.toast(`已解析结构化 JSON：${name}，点击下方即可一键同步入库！`)
        } catch (e) {
          parseError = e.message
          window.App?.toast('JSON 解析失败：' + e.message)
        }
      } else {
        try {
          const txt = await f.text()
          rawText = (rawText ? rawText + '\n\n' : '') + `【${name}】\n${txt.slice(0, 30000)}`
          window.App?.toast(`已载入文本资料：${name}`)
        } catch (e) { window.App?.toast('文件读取失败：' + e.message) }
      }
    }
    window.App?.render()
  }

  async function runAiOrganize() {
    if (!rawText.trim() && !imgs.length) return window.App?.toast('请先上传 PDF / 文本 / 图片或粘贴资料内容！')
    const cfg = window.StudyStore.loadAiConfig()
    if (!cfg.apiKey) {
      window.App?.toast('请先配置你自己的大模型 API Key（或复制提示词去网页版 ChatGPT/千问运行后粘贴 JSON）')
      window.AiStudio?.openConfigModal?.()
      return
    }
    const course = window.App?.getCourse()
    const sysPrompt = getPromptTemplate(mode, course, targetCh)
    const content = []
    content.push({
      type: 'text',
      text: `${sysPrompt}\n\n【学生上传的原始资料】\n${rawText.trim().slice(0, 24000) || '（见下方上传图片）'}`
    })
    for (const u of imgs) content.push({ type: 'image_url', image_url: { url: u } })

    aiRunning = true; aiOutput = ''; parsedBundle = null; parseError = ''
    abortCtrl = new AbortController()
    window.App?.render()

    try {
      const endpoint = `${cfg.baseUrl.replace(/\/+$/, '')}/chat/completions`
      const res = await fetch(endpoint, {
        method: 'POST',
        signal: abortCtrl.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
        body: JSON.stringify({
          model: cfg.model,
          temperature: 0.2,
          stream: true,
          messages: [
            { role: 'system', content: '你是严格的理工科资料结构化引擎，只输出符合 Schema 的合法 JSON。' },
            { role: 'user', content: imgs.length ? content : content[0].text }
          ]
        })
      })
      if (!res.ok) {
        const err = await res.text().catch(() => '')
        throw new Error(`HTTP ${res.status}: ${err.slice(0, 220)}`)
      }
      if (res.body && res.headers.get('content-type')?.includes('text/event-stream')) {
        const rd = res.body.getReader()
        const dec = new TextDecoder()
        let buf = ''
        while (true) {
          const { done, value } = await rd.read()
          if (done) break
          buf += dec.decode(value, { stream: true })
          const lines = buf.split('\n')
          buf = lines.pop() || ''
          for (const l of lines) {
            const tr = l.trim()
            if (!tr.startsWith('data:')) continue
            const p = tr.slice(5).trim()
            if (p === '[DONE]') continue
            try {
              const d = JSON.parse(p).choices?.[0]?.delta?.content
              if (d) {
                aiOutput += d
                const box = document.getElementById('matJsonBox')
                if (box) box.value = aiOutput
              }
            } catch {}
          }
        }
      } else {
        const j = await res.json()
        aiOutput = j.choices?.[0]?.message?.content || ''
      }
      try {
        parsedBundle = extractJsonFromText(aiOutput)
        parseError = ''
      } catch (e) {
        parsedBundle = null
        parseError = e.message
      }
    } catch (e) {
      if (e.name !== 'AbortError') parseError = `调用大模型失败：${e.message}`
    } finally {
      aiRunning = false; abortCtrl = null; window.App?.render()
    }
  }

  function renderHtml(course) {
    const cfg = window.StudyStore.loadAiConfig()
    const customDrills = loadCustomDrill().filter(x => x.course === course.id)
    const customCourses = window.StudyStore.loadCustomCourses()
    if (targetCh >= course.chapters.length) targetCh = 0

    return `
      <section class="hero">
        <h1>📤 上传资料 · 自己的大模型自动整理并同步</h1>
        <p>上传你的 PDF / TXT / Markdown / 板书照片，由<strong>你自己的大模型 API</strong>（千问 / ChatGPT / Gemini 等，零作者服务器成本）一键结构化为刷题大题、章节精讲或全新学科，立即同步进网站与你的个人云同步（GitHub Gist / 自建 D1）！</p>
        <div class="tools">
          <button type="button" class="hero-main" onclick="window.AiStudio.openConfigModal()">⚙️ 配置我的大模型（当前：${esc(cfg.model)}）</button>
          <button type="button" onclick="window.StudyMaterialSync.copyPrompt()">📋 复制标准提示词（免费去网页版 AI 生成）</button>
          <a class="btn" href="https://github.com/ChenMingrui7978/study-hub/pulls" target="_blank" rel="noopener noreferrer">🤝 贡献原创学科 PR ↗</a>
        </div>
      </section>

      <div class="split">
        <section class="card">
          <h2>1. 选择整理目标与上传本地资料</h2>
          <div class="tools mt">
            <button type="button" class="${mode === 'drill' ? 'primary' : ''}" onclick="window.StudyMaterialSync.setMode('drill')">📝 提炼为刷题大题</button>
            <button type="button" class="${mode === 'notes' ? 'primary' : ''}" onclick="window.StudyMaterialSync.setMode('notes')">🗒️ 整理为章节精讲笔记</button>
            <button type="button" class="${mode === 'course' ? 'primary' : ''}" onclick="window.StudyMaterialSync.setMode('course')">🎓 生成全新学科插件</button>
          </div>

          ${mode !== 'course' ? `
            <div class="tools mt">
              <label><small>入库目标章节：</small>
                <select onchange="window.StudyMaterialSync.setTargetCh(+this.value)">
                  ${course.chapters.map((ch, i) => `<option value="${i}" ${i === targetCh ? 'selected' : ''}>${esc(ch.num)} ${esc(ch.title)}</option>`).join('')}
                </select>
              </label>
            </div>` : ''}

          <div class="tools mt" style="align-items:flex-end">
            <label><small>PDF 提取起始页</small><input type="number" min="1" style="width:82px" value="${pdfStart}" onchange="window.StudyMaterialSync.setPdfRange(+this.value, null)"></label>
            <label><small>结束页</small><input type="number" min="1" style="width:82px" value="${pdfEnd}" onchange="window.StudyMaterialSync.setPdfRange(null, +this.value)"></label>
            <button type="button" class="primary" onclick="document.getElementById('matFileInput').click()">📂 上传 PDF / TXT / MD / JSON / 图片</button>
            <input id="matFileInput" type="file" multiple accept=".pdf,.txt,.md,.markdown,.json,image/*" style="display:none" onchange="window.StudyMaterialSync.handleFiles(this.files);this.value=''">
            ${(rawText || imgs.length) ? `<button type="button" class="danger" onclick="window.StudyMaterialSync.clearSource()">清空</button>` : ''}
          </div>
          ${sourceName ? `<small class="mut mt" style="display:block">最近载入：${esc(sourceName)}（文本 ${rawText.length} 字，图片 ${imgs.length} 张）</small>` : ''}

          ${imgs.length ? `
            <div class="tools mt">
              ${imgs.map((u, i) => `<div style="position:relative;display:inline-block"><img src="${u}" class="thumb-img" style="max-height:90px"><button type="button" class="danger" style="position:absolute;top:2px;right:2px;padding:1px 6px;font-size:11px" onclick="window.StudyMaterialSync.removeImg(${i})">✕</button></div>`).join('')}
            </div>` : ''}

          <textarea rows="8" class="mt" placeholder="上传 PDF/TXT 后文字会自动提取到这里；也可以直接粘贴讲义、题干或课堂笔记…" oninput="window.StudyMaterialSync.setRawText(this.value)">${esc(rawText)}</textarea>

          <div class="tools mt">
            <button type="button" class="violet" ${aiRunning ? 'disabled' : ''} onclick="window.StudyMaterialSync.runAiOrganize()">
              ${aiRunning ? '⏳ 我的大模型正在结构化整理…' : `✨ 调用 ${esc(cfg.model)} 一键整理为入库 JSON`}
            </button>
            ${aiRunning ? `<button type="button" class="danger" onclick="window.StudyMaterialSync.abort()">停止</button>` : ''}
          </div>
        </section>

        <section class="card">
          <div class="bar mb">
            <h2>2. 预览 JSON 并同步进网站</h2>
            ${parsedBundle ? '<span class="tag good">✅ JSON 格式有效</span>' : parseError ? '<span class="tag danger">⚠️ 待修正</span>' : '<span class="tag neutral">等待生成或粘贴</span>'}
          </div>
          <p class="mut">你可以直接由左侧大模型生成，也可以把<strong>任何外部大模型（网页 ChatGPT / 千问 / Claude / Ollama）</strong>返回的 JSON 粘贴在下方直接导入！</p>
          <textarea id="matJsonBox" rows="11" class="mt" style="font-family:Consolas,monospace;font-size:12.5px" placeholder='{"mode":"drill","problems":[{"ch":3,"tag":"割集电压法","diff":"必考","q":"...","solution":"...","rubric":"..."}]}' oninput="window.StudyMaterialSync.setJsonText(this.value)">${esc(aiOutput)}</textarea>
          ${parseError ? `<p style="color:#dc2626;font-size:13px" class="mt">解析提示：${esc(parseError)}</p>` : ''}

          <div class="tools mt">
            <button type="button" class="primary" onclick="window.StudyMaterialSync.applyCurrentJson()">✅ 立即同步进网站（并推送我的云同步）</button>
            ${parsedBundle?.course ? `<button type="button" onclick="window.StudyMaterialSync.exportParsedCourseJs()">⬇️ 导出 courses/${esc(parsedBundle.course.id)}.js 提 PR</button>` : ''}
            <button type="button" onclick="window.StudyMaterialSync.downloadJson()">💾 保存 JSON 备份</button>
          </div>

          <div class="line mt">
            <strong>📌 已同步到本站的个人上传资料</strong>
            <p class="mut" style="margin:4px 0 8px">当前学科自定义大题：<strong>${customDrills.length} 道</strong> ｜ 自定义扩展学科：<strong>${customCourses.length} 门</strong>（开启 GitHub Gist / 自建 D1 云同步后自动跨设备同步！）</p>
            <div class="tools">
              <button type="button" onclick="window.App.go('drill')">去刷题库查看 →</button>
              <button type="button" onclick="window.CloudSync.openSyncModal()">☁️ 配置跨设备云同步</button>
            </div>
          </div>

          <details class="mt">
            <summary>🔌 开发者 / 外部大模型自动化接口（<code>window.StudyMaterialSync</code>）</summary>
            <div class="deep-box mt" style="font-size:13px">
              <p>本站已暴露标准浏览器接口，方便同学用自己的 Python / Node 脚本或浏览器插件直接对接自定义大模型入库：</p>
              <pre style="overflow:auto;padding:8px;border-radius:8px;background:var(--bg)">// 直接导入结构化大题 / 笔记 / 新学科包
window.StudyMaterialSync.importBundle({
  mode: 'drill', // 'drill' | 'notes' | 'course'
  courseId: 'circuit',
  problems: [{ ch: 3, tag: '割集法', diff: '必考', q: '...', solution: '...', rubric: '...' }]
})</pre>
            </div>
          </details>
        </section>
      </div>
    `
  }

  return {
    renderHtml,
    extractPdfText,
    getPromptTemplate,
    importBundle,
    exportCoursePluginJs,
    handleFiles,
    runAiOrganize,
    setMode(m) { mode = m; window.App?.render() },
    setTargetCh(v) { targetCh = v },
    setPdfRange(s, e) { if (s != null) pdfStart = Math.max(1, s); if (e != null) pdfEnd = Math.max(pdfStart, e) },
    setRawText(v) { rawText = v },
    removeImg(i) { imgs.splice(i, 1); window.App?.render() },
    clearSource() { rawText = ''; imgs = []; sourceName = ''; window.App?.render() },
    setJsonText(v) {
      aiOutput = v
      try { parsedBundle = extractJsonFromText(v); parseError = '' }
      catch (e) { parsedBundle = null; parseError = v.trim() ? e.message : '' }
    },
    abort() { abortCtrl?.abort() },
    async copyPrompt() {
      const course = window.App?.getCourse()
      const txt = getPromptTemplate(mode, course, targetCh) + (rawText.trim() ? `\n\n【原始资料】\n${rawText.trim().slice(0, 12000)}` : '')
      try { await navigator.clipboard.writeText(txt); window.App?.toast('已复制标准整理提示词，直接粘贴给 ChatGPT / 通义千问 即可！') }
      catch { window.App?.openModal('复制提示词', `<textarea rows="12" readonly>${esc(txt)}</textarea>`) }
    },
    applyCurrentJson() {
      const box = document.getElementById('matJsonBox')
      if (box) aiOutput = box.value
      try {
        const obj = extractJsonFromText(aiOutput)
        parsedBundle = obj; parseError = ''
        const msgs = importBundle(obj)
        window.App?.toast('🎉 ' + msgs.join('；'))
      } catch (e) {
        parseError = e.message
        window.App?.toast('导入失败：' + e.message)
        window.App?.render()
      }
    },
    exportParsedCourseJs() {
      if (parsedBundle?.course) exportCoursePluginJs(parsedBundle.course)
    },
    downloadJson() {
      if (!aiOutput.trim()) return window.App?.toast('暂无可导出的 JSON 内容')
      const url = URL.createObjectURL(new Blob([aiOutput], { type: 'application/json;charset=utf-8' }))
      const a = document.createElement('a'); a.href = url; a.download = `study-hub-bundle-${Date.now()}.json`; a.click()
      setTimeout(() => URL.revokeObjectURL(url), 3000)
    }
  }
})()
