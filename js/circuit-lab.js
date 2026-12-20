window.CircuitLab = (() => {
  const experiments = [
    '欧姆定律', '串联分压与并联分流', 'KCL 节点', 'KVL 回路', '戴维宁等效', '最大功率传输',
    'RC 充放电', 'RL 暂态响应', 'RLC 二阶响应', '旋转相量', '阻抗三角形', '功率三角形',
    '功率因数补偿', '串联谐振'
  ]
  const paramDef = {
    u: ['电压 / V', 12, 1, 60],
    r: ['电阻 / Ω', 20, 1, 200],
    b: ['第二电阻 / Ω', 40, 1, 200],
    l: ['电感 / mH', 100, 1, 500],
    c: ['电容 / μF', 100, 1, 500],
    f: ['频率 / Hz', 50, 1, 500],
    p: ['初相 / °', 30, -180, 180],
    t: ['时间 / ms', 5, 0, 500],
    z: ['补偿电容 / μF', 20, 1, 500]
  }
  const keySets = ['ur','urb','urb','urb','urb','urb','urct','urlt','urlct','ufpt','urlcf','urlcf','urlfz','urlcf']

  let lab = 0, parallel = false, showDir = true, zoom = 1, highlight = false, clock = null, values = {}
  const round = x => +Number(x).toPrecision(5)

  function stop() {
    if (clock) { clearInterval(clock); clock = null }
  }

  function renderHtml() {
    stop()
    values = {}
    const keys = keySets[lab]
    const toggleLabel = ['', '切换串并联', '', '', '切换等效图', '', '切换充放电'][lab]
    return `
      <section class="card">
        <div class="bar mb">
          <div>
            <h2>电路交互实验室（14 个核心物理实验）</h2>
            <small>拖动滑块实时观察拓扑、相量、暂态波形与频率响应曲线</small>
          </div>
          <span class="tag">实时数值求解</span>
        </div>
        <div class="tools">
          ${experiments.map((s, i) => `<button type="button" class="${i === lab ? 'primary' : ''}" onclick="window.CircuitLab.select(${i})">${s}</button>`).join('')}
        </div>
      </section>
      <div class="split">
        <section class="card">
          <div class="bar mb">
            <h3>${experiments[lab]}</h3>
            <div class="tools">
              ${toggleLabel ? `<button type="button" onclick="window.CircuitLab.toggleMode()">${toggleLabel}</button>` : ''}
              <button type="button" onclick="window.CircuitLab.toggleDir()">方向与极性</button>
              <button type="button" onclick="window.CircuitLab.zoomBy(0.25)">放大</button>
              <button type="button" onclick="window.CircuitLab.zoomBy(-0.25)">缩小</button>
              <button type="button" onclick="window.CircuitLab.reset()">默认</button>
            </div>
          </div>
          <div style="overflow:auto"><div id="labDrawing"></div></div>
          <div id="labResults" class="mt"></div>
          <div id="labDesc" class="mut mt">点击图中元件查看伏安关系，点击节点高亮支路。</div>
        </section>
        <section class="card">
          <h3 class="mb">元件参数</h3>
          ${[...keys].map(k => {
            const [label, defVal, min, max] = paramDef[k]
            values[k] = defVal
            return `<div class="line">
              <div class="bar">
                <label for="lab_n_${k}">${label}</label>
                <input id="lab_n_${k}" class="thin" type="number" min="${min}" max="${max}" value="${defVal}" oninput="window.CircuitLab.tune('${k}', this)">
              </div>
              <input id="lab_r_${k}" aria-label="${label}" style="width:100%;margin-top:6px" type="range" min="${min}" max="${max}" value="${defVal}" oninput="window.CircuitLab.tune('${k}', this)">
            </div>`
          }).join('')}
          ${keys.includes('t') ? `<div class="tools mt">
            <button type="button" class="primary" onclick="window.CircuitLab.togglePlay()">播放 / 暂停</button>
            <button type="button" onclick="window.CircuitLab.replay()">从 t=0 重播</button>
          </div>` : ''}
        </section>
      </div>`
  }

  function calc() {
    const drawEl = document.getElementById('labDrawing')
    const resEl = document.getElementById('labResults')
    if (!drawEl || !resEl) return

    const { u, r, b, l, c, f, p, t, z } = values
    const L = l / 1000, C = c * 1e-6, w = 2 * Math.PI * f, T = t / 1000
    const X = w * L - (c ? 1 / (w * C) : 0)
    const Z = Math.hypot(r, X), I = u / Z, A = u / (r + b)
    const a = r / (2 * L), w0 = 1 / Math.sqrt(L * C), ph = p * Math.PI / 180 + w * T
    const para = lab === 2 || (lab === 1 && parallel)
    const two = [1, 2, 3, 4, 5].includes(lab)
    const R = lab === 4 && !parallel ? r * 2 : r

    function step(tx) {
      const h = a * a - w0 * w0, g = Math.sqrt(Math.abs(h))
      return u * (1 - (Math.abs(h) < 1e-7
        ? Math.exp(-a * tx) * (1 + a * tx)
        : h > 0
          ? ((a + g) * Math.exp((-a + g) * tx) - (a - g) * Math.exp((-a - g) * tx)) / (2 * g)
          : Math.exp(-a * tx) * (Math.cos(g * tx) + (a / g) * Math.sin(g * tx))))
    }

    const fn = [
      null, null, null, null, null,
      x => u * u * x / (r + x) ** 2,
      x => u * (parallel ? Math.exp(-x / (r * C)) : 1 - Math.exp(-x / (r * C))),
      x => (u / r) * (1 - Math.exp(-r * x / L)),
      step,
      x => u * Math.cos(w * x + p * Math.PI / 180),
      null, null, null,
      x => u / Math.hypot(r, 2 * Math.PI * x * L - 1 / (2 * Math.PI * x * C))
    ][lab]

    const nj = x => round(x)
    const P = I * I * r, Q = I * I * X, Q2 = Q - w * z * 1e-6 * u * u
    const info = [
      ['I=U/R', `电流 ${nj(u / r)} A，电阻吸收功率 ${nj(u * u / r)} W`],
      para
        ? ['I=U/R_1+U/R_2', `支路电流 ${nj(u / r)} A、${nj(u / b)} A，总电流 ${nj(u / r + u / b)} A`]
        : ['U_2=U\\frac{R_2}{R_1+R_2}', `串联电流 ${nj(A)} A，第二电阻分压 ${nj(A * b)} V`],
      ['I=I_1+I_2', `${nj(u / r + u / b)} A = ${nj(u / r)} A + ${nj(u / b)} A`],
      ['U=U_1+U_2', `${u} V = ${nj(A * r)} V + ${nj(A * b)} V`],
      ['U_{\\rm oc}=U,\\quad R_{\\rm th}=(2R)\\parallel(2R)=R', `两只 ${2 * r} Ω 电阻并联等效为 ${r} Ω，负载电流 ${nj(A)} A`],
      ['P_L=\\frac{U^2 R_L}{(R+R_L)^2}', `当前负载 ${b} Ω 功率 ${nj(u * A - A * A * r)} W，最大传输功率 ${nj(u * u / (4 * r))} W`],
      ['\\tau=RC', `时间常数 ${nj(r * C * 1000)} ms（${parallel ? '零输入放电' : '零状态充电'}）`],
      ['\\tau=L/R', `时间常数 ${nj((L / r) * 1000)} ms`],
      ['\\alpha=\\frac{R}{2L},\\quad \\omega_0=\\frac{1}{\\sqrt{LC}}', `${Math.abs(a - w0) < 1e-7 ? '临界阻尼' : a > w0 ? '过阻尼' : '欠阻尼'} · 初始储能为零`],
      ['u=U_m\\cos(\\omega t+\\varphi)', `幅值 ${u} V，当前相角 ${nj((ph * 180 / Math.PI) % 360)}°`],
      ['Z=R+\\mathrm jX', `电抗 ${nj(X)} Ω，阻抗模 ${nj(Z)} Ω`],
      ['P=I^2R,\\quad Q=I^2X', `有功 ${nj(P)} W，无功 ${nj(Q)} var，视在 ${nj(u * I)} VA`],
      ['Q_2=Q_1-\\omega C_p U^2', `功率因数由 ${nj(r / Z)} 变为 ${nj(P / Math.hypot(P, Q2))}，补偿后无功 ${nj(Q2)} var`],
      ['f_0=\\frac{1}{2\\pi\\sqrt{LC}}', `谐振频率 ${nj(w0 / (2 * Math.PI))} Hz，当前电流 ${nj(I)} A`]
    ][lab]

    const svg = (body, h = 220) => `<svg viewBox="0 0 460 ${h}" style="color:var(--accent);display:block" stroke="currentColor" fill="none" stroke-width="2.4">${body}</svg>`
    const path = d => `<path d="${d}"/>`
    const label = (x, y, txt) => `<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="14.5">${txt}</text>`
    const part = (k, x, y, horiz) => `<g style="cursor:pointer" onclick="window.CircuitLab.describe(${k})" transform="translate(${x} ${y}) rotate(${horiz ? 0 : 90})">${path(['', 'M-40 0h12v-10h56v20h-56v-10M28 0h12', 'M-40 0h35M-5 -21v42M5 -21v42M5 0h35', 'M-40 0h8' + 'a8 8 0 0 1 16 0'.repeat(4) + 'h8'][k])}</g>`

    let s = ''
    if (lab === 9) {
      s = `<circle cx="230" cy="107" r="84"/>` +
        path(`M110 107h240M230 10v194M230 107L${230 + 84 * Math.cos(ph)} ${107 - 84 * Math.sin(ph)}V107`) +
        label(340, 96, '实轴') + label(244, 22, '虚轴')
    } else if (lab === 10 || lab === 11) {
      const y = 100 - 85 * X / Z, x = 60 + 85 * r / Z
      s = path(`M60 100H${x}V${y}L60 100`) + label(35, 120, lab === 10 ? '电阻 R' : '有功 P') + label(x + 6, y, lab === 10 ? '电抗 X' : '无功 Q')
    } else {
      const dis = lab === 6 && parallel
      s = (dis
        ? path('M60 42V182')
        : path('M60 42V86M60 138V182') +
          `<g onclick="window.CircuitLab.describe(0)" style="cursor:pointer"><circle cx="60" cy="112" r="26"/>${label(8, 116, u + ' V')}${lab >= 10 ? path('M43 112q8-18 17 0t17 0') : showDir ? path('M52 102h16M60 94v16M52 122h16') : ''}</g>`) +
        path('M60 182H380V152M380 72V42') +
        (para
          ? path('M60 42H380M212 42V72M212 152V182') + part(1, 212, 112) + label(232, 115, r + ' Ω')
          : path('M60 42H110M190 42H224') + part(1, 150, 42, true) + label(119, 21, R + ' Ω') +
            (lab === 4 && !parallel ? path('M110 42V94M190 42V94') + part(1, 150, 94, true) + label(119, 126, R + ' Ω') : '') +
            ([8, 10, 11, 13].includes(lab) ? part(3, 264, 42, true) + label(225, 21, l + ' mH') : path('M224 42h80')) +
            path('M304 42H380')) +
        (lab === 0 ? path('M380 72V152') : part(two ? 1 : [7, 12].includes(lab) ? 3 : 2, 380, 112) + label(394, 116, two ? b + ' Ω' : lab === 7 || lab === 12 ? l + ' mH' : c + ' μF')) +
        (lab === 12 ? path('M92 42V72M92 152V182') + part(2, 92, 112) + label(94, 156, z + ' μF') : '') +
        (showDir ? path('M84 36l10 6-10 6') + label(76, 28, '电流') : '') +
        `<circle onclick="window.CircuitLab.toggleHighlight()" style="cursor:pointer" cx="${para ? 212 : 380}" cy="42" r="6" fill="currentColor"/>`
      if (highlight) s = `<g style="color:var(--good);stroke-width:3.4">${s}</g>`
    }

    let out = svg(s)
    if (fn) {
      const end = lab === 5 ? Math.max(3 * r, b) : lab === 13 ? Math.max(2 * w0 / Math.PI, f) : lab === 9 ? 2 / f : Math.max(0.001, T * 1.1, lab === 6 ? 5 * r * C : lab === 7 ? 5 * L / r : 6 / a)
      const ys = Array.from({ length: 401 }, (_, j) => fn(Math.max(1e-10, end * j / 400)))
      const mx = Math.max(...ys, 1e-10), mn = Math.min(...ys, 0)
      const yMap = v => 130 - 110 * (v - mn) / (mx - mn)
      const xVal = lab === 5 ? b : lab === 13 ? f : lab === 9 ? T % end : T
      out += svg(
        path('M20 8V130H440') +
        `<polyline stroke="var(--good)" points="${ys.map((v, j) => `${20 + j * 1.04},${yMap(v)}`).join(' ')}"/>` +
        `<circle cx="${20 + 416 * xVal / end}" cy="${yMap(fn(xVal))}" r="4.5" fill="currentColor"/>` +
        label(20, 152, '0') + label(278, 152, nj(end) + (lab === 5 ? ' Ω' : lab === 13 ? ' Hz' : ' s')),
        166
      )
      if (t != null) info[1] += ` · 当前 ${nj(fn(T))}${lab === 7 ? ' A' : ' V'}`
    }

    drawEl.style.width = `${zoom * 100}%`
    drawEl.innerHTML = out
    resEl.innerHTML = window.MathRender.mathBlock(info[0]) + `<p>${info[1]}</p>`
  }

  return {
    renderHtml,
    mount: () => calc(),
    stop,
    select(i) { lab = i; parallel = false; window.App?.render() },
    toggleMode() { parallel = !parallel; calc() },
    toggleDir() { showDir = !showDir; calc() },
    toggleHighlight() { highlight = !highlight; calc() },
    zoomBy(d) { zoom = Math.min(2.6, Math.max(0.75, zoom + d)); calc() },
    reset() { zoom = 1; parallel = false; window.App?.render() },
    tune(k, el) {
      if (!el.value || !el.checkValidity()) return
      values[k] = +el.value
      const nEl = document.getElementById('lab_n_' + k)
      const rEl = document.getElementById('lab_r_' + k)
      if (nEl) nEl.value = el.value
      if (rEl) rEl.value = el.value
      calc()
    },
    togglePlay() {
      if (clock) { stop(); return }
      clock = setInterval(() => {
        values.t = (values.t + 1) % 501
        const nEl = document.getElementById('lab_n_t')
        const rEl = document.getElementById('lab_r_t')
        if (nEl) nEl.value = values.t
        if (rEl) rEl.value = values.t
        calc()
      }, 60)
    },
    replay() { values.t = 0; stop(); this.togglePlay() },
    describe(k) {
      const desc = document.getElementById('labDesc')
      if (!desc) return
      const txt = ['理想电压源维持端电压恒定，电流由外电路决定。', '线性电阻消耗电能并转化为热能。', '电容储存电场能，无冲激电流时端电压连续。', '电感储存磁场能，无冲激电压时电流连续。'][k]
      const tex = ['u=U_s', 'u=Ri', 'i=C\\frac{\\mathrm du}{\\mathrm dt}', 'u=L\\frac{\\mathrm di}{\\mathrm dt}'][k]
      desc.innerHTML = `<p>${txt}</p>${window.MathRender.mathBlock(tex)}`
    }
  }
})()
