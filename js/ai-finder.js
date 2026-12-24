// 智能同类型题查找 & 知识点语义搜题引擎（离线毫秒级同义词/特征匹配 + 大模型 AI 深度语义匹配）
// 同时供公开站 study-hub 与私有站 study-review 共用
window.StudyAiFinder = (() => {
  // 领域概念同义词与考点特征词库（电路分析 L1-L16 全考点 + 复变函数核心考点）
  const CONCEPT_GROUPS = [
    { name: '割集与浮地电压源(FIVS)', kw: ['割集', 'fivs', '浮地', '无伴电压源', '树支电压', '基本割集', 'qf', 'q_f', 'q_l', '互导纳同向', 'l3', 'l4'] },
    { name: '图论/树/网孔/基本回路', kw: ['图论', '连通图', '树支', '连支', '网孔', '回路电流', '基本回路', '无伴电流源', 'bf', 'b_f', 'b_t', 'l1', 'l2'] },
    { name: '节点电压与超节点', kw: ['节点电压', '超节点', '广义节点', '自电导', '互电导', '无效伴随', '伴随元件', '参考地'] },
    { name: '叠加定理与拆图法', kw: ['叠加', '未知内源', '内部未知', '仿射', '拆图', '理想电压源拆', '齐性', '倒推', '电桥', 'l5', 'l6'] },
    { name: '戴维宁/诺顿与最大功率', kw: ['戴维宁', '诺顿', '开路电压', '短路电流', '外施电源', '测试源', '等效电阻', '最大功率', '共轭匹配', 'u_oc', 'r_eq', '受控源'] },
    { name: '替代/特勒根/互易定理', kw: ['替代定理', '特勒根', '拟功率', '互易定理', '互易'] },
    { name: '理想运放虚短虚断', kw: ['运放', '运算放大器', '虚短', '虚断', '反相', '同相', '差分', '跟随器', '加法器'] },
    { name: '换路初值与非常态守恒', kw: ['换路', '初值', '非常态', '常态', '电荷守恒', '磁链守恒', '纯电容回路', '纯电感割集', '阶数', '0+', '0-'] },
    { name: '一阶三要素与正弦暂态', kw: ['三要素', '时间常数', '正弦激励', '合闸', '初相', '无暂态', '分段阶跃', '脉冲', '零输入', '零状态', '继电器', 'l7', 'l8'] },
    { name: '阶跃响应与冲激响应', kw: ['阶跃响应', '冲激响应', '冲激项', '冲激', 'delta', 'δ(t)', '筛选性质', '状态跃变', 's(t)', 'h(t)'] },
    { name: '二阶RLC与有源稳定性', kw: ['二阶', 'rlc', '过阻尼', '临界阻尼', '欠阻尼', '衰减系数', '有源', '振荡', '特征根', 'l9'] },
    { name: '相量/复功率/无功补偿', kw: ['相量', '相量图', '复功率', '视在功率', '功率因数', '无功补偿', '导纳', '阻抗三角形'] },
    { name: '互感/去耦/理想变压器', kw: ['互感', '同名端', '去耦', '反映阻抗', '空心变压器', '理想变压器', '耦合电感', '折合', '耦合系数'] },
    { name: '谐振与频率响应滤波', kw: ['谐振', '串联谐振', '并联谐振', '品质因数', '带宽', '截止频率', '带通', '低通', '高通', '滤波器'] },
    { name: '三相电路与两瓦计法', kw: ['三相', '线电压', '相电压', '中点位移', '两瓦计', '星形', '三角形', 'y-δ', '中性线'] },
    { name: '非正弦周期/对称性/频谱', kw: ['非正弦', '傅里叶', '对称性', '半波', '奇对称', '偶对称', '有效值', '异频', '同频', '磁电', '电磁', '仪表', '谐波', '选频', '阻波', 'l10-2'] },
    { name: '拉氏变换与部分分式三法', kw: ['拉氏', '拉普拉斯', '部分分式', '长除', '假分式', '共轭复根', '重根', '二重极点', '三重极点', '初值定理', '终值定理', '时移', '卷积', 'l10-3', 'l11'] },
    { name: 's域运算电路求解', kw: ['运算电路', 's域', '复频域', '附加源', '初值源', '互感动态', '冲激电压', 'l12'] },
    { name: '网络函数H(s)与极零点稳定', kw: ['网络函数', 'h(s)', '极点', '零点', '稳定性', '临界稳定', '频率响应', 'h(jω)', '稳态输出', 'l14'] },
    { name: '电路方程矩阵形式与状态方程', kw: ['矩阵', '关联矩阵', '基本回路矩阵', '基本割集矩阵', '黄金恒等式', '正交', '复合支路', '互感导纳', '状态方程', 'l16', 'l17', '支路阻抗阵', '支路导纳阵', '非对称', '反推', '戴维宁变换', '诺顿变换'] },
    { name: '二端口网络与回转器', kw: ['二端口', '开路阻抗', '短路导纳', '传输矩阵', '级联', '回转器', 't形', 'π形'] },
    { name: '非线性电路与小信号分析', kw: ['非线性', '小信号', '动态电阻', '静态工作点', '二极管', '分段线性'] },
    { name: '均匀传输线与波的反射', kw: ['传输线', '波阻抗', '波速', '反射系数', '四分之一波长', '折反射', '网格'] },
    // 复变函数考点
    { name: '复数/C-R方程/解析函数', kw: ['复数', '辐角', '阿波罗尼斯', '分数幂', 'c-r', '柯西-黎曼', '偏导共轭', '∂f/∂z̄', '解析', '调和函数', '共轭调和', '多值对数', '无理幂', '反余弦', 'arccos'] },
    { name: '柯西积分/泰勒/洛朗展开', kw: ['柯西积分', '非解析', '高阶导数', '条件收敛', '绝对收敛', '阿贝尔', '泰勒', '洛朗', '逐项求导', '圆环', '收敛半径', '复合闭路'] },
    { name: '孤立奇点/留数与实积分', kw: ['留数', '奇点', '抽象奇点', '极点', '本性奇点', '无穷远点', '实积分', '定积分', '约当引理'] },
    { name: '共形映射与分式线性映射', kw: ['共形', '保角', '缩小区域', '不保角', '分式线性', '莫比乌斯', '初等分解', '反演', '上半平面', '单位圆'] },
    { name: '傅里叶与拉普拉斯变换', kw: ['傅里叶', '频域微分', '三角脉冲', '帕塞瓦尔', '拉氏留数', '留数和公式', '频域积分', '微分积分方程', '微分-积分', 'volterra'] }
  ]

  const QUICK_PROMPTS_CIRCUIT = [
    '割集电压法 / 浮地电压源 FIVS',
    '无伴电流源选连支回路法',
    '含未知内源叠加 & 电压源拆图',
    '含受控源戴维宁等效',
    '正弦激励合闸无暂态条件',
    '阶跃响应求冲激响应（含冲激项）',
    '二阶 RLC 阻尼与冲激响应',
    '非正弦波形对称性与异频功率',
    '拉氏部分分式（长除/共轭复根/重根）',
    '网络函数 H(s) 极零点与稳态频响',
    '矩阵形式方程与 Ql = -Bt^T',
    'Z/Y 矩阵受控源符号与非对称 Yn 反推',
    '无效伴随元件避坑'
  ]

  const QUICK_PROMPTS_COMPLEX = [
    '∂f/∂z̄=0 速判可导与共轭调和',
    '含参数柯西高阶导数与非解析积分',
    '阿贝尔半径与逐项求导洛朗展开',
    '无穷远点留数、本性奇点与约当引理',
    '缩小区域、莫比乌斯分解与组合映射',
    '傅氏逆积分、拉氏留数法与微积方程'
  ]

  function normText(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ')
  }

  function itemText(it) {
    return normText([it.title, it.tag, it.code, it.q || it.qText, (it.solution || it.solText || '').slice(0, 260)].join(' '))
  }

  function detectConcepts(text) {
    const t = normText(text)
    const hit = []
    for (const g of CONCEPT_GROUPS) {
      if (g.kw.some(k => t.includes(k))) hit.push(g.name)
    }
    return hit
  }

  function extractTokens(text) {
    const t = normText(text).replace(/[^\u4e00-\u9fa5a-z0-9_]+/g, ' ').trim()
    const tokens = new Set()
    for (const part of t.split(/\s+/)) {
      if (!part) continue
      if (/^[a-z0-9_]+$/.test(part)) {
        if (part.length >= 2) tokens.add(part)
      } else if (/^[\u4e00-\u9fa5]+$/.test(part)) {
        if (part.length >= 2 && part.length <= 6) tokens.add(part)
        for (let i = 0; i < part.length - 1; i++) tokens.add(part.slice(i, i + 2))
      } else {
        tokens.add(part)
      }
    }
    return tokens
  }

  function parseChapterHint(query) {
    const m = String(query || '').match(/第\s*(\d{1,2})\s*章|ch\s*(\d{1,2})/i)
    return m ? Number(m[1] || m[2]) : null
  }

  // 1. Offline instant similar-problem matcher
  function findSimilar(target, pool, limit = 8) {
    if (!target || !Array.isArray(pool)) return []
    const tText = itemText(target)
    const tConcepts = new Set(detectConcepts(tText))
    const tTokens = extractTokens([target.tag, target.title, target.q || target.qText].join(' '))
    const tCh = target.ch

    const scored = []
    for (const it of pool) {
      if (it.id === target.id) continue
      const cText = itemText(it)
      const cConcepts = detectConcepts(cText)
      const sharedConcepts = cConcepts.filter(c => tConcepts.has(c))
      let score = sharedConcepts.length * 8
      const reasons = []
      if (sharedConcepts.length) reasons.push(`同考点：${sharedConcepts.slice(0, 2).join(' / ')}`)
      if (it.ch === tCh) {
        score += 4
        reasons.push('同章强化')
      }
      if (target.tag && it.tag && target.tag === it.tag) {
        score += 6
        reasons.push('完全同类题型')
      }
      const cTokens = extractTokens([it.tag, it.title, it.q || it.qText].join(' '))
      let overlap = 0
      for (const tok of tTokens) {
        if (cTokens.has(tok)) overlap++
      }
      score += Math.min(12, overlap * 1.2)
      if (score >= 4) {
        scored.push({ item: it, score, reasons: reasons.length ? reasons : ['题型与公式结构相近'] })
      }
    }
    scored.sort((a, b) => b.score - a.score)
    return scored.slice(0, limit)
  }

  // 2. Offline instant knowledge-point / natural-language problem search
  function searchByTopic(query, pool, limit = 15) {
    const q = String(query || '').trim()
    if (!q || !Array.isArray(pool)) return []
    const qNorm = normText(q)
    const qConcepts = new Set(detectConcepts(qNorm))
    const qTokens = extractTokens(qNorm)
    const chHint = parseChapterHint(q)
    const rawParts = qNorm.split(/[\s,，、/+]+/).filter(x => x.length >= 2)

    const scored = []
    for (const it of pool) {
      const cText = itemText(it)
      const tagText = normText([it.tag, it.title].join(' '))
      let score = 0
      const reasons = []

      // Direct phrase hit in tag/title or body
      for (const p of rawParts) {
        if (tagText.includes(p)) { score += 12; reasons.push(`标签命中「${p}」`) }
        else if (cText.includes(p)) { score += 6 }
      }
      // Concept group match
      const cConcepts = detectConcepts(cText)
      const shared = cConcepts.filter(c => qConcepts.has(c))
      if (shared.length) {
        score += shared.length * 10
        reasons.push(`考点：${shared.slice(0, 2).join(' / ')}`)
      }
      // Chapter hint (handle both 1-based ch in study-hub and 0-based ch in study-review)
      if (chHint != null && (it.ch === chHint || it.ch === chHint - 1)) {
        score += 9
        reasons.push(`第 ${chHint} 章`)
      }
      // Bigram overlap
      const cTokens = extractTokens(cText.slice(0, 320))
      let ov = 0
      for (const tok of qTokens) if (cTokens.has(tok)) ov++
      score += Math.min(10, ov * 1.4)

      if (score >= 4) {
        scored.push({ item: it, score, reasons: [...new Set(reasons)].slice(0, 2) })
      }
    }
    scored.sort((a, b) => b.score - a.score)
    return scored.slice(0, limit)
  }

  // 3. AI Deep Semantic Matching via user's configured LLM (Qwen / ChatGPT / Gemini / GLM / SiliconFlow)
  function buildCatalogText(candidates, chLabelFn) {
    return candidates.map(it => {
      const chLbl = chLabelFn ? chLabelFn(it) : `第${it.ch}章`
      const snippet = String(it.q || it.qText || '').replace(/\s+/g, ' ').slice(0, 110)
      return `- [[ID:${it.id}]] (${chLbl} | ${it.tag || it.title || '综合'} | ${it.diff || it.type || ''}): ${snippet}`
    }).join('\n')
  }

  async function runAiMatch({ mode, query, targetItem, allItems, aiCfg, chLabelFn, onDelta, signal }) {
    if (!aiCfg?.apiKey) {
      throw new Error('尚未填写 API Key。你可以直接使用上方的「本地智能秒搜」结果，或先在右上角/设置中填写阿里云通义千问 / ChatGPT / Gemini 的 API Key 开启 AI 语义深度推荐！')
    }
    // Pre-select up to 55 strong candidates so LLM context stays tight, fast, and cheap
    let candidates = []
    if (mode === 'similar' && targetItem) {
      const top = findSimilar(targetItem, allItems, 45).map(x => x.item)
      const sameCh = allItems.filter(x => x.id !== targetItem.id && x.ch === targetItem.ch && !top.some(t => t.id === x.id)).slice(0, 12)
      candidates = [...top, ...sameCh].slice(0, 55)
    } else {
      const top = searchByTopic(query, allItems, 45).map(x => x.item)
      candidates = top.length >= 12 ? top : [...top, ...allItems.filter(x => !top.some(t => t.id === x.id)).slice(0, 45 - top.length)]
    }

    const catalog = buildCatalogText(candidates, chLabelFn)
    const prompt = mode === 'similar' && targetItem
      ? `你是大学电路分析与复变函数金牌助教。学生正在刷下面这道题目，想找题库中最同源的「同类型题」举一反三。\n\n【当前题目】\nID: ${targetItem.id} | 考点: ${targetItem.tag || targetItem.title}\n题干: ${targetItem.q || targetItem.qText}\n\n【候选题目目录（请严格从中挑选真实存在的 ID，用 [[ID:xxx]] 标记）】\n${catalog}\n\n请用简洁中文 Markdown 输出（数学公式用 $...$）：\n### 1. 本题核心母题与解题套路\n用 2 句话提炼本题的本质考法与最容易踩的坑。\n### 2. 推荐同类型题（按「巩固 → 同型 → 进阶」挑出 4–6 题）\n每题必须按格式列出：- **[[ID:题号]]**（简述与当前题的共同点及变式差异，1 句话）。\n### 3. 关联前置/延伸知识点\n指出复习完这组题后还应顺手巩固的 1–2 个相关知识点。`
      : `你是大学电路分析与复变函数金牌助教。学生想按知识点或题型找相关题目练习，输入如下：\n\n【学生检索需求】\n${query}\n\n【候选题目目录（请严格从中挑选真实存在的 ID，用 [[ID:xxx]] 标记）】\n${catalog}\n\n请用简洁中文 Markdown 输出（数学公式用 $...$）：\n### 1. 考点定位与核心公式\n用 2–3 句话精准定位该知识点在期末考中的考查方式与关键公式。\n### 2. 精选刷题路线（按「基础入门 → 必考同型 → 压轴综合」挑出 5–8 题）\n每题必须按格式列出：- **[[ID:题号]]**（说明该题训练哪个具体切入点，1 句话）。\n### 3. 刷题避坑提示\n给出 1–2 条该知识点最常见的失分坑点。`

    const endpoint = `${aiCfg.baseUrl.replace(/\/+$/, '')}/chat/completions`
    const res = await fetch(endpoint, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${aiCfg.apiKey}` },
      body: JSON.stringify({
        model: aiCfg.model,
        temperature: 0.2,
        stream: true,
        messages: [
          { role: 'system', content: '你是严谨的理工科课程助教。引用题库题目时必须严格使用候选中出现的 [[ID:...]] 格式，绝不编造不存在的题号。' },
          { role: 'user', content: prompt }
        ]
      })
    })
    if (!res.ok) {
      const txt = await res.text().catch(() => '')
      throw new Error(`HTTP ${res.status}: ${txt.slice(0, 180)}`)
    }

    let full = ''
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
          const payload = tr.slice(5).trim()
          if (payload === '[DONE]') continue
          try {
            const delta = JSON.parse(payload).choices?.[0]?.delta?.content
            if (delta) { full += delta; onDelta?.(full) }
          } catch {}
        }
      }
    } else {
      const j = await res.json()
      full = j.choices?.[0]?.message?.content || ''
      onDelta?.(full)
    }

    // Extract referenced valid IDs in order of appearance
    const byId = new Map(allItems.map(x => [x.id, x]))
    const matchedIds = []
    for (const m of full.matchAll(/\[\[ID:([^\]]+)\]\]/g)) {
      const id = m[1].trim()
      if (byId.has(id) && !matchedIds.includes(id)) matchedIds.push(id)
    }
    return { text: full, matchedItems: matchedIds.map(id => byId.get(id)) }
  }

  return {
    QUICK_PROMPTS_CIRCUIT,
    QUICK_PROMPTS_COMPLEX,
    detectConcepts,
    findSimilar,
    searchByTopic,
    runAiMatch
  }
})()
