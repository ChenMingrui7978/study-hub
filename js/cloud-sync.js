window.CloudSync = (() => {
  const CFG_KEY = 'study-hub-cloud-sync-cfg-v1'
  const META_KEY = 'study-hub-cloud-sync-meta-v1'
  const GIST_FILENAME = 'study-hub-progress.json'

  const defaultCfg = () => ({
    mode: 'off', // 'off' | 'gist' | 'custom'
    githubToken: '',
    gistId: '',
    endpoint: '',
    authToken: '',
    includeNotes: false // default false: only sync structured progress flags; opt-in to sync text notes & mistakes
  })

  let status = 'off' // 'off' | 'idle' | 'syncing' | 'synced' | 'offline' | 'conflict' | 'error'
  let statusText = '仅本机保存'
  let lastError = ''
  let pendingRemote = null // { rev, payloadStr, data }
  let busy = false
  let debounceTimer = null
  let autoBound = false

  function loadCfg() {
    const base = defaultCfg()
    try {
      const raw = JSON.parse(localStorage.getItem(CFG_KEY) || '{}')
      if (raw && typeof raw === 'object') Object.assign(base, raw)
    } catch {}
    return base
  }

  function saveCfg(cfg) {
    try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)) } catch {}
  }

  function loadMeta() {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || '{}')
      return { rev: Number(m.rev || 0), base: String(m.base || ''), lastSync: String(m.lastSync || '') }
    } catch {
      return { rev: 0, base: '', lastSync: '' }
    }
  }

  function saveMeta(meta) {
    try { localStorage.setItem(META_KEY, JSON.stringify(meta)) } catch {}
  }

  function formatNow() {
    return new Date().toLocaleTimeString('zh-CN', { hour12: false })
  }

  function extractPayload(state, includeNotes) {
    const out = {}
    const courses = state?.courses || {}
    for (const cid of Object.keys(courses).sort()) {
      const cp = courses[cid]
      if (!cp || typeof cp !== 'object') continue
      const entry = {
        secDone: cp.secDone || {},
        topicDone: cp.topicDone || {},
        fav: cp.fav || {},
        weak: cp.weak || {},
        chLevel: cp.chLevel || {},
        chPassed: cp.chPassed || {},
        drillDone: cp.drillDone || {},
        scope: cp.scope || {},
        lastCh: Number(cp.lastCh || 0),
        target: Number(cp.target || 85)
      }
      if (includeNotes) {
        entry.examDate = cp.examDate || ''
        entry.notes = cp.notes || {}
        // Sync text mistake entries (local binary images stay in IndexedDB on each device)
        entry.mistakes = (cp.mistakes || []).slice(0, 120).map(m => ({
          id: m.id, ch: m.ch, q: m.q, userAns: m.userAns, ans: m.ans,
          explain: m.explain, reason: m.reason, note: m.note, done: Boolean(m.done),
          date: m.date, source: m.source
        }))
      }
      out[cid] = entry
    }
    const customCourses = window.StudyStore?.loadCustomCourses?.() || []
    let customDrill = []
    try { customDrill = JSON.parse(localStorage.getItem('study-hub-custom-drill-v1') || '[]') } catch {}
    return {
      schema: 2,
      courses: out,
      ...(includeNotes ? {
        customCourses: customCourses.slice(0, 20),
        customDrill: Array.isArray(customDrill) ? customDrill.slice(0, 300) : []
      } : {})
    }
  }

  function applyRemotePayload(state, remoteData, includeNotes) {
    if (!remoteData || typeof remoteData !== 'object' || !remoteData.courses) return
    if (!state.courses) state.courses = {}
    for (const [cid, entry] of Object.entries(remoteData.courses)) {
      const cur = window.StudyStore.ensureCourse(state, cid)
      cur.secDone = entry.secDone || {}
      cur.topicDone = entry.topicDone || {}
      cur.fav = entry.fav || {}
      cur.weak = entry.weak || {}
      cur.chLevel = entry.chLevel || {}
      cur.chPassed = entry.chPassed || {}
      cur.drillDone = entry.drillDone || {}
      cur.scope = entry.scope || {}
      if (Number.isInteger(entry.lastCh)) cur.lastCh = entry.lastCh
      if (Number.isInteger(entry.target)) cur.target = entry.target
      if (includeNotes) {
        if (typeof entry.examDate === 'string') cur.examDate = entry.examDate
        if (entry.notes && typeof entry.notes === 'object') cur.notes = { ...cur.notes, ...entry.notes }
        if (Array.isArray(entry.mistakes)) {
          // Preserve local imgId attachments when merging mistakes by id
          const localById = new Map((cur.mistakes || []).map(m => [m.id, m]))
          cur.mistakes = entry.mistakes.map(rm => ({ ...rm, imgId: localById.get(rm.id)?.imgId || '' }))
        }
      }
    }
    // Sync user-uploaded & AI-organized custom courses / custom drill problems when opt-in enabled
    if (includeNotes) {
      if (Array.isArray(remoteData.customCourses) && remoteData.customCourses.length) {
        const localMap = new Map((window.StudyStore.loadCustomCourses() || []).map(c => [c.id, c]))
        for (const rc of remoteData.customCourses) {
          if (rc?.id && rc?.name) {
            localMap.set(rc.id, rc)
            try { window.StudyCourses?.register?.(rc) } catch {}
          }
        }
        window.StudyStore.saveCustomCourses([...localMap.values()])
      }
      if (Array.isArray(remoteData.customDrill) && remoteData.customDrill.length) {
        let localDrill = []
        try { localDrill = JSON.parse(localStorage.getItem('study-hub-custom-drill-v1') || '[]') } catch {}
        const byId = new Map(localDrill.map(x => [x.id, x]))
        for (const rd of remoteData.customDrill) if (rd?.id && rd?.q) byId.set(rd.id, rd)
        try { localStorage.setItem('study-hub-custom-drill-v1', JSON.stringify([...byId.values()])) } catch {}
      }
    }
  }

  function notifyUi() {
    window.App?.refreshSyncBadge?.()
  }

  // ===== Transport 1: GitHub Secret Gist =====
  async function gistHeaders(token) {
    return {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  }

  async function findOrCreateGistId(cfg) {
    if (cfg.gistId && /^[a-f0-9]{16,64}$/i.test(cfg.gistId.trim())) return cfg.gistId.trim()
    // Search user's existing gists for GIST_FILENAME
    const r = await fetch('https://api.github.com/gists?per_page=30', {
      headers: await gistHeaders(cfg.githubToken),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000)
    })
    if (r.status === 401 || r.status === 403) throw new Error('GitHub Token 无效或缺少 gist 权限')
    if (!r.ok) throw new Error(`读取 Gist 列表失败 (HTTP ${r.status})`)
    const list = await r.json()
    const found = list.find(g => g.files && g.files[GIST_FILENAME])
    if (found) {
      cfg.gistId = found.id
      saveCfg(cfg)
      return found.id
    }
    return ''
  }

  async function gistPull(cfg) {
    const id = await findOrCreateGistId(cfg)
    if (!id) return { rev: 0, data: null }
    const r = await fetch(`https://api.github.com/gists/${id}`, {
      headers: await gistHeaders(cfg.githubToken),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000)
    })
    if (r.status === 401 || r.status === 403) throw new Error('GitHub Token 无效或权限不足')
    if (r.status === 404) {
      cfg.gistId = ''
      saveCfg(cfg)
      return { rev: 0, data: null }
    }
    if (!r.ok) throw new Error(`拉取 Gist 失败 (HTTP ${r.status})`)
    const g = await r.json()
    const content = g.files?.[GIST_FILENAME]?.content
    if (!content) return { rev: 0, data: null }
    const parsed = JSON.parse(content)
    return { rev: Number(parsed.rev || 0), data: parsed.data || null }
  }

  async function gistPush(cfg, nextRev, dataObj) {
    const content = JSON.stringify({ rev: nextRev, updatedAt: new Date().toISOString(), data: dataObj }, null, 2)
    const id = await findOrCreateGistId(cfg)
    const url = id ? `https://api.github.com/gists/${id}` : 'https://api.github.com/gists'
    const method = id ? 'PATCH' : 'POST'
    const body = id
      ? { files: { [GIST_FILENAME]: { content } } }
      : { description: 'Study Hub 跨设备学习进度（私有同步）', public: false, files: { [GIST_FILENAME]: { content } } }

    const r = await fetch(url, {
      method,
      headers: await gistHeaders(cfg.githubToken),
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000)
    })
    if (r.status === 401 || r.status === 403) throw new Error('GitHub Token 无效或缺少 gist 写入权限')
    if (!r.ok) throw new Error(`写入 Gist 失败 (HTTP ${r.status})`)
    const out = await r.json()
    if (!id && out.id) {
      cfg.gistId = out.id
      saveCfg(cfg)
    }
    return { rev: nextRev }
  }

  // ===== Transport 2: Custom Cloud Sync API (Cloudflare D1 Worker / Aliyun FC) =====
  function customHeaders(cfg, extra = {}) {
    const h = { ...extra }
    if (cfg.authToken) h.Authorization = `Bearer ${cfg.authToken}`
    return h
  }

  async function customPull(cfg) {
    const url = cfg.endpoint.trim()
    if (!url) throw new Error('未填写自定义云同步接口地址')
    const r = await fetch(url, {
      headers: customHeaders(cfg),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000)
    })
    if (r.status === 401 || r.status === 403) throw new Error('同步接口鉴权失败（请核对 Token / 密码）')
    if (!r.ok) throw new Error(`拉取云端进度失败 (HTTP ${r.status})`)
    const x = await r.json()
    const data = x.value ? (typeof x.value === 'string' ? JSON.parse(x.value) : x.value) : null
    return { rev: Number(x.rev || 0), data }
  }

  async function customPush(cfg, expectedRev, dataObj) {
    const url = cfg.endpoint.trim()
    const r = await fetch(url, {
      method: 'POST',
      headers: customHeaders(cfg, {
        'Content-Type': 'application/json',
        'X-Version': String(expectedRev)
      }),
      body: JSON.stringify(dataObj),
      signal: AbortSignal.timeout(15000)
    })
    if (r.status === 409) {
      const err = new Error('CONFLICT')
      err.isConflict = true
      throw err
    }
    if (r.status === 401 || r.status === 403) throw new Error('同步接口鉴权失败（请核对 Token）')
    if (!r.ok) throw new Error(`上传云端进度失败 (HTTP ${r.status})`)
    const x = await r.json()
    return { rev: Number(x.rev || expectedRev + 1) }
  }

  // ===== Core Sync Orchestrator =====
  async function syncNow(forceMode = '') {
    const cfg = loadCfg()
    if (cfg.mode === 'off') {
      status = 'off'
      statusText = '仅本机保存'
      pendingRemote = null
      notifyUi()
      return
    }
    if (busy) return
    if (pendingRemote && !forceMode) {
      status = 'conflict'
      statusText = '进度有冲突'
      notifyUi()
      return
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      status = 'offline'
      statusText = '离线 · 本机保存'
      notifyUi()
      return
    }

    const state = window.App?.getState()
    if (!state) return
    const meta = loadMeta()
    const localObj = extractPayload(state, cfg.includeNotes)
    const localStr = JSON.stringify(localObj)
    const emptyStr = JSON.stringify({ schema: 1, courses: {} })
    const baseStr = meta.base || emptyStr

    busy = true
    lastError = ''
    status = 'syncing'
    statusText = '同步中…'
    notifyUi()

    try {
      const pull = cfg.mode === 'gist' ? gistPull : customPull
      const push = cfg.mode === 'gist' ? gistPush : customPush

      const remote = await pull(cfg)
      const remoteStr = remote.data ? JSON.stringify(remote.data) : emptyStr

      if (forceMode === 'use-remote' && remote.data) {
        applyRemotePayload(state, remote.data, cfg.includeNotes)
        window.StudyStore.saveState(state)
        const adoptedStr = JSON.stringify(extractPayload(state, cfg.includeNotes))
        saveMeta({ rev: remote.rev, base: adoptedStr, lastSync: formatNow() })
        pendingRemote = null
        status = 'synced'
        statusText = `已采用云端 ${formatNow()}`
        window.App?.render()
        window.App?.toast('已采用云端进度并同步完成')
        return
      }

      if (forceMode === 'keep-local') {
        const nextRev = remote.rev + 1
        const pushed = cfg.mode === 'gist'
          ? await push(cfg, nextRev, localObj)
          : await push(cfg, remote.rev, localObj)
        saveMeta({ rev: pushed.rev, base: localStr, lastSync: formatNow() })
        pendingRemote = null
        status = 'synced'
        statusText = `已同步 ${formatNow()}`
        notifyUi()
        window.App?.toast('已用本机进度更新云端')
        return
      }

      // Version comparison & conflict check
      if (remote.rev !== meta.rev) {
        const localChanged = localStr !== baseStr
        if ((localChanged || remote.rev === 0) && localStr !== remoteStr) {
          pendingRemote = { rev: remote.rev, payloadStr: remoteStr, data: remote.data }
          status = 'conflict'
          statusText = '进度有冲突'
          notifyUi()
          window.App?.toast('检测到多设备进度冲突，请点击顶部状态选择保留版本')
          return
        }
        // No local divergence -> safely adopt remote
        if (remote.data) {
          applyRemotePayload(state, remote.data, cfg.includeNotes)
          window.StudyStore.saveState(state)
        }
        const adoptedStr = JSON.stringify(extractPayload(state, cfg.includeNotes))
        saveMeta({ rev: remote.rev, base: adoptedStr, lastSync: formatNow() })
        status = 'synced'
        statusText = `已同步 ${formatNow()}`
        window.App?.render()
        return
      }

      // Same rev -> push if local changed
      if (localStr !== baseStr) {
        try {
          const pushed = cfg.mode === 'gist'
            ? await push(cfg, meta.rev + 1, localObj)
            : await push(cfg, meta.rev, localObj)
          saveMeta({ rev: pushed.rev, base: localStr, lastSync: formatNow() })
        } catch (err) {
          if (err.isConflict) {
            busy = false
            return syncNow()
          }
          throw err
        }
      } else {
        saveMeta({ ...meta, lastSync: formatNow() })
      }

      status = 'synced'
      statusText = `已同步 ${formatNow()}`
    } catch (e) {
      lastError = e.message || '网络异常'
      status = navigator.onLine === false ? 'offline' : 'error'
      statusText = navigator.onLine === false ? '离线 · 本机保存' : '同步异常（点此查看）'
    } finally {
      busy = false
      notifyUi()
    }
  }

  function scheduleSync() {
    const cfg = loadCfg()
    if (cfg.mode === 'off' || pendingRemote) return
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => syncNow(), 1200)
  }

  function init() {
    if (autoBound) return
    autoBound = true
    window.addEventListener('online', () => syncNow())
    window.addEventListener('offline', () => {
      if (loadCfg().mode !== 'off') {
        status = 'offline'
        statusText = '离线 · 本机保存'
        notifyUi()
      }
    })
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && loadCfg().mode !== 'off') syncNow()
    })
    const cfg = loadCfg()
    if (cfg.mode !== 'off') {
      const m = loadMeta()
      statusText = m.lastSync ? `上次同步 ${m.lastSync}` : '准备同步…'
      setTimeout(() => syncNow(), 600)
    }
  }

  function openSyncModal() {
    const cfg = loadCfg()
    const meta = loadMeta()
    const esc = window.MathRender.esc
    window.App?.openModal('☁️ 跨设备云同步设置（可选，双模式）', `
      ${pendingRemote ? `
        <div class="sec-item" style="border-color:var(--warn);background:var(--warn-soft)">
          <strong>⚠️ 检测到多设备进度冲突（本机版本 v${meta.rev} vs 云端版本 v${pendingRemote.rev}）</strong>
          <p class="mt" style="font-size:13.5px">为避免覆盖数据，请选择保留哪一份进度（选择前建议先在设置页导出一份 JSON 备份）：</p>
          <div class="tools mt">
            <button type="button" class="primary" onclick="window.CloudSync.resolveConflict('keep-local')">采用本机进度覆盖云端</button>
            <button type="button" onclick="window.CloudSync.resolveConflict('use-remote')">采用云端进度</button>
          </div>
        </div>` : ''}

      <p class="mut">本功能完全可选：关闭时所有记录纯本机保存。开启后支持 <strong>GitHub 私有 Gist</strong> 或 <strong>自定义云接口（Cloudflare D1 / 阿里云）</strong> 自动双向同步，Token 仅存在本机，绝不导出。</p>

      <div class="line">
        <label><strong>同步模式</strong></label>
        <select id="syncModeSel" style="width:100%;margin-top:6px" onchange="window.CloudSync.toggleFormFields(this.value)">
          <option value="off" ${cfg.mode === 'off' ? 'selected' : ''}>关闭（仅本机保存 + 手动 JSON 备份）</option>
          <option value="gist" ${cfg.mode === 'gist' ? 'selected' : ''}>模式 1：GitHub 私有 Gist 同步（免费、免服务器、每人独立私有 Gist）</option>
          <option value="custom" ${cfg.mode === 'custom' ? 'selected' : ''}>模式 2：自定义云同步接口（Cloudflare D1 Worker / 阿里云）</option>
        </select>
      </div>

      <div id="syncGistFields" class="line" style="display:${cfg.mode === 'gist' ? 'block' : 'none'}">
        <label><strong>GitHub Personal Access Token（仅需勾选 <code>gist</code> 权限）</strong></label>
        <input id="syncGhToken" type="password" autocomplete="off" style="width:100%;margin-top:6px" value="${esc(cfg.githubToken)}" placeholder="ghp_... 或 github_pat_...">
        <label class="mt" style="display:block"><strong>Gist ID（留空则自动查找或新建私有 Gist）</strong></label>
        <input id="syncGistId" style="width:100%;margin-top:6px" value="${esc(cfg.gistId)}" placeholder="留空自动创建，换设备可自动查找或粘贴同一 ID">
        <small class="mut" style="display:block;margin-top:6px">提示：在 GitHub → Settings → Developer settings → Personal access tokens 中创建一个仅勾选 <code>gist</code> 的 Token，在 Mac/iPhone/Windows 填入同一 Token 即可自动同步。</small>
      </div>

      <div id="syncCustomFields" class="line" style="display:${cfg.mode === 'custom' ? 'block' : 'none'}">
        <label><strong>自定义同步接口 URL（支持 GET / POST + X-Version 协议）</strong></label>
        <input id="syncEndpoint" style="width:100%;margin-top:6px" value="${esc(cfg.endpoint)}" placeholder="https://your-sync-worker.example.com/state">
        <label class="mt" style="display:block"><strong>访问密钥（Authorization Bearer Token）</strong></label>
        <input id="syncAuthToken" type="password" autocomplete="off" style="width:100%;margin-top:6px" value="${esc(cfg.authToken)}" placeholder="填写你的同步接口密钥">
        <small class="mut" style="display:block;margin-top:6px">仓库 <code>cloudflare/sync-worker.mjs</code> 已内置开箱即用的 D1 同步服务端模板（含 CORS 与乐观锁），也可部署在阿里云函数计算 / ESA。</small>
      </div>

      <div class="line">
        <label class="row" style="cursor:pointer">
          <input id="syncIncludeNotes" type="checkbox" ${cfg.includeNotes ? 'checked' : ''}>
          <span>同时同步文字版学习笔记与错题本（默认关闭，仅同步章节/小节进度标记；图片与 PDF 始终仅留本机）</span>
        </label>
      </div>

      <div class="line">
        <small>当前状态：<strong>${esc(statusText)}</strong>（本地版本 v${meta.rev}${meta.lastSync ? ` · 最近同步 ${esc(meta.lastSync)}` : ''}）</small>
        ${lastError ? `<p style="color:var(--danger);font-size:13px;margin-top:4px">最近错误：${esc(lastError)}</p>` : ''}
      </div>

      <div class="tools mt">
        <button type="button" class="primary" onclick="window.CloudSync.saveFromModal(true)">保存并立即同步</button>
        <button type="button" onclick="window.CloudSync.saveFromModal(false)">仅保存配置</button>
        ${cfg.mode !== 'off' ? `<button type="button" onclick="window.CloudSync.syncNow()">🔄 立即同步</button>` : ''}
        <button type="button" class="danger" onclick="window.CloudSync.clearCredentials()">清除本机同步凭据</button>
      </div>
    `)
  }

  return {
    init,
    loadCfg,
    loadMeta,
    getStatus: () => ({ status, statusText, lastError, hasConflict: Boolean(pendingRemote) }),
    scheduleSync,
    syncNow,
    openSyncModal,
    toggleFormFields(mode) {
      const g = document.getElementById('syncGistFields')
      const c = document.getElementById('syncCustomFields')
      if (g) g.style.display = mode === 'gist' ? 'block' : 'none'
      if (c) c.style.display = mode === 'custom' ? 'block' : 'none'
    },
    saveFromModal(andSync) {
      const prev = loadCfg()
      const next = {
        mode: document.getElementById('syncModeSel')?.value || 'off',
        githubToken: (document.getElementById('syncGhToken')?.value || '').trim(),
        gistId: (document.getElementById('syncGistId')?.value || '').trim(),
        endpoint: (document.getElementById('syncEndpoint')?.value || '').trim(),
        authToken: (document.getElementById('syncAuthToken')?.value || '').trim(),
        includeNotes: Boolean(document.getElementById('syncIncludeNotes')?.checked)
      }
      if (prev.mode !== next.mode || prev.gistId !== next.gistId || prev.endpoint !== next.endpoint) {
        saveMeta({ rev: 0, base: '', lastSync: '' })
        pendingRemote = null
      }
      saveCfg(next)
      window.App?.closeModal()
      if (next.mode === 'off') {
        status = 'off'
        statusText = '仅本机保存'
        notifyUi()
        window.App?.toast('已切换为纯本机保存模式')
      } else if (andSync) {
        syncNow()
      } else {
        notifyUi()
        window.App?.toast('云同步设置已保存')
      }
    },
    resolveConflict(choice) {
      window.App?.closeModal()
      syncNow(choice)
    },
    clearCredentials() {
      saveCfg(defaultCfg())
      saveMeta({ rev: 0, base: '', lastSync: '' })
      pendingRemote = null
      status = 'off'
      statusText = '仅本机保存'
      window.App?.closeModal()
      notifyUi()
      window.App?.toast('已清除本机云同步凭据')
    }
  }
})()
