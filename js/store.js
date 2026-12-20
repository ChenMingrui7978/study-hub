window.StudyStore = (() => {
  const STORAGE_KEY = 'study-hub-state-v2'
  const AI_KEY = 'study-hub-ai-config-v2'
  const CUSTOM_COURSES_KEY = 'study-hub-custom-courses-v1'
  const DB_NAME = 'StudyHubMediaDB'
  const DB_VER = 1

  const defaultCourseProgress = () => ({
    secDone: {},     // "chIdx-secIdx" -> 1
    topicDone: {},   // topicIdx -> 1
    fav: {},         // topicIdx -> 1
    weak: {},        // topicIdx -> 1
    chLevel: {},     // chIdx -> 0..3
    chPassed: {},    // chIdx -> 0/1
    drillDone: {},   // problemId -> 'pass'|'retry'
    scope: {},       // chIdx -> 0(待确认)|1(必考)|2(重点)|3(一般)|4(了解)|5(不考)
    notes: {},       // chIdx -> markdown string (supports $...$ and [img:id])
    mistakes: [],    // { id, ch, q, userAns, ans, explain, reason, note, imgId, done, date, source }
    log: [],         // { i, ch, ok, day }
    examLog: [],     // { date, score, total, time, qs }
    examDate: '',
    target: 85,
    lastCh: 0
  })

  const defaultState = () => ({
    course: 'circuit',
    dark: window.matchMedia?.('(prefers-color-scheme: dark)').matches || false,
    profileName: '我的复习空间',
    courses: {},
    pdfs: [],        // { id, name, course, pages, lastPage, bookmarks: [], annotations: {} }
    aiHistory: []    // { id, course, ch, mode, imgId, prompt, result, provider, date }
  })

  // Default preset: OpenAI ChatGPT; one-click switch to Qwen (Mainland China direct), Gemini, DeepSeek, GLM, SiliconFlow
  const defaultAiConfig = () => ({
    provider: 'openai',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o',
    apiKey: '',
    customPrompt: ''
  })

  function ensureCourse(state, courseId) {
    if (!state.courses) state.courses = {}
    if (!state.courses[courseId]) {
      state.courses[courseId] = defaultCourseProgress()
    } else {
      state.courses[courseId] = { ...defaultCourseProgress(), ...state.courses[courseId] }
    }
    return state.courses[courseId]
  }

  function loadState() {
    const base = defaultState()
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      if (raw && typeof raw === 'object') {
        if (typeof raw.course === 'string') base.course = raw.course
        if (typeof raw.dark === 'boolean') base.dark = raw.dark
        if (typeof raw.profileName === 'string') base.profileName = raw.profileName
        if (raw.courses && typeof raw.courses === 'object') {
          for (const [cid, val] of Object.entries(raw.courses)) {
            base.courses[cid] = { ...defaultCourseProgress(), ...val }
          }
        }
        if (Array.isArray(raw.pdfs)) base.pdfs = raw.pdfs
        if (Array.isArray(raw.aiHistory)) base.aiHistory = raw.aiHistory
      }
    } catch {}
    return base
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      return true
    } catch {
      return false
    }
  }

  function loadAiConfig() {
    const base = defaultAiConfig()
    try {
      const raw = JSON.parse(localStorage.getItem(AI_KEY) || '{}')
      if (raw && typeof raw === 'object') Object.assign(base, raw)
    } catch {}
    return base
  }

  function saveAiConfig(cfg) {
    try {
      localStorage.setItem(AI_KEY, JSON.stringify(cfg))
      return true
    } catch {
      return false
    }
  }

  function loadCustomCourses() {
    try {
      const arr = JSON.parse(localStorage.getItem(CUSTOM_COURSES_KEY) || '[]')
      return Array.isArray(arr) ? arr : []
    } catch {
      return []
    }
  }

  function saveCustomCourse(courseObj) {
    const list = loadCustomCourses().filter(c => c.id !== courseObj.id)
    list.push(courseObj)
    localStorage.setItem(CUSTOM_COURSES_KEY, JSON.stringify(list))
  }

  function removeCustomCourse(courseId) {
    const list = loadCustomCourses().filter(c => c.id !== courseId)
    localStorage.setItem(CUSTOM_COURSES_KEY, JSON.stringify(list))
  }

  function openMediaDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER)
      req.onupgradeneeded = () => {
        const db = req.result
        if (!db.objectStoreNames.contains('images')) db.createObjectStore('images')
        if (!db.objectStoreNames.contains('pdfs')) db.createObjectStore('pdfs')
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  }

  async function putBlob(storeName, id, data) {
    const db = await openMediaDb()
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite')
      tx.objectStore(storeName).put(data, id)
      tx.oncomplete = () => resolve(id)
      tx.onerror = () => reject(tx.error)
    })
  }

  async function getBlob(storeName, id) {
    const db = await openMediaDb()
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly')
      const req = tx.objectStore(storeName).get(id)
      req.onsuccess = () => resolve(req.result || null)
      req.onerror = () => reject(req.error)
    })
  }

  async function deleteBlob(storeName, id) {
    const db = await openMediaDb()
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite')
      tx.objectStore(storeName).delete(id)
      tx.oncomplete = () => resolve(true)
      tx.onerror = () => reject(tx.error)
    })
  }

  function exportBackup(state) {
    const payload = {
      app: 'study-hub',
      version: 2,
      exportedAt: new Date().toISOString(),
      // Security: AI API keys are NEVER exported into backup files
      state
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `study-hub-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 3000)
  }

  async function importBackup(file) {
    const parsed = JSON.parse(await file.text())
    if (parsed?.app === 'study-hub' && parsed.state) return parsed.state
    throw new Error('无法识别该备份文件格式')
  }

  return {
    defaultCourseProgress,
    defaultState,
    defaultAiConfig,
    ensureCourse,
    loadState,
    saveState,
    loadAiConfig,
    saveAiConfig,
    loadCustomCourses,
    saveCustomCourse,
    removeCustomCourse,
    putImage: (id, dataUrl) => putBlob('images', id, dataUrl),
    getImage: id => getBlob('images', id),
    deleteImage: id => deleteBlob('images', id),
    putPdf: (id, blob) => putBlob('pdfs', id, blob),
    getPdf: id => getBlob('pdfs', id),
    deletePdf: id => deleteBlob('pdfs', id),
    exportBackup,
    importBackup
  }
})()
