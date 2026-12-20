window.PdfReader = (() => {
  let engine = null
  let currentPdf = null
  let currentId = ''
  let pageNum = 1
  let scale = 1.15
  let dualMode = false
  let renderSeq = 0

  async function ensureEngine() {
    if (!engine) {
      engine = await import('../vendor/pdf.min.mjs')
      engine.GlobalWorkerOptions.workerSrc = './vendor/pdf.worker.min.mjs'
    }
    return engine
  }

  function renderHtml() {
    const state = window.App?.getState()
    const pdfs = state?.pdfs || []
    const esc = window.MathRender.esc
    const active = pdfs.find(p => p.id === currentId) || pdfs[0] || null
    if (active && currentId !== active.id) {
      currentId = active.id
      pageNum = active.lastPage || 1
    }

    return `
      <section class="card">
        <div class="bar mb">
          <div>
            <h2>📖 本地电子教材 / PPT PDF 阅读器</h2>
            <small>所有导入的 PDF 教材、习题册与课程 PPT 均保存在本机 IndexedDB，完全离线可用，绝不上传至服务器。</small>
          </div>
          <div class="tools">
            <button type="button" class="primary" onclick="document.getElementById('pdfImportInput').click()">＋ 导入本地 PDF</button>
            <input id="pdfImportInput" type="file" accept="application/pdf,.pdf" style="display:none" onchange="window.PdfReader.importFile(this.files[0]);this.value=''">
          </div>
        </div>

        ${pdfs.length ? `
          <div class="tools mb">
            <select aria-label="选择教材" onchange="window.PdfReader.selectPdf(this.value)">
              ${pdfs.map(p => `<option value="${esc(p.id)}" ${active && p.id === active.id ? 'selected' : ''}>${esc(p.name)}（${p.pages} 页）</option>`).join('')}
            </select>
            <button type="button" onclick="window.PdfReader.turn(-1)">上一页</button>
            <span id="pdfPageInfo" class="tag neutral">${pageNum} / ${active?.pages || 1}</span>
            <input id="pdfJumpInput" class="thin" type="number" min="1" max="${active?.pages || 1}" value="${pageNum}" onchange="window.PdfReader.jump(+this.value)">
            <button type="button" onclick="window.PdfReader.turn(1)">下一页</button>
            <button type="button" onclick="window.PdfReader.zoom(-0.15)">缩小</button>
            <button type="button" onclick="window.PdfReader.zoom(0.15)">放大</button>
            <button type="button" onclick="window.PdfReader.toggleDual()">${dualMode ? '切换单页' : '切换双页'}</button>
            <button type="button" onclick="window.PdfReader.toggleBookmark()">🔖 书签</button>
            <button type="button" class="danger" onclick="window.PdfReader.removeCurrent()">删除此书</button>
          </div>
          <div class="tools mb">
            <input id="pdfSearchInput" class="fill" placeholder="在当前 PDF 内全文检索关键词（如：戴维宁、留数、Cauchy）…">
            <button type="button" onclick="window.PdfReader.searchText()">🔍 全文检索</button>
          </div>
          <div id="pdfSearchRes"></div>
          <div class="split mt">
            <div class="paper" id="pdfStage"><p class="mut">正在加载教材页面…</p></div>
            <div>
              <div class="card" style="box-shadow:none">
                <h3>第 <span id="pdfNotePage">${pageNum}</span> 页批注</h3>
                <textarea id="pdfNoteArea" placeholder="记录本页要点或公式（支持 $...$）…" oninput="window.PdfReader.savePageNote(this.value)">${esc(active?.annotations?.[pageNum] || '')}</textarea>
                ${(active?.bookmarks?.length) ? `
                  <div class="mt">
                    <small><strong>已保存书签：</strong></small>
                    <div class="tools mt">
                      ${active.bookmarks.map(b => `<button type="button" onclick="window.PdfReader.jump(${b})">p.${b}</button>`).join('')}
                    </div>
                  </div>` : ''}
              </div>
            </div>
          </div>
        ` : `
          <div class="dropzone" onclick="document.getElementById('pdfImportInput').click()">
            <p style="font-size:16px;font-weight:600;margin-bottom:6px">尚未导入本地 PDF 教材或 PPT</p>
            <p class="mut">点击此处导入你的《电路》第五/六版教材、习题详解、历年真题或复变函数课件 PDF（PPT 可在 PowerPoint/WPS 中另存为 PDF 后导入）。</p>
            <p class="mut">本应用为开源公开版，不内置版权教材原件；你导入的 PDF 仅存在你自己的设备本地，随时离线阅读与检索。</p>
          </div>
        `}
      </section>`
  }

  async function mount() {
    const state = window.App?.getState()
    if (!state?.pdfs?.length || !currentId) return
    await openAndPaint()
  }

  async function importFile(file) {
    if (!file) return
    try {
      window.App?.toast('正在解析 PDF 教材…')
      const pdfjs = await ensureEngine()
      const buf = new Uint8Array(await file.arrayBuffer())
      const doc = await pdfjs.getDocument({ data: buf }).promise
      const id = 'pdf-' + Date.now()
      await window.StudyStore.putPdf(id, new Blob([buf], { type: 'application/pdf' }))
      const st = window.App?.getState()
      st.pdfs.unshift({
        id,
        name: file.name,
        course: st.course,
        pages: doc.numPages,
        lastPage: 1,
        bookmarks: [],
        annotations: {}
      })
      currentId = id
      currentPdf = doc
      pageNum = 1
      window.App?.save()
      window.App?.render()
      window.App?.toast(`已导入《${file.name}》（共 ${doc.numPages} 页）`)
    } catch (e) {
      window.App?.toast('PDF 解析失败：' + (e.message || '请确认文件未损坏'))
    }
  }

  async function openAndPaint() {
    const stage = document.getElementById('pdfStage')
    if (!stage) return
    const seq = ++renderSeq
    try {
      if (!currentPdf || currentPdf._hubId !== currentId) {
        const blob = await window.StudyStore.getPdf(currentId)
        if (!blob) { stage.innerHTML = '<p class="mut">未在本机找到该 PDF 文件。</p>'; return }
        const pdfjs = await ensureEngine()
        const doc = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise
        doc._hubId = currentId
        currentPdf = doc
      }
      if (seq !== renderSeq) return
      const pagesToRender = dualMode && pageNum < currentPdf.numPages ? [pageNum, pageNum + 1] : [pageNum]
      stage.innerHTML = ''
      for (const p of pagesToRender) {
        const page = await currentPdf.getPage(p)
        if (seq !== renderSeq) return
        const viewport = page.getViewport({ scale })
        const canvas = document.createElement('canvas')
        canvas.width = viewport.width
        canvas.height = viewport.height
        stage.appendChild(canvas)
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
      }
      const st = window.App?.getState()
      const meta = st?.pdfs?.find(x => x.id === currentId)
      if (meta) {
        meta.lastPage = pageNum
        window.App?.save()
        const info = document.getElementById('pdfPageInfo')
        const jmp = document.getElementById('pdfJumpInput')
        const np = document.getElementById('pdfNotePage')
        const na = document.getElementById('pdfNoteArea')
        if (info) info.textContent = `${pageNum} / ${meta.pages}`
        if (jmp) jmp.value = pageNum
        if (np) np.textContent = pageNum
        if (na) na.value = meta.annotations?.[pageNum] || ''
      }
    } catch (e) {
      stage.innerHTML = `<p class="mut">渲染失败：${window.MathRender.esc(e.message)}</p>`
    }
  }

  return {
    renderHtml,
    mount,
    importFile,
    selectPdf(id) {
      const st = window.App?.getState()
      const meta = st?.pdfs?.find(x => x.id === id)
      currentId = id
      currentPdf = null
      pageNum = meta?.lastPage || 1
      window.App?.render()
    },
    jump(p) {
      const st = window.App?.getState()
      const meta = st?.pdfs?.find(x => x.id === currentId)
      if (!meta) return
      pageNum = Math.min(meta.pages, Math.max(1, Number(p) || 1))
      openAndPaint()
    },
    turn(delta) {
      const step = dualMode ? delta * 2 : delta
      this.jump(pageNum + step)
    },
    zoom(d) {
      scale = Math.min(2.6, Math.max(0.6, +(scale + d).toFixed(2)))
      openAndPaint()
    },
    toggleDual() { dualMode = !dualMode; window.App?.render() },
    toggleBookmark() {
      const st = window.App?.getState()
      const meta = st?.pdfs?.find(x => x.id === currentId)
      if (!meta) return
      meta.bookmarks ??= []
      const idx = meta.bookmarks.indexOf(pageNum)
      if (idx >= 0) meta.bookmarks.splice(idx, 1)
      else { meta.bookmarks.push(pageNum); meta.bookmarks.sort((a, b) => a - b) }
      window.App?.save()
      window.App?.render()
    },
    savePageNote(text) {
      const st = window.App?.getState()
      const meta = st?.pdfs?.find(x => x.id === currentId)
      if (!meta) return
      meta.annotations ??= {}
      meta.annotations[pageNum] = text
      window.App?.save()
    },
    async searchText() {
      const q = (document.getElementById('pdfSearchInput')?.value || '').trim().toLowerCase()
      const box = document.getElementById('pdfSearchRes')
      if (!q || !currentPdf || !box) return
      box.innerHTML = '<small class="mut">正在检索全文…</small>'
      const hits = []
      const limit = Math.min(currentPdf.numPages, 250)
      for (let p = 1; p <= limit && hits.length < 24; p++) {
        const page = await currentPdf.getPage(p)
        const content = await page.getTextContent()
        const text = content.items.map(i => i.str).join('')
        const idx = text.toLowerCase().indexOf(q)
        if (idx >= 0) {
          hits.push({ p, snippet: text.slice(Math.max(0, idx - 18), idx + 42) })
        }
      }
      box.innerHTML = hits.length
        ? `<div class="sec-item"><small>找到 ${hits.length} 处匹配（前 ${limit} 页）：</small><div class="tools mt">${hits.map(h => `<button type="button" onclick="window.PdfReader.jump(${h.p})">p.${h.p}: ${window.MathRender.esc(h.snippet.slice(0, 26))}</button>`).join('')}</div></div>`
        : '<small class="mut">未找到匹配文字（若为扫描版 PDF 请使用 AI 拍照识别或带文字层 PDF）。</small>'
    },
    async removeCurrent() {
      const st = window.App?.getState()
      const meta = st?.pdfs?.find(x => x.id === currentId)
      if (!meta || !confirm(`确定从本机移除《${meta.name}》？`)) return
      await window.StudyStore.deletePdf(currentId).catch(() => {})
      st.pdfs = st.pdfs.filter(x => x.id !== currentId)
      currentId = st.pdfs[0]?.id || ''
      currentPdf = null
      window.App?.save()
      window.App?.render()
    }
  }
})()
