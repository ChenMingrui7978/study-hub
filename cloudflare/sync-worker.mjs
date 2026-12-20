/**
 * 可选独立云同步 Worker（支持对接 Cloudflare D1，兼容 Study Hub 模式 2 自定义云同步接口）
 *
 * 必需 Cloudflare Secrets：
 *   - SYNC_TOKEN：高强度随机 Bearer 密钥（node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"）
 * 可选环境变量：
 *   - ALLOWED_ORIGIN：默认 https://chenmingrui7978.github.io（可设为你的阿里云/自定义域名）
 * 必需 D1 绑定：
 *   - DB：任意 Cloudflare D1 数据库（自动建表 hub_progress）
 */

const enc = new TextEncoder()

function timingSafeEqual(a, b) {
  const ba = enc.encode(a)
  const bb = enc.encode(b)
  if (ba.length !== bb.length) return false
  let diff = 0
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i]
  return diff === 0
}

function corsHeaders(req, env) {
  const origin = req.headers.get('Origin') || ''
  const allowed = (env.ALLOWED_ORIGIN || 'https://chenmingrui7978.github.io').split(',').map(s => s.trim())
  const okOrigin = allowed.includes(origin) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin)
  return {
    'Access-Control-Allow-Origin': okOrigin ? origin : allowed[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Version',
    'Vary': 'Origin',
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow'
  }
}

export default {
  async fetch(req, env) {
    const headers = corsHeaders(req, env)
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })

    const { pathname } = new URL(req.url)
    if (pathname !== '/state') return Response.json({ error: 'not_found' }, { status: 404, headers })
    if (!env.DB || !env.SYNC_TOKEN || env.SYNC_TOKEN.length < 16) {
      return Response.json({ error: 'not_configured' }, { status: 503, headers })
    }

    const auth = req.headers.get('Authorization') || ''
    const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : ''
    if (!token || !timingSafeEqual(token, env.SYNC_TOKEN)) {
      return Response.json({ error: 'unauthorized' }, { status: 401, headers })
    }

    await env.DB.prepare(
      'CREATE TABLE IF NOT EXISTS hub_progress (owner TEXT PRIMARY KEY, rev INTEGER NOT NULL, value TEXT NOT NULL)'
    ).run()

    const owner = 'study-hub-owner'
    if (req.method === 'GET') {
      const row = await env.DB.prepare('SELECT rev, value FROM hub_progress WHERE owner=?').bind(owner).first()
      return Response.json(row || { rev: 0 }, { status: 200, headers })
    }

    if (req.method !== 'POST' || !req.headers.has('X-Version')) {
      return Response.json({ error: 'method_not_allowed' }, { status: 405, headers })
    }

    const rev = Number(req.headers.get('X-Version'))
    if (!Number.isSafeInteger(rev) || rev < 0) return Response.json({ error: 'invalid_version' }, { status: 400, headers })

    const body = await req.text()
    if (body.length > 131072) return Response.json({ error: 'payload_too_large' }, { status: 413, headers })
    let parsed
    try { parsed = JSON.parse(body) } catch { return Response.json({ error: 'invalid_json' }, { status: 400, headers }) }
    if (!parsed || typeof parsed !== 'object' || !parsed.courses || typeof parsed.courses !== 'object') {
      return Response.json({ error: 'invalid_schema' }, { status: 400, headers })
    }

    const q = rev === 0
      ? env.DB.prepare('INSERT OR IGNORE INTO hub_progress(owner, rev, value) VALUES(?, 1, ?)').bind(owner, body)
      : env.DB.prepare('UPDATE hub_progress SET rev=rev+1, value=? WHERE owner=? AND rev=?').bind(body, owner, rev)
    const res = await q.run()
    return res.meta.changes
      ? Response.json({ rev: rev + 1 }, { status: 200, headers })
      : Response.json({ error: 'version_conflict' }, { status: 409, headers })
  }
}
