// 其余十二章（第 1、2、5、6、8、9、10、11、12、16、17、18 章）原创精编课后同步大题（+49 题，含原 34 题共 83 题）
// 100% 原创自编，零第三方商业教材版权内容；全部配套规范 LaTeX 详解与 10 分制 AI 批改细则
window.StudyDrillBankBase12 = [
  // ==================== 第 1 章（+4 题，共 8 题） ====================
  {
    id: 'c-1-5', ch: 1, tag: '电流电压参考方向与功率判别', diff: '基础',
    q: '某二端元件端口电压 $u = -10\\,\\mathrm{V}$、电流 $i = -2\\,\\mathrm{A}$，且电压与电流采用**非关联参考方向**。求该元件吸收的功率 $p_{\\text{吸}}$，并判断其实际是吸收还是发出功率。',
    solution: '非关联参考方向下，吸收功率加负号：\n$$p_{\\text{吸}} = -ui = -(-10)\\times(-2) = -20\\,\\mathrm{W}$$\n因吸收功率为负，故该元件实际**发出 $20\\,\\mathrm{W}$ 功率**。',
    rubric: '1) 非关联方向正确使用 p_吸=-ui（5分）；2) 算出 -20 W 并判断发出 20 W（5分）。'
  },
  {
    id: 'c-1-6', ch: 1, tag: '广义 KCL 闭合面应用', diff: '基础',
    q: '某三端晶体管封装外部引出三条导线：基极流入 $i_B = 0.05\\,\\mathrm{mA}$，集电极流入 $i_C = 4.95\\,\\mathrm{mA}$。用广义 KCL 求发射极**流出**电流 $i_E$。',
    solution: '对包裹整个晶体管的闭合面列广义 KCL（流入等于流出）：\n$$i_E = i_B + i_C = 0.05 + 4.95 = 5.00\\,\\mathrm{mA}$$',
    rubric: '1) 对闭合面列广义 KCL（4分）；2) 算出 i_E=5.00 mA（6分）。'
  },
  {
    id: 'c-1-7', ch: 1, tag: '开口路径 KVL 求两点电位差', diff: '基础',
    q: '某开路支路链从节点 a 经 $6\\,\\mathrm{V}$ 升压源（a 负）、$4\\,\\Omega$ 电阻（流过从左向右电流 $2\\,\\mathrm{A}$）到达节点 b。求两点电位差 $u_{ab} = v_a - v_b$。',
    solution: '沿 $a\\to b$ 路径叠加电位降：\n$$u_{ab} = -6 + 4\\times 2 = +2\\,\\mathrm{V}$$',
    rubric: '1) 正确沿路径标定升压与压降正负号（5分）；2) 算出 u_ab=2 V（5分）。'
  },
  {
    id: 'c-1-8', ch: 1, tag: '独立源与受控源功率平衡校验', diff: '中等',
    q: '单回路串联 $10\\,\\mathrm{V}$ 电压源（顺时针升压）、$R=2\\,\\Omega$ 与压控电压源 $u_d = 3u_R$（顺时针降压，$u_R$ 为 $R$ 顺电流压降）。求回路电流 $i$ 并验证三元件功率总和为零。',
    solution: '1. KVL：$10 = u_R + 3u_R = 4u_R = 8i \\implies i = 1.25\\,\\mathrm{A}$，$u_R = 2.5\\,\\mathrm{V}$，$u_d = 7.5\\,\\mathrm{V}$。\n2. 各元件吸收功率：\n• $10\\,\\mathrm{V}$ 源：$p_s = -10\\times 1.25 = -12.5\\,\\mathrm{W}$；\n• 电阻：$p_R = 2.5\\times 1.25 = 3.125\\,\\mathrm{W}$；\n• 受控源：$p_d = 7.5\\times 1.25 = 9.375\\,\\mathrm{W}$。\n总和 $-12.5 + 3.125 + 9.375 = 0$，功率守恒！',
    rubric: '1) 算出 i=1.25 A（4分）；2) 算出三元件功率并校验和为 0（6分）。'
  },

  // ==================== 第 2 章（+3 题，共 8 题） ====================
  {
    id: 'c-2-6', ch: 2, tag: '三支路电导分流公式', diff: '基础',
    q: '总电流 $I = 11\\,\\mathrm{A}$ 流入三个并联电阻 $R_1=2\\,\\Omega, R_2=3\\,\\Omega, R_3=6\\,\\Omega$。用电导分流公式求各支路电流 $I_1, I_2, I_3$。',
    solution: '各支路电导：$G_1=0.5\\,\\mathrm{S}, G_2=\\frac{1}{3}\\,\\mathrm{S}, G_3=\\frac{1}{6}\\,\\mathrm{S}$，总电导 $G = 0.5+\\frac{1}{3}+\\frac{1}{6} = 1\\,\\mathrm{S}$。\n故 $I_1 = 11\\times 0.5 = 5.5\\,\\mathrm{A}$，$I_2 = \\frac{11}{3}\\,\\mathrm{A}$，$I_3 = \\frac{11}{6}\\,\\mathrm{A}$。',
    rubric: '1) 换算电导求总电导 1 S（4分）；2) 准确算出三支路电流（6分）。'
  },
  {
    id: 'c-2-7', ch: 2, tag: '对称 Y-Δ 等效化简电桥', diff: '重点',
    q: '平衡与非平衡混合电桥中，上方三角形三边电阻均为 $6\\,\\Omega$，下方两斜边电阻均为 $4\\,\\Omega$。求该无源网络从顶底两端看入的总等效电阻 $R_{ab}$。',
    solution: '1. 将上方等边三角形（$6\\,\\Omega$）等效变换为星形，每臂 $R_Y = 6/3 = 2\\,\\Omega$。\n2. 变换后上方顶臂 $2\\,\\Omega$ 串联下方两并联支路（每条为 $2 + 4 = 6\\,\\Omega$）：\n$$R_{ab} = 2 + (6\\parallel 6) = 2 + 3 = 5\\,\\Omega$$',
    rubric: '1) 三角形转星形得 2 Ω（5分）；2) 串并联算出 R_ab=5 Ω（5分）。'
  },
  {
    id: 'c-2-8', ch: 2, tag: '含等电位短路对称电阻网络', diff: '中等',
    q: '由 5 只 $R=10\\,\\Omega$ 电阻构成对称惠斯通电桥（四外臂与中间桥臂均为 $10\\,\\Omega$）。求电桥输入端等效电阻 $R_{\\rm in}$。',
    solution: '因对边乘积 $10\\times 10 = 10\\times 10$，电桥严格平衡，中间桥臂两端等电位无电流（可视作开路或短路）！\n故 $R_{\\rm in} = (10+10)\\parallel(10+10) = 10\\,\\Omega$。',
    rubric: '1) 识别电桥平衡、中间支路无电流（5分）；2) 算出 R_in=10 Ω（5分）。'
  },

  // ==================== 第 5 章（+4 题，共 6 题） ====================
  {
    id: 'c-5-3', ch: 5, tag: '同相比例放大器与跟随器', diff: '基础',
    q: '理想运放构成同相比例放大器：输入 $u_i = 0.5\\,\\mathrm{V}$ 接同相端（$+$），反相端（$-$）经 $R_1=5\\,\\mathrm{k\\Omega}$ 接地，输出经 $R_f=25\\,\\mathrm{k\\Omega}$ 接反相端。求闭环电压增益 $A_v$ 与输出 $u_o$。',
    solution: '由虚短 $u_-=u_+=u_i$ 与虚断对反相端列 KCL：\n$$A_v = 1 + \\frac{R_f}{R_1} = 1 + \\frac{25}{5} = 6,\\qquad u_o = 6\\times 0.5 = 3\\,\\mathrm{V}$$',
    rubric: '1) 写出同相增益公式 1+R_f/R_1=6（5分）；2) 算出 u_o=3 V（5分）。'
  },
  {
    id: 'c-5-4', ch: 5, tag: '减法（差分）运算电路', diff: '重点',
    q: '理想运放差分电路中，反相端经 $R_1=10\\,\\mathrm{k\\Omega}$ 接 $u_1=2\\,\\mathrm{V}$、经 $R_f=20\\,\\mathrm{k\\Omega}$ 接输出 $u_o$；同相端经 $R_2=10\\,\\mathrm{k\\Omega}$ 接 $u_2=5\\,\\mathrm{V}$、经 $R_3=20\\,\\mathrm{k\\Omega}$ 接地。求 $u_o$。',
    solution: '1. 同相端分压：$u_+ = 5\\times\\frac{20}{10+20} = \\frac{10}{3}\\,\\mathrm{V}$。\n2. 虚短 $u_-=u_+=\\frac{10}{3}\\,\\mathrm{V}$，对反相端列 KCL：\n$$\\frac{2 - 10/3}{10} + \\frac{u_o - 10/3}{20} = 0 \\implies u_o = 2(u_2 - u_1) = 2(5 - 2) = 6\\,\\mathrm{V}$$',
    rubric: '1) 正确求得 u_+=10/3 V（4分）；2) 列反相端 KCL 算出 u_o=6 V（6分）。'
  },
  {
    id: 'c-5-5', ch: 5, tag: '两级级联运放电路', diff: '中等',
    q: '第一级为电压跟随器（输入 $u_i=1\\,\\mathrm{V}$），输出经 $R_1=4\\,\\mathrm{k\\Omega}$ 接第二级反相放大器（反馈电阻 $R_f=12\\,\\mathrm{k\\Omega}$）。求最终输出电压 $u_o$。',
    solution: '第一级跟随器输出 $u_{o1} = u_i = 1\\,\\mathrm{V}$（且隔离负载效应）；第二级反相放大增益 $-12/4 = -3$，故 $u_o = -3\\times 1 = -3\\,\\mathrm{V}$。',
    rubric: '1) 确定第一级输出 1 V（4分）；2) 算出总输出 -3 V（6分）。'
  },
  {
    id: 'c-5-6', ch: 5, tag: '运放 T 形反馈网络高增益', diff: '重点',
    q: '反相运放输入电阻 $R_1=10\\,\\mathrm{k\\Omega}$（输入 $u_i=0.1\\,\\mathrm{V}$），反馈网络为 T 形：反相端经 $10\\,\\mathrm{k\\Omega}$ 到中点 M，M 经 $10\\,\\mathrm{k\\Omega}$ 接地，M 再经 $10\\,\\mathrm{k\\Omega}$ 接输出端 $u_o$。求输出电压 $u_o$。',
    solution: '1. 虚地 $u_-=0$，输入电流 $i_1 = \\frac{0.1}{10\\,\\mathrm{k\\Omega}} = 10\\,\\mathrm{\\mu A}$ 全部流向 M，故 $v_M = -10\\,\\mathrm{k\\Omega}\\times 10\\,\\mathrm{\\mu A} = -0.1\\,\\mathrm{V}$。\n2. 对中点 M 列 KCL：$i_{\\text{左}} + i_{\\text{地}} + i_{\\text{右}} = 0 \\implies \\frac{-0.1-0}{10} + \\frac{-0.1-0}{10} + \\frac{-0.1-u_o}{10} = 0 \\implies u_o = -0.3\\,\\mathrm{V}$。',
    rubric: '1) 算出中点电位 v_M=-0.1 V（5分）；2) 对 M 列 KCL 求得 u_o=-0.3 V（5分）。'
  },

  // ==================== 第 6 章（+4 题，共 6 题） ====================
  {
    id: 'c-6-3', ch: 6, tag: '分段阶跃电流给电容充电', diff: '基础',
    q: '初始未充电的 $C=0.5\\,\\mathrm{F}$ 电容在 $0\\le t\\le 2\\,\\mathrm{s}$ 通入恒流 $2\\,\\mathrm{A}$，在 $2<t\\le 4\\,\\mathrm{s}$ 通入恒流 $-1\\,\\mathrm{A}$。求 $t=2\\,\\mathrm{s}$ 与 $t=4\\,\\mathrm{s}$ 时的电容电压与储能。',
    solution: '1. $t=2\\,\\mathrm{s}$：$u_C(2) = \\frac{1}{0.5}\\times 2\\times 2 = 8\\,\\mathrm{V}$，$w_C(2) = \\frac{1}{2}(0.5)(8^2) = 16\\,\\mathrm{J}$。\n2. $t=4\\,\\mathrm{s}$：$u_C(4) = 8 + \\frac{1}{0.5}\\times(-1)\\times 2 = 4\\,\\mathrm{V}$，$w_C(4) = \\frac{1}{2}(0.5)(4^2) = 4\\,\\mathrm{J}$。',
    rubric: '1) 正确积分求得 u_C(2)=8 V, u_C(4)=4 V（6分）；2) 算出两时刻储能 16 J 与 4 J（4分）。'
  },
  {
    id: 'c-6-4', ch: 6, tag: '电感电压微分与储能计算', diff: '基础',
    q: '流过 $L=2\\,\\mathrm{H}$ 电感的电流为 $i_L(t) = 3\\sin(10t)\\,\\mathrm{A}$。求电感两端电压 $u_L(t)$ 及最大磁场储能 $W_{L\\max}$。',
    solution: '1. $u_L(t) = L\\frac{\\mathrm di_L}{\\mathrm dt} = 2\\times 30\\cos(10t) = 60\\cos(10t)\\,\\mathrm{V}$。\n2. 最大电流 $I_m = 3\\,\\mathrm{A}$，最大储能 $W_{L\\max} = \\frac{1}{2} L I_m^2 = \\frac{1}{2}\\times 2\\times 9 = 9\\,\\mathrm{J}$。',
    rubric: '1) 求导得 u_L=60cos(10t) V（5分）；2) 算出最大储能 9 J（5分）。'
  },
  {
    id: 'c-6-5', ch: 6, tag: '电容混联等效与耐压校验', diff: '中等',
    q: '两只 $4\\,\\mathrm{\\mu F}$（耐压 $100\\,\\mathrm{V}$）电容并联后，再与一只 $8\\,\\mathrm{\\mu F}$（耐压 $100\\,\\mathrm{V}$）电容串联。求总等效电容及该组合安全允许外加的最高直流电压。',
    solution: '1. 并联部分 $C_p = 4+4 = 8\\,\\mathrm{\\mu F}$，再与 $8\\,\\mathrm{\\mu F}$ 串联得 $C_{\\rm eq} = 8\\parallel_{\\text{串}} 8 = 4\\,\\mathrm{\\mu F}$。\n2. 两串联段容值相等（均 $8\\,\\mathrm{\\mu F}$），故平分总电压，每段耐压 $100\\,\\mathrm{V}$，总安全最高电压为 $200\\,\\mathrm{V}$。',
    rubric: '1) 算出 C_eq=4 μF（5分）；2) 正确分析分压与耐压得 200 V（5分）。'
  },
  {
    id: 'c-6-6', ch: 6, tag: '直流稳态下电容电感综合储能', diff: '中等',
    q: '直流 $12\\,\\mathrm{V}$ 电源经 $2\\,\\Omega$ 电阻接并联的 $4\\,\\Omega$ 电阻与 $L=0.5\\,\\mathrm{H}$ 电感（电感另串一只 $4\\,\\Omega$ 电阻），且电源右侧节点经 $C=2\\,\\mathrm{F}$ 电容接地。求直流稳态下电容与电感各自储存的能量。',
    solution: '直流稳态下电容开路、电感短路：\n1. 并联支路为 $4\\,\\Omega\\parallel 4\\,\\Omega = 2\\,\\Omega$，总电流 $I = \\frac{12}{2+2} = 3\\,\\mathrm{A}$。\n2. 电容电压即并联段电压：$u_C = 3\\times 2 = 6\\,\\mathrm{V}$，储能 $w_C = \\frac{1}{2}\\times 2\\times 6^2 = 36\\,\\mathrm{J}$。\n3. 电感电流：$i_L = \\frac{6}{4} = 1.5\\,\\mathrm{A}$，储能 $w_L = \\frac{1}{2}\\times 0.5\\times 1.5^2 = 0.5625\\,\\mathrm{J}$。',
    rubric: '1) 直流稳态化简得 u_C=6 V, i_L=1.5 A（6分）；2) 算出两储能值（4分）。'
  },

  // ==================== 第 8 章（+4 题，共 6 题） ====================
  {
    id: 'c-8-3', ch: 8, tag: '正弦与余弦相量统一基准', diff: '基础',
    q: '将 $u_1(t) = 10\\sqrt{2}\\cos(\\omega t + 30^\\circ)\\,\\mathrm{V}$ 与 $u_2(t) = 10\\sqrt{2}\\sin(\\omega t + 30^\\circ)\\,\\mathrm{V}$ 统一化为余弦有效值相量，并求 $u(t) = u_1(t) + u_2(t)$。',
    solution: '1. 化为余弦基准：$\\dot U_1 = 10\\angle 30^\\circ\\,\\mathrm{V}$，$u_2 = 10\\sqrt{2}\\cos(\\omega t - 60^\\circ) \\implies \\dot U_2 = 10\\angle(-60^\\circ)\\,\\mathrm{V}$。\n2. 相量正交相加：$\\dot U = \\dot U_1 + \\dot U_2 = 10\\sqrt{2}\\angle(-15^\\circ)\\,\\mathrm{V}$。\n3. 还原时域：$u(t) = 20\\cos(\\omega t - 15^\\circ)\\,\\mathrm{V}$。',
    rubric: '1) 正确将 sin 转为 cos-90°（4分）；2) 相量相加并还原时域（6分）。'
  },
  {
    id: 'c-8-4', ch: 8, tag: '相量图几何求解并联电流', diff: '重点',
    q: '电阻支路与电容支路并联接于正弦电压源，交流电流表测得 $I_R = 6\\,\\mathrm{A}$、$I_C = 8\\,\\mathrm{A}$。画相量图求总电流有效值 $I$ 及总电流超前电压的相位角。',
    solution: '并联以电压 $\\dot U$ 为参考相量：$\\dot I_R$ 与 $\\dot U$ 同相，$\\dot I_C$ 超前 $\\dot U$ $90^\\circ$。\n由直角相量三角形：\n$$I = \\sqrt{6^2 + 8^2} = 10\\,\\mathrm{A},\\qquad \\varphi_i = \\arctan\\frac{8}{6} \\approx 53.13^\\circ\\;(\\text{电流超前电压})$$',
    rubric: '1) 正确确定两支路电流正交关系（4分）；2) 算出 I=10 A 与超前角 53.13°（6分）。'
  },
  {
    id: 'c-8-5', ch: 8, tag: '串联 RLC 交流电压表读数陷阱', diff: '重点',
    q: '串联 RLC 电路中，三只交流电压表分别测得 $U_R = 60\\,\\mathrm{V}, U_L = 120\\,\\mathrm{V}, U_C = 40\\,\\mathrm{V}$。求电源电压表读数 $U$ 并判断电路性质（感性/容性）。',
    solution: '串联以电流为参考：$\\dot U_L$ 超前 $90^\\circ$、$\\dot U_C$ 滞后 $90^\\circ$（反相相消！），故：\n$$U = \\sqrt{U_R^2 + (U_L - U_C)^2} = \\sqrt{60^2 + (120-40)^2} = 100\\,\\mathrm{V}$$\n因 $U_L > U_C$，电压超前电流，电路呈**感性**。',
    rubric: '1) 用相量直角关系算出 U=100 V（7分）；2) 判断感性（3分）。'
  },
  {
    id: 'c-8-6', ch: 8, tag: '元件相量 VCR 快速换算', diff: '基础',
    q: '已知 $\\omega = 1000\\,\\mathrm{rad/s}$，电感 $L=5\\,\\mathrm{mH}$ 流过电流相量 $\\dot I = 2\\angle(-30^\\circ)\\,\\mathrm{A}$，电容 $C=200\\,\\mathrm{\\mu F}$ 端电压相量 $\\dot U_C = 10\\angle 45^\\circ\\,\\mathrm{V}$。分别求 $\\dot U_L$ 与 $\\dot I_C$。',
    solution: '1. $\\mathrm j\\omega L = \\mathrm j5\\,\\Omega$，$\\dot U_L = \\mathrm j5\\times 2\\angle(-30^\\circ) = 10\\angle 60^\\circ\\,\\mathrm{V}$。\n2. $\\mathrm j\\omega C = \\mathrm j0.2\\,\\mathrm{S}$，$\\dot I_C = \\mathrm j0.2\\times 10\\angle 45^\\circ = 2\\angle 135^\\circ\\,\\mathrm{A}$。',
    rubric: '1) 算出 U_L=10∠60° V（5分）；2) 算出 I_C=2∠135° A（5分）。'
  },

  // ==================== 第 9 章（+5 题，共 8 题） ====================
  {
    id: 'c-9-4', ch: 9, tag: '复功率反推负载等效阻抗', diff: '必考',
    q: '某感性负载在有效值 $U = 200\\,\\mathrm{V}$ 正弦电源下吸收有功功率 $P = 3.2\\,\\mathrm{kW}$、无功功率 $Q = 2.4\\,\\mathrm{kvar}$。用 $Z = \\tilde S / I^2$（或 $U^2 / \\tilde S^*$）求负载复阻抗 $Z$。',
    solution: '1. 复功率 $\\tilde S = 3200 + \\mathrm j2400\\,\\mathrm{VA}$，视在功率 $S = \\sqrt{3200^2+2400^2} = 4000\\,\\mathrm{VA}$。\n2. 电流有效值 $I = S/U = 4000/200 = 20\\,\\mathrm{A}$。\n3. 反推阻抗：$Z = \\frac{\\tilde S}{I^2} = \\frac{3200 + \\mathrm j2400}{400} = 8 + \\mathrm j6\\,\\Omega$。',
    rubric: '1) 算出 S=4000 VA, I=20 A（5分）；2) 反推出 Z=8+j6 Ω（5分）。'
  },
  {
    id: 'c-9-5', ch: 9, tag: '并联电容无功功率因数补偿', diff: '必考',
    q: '50 Hz、$220\\,\\mathrm{V}$ 交流电源带一感性负载（$P = 10\\,\\mathrm{kW}, \\cos\\varphi_1 = 0.6$）。为将总功率因数提高到 $\\cos\\varphi_2 = 0.8$（仍保持感性），需并联多大无功补偿电容 $C$？',
    solution: '1. $\\tan\\varphi_1 = \\frac{4}{3}$，$\\tan\\varphi_2 = \\frac{3}{4}$。\n2. 所需电容无功功率：$Q_C = P(\\tan\\varphi_1 - \\tan\\varphi_2) = 10000\\left(\\frac{4}{3}-\\frac{3}{4}\\right) = \\frac{70000}{12} \\approx 5833.3\\,\\mathrm{var}$。\n3. 电容值：$C = \\frac{Q_C}{\\omega U^2} = \\frac{5833.3}{314.16\\times 220^2} \\approx 383.6\\,\\mathrm{\\mu F}$。',
    rubric: '1) 正确使用 P(tanφ1-tanφ2) 算出 Q_C≈5833 var（6分）；2) 求得 C≈384 μF（4分）。'
  },
  {
    id: 'c-9-6', ch: 9, tag: '正弦稳态共轭最大功率传输', diff: '必考',
    q: '正弦戴维宁等效电源 $\\dot U_{\\rm oc} = 40\\angle 0^\\circ\\,\\mathrm{V}$、内阻抗 $Z_s = 6 + \\mathrm j8\\,\\Omega$。分别求：(1) 接任意复负载 $Z_L$ 时的最大功率；(2) 若只允许接纯电阻负载 $R_L$ 时的最大功率。',
    solution: '1. **复负载共轭匹配**：取 $Z_L = Z_s^* = 6 - \\mathrm j8\\,\\Omega$，此时最大功率：\n$$P_{\\max 1} = \\frac{U_{\\rm oc}^2}{4 R_s} = \\frac{40^2}{4\\times 6} = \\frac{200}{3} \\approx 66.67\\,\\mathrm{W}$$\n2. **纯电阻模匹配**：取 $R_L = |Z_s| = \\sqrt{6^2+8^2} = 10\\,\\Omega$，此时最大功率：\n$$P_{\\max 2} = \\frac{40^2\\times 10}{(6+10)^2 + 8^2} = \\frac{16000}{320} = 50\\,\\mathrm{W}$$',
    rubric: '1) 共轭匹配 Z_L=6-j8 Ω 与 66.67 W（5分）；2) 纯阻模匹配 R_L=10 Ω 与 50 W（5分）。'
  },
  {
    id: 'c-9-7', ch: 9, tag: '复功率守恒求并联总电流', diff: '中等',
    q: '$100\\,\\mathrm{V}$ 正弦母线上并联两负载：负载 1 吸收 $P_1=600\\,\\mathrm{W}, Q_1=800\\,\\mathrm{var}$（感性）；负载 2 吸收 $P_2=600\\,\\mathrm{W}, Q_2=-300\\,\\mathrm{var}$（容性）。求母线总视在功率 $S$ 与总电流有效值 $I$。',
    solution: '复功率可矢量直接相加：$\\tilde S = (600+600) + \\mathrm j(800-300) = 1200 + \\mathrm j500\\,\\mathrm{VA}$。\n总视在功率 $S = \\sqrt{1200^2 + 500^2} = 1300\\,\\mathrm{VA}$，总电流 $I = S/U = 13\\,\\mathrm{A}$。',
    rubric: '1) 正确叠加复功率得 1200+j500 VA（6分）；2) 算出 S=1300 VA, I=13 A（4分）。'
  },
  {
    id: 'c-9-8', ch: 9, tag: '串联阻抗与并联导纳互换', diff: '基础',
    q: '将阻抗 $Z = 3 + \\mathrm j4\\,\\Omega$ 化为等效并联导纳 $Y = G + \\mathrm jB$，并指出等效并联电阻 $R_p$ 与等效并联感抗 $X_{Lp}$。',
    solution: '$$Y = \\frac{1}{3+\\mathrm j4} = \\frac{3-\\mathrm j4}{25} = 0.12 - \\mathrm j0.16\\,\\mathrm{S}$$\n故 $R_p = 1/0.12 = 8.33\\,\\Omega$，$X_{Lp} = 1/0.16 = 6.25\\,\\Omega$（注意电纳符号为负！）。',
    rubric: '1) 正确求倒数得 Y=0.12-j0.16 S（6分）；2) 算出并联等效阻抗（4分）。'
  },

  // ==================== 第 10 章（+5 题，共 8 题） ====================
  {
    id: 'c-10-4', ch: 10, tag: '耦合电感顺串与反串测量互感 M', diff: '基础',
    q: '两耦合线圈顺串测得总电感 $L_{\\text{顺}} = 14\\,\\mathrm{mH}$，反串测得 $L_{\\text{反}} = 6\\,\\mathrm{mH}$。已知 $L_1 = 4\\,\\mathrm{mH}$，求 $L_2$、互感 $M$ 及耦合系数 $k$。',
    solution: '1. $M = \\frac{L_{\\text{顺}} - L_{\\text{反}}}{4} = \\frac{14 - 6}{4} = 2\\,\\mathrm{mH}$。\n2. $L_1 + L_2 = \\frac{14+6}{2} = 10\\,\\mathrm{mH} \\implies L_2 = 6\\,\\mathrm{mH}$。\n3. $k = \\frac{M}{\\sqrt{L_1 L_2}} = \\frac{2}{\\sqrt{24}} = \\frac{1}{\\sqrt{6}} \\approx 0.408$。',
    rubric: '1) 算出 M=2 mH, L_2=6 mH（6分）；2) 算出耦合系数 k≈0.408（4分）。'
  },
  {
    id: 'c-10-5', ch: 10, tag: '空心变压器反映阻抗计算', diff: '必考',
    q: '空心变压器原副边参数：$Z_{11} = 10 + \\mathrm j20\\,\\Omega, Z_{22} = 6 + \\mathrm j8\\,\\Omega$，互感抗 $\\omega M = 10\\,\\Omega$，原边电压 $\\dot U_s = 100\\angle 0^\\circ\\,\\mathrm{V}$。用反映阻抗法求原边输入阻抗 $Z_{\\rm in}$ 与原副边电流相量 $\\dot I_1, \\dot I_2$。',
    solution: '1. **副边反映到原边的阻抗**：\n$$Z_{\\rm ref} = \\frac{(\\omega M)^2}{Z_{22}} = \\frac{100}{6+\\mathrm j8} = 6 - \\mathrm j8\\,\\Omega$$\n2. 原边总输入阻抗：$Z_{\\rm in} = Z_{11} + Z_{\\rm ref} = (10+\\mathrm j20) + (6-\\mathrm j8) = 16 + \\mathrm j12 = 20\\angle 36.87^\\circ\\,\\Omega$。\n3. 原边电流 $\\dot I_1 = \\frac{100}{20\\angle 36.87^\\circ} = 5\\angle(-36.87^\\circ)\\,\\mathrm{A}$；\n4. 副边电流 $\\dot I_2 = \\frac{-\\mathrm j\\omega M \\dot I_1}{Z_{22}} = \\frac{-\\mathrm j10\\times 5\\angle(-36.87^\\circ)}{10\\angle 53.13^\\circ} = 5\\angle(-180^\\circ) = -5\\,\\mathrm{A}$。',
    rubric: '1) 算出 Z_ref=6-j8 Ω（4分）；2) 算出 I_1=5∠-36.87° A（3分）；3) 算出 I_2=-5 A（3分）。'
  },
  {
    id: 'c-10-6', ch: 10, tag: '三端耦合电感 T 形去耦等效', diff: '必考',
    q: '两线圈 $L_1=5\\,\\mathrm{H}, L_2=3\\,\\mathrm{H}, M=2\\,\\mathrm{H}$ 具有公共下端，且同名端分别位于上端 1 与上端 2（同侧接公共端）。写出 T 形去耦等效的三个电感值 $L_a, L_b, L_c$。',
    solution: '同名端均远离公共端（异名端相连同侧规则，即**顺向去耦**）：\n$$L_a = L_1 - M = 3\\,\\mathrm{H},\\quad L_b = L_2 - M = 1\\,\\mathrm{H},\\quad L_c = +M = 2\\,\\mathrm{H}$$',
    rubric: '1) 正确判定同名端接法取减 M、加 M（5分）；2) 算出 3 H, 1 H, 2 H（5分）。'
  },
  {
    id: 'c-10-7', ch: 10, tag: '理想变压器阻抗折合与最大功率', diff: '必考',
    q: '正弦电源 $\\dot U_s = 20\\angle 0^\\circ\\,\\mathrm{V}$ 串联内阻 $R_s = 8\\,\\Omega$ 接理想变压器原边（变比 $n:1$），副边接纯电阻负载 $R_L = 2\\,\\Omega$。求使 $R_L$ 获得最大功率的变比 $n$ 及最大功率 $P_{\\max}$。',
    solution: '1. 副边负载折合至原边：$R_L\' = n^2 R_L = 2n^2$。\n2. 匹配条件 $2n^2 = R_s = 8 \\implies n = 2$。\n3. 最大功率 $P_{\\max} = \\frac{20^2}{4\\times 8} = 12.5\\,\\mathrm{W}$。',
    rubric: '1) 正确折合 n²R_L 并解得 n=2（6分）；2) 算出 P_max=12.5 W（4分）。'
  },
  {
    id: 'c-10-8', ch: 10, tag: '双绕组耦合电感总磁场能量', diff: '基础',
    q: '两耦合电感 $L_1=4\\,\\mathrm{H}, L_2=9\\,\\mathrm{H}, M=3\\,\\mathrm{H}$，电流 $i_1=2\\,\\mathrm{A}$ 流入同名端、$i_2=1\\,\\mathrm{A}$ 流出同名端。求该时刻系统储存的总磁场能量 $W_m$。',
    solution: '一进一出同名端，互感能量项取**负号**：\n$$W_m = \\frac{1}{2}L_1 i_1^2 + \\frac{1}{2}L_2 i_2^2 - M i_1 i_2 = 8 + 4.5 - 6 = 6.5\\,\\mathrm{J}$$',
    rubric: '1) 判断一进一出互感项取负号（5分）；2) 算出 W_m=6.5 J（5分）。'
  },

  // ==================== 第 11 章（+5 题，共 7 题） ====================
  {
    id: 'c-11-3', ch: 11, tag: '串联谐振品质因数 Q 与过电压', diff: '必考',
    q: '串联 RLC 电路 $R=2\\,\\Omega, L=10\\,\\mathrm{mH}, C=10\\,\\mathrm{\\mu F}$，接 $U = 10\\,\\mathrm{V}$ 正弦源。求谐振角频率 $\\omega_0$、品质因数 $Q$、半功率带宽 $\\Delta\\omega$ 及谐振时电容电压 $U_C$。',
    solution: '1. $\\omega_0 = \\frac{1}{\\sqrt{10^{-2}\\times 10^{-5}}} = 3162.3\\,\\mathrm{rad/s}$。\n2. $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{2}\\sqrt{1000} \\approx 15.81$。\n3. $\\Delta\\omega = \\frac{R}{L} = 200\\,\\mathrm{rad/s}$。\n4. 电容过电压：$U_C = Q U \\approx 158.1\\,\\mathrm{V}$（电源电压的 15.8 倍！）。',
    rubric: '1) 算出 ω_0, Q, Δω（6分）；2) 算出 U_C=QU≈158.1 V（4分）。'
  },
  {
    id: 'c-11-4', ch: 11, tag: '理想并联 RLC 谐振与电流放大', diff: '重点',
    q: '并联 RLC 电路由 $R=1\\,\\mathrm{k\\Omega}, L=1\\,\\mathrm{mH}, C=1\\,\\mathrm{\\mu F}$ 接 $I_s = 10\\,\\mathrm{mA}$ 谐振电流源。求谐振角频率 $\\omega_0$、端口电压 $U_0$、品质因数 $Q_p$ 及电感支路电流 $I_L$。',
    solution: '1. $\\omega_0 = \\frac{1}{\\sqrt{10^{-9}}} \\approx 31623\\,\\mathrm{rad/s}$。\n2. 谐振时电纳相消，端口电压 $U_0 = R I_s = 10\\,\\mathrm{V}$。\n3. $Q_p = R\\sqrt{\\frac{C}{L}} = 1000\\times\\frac{1}{\\sqrt{1000}} \\approx 31.62$，$I_L = Q_p I_s \\approx 316.2\\,\\mathrm{mA}$。',
    rubric: '1) 算出 ω_0 与 U_0=10 V（5分）；2) 算出 Q_p≈31.62 与 I_L≈316.2 mA（5分）。'
  },
  {
    id: 'c-11-5', ch: 11, tag: '含线圈内阻的实际并联谐振条件', diff: '重点',
    q: '电感线圈（$R=10\\,\\Omega, L=1\\,\\mathrm{mH}$ 串联）与纯电容 $C=1\\,\\mathrm{\\mu F}$ 并联。求该实际并联电路发生谐振（输入导纳虚部为零）时的角频率 $\\omega_0$。',
    solution: '输入导纳 $Y = \\frac{R - \\mathrm j\\omega L}{R^2+(\\omega L)^2} + \\mathrm j\\omega C$，令虚部为零：\n$$\\omega_0 = \\sqrt{\\frac{1}{LC} - \\left(\\frac{R}{L}\\right)^2} = \\sqrt{10^9 - 10^8} = 3\\times 10^4\\,\\mathrm{rad/s}$$',
    rubric: '1) 正确写出实际并联谐振频率公式（6分）；2) 算出 3×10⁴ rad/s（4分）。'
  },
  {
    id: 'c-11-6', ch: 11, tag: '一阶 RC 低通/高通截止频率', diff: '基础',
    q: 'RC 串联电路（$R=1\\,\\mathrm{k\\Omega}, C=0.1\\,\\mathrm{\\mu F}$）分别以电容电压和电阻电压作输出。求二者的 $-3\\,\\mathrm{dB}$ 截止角频率 $\\omega_c$ 及在 $\\omega = \\omega_c$ 处的幅值衰减与相移。',
    solution: '1. 截止角频率相同：$\\omega_c = \\frac{1}{RC} = 10^4\\,\\mathrm{rad/s}$。\n2. 在 $\\omega=\\omega_c$ 处，两者幅值均为 $\\frac{1}{\\sqrt{2}} \\approx 0.707$（$-3\\,\\mathrm{dB}$）；低通输出滞后 $-45^\\circ$，高通输出超前 $+45^\\circ$。',
    rubric: '1) 算出 ω_c=10⁴ rad/s（4分）；2) 准确给出幅值 0.707 与 ±45° 相移（6分）。'
  },
  {
    id: 'c-11-7', ch: 11, tag: '二阶带通滤波器中心频率与上下限', diff: '中等',
    q: '已知串联 RLC 带通滤波器中心频率 $f_0 = 10\\,\\mathrm{kHz}$、品质因数 $Q = 20$。求通频带宽度 $B$ 及近似上下半功率截止频率 $f_H, f_L$。',
    solution: '带宽 $B = \\frac{f_0}{Q} = \\frac{10}{20} = 0.5\\,\\mathrm{kHz} = 500\\,\\mathrm{Hz}$；\n因 $Q \\gg 1$，近似对称：$f_L \\approx 10 - 0.25 = 9.75\\,\\mathrm{kHz}$，$f_H \\approx 10.25\\,\\mathrm{kHz}$。',
    rubric: '1) 算出带宽 B=500 Hz（5分）；2) 求出 f_L≈9.75 kHz, f_H≈10.25 kHz（5分）。'
  },

  // ==================== 第 12 章（+4 题，共 8 题） ====================
  {
    id: 'c-12-5', ch: 12, tag: '对称三相 Δ 负载化 Y 含线阻计算', diff: '必考',
    q: '对称三相 $380\\,\\mathrm{V}$ 线电压电源经每相 $Z_l = 1 + \\mathrm j1\\,\\Omega$ 输电线接对称 Δ 负载 $Z_\\Delta = 21 + \\mathrm j15\\,\\Omega$。求线电流有效值 $I_L$ 与负载吸收总有功功率 $P_L$。',
    solution: '1. **仅把 Δ 负载化 Y（线阻绝不除以 3！）**：$Z_Y = Z_\\Delta / 3 = 7 + \\mathrm j5\\,\\Omega$。\n2. 单相总阻抗：$Z_{\\rm total} = Z_l + Z_Y = 8 + \\mathrm j6 = 10\\angle 36.87^\\circ\\,\\Omega$。\n3. 相电压 $U_p = 380/\\sqrt{3} \\approx 220\\,\\mathrm{V}$，线电流 $I_L = \\frac{220}{10} = 22\\,\\mathrm{A}$。\n4. 负载总有功功率：$P_L = 3 I_L^2 R_Y = 3\\times 22^2\\times 7 = 10164\\,\\mathrm{W}$。',
    rubric: '1) 正确化 Y 且线阻不除以 3（4分）；2) 算出 I_L=22 A（3分）；3) 算出 P_L=10.16 kW（3分）。'
  },
  {
    id: 'c-12-6', ch: 12, tag: '三相三线制两瓦计法（负读数）', diff: '必考',
    q: '对称三相三线制感性负载线电压 $U_L=380\\,\\mathrm{V}$、线电流 $I_L=10\\,\\mathrm{A}$、功率因数角 $\\varphi = 70^\\circ$。求两瓦计法中两块功率表的读数 $W_1, W_2$ 及总功率 $P$。',
    solution: '1. $W_1 = U_L I_L \\cos(\\varphi - 30^\\circ) = 3800\\cos 40^\\circ \\approx 2911\\,\\mathrm{W}$。\n2. $W_2 = U_L I_L \\cos(\\varphi + 30^\\circ) = 3800\\cos 100^\\circ \\approx -660\\,\\mathrm{W}$（**读数为负！**）。\n3. 总功率（代数和）：$P = W_1 + W_2 \\approx 2251\\,\\mathrm{W}$（验算 $\\sqrt{3}\\times 380\\times 10\\cos 70^\\circ \\approx 2251\\,\\mathrm{W}$）。',
    rubric: '1) 正确算出 W1≈2911 W 与负读数 W2≈-660 W（7分）；2) 代数相加得 P≈2251 W（3分）。'
  },
  {
    id: 'c-12-7', ch: 12, tag: '不对称三相三线制中点位移', diff: '重点',
    q: '对称三相四线制 $220\\,\\mathrm{V}$ 相电压照明负载，原三相均为 $22\\,\\Omega$ 灯泡；若中性线突然断开，且 A 相发生短路（$Z_A=0$），求此时 B、C 两相灯泡实际承受的电压有效值！',
    solution: 'A 相短路使负载中性点 $N\'$ 电位直接钳位至 A 相电位（$\\dot U_{N\'N} = \\dot U_A$）！\n因此 B、C 两相承受的不再是 $220\\,\\mathrm{V}$ 相电压，而是 **$380\\,\\mathrm{V}$ 线电压**（瞬间过压烧毁，这就是严禁在中性线上装熔断器的工程铁律！）。',
    rubric: '1) 判定中点位移至 A 相电位（5分）；2) 得出 B、C 承受 380 V 线电压（5分）。'
  },
  {
    id: 'c-12-8', ch: 12, tag: '线电流与相电流 30° 相位关系', diff: '基础',
    q: '正序对称三相 Δ 负载已知相电流 $\\dot I_{AB} = 10\\angle 20^\\circ\\,\\mathrm{A}$。写出 A 线电流 $\\dot I_A$ 及另外两相电流 $\\dot I_{BC}, \\dot I_{CA}$。',
    solution: '正序对称 Δ 负载中，线电流有效值为相电流 $\\sqrt{3}$ 倍且**滞后对应相电流 $30^\\circ$**：\n$$\\dot I_A = 10\\sqrt{3}\\angle(-10^\\circ)\\,\\mathrm{A},\\quad \\dot I_{BC} = 10\\angle(-100^\\circ)\\,\\mathrm{A},\\quad \\dot I_{CA} = 10\\angle 140^\\circ\\,\\mathrm{A}$$',
    rubric: '1) 正确给出 I_A 滞后 30° 且幅值 ×√3（6分）；2) 写出另两相电流（4分）。'
  },

  // ==================== 第 16 章（+4 题，共 6 题） ====================
  {
    id: 'c-16-3', ch: 16, tag: 'Π 形网络短路导纳参数 Y', diff: '基础',
    q: 'Π 形电阻网络中，端口 1 对地接 $2\\,\\Omega$，跨接桥臂为 $4\\,\\Omega$，端口 2 对地接 $4\\,\\Omega$。直接写出其短路导纳矩阵 $Y$。',
    solution: 'Π 形网络导纳参数直接读数：$y_{11} = G_a+G_b = 0.5+0.25 = 0.75\\,\\mathrm{S}$，$y_{22} = 0.25+0.25 = 0.5\\,\\mathrm{S}$，$y_{12}=y_{21}=-G_b=-0.25\\,\\mathrm{S}$：\n$$Y = \\begin{bmatrix}0.75 & -0.25 \\\\ -0.25 & 0.5\\end{bmatrix}\\,\\mathrm{S}$$',
    rubric: '1) 正确求出对角元 0.75, 0.5（5分）；2) 非对角元 -0.25（5分）。'
  },
  {
    id: 'c-16-4', ch: 16, tag: '二端口传输参数 T 与级联', diff: '重点',
    q: '单串联电阻 $R=4\\,\\Omega$ 二端口的传输矩阵为 $T_1 = \\begin{bmatrix}1 & 4 \\\\ 0 & 1\\end{bmatrix}$，单并联电导 $G=0.5\\,\\mathrm{S}$ 二端口为 $T_2 = \\begin{bmatrix}1 & 0 \\\\ 0.5 & 1\\end{bmatrix}$。求二者按 $T_1$ 在左、$T_2$ 在右级联后的总传输矩阵 $T$（并检验互易条件 $AD-BC=1$）。',
    solution: '$$T = T_1 T_2 = \\begin{bmatrix}1 & 4 \\\\ 0 & 1\\end{bmatrix}\\begin{bmatrix}1 & 0 \\\\ 0.5 & 1\\end{bmatrix} = \\begin{bmatrix}3 & 4 \\\\ 0.5 & 1\\end{bmatrix}$$\n检验互易性：$\\det(T) = 3\\times 1 - 4\\times 0.5 = 1$，满足互易！',
    rubric: '1) 按正确顺序相乘得 T=[[3,4],[0.5,1]]（7分）；2) 验证 det(T)=1（3分）。'
  },
  {
    id: 'c-16-5', ch: 16, tag: '带载二端口输入阻抗公式', diff: '重点',
    q: '已知二端口 $Z = \\begin{bmatrix}10 & 4 \\\\ 4 & 8\\end{bmatrix}\\,\\Omega$，端口 2 接纯电阻负载 $Z_L = 8\\,\\Omega$。求端口 1 看入的输入阻抗 $Z_{\\rm in}$。',
    solution: '由带载公式 $Z_{\\rm in} = z_{11} - \\frac{z_{12}z_{21}}{z_{22}+Z_L}$：\n$$Z_{\\rm in} = 10 - \\frac{4\\times 4}{8+8} = 10 - 1 = 9\\,\\Omega$$',
    rubric: '1) 正确引用带载输入阻抗公式（5分）；2) 算出 Z_in=9 Ω（5分）。'
  },
  {
    id: 'c-16-6', ch: 16, tag: '回转器模拟电感', diff: '基础',
    q: '理想回转器回转电阻 $r = 1\\,\\mathrm{k\\Omega}$，端口 2 接 $C = 1\\,\\mathrm{\\mu F}$ 电容。求端口 1 看入的等效电感量 $L_{\\rm eq}$。',
    solution: '理想回转器输入阻抗 $Z_{\\rm in} = \\frac{r^2}{Z_L} = r^2\\cdot\\mathrm j\\omega C = \\mathrm j\\omega (r^2 C)$。\n故等效电感 $L_{\\rm eq} = r^2 C = 10^6 \\times 10^{-6} = 1\\,\\mathrm{H}$！',
    rubric: '1) 写出 Z_in=r²/Z_L（5分）；2) 算出 L_eq=1 H（5分）。'
  },

  // ==================== 第 17 章（+3 题，共 6 题） ====================
  {
    id: 'c-17-4', ch: 17, tag: '非线性电阻小信号微变分析', diff: '重点',
    q: '某非线性电阻伏安特性 $i = 0.02u^2\\;(\\mathrm{A})$，直流偏置下工作于 $U_Q = 5\\,\\mathrm{V}$。若在该工作点叠加微小交流电压 $\\Delta u(t) = 0.1\\cos\\omega t\\,\\mathrm{V}$，求总电流 $i(t)$。',
    solution: '1. 直流静态电流：$I_Q = 0.02\\times 25 = 0.5\\,\\mathrm{A}$。\n2. 动态电导：$g_d = \\left.\\frac{\\mathrm di}{\\mathrm du}\\right|_{u=5} = 0.04\\times 5 = 0.2\\,\\mathrm{S}$。\n3. 小信号增量电流 $\\Delta i = g_d\\Delta u = 0.02\\cos\\omega t\\,\\mathrm{A}$，故总电流 $i(t) = 0.5 + 0.02\\cos\\omega t\\,\\mathrm{A}$。',
    rubric: '1) 算出静态工作点 I_Q=0.5 A 与动态电导 0.2 S（6分）；2) 叠加写出总电流（4分）。'
  },
  {
    id: 'c-17-5', ch: 17, tag: '理想二极管分段线性假设检验', diff: '重点',
    q: '$10\\,\\mathrm{V}$ 电源串联 $2\\,\\Omega$ 电阻后接节点 A，节点 A 经 $3\\,\\Omega$ 电阻接地，同时经一只理想二极管（阳极接 A）接向 $8\\,\\mathrm{V}$ 恒压源。用假设-验证法判断二极管导通还是截止并求 $v_A$。',
    solution: '1. **假设二极管截止（开路）**：由分压得 $v_A = 10\\times\\frac{3}{2+3} = 6\\,\\mathrm{V}$。\n2. **回代验证**：二极管阳极 $6\\,\\mathrm{V} <$ 阴极 $8\\,\\mathrm{V}$（反偏电压 $-2\\,\\mathrm{V} < 0$），与截止假设**完全自洽**！\n故二极管确实截止，$v_A = 6\\,\\mathrm{V}$。',
    rubric: '1) 做出假设并求得 v_A=6 V（5分）；2) 显式回代验证反偏自洽（5分）。'
  },
  {
    id: 'c-17-6', ch: 17, tag: '静态电阻 vs 动态电阻对比', diff: '基础',
    q: '非线性元件 $u = 2i^3\\;(\\mathrm{V})$ 工作于 $I_Q = 2\\,\\mathrm{A}$ 处。分别求该工作点的静态直流电阻 $R_Q$ 与小信号动态电阻 $r_d$。',
    solution: '1. $U_Q = 2\\times 8 = 16\\,\\mathrm{V}$，静态电阻 $R_Q = \\frac{U_Q}{I_Q} = 8\\,\\Omega$。\n2. 动态电阻 $r_d = \\left.\\frac{\\mathrm du}{\\mathrm di}\\right|_{i=2} = 6i^2|_{i=2} = 24\\,\\Omega$（恰好为 $R_Q$ 的 3 倍！）。',
    rubric: '1) 算出 R_Q=8 Ω（4分）；2) 求导算出 r_d=24 Ω（6分）。'
  },

  // ==================== 第 18 章（+4 题，共 6 题） ====================
  {
    id: 'c-18-3', ch: 18, tag: '无损传输线波阻抗、波速与时延', diff: '基础',
    q: '某无损耗传输线长 $\\ell = 60\\,\\mathrm{m}$，原参数 $L_0 = 0.25\\,\\mathrm{\\mu H/m}, C_0 = 100\\,\\mathrm{pF/m}$。求波阻抗 $Z_c$、波速 $v$ 与单程传播时延 $t_d$。',
    solution: '1. $Z_c = \\sqrt{\\frac{0.25\\times 10^{-6}}{100\\times 10^{-12}}} = \\sqrt{2500} = 50\\,\\Omega$。\n2. $v = \\frac{1}{\\sqrt{L_0 C_0}} = \\frac{1}{\\sqrt{2.5\\times 10^{-17}}} = 2\\times 10^8\\,\\mathrm{m/s}$。\n3. $t_d = \\frac{60}{2\\times 10^8} = 0.3\\,\\mathrm{\\mu s}$。',
    rubric: '1) 算出 Z_c=50 Ω（4分）；2) 算出 v=2×10⁸ m/s, t_d=0.3 μs（6分）。'
  },
  {
    id: 'c-18-4', ch: 18, tag: '传输线终端短路与开路反射', diff: '基础',
    q: '波阻抗 $Z_c = 75\\,\\Omega$ 的无损线输入幅值 $10\\,\\mathrm{V}$ 阶跃前行电压波。分别求终端开路与终端短路时，负载端首次反射后的总电压与总电流。',
    solution: '入射波 $u^+=10\\,\\mathrm{V}, i^+=10/75\\,\\mathrm{A}$：\n1. **终端开路**：$\\Gamma_L=+1$，反射电压 $+10\\,\\mathrm{V}$，终端总电压 $20\\,\\mathrm{V}$、总电流 $0\\,\\mathrm{A}$。\n2. **终端短路**：$\\Gamma_L=-1$，反射电压 $-10\\,\\mathrm{V}$，终端总电压 $0\\,\\mathrm{V}$、总电流 $2i^+=\\frac{4}{15}\\,\\mathrm{A}$。',
    rubric: '1) 开路电压加倍电流为零（5分）；2) 短路电压为零电流加倍（5分）。'
  },
  {
    id: 'c-18-5', ch: 18, tag: '无损传输线四分之一波长变换器', diff: '重点',
    q: '一长 $\\ell = \\lambda/4$、波阻抗 $Z_c = 100\\,\\Omega$ 的无损耗传输线，终端接纯电阻负载 $Z_L = 50\\,\\Omega$。求始端看入的输入阻抗 $Z_{\\rm in}$。',
    solution: '无损 $\\lambda/4$ 线的阻抗反演公式：\n$$Z_{\\rm in} = \\frac{Z_c^2}{Z_L} = \\frac{100^2}{50} = 200\\,\\Omega$$',
    rubric: '1) 正确引用四分之一波长变换公式 Z_c²/Z_L（5分）；2) 算出 200 Ω（5分）。'
  },
  {
    id: 'c-18-6', ch: 18, tag: '阶跃波多次折反射（彼得森网格）', diff: '重点',
    q: '阶跃电源 $U_s=12\\,\\mathrm{V}$ 串内阻 $R_s=50\\,\\Omega$ 接波阻抗 $Z_c=50\\,\\Omega$ 无损线（单程时延 $t_d=1\\,\\mathrm{\\mu s}$），终端接负载 $R_L=150\\,\\Omega$。求始端首次入射波 $u_1^+$、$t=1.5\\,\\mathrm{\\mu s}$ 时的终端电压及稳态终值。',
    solution: '1. 始端分压：$u_1^+ = 12\\times\\frac{50}{50+50} = 6\\,\\mathrm{V}$。\n2. 终端反射系数 $\\Gamma_L = \\frac{150-50}{150+50} = +0.5$，始端反射系数 $\\Gamma_s = \\frac{50-50}{50+50} = 0$（源端匹配无二次反射！）。\n3. $t=1\\,\\mathrm{\\mu s}$ 到达终端后产生反射波 $u_1^- = 0.5\\times 6 = 3\\,\\mathrm{V}$，故 $t=1.5\\,\\mathrm{\\mu s}$ 时终端电压 $u_L = 6 + 3 = 9\\,\\mathrm{V}$，且因源端匹配无后续反射，终值即为 $9\\,\\mathrm{V}$！（直流验算 $12\\times\\frac{150}{50+150}=9\\,\\mathrm{V}$ 完美一致！）。',
    rubric: '1) 算出 u_1^+=6 V 与 Γ_L=0.5, Γ_s=0（5分）；2) 算出 9 V 并用直流分压验算（5分）。'
  }
]
