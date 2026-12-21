// 电路分析其余 12 章深度扩充原创全解同步大题（+75 题，电路分析总计达 280 道完整解析大题）
// 100% 原创自编，零第三方商业教材版权内容；全部配套规范 LaTeX 详解与 10 分制 AI 批改细则
window.StudyDrillBankCircuitMore = [
  // ===== 第 1 章（+6 题，共 14 题） =====
  {
    id: 'c-1-9', ch: 1, tag: '电荷与电流微分积分', diff: '基础',
    q: '通过某导体截面的电荷量随时间变化规律为 $q(t) = 4t^2 + 2t\\;(\\mathrm{C})$。求：(1) 瞬时电流表达式 $i(t)$；(2) $t=3\\,\\mathrm{s}$ 时的瞬时电流及 $0\\sim 3\\,\\mathrm{s}$ 内的平均电流。',
    solution: '1. $i(t) = \\frac{\\mathrm dq}{\\mathrm dt} = 8t + 2\\;(\\mathrm{A})$。\n2. $i(3) = 8\\times 3 + 2 = 26\\,\\mathrm{A}$；总电荷 $q(3)-q(0) = 42\\,\\mathrm{C}$，平均电流 $I_{\\rm av} = \\frac{42}{3} = 14\\,\\mathrm{A}$。',
    rubric: '1) 求导得 i(t)=8t+2 A（5分）；2) 算出瞬时电流 26 A 与平均电流 14 A（5分）。'
  },
  {
    id: 'c-1-10', ch: 1, tag: '电压源与电流源串并联功率', diff: '基础',
    q: '一个 $12\\,\\mathrm{V}$ 理想电压源（上正下负）与一个 $3\\,\\mathrm{A}$ 理想电流源（方向向上）直接并联。分别求电压源和电流源**发出**的功率。',
    solution: '两源并联端电压恒为 $12\\,\\mathrm{V}$（上正下负）：\n1. $3\\,\\mathrm{A}$ 电流源电流由正端流出（非关联），故发出功率 $P_I = 12\\times 3 = 36\\,\\mathrm{W}$。\n2. 由 KCL，该 $3\\,\\mathrm{A}$ 电流全部流入 $12\\,\\mathrm{V}$ 电压源正端（关联），故电压源吸收 $36\\,\\mathrm{W}$，即发出功率 $P_U = -36\\,\\mathrm{W}$。',
    rubric: '1) 正确判定两源端电压与电流方向（5分）；2) 算出 P_I=36 W, P_U=-36 W（5分）。'
  },
  {
    id: 'c-1-11', ch: 1, tag: '受控电流源单节点 KCL', diff: '中等',
    q: '节点 A 接有三条对地支路：$4\\,\\mathrm{A}$ 独立电流源注入节点 A、电阻 $R=5\\,\\Omega$、以及压控电流源 $i_d = 0.2u_A$（由节点 A 流向地，$u_A$ 为节点 A 对地电压）。求 $u_A$ 与受控源吸收功率。',
    solution: '1. 对节点 A 列 KCL：$4 = \\frac{u_A}{5} + 0.2u_A = 0.4u_A \\implies u_A = 10\\,\\mathrm{V}$。\n2. 受控源电流 $i_d = 0.2\\times 10 = 2\\,\\mathrm{A}$（由正端 A 流入地，与 $u_A$ 关联），吸收功率 $p_d = 10\\times 2 = 20\\,\\mathrm{W}$。',
    rubric: '1) 列 KCL 解得 u_A=10 V（6分）；2) 算出受控源吸收功率 20 W（4分）。'
  },
  {
    id: 'c-1-12', ch: 1, tag: '线性电阻功率与额定值', diff: '基础',
    q: '一只标称 $100\\,\\Omega / 1\\,\\mathrm{W}$ 的碳膜电阻，求其允许安全承受的最大直流电压 $U_{\\max}$ 与最大允许电流 $I_{\\max}$。',
    solution: '由 $P = U^2/R = I^2 R$：\n$$U_{\\max} = \\sqrt{P R} = \\sqrt{1\\times 100} = 10\\,\\mathrm{V},\\qquad I_{\\max} = \\sqrt{\\frac{P}{R}} = 0.1\\,\\mathrm{A} = 100\\,\\mathrm{mA}$$',
    rubric: '1) 算出 U_max=10 V（5分）；2) 算出 I_max=0.1 A（5分）。'
  },
  {
    id: 'c-1-13', ch: 1, tag: '多支路 KCL 与参考方向', diff: '基础',
    q: '某节点连接 4 条支路：支路 1 流入 $5\\,\\mathrm{A}$，支路 2 流出 $-2\\,\\mathrm{A}$，支路 3 流入 $3\\,\\mathrm{A}$，支路 4 标定为流出电流 $i_4$。求 $i_4$ 及其实际流向。',
    solution: '按「流入之和 $=$ 流出之和」列 KCL（切勿手动提前改负号！）：\n$$5 + 3 = (-2) + i_4 \\implies i_4 = 10\\,\\mathrm{A}$$\n结果为正，故支路 4 实际**流出**节点 $10\\,\\mathrm{A}$。',
    rubric: '1) 直接代入 -2 列 KCL（6分）；2) 解得 i_4=10 A 并指出流出（4分）。'
  },
  {
    id: 'c-1-14', ch: 1, tag: '含流控电压源单回路求解', diff: '中等',
    q: '单回路依次串联 $15\\,\\mathrm{V}$ 电源（顺时针升压）、$R_1=3\\,\\Omega$、$R_2=2\\,\\Omega$ 及流控电压源 $u_d = 5i$（顺时针降压，$i$ 为顺时针电流）。求 $i$ 与各元件功率。',
    solution: '1. KVL：$15 = (3+2)i + 5i = 10i \\implies i = 1.5\\,\\mathrm{A}$。\n2. 功率：电源发出 $15\\times 1.5 = 22.5\\,\\mathrm{W}$；$R_1$ 吸收 $6.75\\,\\mathrm{W}$；$R_2$ 吸收 $4.5\\,\\mathrm{W}$；受控源电压 $7.5\\,\\mathrm{V}$ 吸收 $11.25\\,\\mathrm{W}$（总吸收 $22.5\\,\\mathrm{W}$ 守恒）。',
    rubric: '1) 解得 i=1.5 A（5分）；2) 校验整网功率平衡（5分）。'
  },

  // ===== 第 2 章（+6 题，共 14 题） =====
  {
    id: 'c-2-9', ch: 2, tag: '串联分压与带负载效应', diff: '基础',
    q: '$12\\,\\mathrm{V}$ 直流电源经两只 $6\\,\\mathrm{k\\Omega}$ 电阻串联分压。求：(1) 空载输出电压 $U_o$；(2) 若在输出端并联一只 $6\\,\\mathrm{k\\Omega}$ 负载电阻，输出电压降为多少？',
    solution: '1. 空载：$U_o = 12\\times\\frac{6}{6+6} = 6\\,\\mathrm{V}$。\n2. 接入 $6\\,\\mathrm{k\\Omega}$ 负载后，下臂等效电阻变为 $6\\parallel 6 = 3\\,\\mathrm{k\\Omega}$，输出电压跌落为：\n$$U_o\' = 12\\times\\frac{3}{6+3} = 4\\,\\mathrm{V}$$',
    rubric: '1) 算出空载 6 V（4分）；2) 并联重算得带载 4 V（6分）。'
  },
  {
    id: 'c-2-10', ch: 2, tag: '对称无穷梯形电阻网络输入电阻', diff: '重点',
    q: '无限长均匀电阻梯形网络每节由串联臂 $R_1=2\\,\\Omega$ 与并联臂 $R_2=3\\,\\Omega$ 组成。求从始端看入的等效输入电阻 $R_{\\rm in}$。',
    solution: '利用无限自相似性，从第二节切开右侧仍等效为 $R_{\\rm in}$：\n$$R_{\\rm in} = 2 + (3\\parallel R_{\\rm in}) = 2 + \\frac{3R_{\\rm in}}{3+R_{\\rm in}}$$\n整理得 $R_{\\rm in}^2 - 2R_{\\rm in} - 6 = 0$，取正根：$R_{\\rm in} = 1 + \\sqrt{7} \\approx 3.65\\,\\Omega$。',
    rubric: '1) 建立自相似方程（5分）；2) 解二次方程取正根 1+√7 Ω（5分）。'
  },
  {
    id: 'c-2-11', ch: 2, tag: '星形转三角形（Y-Δ）非等值计算', diff: '中等',
    q: '某星形（Y）电阻网络三臂分别为 $R_1=2\\,\\Omega, R_2=3\\,\\Omega, R_3=6\\,\\Omega$。将其等效变换为三角形（Δ）网络，求三边电阻 $R_{12}, R_{23}, R_{31}$。',
    solution: '先算两两乘积之和：$S = R_1R_2 + R_2R_3 + R_3R_1 = 6 + 18 + 12 = 36\\,\\Omega^2$。\n除以对面星形臂即得三角形各边：\n$$R_{12} = \\frac{36}{R_3} = 6\\,\\Omega,\\quad R_{23} = \\frac{36}{R_1} = 18\\,\\Omega,\\quad R_{31} = \\frac{36}{R_2} = 12\\,\\Omega$$',
    rubric: '1) 算出乘积和 36（4分）；2) 准确除以对面臂得 6, 18, 12 Ω（6分）。'
  },
  {
    id: 'c-2-12', ch: 2, tag: '实际电源等效变换（多支路合并）', diff: '中等',
    q: '节点 a 与地之间并联三条实际电源支路：① $12\\,\\mathrm{V}$ 串 $4\\,\\Omega$；② $6\\,\\mathrm{V}$ 串 $2\\,\\Omega$（均向上为正）；③ $1\\,\\mathrm{A}$ 向下电流源并 $4\\,\\Omega$。合并为一个戴维宁等效电源。',
    solution: '1. 全部转为诺顿电流源并联：\n• ① $\\to 3\\,\\mathrm{A}$ 向上并 $4\\,\\Omega$；② $\\to 3\\,\\mathrm{A}$ 向上并 $2\\,\\Omega$；③ $1\\,\\mathrm{A}$ 向下并 $4\\,\\Omega$。\n2. 合并电流源：$I_s = 3 + 3 - 1 = 5\\,\\mathrm{A}$（向上）；\n合并并联电导：$G = 0.25 + 0.5 + 0.25 = 1\\,\\mathrm{S} \\implies R_{\\rm eq} = 1\\,\\Omega$。\n3. 转回戴维宁：$U_{\\rm oc} = 5\\times 1 = 5\\,\\mathrm{V}$，串联 $R_{\\rm eq} = 1\\,\\Omega$。',
    rubric: '1) 三支路转诺顿合并得 5 A 与 1 Ω（6分）；2) 转回戴维宁 5 V 串 1 Ω（4分）。'
  },
  {
    id: 'c-2-13', ch: 2, tag: '含跨接导线短路化简识别', diff: '基础',
    q: '三个 $6\\,\\Omega$ 电阻首尾串联接在 $a, b$ 两端（中点依次为 $c, d$），另用两根理想导线分别短接 $a$-$d$ 与 $c$-$b$。求 $a, b$ 间总等效电阻 $R_{ab}$。',
    solution: '节点染色法：$a$ 与 $d$ 等电位（同色 A），$b$ 与 $c$ 等电位（同色 B）。\n检查三只电阻两端：$R_1(a-c)=A-B$、$R_2(c-d)=B-A$、$R_3(d-b)=A-B$——三只电阻全部**并联**在 A、B 之间！\n故 $R_{ab} = 6\\parallel 6\\parallel 6 = 2\\,\\Omega$。',
    rubric: '1) 用等电位点识别三电阻全并联（6分）；2) 算出 R_ab=2 Ω（4分）。'
  },
  {
    id: 'c-2-14', ch: 2, tag: '含受控源输入电阻（负电阻）', diff: '重点',
    q: '单口网络端口 a-b 串联 $R_1=4\\,\\Omega$ 后接压控电压源 $u_d = 2u_t$（极性与端口电压 $u_t$ 相同，下端接地）。求端口输入电阻 $R_{\\rm in}$。',
    solution: '端口外加电压 $u_t$，设流入电流 $i_t$，列 KVL：\n$$u_t = 4i_t + u_d = 4i_t + 2u_t \\implies 4i_t = -u_t \\implies R_{\\rm in} = \\frac{u_t}{i_t} = -4\\,\\Omega$$\n（负输入电阻表示该含源单口呈负阻特性，向外提供能量！）。',
    rubric: '1) 正确列端口 KVL 得 4i_t=-u_t（6分）；2) 求出 R_in=-4 Ω（4分）。'
  },

  // ===== 第 5 章（+6 题，共 12 题） =====
  {
    id: 'c-5-7', ch: 5, tag: '反相比例放大器输入电阻与电流', diff: '基础',
    q: '理想运放反相放大器中 $R_1=2\\,\\mathrm{k\\Omega}, R_f=20\\,\\mathrm{k\\Omega}$，输入 $u_i=0.5\\,\\mathrm{V}$，输出端接 $R_L=1\\,\\mathrm{k\\Omega}$ 负载接地。求输出电压 $u_o$、输入电流 $i_i$ 及运放输出端提供的总电流 $i_o$。',
    solution: '1. $u_o = -\\frac{20}{2}\\times 0.5 = -5\\,\\mathrm{V}$；因虚地 $u_-=0$，输入电流 $i_i = \\frac{0.5}{2\\,\\mathrm{k\\Omega}} = 0.25\\,\\mathrm{mA}$（向右流入 $R_f$）。\n2. 负载电流 $i_L = \\frac{u_o}{R_L} = \\frac{-5}{1\\,\\mathrm{k\\Omega}} = -5\\,\\mathrm{mA}$（即 $5\\,\\mathrm{mA}$ 由地流向输出端）。\n3. 对输出端节点汇总（此处反推 $i_o$）：运放输出端流出电流 $i_o = i_L - i_i = -5 - 0.25 = -5.25\\,\\mathrm{mA}$（即吸入 $5.25\\,\\mathrm{mA}$）。',
    rubric: '1) 算出 u_o=-5 V, i_i=0.25 mA（5分）；2) 正确求得运放输出电流 -5.25 mA（5分）。'
  },
  {
    id: 'c-5-8', ch: 5, tag: '同相加法器计算', diff: '重点',
    q: '理想运放同相端经两只等值电阻 $R=10\\,\\mathrm{k\\Omega}$ 分别接 $u_1=2\\,\\mathrm{V}$ 与 $u_2=4\\,\\mathrm{V}$；反相端经 $R_g=10\\,\\mathrm{k\\Omega}$ 接地，反馈电阻 $R_f=10\\,\\mathrm{k\\Omega}$。求 $u_o$。',
    solution: '1. 由虚断 $i_+=0$，对同相端列 KCL：$\\frac{u_+-2}{10} + \\frac{u_+-4}{10} = 0 \\implies u_+ = 3\\,\\mathrm{V}$。\n2. 同相放大倍数为 $1 + \\frac{10}{10} = 2$，故 $u_o = 2u_+ = 6\\,\\mathrm{V} = u_1 + u_2$！',
    rubric: '1) 对同相端列 KCL 得 u_+=3 V（5分）；2) 算出 u_o=6 V（5分）。'
  },
  {
    id: 'c-5-9', ch: 5, tag: '理想运放积分器', diff: '重点',
    q: '反相积分电路中，输入电阻 $R=10\\,\\mathrm{k\\Omega}$，反馈支路为电容 $C=10\\,\\mathrm{\\mu F}$（初始电压为 0）。在 $t=0$ 接入恒定阶跃电压 $u_i = 2\\,\\mathrm{V}$。求 $t>0$ 时的输出电压 $u_o(t)$ 及输出达到 $-10\\,\\mathrm{V}$ 饱和所需时间。',
    solution: '1. 虚地 $u_-=0$，输入电流 $i = u_i/R = 0.2\\,\\mathrm{mA}$ 全部充入电容：$C\\frac{\\mathrm d(0 - u_o)}{\\mathrm dt} = \\frac{u_i}{R}$。\n$$u_o(t) = -\\frac{1}{RC}\\int_0^t u_i\\,\\mathrm d\\tau = -\\frac{2}{0.1}t = -20t\\,\\mathrm{V}$$\n2. 令 $-20t = -10 \\implies t = 0.5\\,\\mathrm{s}$。',
    rubric: '1) 推出 u_o(t)=-20t V（6分）；2) 算出饱和时间 0.5 s（4分）。'
  },
  {
    id: 'c-5-10', ch: 5, tag: '运放输出饱和限幅检验', diff: '基础',
    q: '某同相放大器供电电压为 $\\pm 12\\,\\mathrm{V}$（饱和极限 $\\pm 12\\,\\mathrm{V}$），闭环设计增益 $A_v = 11$。分别求输入 $u_i = 0.5\\,\\mathrm{V}$ 与 $u_i = 1.5\\,\\mathrm{V}$ 时的实际输出电压 $u_o$。',
    solution: '1. 当 $u_i = 0.5\\,\\mathrm{V}$：线性理论值 $11\\times 0.5 = 5.5\\,\\mathrm{V} < 12\\,\\mathrm{V}$，未饱和，$u_o = 5.5\\,\\mathrm{V}$。\n2. 当 $u_i = 1.5\\,\\mathrm{V}$：理论值 $16.5\\,\\mathrm{V} > 12\\,\\mathrm{V}$，运放进入正向饱和削波，实际输出 **$u_o = +12\\,\\mathrm{V}$**（此时虚短失效！）。',
    rubric: '1) 算出 5.5 V（4分）；2) 识别饱和限幅输出 +12 V（6分）。'
  },
  {
    id: 'c-5-11', ch: 5, tag: '电流-电压转换器（跨阻放大器）', diff: '中等',
    q: '光电二极管产生电流 $i_s = 0.2\\,\\mathrm{mA}$ 直接注入理想运放反相端（同相端接地），反馈电阻 $R_f = 25\\,\\mathrm{k\\Omega}$。求输出电压 $u_o$。',
    solution: '由虚断，光电流全部流过反馈电阻 $R_f$；由虚地 $u_-=0$：\n$$u_o = -i_s R_f = -0.2\\,\\mathrm{mA}\\times 25\\,\\mathrm{k\\Omega} = -5\\,\\mathrm{V}$$',
    rubric: '1) 应用虚短虚断得 u_o=-i_s R_f（5分）；2) 算出 -5 V（5分）。'
  },
  {
    id: 'c-5-12', ch: 5, tag: '多输入加权求和运放设计', diff: '中等',
    q: '单运放反相加法器反馈电阻 $R_f = 60\\,\\mathrm{k\\Omega}$，要求实现 $u_o = -(2u_1 + 3u_2 + 6u_3)$。求三路输入电阻 $R_1, R_2, R_3$。',
    solution: '由 $u_o = -\\left(\\frac{R_f}{R_1}u_1 + \\frac{R_f}{R_2}u_2 + \\frac{R_f}{R_3}u_3\\right)$：\n$$R_1 = \\frac{60}{2} = 30\\,\\mathrm{k\\Omega},\\quad R_2 = \\frac{60}{3} = 20\\,\\mathrm{k\\Omega},\\quad R_3 = \\frac{60}{6} = 10\\,\\mathrm{k\\Omega}$$',
    rubric: '1) 写出反相加法器增益公式（4分）；2) 准确求得 30, 20, 10 kΩ（6分）。'
  },

  // ===== 第 6 章（+6 题，共 12 题） =====
  {
    id: 'c-6-7', ch: 6, tag: '电容电压波形求电流与功率波形', diff: '基础',
    q: '一只 $C = 2\\,\\mathrm{mF}$ 电容两端电压在 $0\\le t\\le 2\\,\\mathrm{ms}$ 内线性从 $0$ 上升到 $10\\,\\mathrm{V}$，在 $2<t\\le 5\\,\\mathrm{ms}$ 内保持 $10\\,\\mathrm{V}$ 恒定。求两段时间内流过电容的电流 $i_C(t)$。',
    solution: '1. $0\\le t\\le 2\\,\\mathrm{ms}$：斜率 $\\frac{\\mathrm du_C}{\\mathrm dt} = \\frac{10}{2\\times 10^{-3}} = 5000\\,\\mathrm{V/s}$，故 $i_C = 2\\times 10^{-3}\\times 5000 = 10\\,\\mathrm{A}$。\n2. $2<t\\le 5\\,\\mathrm{ms}$：电压恒定导数为 0，故 $i_C = 0\\,\\mathrm{A}$。',
    rubric: '1) 算出第一段 10 A（6分）；2) 算出第二段 0 A（4分）。'
  },
  {
    id: 'c-6-8', ch: 6, tag: '电感串联与并联等效', diff: '基础',
    q: '三只无互感电感：$L_1=6\\,\\mathrm{mH}$ 与 $L_2=3\\,\\mathrm{mH}$ 并联后，再与 $L_3=4\\,\\mathrm{mH}$ 串联。求总等效电感 $L_{\\rm eq}$ 及通入 $2\\,\\mathrm{A}$ 恒流时的总储能。',
    solution: '1. $L_{\\rm eq} = (6\\parallel 3) + 4 = 2 + 4 = 6\\,\\mathrm{mH}$。\n2. 总储能：$W = \\frac{1}{2}L_{\\rm eq}I^2 = \\frac{1}{2}(6\\times 10^{-3})(4) = 12\\,\\mathrm{mJ}$。',
    rubric: '1) 算出 L_eq=6 mH（5分）；2) 算出总储能 12 mJ（5分）。'
  },
  {
    id: 'c-6-9', ch: 6, tag: '正弦电压加在电容上的无功交换', diff: '中等',
    q: '电容 $C=100\\,\\mathrm{\\mu F}$ 两端加 $u_C(t) = 100\\sin(100t)\\,\\mathrm{V}$。求电流 $i_C(t)$、瞬时功率 $p(t)$ 及最大瞬时储能。',
    solution: '1. $i_C(t) = C\\frac{\\mathrm du_C}{\\mathrm dt} = 10^{-4}\\times 10000\\cos(100t) = \\cos(100t)\\,\\mathrm{A}$。\n2. 瞬时功率 $p(t) = u_C i_C = 100\\sin(100t)\\cos(100t) = 50\\sin(200t)\\,\\mathrm{W}$（平均功率为 0！）。\n3. 最大储能：$W_{\\max} = \\frac{1}{2}(10^{-4})(100^2) = 0.5\\,\\mathrm{J}$。',
    rubric: '1) 算出 i_C=cos(100t) A（4分）；2) 算出 p(t)=50sin(200t) W 与最大储能 0.5 J（6分）。'
  },
  {
    id: 'c-6-10', ch: 6, tag: '已知电感电压积分求电流', diff: '基础',
    q: '初始电流 $i_L(0) = 1\\,\\mathrm{A}$ 的 $L = 0.5\\,\\mathrm{H}$ 电感在 $0\\le t\\le 4\\,\\mathrm{s}$ 两端承受指数衰减电压 $u_L(t) = 2e^{-0.5t}\\,\\mathrm{V}$。求 $i_L(t)$ 及 $t\\to\\infty$ 时的最终电流。',
    solution: '$$i_L(t) = 1 + \\frac{1}{0.5}\\int_0^t 2e^{-0.5\\tau}\\,\\mathrm d\\tau = 1 + 4\\left[-2e^{-0.5\\tau}\\right]_0^t = 1 + 8(1 - e^{-0.5t}) = 9 - 8e^{-0.5t}\\,\\mathrm{A}$$\n当 $t\\to\\infty$ 时，最终电流 $i_L(\\infty) = 9\\,\\mathrm{A}$。',
    rubric: '1) 正确带初值积分得 9-8e^{-0.5t} A（7分）；2) 得出终值 9 A（3分）。'
  },
  {
    id: 'c-6-11', ch: 6, tag: '两串联电容带非零初值等效', diff: '重点',
    q: '两电容 $C_1=2\\,\\mathrm{F}$（初始 $u_1(0)=3\\,\\mathrm{V}$）与 $C_2=2\\,\\mathrm{F}$（初始 $u_2(0)=5\\,\\mathrm{V}$）同极性串联。写出合并后的等效电容 $C_{\\rm eq}$ 与等效初始电压 $u_{\\rm eq}(0)$。',
    solution: '1. 等效电容：$C_{\\rm eq} = \\frac{2\\times 2}{2+2} = 1\\,\\mathrm{F}$。\n2. 等效初始电压等于两电容初始电压的代数和：$u_{\\rm eq}(0) = 3 + 5 = 8\\,\\mathrm{V}$。',
    rubric: '1) 算出 C_eq=1 F（5分）；2) 算出等效初压 8 V（5分）。'
  },
  {
    id: 'c-6-12', ch: 6, tag: '含电感串联电阻的直流稳态能耗', diff: '基础',
    q: '某实际电感线圈等效为 $L=0.2\\,\\mathrm{H}$ 串联直流铜阻 $R=4\\,\\Omega$，接在 $12\\,\\mathrm{V}$ 直流电源上达稳态。求稳态电流、磁场储能与线圈发热功率。',
    solution: '稳态下理想电感短路，电流仅由铜阻决定：$I = 12/4 = 3\\,\\mathrm{A}$。\n磁场储能 $W_L = \\frac{1}{2}(0.2)(3^2) = 0.9\\,\\mathrm{J}$；发热功率 $P = I^2 R = 36\\,\\mathrm{W}$。',
    rubric: '1) 算出 I=3 A（4分）；2) 算出储能 0.9 J 与功率 36 W（6分）。'
  },

  // ===== 第 8 章（+6 题，共 12 题） =====
  {
    id: 'c-8-7', ch: 8, tag: '复数直角与极坐标互换', diff: '基础',
    q: '计算复数表达式 $Z = \\frac{(3+\\mathrm j4)(10\\angle 30^\\circ)}{5\\angle(-23.13^\\circ)}$，结果分别用极坐标和直角坐标表示。',
    solution: '1. 将 $3+\\mathrm j4$ 化为极坐标 $5\\angle 53.13^\\circ$。\n2. 乘除运算：$Z = \\frac{5\\times 10}{5}\\angle(53.13^\\circ + 30^\\circ - (-23.13^\\circ)) = 10\\angle 106.26^\\circ$。\n3. 化直角坐标：$Z = 10\\cos 106.26^\\circ + \\mathrm j10\\sin 106.26^\\circ \\approx -2.80 + \\mathrm j9.60$。',
    rubric: '1) 极坐标乘除得 10∠106.26°（6分）；2) 转直角坐标 -2.80+j9.60（4分）。'
  },
  {
    id: 'c-8-8', ch: 8, tag: '正弦量三要素与相位差比较', diff: '基础',
    q: '已知 $u(t) = 311\\sin(314t + 15^\\circ)\\,\\mathrm{V}$ 与 $i(t) = 14.14\\cos(314t - 45^\\circ)\\,\\mathrm{A}$。求频率 $f$、各自有效值以及 $u$ 与 $i$ 的相位差（谁超前谁多少度）。',
    solution: '1. $f = 314/(2\\pi) = 50\\,\\mathrm{Hz}$；有效值 $U = 311/\\sqrt{2} \\approx 220\\,\\mathrm{V}$，$I = 14.14/\\sqrt{2} = 10\\,\\mathrm{A}$。\n2. 统一为余弦：$u(t) = 311\\cos(314t - 75^\\circ)$；故 $\\varphi_u - \\varphi_i = -75^\\circ - (-45^\\circ) = -30^\\circ$，即**电流超前电压 $30^\\circ$**（容性！）。',
    rubric: '1) 算出 f=50 Hz 及有效值（4分）；2) 统一基准判出电流超前电压 30°（6分）。'
  },
  {
    id: 'c-8-9', ch: 8, tag: '相量法求解正弦稳态微分方程', diff: '中等',
    q: '用相量法求常系数微分方程 $2\\frac{\\mathrm di}{\\mathrm dt} + 6i = 20\\cos(4t + 10^\\circ)$ 的正弦稳态特解 $i_p(t)$。',
    solution: '1. 微分 $\\frac{\\mathrm d}{\\mathrm dt} \\leftrightarrow \\mathrm j\\omega = \\mathrm j4$，化为相量代数方程：$(6 + \\mathrm j8)\\dot I_m = 20\\angle 10^\\circ$。\n2. $\\dot I_m = \\frac{20\\angle 10^\\circ}{10\\angle 53.13^\\circ} = 2\\angle(-43.13^\\circ)$。\n3. 还原时域：$i_p(t) = 2\\cos(4t - 43.13^\\circ)$。',
    rubric: '1) 正确替换 d/dt 为 jω 列相量方程（5分）；2) 解出幅值 2 与相位 -43.13°（5分）。'
  },
  {
    id: 'c-8-10', ch: 8, tag: '相量图等腰三角形几何速算', diff: '重点',
    q: '电阻 $R$ 与电感 $L$ 串联接 $100\\,\\mathrm{V}$ 电源，测得电流为 $10\\,\\mathrm{A}$，且已知电感压降 $U_L$ 与电阻压降 $U_R$ 大小相等。用相量图求 $U_R, U_L$、阻抗角及 $R$ 与 $X_L$。',
    solution: '直角相量三角形两直角边 $U_R = U_L$，为等腰直角三角形！\n1. $U_R = U_L = 100/\\sqrt{2} \\approx 70.71\\,\\mathrm{V}$，阻抗角 $\\varphi = 45^\\circ$。\n2. $R = X_L = U_R/I = 7.07\\,\\Omega$。',
    rubric: '1) 由等腰直角三角形得 U_R=U_L=70.7 V（6分）；2) 得出 R=X_L=7.07 Ω（4分）。'
  },
  {
    id: 'c-8-11', ch: 8, tag: '三支路并联相量 KCL 计算', diff: '中等',
    q: '并联 RLC 接 $100\\angle 0^\\circ\\,\\mathrm{V}$ 电源，已知 $R=25\\,\\Omega, X_L=20\\,\\Omega, X_C=50\\,\\Omega$。求各支路电流相量与总电流有效值 $I$。',
    solution: '$\\dot I_R = 4\\angle 0^\\circ\\,\\mathrm{A}$，$\\dot I_L = \\frac{100}{\\mathrm j20} = -\\mathrm j5\\,\\mathrm{A}$，$\\dot I_C = \\frac{100}{-\\mathrm j50} = +\\mathrm j2\\,\\mathrm{A}$。\n总电流 $\\dot I = 4 + \\mathrm j(2 - 5) = 4 - \\mathrm j3 = 5\\angle(-36.87^\\circ)\\,\\mathrm{A}$，有效值 $I = 5\\,\\mathrm{A}$。',
    rubric: '1) 算出三支路相量 4, -j5, +j2 A（6分）；2) 合成总电流有效值 5 A（4分）。'
  },
  {
    id: 'c-8-12', ch: 8, tag: '纯电感与纯电容串联分压反相', diff: '基础',
    q: '电感抗 $X_L = 30\\,\\Omega$ 与容抗 $X_C = 10\\,\\Omega$ 无损耗串联，接入 $U = 40\\,\\mathrm{V}$ 正弦源。求回路电流及电感、电容各自电压有效值（检验为何 $U_L > U$！）。',
    solution: '总阻抗 $Z = \\mathrm j(30 - 10) = \\mathrm j20\\,\\Omega$，电流 $I = 40/20 = 2\\,\\mathrm{A}$。\n电感电压 $U_L = 2\\times 30 = 60\\,\\mathrm{V} > 40\\,\\mathrm{V}$，电容电压 $U_C = 2\\times 10 = 20\\,\\mathrm{V}$；因二者反相 $180^\\circ$，$U_L - U_C = 60 - 20 = 40\\,\\mathrm{V} = U$！',
    rubric: '1) 算出 I=2 A（4分）；2) 算出 U_L=60 V, U_C=20 V 并解释反相相消（6分）。'
  },

  // ===== 第 9 章（+6 题，共 14 题） =====
  {
    id: 'c-9-9', ch: 9, tag: '正弦稳态相量节点电压法', diff: '必考',
    q: '正弦电路以节点 0 为地：节点 1 经 $R=2\\,\\Omega$ 接地、经 $-\\mathrm j2\\,\\Omega$ 电容接节点 2，并注入 $4\\angle 0^\\circ\\,\\mathrm{A}$ 电流源；节点 2 经 $\\mathrm j2\\,\\Omega$ 电感接地。用相量节点法求 $\\dot U_{n1}, \\dot U_{n2}$。',
    solution: '电导/电纳：$Y_1=0.5, Y_{12}=\\mathrm j0.5, Y_2=-\\mathrm j0.5\\,\\mathrm{S}$。列方程：\n$$\\begin{cases}(0.5+\\mathrm j0.5)\\dot U_{n1} - \\mathrm j0.5\\dot U_{n2} = 4 \\\\ -\\mathrm j0.5\\dot U_{n1} + (\\mathrm j0.5 - \\mathrm j0.5)\\dot U_{n2} = 0\\end{cases}$$\n由第二式立刻得 $\\dot U_{n1} = 0\\,\\mathrm{V}$！（电容与电感发生串联谐振对节点 1 短路！）；代入第一式得 $-\\mathrm j0.5\\dot U_{n2} = 4 \\implies \\dot U_{n2} = \\mathrm j8 = 8\\angle 90^\\circ\\,\\mathrm{V}$。',
    rubric: '1) 正确写出相量节点方程（5分）；2) 解出 U_n1=0, U_n2=j8 V（5分）。'
  },
  {
    id: 'c-9-10', ch: 9, tag: '正弦稳态相量戴维宁等效', diff: '必考',
    q: '$10\\angle 0^\\circ\\,\\mathrm{V}$ 电源串联 $R=4\\,\\Omega$ 后，与电容 $-\\mathrm j4\\,\\Omega$ 并联引出端口 a-b。求端口正弦戴维宁等效电压 $\\dot U_{\\rm oc}$ 与等效阻抗 $Z_{\\rm eq}$。',
    solution: '1. 开路分压：$\\dot U_{\\rm oc} = 10\\angle 0^\\circ \\times \\frac{-\\mathrm j4}{4 - \\mathrm j4} = 10\\times\\frac{4\\angle(-90^\\circ)}{4\\sqrt{2}\\angle(-45^\\circ)} = 5\\sqrt{2}\\angle(-45^\\circ) = 5 - \\mathrm j5\\,\\mathrm{V}$。\n2. 等效阻抗：$Z_{\\rm eq} = 4\\parallel(-\\mathrm j4) = \\frac{-\\mathrm j16}{4-\\mathrm j4} = 2 - \\mathrm j2\\,\\Omega$。',
    rubric: '1) 算出 U_oc=5-j5 V（5分）；2) 算出 Z_eq=2-j2 Ω（5分）。'
  },
  {
    id: 'c-9-11', ch: 9, tag: '功率表读数与感性/容性判定', diff: '重点',
    q: '单相负载端接电压表读数 $100\\,\\mathrm{V}$、电流表读数 $5\\,\\mathrm{A}$、功率表读数 $300\\,\\mathrm{W}$。求视在功率 $S$、功率因数 $\\cos\\varphi$ 及无功功率绝对值 $|Q|$。',
    solution: '1. $S = UI = 100\\times 5 = 500\\,\\mathrm{VA}$。\n2. $\\cos\\varphi = P/S = 300/500 = 0.6$。\n3. $|Q| = \\sqrt{S^2 - P^2} = \\sqrt{500^2 - 300^2} = 400\\,\\mathrm{var}$。',
    rubric: '1) 算出 S=500 VA, cosφ=0.6（5分）；2) 算出 |Q|=400 var（5分）。'
  },
  {
    id: 'c-9-12', ch: 9, tag: '交流输电线损与提高功率因数的意义', diff: '中等',
    q: '$1000\\,\\mathrm{V}$ 电源经 $R_l=2\\,\\Omega$ 线路向 $P=20\\,\\mathrm{kW}$ 负载供电。比较负载功率因数由 $0.5$ 提高到 $1.0$ 前后，输电线路上的电流与热损耗功率下降了多少？',
    solution: '1. $\\cos\\varphi=0.5$ 时：$I_1 = \\frac{20000}{1000\\times 0.5} = 40\\,\\mathrm{A}$，线损 $P_{l1} = 40^2\\times 2 = 3200\\,\\mathrm{W}$。\n2. $\\cos\\varphi=1.0$ 时：$I_2 = \\frac{20000}{1000\\times 1} = 20\\,\\mathrm{A}$，线损 $P_{l2} = 20^2\\times 2 = 800\\,\\mathrm{W}$。\n电流减半、线路热损耗狂降 **$75\\%$**（减少了 $2400\\,\\mathrm{W}$）！',
    rubric: '1) 算出补偿前后电流 40 A 与 20 A（5分）；2) 算出线损由 3200 W 降至 800 W（5分）。'
  },
  {
    id: 'c-9-13', ch: 9, tag: '含受控源正弦稳态电路分析', diff: '重点',
    q: '正弦单回路串联 $10\\angle 0^\\circ\\,\\mathrm{V}$ 电压源、$R=2\\,\\Omega$、电感 $\\mathrm j4\\,\\Omega$ 以及压控电压源 $\\dot U_d = \\mathrm j2\\dot I$（与电流 $\\dot I$ 关联压降）。求电流相量 $\\dot I$ 及电源发出的复功率 $\\tilde S_s$。',
    solution: '1. KVL：$(2 + \\mathrm j4 + \\mathrm j2)\\dot I = 10\\angle 0^\\circ \\implies \\dot I = \\frac{10}{2+\\mathrm j6} = \\frac{10(2-\\mathrm j6)}{40} = 0.5 - \\mathrm j1.5\\,\\mathrm{A}$。\n2. 电源发出复功率（对电流取共轭！）：\n$$\\tilde S_s = \\dot U_s \\dot I^* = 10(0.5 + \\mathrm j1.5) = 5 + \\mathrm j15\\,\\mathrm{VA}$$',
    rubric: '1) 算出 I=0.5-j1.5 A（5分）；2) 取共轭算出复功率 5+j15 VA（5分）。'
  },
  {
    id: 'c-9-14', ch: 9, tag: '两负载串联复功率叠加求源压', diff: '中等',
    q: '两负载串联流过同一电流 $I = 10\\,\\mathrm{A}$：负载 1 吸收 $P_1=600\\,\\mathrm{W}, Q_1=800\\,\\mathrm{var}$；负载 2 吸收 $P_2=200\\,\\mathrm{W}, Q_2=-200\\,\\mathrm{var}$。求总电源电压有效值 $U$。',
    solution: '总复功率 $\\tilde S = 800 + \\mathrm j600\\,\\mathrm{VA}$，总视在功率 $S = \\sqrt{800^2+600^2} = 1000\\,\\mathrm{VA}$。\n故总电压有效值 $U = S/I = 1000/10 = 100\\,\\mathrm{V}$。',
    rubric: '1) 复功率求和得 S=1000 VA（6分）；2) 算出 U=100 V（4分）。'
  },

  // ===== 第 10 章（+6 题，共 14 题） =====
  {
    id: 'c-10-9', ch: 10, tag: '同侧并联耦合电感等效电感', diff: '重点',
    q: '两耦合线圈 $L_1=4\\,\\mathrm{H}, L_2=4\\,\\mathrm{H}, M=2\\,\\mathrm{H}$ 同名端相连后并联（顺并）。求并联后的等效电感 $L_{\\rm eq}$。',
    solution: '套用同侧顺并公式：\n$$L_{\\rm eq} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 - 2M} = \\frac{16 - 4}{4 + 4 - 4} = 3\\,\\mathrm{H}$$',
    rubric: '1) 正确引用同侧并联公式（5分）；2) 算出 L_eq=3 H（5分）。'
  },
  {
    id: 'c-10-10', ch: 10, tag: '异侧并联耦合电感等效电感', diff: '重点',
    q: '两耦合线圈 $L_1=4\\,\\mathrm{H}, L_2=4\\,\\mathrm{H}, M=2\\,\\mathrm{H}$ 异名端相连后并联（反并）。求并联后的等效电感 $L_{\\rm eq}$。',
    solution: '套用异侧反并公式（分母为 $+2M$）：\n$$L_{\\rm eq} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 + 2M} = \\frac{16 - 4}{4 + 4 + 4} = 1\\,\\mathrm{H}$$',
    rubric: '1) 正确引用异侧并联公式（5分）；2) 算出 L_eq=1 H（5分）。'
  },
  {
    id: 'c-10-11', ch: 10, tag: '含去耦负电感的电路求解', diff: '必考',
    q: '三端耦合电感 $X_{L1}=6\\,\\Omega, X_{L2}=6\\,\\Omega, X_M=4\\,\\Omega$，两线圈在公共下端以**异名端相连**（一端打点在上、另一端打点在公共端）。求 T 形去耦后的三只电抗值。',
    solution: '异名端接于公共端（反向去耦），公式符号全反：\n$$X_a = X_{L1} + X_M = 10\\,\\Omega,\\quad X_b = X_{L2} + X_M = 10\\,\\Omega,\\quad X_c = -X_M = -4\\,\\Omega$$\n（公共支路出现负感抗 $-\\mathrm j4\\,\\Omega$ 相当于容抗，完全合法！）。',
    rubric: '1) 正确判别反向去耦公式（5分）；2) 算出 10, 10, -4 Ω（5分）。'
  },
  {
    id: 'c-10-12', ch: 10, tag: '理想变压器含跨接电阻求解', diff: '重点',
    q: '理想变压器变比 $n=2$（原边匝数多，同名端均在上端），原边接 $10\\angle 0^\\circ\\,\\mathrm{V}$ 电源，副边接 $5\\,\\Omega$ 负载，且在原边上端与副边上端之间跨接一只 $5\\,\\Omega$ 电阻 $R_c$。求流过跨接电阻 $R_c$ 的电流 $\\dot I_c$ 与原边电源总电流 $\\dot I_s$。',
    solution: '1. 由变比 $\\dot U_1 = 10\\,\\mathrm{V} \\implies \\dot U_2 = 10/2 = 5\\,\\mathrm{V}$（均上正下负，共参考下端）。\n2. 跨接电阻电流（左向右）：$\\dot I_c = \\frac{10 - 5}{5} = 1\\,\\mathrm{A}$。\n3. 副边负载向下电流 $5/5 = 1\\,\\mathrm{A}$，由副边上节点 KCL，流出变压器副边上端的电流为 $1 - 1 = 0\\,\\mathrm{A}$！\n4. 故流入变压器原边的电流 $\\dot I_1 = 0/2 = 0\\,\\mathrm{A}$，电源总电流 $\\dot I_s = \\dot I_1 + \\dot I_c = 1\\,\\mathrm{A}$！',
    rubric: '1) 算出 U_2=5 V 与跨接电流 1 A（5分）；2) 用节点 KCL 算出 I_1=0 与 I_s=1 A（5分）。'
  },
  {
    id: 'c-10-13', ch: 10, tag: '多绕组理想变压器功率守恒', diff: '中等',
    q: '三绕组理想变压器匝比 $N_1:N_2:N_3 = 10:2:1$，原边接 $200\\,\\mathrm{V}$ 电源，副边 2 接 $8\\,\\Omega$ 负载，副边 3 接 $2\\,\\Omega$ 负载。求原边输入电流有效值 $I_1$。',
    solution: '1. 副边电压：$U_2 = 200\\times\\frac{2}{10} = 40\\,\\mathrm{V}$，$U_3 = 200\\times\\frac{1}{10} = 20\\,\\mathrm{V}$。\n2. 副边总有功功率：$P = \\frac{40^2}{8} + \\frac{20^2}{2} = 200 + 200 = 400\\,\\mathrm{W}$。\n3. 由理想变压器功率守恒（纯阻负载同相）：$I_1 = \\frac{P}{U_1} = \\frac{400}{200} = 2\\,\\mathrm{A}$。',
    rubric: '1) 算出两副边电压 40 V, 20 V 与总功率 400 W（6分）；2) 由功率守恒得 I_1=2 A（4分）。'
  },
  {
    id: 'c-10-14', ch: 10, tag: '全耦合变压器（k=1）等效关系', diff: '基础',
    q: '两无损线圈 $L_1=9\\,\\mathrm{H}, L_2=1\\,\\mathrm{H}$ 满足全耦合 $k=1$。求互感 $M$，并说明原边输入电压与副边开路电压之比。',
    solution: '1. $M = k\\sqrt{L_1 L_2} = 1\\times\\sqrt{9\\times 1} = 3\\,\\mathrm{H}$。\n2. 副边开路时 $\\frac{\\dot U_1}{\\dot U_2} = \\frac{\\mathrm j\\omega L_1 \\dot I_1}{\\mathrm j\\omega M \\dot I_1} = \\frac{L_1}{M} = \\sqrt{\\frac{L_1}{L_2}} = 3$（与理想变压器匝比一致！）。',
    rubric: '1) 算出 M=3 H（5分）；2) 推出电压比 3（5分）。'
  },

  // ===== 第 11 章（+6 题，共 13 题） =====
  {
    id: 'c-11-8', ch: 11, tag: '串联谐振已知带宽反推 R, L, C', diff: '重点',
    q: '设计串联 RLC 谐振电路，要求谐振角频率 $\\omega_0 = 10^4\\,\\mathrm{rad/s}$、半功率带宽 $\\Delta\\omega = 500\\,\\mathrm{rad/s}$，已知电阻 $R = 10\\,\\Omega$。求所需 $L, C$ 与品质因数 $Q$。',
    solution: '1. $Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{10^4}{500} = 20$。\n2. 由 $\\Delta\\omega = R/L \\implies L = \\frac{10}{500} = 20\\,\\mathrm{mH}$。\n3. 由 $\\omega_0^2 LC = 1 \\implies C = \\frac{1}{10^8\\times 0.02} = 0.5\\,\\mathrm{\\mu F}$。',
    rubric: '1) 算出 Q=20（3分）；2) 算出 L=20 mH, C=0.5 μF（7分）。'
  },
  {
    id: 'c-11-9', ch: 11, tag: '串联谐振时电阻功率与储能关系', diff: '基础',
    q: '串联 RLC 谐振电路（$R=5\\,\\Omega, L=10\\,\\mathrm{mH}, C=10\\,\\mathrm{\\mu F}$）接 $U=10\\,\\mathrm{V}$ 谐振源。求谐振时电路消耗有功功率 $P$ 及任一时刻电容与电感总电磁储能 $W(t)$。',
    solution: '1. 谐振时电流 $I = U/R = 2\\,\\mathrm{A}$，峰值 $I_m = 2\\sqrt{2}\\,\\mathrm{A}$，有功功率 $P = I^2 R = 20\\,\\mathrm{W}$。\n2. 谐振时电感与电容能量完美互补，总储能为常数：$W = \\frac{1}{2}L I_m^2 = \\frac{1}{2}(0.01)(8) = 0.04\\,\\mathrm{J}$。',
    rubric: '1) 算出 P=20 W（5分）；2) 得出恒定总储能 0.04 J（5分）。'
  },
  {
    id: 'c-11-10', ch: 11, tag: '分贝 dB 增益与幅值比换算', diff: '基础',
    q: '某放大滤波网络在低频段电压传递比 $|H| = 100$，在高频某点降至 $|H| = 0.1$。分别用分贝（$\\mathrm{dB}$）表示这两点增益，并算两点相差多少分贝。',
    solution: '1. $20\\log_{10}(100) = +40\\,\\mathrm{dB}$；$20\\log_{10}(0.1) = -20\\,\\mathrm{dB}$。\n2. 两点相差 $40 - (-20) = 60\\,\\mathrm{dB}$。',
    rubric: '1) 正确用 20lg|H| 算出 +40 dB 与 -20 dB（7分）；2) 算出差值 60 dB（3分）。'
  },
  {
    id: 'c-11-11', ch: 11, tag: '波特图转折频率与渐近斜率', diff: '重点',
    q: '网络函数 $H(\\mathrm j\\omega) = \\frac{10}{\\left(1 + \\mathrm j\\frac{\\omega}{100}\\right)\\left(1 + \\mathrm j\\frac{\\omega}{10000}\\right)}$。写出低频增益（dB）、两个转折角频率及三段渐近波特图的斜率（dB/dec）。',
    solution: '1. 低频增益：$20\\log_{10}10 = +20\\,\\mathrm{dB}$；转折角频率：$\\omega_1 = 100\\,\\mathrm{rad/s}$、$\\omega_2 = 10^4\\,\\mathrm{rad/s}$。\n2. 分段渐近斜率：$\\omega < 100$ 为 $0\\,\\mathrm{dB/dec}$；$100 < \\omega < 10^4$ 为 $-20\\,\\mathrm{dB/dec}$；$\\omega > 10^4$ 为 $-40\\,\\mathrm{dB/dec}$。',
    rubric: '1) 得出 +20 dB 与两转折频率（5分）；2) 准确给出 0 / -20 / -40 dB/dec 斜率（5分）。'
  },
  {
    id: 'c-11-12', ch: 11, tag: 'RL 串联高通/低通频率响应判定', diff: '基础',
    q: 'RL 串联电路中，若分别以电感电压 $u_L$ 和电阻电压 $u_R$ 作为输出，用 $\\omega\\to 0$ 与 $\\omega\\to\\infty$ 极限快速判断二者分别是高通还是低通滤波器，并写出截止角频率。',
    solution: '1. 取 $u_L$ 输出：$\\omega\\to 0$ 电感短路输出 0，$\\omega\\to\\infty$ 电感开路输出等于输入 $\\implies$ **高通滤波器**。\n2. 取 $u_R$ 输出：$\\omega\\to 0$ 输出等于输入，$\\omega\\to\\infty$ 输出 0 $\\implies$ **低通滤波器**。\n3. 截止角频率均为 $\\omega_c = R/L$。',
    rubric: '1) 准确判断高通与低通（6分）；2) 写出 ω_c=R/L（4分）。'
  },
  {
    id: 'c-11-13', ch: 11, tag: '含互感耦合双调谐谐振频率', diff: '中等',
    q: '某串联 RLC 支路发生谐振后，若将电容值增大为原来的 4 倍、电感值不变，新的谐振频率 $f_0\'$ 与新的品质因数 $Q\'$ 变为原来的多少倍？',
    solution: '1. $f_0 = \\frac{1}{2\\pi\\sqrt{LC}} \\implies f_0\' = \\frac{1}{2}f_0$（变为一半）。\n2. $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} \\implies Q\' = \\frac{1}{2}Q$（也变为一半！）。',
    rubric: '1) 算出 f_0 减半（5分）；2) 算出 Q 减半（5分）。'
  },

  // ===== 第 12 章（+6 题，共 14 题） =====
  {
    id: 'c-12-9', ch: 12, tag: '对称三相 Y-Y 线电流与中性线电流', diff: '基础',
    q: '对称三相四线制电源相电压 $\\dot U_A = 220\\angle 0^\\circ\\,\\mathrm{V}$（正序），接对称星形负载 $Z_Y = 30 + \\mathrm j40\\,\\Omega$。求三相线电流 $\\dot I_A, \\dot I_B, \\dot I_C$ 及中性线电流 $\\dot I_N$。',
    solution: '1. $Z_Y = 50\\angle 53.13^\\circ\\,\\Omega$，故 $\\dot I_A = \\frac{220\\angle 0^\\circ}{50\\angle 53.13^\\circ} = 4.4\\angle(-53.13^\\circ)\\,\\mathrm{A}$。\n2. 由正序对称性：$\\dot I_B = 4.4\\angle(-173.13^\\circ)\\,\\mathrm{A}$，$\\dot I_C = 4.4\\angle 66.87^\\circ\\,\\mathrm{A}$。\n3. 对称三相中性线电流 $\\dot I_N = \\dot I_A + \\dot I_B + \\dot I_C = 0\\,\\mathrm{A}$。',
    rubric: '1) 算出三相电流相量（7分）；2) 得出中性线电流为 0（3分）。'
  },
  {
    id: 'c-12-10', ch: 12, tag: '不对称三相四线制中性线电流计算', diff: '重点',
    q: '对称三相四线制 $220\\,\\mathrm{V}$ 相电压（正序 $\\dot U_A=220\\angle 0^\\circ$），接不对称纯电阻负载：$R_A=22\\,\\Omega, R_B=22\\,\\Omega$，C 相断线（$R_C=\\infty$）。求中性线电流有效值 $I_N$。',
    solution: '1. 有中性线钳位各相电压不变：$\\dot I_A = 10\\angle 0^\\circ\\,\\mathrm{A}$，$\\dot I_B = 10\\angle(-120^\\circ)\\,\\mathrm{A}$，$\\dot I_C = 0$。\n2. $\\dot I_N = \\dot I_A + \\dot I_B = 10 + 10(-0.5 - \\mathrm j\\frac{\\sqrt{3}}{2}) = 5 - \\mathrm j5\\sqrt{3} = 10\\angle(-60^\\circ)\\,\\mathrm{A}$，有效值 $I_N = 10\\,\\mathrm{A}$！',
    rubric: '1) 写出三相电流（4分）；2) 相量相加算出 I_N=10 A（6分）。'
  },
  {
    id: 'c-12-11', ch: 12, tag: '三相 Δ 负载一相断线后的功率变化', diff: '重点',
    q: '对称三相 Δ 接纯阻负载（每相电阻 $R$）接于线电压 $U_L$ 电源。若 AB 相负载突然断线，其余两相正常，求总有功功率变为原来的几分之几？',
    solution: 'Δ 接法中各相负载直接跨接在线电压 $U_L$ 上互不影响！\n断一相后只剩 BC、CA 两相工作，每相功率仍为 $U_L^2/R$，故总功率变为原来的 **$\\frac{2}{3}$**！',
    rubric: '1) 指出 Δ 接其余两相电压仍为 U_L（5分）；2) 得出功率变为 2/3（5分）。'
  },
  {
    id: 'c-12-12', ch: 12, tag: '两瓦计法读数反推功率因数', diff: '必考',
    q: '用两瓦计法测对称感性三相负载，读数分别为 $W_1 = 800\\,\\mathrm{W}$、$W_2 = 400\\,\\mathrm{W}$。求总有功功率 $P$、总无功功率 $Q$ 及负载功率因数 $\\cos\\varphi$。',
    solution: '1. $P = W_1 + W_2 = 1200\\,\\mathrm{W}$。\n2. $Q = \\sqrt{3}(W_1 - W_2) = 400\\sqrt{3} \\approx 692.8\\,\\mathrm{var}$。\n3. $\\tan\\varphi = \\frac{Q}{P} = \\frac{1}{\\sqrt{3}} \\implies \\varphi = 30^\\circ \\implies \\cos\\varphi = \\frac{\\sqrt{3}}{2} \\approx 0.866$。',
    rubric: '1) 算出 P=1200 W, Q=400√3 var（6分）；2) 推出 φ=30°, cosφ=0.866（4分）。'
  },
  {
    id: 'c-12-13', ch: 12, tag: '三相无功补偿（Δ 接电容省 3 倍容值）', diff: '重点',
    q: '线电压 $380\\,\\mathrm{V}$、50 Hz 三相母线需要补偿总无功功率 $Q_C = 15\\,\\mathrm{kvar}$。分别计算采用星形（Y）接法与三角形（Δ）接法时，每相所需的电容值 $C_Y$ 与 $C_\\Delta$。',
    solution: '1. **Δ 接法**：每相承受线电压 $380\\,\\mathrm{V}$，$Q_C = 3\\omega C_\\Delta U_L^2 \\implies C_\\Delta = \\frac{15000}{3\\times 314.16\\times 380^2} \\approx 110.2\\,\\mathrm{\\mu F}$。\n2. **Y 接法**：每相仅承受相电压 $220\\,\\mathrm{V}$，所需电容为 Δ 接的 **3 倍**：$C_Y = 3 C_\\Delta \\approx 330.6\\,\\mathrm{\\mu F}$！',
    rubric: '1) 算出 C_Δ≈110.2 μF（6分）；2) 得出 C_Y=3C_Δ≈330.6 μF（4分）。'
  },
  {
    id: 'c-12-14', ch: 12, tag: '线电压与相电压相位关系（正序 Y）', diff: '基础',
    q: '正序对称三相星形电源已知相电压 $\\dot U_A = 220\\angle 15^\\circ\\,\\mathrm{V}$。写出线电压 $\\dot U_{AB}, \\dot U_{BC}, \\dot U_{CA}$。',
    solution: '正序对称 Y 接中，线电压有效值为相电压 $\\sqrt{3}$ 倍（$380\\,\\mathrm{V}$）且**超前对应相电压 $30^\\circ$**：\n$$\\dot U_{AB} = 380\\angle 45^\\circ\\,\\mathrm{V},\\quad \\dot U_{BC} = 380\\angle(-75^\\circ)\\,\\mathrm{V},\\quad \\dot U_{CA} = 380\\angle 165^\\circ\\,\\mathrm{V}$$',
    rubric: '1) 正确给出 U_AB=380∠45° V（6分）；2) 写出另两线电压（4分）。'
  },

  // ===== 第 16 章（+6 题，共 12 题） =====
  {
    id: 'c-16-7', ch: 16, tag: '含受控源非互易二端口 Z 参数', diff: '重点',
    q: '二端口内部：端口 1 接电阻 $R_1=2\\,\\Omega$，端口 2 串联 $R_2=4\\,\\Omega$ 与流控电压源 $u_d = 3i_1$（极性与端口 2 电压 $u_2$ 同向，下端共地）。求 $Z$ 矩阵并判断是否互易。',
    solution: '写端口方程：$u_1 = 2i_1 + 0\\cdot i_2$；$u_2 = 3i_1 + 4i_2$。\n故 $Z = \\begin{bmatrix}2 & 0 \\\\ 3 & 4\\end{bmatrix}\\,\\Omega$；因 $z_{12} = 0 \\neq z_{21} = 3$，该含受控源网络**非互易**！',
    rubric: '1) 正确求出 Z=[[2,0],[3,4]]（6分）；2) 判非互易（4分）。'
  },
  {
    id: 'c-16-8', ch: 16, tag: 'Z 参数与 Y 参数矩阵互逆转换', diff: '基础',
    q: '已知互易二端口开路阻抗矩阵 $Z = \\begin{bmatrix}5 & 3 \\\\ 3 & 5\\end{bmatrix}\\,\\Omega$。直接求其短路导纳矩阵 $Y = Z^{-1}$。',
    solution: '行列式 $\\Delta_Z = 25 - 9 = 16$，求逆得：\n$$Y = Z^{-1} = \\frac{1}{16}\\begin{bmatrix}5 & -3 \\\\ -3 & 5\\end{bmatrix}\\,\\mathrm{S}$$',
    rubric: '1) 算出 det(Z)=16（4分）；2) 求得 Y 矩阵（6分）。'
  },
  {
    id: 'c-16-9', ch: 16, tag: '混合参数 H 计算（晶体管小信号模型）', diff: '重点',
    q: '某线性二端口端口关系为 $u_1 = 1000 i_1 + 0\\cdot u_2$，$i_2 = 50 i_1 + 10^{-4} u_2$。写出其混合参数矩阵 $H$，并说明端口 2 短路时的正向电流放大倍数 $h_{21}$。',
    solution: '对照定义 $\\begin{bmatrix}u_1\\\\i_2\\end{bmatrix} = \\begin{bmatrix}h_{11} & h_{12}\\\\h_{21} & h_{22}\\end{bmatrix}\\begin{bmatrix}i_1\\\\u_2\\end{bmatrix}$：\n$$H = \\begin{bmatrix}1000\\,\\Omega & 0 \\\\ 50 & 10^{-4}\\,\\mathrm{S}\\end{bmatrix}$$\n端口 2 短路时正向电流增益 $\\beta = h_{21} = 50$。',
    rubric: '1) 写出完整 H 矩阵及量纲（6分）；2) 指出 h_21=50（4分）。'
  },
  {
    id: 'c-16-10', ch: 16, tag: '两二端口并联导纳矩阵相加', diff: '基础',
    q: '两满足端口条件的二端口导纳矩阵分别为 $Y_1 = \\begin{bmatrix}0.5 & -0.2 \\\\ -0.2 & 0.5\\end{bmatrix}\\,\\mathrm{S}$ 与 $Y_2 = \\begin{bmatrix}0.3 & -0.1 \\\\ -0.1 & 0.4\\end{bmatrix}\\,\\mathrm{S}$。求二者并联后的总 $Y$ 矩阵。',
    solution: '满足端口条件时，并联直接把导纳矩阵逐项相加：\n$$Y = Y_1 + Y_2 = \\begin{bmatrix}0.8 & -0.3 \\\\ -0.3 & 0.9\\end{bmatrix}\\,\\mathrm{S}$$',
    rubric: '1) 正确使用 Y=Y1+Y2（5分）；2) 算出准确矩阵（5分）。'
  },
  {
    id: 'c-16-11', ch: 16, tag: '由 Z 参数构造互易 T 形等效电路', diff: '中等',
    q: '已知互易无源二端口 $Z = \\begin{bmatrix}12 & 4 \\\\ 4 & 10\\end{bmatrix}\\,\\Omega$。构造其等效 T 形电阻网络的三只电阻 $Z_a, Z_b, Z_c$。',
    solution: '$$Z_a = z_{11} - z_{12} = 8\\,\\Omega,\\quad Z_b = z_{12} = 4\\,\\Omega,\\quad Z_c = z_{22} - z_{12} = 6\\,\\Omega$$',
    rubric: '1) 正确套用 T 形等效公式（5分）；2) 算出 8, 4, 6 Ω（5分）。'
  },
  {
    id: 'c-16-12', ch: 16, tag: '理想变压器传输矩阵 T', diff: '基础',
    q: '写出原副变比 $n:1$ 理想变压器（$u_1 = n u_2, i_1 = \\frac{1}{n}i_{2\\text{流出}}$）的传输矩阵 $T$，并验证互易条件 $AD-BC=1$。',
    solution: '$$T = \\begin{bmatrix}n & 0 \\\\ 0 & 1/n\\end{bmatrix},\\qquad AD - BC = n\\cdot\\frac{1}{n} - 0 = 1$$\n理想变压器满足互易但当 $n\\neq 1$ 时不对称（$A\\neq D$）！',
    rubric: '1) 正确写出 T=[[n,0],[0,1/n]]（6分）；2) 验证互易（4分）。'
  },

  // ===== 第 17 章（+5 题，共 11 题） =====
  {
    id: 'c-17-7', ch: 17, tag: '非线性电阻与线性源串联求工作点', diff: '基础',
    q: '直流源 $U_s = 12\\,\\mathrm{V}$ 串联 $R = 2\\,\\Omega$ 与非线性电阻（$u = i^2$，$i\\ge 0$）。求静态工作点 $Q(U_Q, I_Q)$。',
    solution: '列回路 KVL：$i^2 + 2i = 12$？取整更清晰：$i^2 + 2i - 12 = 0 \\implies i = -1 + \\sqrt{13} \\approx 2.61\\,\\mathrm{A}$，$U_Q = I_Q^2 \\approx 6.79\\,\\mathrm{V}$（检验 $6.79 + 2\\times 2.61 = 12.0\\,\\mathrm{V}$ 成立！）。',
    rubric: '1) 列负载线方程 i²+2i=12（5分）；2) 解出正根 I_Q≈2.61 A, U_Q≈6.79 V（5分）。'
  },
  {
    id: 'c-17-8', ch: 17, tag: '双理想二极管逻辑门电路判别', diff: '中等',
    q: '共阴极两理想二极管分别接输入 $u_1 = 5\\,\\mathrm{V}$、$u_2 = 2\\,\\mathrm{V}$，公共阴极经 $R = 1\\,\\mathrm{k\\Omega}$ 接地。用假设-验证法求输出端（公共阴极）电压 $u_o$。',
    solution: '高电位优先导通（二极管或门）：假设 $D_1$ 导通、$D_2$ 截止，则 $u_o = 5\\,\\mathrm{V}$。\n回代验证：$D_1$ 电流 $i_{D1} = 5\\,\\mathrm{mA} > 0$；$D_2$ 承受反压 $2 - 5 = -3\\,\\mathrm{V} < 0$ 确实截止！假设完全成立，$u_o = 5\\,\\mathrm{V}$。',
    rubric: '1) 判定 D1 导通、D2 截止得 u_o=5 V（5分）；2) 回代验证电流 >0 与反压 <0（5分）。'
  },
  {
    id: 'c-17-9', ch: 17, tag: '非理想二极管恒压降模型', diff: '基础',
    q: '$5\\,\\mathrm{V}$ 电源串联 $R = 430\\,\\Omega$ 与一只硅二极管（导通压降 $U_{\\rm on} = 0.7\\,\\mathrm{V}$）。求导通电流 $I_D$ 及二极管功耗。',
    solution: '$$I_D = \\frac{5 - 0.7}{430} = 10\\,\\mathrm{mA},\\qquad P_D = 0.7\\times 10\\,\\mathrm{mA} = 7\\,\\mathrm{mW}$$',
    rubric: '1) 扣除 0.7 V 算出 10 mA（6分）；2) 算出功耗 7 mW（4分）。'
  },
  {
    id: 'c-17-10', ch: 17, tag: '非线性电容动态电容计算', diff: '中等',
    q: '某变容二极管电荷-电压关系为 $q(u) = 2\\sqrt{u}\\;(\\mathrm{\\mu C},\\;u>0)$。求偏置电压 $U_Q = 4\\,\\mathrm{V}$ 处的小信号动态电容 $C_d$。',
    solution: '$$C_d = \\left.\\frac{\\mathrm dq}{\\mathrm du}\\right|_{u=4} = \\left.\\frac{1}{\\sqrt{u}}\\right|_{u=4} = 0.5\\,\\mathrm{\\mu F}$$',
    rubric: '1) 用微分定义 C_d=dq/du（5分）；2) 算出 0.5 μF（5分）。'
  },
  {
    id: 'c-17-11', ch: 17, tag: '稳压二极管限流电阻计算', diff: '重点',
    q: '$12\\,\\mathrm{V}$ 电源经限流电阻 $R = 100\\,\\Omega$ 接一只 $6\\,\\mathrm{V}$ 理想稳压管，稳压管两端并联 $R_L = 300\\,\\Omega$ 负载。求流过稳压管的电流 $I_Z$。',
    solution: '1. 空载分压 $12\\times\\frac{300}{400} = 9\\,\\mathrm{V} > 6\\,\\mathrm{V}$，故稳压管反向击穿稳压在 $6\\,\\mathrm{V}$！\n2. 总电流 $I = \\frac{12-6}{100} = 60\\,\\mathrm{mA}$，负载电流 $I_L = \\frac{6}{300} = 20\\,\\mathrm{mA}$，故 $I_Z = 60 - 20 = 40\\,\\mathrm{mA}$。',
    rubric: '1) 先验证击穿条件（4分）；2) 算出 I_Z=40 mA（6分）。'
  },

  // ===== 第 18 章（+4 题，共 10 题） =====
  {
    id: 'c-18-7', ch: 18, tag: '无损传输线驻波比 VSWR 计算', diff: '基础',
    q: '波阻抗 $Z_c = 50\\,\\Omega$ 的无损同轴线终端接纯阻负载 $Z_L = 100\\,\\Omega$。求反射系数 $\\Gamma_L$ 与电压驻波比 $\\mathrm{VSWR}$。',
    solution: '1. $\\Gamma_L = \\frac{100-50}{100+50} = \\frac{1}{3}$。\n2. $\\mathrm{VSWR} = \\frac{1 + |\\Gamma_L|}{1 - |\\Gamma_L|} = \\frac{4/3}{2/3} = 2$。',
    rubric: '1) 算出 Γ_L=1/3（5分）；2) 算出 VSWR=2（5分）。'
  },
  {
    id: 'c-18-8', ch: 18, tag: '半波长传输线阻抗重复性', diff: '基础',
    q: '一长 $\\ell = \\lambda/2$、波阻抗 $Z_c = 75\\,\\Omega$ 的无损耗传输线，终端接负载 $Z_L = 30 + \\mathrm j40\\,\\Omega$。直接写出始端输入阻抗 $Z_{\\rm in}$。',
    solution: '无损耗传输线每经过半波长 $\\lambda/2$，输入阻抗**原样重复**（与波阻抗 $Z_c$ 无关！）：\n$$Z_{\\rm in} = Z_L = 30 + \\mathrm j40\\,\\Omega$$',
    rubric: '1) 指出半波长阻抗重复性（5分）；2) 得出 30+j40 Ω（5分）。'
  },
  {
    id: 'c-18-9', ch: 18, tag: '双线级联折射系数与透射波', diff: '重点',
    q: '波阻抗 $Z_{c1} = 50\\,\\Omega$ 的无损线与 $Z_{c2} = 150\\,\\Omega$ 的无限长无损线相接，从线 1 入射 $10\\,\\mathrm{V}$ 阶跃电压波。求连接点处的电压反射系数、折射系数以及透射进入线 2 的电压波与电流波。',
    solution: '1. $\\Gamma = \\frac{150-50}{150+50} = +0.5$，折射系数 $T = 1 + \\Gamma = 1.5$。\n2. 透射电压波 $u_2^+ = 1.5\\times 10 = 15\\,\\mathrm{V}$，透射电流波 $i_2^+ = \\frac{15}{150} = 0.1\\,\\mathrm{A}$。',
    rubric: '1) 算出 Γ=0.5, T=1.5（5分）；2) 算出透射波 15 V 与 0.1 A（5分）。'
  },
  {
    id: 'c-18-10', ch: 18, tag: '集总电路边界（波长判据）', diff: '基础',
    q: '某通信信号频率 $f = 300\\,\\mathrm{MHz}$（电磁波在介质中波速 $v = 2\\times 10^8\\,\\mathrm{m/s}$）。求信号波长 $\\lambda$，并说明当导线长 $0.2\\,\\mathrm{m}$ 时能否继续按集总电路处理。',
    solution: '1. 波长 $\\lambda = \\frac{v}{f} = \\frac{2\\times 10^8}{3\\times 10^8} \\approx 0.67\\,\\mathrm{m}$。\n2. 导线长 $0.2\\,\\mathrm{m} \\approx 0.3\\lambda > \\lambda/10$，已不满足集总条件 $\\ell \\ll \\lambda$，必须按**分布参数传输线**处理！',
    rubric: '1) 算出波长 0.67 m（5分）；2) 与 λ/10 比较判定需用传输线模型（5分）。'
  },
  // ===== 期末主线六章压轴增补（+6 题，电路总计 280 题，主线六章 128 题） =====
  {
    id: 'c-3-21', ch: 3, tag: '割集方程验证支路 KCL', diff: '必考',
    q: '某树支 1 对应的基本割集包含支路 $1, 4, 5$，其中支路 4 与割集同向、支路 5 与割集反向。若测得 $i_4 = 3\\,\\mathrm{A}, i_5 = 5\\,\\mathrm{A}$，求树支电流 $i_1$。',
    solution: '由基本割集 KCL（同向为正、反向为负）：$i_1 + i_4 - i_5 = 0 \\implies i_1 = i_5 - i_4 = 5 - 3 = 2\\,\\mathrm{A}$。',
    rubric: '1) 列出割集 KCL（5分）；2) 算出 i_1=2 A（5分）。'
  },
  {
    id: 'c-4-21', ch: 4, tag: '含受控源诺顿等效电流源', diff: '必考',
    q: '含源单口戴维宁参数 $U_{\\rm oc} = 15\\,\\mathrm{V}, R_{\\rm eq} = 5\\,\\Omega$。写出其等效诺顿参数，并求外接 $R_L = 10\\,\\Omega$ 负载时的负载电压 $U_L$。',
    solution: '1. 诺顿短路电流 $I_{\\rm sc} = \\frac{15}{5} = 3\\,\\mathrm{A}$，并联内阻 $R_N = 5\\,\\Omega$。\n2. 分压得 $U_L = 15\\times\\frac{10}{5+10} = 10\\,\\mathrm{V}$。',
    rubric: '1) 写出诺顿参数 3 A 并 5 Ω（5分）；2) 算出 U_L=10 V（5分）。'
  },
  {
    id: 'c-7-27', ch: 7, tag: '一阶 RC 零状态充电能量效率 50%', diff: '重点',
    q: '直流电源 $U_s = 10\\,\\mathrm{V}$ 经电阻 $R$ 对初始未充电的电容 $C = 2\\,\\mathrm{F}$ 充电直至稳态。求电源发出的总能量 $W_s$、电容最终储存的能量 $W_C$ 以及电阻消耗的总热能 $W_R$（证明与 $R$ 大小无关！）。',
    solution: '1. 充入总电荷 $Q = C U_s = 20\\,\\mathrm{C}$，电源发出总能量 $W_s = U_s Q = 200\\,\\mathrm{J}$。\n2. 电容最终储能 $W_C = \\frac{1}{2}C U_s^2 = 100\\,\\mathrm{J}$。\n3. 电阻耗散总热能 $W_R = W_s - W_C = 100\\,\\mathrm{J}$（严格占 $50\\%$，与电阻阻值 $R$ 无关！）。',
    rubric: '1) 算出 W_s=200 J, W_C=100 J（6分）；2) 证明 W_R=100 J 与 R 无关（4分）。'
  },
  {
    id: 'c-13-17', ch: 13, tag: '非正弦周期波形半波重叠对称性', diff: '必考',
    q: '若某周期信号满足 $f(t + T/2) = +f(t)$（半波重叠对称），说明该信号傅里叶级数中只含哪些次数的谐波？',
    solution: '满足 $f(t+T/2)=f(t)$ 表明其真实基波周期已是 $T/2$（角频率为 $2\\omega_1$），故按周期 $T$ 展开时**全部奇次谐波恒为零**，只可能含直流与**偶次谐波**（$k=2,4,6,\\dots$）！',
    rubric: '1) 指出仅含直流与偶次谐波（6分）；2) 解释奇次谐波为零的原因（4分）。'
  },
  {
    id: 'c-14-25', ch: 14, tag: '拉氏变换频域积分与斜坡信号', diff: '基础',
    q: '求单位斜坡信号 $r(t) = t\\varepsilon(t)$ 与 $t^2\\varepsilon(t)$ 的拉氏变换，并用终值定理说明为何二者无有限终值。',
    solution: '1. $\\mathcal L\\{t\\varepsilon(t)\\} = \\frac{1}{s^2}$，$\mathcal L\\{t^2\\varepsilon(t)\\} = \\frac{2}{s^3}$。\n2. $sF(s)$ 分别在原点 $s=0$ 仍有极点（$1/s$ 与 $2/s^2$），不满足「全部极点位于左半开平面」条件，不可用终值定理（实际随 $t\\to\\infty$ 发散）。',
    rubric: '1) 写出 1/s² 与 2/s³（5分）；2) 说明原点极点不满足终值定理条件（5分）。'
  },
  {
    id: 'c-15-17', ch: 15, tag: '由关联矩阵 A 判定树支子块非奇异', diff: '重点',
    q: '已知 4 节点连通图降阶关联矩阵按列分块 $A = [A_t\\;\\;A_l]$（$A_t$ 为 $3\\times 3$ 树支对应子阵）。说明 $\\det(A_t)$ 只能取哪两个值，并由此解释为何由 $A_t$ 可唯一反解节点电压。',
    solution: '关联矩阵的全幺模性定理指出：连通图任意树的 $n-1$ 阶树支子阵 $A_t$ 的行列式只能取 **$\\pm 1$**（绝不为 0，必满秩可逆！），故由 $\\mathbf u_t = A_t^{\\mathsf T}\\mathbf u_n$ 可唯一反解 $\\mathbf u_n = (A_t^{\\mathsf T})^{-1}\\mathbf u_t$！',
    rubric: '1) 指出 det(A_t)=±1（6分）；2) 说明非奇异可逆反解节点电压（4分）。'
  }
]
