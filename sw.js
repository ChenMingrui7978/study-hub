const CACHE_NAME = 'study-hub-v12'
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './icon.svg',
  './vendor/katex.min.css',
  './vendor/katex.min.js',
  './vendor/pdf.min.mjs',
  './vendor/pdf.worker.min.mjs',
  './js/store.js',
  './js/math-render.js',
  './js/course-registry.js',
  './js/cloud-sync.js',
  './js/diagrams.js',
  './js/deep-guides.js',
  './js/drill-bank-core6.js',
  './js/drill-bank-base12.js',
  './js/drill-bank-circuit-more.js',
  './js/drill-bank-complex-ext.js',
  './js/drill-bank.js',
  './js/ai-finder.js',
  './js/drill-grader.js',
  './courses/circuit-analysis.js',
  './courses/complex-analysis.js',
  './js/circuit-lab.js',
  './js/pdf-reader.js',
  './js/ai-studio.js',
  './js/material-sync.js',
  './js/app.js'
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  // Never intercept cross-origin API calls (Qwen / OpenAI / Gemini / mumuowo)
  if (url.origin !== self.location.origin) return

  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone()
          caches.open(CACHE_NAME).then(c => c.put(req, copy))
          return res
        })
        .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    )
    return
  }

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached
      return fetch(req).then(res => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone()
          caches.open(CACHE_NAME).then(c => c.put(req, copy))
        }
        return res
      })
    })
  )
})
