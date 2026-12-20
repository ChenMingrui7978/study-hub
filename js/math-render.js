window.MathRender = (() => {
  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;')
  }

  function renderTex(tex, displayMode = false) {
    const clean = String(tex ?? '').trim()
    if (!clean) return ''
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(clean, {
          displayMode,
          throwOnError: false,
          trust: false,
          strict: 'ignore',
          maxSize: 12
        })
      } catch {
        return `<code>${esc(clean)}</code>`
      }
    }
    return `<code>${esc(clean)}</code>`
  }

  function mathBlock(tex) {
    return `<div class="math-block" data-tex="${esc(tex)}" onclick="window.App?.enlargeFormula(this.dataset.tex)" title="点击放大并复制 LaTeX">${renderTex(tex, true)}</div>`
  }

  // Safely render markdown + inline/block LaTeX ($$...$$, \[...\], $...$, \(...\))
  function renderRichText(src) {
    if (!src) return ''
    let text = String(src).replace(/\r\n/g, '\n')
    const tokens = []
    const hold = html => {
      const idx = tokens.length
      tokens.push(html)
      return `\u0000TOK${idx}\u0000`
    }

    // Fenced code blocks
    text = text.replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, _lang, code) => hold(`<pre><code>${esc(code.trimEnd())}</code></pre>`))

    // Display math: $$...$$ and \[...\]
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => hold(mathBlock(tex)))
    text = text.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => hold(mathBlock(tex)))

    // Inline math: \(...\) and $...$
    text = text.replace(/\\\((.+?)\\\)/g, (_, tex) => hold(renderTex(tex, false)))
    text = text.replace(/(^|[^\\$])\$([^\n$]+?)\$/g, (_, pre, tex) => pre + hold(renderTex(tex, false)))

    // Escape remaining HTML safely
    text = esc(text)

    // Inline markdown
    text = text.replace(/`([^`\n]+)`/g, '<code>$1</code>')
    text = text.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')

    // Line-by-line block formatting
    const lines = text.split('\n')
    const out = []
    let inUl = false
    let inOl = false
    const closeLists = () => {
      if (inUl) { out.push('</ul>'); inUl = false }
      if (inOl) { out.push('</ol>'); inOl = false }
    }

    for (const rawLine of lines) {
      const line = rawLine.trim()
      if (!line) {
        closeLists()
        continue
      }
      if (/^#{1,4}\s+/.test(line)) {
        closeLists()
        const level = Math.min(4, line.match(/^(#+)/)[1].length)
        const tag = level <= 2 ? 'h3' : 'h4'
        out.push(`<${tag}>${line.replace(/^#+\s+/, '')}</${tag}>`)
      } else if (/^[-*•]\s+/.test(line)) {
        if (inOl) { out.push('</ol>'); inOl = false }
        if (!inUl) { out.push('<ul>'); inUl = true }
        out.push(`<li>${line.replace(/^[-*•]\s+/, '')}</li>`)
      } else if (/^\d+\.\s+/.test(line)) {
        if (inUl) { out.push('</ul>'); inUl = false }
        if (!inOl) { out.push('<ol>'); inOl = true }
        out.push(`<li>${line.replace(/^\d+\.\s+/, '')}</li>`)
      } else if (line.startsWith('&gt;')) {
        closeLists()
        out.push(`<blockquote>${line.replace(/^&gt;\s?/, '')}</blockquote>`)
      } else if (/^\u0000TOK\d+\u0000$/.test(line)) {
        closeLists()
        out.push(line)
      } else {
        closeLists()
        out.push(`<p>${line}</p>`)
      }
    }
    closeLists()

    let html = out.join('\n')
    html = html.replace(/\u0000TOK(\d+)\u0000/g, (_, i) => tokens[Number(i)] || '')
    return `<div class="rich-text">${html}</div>`
  }

  return { esc, renderTex, mathBlock, renderRichText }
})()
