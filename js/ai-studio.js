window.AiStudio = (() => {
  const PRESETS = {
    openai: {
      name: 'OpenAI / ChatGPT（默认）',
      baseUrl: 'https://api.openai.com/v1',
      models: ['gpt-4o', 'gpt-4.1', 'gpt-4o-mini', 'o4-mini'],
      defaultModel: 'gpt-4o',
      chinaDirect: false,
      webUrl: 'https://chatgpt.com/',
      webLabel: '打开 ChatGPT 网页账号',
      hint: '支持高精度视觉识图（电路图、复杂数学公式）；中国大陆环境需自备可访问网络，或切换至通义千问 Qwen 直连。'
    },
    qwen: {
      name: '通义千问 Qwen（阿里云百炼 · 大陆直连推荐）',
      baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      models: ['qwen-vl-max', 'qwen-vl-plus', 'qwen2.5-vl-72b-instruct', 'qwen-max'],
      defaultModel: 'qwen-vl-max',
      chinaDirect: true,
      webUrl: 'https://tongyi.aliyun.com/',
      webLabel: '打开通义千问网页账号',
      hint: '中国大陆网络免代理直连、速度快且支持中文理工科视觉识题（阿里云百炼 API Key，格式 sk-...）。'
    },
    gemini: {
      name: 'Google Gemini（OpenAI 兼容接口）',
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
      models: ['gemini-2.5-flash', 'gemini-2.5-pro'],
      defaultModel: 'gemini-2.5-flash',
      chinaDirect: false,
      webUrl: 'https://gemini.google.com/',
      webLabel: '打开 Gemini 网页账号',
      hint: '支持原生多模态长推导与精准公式识别（使用 Google AI Studio API Key）。'
    },
    deepseek: {
      name: 'DeepSeek（中国大陆直连 · 文本强推理）',
      baseUrl: 'https://api.deepseek.com',
      models: ['deepseek-chat', 'deepseek-reasoner'],
      defaultModel: 'deepseek-chat',
      chinaDirect: true,
      webUrl: 'https://chat.deepseek.com/',
      webLabel: '打开 DeepSeek 网页版',
      hint: '中国大陆直连稳定；注意 DeepSeek 官方文本模型不支持直接传图片，适合文字题推导或粘贴 OCR 题干。'
    },
    glm: {
      name: '智谱 GLM-4V（中国大陆直连 · 视觉）',
      baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
      models: ['glm-4v-plus', 'glm-4v-flash'],
      defaultModel: 'glm-4v-plus',
      chinaDirect: true,
      webUrl: 'https://chatglm.cn/',
      webLabel: '打开智谱清言网页版',
      hint: '中国大陆直连稳定，支持拍照视觉识题。'
    },
    siliconflow: {
      name: '硅基流动 SiliconFlow（中国大陆直连 · 聚合）',
      baseUrl: 'https://api.siliconflow.cn/v1',
      models: ['Qwen/Qwen2.5-VL-72B-Instruct', 'Qwen/Qwen2.5-VL-7B-Instruct', 'deepseek-ai/DeepSeek-V3'],
      defaultModel: 'Qwen/Qwen2.5-VL-72B-Instruct',
      chinaDirect: true,
      webUrl: 'https://cloud.siliconflow.cn/',
      webLabel: '打开硅基流动控制台',
      hint: '中国大陆直连，一套 API Key 可调用 Qwen2.5-VL 与 DeepSeek 等开源大模型。'
    },
    custom: {
      name: '自定义 OpenAI 兼容接口',
      baseUrl: '',
      models: [],
      defaultModel: '',
      chinaDirect: true,
      webUrl: 'https://chatgpt.com/',
      webLabel: '打开 ChatGPT 网页版',
      hint: '可填写任意支持 /chat/completions 的兼容网关地址（如自建中转站、国内聚合 API 或本机 Ollama）。'
    }
  }

  let currentImgDataUrl = ''
  let currentMode = 'solve' // 'solve' | 'notes'
  let currentQuestionText = ''
  let currentResult = ''
  let targetChapter = 0
  let streaming = false
  let abortCtrl = null
  let pasteBound = false

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onerror = () => reject(new Error('读取图片失败'))
      reader.onload = () => {
        const img = new Image()
        img.onerror = () => reject(new Error('图片格式无法解析'))
        img.onload = () => {
          const maxSide = 1600
          let { width, height } = img
          if (width > maxSide || height > maxSide) {
            const ratio = maxSide / Math.max(width, height)
            width = Math.round(width * ratio)
            height = Math.round(height * ratio)
          }
          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, width, height)
          ctx.drawImage(img, 0, 0, width, height)
          resolve(canvas.toDataURL('image/jpeg', 0.86))
        }
        img.src = reader.result
      }
      reader.readAsDataURL(file)
    })
  }

  function buildSystemPrompt(course, chObj, mode) {
    const courseName = course?.name || '大学理工科课程'
    const chLabel = chObj ? `${chObj.num} ${chObj.title}` : '全部章节'
    if (mode === 'notes') {
      return `你是资深大学工科课程助教（当前课程：《${courseName}》，章节：${chLabel}）。
请根据用户上传的教材、PPT、板书照片或文字内容，提炼一份结构清晰、可直接用于期末复习的中文知识点笔记：
1. **核心概念与定义**（简洁准确）
2. **关键公式与定理**（所有数学公式必须使用规范 LaTeX：行内用 $...$，独立公式用 $$...$$）
3. **适用条件与物理/几何意义**
4. **高频考法与易错提醒**
若图片中有模糊或无法确认的电路连接/符号，请明确标注「需人工核对」，不得臆造。`
    }
    return `你是资深大学工科课程助教（当前课程：《${courseName}》，章节：${chLabel}）。
请识别用户上传的题目照片（或文字题目）并给出严谨、易懂的期末复习解析，严格按以下结构输出：
1. **题目还原**：准确转写已知条件与求解目标（公式用 LaTeX：$...$ 或 $$...$$）
2. **考点与所属章节**：指出考查的核心定理/方法
3. **分步推导与计算**：写出清晰公式、代入数值、保留量纲单位
4. **最终答案**：醒目标出
5. **易错点与复盘提醒**：指出最容易出错的符号、方向、边界或条件
若图片中电路连接、数值或符号不够清晰，请先指出待核对之处再求解。`
  }

  function renderHtml(course) {
    const cfg = window.StudyStore.loadAiConfig()
    const preset = PRESETS[cfg.provider] || PRESETS.openai
    const chapters = course?.chapters || []
    if (targetChapter >= chapters.length) targetChapter = 0
    const esc = window.MathRender.esc

    return `
      <section class="hero">
        <div class="bar">
          <div>
            <h1>📷 AI 拍照识题与知识点整理</h1>
            <p>支持手机拍照、相册选图、电脑截图粘贴（Ctrl+V）。默认接入 ChatGPT（OpenAI），可一键切换阿里云通义千问 Qwen（中国大陆直连稳定）、Google Gemini、DeepSeek 等大模型，也支持直接跳转网页版账号免费使用。</p>
          </div>
          <span class="tag" style="background:rgba(255,255,255,.18);color:#fff">${preset.chinaDirect ? '🇨🇳 大陆直连模型' : '🌐 国际模型'}</span>
        </div>
        <div class="tools">
          <button type="button" class="${currentMode === 'solve' ? 'hero-main' : ''}" onclick="window.AiStudio.setMode('solve')">🔍 拍照识题与分步解析</button>
          <button type="button" class="${currentMode === 'notes' ? 'hero-main' : ''}" onclick="window.AiStudio.setMode('notes')">📝 拍照整理知识点 / PPT</button>
          <button type="button" onclick="window.AiStudio.openConfigModal()">⚙️ 配置模型 / API Key</button>
        </div>
      </section>

      <div class="split">
        <section class="card">
          <div class="bar mb">
            <h3>1. 上传题目或知识点照片</h3>
            <div class="tools">
              <label for="aiChSelect"><small>归属章节：</small></label>
              <select id="aiChSelect" onchange="window.AiStudio.setChapter(+this.value)">
                ${chapters.map((c, i) => `<option value="${i}" ${i === targetChapter ? 'selected' : ''}>${esc(c.num)} ${esc(c.title)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div id="aiDropzone" class="dropzone" onclick="document.getElementById('aiFileGallery').click()">
            ${currentImgDataUrl
              ? `<img src="${currentImgDataUrl}" alt="待识别图片预览" class="preview-img"><div class="tools mt" style="justify-content:center" onclick="event.stopPropagation()">
                  <button type="button" onclick="document.getElementById('aiFileCam').click()">📷 重拍</button>
                  <button type="button" onclick="document.getElementById('aiFileGallery').click()">🖼️ 换一张</button>
                  <button type="button" class="danger" onclick="window.AiStudio.clearImg()">移除图片</button>
                </div>`
              : `<p style="font-size:16px;font-weight:600;margin-bottom:6px">点击选图、拖拽照片，或直接按 Ctrl+V 粘贴截图</p>
                 <p class="mut">自动在浏览器端压缩清晰上传，支持电路图、手写公式、教材与 PPT 照片</p>
                 <div class="tools mt" style="justify-content:center" onclick="event.stopPropagation()">
                   <button type="button" class="violet" onclick="document.getElementById('aiFileCam').click()">📷 手机拍照</button>
                   <button type="button" onclick="document.getElementById('aiFileGallery').click()">🖼️ 从相册 / 电脑选择</button>
                 </div>`
            }
          </div>
          <input id="aiFileCam" type="file" accept="image/*" capture="environment" style="display:none" onchange="window.AiStudio.handleFile(this.files[0]);this.value=''">
          <input id="aiFileGallery" type="file" accept="image/*" style="display:none" onchange="window.AiStudio.handleFile(this.files[0]);this.value=''">

          <div class="mt">
            <label for="aiText"><strong>补充文字题干或提问（可选，不传图也可直接文字提问）</strong></label>
            <textarea id="aiText" class="mt" placeholder="${currentMode === 'solve' ? '例如：请用节点电压法求解图示电路的电流 I，并说明受控源的处理方式…' : '例如：请整理这张 PPT 里的核心定理、证明思路和期末常考题型…'}" oninput="window.AiStudio.setText(this.value)">${esc(currentQuestionText)}</textarea>
          </div>

          <div class="tools mt">
            <button type="button" class="violet" id="aiRunBtn" ${streaming ? 'disabled' : ''} onclick="window.AiStudio.runAi()">
              ${streaming ? '⏳ 正在识别推导…' : `✨ 使用 ${esc(cfg.model || preset.defaultModel || 'API')} 识别解析`}
            </button>
            ${streaming ? `<button type="button" class="danger" onclick="window.AiStudio.abort()">停止生成</button>` : ''}
            <button type="button" onclick="window.AiStudio.saveOfflineOnly()">📦 不调 API，直接存图入库</button>
          </div>

          <div class="line mt">
            <div class="bar">
              <small><strong>没有 API Key？直接用你的网页账号登录（0 费用）：</strong></small>
            </div>
            <div class="tools mt">
              <button type="button" onclick="window.AiStudio.launchWebAccount('openai')">🌐 ChatGPT 网页账号</button>
              <button type="button" onclick="window.AiStudio.launchWebAccount('qwen')">🇨🇳 通义千问网页版（大陆直连）</button>
              <button type="button" onclick="window.AiStudio.launchWebAccount('gemini')">✨ Gemini 网页账号</button>
              <button type="button" onclick="window.AiStudio.openPasteModal()">📋 粘贴网页版回答入库</button>
            </div>
            <small class="mut" style="display:block;margin-top:6px">点击网页账号按钮会自动复制带章节与 LaTeX 格式要求的提示词，在官网粘贴截图与提示词后，可将回答贴回本站渲染公式并存入错题本/笔记。</small>
          </div>
        </section>

        <section class="card">
          <div class="bar mb">
            <h3>2. 解析结果与一键归档</h3>
            <span class="tag ${cfg.apiKey ? 'good' : 'warn'}">${cfg.apiKey ? `${esc(preset.name.split('（')[0])} · 已配置 Key` : '未填 API Key（支持网页账号/离线存图）'}</span>
          </div>
          <div id="aiResultBox" class="ai-output">
            ${currentResult
              ? window.MathRender.renderRichText(currentResult)
              : `<p class="mut">识别结果将在此实时流式展示，并自动使用 KaTeX 渲染全部数学公式。</p>
                 <p class="mut">当前快速切换推荐：</p>
                 <div class="tools mt">
                   <button type="button" onclick="window.AiStudio.quickSwitch('openai')">ChatGPT (gpt-4o)</button>
                   <button type="button" onclick="window.AiStudio.quickSwitch('qwen')">🇨🇳 阿里云通义千问 (qwen-vl-max)</button>
                   <button type="button" onclick="window.AiStudio.quickSwitch('gemini')">Gemini (2.5 Flash)</button>
                 </div>`
            }
          </div>
          <div class="tools mt">
            <button type="button" class="primary" ${currentResult || currentImgDataUrl ? '' : 'disabled'} onclick="window.AiStudio.archiveToMistakes()">🔖 一键收入错题本</button>
            <button type="button" ${currentResult || currentImgDataUrl ? '' : 'disabled'} onclick="window.AiStudio.archiveToNotes()">📓 一键追加到本章笔记</button>
            <button type="button" ${currentResult ? '' : 'disabled'} onclick="window.AiStudio.copyResult()">📋 复制 Markdown</button>
          </div>
        </section>
      </div>

      ${renderHistoryHtml(course)}
    `
  }

  function renderHistoryHtml(course) {
    const state = window.App?.getState()
    const items = (state?.aiHistory || []).filter(h => h.course === course.id).slice(0, 6)
    if (!items.length) return ''
    const esc = window.MathRender.esc
    return `
      <section class="card">
        <div class="bar mb">
          <h3>最近识别记录（本课程）</h3>
          <small>仅保存在本机浏览器</small>
        </div>
        <div class="grid-auto">
          ${items.map(item => `
            <div class="sec-item">
              <div class="bar">
                <span class="tag violet">${item.mode === 'notes' ? '知识点整理' : '识题解析'}</span>
                <small>${esc(item.date)} · ${esc(item.provider || '')}</small>
              </div>
              <p class="mt" style="font-size:13.5px">${esc((item.prompt || '图片识别').slice(0, 80))}</p>
              <div class="tools">
                <button type="button" onclick="window.AiStudio.loadHistory('${esc(item.id)}')">查看完整解析</button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>`
  }

  function mount() {
    const dz = document.getElementById('aiDropzone')
    if (dz) {
      dz.ondragover = e => { e.preventDefault(); dz.classList.add('drag') }
      dz.ondragleave = () => dz.classList.remove('drag')
      dz.ondrop = e => {
        e.preventDefault()
        dz.classList.remove('drag')
        const f = e.dataTransfer?.files?.[0]
        if (f && f.type.startsWith('image/')) handleFile(f)
      }
    }
    if (!pasteBound) {
      pasteBound = true
      document.addEventListener('paste', e => {
        if (window.App?.getView() !== 'ai') return
        const items = e.clipboardData?.items || []
        for (const it of items) {
          if (it.type.startsWith('image/')) {
            const f = it.getAsFile()
            if (f) { handleFile(f); break }
          }
        }
      })
    }
  }

  async function handleFile(file) {
    if (!file) return
    try {
      window.App?.toast('正在压缩优化图片…')
      currentImgDataUrl = await compressImage(file)
      window.App?.render()
      window.App?.toast('图片已就绪，可直接识别或离线存图')
    } catch (e) {
      window.App?.toast(e.message || '图片处理失败')
    }
  }

  function openConfigModal() {
    const cfg = window.StudyStore.loadAiConfig()
    const esc = window.MathRender.esc
    const preset = PRESETS[cfg.provider] || PRESETS.openai
    window.App?.openModal('配置大模型 API（仅存于本机浏览器）', `
      <p class="mut">你的 API Key 仅保存在本机 <code>localStorage</code>，直接从浏览器请求对应官方接口，绝不上传至任何第三方服务器，也不会随备份文件导出。</p>
      <div class="line">
        <label><strong>服务商预设</strong></label>
        <select id="cfgProvider" style="width:100%;margin-top:6px" onchange="window.AiStudio.onProviderChange(this.value)">
          ${Object.entries(PRESETS).map(([k, v]) => `<option value="${k}" ${cfg.provider === k ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}
        </select>
        <small id="cfgHint" class="mut" style="display:block;margin-top:6px">${esc(preset.hint)}</small>
      </div>
      <div class="line">
        <label><strong>Base URL（OpenAI 兼容接口地址）</strong></label>
        <input id="cfgBaseUrl" style="width:100%;margin-top:6px" value="${esc(cfg.baseUrl)}" placeholder="https://dashscope.aliyuncs.com/compatible-mode/v1">
      </div>
      <div class="line">
        <label><strong>模型名称（支持手填任意新模型）</strong></label>
        <input id="cfgModel" list="cfgModelList" style="width:100%;margin-top:6px" value="${esc(cfg.model)}" placeholder="gpt-4o / qwen-vl-max / gemini-2.5-flash">
        <datalist id="cfgModelList">
          ${(preset.models || []).map(m => `<option value="${esc(m)}">`).join('')}
        </datalist>
      </div>
      <div class="line">
        <label><strong>API Key</strong></label>
        <input id="cfgKey" type="password" autocomplete="off" style="width:100%;margin-top:6px" value="${esc(cfg.apiKey)}" placeholder="sk-... / AIza...">
      </div>
      <div class="tools mt">
        <button type="button" class="primary" onclick="window.AiStudio.saveConfigFromModal()">保存配置</button>
        <button type="button" onclick="window.AiStudio.testConnection()">🔌 测试接口连通性</button>
        <button type="button" class="danger" onclick="window.AiStudio.clearApiKey()">清除本机 Key</button>
      </div>
      <div id="cfgTestStatus" class="mut mt"></div>
    `)
  }

  function onProviderChange(provider) {
    const p = PRESETS[provider] || PRESETS.custom
    const urlEl = document.getElementById('cfgBaseUrl')
    const modEl = document.getElementById('cfgModel')
    const listEl = document.getElementById('cfgModelList')
    const hintEl = document.getElementById('cfgHint')
    if (urlEl && p.baseUrl) urlEl.value = p.baseUrl
    if (modEl && p.defaultModel) modEl.value = p.defaultModel
    if (listEl) listEl.innerHTML = (p.models || []).map(m => `<option value="${window.MathRender.esc(m)}">`).join('')
    if (hintEl) hintEl.textContent = p.hint
  }

  function saveConfigFromModal() {
    const cfg = {
      provider: document.getElementById('cfgProvider')?.value || 'openai',
      baseUrl: (document.getElementById('cfgBaseUrl')?.value || '').trim().replace(/\/+$/, ''),
      model: (document.getElementById('cfgModel')?.value || '').trim(),
      apiKey: (document.getElementById('cfgKey')?.value || '').trim()
    }
    window.StudyStore.saveAiConfig(cfg)
    window.App?.closeModal()
    window.App?.render()
    window.App?.toast('大模型配置已保存到本机')
  }

  function clearApiKey() {
    const cfg = window.StudyStore.loadAiConfig()
    cfg.apiKey = ''
    window.StudyStore.saveAiConfig(cfg)
    const kEl = document.getElementById('cfgKey')
    if (kEl) kEl.value = ''
    window.App?.toast('已清除本机 API Key')
  }

  async function testConnection() {
    const status = document.getElementById('cfgTestStatus')
    const baseUrl = (document.getElementById('cfgBaseUrl')?.value || '').trim().replace(/\/+$/, '')
    const model = (document.getElementById('cfgModel')?.value || '').trim()
    const apiKey = (document.getElementById('cfgKey')?.value || '').trim()
    if (!baseUrl || !model || !apiKey) {
      if (status) status.textContent = '请先填写 Base URL、模型名称与 API Key。'
      return
    }
    if (status) status.textContent = '正在测试接口连通性…'
    try {
      const endpoint = baseUrl.endsWith('/chat/completions') ? baseUrl : `${baseUrl}/chat/completions`
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model, messages: [{ role: 'user', content: '请只回复 OK' }], max_tokens: 16 }),
        signal: AbortSignal.timeout(15000)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (status) status.textContent = `连接失败（HTTP ${res.status}）：${data.error?.message || data.message || '请检查 Key、余额或网络'}`
        return
      }
      const reply = data.choices?.[0]?.message?.content || 'OK'
      if (status) status.textContent = `✅ 连接成功！模型响应：${reply}`
    } catch (e) {
      if (status) status.textContent = `网络错误：${e.message}（若在中国大陆环境，建议选用阿里云通义千问 Qwen / DeepSeek / 智谱 / 硅基流动）`
    }
  }

  async function runAi() {
    const cfg = window.StudyStore.loadAiConfig()
    if (!cfg.apiKey) {
      openConfigModal()
      window.App?.toast('请先填写你的 API Key，或使用下方「网页账号」入口')
      return
    }
    if (!currentImgDataUrl && !currentQuestionText.trim()) {
      window.App?.toast('请先拍照/上传图片，或输入文字题目')
      return
    }
    const course = window.App?.getCourse()
    const chObj = course?.chapters?.[targetChapter]
    const systemPrompt = buildSystemPrompt(course, chObj, currentMode)

    const userContent = []
    if (currentQuestionText.trim()) {
      userContent.push({ type: 'text', text: currentQuestionText.trim() })
    } else {
      userContent.push({
        type: 'text',
        text: currentMode === 'notes' ? '请识别图片内容并整理成结构化期末复习知识点笔记。' : '请识别图片中的题目并给出详细分步解析与最终答案。'
      })
    }
    if (currentImgDataUrl) {
      userContent.push({ type: 'image_url', image_url: { url: currentImgDataUrl } })
    }

    streaming = true
    currentResult = ''
    abortCtrl = new AbortController()
    window.App?.render()

    const box = document.getElementById('aiResultBox')
    const endpoint = cfg.baseUrl.endsWith('/chat/completions') ? cfg.baseUrl : `${cfg.baseUrl}/chat/completions`

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
        body: JSON.stringify({
          model: cfg.model,
          stream: true,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: currentImgDataUrl ? userContent : userContent[0].text }
          ]
        }),
        signal: abortCtrl.signal
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(`HTTP ${res.status}: ${err.error?.message || err.message || '请求被拒绝'}`)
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
            const trimmed = line.trim()
            if (!trimmed.startsWith('data:')) continue
            const payload = trimmed.slice(5).trim()
            if (payload === '[DONE]') continue
            try {
              const json = JSON.parse(payload)
              const delta = json.choices?.[0]?.delta?.content
              if (delta) {
                currentResult += delta
                if (box) box.innerHTML = window.MathRender.renderRichText(currentResult)
              }
            } catch {}
          }
        }
      } else {
        const json = await res.json()
        currentResult = json.choices?.[0]?.message?.content || ''
      }

      if (currentResult) {
        let imgId = ''
        if (currentImgDataUrl) {
          imgId = 'img-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7)
          await window.StudyStore.putImage(imgId, currentImgDataUrl).catch(() => {})
        }
        const st = window.App?.getState()
        if (st) {
          st.aiHistory.unshift({
            id: 'ai-' + Date.now(),
            course: course.id,
            ch: targetChapter,
            mode: currentMode,
            imgId,
            prompt: currentQuestionText.trim() || (currentMode === 'notes' ? '图片知识点整理' : '图片题目解析'),
            result: currentResult,
            provider: cfg.model || cfg.provider,
            date: new Date().toLocaleString('zh-CN', { hour12: false })
          })
          st.aiHistory = st.aiHistory.slice(0, 30)
          window.App?.save()
        }
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        currentResult = `**请求失败**：${e.message}\n\n排查建议：\n- 核对 API Key 是否有效且模型名称支持视觉识图（如 \`qwen-vl-max\`、\`gpt-4o\`、\`gemini-2.5-flash\`）。\n- 中国大陆网络下请优先选用 **通义千问 Qwen（阿里云百炼）** 或 **智谱 / 硅基流动**。`
      }
    } finally {
      streaming = false
      abortCtrl = null
      window.App?.render()
    }
  }

  async function launchWebAccount(providerKey) {
    const preset = PRESETS[providerKey] || PRESETS.openai
    const course = window.App?.getCourse()
    const chObj = course?.chapters?.[targetChapter]
    const prompt = buildSystemPrompt(course, chObj, currentMode) + (currentQuestionText.trim() ? `\n\n用户补充题目/问题：\n${currentQuestionText.trim()}` : '')
    try {
      await navigator.clipboard.writeText(prompt)
      window.App?.toast(`已复制标准提示词，即将打开 ${preset.name.split('（')[0]} 网页版`)
    } catch {
      window.App?.toast(`即将打开 ${preset.name.split('（')[0]} 网页版`)
    }
    window.open(preset.webUrl, '_blank', 'noopener,noreferrer')
  }

  function openPasteModal() {
    window.App?.openModal('粘贴 ChatGPT / 通义千问 / Gemini 网页版回答', `
      <p class="mut">将你在网页版大模型中获得的解析复制粘贴到下方，点击确定后立即渲染 LaTeX 公式，并支持一键收入错题本或章节笔记。</p>
      <textarea id="pasteAiInput" rows="10" placeholder="粘贴大模型回答（支持 Markdown 与 $...$ / $$...$$ 公式）…"></textarea>
      <div class="tools mt">
        <button type="button" class="primary" onclick="window.AiStudio.applyPastedResult()">渲染并载入</button>
      </div>
    `)
  }

  function applyPastedResult() {
    const val = (document.getElementById('pasteAiInput')?.value || '').trim()
    if (!val) return window.App?.toast('内容为空')
    currentResult = val
    window.App?.closeModal()
    window.App?.render()
    window.App?.toast('已载入并渲染公式，可点击「一键收入错题本」或「追加到笔记」')
  }

  async function persistCurrentImg() {
    if (!currentImgDataUrl) return ''
    const imgId = 'img-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7)
    await window.StudyStore.putImage(imgId, currentImgDataUrl)
    return imgId
  }

  async function archiveToMistakes() {
    const course = window.App?.getCourse()
    const cp = window.App?.getCourseProgress()
    if (!course || !cp) return
    const imgId = await persistCurrentImg().catch(() => '')
    cp.mistakes.unshift({
      id: 'm-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      ch: targetChapter,
      q: currentQuestionText.trim() || `拍照收录题目（${course.chapters[targetChapter]?.num || ''} ${course.chapters[targetChapter]?.title || ''}）`,
      userAns: '',
      ans: '',
      explain: currentResult || '（离线拍照收录，尚未填写解析）',
      reason: '拍照收录',
      note: '',
      imgId,
      done: false,
      date: new Date().toLocaleDateString('zh-CN'),
      source: 'AI 拍照识题'
    })
    window.App?.save()
    window.App?.toast('已收入当前课程错题本！')
  }

  async function archiveToNotes() {
    const cp = window.App?.getCourseProgress()
    if (!cp) return
    const imgId = await persistCurrentImg().catch(() => '')
    const stamp = new Date().toLocaleString('zh-CN', { hour12: false })
    const block = `\n\n---\n### 📷 拍照整理（${stamp}）\n${imgId ? `[photo:${imgId}]\n` : ''}${currentQuestionText.trim() ? `> ${currentQuestionText.trim()}\n\n` : ''}${currentResult || '（已保存原图）'}`
    cp.notes[targetChapter] = ((cp.notes[targetChapter] || '') + block).trim()
    window.App?.save()
    window.App?.toast('已追加到对应章节学习笔记！')
  }

  async function saveOfflineOnly() {
    if (!currentImgDataUrl && !currentQuestionText.trim()) {
      return window.App?.toast('请先拍照或输入内容')
    }
    if (currentMode === 'notes') await archiveToNotes()
    else await archiveToMistakes()
  }

  return {
    PRESETS,
    renderHtml,
    mount,
    handleFile,
    setMode(m) { currentMode = m; window.App?.render() },
    setChapter(ch) { targetChapter = ch },
    setText(t) { currentQuestionText = t },
    clearImg() { currentImgDataUrl = ''; window.App?.render() },
    quickSwitch(provider) {
      const cfg = window.StudyStore.loadAiConfig()
      const p = PRESETS[provider]
      if (!p) return
      cfg.provider = provider
      cfg.baseUrl = p.baseUrl
      cfg.model = p.defaultModel
      window.StudyStore.saveAiConfig(cfg)
      openConfigModal()
    },
    openConfigModal,
    onProviderChange,
    saveConfigFromModal,
    clearApiKey,
    testConnection,
    runAi,
    abort() { abortCtrl?.abort() },
    launchWebAccount,
    openPasteModal,
    applyPastedResult,
    archiveToMistakes,
    archiveToNotes,
    saveOfflineOnly,
    async copyResult() {
      try { await navigator.clipboard.writeText(currentResult); window.App?.toast('已复制解析内容') } catch {}
    },
    async loadHistory(id) {
      const st = window.App?.getState()
      const item = st?.aiHistory?.find(x => x.id === id)
      if (!item) return
      currentMode = item.mode
      targetChapter = item.ch || 0
      currentQuestionText = item.prompt || ''
      currentResult = item.result || ''
      currentImgDataUrl = item.imgId ? (await window.StudyStore.getImage(item.imgId).catch(() => '')) || '' : ''
      window.App?.render()
    }
  }
})()
