window.StudyDiagrams = (() => {
  // Clean, mathematically & electrically accurate vector SVG diagrams (Light & Dark mode aware via CSS variables)
  const wrap = (viewBox, body, caption) => `
    <figure class="diagram-box" onclick="window.App?.enlargeDiagram(this)" title="点击放大查看高清图解">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" class="diagram-svg" role="img" aria-label="${caption}">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1 1.5L9 5L1 8.5Z" fill="currentColor"/>
          </marker>
          <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1 1.5L9 5L1 8.5Z" fill="var(--good)"/>
          </marker>
          <marker id="arrW" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1 1.5L9 5L1 8.5Z" fill="var(--warn)"/>
          </marker>
        </defs>
        ${body}
      </svg>
      <figcaption>${caption}（点击放大）</figcaption>
    </figure>`

  const CIRCUIT = {
    // Ch 1: 关联参考方向 + KCL/KVL
    1: wrap('0 0 640 220', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <!-- Left: Associated Reference Direction -->
        <rect x="20" y="16" width="280" height="188" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="160" y="42" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">关联参考方向（p = ui &gt; 0 吸收）</text>
        <path d="M55 118H110M210 118H265"/>
        <rect x="110" y="96" width="100" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="160" y="123" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">二端元件</text>
        <path d="M62 104h34" stroke="var(--good)" marker-end="url(#arrG)"/>
        <text x="76" y="94" fill="var(--good)" stroke="none" font-size="14" font-weight="700">i</text>
        <text x="104" y="86" fill="var(--danger)" stroke="none" font-size="16" font-weight="700">+</text>
        <text x="160" y="84" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="14" font-weight="700">u</text>
        <text x="208" y="86" fill="var(--danger)" stroke="none" font-size="18" font-weight="700">−</text>
        <text x="160" y="176" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12.5">电流 i 从电压正端(+)流入、负端(−)流出</text>

        <!-- Right: KCL node & KVL loop -->
        <rect x="320" y="16" width="300" height="188" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="470" y="42" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">两类约束：KCL 节点 &amp; KVL 回路</text>
        <circle cx="405" cy="116" r="5" fill="var(--accent)" stroke="none"/>
        <path d="M342 84L397 112" stroke="var(--good)" marker-end="url(#arrG)"/>
        <path d="M342 148L397 120" stroke="var(--good)" marker-end="url(#arrG)"/>
        <path d="M412 116H465" stroke="var(--danger)" marker-end="url(#arr)"/>
        <text x="348" y="78" fill="var(--good)" stroke="none" font-size="13">i₁</text>
        <text x="348" y="165" fill="var(--good)" stroke="none" font-size="13">i₂</text>
        <text x="435" y="108" fill="var(--danger)" stroke="none" font-size="13">i₃=i₁+i₂</text>
        <!-- KVL Loop -->
        <rect x="492" y="72" width="102" height="84" rx="6" stroke="var(--accent)"/>
        <path d="M528 102A18 18 0 1 1 524 124" stroke="var(--warn)" marker-end="url(#arrW)"/>
        <text x="543" y="119" text-anchor="middle" fill="var(--warn)" stroke="none" font-size="12" font-weight="700">Σu=0</text>
        <text x="470" y="182" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12.5">KCL 约束节点电流；KVL 约束闭合回路电压</text>
      </g>`, '图 1：关联参考方向与基尔霍夫两类拓扑约束示意图'),

    // Ch 2: Y-Δ 等效 & 电源等效变换
    2: wrap('0 0 640 220', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="300" height="192" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="166" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">电阻 Y 形 ⇄ Δ 形等效变换</text>
        <!-- Y -->
        <circle cx="92" cy="116" r="3.5" fill="var(--accent)"/>
        <path d="M92 64V116M92 116L48 164M92 116L136 164" stroke="var(--accent)"/>
        <text x="98" y="88" fill="var(--ink)" stroke="none" font-size="12.5">R₁</text>
        <text x="50" y="136" fill="var(--ink)" stroke="none" font-size="12.5">R₂</text>
        <text x="120" y="136" fill="var(--ink)" stroke="none" font-size="12.5">R₃</text>
        <text x="166" y="122" text-anchor="middle" fill="var(--good)" stroke="none" font-size="20" font-weight="700">⇄</text>
        <!-- Delta -->
        <path d="M242 64L196 164H288Z" stroke="var(--good)"/>
        <text x="200" y="114" fill="var(--ink)" stroke="none" font-size="12">R₁₂</text>
        <text x="266" y="114" fill="var(--ink)" stroke="none" font-size="12">R₃₁</text>
        <text x="242" y="180" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">R₂₃</text>
        <text x="166" y="198" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="11.5">对称时 R_Δ = 3 R_Y（仅对外端口等效）</text>

        <rect x="330" y="14" width="294" height="192" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="477" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">实际电源两种模型等效互换</text>
        <!-- Voltage source + R -->
        <path d="M362 74H396M436 74H456M362 74V94M362 134V156H456" stroke="var(--accent)"/>
        <circle cx="362" cy="114" r="20" stroke="var(--accent)"/>
        <text x="362" y="109" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="13">+</text>
        <text x="362" y="126" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13">−</text>
        <rect x="396" y="64" width="40" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="416" y="58" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">R_s</text>
        <text x="362" y="174" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">u_s</text>
        <text x="480" y="120" text-anchor="middle" fill="var(--good)" stroke="none" font-size="18" font-weight="700">⇄</text>
        <!-- Current source || R -->
        <path d="M512 74H596M512 156H596M512 74V94M512 134V156M562 74V94M562 134V156" stroke="var(--good)"/>
        <circle cx="512" cy="114" r="20" stroke="var(--good)"/>
        <path d="M512 126V102" stroke="var(--good)" marker-end="url(#arrG)"/>
        <rect x="552" y="94" width="20" height="40" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="582" y="118" fill="var(--ink)" stroke="none" font-size="12">R_s</text>
        <text x="512" y="174" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">i_s=u_s/R_s</text>
        <text x="477" y="198" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="11.5">电流源箭头指向电压源正极(+)</text>
      </g>`, '图 2：Y–Δ 星三角变换与实际电源戴维宁/诺顿模型互换'),

    // Ch 3: 节点电压法与超节点
    3: wrap('0 0 640 215', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">节点电压法与超节点（Supernode）处理示意图</text>
        <!-- Ground bus -->
        <path d="M80 164H560M320 164V178M306 178H334M311 184H329M316 190H324" stroke="var(--mut)"/>
        <!-- Left I_s -->
        <path d="M96 164V132M96 92V76H180" stroke="var(--accent)"/>
        <circle cx="96" cy="112" r="20" stroke="var(--accent)"/>
        <path d="M96 122V100" stroke="var(--accent)" marker-end="url(#arr)"/>
        <text x="64" y="116" fill="var(--accent)" stroke="none" font-size="13">I_s</text>
        <!-- Node 1 & R1 -->
        <circle cx="180" cy="76" r="5" fill="var(--danger)" stroke="none"/>
        <text x="180" y="64" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="13" font-weight="700">节点① u₁</text>
        <path d="M180 76V96M180 136V164"/>
        <rect x="170" y="96" width="20" height="40" rx="3" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="155" y="120" fill="var(--ink)" stroke="none" font-size="12">G₁</text>
        <!-- Ideal voltage source between node 1 & 2 (Supernode dashed box) -->
        <rect x="158" y="48" width="244" height="52" rx="14" stroke="var(--warn)" stroke-dasharray="6 4" fill="var(--warn-soft)" fill-opacity=".35"/>
        <path d="M180 76H262M298 76H380" stroke="var(--accent)"/>
        <circle cx="280" cy="76" r="18" stroke="var(--warn)" fill="var(--surface)"/>
        <text x="272" y="81" fill="var(--danger)" stroke="none" font-size="14" font-weight="700">+</text>
        <text x="285" y="81" fill="var(--ink)" stroke="none" font-size="14">−</text>
        <text x="280" y="112" text-anchor="middle" fill="var(--warn)" stroke="none" font-size="12.5" font-weight="700">超节点约束：u₁ − u₂ = U_s</text>
        <!-- Node 2 & R2, R3 -->
        <circle cx="380" cy="76" r="5" fill="var(--danger)" stroke="none"/>
        <text x="380" y="64" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="13" font-weight="700">节点② u₂</text>
        <path d="M380 76V96M380 136V164M380 76H520V96M520 136V164"/>
        <rect x="370" y="96" width="20" height="40" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="396" y="120" fill="var(--ink)" stroke="none" font-size="12">G₂</text>
        <rect x="510" y="96" width="20" height="40" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="538" y="120" fill="var(--ink)" stroke="none" font-size="12">G₃</text>
        <text x="320" y="154" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">参考节点 (0 V)：对外边界列 1 个合并 KCL + 1 个电压源约束方程</text>
      </g>`, '图 3：节点电压法中的超节点（虚线框）与参考地处理'),

    // Ch 4: 戴维宁等效与最大功率传输曲线
    4: wrap('0 0 640 215', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="320" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="176" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">戴维宁等效单口网络</text>
        <rect x="36" y="62" width="168" height="106" rx="10" stroke="var(--accent)" stroke-dasharray="6 4" fill="var(--accent-soft)" fill-opacity=".4"/>
        <path d="M74 84V96M74 136V150H268V134M74 84H118M162 84H268V94"/>
        <circle cx="74" cy="116" r="19" stroke="var(--accent)" fill="var(--surface)"/>
        <text x="74" y="112" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="13">+</text>
        <text x="74" y="128" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="13">−</text>
        <text x="48" y="120" fill="var(--accent)" stroke="none" font-size="12.5">U_oc</text>
        <rect x="118" y="74" width="44" height="20" rx="3" fill="var(--surface)" stroke="var(--accent)"/>
        <text x="140" y="68" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">R_eq</text>
        <circle cx="214" cy="84" r="3.5" fill="var(--danger)"/>
        <circle cx="214" cy="150" r="3.5" fill="var(--danger)"/>
        <text x="214" y="74" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="12">a</text>
        <text x="214" y="167" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="12">b</text>
        <rect x="258" y="94" width="20" height="40" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="294" y="118" fill="var(--good)" stroke="none" font-size="13" font-weight="700">R_L</text>
        <text x="176" y="188" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="11.5">含受控源时用外施电源法 R_eq = U_t / I_t</text>

        <rect x="350" y="14" width="274" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="487" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">最大功率传输曲线</text>
        <path d="M384 166V54M384 166H600" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M384 166 Q418 76 456 76 Q518 76 592 146" stroke="var(--good)" stroke-width="2.8"/>
        <path d="M456 76V166M384 76H456" stroke="var(--warn)" stroke-dasharray="4 3"/>
        <circle cx="456" cy="76" r="4.5" fill="var(--danger)" stroke="none"/>
        <text x="456" y="183" text-anchor="middle" fill="var(--warn)" stroke="none" font-size="12" font-weight="700">R_L = R_eq</text>
        <text x="530" y="72" fill="var(--danger)" stroke="none" font-size="12" font-weight="700">P_max = U_oc²/(4R_eq)</text>
        <text x="372" y="64" fill="var(--mut)" stroke="none" font-size="12">P_L</text>
        <text x="596" y="182" fill="var(--mut)" stroke="none" font-size="12">R_L</text>
      </g>`, '图 4：戴维宁等效电路与最大功率传输匹配点（η=50%）'),

    // Ch 5: 理想运放反相/同相比例放大器
    5: wrap('0 0 640 215', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">理想运算放大器（负反馈：虚短 u₊ = u₋，虚断 i₊ = i₋ = 0）</text>
        <!-- Left: Inverting -->
        <path d="M44 102H80M124 102H172M148 102V64H180M224 64H258V118H236M148 134H172M148 134V162M138 162H158" stroke="var(--accent)"/>
        <rect x="80" y="92" width="44" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="102" y="86" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">R₁</text>
        <rect x="180" y="54" width="44" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="202" y="49" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">R_f</text>
        <polygon points="172,86 172,150 236,118" fill="var(--surface-2)" stroke="var(--accent)"/>
        <text x="182" y="106" fill="var(--danger)" stroke="none" font-size="14" font-weight="700">−</text>
        <text x="182" y="138" fill="var(--good)" stroke="none" font-size="14" font-weight="700">+</text>
        <text x="42" y="94" fill="var(--ink)" stroke="none" font-size="12.5">u_i</text>
        <text x="272" y="122" fill="var(--danger)" stroke="none" font-size="12.5" font-weight="700">u_o=−(R_f/R₁)u_i</text>
        <text x="160" y="186" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">反相比例放大器（虚地 u₋ = 0）</text>

        <!-- Right: Non-inverting -->
        <path d="M396 134H442M416 102H442M416 102V162M406 162H426M416 102V64H452M496 64H528V118H506" stroke="var(--good)"/>
        <rect x="406" y="114" width="20" height="32" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="394" y="133" text-anchor="end" fill="var(--ink)" stroke="none" font-size="12">R₁</text>
        <rect x="452" y="54" width="44" height="20" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="474" y="49" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">R_f</text>
        <polygon points="442,86 442,150 506,118" fill="var(--surface-2)" stroke="var(--good)"/>
        <text x="452" y="106" fill="var(--danger)" stroke="none" font-size="14" font-weight="700">−</text>
        <text x="452" y="138" fill="var(--good)" stroke="none" font-size="14" font-weight="700">+</text>
        <text x="394" y="148" fill="var(--ink)" stroke="none" font-size="12.5">u_i</text>
        <text x="536" y="122" fill="var(--good)" stroke="none" font-size="12.5" font-weight="700">u_o=(1+R_f/R₁)u_i</text>
        <text x="492" y="186" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">同相比例放大器（u₋ = u₊ = u_i）</text>
      </g>`, '图 5：理想运算放大器反相与同相比例电路拓扑对比'),

    // Ch 6: 储能元件 C & L 对偶特性
    6: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="294" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="163" y="38" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">电容元件 C（储存电场能）</text>
        <path d="M72 96H148M148 70V122M164 70V122M164 96H246" stroke="var(--accent)"/>
        <path d="M84 82H122" stroke="var(--good)" marker-end="url(#arrG)"/>
        <text x="102" y="75" fill="var(--good)" stroke="none" font-size="13">i_C</text>
        <text x="134" y="138" fill="var(--danger)" stroke="none" font-size="13">+ u_C −</text>
        <text x="163" y="162" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5">i_C = C du_C/dt · 直流稳态相当于开路</text>
        <text x="163" y="180" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">无冲激电流时 u_C(0⁺) = u_C(0⁻)</text>

        <rect x="330" y="14" width="294" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="477" y="38" text-anchor="middle" fill="var(--good)" stroke="none" font-size="14" font-weight="700">电感元件 L（储存磁场能）</text>
        <path d="M386 96H432 a11 11 0 0 1 22 0 a11 11 0 0 1 22 0 a11 11 0 0 1 22 0 a11 11 0 0 1 22 0 H564" stroke="var(--good)"/>
        <path d="M396 82H430" stroke="var(--accent)" marker-end="url(#arr)"/>
        <text x="412" y="75" fill="var(--accent)" stroke="none" font-size="13">i_L</text>
        <text x="454" y="132" fill="var(--danger)" stroke="none" font-size="13">+ u_L −</text>
        <text x="477" y="162" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5">u_L = L di_L/dt · 直流稳态相当于短路</text>
        <text x="477" y="180" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">无冲激电压时 i_L(0⁺) = i_L(0⁻)</text>
      </g>`, '图 6：电容与电感元件的关联方向及对偶连续性规律'),

    // Ch 7: 一阶三要素与二阶 RLC 三种阻尼波形
    7: wrap('0 0 640 215', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="294" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="163" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">一阶电路三要素响应曲线</text>
        <path d="M48 168V56M48 168H284" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M48 76H278" stroke="var(--warn)" stroke-dasharray="5 4"/>
        <path d="M48 152 C92 102 146 80 278 77" stroke="var(--accent)" stroke-width="2.6"/>
        <path d="M48 152 L114 76" stroke="var(--good)" stroke-dasharray="4 3"/>
        <circle cx="114" cy="168" r="3" fill="var(--good)"/>
        <text x="34" y="80" fill="var(--warn)" stroke="none" font-size="11.5">f(∞)</text>
        <text x="26" y="155" fill="var(--accent)" stroke="none" font-size="11.5">f(0⁺)</text>
        <text x="114" y="184" text-anchor="middle" fill="var(--good)" stroke="none" font-size="12">t = τ（切线交终值）</text>

        <rect x="330" y="14" width="294" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="477" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">二阶 RLC 零输入三种阻尼形态</text>
        <path d="M362 126H600M362 174V56" stroke="var(--mut)" marker-end="url(#arr)"/>
        <!-- Overdamped -->
        <path d="M362 66 C410 74 470 112 592 124" stroke="var(--accent)"/>
        <!-- Critical -->
        <path d="M362 66 C398 92 435 122 592 126" stroke="var(--good)" stroke-dasharray="6 3"/>
        <!-- Underdamped -->
        <path d="M362 66 C382 110 398 160 422 156 C446 152 458 104 484 108 C510 112 522 136 552 132 C572 129 582 124 594 126" stroke="var(--danger)"/>
        <text x="530" y="74" fill="var(--accent)" stroke="none" font-size="11.5">过阻尼 α&gt;ω₀</text>
        <text x="530" y="92" fill="var(--good)" stroke="none" font-size="11.5">临界 α=ω₀</text>
        <text x="530" y="110" fill="var(--danger)" stroke="none" font-size="11.5">欠阻尼 α&lt;ω₀（振荡）</text>
      </g>`, '图 7：一阶电路三要素指数曲线与二阶 RLC 三种阻尼对比'),

    // Ch 8: 相量法与 R/L/C 相位差
    8: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">复平面相量与 R、L、C 元件电压/电流相位关系</text>
        <!-- Rotating phasor -->
        <circle cx="150" cy="116" r="56" stroke="var(--edge)"/>
        <path d="M84 116H226M150 54V178" stroke="var(--mut)"/>
        <path d="M150 116L194 78" stroke="var(--accent)" stroke-width="2.8" marker-end="url(#arr)"/>
        <path d="M174 116A24 24 0 0 0 168 100" stroke="var(--warn)"/>
        <text x="178" y="108" fill="var(--warn)" stroke="none" font-size="12">φ</text>
        <text x="200" y="76" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">Ů = U∠φ</text>
        <text x="220" y="110" fill="var(--mut)" stroke="none" font-size="11.5">+1</text>
        <text x="156" y="62" fill="var(--mut)" stroke="none" font-size="11.5">+j</text>

        <!-- R, L, C phase vectors -->
        <g transform="translate(310,116)">
          <path d="M0 0H76" stroke="var(--good)" stroke-width="2.6" marker-end="url(#arrG)"/>
          <path d="M0 0H54" stroke="var(--accent)" stroke-width="2.6" marker-end="url(#arr)"/>
          <text x="38" y="20" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">电阻：同相</text>
        </g>
        <g transform="translate(432,126)">
          <path d="M0 0H62" stroke="var(--good)" stroke-width="2.6" marker-end="url(#arrG)"/>
          <path d="M0 0V-58" stroke="var(--danger)" stroke-width="2.6" marker-end="url(#arr)"/>
          <text x="48" y="-36" fill="var(--danger)" stroke="none" font-size="12">Ů_L 超前 90°</text>
          <text x="40" y="20" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">电感：×jωL</text>
        </g>
        <g transform="translate(534,88)">
          <path d="M0 0H62" stroke="var(--good)" stroke-width="2.6" marker-end="url(#arrG)"/>
          <path d="M0 0V58" stroke="var(--accent)" stroke-width="2.6" marker-end="url(#arr)"/>
          <text x="10" y="54" fill="var(--accent)" stroke="none" font-size="12">Ů_C 滞后 90°</text>
          <text x="36" y="78" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">电容：1/(jωC)</text>
        </g>
      </g>`, '图 8：有效值相量表示与 R/L/C 元件 90° 相位关系'),

    // Ch 9: 阻抗三角形、功率三角形与功率因数补偿
    9: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="290" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="161" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">阻抗三角形与复功率三角形</text>
        <path d="M56 154H236V66Z" fill="var(--accent-soft)" fill-opacity=".5" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="146" y="172" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5">R（或有功 P = UIcosφ）</text>
        <text x="244" y="114" fill="var(--danger)" stroke="none" font-size="12.5">X / Q</text>
        <text x="128" y="102" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">|Z| / S</text>
        <text x="86" y="146" fill="var(--warn)" stroke="none" font-size="12">φ</text>

        <rect x="322" y="14" width="302" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="473" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">感性负载并联电容提高功率因数</text>
        <path d="M358 154H546" stroke="var(--good)" stroke-width="2.6" marker-end="url(#arrG)"/>
        <path d="M358 154L526 70" stroke="var(--danger)" stroke-width="2.4" marker-end="url(#arr)"/>
        <path d="M358 154L538 118" stroke="var(--accent)" stroke-width="2.8" marker-end="url(#arr)"/>
        <path d="M526 70V116" stroke="var(--warn)" stroke-dasharray="4 3" marker-end="url(#arrW)"/>
        <text x="448" y="172" text-anchor="middle" fill="var(--good)" stroke="none" font-size="12">有功功率 P 不变</text>
        <text x="536" y="96" fill="var(--warn)" stroke="none" font-size="12">−Q_C</text>
        <text x="438" y="98" fill="var(--danger)" stroke="none" font-size="12">补偿前 φ₁</text>
        <text x="488" y="146" fill="var(--accent)" stroke="none" font-size="12" font-weight="700">补偿后 φ₂ ↓</text>
      </g>`, '图 9：阻抗/功率三角形与并联电容无功补偿相量原理'),

    // Ch 10: 互感同名端与理想变压器
    10: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="294" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="163" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">耦合电感同名端（•）与去耦等效</text>
        <path d="M62 72H102 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 H202 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 H282" stroke="var(--accent)"/>
        <circle cx="102" cy="56" r="4" fill="var(--danger)" stroke="none"/>
        <circle cx="202" cy="56" r="4" fill="var(--danger)" stroke="none"/>
        <text x="132" y="102" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">L₁</text>
        <text x="232" y="102" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">L₂</text>
        <path d="M126 50Q178 36 230 50" stroke="var(--good)" marker-start="url(#arrG)" marker-end="url(#arrG)"/>
        <text x="178" y="66" text-anchor="middle" fill="var(--good)" stroke="none" font-size="12" font-weight="700">M</text>
        <text x="163" y="138" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5">顺接串联：L_eq = L₁ + L₂ + 2M</text>
        <text x="163" y="162" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12.5">反接串联：L_eq = L₁ + L₂ − 2M</text>

        <rect x="330" y="14" width="294" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="477" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">理想变压器（变比 n : 1）</text>
        <path d="M366 72H432V150H366" stroke="var(--accent)"/>
        <path d="M588 72H522V150H588" stroke="var(--good)"/>
        <path d="M472 68V154M482 68V154" stroke="var(--mut)" stroke-width="2.8"/>
        <circle cx="422" cy="82" r="4" fill="var(--danger)" stroke="none"/>
        <circle cx="532" cy="82" r="4" fill="var(--danger)" stroke="none"/>
        <text x="380" y="114" fill="var(--accent)" stroke="none" font-size="13">+ u₁ −</text>
        <text x="536" y="114" fill="var(--good)" stroke="none" font-size="13">+ u₂ −</text>
        <text x="477" y="62" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12.5" font-weight="700">n : 1</text>
        <text x="477" y="176" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">u₁=n u₂ · i₁=−i₂/n · Z_in = n² Z_L</text>
      </g>`, '图 10：互感同名端判别规则与理想变压器阻抗变换'),

    // Ch 11: RLC 串联谐振曲线与通频带
    11: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">RLC 串联谐振曲线、品质因数 Q 与半功率通频带 B</text>
        <path d="M74 162V52M74 162H580" stroke="var(--mut)" marker-end="url(#arr)"/>
        <!-- Sharp resonance curve -->
        <path d="M84 158 C180 154 246 138 286 78 C306 50 322 50 342 78 C382 138 450 154 560 158" stroke="var(--accent)" stroke-width="2.8"/>
        <!-- Half power line 0.707 I0 -->
        <path d="M74 96H412M314 58V162M272 96V162M356 96V162" stroke="var(--warn)" stroke-dasharray="4 3"/>
        <path d="M274 128H354" stroke="var(--good)" stroke-width="2.4" marker-start="url(#arrG)" marker-end="url(#arrG)"/>
        <text x="314" y="122" text-anchor="middle" fill="var(--good)" stroke="none" font-size="12" font-weight="700">B = ω₀/Q</text>
        <text x="314" y="178" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="12.5" font-weight="700">ω₀ = 1/√(LC)</text>
        <text x="258" y="178" fill="var(--mut)" stroke="none" font-size="11.5">ω₁</text>
        <text x="358" y="178" fill="var(--mut)" stroke="none" font-size="11.5">ω₂</text>
        <text x="82" y="92" fill="var(--warn)" stroke="none" font-size="11.5">0.707 I₀</text>
        <text x="430" y="84" fill="var(--ink)" stroke="none" font-size="12.5">谐振时：Z=R 最小，I=U/R 最大</text>
        <text x="430" y="106" fill="var(--danger)" stroke="none" font-size="12.5">U_L = U_C = Q·U（过电压！）</text>
      </g>`, '图 11：RLC 串联谐振幅频特性与半功率带宽 Δω = ω₀/Q'),

    // Ch 12: 三相电路 Y/Δ 与线相电压相量
    12: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">对称三相星形（Y）联结与线电压/相电压 30° 相位关系</text>
        <!-- Left: Y connection -->
        <circle cx="154" cy="118" r="4" fill="var(--ink)"/>
        <path d="M154 118V66M154 118L104 152M154 118L204 152" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="154" y="58" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">A</text>
        <text x="92" y="160" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">C</text>
        <text x="210" y="160" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">B</text>
        <text x="164" y="114" fill="var(--mut)" stroke="none" font-size="12">N</text>
        <!-- Right: Phasor star -->
        <g transform="translate(432,126)">
          <path d="M0 0L66 0" stroke="var(--accent)" stroke-width="2.4" marker-end="url(#arr)"/>
          <path d="M0 0L-33 56" stroke="var(--accent)" stroke-width="2.4" marker-end="url(#arr)"/>
          <path d="M0 0L-33 -56" stroke="var(--accent)" stroke-width="2.4" marker-end="url(#arr)"/>
          <path d="M0 0L98 -56" stroke="var(--good)" stroke-width="2.8" marker-end="url(#arrG)"/>
          <text x="72" y="14" fill="var(--accent)" stroke="none" font-size="12">Ů_A</text>
          <text x="-54" y="58" fill="var(--accent)" stroke="none" font-size="12">Ů_B</text>
          <text x="-54" y="-50" fill="var(--accent)" stroke="none" font-size="12">Ů_C</text>
          <text x="102" y="-52" fill="var(--good)" stroke="none" font-size="12.5" font-weight="700">Ů_AB = √3 Ů_A∠30°</text>
        </g>
        <text x="154" y="178" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">对称 Y：U_L = √3 U_P，I_L = I_P</text>
      </g>`, '图 12：对称三相 Y 形电源与线电压超前相电压 30° 相量图'),

    // Ch 13: 非正弦周期信号频谱
    13: wrap('0 0 640 195', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="166" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">周期非正弦波形与离散幅度频谱（谐波叠加）</text>
        <path d="M44 114H284M44 156V60" stroke="var(--mut)"/>
        <path d="M56 114V74H112V150H168V74H224V150H270" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="164" y="170" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">时域周期方波 f(t)</text>
        <path d="M342 152H602M342 152V60" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M384 152V74M442 152V118M500 152V132M558 152V140" stroke="var(--good)" stroke-width="4"/>
        <text x="384" y="168" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5">ω₁</text>
        <text x="442" y="168" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5">3ω₁</text>
        <text x="500" y="168" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5">5ω₁</text>
        <text x="558" y="168" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="11.5">7ω₁</text>
        <text x="490" y="84" fill="var(--good)" stroke="none" font-size="12.5">各次谐波分别画相量图求解，最后时域叠加！</text>
      </g>`, '图 13：非正弦周期信号的奇次谐波离散频谱示意图'),

    // Ch 14: 复频域运算电路模型
    14: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="294" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="163" y="38" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="14" font-weight="700">电容的 s 域运算电路（串联模型）</text>
        <path d="M48 106H92M148 106H188M226 106H276" stroke="var(--accent)"/>
        <rect x="92" y="92" width="56" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="120" y="111" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">1/(sC)</text>
        <circle cx="207" cy="106" r="19" stroke="var(--danger)"/>
        <text x="198" y="111" fill="var(--danger)" stroke="none" font-size="13">+</text>
        <text x="214" y="111" fill="var(--ink)" stroke="none" font-size="13">−</text>
        <text x="207" y="142" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="12.5">u_C(0⁻)/s</text>
        <text x="163" y="172" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">附加电源极性与 u_C(0⁻) 方向一致</text>

        <rect x="330" y="14" width="294" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="477" y="38" text-anchor="middle" fill="var(--good)" stroke="none" font-size="14" font-weight="700">电感的 s 域运算电路（串联模型）</text>
        <path d="M362 106H406M462 106H502M540 106H590" stroke="var(--good)"/>
        <rect x="406" y="92" width="56" height="28" rx="4" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="434" y="111" text-anchor="middle" fill="var(--good)" stroke="none" font-size="13" font-weight="700">sL</text>
        <circle cx="521" cy="106" r="19" stroke="var(--danger)"/>
        <text x="512" y="111" fill="var(--ink)" stroke="none" font-size="13">−</text>
        <text x="528" y="111" fill="var(--danger)" stroke="none" font-size="13">+</text>
        <text x="521" y="142" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="12.5">L i_L(0⁻)</text>
        <text x="477" y="172" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">注意！电感串联初值源极性与电流关联反向</text>
      </g>`, '图 14：电容与电感 s 域运算电路（含初始储能附加电源方向）'),

    // Ch 15: 拓扑树、基本割集与状态变量
    15: wrap('0 0 640 195', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="166" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">有向图、树支（实线）、连支（虚线）与基本割集</text>
        <!-- Nodes -->
        <circle cx="140" cy="76" r="6" fill="var(--accent)"/>
        <circle cx="270" cy="76" r="6" fill="var(--accent)"/>
        <circle cx="270" cy="148" r="6" fill="var(--accent)"/>
        <circle cx="140" cy="148" r="6" fill="var(--accent)"/>
        <!-- Tree branches (solid) -->
        <path d="M146 76H264M270 82V142M140 82V142" stroke="var(--accent)" stroke-width="3"/>
        <!-- Links (dashed) -->
        <path d="M146 148H264M145 81L265 143" stroke="var(--warn)" stroke-dasharray="6 4"/>
        <!-- Cutset ellipse -->
        <ellipse cx="140" cy="76" rx="34" ry="26" stroke="var(--good)" stroke-dasharray="4 3"/>
        <text x="340" y="80" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">实线 = 树支（n − 1 = 3 条，无闭合回路）</text>
        <text x="340" y="106" fill="var(--warn)" stroke="none" font-size="13" font-weight="700">虚线 = 连支（b − n + 1 = 2 条，各定一基本回路）</text>
        <text x="340" y="132" fill="var(--good)" stroke="none" font-size="13" font-weight="700">绿圈 = 割集（每条树支对应唯一基本割集）</text>
        <text x="340" y="156" fill="var(--mut)" stroke="none" font-size="12">第六版 §15.8：常态树选树支电容电压与连支电感电流作状态变量</text>
      </g>`, '图 15：电路拓扑矩阵（A / B / Q）的树支、连支与基本割集'),

    // Ch 16: 二端口网络参考方向
    16: wrap('0 0 640 195', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="166" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">二端口网络标准参考方向（两端电流均取流入，T 参数输出取流出）</text>
        <rect x="210" y="64" width="220" height="88" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="320" y="114" text-anchor="middle" fill="var(--accent)" stroke="none" font-size="16" font-weight="700">线性无源二端口 N</text>
        <path d="M110 84H210M110 132H210M430 84H530M430 132H530"/>
        <path d="M132 72H184" stroke="var(--good)" marker-end="url(#arrG)"/>
        <path d="M508 72H456" stroke="var(--good)" marker-end="url(#arrG)"/>
        <text x="158" y="65" text-anchor="middle" fill="var(--good)" stroke="none" font-size="13" font-weight="700">İ₁</text>
        <text x="482" y="65" text-anchor="middle" fill="var(--good)" stroke="none" font-size="13" font-weight="700">İ₂</text>
        <text x="96" y="112" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="13">+ Ů₁ −</text>
        <text x="546" y="112" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="13">+ Ů₂ −</text>
        <text x="320" y="170" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">端口条件：上端流入电流必须严格等于下端流出电流</text>
      </g>`, '图 16：二端口网络标准 Z / Y / H 参数端口参考方向'),

    // Ch 17: 非线性工作点 Q 与小信号切线
    17: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">非线性电路：静态工作点 Q（负载线交点）与小信号切线电阻 r_d</text>
        <path d="M90 166V54M90 166H360" stroke="var(--mut)" marker-end="url(#arr)"/>
        <!-- Nonlinear curve -->
        <path d="M90 166 Q190 162 248 118 T316 58" stroke="var(--accent)" stroke-width="2.8"/>
        <!-- Load line -->
        <path d="M90 76L320 166" stroke="var(--danger)" stroke-width="2.2"/>
        <!-- Tangent at Q -->
        <path d="M180 154L276 76" stroke="var(--good)" stroke-dasharray="5 3" stroke-width="2.4"/>
        <circle cx="222" cy="126" r="5" fill="var(--warn)" stroke="none"/>
        <text x="234" y="130" fill="var(--warn)" stroke="none" font-size="13" font-weight="700">Q (U_Q, I_Q)</text>
        <text x="320" y="182" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="12">U_s</text>
        <text x="74" y="78" fill="var(--danger)" stroke="none" font-size="12">U_s/R</text>
        <text x="394" y="88" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">蓝线：非线性伏安曲线 i = f(u)</text>
        <text x="394" y="114" fill="var(--danger)" stroke="none" font-size="13" font-weight="700">红线：外电路负载线 u = U_s − Ri</text>
        <text x="394" y="140" fill="var(--good)" stroke="none" font-size="13" font-weight="700">绿虚线：Q 点切线斜率 1/r_d = di/du|_Q</text>
      </g>`, '图 17：非线性电路直流负载线、静态工作点 Q 与小信号线性化'),

    // Ch 18: 均匀传输线分布参数微元
    18: wrap('0 0 640 195', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="166" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">均匀传输线分布参数微元段 Δx（原参数 R₀, L₀, G₀, C₀）</text>
        <path d="M74 82H130M184 82H220 a9 9 0 0 1 18 0 a9 9 0 0 1 18 0 a9 9 0 0 1 18 0 H556M74 150H556" stroke="var(--accent)"/>
        <rect x="130" y="72" width="54" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="157" y="66" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">R₀Δx</text>
        <text x="247" y="66" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="12">L₀Δx</text>
        <!-- Shunt G0 & C0 -->
        <path d="M356 82V100M356 132V150M456 82V110M442 110H470M442 122H470M456 122V150" stroke="var(--good)"/>
        <rect x="346" y="100" width="20" height="32" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="388" y="120" fill="var(--good)" stroke="none" font-size="12">G₀Δx</text>
        <text x="488" y="120" fill="var(--good)" stroke="none" font-size="12">C₀Δx</text>
        <text x="320" y="170" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">无损线（R₀=G₀=0）：波阻抗 Z_c = √(L₀/C₀)，波速 v = 1/√(L₀C₀)</text>
      </g>`, '图 18：均匀传输线微元段等效电路与无损线波阻抗公式')
  }

  const COMPLEX = {
    // Ch 0: 复平面极坐标 & 3次方根分布
    0: wrap('0 0 640 215', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="296" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="164" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">复平面向量与主辐角 arg z ∈ (−π, π]</text>
        <path d="M46 134H284M154 184V52" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M154 134L228 74" stroke="var(--accent)" stroke-width="2.8" marker-end="url(#arr)"/>
        <path d="M228 74V134M154 74H228" stroke="var(--edge)" stroke-dasharray="4 3"/>
        <path d="M186 134A32 32 0 0 0 179 114" stroke="var(--warn)"/>
        <text x="190" y="124" fill="var(--warn)" stroke="none" font-size="12">θ</text>
        <text x="236" y="74" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">z = x+iy = re^{iθ}</text>
        <text x="276" y="150" fill="var(--mut)" stroke="none" font-size="12">Re</text>
        <text x="162" y="60" fill="var(--mut)" stroke="none" font-size="12">Im</text>

        <rect x="328" y="14" width="296" height="186" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="476" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">n 次方根均布圆周（如 ∛1）</text>
        <path d="M380 122H572M476 52V186" stroke="var(--mut)"/>
        <circle cx="476" cy="122" r="52" stroke="var(--good)" stroke-dasharray="5 4"/>
        <polygon points="528,122 450,77 450,167" fill="var(--good-soft)" fill-opacity=".45" stroke="var(--good)"/>
        <circle cx="528" cy="122" r="4.5" fill="var(--danger)" stroke="none"/>
        <circle cx="450" cy="77" r="4.5" fill="var(--danger)" stroke="none"/>
        <circle cx="450" cy="167" r="4.5" fill="var(--danger)" stroke="none"/>
        <text x="536" y="118" fill="var(--danger)" stroke="none" font-size="11.5">w₀</text>
        <text x="424" y="74" fill="var(--danger)" stroke="none" font-size="11.5">w₁</text>
        <text x="424" y="178" fill="var(--danger)" stroke="none" font-size="11.5">w₂</text>
      </g>`, '图 C1：复数的极坐标几何表示与 n 次方根正多边形分布'),

    // Ch 1: C-R 方程路径无关推导图
    1: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">复可导路径无关 → 水平与竖直趋近导出 Cauchy-Riemann 方程</text>
        <circle cx="176" cy="116" r="52" fill="var(--accent-soft)" fill-opacity=".45" stroke="var(--accent)" stroke-dasharray="5 4"/>
        <circle cx="176" cy="116" r="4.5" fill="var(--danger)" stroke="none"/>
        <path d="M236 116H186" stroke="var(--good)" stroke-width="2.6" marker-end="url(#arrG)"/>
        <path d="M176 58V106" stroke="var(--warn)" stroke-width="2.6" marker-end="url(#arrW)"/>
        <text x="184" y="132" fill="var(--danger)" stroke="none" font-size="13" font-weight="700">z₀</text>
        <text x="236" y="108" fill="var(--good)" stroke="none" font-size="12">Δz = Δx → f\' = u_x + iv_x</text>
        <text x="186" y="72" fill="var(--warn)" stroke="none" font-size="12">Δz = iΔy → f\' = v_y − iu_y</text>
        <text x="436" y="102" fill="var(--ink)" stroke="none" font-size="13.5" font-weight="700">两极限相等 ⟺ u_x = v_y，u_y = −v_x</text>
        <text x="436" y="130" fill="var(--mut)" stroke="none" font-size="12.5">点解析 = 在 z₀ 整个邻域内（蓝圈）处处可导！</text>
        <text x="436" y="154" fill="var(--danger)" stroke="none" font-size="12">反例：f(z)=|z|² 仅在 z=0 可导，但处处不解析</text>
      </g>`, '图 C2：复可导方向无关性与 Cauchy-Riemann 方程几何直觉'),

    // Ch 2: 复合闭路定理与柯西积分公式
    2: wrap('0 0 640 210', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="180" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">多连通域复合闭路定理：外闭路积分 = 各奇点小圆正向积分之和</text>
        <!-- Outer contour C -->
        <ellipse cx="220" cy="118" rx="145" ry="62" fill="var(--accent-soft)" fill-opacity=".35" stroke="var(--accent)" stroke-width="2.6"/>
        <path d="M220 56L208 56" stroke="var(--accent)" marker-end="url(#arr)"/>
        <text x="350" y="74" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">C（逆时针）</text>
        <!-- Inner circles C1, C2 -->
        <circle cx="158" cy="118" r="26" fill="var(--surface)" stroke="var(--good)" stroke-width="2.4"/>
        <circle cx="158" cy="118" r="3.5" fill="var(--danger)" stroke="none"/>
        <text x="158" y="134" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="11.5">z₁</text>
        <text x="158" y="86" text-anchor="middle" fill="var(--good)" stroke="none" font-size="12">C₁</text>
        <circle cx="272" cy="118" r="26" fill="var(--surface)" stroke="var(--good)" stroke-width="2.4"/>
        <circle cx="272" cy="118" r="3.5" fill="var(--danger)" stroke="none"/>
        <text x="272" y="134" text-anchor="middle" fill="var(--danger)" stroke="none" font-size="11.5">z₂</text>
        <text x="272" y="86" text-anchor="middle" fill="var(--good)" stroke="none" font-size="12">C₂</text>
        <text x="410" y="96" fill="var(--ink)" stroke="none" font-size="13.5" font-weight="700">∮_C f(z)dz = ∮_{C₁} + ∮_{C₂}</text>
        <text x="410" y="124" fill="var(--mut)" stroke="none" font-size="12.5">• 若奇点在 C 外部：直接等于 0</text>
        <text x="410" y="148" fill="var(--mut)" stroke="none" font-size="12.5">• 拆成小圆后分别套用柯西积分公式</text>
      </g>`, '图 C3：复合闭路定理将多奇点闭路拆解为单奇点小圆'),

    // Ch 3: 泰勒收敛圆盘与洛朗圆环域
    3: wrap('0 0 640 210', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="180" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">展开区域决定展式：圆盘（泰勒）vs 圆环（洛朗）</text>
        <!-- Annulus -->
        <circle cx="192" cy="118" r="68" fill="var(--good-soft)" fill-opacity=".55" stroke="var(--good)" stroke-dasharray="5 3"/>
        <circle cx="192" cy="118" r="32" fill="var(--accent-soft)" stroke="var(--accent)" stroke-dasharray="5 3"/>
        <circle cx="192" cy="118" r="4" fill="var(--ink)" stroke="none"/>
        <circle cx="224" cy="118" r="4.5" fill="var(--danger)" stroke="none"/>
        <circle cx="260" cy="118" r="4.5" fill="var(--danger)" stroke="none"/>
        <text x="180" y="132" fill="var(--ink)" stroke="none" font-size="11.5">z₀</text>
        <text x="228" y="135" fill="var(--danger)" stroke="none" font-size="11.5">a₁</text>
        <text x="266" y="135" fill="var(--danger)" stroke="none" font-size="11.5">a₂</text>
        <text x="304" y="84" fill="var(--accent)" stroke="none" font-size="13" font-weight="700">① 内圆盘 |z−z₀| &lt; R₁：纯正幂泰勒展开</text>
        <text x="304" y="114" fill="var(--good)" stroke="none" font-size="13" font-weight="700">② 圆环 R₁ &lt; |z−z₀| &lt; R₂：1/(z−a₁) 展负幂，1/(z−a₂) 展正幂</text>
        <text x="304" y="144" fill="var(--warn)" stroke="none" font-size="13" font-weight="700">③ 外域 |z−z₀| &gt; R₂：全部提 1/(z−z₀) 展成负幂</text>
      </g>`, '图 C4：奇点将复平面划分为同心圆盘与圆环，每区域对应唯一级数'),

    // Ch 4: 留数定理与上半平面围道
    4: wrap('0 0 640 210', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="180" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">留数计算无穷区间实积分：上半平面闭围道（R → ∞）</text>
        <path d="M56 154H356M206 176V52" stroke="var(--mut)" marker-end="url(#arr)"/>
        <!-- Semicircle contour -->
        <path d="M96 154H316A110 110 0 0 0 96 154Z" fill="var(--accent-soft)" fill-opacity=".45" stroke="var(--accent)" stroke-width="2.6"/>
        <path d="M180 154H218" stroke="var(--accent)" marker-end="url(#arr)"/>
        <!-- Poles -->
        <text x="168" y="112" fill="var(--danger)" stroke="none" font-size="15" font-weight="700">× z₁</text>
        <text x="236" y="102" fill="var(--danger)" stroke="none" font-size="15" font-weight="700">× z₂</text>
        <text x="292" y="88" fill="var(--accent)" stroke="none" font-size="12.5" font-weight="700">C_R → 0</text>
        <text x="90" y="172" fill="var(--mut)" stroke="none" font-size="12">−R</text>
        <text x="310" y="172" fill="var(--mut)" stroke="none" font-size="12">+R</text>
        <text x="380" y="92" fill="var(--ink)" stroke="none" font-size="13" font-weight="700">只取上半平面 Im(z_k) &gt; 0 的极点！</text>
        <text x="380" y="120" fill="var(--good)" stroke="none" font-size="12.5">∫_{-∞}^{∞} R(x)dx = 2πi Σ Res[R, z_k]</text>
        <text x="380" y="148" fill="var(--mut)" stroke="none" font-size="12">含 cos(ax)/sin(ax) 时换 e^{iaz}（a&gt;0）取实/虚部</text>
      </g>`, '图 C5：留数定理配合上半平面半圆围道求反常实积分'),

    // Ch 5: 共形映射（上半平面 -> 单位圆）
    5: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">典型分式线性映射：上半平面 Im(z)&gt;0 ⟶ 单位圆盘 |w|&lt;1</text>
        <!-- Left: Upper half plane -->
        <rect x="48" y="60" width="184" height="84" fill="var(--accent-soft)" fill-opacity=".6" stroke="none"/>
        <path d="M44 144H242M140 168V54" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M48 144H232" stroke="var(--accent)" stroke-width="2.8"/>
        <circle cx="140" cy="100" r="4.5" fill="var(--danger)" stroke="none"/>
        <text x="150" y="104" fill="var(--danger)" stroke="none" font-size="12.5" font-weight="700">z₀ (Im&gt;0)</text>
        <text x="140" y="168" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">z 平面（实轴映为圆周）</text>
        <!-- Arrow -->
        <path d="M254 106H374" stroke="var(--good)" stroke-width="2.6" marker-end="url(#arrG)"/>
        <text x="314" y="96" text-anchor="middle" fill="var(--good)" stroke="none" font-size="12" font-weight="700">w = e^{iθ}(z−z₀)/(z−z̄₀)</text>
        <!-- Right: Unit disk -->
        <path d="M424 114H588M506 54V174" stroke="var(--mut)"/>
        <circle cx="506" cy="114" r="50" fill="var(--good-soft)" fill-opacity=".6" stroke="var(--good)" stroke-width="2.8"/>
        <circle cx="506" cy="114" r="4.5" fill="var(--danger)" stroke="none"/>
        <text x="514" y="108" fill="var(--danger)" stroke="none" font-size="12" font-weight="700">0</text>
        <text x="506" y="182" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="12">w 平面（|w|&lt;1，保角保圆保对称）</text>
      </g>`, '图 C6：分式线性映射把上半平面保角映为单位圆盘'),

    // Ch 6: 傅里叶变换：矩形脉冲 <-> Sa 频谱
    6: wrap('0 0 640 200', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="172" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">傅里叶变换时频对偶：矩形脉冲 ⟷ 抽样函数 Sa(ωτ/2)</text>
        <!-- Rect pulse -->
        <path d="M44 146H252M148 164V58" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M98 146V82H198V146" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.8"/>
        <text x="98" y="164" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="11.5">−τ/2</text>
        <text x="198" y="164" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="11.5">+τ/2</text>
        <text x="158" y="76" fill="var(--accent)" stroke="none" font-size="12">E</text>
        <text x="292" y="114" text-anchor="middle" fill="var(--good)" stroke="none" font-size="16" font-weight="700">⟷</text>
        <!-- Sinc spectrum -->
        <path d="M336 132H602M469 166V54" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M348 132 Q368 124 388 132 Q408 148 426 132 Q448 64 469 64 Q490 64 512 132 Q530 148 550 132 Q570 124 590 132" stroke="var(--good)" stroke-width="2.6"/>
        <text x="478" y="68" fill="var(--good)" stroke="none" font-size="12" font-weight="700">F(0)=Eτ（脉冲面积）</text>
        <text x="469" y="176" text-anchor="middle" fill="var(--mut)" stroke="none" font-size="11.5">时域越窄（τ 越小），频谱主瓣越宽！</text>
      </g>`, '图 C7：矩形脉冲时域与 Sa 频谱的时频展缩对偶关系'),

    // Ch 7: 拉普拉斯变换 s 平面收敛域与稳定性
    7: wrap('0 0 640 205', `
      <g stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="14" width="608" height="176" rx="12" stroke="var(--edge)" fill="var(--surface)"/>
        <text x="320" y="38" text-anchor="middle" fill="var(--ink)" stroke="none" font-size="14" font-weight="700">拉普拉斯变换 s 平面：收敛半平面 Re(s) &gt; σ₀ 与极点稳定性</text>
        <rect x="184" y="54" width="144" height="122" fill="var(--good-soft)" fill-opacity=".55" stroke="none"/>
        <path d="M56 116H340M212 178V52" stroke="var(--mut)" marker-end="url(#arr)"/>
        <path d="M184 54V176" stroke="var(--good)" stroke-dasharray="5 3" stroke-width="2.4"/>
        <text x="160" y="96" fill="var(--danger)" stroke="none" font-size="15" font-weight="700">×</text>
        <text x="160" y="142" fill="var(--danger)" stroke="none" font-size="15" font-weight="700">×</text>
        <text x="184" y="186" text-anchor="middle" fill="var(--good)" stroke="none" font-size="11.5">σ₀</text>
        <text x="256" y="84" fill="var(--good)" stroke="none" font-size="12.5" font-weight="700">收敛域 ROC</text>
        <text x="358" y="82" fill="var(--good)" stroke="none" font-size="13" font-weight="700">• 极点全在左半平面（Re s &lt; 0）：响应指数衰减稳定</text>
        <text x="358" y="110" fill="var(--warn)" stroke="none" font-size="13" font-weight="700">• 虚轴单极点：等幅振荡 / 直流稳态</text>
        <text x="358" y="138" fill="var(--danger)" stroke="none" font-size="13" font-weight="700">• 极点在右半平面：指数发散（不可用终值定理！）</text>
        <text x="358" y="164" fill="var(--mut)" stroke="none" font-size="12">终值定理 f(∞)=lim_{s→0}sF(s) 需 sF(s) 极点全在左半开平面</text>
      </g>`, '图 C8：拉普拉斯变换 s 平面收敛半平面与极点稳定性判定')
  }

  function get(courseId, chIdx) {
    if (courseId === 'circuit') return CIRCUIT[chIdx] || ''
    if (courseId === 'complex') return COMPLEX[chIdx] || ''
    return ''
  }

  return { get }
})()
