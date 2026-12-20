window.DrillGrader = (() => {
  const CUSTOM_BANK_KEY = 'study-hub-custom-drill-v1'

  let tab = 'bank'        // 'bank' | 'hw369'
  let chFilter = -1
  let statusFilter = 'all' // 'all' | 'todo' | 'pass' | 'retry'
  let activeItem = null    // currently opened problem object (bank item or hw369 item)
  let workImgs = []        // student's handwritten solution photos (dataUrls)
  let refImgs = []         // optional reference problem/answer photos (for 369 hw or custom)
  let workText = ''
  let gradeResult = ''
  let grading = false
  let abortCtrl = null
  let pasteBound = false

  function loadCustomBank() {
    try {
      const arr = JSON.parse(localStorage.getItem(CUSTOM_BANK_KEY) || '[]')
      return Array.isArray(arr) ? arr : []
    } catch { return [] }
  }

  function saveCustomBank(arr) {
    try { localStorage.setItem(CUSTOM_BANK_KEY, JSON.stringify(arr)) } catch {}
  }

  function getProblems(course) {
    const builtin = window.StudyDrillBank?.list(course.id) || []
    const custom = loadCustomBank().filter(x => x.course === course.id)
    return [...custom, ...builtin]
  }

  function getHw369List(course) {
    if (course.id !== 'circuit') return []
    const items = []
    course.chapters.forEach((ch, chIdx) => {
      ;(ch.hwList || []).forEach(entry => {
        const m = entry.match(/^([\d-]+)\s*\(辅导书\s*p\.(\d+)\)$/)
        const code = m ? m[1] : entry
        const page = m ? Number(m[2]) : null
        items.push({
          id: `hw6-${code}`,
          isHw369: true,
          ch: chIdx,
          code,
          page,
          tag: `第六版课后题 ${code}`,
          diff: page ? `辅导书 p.${page}` : '第六版',
          q: `**《电路》第六版 课后习题 ${code}**（对应学习辅导书第 ${page || '?'} 页）。\n\n请对照教材或辅导书完成手写推导后拍照上传；也可顺手拍下原题/解析册答案页（或从已导入的本机 PDF 直接截取第 ${page || '?'} 页）供大模型严格核对批改。`,
          solution: page ? `本公开库不含版权解析册原文。请查阅《电路》第六版学习辅导书 **第 ${page} 页**，或点击下方「📖 从本机 PDF 截取第 ${page} 页」/「📷 拍解析册参考答案」供 AI 对照批改。` : '请对照第六版学习辅导书核对。',
          rubric: '核对物理定理/方程列写、参考方向、符号、单位及最终数值。'
        })
      })
    })
    return items
  }

  function compressFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onerror = () => reject(new Error('读取图片失败'))
      reader.onload = () => {
        const img = new Image()
        img.onerror = () => reject(new Error('图片格式无效'))
        img.onload = () => {
          const maxSide = 1600
          let { width, height } = img
          if (width > maxSide || height > maxSide) {
            const k = maxSide / Math.max(width, height)
            width = Math.round(width * k)
            height = Math.round(height * k)
          }
          const cv = document.createElement('canvas')
          cv.width = width; cv.height = height
          const ctx = cv.getContext('2d')
          ctx.fillStyle = '#fff'
          ctx.fillRect(0, 0, width, height)
          ctx.drawImage(img, 0, 0, width, height)
          resolve(cv.toDataURL('image/jpeg', 0.86))
        }
        img.src = reader.result
      }
      reader.readAsDataURL(file)
    })
  }

  function buildGraderPrompt(course, item) {
    const ch = course.chapters[item.ch]
    const chLabel = ch ? `${ch.num} ${ch.title}` : ''
    return `你是严格的大学工科课程阅卷老师（课程：《${course.name}》，章节：${chLabel}）。
请严格对照下方「题目」「标准参考答案与详解」及「评分细则」，对学生提交的手写解答照片（以及可选补充文字）进行逐行批改。

【题目】
${item.q}

【标准参考答案与详解】
${item.solution}

【评分细则（满分 10 分）】
${item.rubric || '按公式正确性、步骤完整性、计算与单位准确性综合给分。'}

请严格按以下中文 Markdown 格式输出（全部数学公式用规范 LaTeX：$...$ 或 $$...$$）：
### 1. 批改结论与得分
- 判定：✅ 完全正确 / 🟡 思路正确有小错 / ❌ 存在关键错误
- 建议得分：**X / 10 分**

### 2. 逐步骤批注核对
- 逐行检查学生手写过程，明确指出每一步是对还是错；若发现计算、符号、方向、漏项或公式套用错误，请精准引用学生手写中的出错位置。
- 若学生照片字迹模糊或缺少关键步骤，请如实指出「此处看不清/缺少推导」，绝不脑补代替。

### 3. 正确修正推导
- 针对出错或缺失环节给出清晰修正过程与最终答案。

### 4. 薄弱点与复盘提醒
- 给出 1–2 条最核心的考试避坑建议。`
  }

  function getStatus(cp, id) {
    return cp.drillDone?.[id] || '' // '' | 'pass' | 'retry'
  }

  function renderHtml(course, cp) {
    const esc = window.MathRender.esc
    if (activeItem && activeItem._courseId !== course.id) {
      activeItem = null
      workImgs = []
      refImgs = []
      gradeResult = ''
    }
    if (course.id !== 'circuit' && tab === 'hw369') tab = 'bank'

    if (activeItem) return renderDetailView(course, cp, activeItem)

    const bankAll = getProblems(course)
    const hwAll = getHw369List(course)
    const sourceList = tab === 'hw369' ? hwAll : bankAll

    const passCount = sourceList.filter(x => getStatus(cp, x.id) === 'pass').length
    const retryCount = sourceList.filter(x => getStatus(cp, x.id) === 'retry').length

    const filtered = sourceList.filter(it => {
      if (chFilter >= 0 && it.ch !== chFilter) return false
      const st = getStatus(cp, it.id)
      if (statusFilter === 'todo' && st) return false
      if (statusFilter === 'pass' && st !== 'pass') return false
      if (statusFilter === 'retry' && st !== 'retry') return false
      return true
    })

    return `
      <section class="hero">
        <h1>📝 刷题中心与 AI 拍照批改</h1>
        <p>纸上列式推导，手机拍下你的手写解答照片（支持多页连拍），大模型严格对照标准答案与评分细则逐行批改打分，错题连同手写原图一键归档！</p>
        <div class="tools">
          <button type="button" class="${tab === 'bank' ? 'hero-main' : ''}" onclick="window.DrillGrader.setTab('bank')">🎯 精选大题题库（${bankAll.length} 题含详解）</button>
          ${course.id === 'circuit' ? `<button type="button" class="${tab === 'hw369' ? 'hero-main' : ''}" onclick="window.DrillGrader.setTab('hw369')">📘 第六版课后习题 369 题刷题台</button>` : ''}
          <button type="button" onclick="document.getElementById('customDrillJson').click()">＋ 导入本机私有题库 JSON</button>
          <input id="customDrillJson" type="file" accept=".json,application/json" style="display:none" onchange="window.DrillGrader.importCustomBank(this.files[0]);this.value=''">
        </div>
      </section>

      <section class="card">
        <div class="bar mb">
          <div class="tools">
            <span class="tag good">已通过 ${passCount} / ${sourceList.length}</span>
            <span class="tag warn">需重做 ${retryCount}</span>
            <span class="tag neutral">未刷 ${sourceList.length - passCount - retryCount}</span>
          </div>
          <div class="tools">
            <select onchange="window.DrillGrader.setChFilter(+this.value)">
              <option value="-1">全部章节</option>
              ${course.chapters.map((ch, i) => `<option value="${i}" ${i === chFilter ? 'selected' : ''}>${esc(ch.num)} ${esc(ch.title)}</option>`).join('')}
            </select>
            <select onchange="window.DrillGrader.setStatusFilter(this.value)">
              <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>全部状态</option>
              <option value="todo" ${statusFilter === 'todo' ? 'selected' : ''}>仅看未刷</option>
              <option value="retry" ${statusFilter === 'retry' ? 'selected' : ''}>仅看需重做</option>
              <option value="pass" ${statusFilter === 'pass' ? 'selected' : ''}>仅看已通过</option>
            </select>
          </div>
        </div>
        <div class="track"><i style="width:${sourceList.length ? Math.round(passCount * 100 / sourceList.length) : 0}%"></i></div>
      </section>

      ${tab === 'hw369' ? renderHw369Grid(course, cp, filtered) : renderBankCards(course, cp, filtered)}
    `
  }

  function renderBankCards(course, cp, items) {
    const esc = window.MathRender.esc
    if (!items.length) return '<section class="card"><p class="mut">当前筛选下暂无题目。</p></section>'
    return `
      <div class="grid-2">
        ${items.map(it => {
          const ch = course.chapters[it.ch]
          const st = getStatus(cp, it.id)
          return `
            <section class="card" style="display:flex;flex-direction:column;justify-content:space-between">
              <div>
                <div class="bar mb">
                  <div class="tools">
                    <span class="tag neutral">${esc(ch ? ch.num : '')}</span>
                    <span class="tag">${esc(it.tag || '综合题')}</span>
                    <span class="tag ${it.diff === '必考' ? 'danger' : it.diff === '重点' ? 'warn' : 'neutral'}">${esc(it.diff || '标准')}</span>
                  </div>
                  ${st === 'pass' ? '<span class="tag good">✅ 已通过</span>' : st === 'retry' ? '<span class="tag warn">🔁 需重做</span>' : ''}
                </div>
                <div style="font-size:14.5px">${window.MathRender.renderRichText(it.q)}</div>
              </div>
              <div class="tools mt">
                <button type="button" class="primary" onclick="window.DrillGrader.openItem('${esc(it.id)}')">✍️ 做题并拍照批改</button>
              </div>
            </section>`
        }).join('')}
      </div>`
  }

  function renderHw369Grid(course, cp, items) {
    const esc = window.MathRender.esc
    if (!items.length) return '<section class="card"><p class="mut">当前筛选下暂无课后题。</p></section>'
    // Group by chapter for crisp navigation
    const groups = new Map()
    for (const it of items) {
      if (!groups.has(it.ch)) groups.set(it.ch, [])
      groups.get(it.ch).push(it)
    }
    return `
      <section class="card">
        <p class="mut mb">点击任意题号进入该题拍照批改工作台（可联动本机已导入的第六版辅导书 PDF 一键截取对应参考答案页，或随手拍书上解析页交给 AI 对照批改）。</p>
        ${[...groups.entries()].map(([chIdx, list]) => {
          const ch = course.chapters[chIdx]
          const done = list.filter(x => getStatus(cp, x.id) === 'pass').length
          return `
            <div class="line">
              <div class="bar mb">
                <strong>${esc(ch.num)} ${esc(ch.title)}</strong>
                <small>已通过 ${done} / ${list.length}</small>
              </div>
              <div class="tools">
                ${list.map(it => {
                  const st = getStatus(cp, it.id)
                  const cls = st === 'pass' ? 'primary' : st === 'retry' ? 'danger' : ''
                  return `<button type="button" class="${cls}" style="padding:5px 10px;font-size:12.5px" onclick="window.DrillGrader.openItem('${esc(it.id)}')">${esc(it.code)}${st === 'pass' ? ' ✓' : st === 'retry' ? ' !' : ''}</button>`
                }).join('')}
              </div>
            </div>`
        }).join('')}
      </section>`
  }

  function renderDetailView(course, cp, item) {
    const esc = window.MathRender.esc
    const ch = course.chapters[item.ch]
    const st = getStatus(cp, item.id)
    const cfg = window.StudyStore.loadAiConfig()
    const pdfs = window.App?.getState()?.pdfs || []

    return `
      <section class="card">
        <div class="bar mb">
          <div class="tools">
            <button type="button" onclick="window.DrillGrader.backToList()">← 返回题库列表</button>
            <span class="tag neutral">${esc(ch ? `${ch.num} ${ch.title}` : '')}</span>
            <span class="tag">${esc(item.tag)}</span>
            ${st === 'pass' ? '<span class="tag good">✅ 已通过</span>' : st === 'retry' ? '<span class="tag warn">🔁 需重做</span>' : ''}
          </div>
          <div class="tools">
            <button type="button" onclick="window.DrillGrader.stepItem(-1)">上一题</button>
            <button type="button" onclick="window.DrillGrader.stepItem(1)">下一题 →</button>
          </div>
        </div>

        <div style="font-size:15.5px">${window.MathRender.renderRichText(item.q)}</div>

        <details class="mt">
          <summary>📖 展开标准答案详解与 10 分制评分细则（建议做完再看）</summary>
          <div class="deep-box example mt">
            ${window.MathRender.renderRichText(item.solution)}
            ${item.rubric ? `<p class="mut mt"><strong>评分细则：</strong>${esc(item.rubric)}</p>` : ''}
          </div>
        </details>
      </section>

      <div class="split">
        <section class="card">
          <div class="bar mb">
            <h3>1. 提交你的手写做题照片（支持多页）</h3>
            <small>手机拍照 / 相册 / Ctrl+V 粘贴截图</small>
          </div>

          <div id="drillDropzone" class="dropzone" onclick="document.getElementById('drillWorkGallery').click()">
            ${workImgs.length ? `
              <div class="tools" style="justify-content:center" onclick="event.stopPropagation()">
                ${workImgs.map((src, idx) => `
                  <div style="position:relative;display:inline-block">
                    <img src="${src}" alt="手写解答 ${idx + 1}" class="thumb-img" onclick="window.DrillGrader.previewDataUrl('work', ${idx})">
                    <button type="button" class="danger" style="position:absolute;top:4px;right:4px;padding:2px 7px;font-size:11px" onclick="window.DrillGrader.removeImg('work', ${idx})">✕</button>
                  </div>
                `).join('')}
              </div>
              <div class="tools mt" style="justify-content:center" onclick="event.stopPropagation()">
                <button type="button" class="violet" onclick="document.getElementById('drillWorkCam').click()">📷 继续拍下一页</button>
                <button type="button" onclick="document.getElementById('drillWorkGallery').click()">🖼️ 追加相册图</button>
                <button type="button" class="danger" onclick="window.DrillGrader.clearWork()">清空</button>
              </div>
            ` : `
              <p style="font-size:15.5px;font-weight:600;margin-bottom:6px">在纸上做完后拍照上传，或直接按 Ctrl+V 粘贴手写截图</p>
              <p class="mut">大模型会结合本题标准答案逐行核对你的列式、符号、单位与最终数值</p>
              <div class="tools mt" style="justify-content:center" onclick="event.stopPropagation()">
                <button type="button" class="violet" onclick="document.getElementById('drillWorkCam').click()">📷 手机拍手写过程</button>
                <button type="button" onclick="document.getElementById('drillWorkGallery').click()">🖼️ 从相册 / 电脑选择</button>
              </div>
            `}
          </div>
          <input id="drillWorkCam" type="file" accept="image/*" capture="environment" style="display:none" onchange="window.DrillGrader.addFiles('work', this.files);this.value=''">
          <input id="drillWorkGallery" type="file" accept="image/*" multiple style="display:none" onchange="window.DrillGrader.addFiles('work', this.files);this.value=''">

          ${item.isHw369 ? `
            <div class="line mt">
              <div class="bar">
                <strong>📎 附加原题 / 解析册参考答案页（供 AI 精准核对）</strong>
                <small>推荐用于第六版 369 题</small>
              </div>
              <div class="tools mt">
                <button type="button" onclick="document.getElementById('drillRefCam').click()">📷 拍书上题/答案页</button>
                <button type="button" onclick="document.getElementById('drillRefGallery').click()">🖼️ 选参考答案图</button>
                ${(pdfs.length && item.page) ? `
                  <select id="drillPdfSel" style="max-width:210px">
                    ${pdfs.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}
                  </select>
                  <button type="button" class="primary" onclick="window.DrillGrader.captureFromLocalPdf(${item.page})">📖 从本机 PDF 截第 ${item.page} 页</button>
                ` : ''}
              </div>
              <input id="drillRefCam" type="file" accept="image/*" capture="environment" style="display:none" onchange="window.DrillGrader.addFiles('ref', this.files);this.value=''">
              <input id="drillRefGallery" type="file" accept="image/*" multiple style="display:none" onchange="window.DrillGrader.addFiles('ref', this.files);this.value=''">
              ${refImgs.length ? `
                <div class="tools mt">
                  ${refImgs.map((src, idx) => `
                    <div style="position:relative;display:inline-block">
                      <img src="${src}" alt="参考答案 ${idx + 1}" class="thumb-img" style="max-width:130px;max-height:95px" onclick="window.DrillGrader.previewDataUrl('ref', ${idx})">
                      <button type="button" class="danger" style="position:absolute;top:2px;right:2px;padding:1px 6px;font-size:11px" onclick="window.DrillGrader.removeImg('ref', ${idx})">✕</button>
                    </div>
                  `).join('')}
                </div>` : ''}
            </div>` : ''}

          <div class="mt">
            <label for="drillText"><small><strong>补充文字作答或疑问（可选）</strong></small></label>
            <textarea id="drillText" rows="3" class="mt" placeholder="可输入最终数值、或者问大模型某一步为什么这样做…" oninput="window.DrillGrader.setWorkText(this.value)">${esc(workText)}</textarea>
          </div>

          <div class="tools mt">
            <button type="button" class="violet" ${grading ? 'disabled' : ''} onclick="window.DrillGrader.runAiGrade()">
              ${grading ? '⏳ 大模型正在逐行批改…' : `✨ 使用 ${esc(cfg.model || '大模型')} 对照答案批改`}
            </button>
            ${grading ? `<button type="button" class="danger" onclick="window.DrillGrader.abort()">停止</button>` : ''}
            <button type="button" onclick="window.AiStudio.openConfigModal()">⚙️ 切换模型 / Key</button>
          </div>

          <div class="line mt">
            <small class="mut">无 API Key 时也可人工自评或用网页账号免费批改：</small>
            <div class="tools mt">
              <button type="button" onclick="window.DrillGrader.launchWebGrade('openai')">🌐 ChatGPT 网页批改</button>
              <button type="button" onclick="window.DrillGrader.launchWebGrade('qwen')">🇨🇳 通义千问网页批改</button>
              <button type="button" onclick="window.DrillGrader.markStatus('pass')">✅ 人工自评：已掌握</button>
              <button type="button" onclick="window.DrillGrader.markStatus('retry')">🔁 标为需重做</button>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="bar mb">
            <h3>2. AI 逐步骤批改报告</h3>
            <span class="tag ${cfg.apiKey ? 'good' : 'warn'}">${cfg.apiKey ? esc(cfg.model) : '未配 Key（支持网页批改/自评）'}</span>
          </div>
          <div id="drillGradeBox" class="ai-output">
            ${gradeResult
              ? window.MathRender.renderRichText(gradeResult)
              : '<p class="mut">上传手写做题照片并点击「对照答案批改」后，将在此实时流式输出：<strong>建议得分、逐行核对批注、出错步骤修正与防坑建议</strong>。</p>'
            }
          </div>
          <div class="tools mt">
            <button type="button" class="primary" onclick="window.DrillGrader.markStatus('pass')">✅ 标记本题已通过</button>
            <button type="button" class="danger" onclick="window.DrillGrader.archiveWrong()">📌 连同手写图收入错题本</button>
          </div>
        </section>
      </div>`
  }

  function mount() {
    const dz = document.getElementById('drillDropzone')
    if (dz) {
      dz.ondragover = e => { e.preventDefault(); dz.classList.add('drag') }
      dz.ondragleave = () => dz.classList.remove('drag')
      dz.ondrop = e => {
        e.preventDefault(); dz.classList.remove('drag')
        if (e.dataTransfer?.files?.length) addFiles('work', e.dataTransfer.files)
      }
    }
    if (!pasteBound) {
      pasteBound = true
      document.addEventListener('paste', e => {
        if (window.App?.getView() !== 'drill' || !activeItem) return
        const files = []
        for (const it of (e.clipboardData?.items || [])) {
          if (it.type.startsWith('image/')) {
            const f = it.getAsFile()
            if (f) files.push(f)
          }
        }
        if (files.length) addFiles('work', files)
      })
    }
  }

  async function addFiles(target, fileList) {
    if (!fileList || !fileList.length) return
    const arr = target === 'ref' ? refImgs : workImgs
    for (const f of Array.from(fileList)) {
      if (!f.type.startsWith('image/')) continue
      if (arr.length >= 4) { window.App?.toast('最多同时附加 4 张照片'); break }
      try {
        arr.push(await compressFile(f))
      } catch (e) { window.App?.toast(e.message) }
    }
    window.App?.render()
  }

  async function captureFromLocalPdf(pageNum) {
    const pdfId = document.getElementById('drillPdfSel')?.value
    if (!pdfId) return window.App?.toast('请先在「本地教材 PDF」中导入解析册 PDF')
    try {
      window.App?.toast(`正在从本机 PDF 截取第 ${pageNum} 页…`)
      const blob = await window.StudyStore.getPdf(pdfId)
      if (!blob) return window.App?.toast('未在本机找到该 PDF 文件')
      const pdfjs = await import('../vendor/pdf.min.mjs')
      pdfjs.GlobalWorkerOptions.workerSrc = './vendor/pdf.worker.min.mjs'
      const doc = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise
      const safePage = Math.min(doc.numPages, Math.max(1, pageNum))
      const page = await doc.getPage(safePage)
      const vp = page.getViewport({ scale: 1.5 })
      const cv = document.createElement('canvas')
      cv.width = vp.width; cv.height = vp.height
      await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise
      refImgs.push(cv.toDataURL('image/jpeg', 0.86))
      window.App?.render()
      window.App?.toast(`已成功截取第 ${safePage} 页作为 AI 对照参考答案！`)
    } catch (e) {
      window.App?.toast('PDF 截页失败：' + (e.message || '请确认页码范围'))
    }
  }

  async function runAiGrade() {
    const cfg = window.StudyStore.loadAiConfig()
    if (!cfg.apiKey) {
      window.AiStudio.openConfigModal()
      window.App?.toast('请先填写你的 API Key，或使用「网页批改」')
      return
    }
    if (!workImgs.length && !workText.trim()) {
      return window.App?.toast('请先拍下你的手写解答照片，或输入文字解答')
    }

    const course = window.App?.getCourse()
    const sysPrompt = buildGraderPrompt(course, activeItem)
    const userParts = []
    if (refImgs.length) {
      userParts.push({ type: 'text', text: `以下前 ${refImgs.length} 张图片是本题的教材原题或解析册参考答案，请先仔细阅读作为批改标准：` })
      for (const u of refImgs) userParts.push({ type: 'image_url', image_url: { url: u } })
    }
    userParts.push({
      type: 'text',
      text: `以下是学生的手写解答${workImgs.length ? `（共 ${workImgs.length} 张照片）` : ''}${workText.trim() ? `及补充文字：\n${workText.trim()}` : ''}。请严格对照标准答案逐行批改并给出得分：`
    })
    for (const u of workImgs) userParts.push({ type: 'image_url', image_url: { url: u } })

    grading = true
    gradeResult = ''
    abortCtrl = new AbortController()
    window.App?.render()

    const box = document.getElementById('drillGradeBox')
    const endpoint = cfg.baseUrl.endsWith('/chat/completions') ? cfg.baseUrl : `${cfg.baseUrl}/chat/completions`

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
        body: JSON.stringify({
          model: cfg.model,
          stream: true,
          messages: [
            { role: 'system', content: sysPrompt },
            { role: 'user', content: (workImgs.length || refImgs.length) ? userParts : userParts[0].text }
          ]
        }),
        signal: abortCtrl.signal
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(`HTTP ${res.status}: ${err.error?.message || err.message || '批改请求失败'}`)
      }
      const ct = (res.headers.get('content-type') || '').toLowerCase()
      if (ct.includes('text/event-stream') && res.body) {
        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let buf = ''
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          buf += decoder.decode(value, { stream: true })
          const lines = buf.split('\n')
          buf = lines.pop() || ''
          for (const line of lines) {
            const tr = line.trim()
            if (!tr.startsWith('data:')) continue
            const p = tr.slice(5).trim()
            if (p === '[DONE]') continue
            try {
              const delta = JSON.parse(p).choices?.[0]?.delta?.content
              if (delta) {
                gradeResult += delta
                if (box) box.innerHTML = window.MathRender.renderRichText(gradeResult)
              }
            } catch {}
          }
        }
      } else {
        const j = await res.json()
        gradeResult = j.choices?.[0]?.message?.content || ''
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        gradeResult = `**批改请求失败**：${e.message}\n\n请确认已选择支持视觉识图的模型（如 \`qwen-vl-max\`、\`gpt-4o\`、\`gemini-2.5-flash\`）且网络连接正常。`
      }
    } finally {
      grading = false
      abortCtrl = null
      window.App?.render()
    }
  }

  async function launchWebGrade(providerKey) {
    const preset = window.AiStudio.PRESETS[providerKey] || window.AiStudio.PRESETS.openai
    const course = window.App?.getCourse()
    const prompt = buildGraderPrompt(course, activeItem) + (workText.trim() ? `\n\n【学生文字解答】\n${workText.trim()}` : '\n\n（我将立刻粘贴我的手写做题照片，请按上述标准批改）')
    try { await navigator.clipboard.writeText(prompt) } catch {}
    window.App?.toast('已复制含标准答案的批改提示词，在网页粘贴提示词与手写照片即可免费批改！')
    window.open(preset.webUrl, '_blank', 'noopener,noreferrer')
  }

  function markStatus(st) {
    if (!activeItem) return
    const cp = window.App?.getCourseProgress()
    cp.drillDone ??= {}
    cp.drillDone[activeItem.id] = st
    window.App?.save()
    window.App?.render()
    window.App?.toast(st === 'pass' ? '已标记本题通过！' : '已标记为需重做')
  }

  async function archiveWrong() {
    if (!activeItem) return
    const cp = window.App?.getCourseProgress()
    let imgId = ''
    if (workImgs.length) {
      imgId = 'img-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6)
      await window.StudyStore.putImage(imgId, workImgs[0]).catch(() => {})
    }
    cp.drillDone ??= {}
    cp.drillDone[activeItem.id] = 'retry'
    cp.mistakes.unshift({
      id: 'm-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      ch: activeItem.ch,
      q: activeItem.q,
      userAns: workText.trim() || (workImgs.length ? '见附带手写解答照片' : ''),
      ans: '见下方标准详解',
      explain: `### 📖 标准解答\n${activeItem.solution}${gradeResult ? `\n\n---\n### 🤖 AI 批改点评\n${gradeResult}` : ''}`,
      reason: '刷题批改错题',
      note: '',
      imgId,
      done: false,
      date: new Date().toLocaleDateString('zh-CN'),
      source: '刷题拍照批改'
    })
    window.App?.save()
    window.App?.toast('已连同手写照片与批改点评收入错题本！')
    window.App?.render()
  }

  function findListForCurrent() {
    const course = window.App?.getCourse()
    return tab === 'hw369' ? getHw369List(course) : getProblems(course)
  }

  return {
    renderHtml,
    mount,
    addFiles,
    captureFromLocalPdf,
    runAiGrade,
    launchWebGrade,
    markStatus,
    archiveWrong,
    setTab(t) { tab = t; activeItem = null; chFilter = -1; window.App?.render() },
    setChFilter(v) { chFilter = v; window.App?.render() },
    setStatusFilter(v) { statusFilter = v; window.App?.render() },
    setWorkText(t) { workText = t },
    abort() { abortCtrl?.abort() },
    clearWork() { workImgs = []; window.App?.render() },
    removeImg(target, idx) {
      if (target === 'ref') refImgs.splice(idx, 1)
      else workImgs.splice(idx, 1)
      window.App?.render()
    },
    previewDataUrl(target, idx) {
      const src = (target === 'ref' ? refImgs : workImgs)[idx]
      if (src) window.App?.openModal('高清原图预览', `<img src="${src}" style="width:100%;border-radius:12px">`)
    },
    openItem(id) {
      const course = window.App?.getCourse()
      const found = findListForCurrent().find(x => x.id === id)
      if (!found) return
      activeItem = { ...found, _courseId: course.id }
      workImgs = []
      refImgs = []
      workText = ''
      gradeResult = ''
      window.App?.render()
      window.scrollTo(0, 0)
    },
    stepItem(delta) {
      if (!activeItem) return
      const list = findListForCurrent()
      const idx = list.findIndex(x => x.id === activeItem.id)
      const next = list[idx + delta]
      if (!next) return window.App?.toast(delta > 0 ? '已经是最后一题了' : '已经是第一题了')
      this.openItem(next.id)
    },
    backToList() { activeItem = null; window.App?.render() },
    async importCustomBank(file) {
      if (!file) return
      try {
        const parsed = JSON.parse(await file.text())
        const arr = Array.isArray(parsed) ? parsed : parsed.problems
        if (!Array.isArray(arr) || !arr.length) throw new Error('JSON 需为题目数组（含 ch, q, solution）')
        const course = window.App?.getCourse()
        const existing = loadCustomBank()
        const normalized = arr.map((x, idx) => ({
          id: x.id || `custom-${Date.now()}-${idx}`,
          course: x.course || course.id,
          ch: Number.isInteger(x.ch) ? x.ch : 0,
          tag: x.tag || '自定义题库',
          diff: x.diff || '自建',
          q: String(x.q || ''),
          solution: String(x.solution || ''),
          rubric: String(x.rubric || '')
        })).filter(x => x.q)
        saveCustomBank([...normalized, ...existing])
        window.App?.render()
        window.App?.toast(`成功导入 ${normalized.length} 道本机私有题目！`)
      } catch (e) {
        window.App?.toast('题库导入失败：' + e.message)
      }
    }
  }
})()
