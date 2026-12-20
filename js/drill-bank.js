window.StudyDrillBank = (() => {
  // 60 exam-grade structured problems with full step-by-step LaTeX solutions & grading rubrics
  // (36 Circuit Analysis covering Ch 1-18 + 24 Complex Analysis covering Ch 1-8)
  const CIRCUIT = [
    // Ch 1
    {
      id: 'c-1-1', ch: 1, tag: '功率守恒与参考方向', diff: '基础',
      q: '某直流电路仅由两个二端元件 A、B 并联组成。已知两端电压 $u=15\\,\\mathrm{V}$（上正下负），流过元件 A 的电流 $i_A=3\\,\\mathrm{A}$（由上向下），流过元件 B 的电流 $i_B=-3\\,\\mathrm{A}$（由上向下）。分别求 A、B 吸收的功率，并验证功率守恒。',
      solution: '1. 对元件 A：电压与电流为**关联参考方向**，故吸收功率：\n$$p_A = u i_A = 15 \\times 3 = 45\\,\\mathrm{W}\\;(\\text{实际吸收 }45\\,\\mathrm{W})$$\n2. 对元件 B：电压与电流也为**关联参考方向**，故吸收功率：\n$$p_B = u i_B = 15 \\times (-3) = -45\\,\\mathrm{W}\\;(\\text{实际发出 }45\\,\\mathrm{W})$$\n3. 整网功率校验：$p_A + p_B = 45 + (-45) = 0$，满足功率守恒。',
      rubric: '1) 正确判断关联参考方向（2分）；2) 算出 p_A=45 W（3分）；3) 算出 p_B=-45 W 并说明发出 45 W（3分）；4) 校验总功率为 0（2分）。'
    },
    {
      id: 'c-1-2', ch: 1, tag: '含受控源 KCL/KVL', diff: '中等',
      q: '一单回路依次串联 $U_s=12\\,\\mathrm{V}$ 独立电压源、$R_1=2\\,\\Omega$ 电阻、$R_2=4\\,\\Omega$ 电阻以及压控电压源 $u_d = 2u_1$（极性与 $U_s$ 串联方向相反，其中 $u_1$ 为 $R_1$ 上的顺电流压降）。求回路电流 $i$ 及受控源吸收的功率。',
      solution: '1. 设顺时针回路电流为 $i$，由欧姆定律得控制量：$u_1 = R_1 i = 2i$。\n2. 沿顺时针列 KVL：\n$$-12 + 2i + 4i + 2u_1 = 0$$\n3. 代入 $u_1 = 2i$：\n$$6i + 4i = 12 \\implies 10i = 12 \\implies i = 1.2\\,\\mathrm{A}$$\n4. 受控源电压 $u_d = 2u_1 = 4i = 4.8\\,\\mathrm{V}$，且电流从其正端流入（关联），故受控源吸收功率：\n$$p_d = u_d i = 4.8 \\times 1.2 = 5.76\\,\\mathrm{W}$$',
      rubric: '1) 正确写出控制方程 u_1=2i（2分）；2) 正确列写 KVL 方程（3分）；3) 解得 i=1.2 A（3分）；4) 算得 p_d=5.76 W（2分）。'
    },
    // Ch 2
    {
      id: 'c-2-1', ch: 2, tag: '实际电源等效变换', diff: '基础',
      q: '某电路左侧为 $24\\,\\mathrm{V}$ 电压源串联 $6\\,\\Omega$ 电阻，与中间 $3\\,\\Omega$ 电阻并联后，再与右侧 $2\\,\\mathrm{A}$ 向上电流源并联，端口接 $R_L=2\\,\\Omega$ 负载。用电源等效变换求流过 $R_L$ 的电流 $I_L$。',
      solution: '1. 将 $24\\,\\mathrm{V}$ 串 $6\\,\\Omega$ 转为向上电流源：$I_{s1}=\\frac{24}{6}=4\\,\\mathrm{A}$，并联 $6\\,\\Omega$。\n2. 合并左侧与右侧两向上电流源：$I_s = 4 + 2 = 6\\,\\mathrm{A}$。\n3. 合并 $6\\,\\Omega$ 与 $3\\,\\Omega$ 并联电阻：$R_{\\rm eq} = 6\\parallel 3 = \\frac{6\\times 3}{6+3} = 2\\,\\Omega$。\n4. 对 $R_{\\rm eq}=2\\,\\Omega$ 与 $R_L=2\\,\\Omega$ 并联分流：\n$$I_L = I_s \\frac{R_{\\rm eq}}{R_{\\rm eq}+R_L} = 6 \\times \\frac{2}{2+2} = 3\\,\\mathrm{A}$$',
      rubric: '1) 电压源转电流源 4 A 及方向正确（3分）；2) 合并源 6 A 与等效电阻 2 Ω（4分）；3) 并联分流得 I_L=3 A（3分）。'
    },
    {
      id: 'c-2-2', ch: 2, tag: '含受控源输入电阻', diff: '重点',
      q: '某线性无独立源一端口内含 $R_1=4\\,\\Omega$ 与一压控电流源 $i_d = 0.5u$ 并联（其中 $u$ 为端口上正下负电压，$i_d$ 方向由上向下，与端口流入电流 $i$ 同向），再整体串联 $R_2=2\\,\\Omega$。求该一端口的输入电阻 $R_{\\rm in}$。',
      solution: '1. 在端口外加测试电压 $u_t$，设端口流入电流为 $i_t$；记并联部分端电压为 $u$。\n2. 对并联支路列 KCL：\n$$i_t = \\frac{u}{R_1} + i_d = \\frac{u}{4} + 0.5u = 0.75u \\implies u = \\frac{4}{3}i_t$$\n3. 端口总电压：\n$$u_t = R_2 i_t + u = 2i_t + \\frac{4}{3}i_t = \\frac{10}{3}i_t$$\n4. 故输入电阻：\n$$R_{\\rm in} = \\frac{u_t}{i_t} = \\frac{10}{3}\\,\\Omega \\approx 3.33\\,\\Omega$$',
      rubric: '1) 正确建立外施测试源法（2分）；2) 对并联部分正确列 KCL 得 u=(4/3)i_t（4分）；3) 算出 R_in=10/3 Ω（4分）。'
    },
    // Ch 3
    {
      id: 'c-3-1', ch: 3, tag: '节点电压法与超节点', diff: '重点',
      q: '三个节点 ①、②、参考地 0。节点 ① 对地接 $2\\,\\Omega$ 电阻，节点 ② 对地接 $4\\,\\Omega$ 电阻，① 与 ② 之间接一理想电压源 $U_s=6\\,\\mathrm{V}$（① 正 ② 负）；另有 $3\\,\\mathrm{A}$ 电流源由地流向节点 ①。用节点电压法求 $u_1, u_2$。',
      solution: '1. 将节点 ①、② 及所夹理想电压源圈作**超节点**，列合并 KCL（流出为正）：\n$$\\frac{u_1}{2} + \\frac{u_2}{4} = 3$$\n2. 补充超节点电压约束方程：\n$$u_1 - u_2 = 6 \\implies u_1 = u_2 + 6$$\n3. 代入 KCL：\n$$\\frac{u_2+6}{2} + \\frac{u_2}{4} = 3 \\implies 2(u_2+6) + u_2 = 12 \\implies 3u_2 = 0 \\implies u_2 = 0\\,\\mathrm{V},\\quad u_1 = 6\\,\\mathrm{V}$$',
      rubric: '1) 正确识别超节点并列合并 KCL（4分）；2) 正确写出约束方程 u_1-u_2=6（3分）；3) 准确解得 u_1=6 V, u_2=0 V（3分）。'
    },
    {
      id: 'c-3-2', ch: 3, tag: '网孔电流法', diff: '中等',
      q: '平面双网孔电路：左网孔含 $U_{s1}=10\\,\\mathrm{V}$ 电源（顺时针升压）与 $R_1=2\\,\\Omega$，右网孔含 $U_{s2}=4\\,\\mathrm{V}$ 电源（顺时针降压）与 $R_2=3\\,\\Omega$，两网孔公共边为 $R_3=2\\,\\Omega$ 电阻。用网孔电流法求两网孔电流 $I_{m1}, I_{m2}$ 及公共边向下电流 $I_3$。',
      solution: '1. 设两网孔顺时针电流为 $I_{m1}, I_{m2}$，列标准网孔方程：\n$$\\begin{cases}(2+2)I_{m1} - 2I_{m2} = 10 \\\\ -2I_{m1} + (2+3)I_{m2} = -4\\end{cases} \\implies \\begin{cases}4I_{m1} - 2I_{m2} = 10 \\\\ -2I_{m1} + 5I_{m2} = -4\\end{cases}$$\n2. 第一式加第二式两倍：$8I_{m2} = 2 \\implies I_{m2} = 0.25\\,\\mathrm{A}$。\n3. 回代得：$4I_{m1} = 10.5 \\implies I_{m1} = 2.625\\,\\mathrm{A}$。\n4. 公共边向下电流 $I_3 = I_{m1} - I_{m2} = 2.375\\,\\mathrm{A}$。',
      rubric: '1) 正确列写两个网孔方程含电源正负号（4分）；2) 解得 I_m1=2.625 A, I_m2=0.25 A（4分）；3) 求得公共边电流 I_3=2.375 A（2分）。'
    },
    // Ch 4
    {
      id: 'c-4-1', ch: 4, tag: '戴维宁等效与最大功率', diff: '必考',
      q: '直流电源 $U_s=18\\,\\mathrm{V}$ 串联 $R_1=6\\,\\Omega$ 后接分压电阻 $R_2=3\\,\\Omega$ 对地，在 $R_2$ 两端引出端口 $a,b$ 并外接可变电阻 $R_L$。求：(1) 端口 $a,b$ 左侧的戴维宁等效电路；(2) $R_L$ 取何值时获得最大功率？最大功率为多少？',
      solution: '1. **求开路电压 $U_{\\rm oc}$**：断开 $R_L$，由串联分压得：\n$$U_{\\rm oc} = 18 \\times \\frac{3}{6+3} = 6\\,\\mathrm{V}$$\n2. **求等效电阻 $R_{\\rm eq}$**：独立电压源短路，从 $a,b$ 看入为 $R_1\\parallel R_2$：\n$$R_{\\rm eq} = 6\\parallel 3 = 2\\,\\Omega$$\n3. **最大功率匹配**：当 $R_L = R_{\\rm eq} = 2\\,\\Omega$ 时，负载获最大功率：\n$$P_{\\max} = \\frac{U_{\\rm oc}^2}{4R_{\\rm eq}} = \\frac{6^2}{4\\times 2} = 4.5\\,\\mathrm{W}$$',
      rubric: '1) U_oc=6 V（3分）；2) R_eq=2 Ω（3分）；3) R_L=2 Ω 与 P_max=4.5 W（4分）。'
    },
    {
      id: 'c-4-2', ch: 4, tag: '叠加定理（含受控源）', diff: '重点',
      q: '某线性电路含两个独立源 $U_s=10\\,\\mathrm{V}$ 和 $I_s=2\\,\\mathrm{A}$ 以及一个受控源。已知仅 $U_s$ 单独作用时某电阻电流 $I\'=1.5\\,\\mathrm{A}$，仅 $I_s$ 单独作用时该电阻电流 $I\'\'=-0.5\\,\\mathrm{A}$。若 $R=8\\,\\Omega$，求两源共同作用时该电阻的电流 $I$ 与消耗功率 $P$。',
      solution: '1. 由叠加定理（受控源每次均保留），共同作用时的电流为两分电流代数和：\n$$I = I\' + I\'\' = 1.5 + (-0.5) = 1.0\\,\\mathrm{A}$$\n2. 功率与电流呈非线性平方关系，**不可分别算功率相加**，必须用总电流计算：\n$$P = I^2 R = 1.0^2 \\times 8 = 8\\,\\mathrm{W}$$',
      rubric: '1) 正确叠加电流得 I=1 A（4分）；2) 指出功率不可叠加并用总电流算得 P=8 W（6分）。'
    },
    // Ch 5
    {
      id: 'c-5-1', ch: 5, tag: '理想运放减法器', diff: '重点',
      q: '理想运放构成差分放大电路：$u_1$ 经 $R_1=10\\,\\mathrm{k\\Omega}$ 接反相端，反馈电阻 $R_f=20\\,\\mathrm{k\\Omega}$；$u_2$ 经 $R_2=10\\,\\mathrm{k\\Omega}$ 接同相端，同相端另接 $R_3=20\\,\\mathrm{k\\Omega}$ 对地。求输出 $u_o$ 与 $u_1, u_2$ 的关系式。',
      solution: '1. 由虚断 $i_+=0$，同相端由 $R_2, R_3$ 分压：\n$$u_+ = \\frac{R_3}{R_2+R_3}u_2 = \\frac{20}{30}u_2 = \\frac{2}{3}u_2$$\n2. 由虚短 $u_- = u_+ = \\frac{2}{3}u_2$，对反相端列 KCL：\n$$\\frac{u_1 - u_-}{R_1} + \\frac{u_o - u_-}{R_f} = 0 \\implies 2(u_1 - u_-) + (u_o - u_-) = 0$$\n3. 整理得：\n$$u_o = 3u_- - 2u_1 = 3\\left(\\frac{2}{3}u_2\\right) - 2u_1 = 2(u_2 - u_1)$$',
      rubric: '1) 正确求得 u_+=(2/3)u_2（3分）；2) 对反相端正确列 KCL（4分）；3) 整理得 u_o=2(u_2-u_1)（3分）。'
    },
    {
      id: 'c-5-2', ch: 5, tag: '同相比例与电压跟随器', diff: '基础',
      q: '一电压源 $u_s=2\\,\\mathrm{V}$（内阻 $R_s=50\\,\\mathrm{k\\Omega}$）先接入电压跟随器，再接至同相比例放大器（$R_1=10\\,\\mathrm{k\\Omega},\\;R_f=40\\,\\mathrm{k\\Omega}$），求最终输出电压 $u_o$，并说明电压跟随器的作用。',
      solution: '1. 电压跟随器输入电流 $i_+=0$，故 $R_s$ 上无压降，跟随器输出 $u_{o1} = u_s = 2\\,\\mathrm{V}$。\n2. 第二级同相比例放大器闭环增益 $A_+ = 1 + \\frac{R_f}{R_1} = 1 + \\frac{40}{10} = 5$。\n3. 最终输出：$u_o = 5 \\times 2 = 10\\,\\mathrm{V}$。\n4. 电压跟随器起**阻抗变换与前后级隔离缓冲**作用，避免高内阻信号源因负载效应产生电压衰减。',
      rubric: '1) u_o1=2 V（3分）；2) 同相增益 1+R_f/R_1=5 及 u_o=10 V（5分）；3) 正确说明隔离缓冲作用（2分）。'
    },
    // Ch 6
    {
      id: 'c-6-1', ch: 6, tag: '电容伏安微分与储能', diff: '基础',
      q: '已知 $C=2\\,\\mathrm{\\mu F}$ 电容两端电压 $u_C(t) = 10\\sin(1000t)\\,\\mathrm{V}$，求电容电流 $i_C(t)$ 及 $t=\\frac{\\pi}{2000}\\,\\mathrm{s}$ 时电容储存的电场能量。',
      solution: '1. 由关联 VCR：\n$$i_C(t) = C\\frac{\\mathrm du_C}{\\mathrm dt} = 2\\times 10^{-6} \\times 10 \\times 1000\\cos(1000t) = 0.02\\cos(1000t)\\,\\mathrm{A} = 20\\cos(1000t)\\,\\mathrm{mA}$$\n2. 当 $t=\\frac{\\pi}{2000}\\,\\mathrm{s}$ 时，$u_C = 10\\sin(\\frac{\\pi}{2}) = 10\\,\\mathrm{V}$，故电场储能：\n$$w_C = \\frac{1}{2}Cu_C^2 = \\frac{1}{2}\\times 2\\times 10^{-6}\\times 10^2 = 10^{-4}\\,\\mathrm{J} = 0.1\\,\\mathrm{mJ}$$',
      rubric: '1) 正确求导并换算单位得 i_C=20cos(1000t) mA（5分）；2) 算得储能 w_C=0.1 mJ（5分）。'
    },
    {
      id: 'c-6-2', ch: 6, tag: '电感串联与直流稳态', diff: '基础',
      q: '$U_s=20\\,\\mathrm{V}$ 直流电源串联 $R=5\\,\\Omega$、$L_1=2\\,\\mathrm{H}$ 与 $L_2=3\\,\\mathrm{H}$（无互感），达直流稳态后，求电感电流 $i_L$、总储能 $W_L$ 及两电感两端电压。',
      solution: '1. 直流稳态下理想电感相当于**短路**，故两电感两端电压均为 $0\\,\\mathrm{V}$。\n2. 回路稳态电流：$i_L = \\frac{U_s}{R} = \\frac{20}{5} = 4\\,\\mathrm{A}$。\n3. 串联等效电感 $L_{\\rm eq} = L_1 + L_2 = 5\\,\\mathrm{H}$，总磁场储能：\n$$W_L = \\frac{1}{2}L_{\\rm eq}i_L^2 = \\frac{1}{2}\\times 5\\times 4^2 = 40\\,\\mathrm{J}$$',
      rubric: '1) 指出稳态电感短路、电压为 0（3分）；2) i_L=4 A（3分）；3) L_eq=5 H 且 W_L=40 J（4分）。'
    },
    // Ch 7
    {
      id: 'c-7-1', ch: 7, tag: '一阶电路三要素法', diff: '必考',
      q: '电路中 $U_s=24\\,\\mathrm{V}$ 直流源经开关 S（$t<0$ 闭合）接 $R_1=4\\,\\Omega$，再与 $R_2=12\\,\\Omega$ 和 $C=0.25\\,\\mathrm{F}$ 并联。$t=0$ 时刻开关 S 断开，求 $t\\ge 0$ 的电容电压 $u_C(t)$ 及通过 $R_2$ 的电流 $i_2(t)$。',
      solution: '1. **$t=0^-$ 稳态**：电容开路，$R_1$ 与 $R_2$ 分压得 $u_C(0^-) = 24\\times\\frac{12}{4+12} = 18\\,\\mathrm{V}$。\n2. **换路定则**：$u_C(0^+) = u_C(0^-) = 18\\,\\mathrm{V}$。\n3. **$t\\to\\infty$ 终值与时间常数**：S 断开后 $C$ 仅与 $R_2$ 构成零输入放电回路，故 $u_C(\\infty)=0$，$\\tau = R_2 C = 12\\times 0.25 = 3\\,\\mathrm{s}$。\n4. **三要素法**：\n$$u_C(t) = 18e^{-t/3}\\,\\mathrm{V}\\;(t\\ge 0),\\qquad i_2(t) = \\frac{u_C(t)}{R_2} = 1.5e^{-t/3}\\,\\mathrm{A}\\;(t\\ge 0)$$',
      rubric: '1) u_C(0+)=18 V（3分）；2) u_C(∞)=0 与 τ=3 s（3分）；3) u_C(t) 与 i_2(t) 表达式及定义域正确（4分）。'
    },
    {
      id: 'c-7-2', ch: 7, tag: '二阶 RLC 阻尼判别与响应', diff: '重点',
      q: '串联 RLC 零输入电路中，$L=1\\,\\mathrm{H},\\;C=0.25\\,\\mathrm{F}$，初始值 $u_C(0^+)=10\\,\\mathrm{V},\\;i_L(0^+)=0$。当 $R=4\\,\\Omega$ 时，判断阻尼类型并求 $u_C(t)\\;(t\\ge 0)$。',
      solution: '1. 计算衰减系数与谐振频率：\n$$\\alpha = \\frac{R}{2L} = \\frac{4}{2\\times 1} = 2\\,\\mathrm{s^{-1}},\\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.25}} = 2\\,\\mathrm{rad/s}$$\n因为 $\\alpha = \\omega_0$，故电路处于**临界阻尼**状态（特征重根 $p_{1,2}=-2$）。\n2. 设通解 $u_C(t) = (A + Bt)e^{-2t}$，代入初值：\n• $u_C(0^+)=A=10$；\n• $u_C\'(0^+)=\\frac{i_L(0^+)}{-C}=0 \\implies B - 2A = 0 \\implies B = 20$。\n3. 故 $u_C(t) = (10 + 20t)e^{-2t}\\,\\mathrm{V}\\;(t\\ge 0)$。',
      rubric: '1) 算出 α=2, ω_0=2 并判定临界阻尼（3分）；2) 设重根通解 (A+Bt)e^{-2t}（2分）；3) 用两个初始条件解出 A=10, B=20（5分）。'
    },
    // Ch 8
    {
      id: 'c-8-1', ch: 8, tag: '相量法求正弦电流', diff: '基础',
      q: '已知电压 $u(t) = 100\\sqrt{2}\\sin(1000t + 30^\\circ)\\,\\mathrm{V}$ 加在 $R=30\\,\\Omega$ 与 $L=40\\,\\mathrm{mH}$ 串联支路两端，用相量法求稳态电流 $i(t)$。',
      solution: '1. 统一以正弦（或余弦）为基准，电压有效值相量 $\\dot U = 100\\angle 30^\\circ\\,\\mathrm{V}$。\n2. 复阻抗 $Z = R + \\mathrm j\\omega L = 30 + \\mathrm j(1000\\times 0.04) = 30 + \\mathrm j40 = 50\\angle 53.13^\\circ\\,\\Omega$。\n3. 电流相量：\n$$\\dot I = \\frac{\\dot U}{Z} = \\frac{100\\angle 30^\\circ}{50\\angle 53.13^\\circ} = 2\\angle -23.13^\\circ\\,\\mathrm{A}$$\n4. 还原为同基准时域正弦量：$i(t) = 2\\sqrt{2}\\sin(1000t - 23.13^\\circ)\\,\\mathrm{A}$。',
      rubric: '1) 正确写出有效值相量与感抗 40 Ω（3分）；2) 复阻抗 50∠53.13°（3分）；3) 电流相量与时域表达式含 √2 正确（4分）。'
    },
    {
      id: 'c-8-2', ch: 8, tag: '相量图分析', diff: '中等',
      q: 'RL 串联电路接正弦电源，测得电阻电压有效值 $U_R=60\\,\\mathrm{V}$，电感电压有效值 $U_L=80\\,\\mathrm{V}$，求电源总电压有效值 $U$ 及电路功率因数 $\\cos\\varphi$。',
      solution: '1. 串联电流相量 $\\dot I$ 为参考，电感电压 $\\dot U_L$ 超前电阻电压 $\\dot U_R$ 正交 $90^\\circ$。\n2. 由勾股定理得总电压有效值：\n$$U = \\sqrt{U_R^2 + U_L^2} = \\sqrt{60^2 + 80^2} = 100\\,\\mathrm{V}$$\n3. 功率因数 $\\cos\\varphi = \\frac{U_R}{U} = \\frac{60}{100} = 0.6$（感性滞后）。',
      rubric: '1) 说明 U_L 与 U_R 正交 90°（3分）；2) 算出 U=100 V（4分）；3) 算出 cosφ=0.6（3分）。'
    },
    // Ch 9
    {
      id: 'c-9-1', ch: 9, tag: '复功率与功率因数补偿', diff: '必考',
      q: '一台 $220\\,\\mathrm{V},\\;50\\,\\mathrm{Hz}$ 感性电动机吸收有功功率 $P=8.8\\,\\mathrm{kW}$，功率因数 $\\cos\\varphi_1=0.6$（滞后）。求：(1) 补偿前线路电流 $I_1$；(2) 若并联电容将功率因数提高到 $\\cos\\varphi_2=0.9$（滞后），求所需电容值 $C$ 及补偿后电流 $I_2$。',
      solution: '1. 补偿前线路电流：$I_1 = \\frac{P}{U\\cos\\varphi_1} = \\frac{8800}{220\\times 0.6} \\approx 66.67\\,\\mathrm{A}$。\n2. 由 $\\cos\\varphi_1=0.6\\Rightarrow\\tan\\varphi_1=1.3333$，$\\cos\\varphi_2=0.9\\Rightarrow\\tan\\varphi_2=0.4843$。\n3. 所需并联电容：\n$$C = \\frac{P(\\tan\\varphi_1 - \\tan\\varphi_2)}{2\\pi f U^2} = \\frac{8800\\times(1.3333-0.4843)}{314.16\\times 220^2} \\approx 491.3\\,\\mathrm{\\mu F}$$\n4. 补偿后电流：$I_2 = \\frac{P}{U\\cos\\varphi_2} = \\frac{8800}{220\\times 0.9} \\approx 44.44\\,\\mathrm{A}$（线路电流大幅降低！）。',
      rubric: '1) I_1=66.67 A（2分）；2) tanφ_1 与 tanφ_2 准确（2分）；3) C≈491 μF（4分）；4) I_2=44.44 A（2分）。'
    },
    {
      id: 'c-9-2', ch: 9, tag: '交流共轭最大功率传输', diff: '重点',
      q: '正弦稳态含源单口测得戴维宁参数 $\\dot U_{\\rm oc}=20\\angle 0^\\circ\\,\\mathrm{V}$，$Z_{\\rm eq}=4+\\mathrm j3\\,\\Omega$。求：(1) 复负载 $Z_L$ 任意可调时的最佳 $Z_L$ 与最大功率；(2) 若负载仅能为纯电阻 $R_L$，最佳 $R_L$ 及最大功率是多少？',
      solution: '1. **复负载共轭匹配**：$Z_L = Z_{\\rm eq}^* = 4 - \\mathrm j3\\,\\Omega$。\n$$P_{\\max 1} = \\frac{U_{\\rm oc}^2}{4R_{\\rm eq}} = \\frac{20^2}{4\\times 4} = 25\\,\\mathrm{W}$$\n2. **纯电阻负载匹配**：$R_L = |Z_{\\rm eq}| = \\sqrt{4^2+3^2} = 5\\,\\Omega$。\n此时总阻抗 $|Z_{\\rm eq}+R_L|=|9+\\mathrm j3|=\\sqrt{90}\\,\\Omega$，故：\n$$P_{\\max 2} = \\left(\\frac{20}{\\sqrt{90}}\\right)^2 \\times 5 = \\frac{400}{90}\\times 5 \\approx 22.22\\,\\mathrm{W}$$',
      rubric: '1) 共轭匹配 Z_L=4-j3 Ω 与 P_max1=25 W（5分）；2) 纯电阻匹配 R_L=|Z_eq|=5 Ω 与 P_max2=22.22 W（5分）。'
    },
    // Ch 10
    {
      id: 'c-10-1', ch: 10, tag: '互感去耦与理想变压器', diff: '重点',
      q: '两个耦合电感 $L_1=4\\,\\mathrm{H},\\;L_2=9\\,\\mathrm{H}$，耦合系数 $k=0.5$。求互感 $M$，以及两电感顺接串联与反接串联时的等效电感。',
      solution: '1. 互感 $M = k\\sqrt{L_1 L_2} = 0.5\\times\\sqrt{4\\times 9} = 3\\,\\mathrm{H}$。\n2. 顺接串联（电流分别从异名端流出或同入同名端）：$L_{\\rm 顺} = L_1 + L_2 + 2M = 4 + 9 + 6 = 19\\,\\mathrm{H}$。\n3. 反接串联：$L_{\\rm 反} = L_1 + L_2 - 2M = 4 + 9 - 6 = 7\\,\\mathrm{H}$。',
      rubric: '1) M=3 H（4分）；2) 顺串 19 H（3分）；3) 反串 7 H（3分）。'
    },
    {
      id: 'c-10-2', ch: 10, tag: '理想变压器阻抗折合', diff: '中等',
      q: '正弦电源 $\\dot U_s = 100\\angle 0^\\circ\\,\\mathrm{V}$ 串联 $R_1=40\\,\\Omega$ 接理想变压器原边（匝比 $n=2:1$），副边接阻抗 $Z_L = 10 + \\mathrm j15\\,\\Omega$。求原边电流 $\\dot I_1$ 及副边负载吸收的有功功率 $P_L$。',
      solution: '1. 副边阻抗折合至原边：$Z_L\' = n^2 Z_L = 4(10 + \\mathrm j15) = 40 + \\mathrm j60\\,\\Omega$。\n2. 原边回路总阻抗：$Z_{\\rm total} = 40 + (40 + \\mathrm j60) = 80 + \\mathrm j60 = 100\\angle 36.87^\\circ\\,\\Omega$。\n3. 原边电流：$\\dot I_1 = \\frac{100\\angle 0^\\circ}{100\\angle 36.87^\\circ} = 1\\angle -36.87^\\circ\\,\\mathrm{A}$。\n4. 理想变压器无损耗，负载有功功率：$P_L = I_1^2 \\operatorname{Re}(Z_L\') = 1^2 \\times 40 = 40\\,\\mathrm{W}$。',
      rubric: '1) 正确折合 Z_L\'=n²Z_L=40+j60 Ω（4分）；2) 算出 I_1=1∠-36.87° A（3分）；3) 算得 P_L=40 W（3分）。'
    },
    // Ch 11
    {
      id: 'c-11-1', ch: 11, tag: 'RLC 串联谐振综合计算', diff: '必考',
      q: 'RLC 串联电路 $R=5\\,\\Omega,\\;L=25\\,\\mathrm{mH},\\;C=10\\,\\mathrm{\\mu F}$，外加有效值 $U=10\\,\\mathrm{V}$ 变频正弦电源。求谐振频率 $f_0$、品质因数 $Q$、谐振电流 $I_0$、电容电压 $U_C$ 及半功率通频带 $\\Delta f$。',
      solution: '1. 谐振角频率 $\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{25\\times 10^{-3}\\times 10^{-5}}} = 2000\\,\\mathrm{rad/s}$，故 $f_0 = \\frac{\\omega_0}{2\\pi} \\approx 318.3\\,\\mathrm{Hz}$。\n2. 品质因数 $Q = \\frac{\\omega_0 L}{R} = \\frac{2000\\times 0.025}{5} = 10$。\n3. 谐振电流 $I_0 = \\frac{U}{R} = \\frac{10}{5} = 2\\,\\mathrm{A}$；电容电压 $U_C = Q U = 10\\times 10 = 100\\,\\mathrm{V}$。\n4. 通频带 $\\Delta f = \\frac{f_0}{Q} \\approx 31.83\\,\\mathrm{Hz}$。',
      rubric: '1) ω_0=2000 rad/s 与 f_0≈318.3 Hz（3分）；2) Q=10（2分）；3) I_0=2 A 与 U_C=100 V（3分）；4) Δf≈31.83 Hz（2分）。'
    },
    {
      id: 'c-11-2', ch: 11, tag: '一阶 RC 滤波器网络函数', diff: '中等',
      q: '串联 RC 电路以电容两端电压为输出，求网络函数 $H(\\mathrm j\\omega)=\\dot U_o/\\dot U_i$、截至角频率 $\\omega_c$，并判断滤波器类型。',
      solution: '1. 复阻抗分压得：\n$$H(\\mathrm j\\omega) = \\frac{\\frac{1}{\\mathrm j\\omega C}}{R + \\frac{1}{\\mathrm j\\omega C}} = \\frac{1}{1 + \\mathrm j\\omega RC}$$\n2. 令 $|H(\\mathrm j\\omega_c)| = \\frac{1}{\\sqrt{2}} \\implies \\omega_c RC = 1 \\implies \\omega_c = \\frac{1}{RC}$。\n3. 当 $\\omega\\to 0$ 时 $|H|\\to 1$，$\\omega\\to\\infty$ 时 $|H|\\to 0$，故为**一阶低通滤波器**。',
      rubric: '1) 正确导出 H(jω)（4分）；2) 求出截止频率 ω_c=1/(RC)（3分）；3) 判定低通滤波器（3分）。'
    },
    // Ch 12
    {
      id: 'c-12-1', ch: 12, tag: '对称三相电路单相化计算', diff: '必考',
      q: '对称三相星形电源线电压 $U_L=380\\,\\mathrm{V}$（正序），通过每相阻抗 $Z_l=1+\\mathrm j1\\,\\Omega$ 的输电线向对称 Δ 形负载（每相 $Z_\\Delta = 21 + \\mathrm j15\\,\\Omega$）供电。求线电流 $I_L$ 及负载吸收的总有功功率 $P$。',
      solution: '1. 将对称 Δ 负载化为等效 Y 负载：$Z_Y = \\frac{Z_\\Delta}{3} = 7 + \\mathrm j5\\,\\Omega$。\n2. 抽 A 相单相计算：相电压 $U_P = \\frac{380}{\\sqrt{3}} \\approx 219.4\\,\\mathrm{V}$；单相总阻抗 $Z = Z_l + Z_Y = 8 + \\mathrm j6 = 10\\angle 36.87^\\circ\\,\\Omega$。\n3. 线电流 $I_L = I_A = \\frac{219.4}{10} \\approx 21.94\\,\\mathrm{A}$。\n4. 负载吸收总有功功率：$P = 3 I_L^2 \\operatorname{Re}(Z_Y) = 3\\times 21.94^2\\times 7 \\approx 10.11\\,\\mathrm{kW}$。',
      rubric: '1) Δ 化 Y 得 7+j5 Ω（3分）；2) 单相总阻抗 10 Ω 与线电流 21.94 A（4分）；3) 负载总有功功率 10.11 kW（3分）。'
    },
    {
      id: 'c-12-2', ch: 12, tag: '不对称三相星形中点位移', diff: '难题',
      q: '对称三相三线制电源相电压 $\\dot U_A=220\\angle 0^\\circ\\,\\mathrm{V},\\;\\dot U_B=220\\angle -120^\\circ\\,\\mathrm{V},\\;\\dot U_C=220\\angle 120^\\circ\\,\\mathrm{V}$，接无中线星形电阻负载 $R_A=10\\,\\Omega,\\;R_B=R_C=20\\,\\Omega$，求负载中性点位移电压 $\\dot U_{N\'N}$。',
      solution: '1. 各相电导 $G_A=0.1\\,\\mathrm{S},\\;G_B=G_C=0.05\\,\\mathrm{S}$。\n2. 由节点电压法（弥尔曼公式）：\n$$\\dot U_{N\'N} = \\frac{G_A\\dot U_A + G_B\\dot U_B + G_C\\dot U_C}{G_A+G_B+G_C}$$\n3. 注意对称三相 $\\dot U_B + \\dot U_C = -\\dot U_A$，代入得：\n$$\\dot U_{N\'N} = \\frac{0.1\\dot U_A + 0.05(-\\dot U_A)}{0.2} = \\frac{0.05}{0.2}\\dot U_A = 0.25\\times 220\\angle 0^\\circ = 55\\angle 0^\\circ\\,\\mathrm{V}$$',
      rubric: '1) 正确列出弥尔曼公式（4分）；2) 利用 U_B+U_C=-U_A 化简（3分）；3) 解得 U_{N\'N}=55∠0° V（3分）。'
    },
    // Ch 13
    {
      id: 'c-13-1', ch: 13, tag: '非正弦周期电路谐波叠加', diff: '中等',
      q: '串联 $R=3\\,\\Omega,\\;L=4\\,\\mathrm{mH}$ 支路接非正弦周期电压 $u(t) = 12 + 25\\sqrt{2}\\cos(1000t)\\,\\mathrm{V}$，求稳态电流 $i(t)$、电流有效值 $I$ 及电路吸收的平均功率 $P$。',
      solution: '1. **直流分量**：电感短路，$I_0 = \\frac{12}{3} = 4\\,\\mathrm{A}$。\n2. **基波分量（$\\omega=1000\\,\\mathrm{rad/s}$）**：$Z_1 = 3 + \\mathrm j4 = 5\\angle 53.13^\\circ\\,\\Omega$，故 $\\dot I_1 = \\frac{25\\angle 0^\\circ}{5\\angle 53.13^\\circ} = 5\\angle -53.13^\\circ\\,\\mathrm{A}$。\n3. **时域叠加**：$i(t) = 4 + 5\\sqrt{2}\\cos(1000t - 53.13^\\circ)\\,\\mathrm{A}$。\n4. **有效值与平均功率**：\n$$I = \\sqrt{4^2 + 5^2} = \\sqrt{41} \\approx 6.40\\,\\mathrm{A},\\qquad P = I^2 R = 41\\times 3 = 123\\,\\mathrm{W}$$',
      rubric: '1) 直流 I_0=4 A（2分）；2) 基波相量 5∠-53.13° A（3分）；3) 时域叠加正确（2分）；4) 有效值 √41 A 与功率 123 W（3分）。'
    },
    {
      id: 'c-13-2', ch: 13, tag: '非正弦平均功率', diff: '基础',
      q: '一单口端电压 $u(t) = 10 + 10\\sqrt{2}\\cos(\\omega t) + 5\\sqrt{2}\\cos(3\\omega t)\\,\\mathrm{V}$，流入电流 $i(t) = 2 + 4\\sqrt{2}\\cos(\\omega t - 60^\\circ) + 3\\sqrt{2}\\cos(2\\omega t)\\,\\mathrm{A}$，求平均功率 $P$。',
      solution: '不同频率的电压与电流乘积在一个周期内的平均值为 $0$，仅**直流与同频基波**贡献平均功率（$3\\omega$ 与 $2\\omega$ 不匹配，贡献为 $0$）：\n$$P = U_0 I_0 + U_1 I_1 \\cos\\varphi_1 = 10\\times 2 + 10\\times 4\\times\\cos 60^\\circ = 20 + 20 = 40\\,\\mathrm{W}$$',
      rubric: '1) 明确指出 2ω 与 3ω 异频项功率为 0（4分）；2) 正确算得直流 20 W + 基波 20 W = 40 W（6分）。'
    },
    // Ch 14
    {
      id: 'c-14-1', ch: 14, tag: 's 域运算电路求解全响应', diff: '必考',
      q: '串联 $R=5\\,\\Omega,\\;L=1\\,\\mathrm{H},\\;C=\\frac{1}{6}\\,\\mathrm{F}$ 电路初始状态为零，$t=0$ 接入 $u_s(t)=12\\varepsilon(t)\\,\\mathrm{V}$，用拉普拉斯变换法求电流 $i(t)\\;(t\\ge 0)$。',
      solution: '1. 零状态运算阻抗 $Z(s) = 5 + s + \\frac{6}{s} = \\frac{s^2+5s+6}{s}$，电压源 $U_s(s)=\\frac{12}{s}$。\n2. 电流象函数：\n$$I(s) = \\frac{12/s}{(s^2+5s+6)/s} = \\frac{12}{(s+2)(s+3)} = \\frac{12}{s+2} - \\frac{12}{s+3}$$\n3. 拉氏反变换得：$i(t) = 12(e^{-2t} - e^{-3t})\\,\\mathrm{A}\\;(t\\ge 0)$。',
      rubric: '1) 运算阻抗与 U_s(s)=12/s 正确（3分）；2) 部分分式展开正确（4分）；3) 反变换得 i(t)=12(e^{-2t}-e^{-3t}) A（3分）。'
    },
    {
      id: 'c-14-2', ch: 14, tag: '含非零初值运算电路', diff: '重点',
      q: '$R=2\\,\\Omega$ 与 $C=0.25\\,\\mathrm{F}$ 串联，初始电容电压 $u_C(0^-)=4\\,\\mathrm{V}$，$t=0$ 接 $u_s(t)=10\\varepsilon(t)\\,\\mathrm{V}$。画出 $s$ 域串联运算模型并求 $u_C(t)$。',
      solution: '1. 运算电路：$U_s(s)=\\frac{10}{s}$，电容用阻抗 $\\frac{1}{sC}=\\frac{4}{s}$ 串联附加电压源 $\\frac{u_C(0^-)}{s}=\\frac{4}{s}$（与 $U_s$ 方向相反）。\n2. 回路电流 $I(s) = \\frac{\\frac{10}{s}-\\frac{4}{s}}{2+\\frac{4}{s}} = \\frac{6}{2s+4} = \\frac{3}{s+2}$。\n3. 电容总电压象函数：\n$$U_C(s) = \\frac{4}{s}I(s) + \\frac{4}{s} = \\frac{12}{s(s+2)} + \\frac{4}{s} = \\frac{6}{s} - \\frac{6}{s+2} + \\frac{4}{s} = \\frac{10}{s} - \\frac{6}{s+2}$$\n4. 反变换得 $u_C(t) = 10 - 6e^{-2t}\\,\\mathrm{V}\\;(t\\ge 0)$。',
      rubric: '1) 电容串联附加源 4/s 极性正确（3分）；2) 解出 I(s) 与 U_C(s)（4分）；3) 反变换得 10-6e^{-2t} V（3分）。'
    },
    // Ch 15
    {
      id: 'c-15-1', ch: 15, tag: '关联矩阵与节点导纳矩阵', diff: '中等',
      q: '有向图含节点 ①、② 及参考地 0，3 条支路：支路 1（$G_1=2\\,\\mathrm{S}$）由 ① 指向 0；支路 2（$G_2=1\\,\\mathrm{S}$）由 ① 指向 ②；支路 3（$G_3=3\\,\\mathrm{S}$）由 ② 指向 0。写出降阶关联矩阵 $A$ 并计算节点导纳矩阵 $Y_n = A Y_b A^{\\mathsf T}$。',
      solution: '1. 降阶关联矩阵（行：节点 ①、②；列：支路 1、2、3）：\n$$A = \\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & -1 & 1 \\end{bmatrix},\\qquad Y_b = \\operatorname{diag}(2, 1, 3)$$\n2. 矩阵乘法：\n$$Y_n = A Y_b A^{\\mathsf T} = \\begin{bmatrix} 2 & 1 & 0 \\\\ 0 & -1 & 3 \\end{bmatrix}\\begin{bmatrix} 1 & 0 \\\\ 1 & -1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 3 & -1 \\\\ -1 & 4 \\end{bmatrix}\\,\\mathrm{S}$$',
      rubric: '1) 正确写出 A（4分）；2) 正确写出 Y_b（2分）；3) 算出 Y_n=[[3,-1],[-1,4]] S（4分）。'
    },
    {
      id: 'c-15-2', ch: 15, tag: '状态方程列写（第六版 §15.8）', diff: '重点',
      q: '串联 RLC 电路接电压源 $u_s(t)$，取电容电压 $u_C$ 与电感电流 $i_L$ 作为状态变量，列写标准矩阵形式状态方程 $\\dot{\\boldsymbol x} = A\\boldsymbol x + B u_s$。',
      solution: '1. 由电容元件约束（$i_C = i_L$）：$\\frac{\\mathrm du_C}{\\mathrm dt} = \\frac{1}{C}i_L$。\n2. 由回路 KVL：$L\\frac{\\mathrm di_L}{\\mathrm dt} + R i_L + u_C = u_s \\implies \\frac{\\mathrm di_L}{\\mathrm dt} = -\\frac{1}{L}u_C - \\frac{R}{L}i_L + \\frac{1}{L}u_s$。\n3. 写成标准矩阵形式：\n$$\\begin{bmatrix}\\dot u_C \\\\ \\dot i_L\\end{bmatrix} = \\begin{bmatrix}0 & 1/C \\\\ -1/L & -R/L\\end{bmatrix}\\begin{bmatrix}u_C \\\\ i_L\\end{bmatrix} + \\begin{bmatrix}0 \\\\ 1/L\\end{bmatrix}u_s$$',
      rubric: '1) 正确写出 du_C/dt 方程（3分）；2) 正确写出 di_L/dt 方程（4分）；3) 整理成标准矩阵形式（3分）。'
    },
    // Ch 16
    {
      id: 'c-16-1', ch: 16, tag: '二端口 Y 参数矩阵', diff: '重点',
      q: 'Π 形电阻二端口网络：端口 1 对地并联 $R_1=2\\,\\Omega$，跨接臂 $R_2=4\\,\\Omega$，端口 2 对地并联 $R_3=2\\,\\Omega$。求该二端口的短路导纳矩阵 $Y$。',
      solution: '1. 令端口 2 短路（$U_2=0$）：从端口 1 看入为 $R_1\\parallel R_2$，故 $y_{11}=\\frac{1}{2}+\\frac{1}{4}=0.75\\,\\mathrm{S}$；短路电流 $I_2 = -\\frac{U_1}{R_2}$，故 $y_{21}=-0.25\\,\\mathrm{S}$。\n2. 由对称性与互易性：$y_{22}=0.75\\,\\mathrm{S},\\;y_{12}=-0.25\\,\\mathrm{S}$。\n$$Y = \\begin{bmatrix}0.75 & -0.25 \\\\ -0.25 & 0.75\\end{bmatrix}\\,\\mathrm{S}$$',
      rubric: '1) y_11=y_22=0.75 S（5分）；2) y_12=y_21=-0.25 S 且负号正确（5分）。'
    },
    {
      id: 'c-16-2', ch: 16, tag: '二端口级联传输矩阵', diff: '中等',
      q: '某单一串联电阻 $R$ 构成的二端口网络，求其传输矩阵 $T$，并验证两个串联电阻 $R_1, R_2$ 级联后的总传输矩阵。',
      solution: '1. 对单一串联电阻 $R$（输出电流 $I_2$ 取流出方向）：$U_1 = U_2 + R I_2,\\; I_1 = I_2$，故：\n$$T(R) = \\begin{bmatrix}1 & R \\\\ 0 & 1\\end{bmatrix}$$\n2. 级联矩阵相乘：\n$$T = T(R_1)T(R_2) = \\begin{bmatrix}1 & R_1 \\\\ 0 & 1\\end{bmatrix}\\begin{bmatrix}1 & R_2 \\\\ 0 & 1\\end{bmatrix} = \\begin{bmatrix}1 & R_1+R_2 \\\\ 0 & 1\\end{bmatrix}$$',
      rubric: '1) 正确求得单个串联电阻 T 矩阵（5分）；2) 矩阵乘法验证级联结果（5分）。'
    },
    // Ch 17
    {
      id: 'c-17-1', ch: 17, tag: '非线性静态工作点与小信号法', diff: '重点',
      q: '直流源 $U_s=12\\,\\mathrm{V}$ 与小信号交流源 $u_s(t)=0.2\\cos\\omega t\\,\\mathrm{V}$ 串联，经 $R=2\\,\\Omega$ 接非线性电阻（伏安关系 $i = 0.25u^2\\,\\mathrm{A},\\;u\\ge 0$）。求静态工作点 $Q$ 及小信号交流响应 $\\Delta u(t)$。',
      solution: '1. **求直流静态工作点 $Q$**：令交流源置零，由 KVL $2i_Q + u_Q = 12$，代入 $i_Q = 0.25 u_Q^2$：\n$$0.5 u_Q^2 + u_Q - 12 = 0 \\implies u_Q^2 + 2u_Q - 24 = 0 \\implies u_Q = 4\\,\\mathrm{V}\\;(u_Q\\ge 0),\\quad i_Q = 4\\,\\mathrm{A}$$\n2. **求 $Q$ 点小信号动态电阻**：$g_d = \\left.\\frac{\\mathrm di}{\\mathrm du}\\right|_{4} = 0.5\\times 4 = 2\\,\\mathrm{S} \\implies r_d = 0.5\\,\\Omega$。\n3. **求交流增量电压**：\n$$\\Delta u(t) = \\frac{r_d}{R+r_d}u_s(t) = \\frac{0.5}{2+0.5}\\times 0.2\\cos\\omega t = 0.04\\cos\\omega t\\,\\mathrm{V}$$',
      rubric: '1) 准确解出 Q 点 u_Q=4 V, i_Q=4 A（4分）；2) 正确求导得 r_d=0.5 Ω（3分）；3) 分压算得 Δu(t)=0.04cosωt V（3分）。'
    },
    {
      id: 'c-17-2', ch: 17, tag: '二极管分段线性化分析', diff: '中等',
      q: '直流 $5\\,\\mathrm{V}$ 电源串联 $1\\,\\mathrm{k\\Omega}$ 电阻与一只正向导通压降 $U_{\\rm on}=0.7\\,\\mathrm{V}$ 的理想折线模型二极管（正向导通），求回路电流 $I$ 及二极管两端电压。',
      solution: '1. 假设二极管处于**正向导通区**，将其替换为 $0.7\\,\\mathrm{V}$ 恒压源（阳极正、阴极负）。\n2. 算得电流：$I = \\frac{5 - 0.7}{1000} = 4.3\\,\\mathrm{mA}$。\n3. **回代验证**：$I = 4.3\\,\\mathrm{mA} > 0$，假设成立！二极管端电压为 $0.7\\,\\mathrm{V}$。',
      rubric: '1) 正确建立导通等效模型（3分）；2) 算出 I=4.3 mA（4分）；3) 明确写出 I>0 回代验证步骤（3分）。'
    },
    // Ch 18
    {
      id: 'c-18-1', ch: 18, tag: '无损传输线波阻抗与波速', diff: '基础',
      q: '某无损耗均匀传输线单位长度电感 $L_0 = 0.25\\,\\mathrm{\\mu H/m}$，单位长度电容 $C_0 = 100\\,\\mathrm{pF/m}$，线长 $\\ell=30\\,\\mathrm{m}$。求波阻抗 $Z_c$、波速 $v$ 及电磁波单程传播时延 $t_d$。',
      solution: '1. 波阻抗：\n$$Z_c = \\sqrt{\\frac{L_0}{C_0}} = \\sqrt{\\frac{0.25\\times 10^{-6}}{100\\times 10^{-12}}} = \\sqrt{2500} = 50\\,\\Omega$$\n2. 波速：\n$$v = \\frac{1}{\\sqrt{L_0 C_0}} = \\frac{1}{\\sqrt{2.5\\times 10^{-17}}} = 2\\times 10^8\\,\\mathrm{m/s}$$\n3. 单程时延：$t_d = \\frac{\\ell}{v} = \\frac{30}{2\\times 10^8} = 0.15\\,\\mathrm{\\mu s} = 150\\,\\mathrm{ns}$。',
      rubric: '1) Z_c=50 Ω（4分）；2) v=2×10⁸ m/s（3分）；3) t_d=150 ns（3分）。'
    },
    {
      id: 'c-18-2', ch: 18, tag: '传输线终端开路/短路反射', diff: '中等',
      q: '波阻抗 $Z_c=75\\,\\Omega$ 的无损线终端接纯电阻负载 $Z_L=25\\,\\Omega$，一幅值为 $U^+=10\\,\\mathrm{V}$ 的阶跃电压波到达终端。求反射波电压 $U^-$、终端合成电压 $U_L$ 及反射波电流 $I^-$。',
      solution: '1. 终端电压反射系数：$\\Gamma_L = \\frac{Z_L - Z_c}{Z_L + Z_c} = \\frac{25-75}{25+75} = -0.5$。\n2. 反射波电压：$U^- = \\Gamma_L U^+ = -5\\,\\mathrm{V}$；终端总电压 $U_L = U^+ + U^- = 5\\,\\mathrm{V}$。\n3. 入射波电流 $I^+ = \\frac{U^+}{Z_c} = \\frac{10}{75}\\,\\mathrm{A}$，反射波电流 $I^- = -\\frac{U^-}{Z_c} = +\\frac{5}{75} \\approx 0.0667\\,\\mathrm{A}$。',
      rubric: '1) Γ_L=-0.5（3分）；2) U^-=-5 V, U_L=5 V（4分）；3) I^-=+5/75 A 且符号正确（3分）。'
    }
  ]

  const COMPLEX = [
    // Ch 0: 复数与复变函数
    {
      id: 'm-0-1', ch: 0, tag: '主辐角与棣莫弗乘幂', diff: '基础',
      q: '将复数 $z = -\\sqrt{3} - \\mathrm i$ 化为三角形式与指数形式，并计算 $z^6$。',
      solution: '1. 模 $r = \\sqrt{(-\\sqrt{3})^2 + (-1)^2} = 2$；点 $(-\\sqrt{3},-1)$ 位于**第三象限**，故主辐角 $\\arg z = -\\frac{5\\pi}{6}$。\n2. 三角与指数形式：$z = 2\\left(\\cos(-\\frac{5\\pi}{6})+\\mathrm i\\sin(-\\frac{5\\pi}{6})\\right) = 2e^{-\\mathrm i\\frac{5\\pi}{6}}$。\n3. 由棣莫弗公式：$z^6 = 2^6 e^{-\\mathrm i 5\\pi} = 64(\\cos(-5\\pi)+\\mathrm i\\sin(-5\\pi)) = -64$。',
      rubric: '1) r=2 且第三象限主辐角 -5π/6 正确（5分）；2) 正确算出 z⁶=-64（5分）。'
    },
    {
      id: 'm-0-2', ch: 0, tag: '复数开 n 次方根', diff: '重点',
      q: '求方程 $z^4 + 16 = 0$ 的全部四个复根，并在复平面说明其几何分布。',
      solution: '1. $z^4 = -16 = 16 e^{\\mathrm i\\pi}$。\n2. 由方根公式（$k=0,1,2,3$）：\n$$z_k = 2\\exp\\!\\left(\\mathrm i\\frac{\\pi + 2k\\pi}{4}\\right) = 2e^{\\mathrm i(\\frac{\\pi}{4}+\\frac{k\\pi}{2})}$$\n3. 依次写出四根：$z_0=\\sqrt{2}+\\sqrt{2}\\mathrm i$，$z_1=-\\sqrt{2}+\\sqrt{2}\\mathrm i$，$z_2=-\\sqrt{2}-\\sqrt{2}\\mathrm i$，$z_3=\\sqrt{2}-\\sqrt{2}\\mathrm i$，均布在半径为 $2$ 的圆周上构成正方形。',
      rubric: '1) 化为 16e^{iπ}（2分）；2) 写出全部 4 个根（6分）；3) 几何分布说明（2分）。'
    },
    {
      id: 'm-0-3', ch: 0, tag: '复平面区域与连通性', diff: '基础',
      q: '说明不等式 $1 < |z - \\mathrm i| < 3$ 所表示的复平面点集是什么区域？它是单连通还是多连通区域？是有界还是无界？',
      solution: '1. 该点集是以 $z_0=\\mathrm i$ 为圆心、内半径 $1$、外半径 $3$ 的**开圆环区域**（不含内外边界）。\n2. 内部挖去了一个闭圆盘 $|z-\\mathrm i|\\le 1$，绕内圆的闭曲线内部不全在区域内，故为**多连通区域**。\n3. 可被圆盘 $|z|<4$ 完全包含，故为**有界区域**。',
      rubric: '1) 准确指出圆心与内外半径（4分）；2) 判定多连通（3分）；3) 判定有界开区域（3分）。'
    },
    // Ch 1: 解析函数
    {
      id: 'm-1-1', ch: 1, tag: 'C-R 方程判定可导与解析', diff: '必考',
      q: '讨论函数 $f(z) = x^2 + \\mathrm iy^2$ 在复平面上何处可导？何处解析？在可导处求出导数 $f\'(z)$。',
      solution: '1. $u(x,y)=x^2,\\;v(x,y)=y^2$，偏导均连续，故 $u,v$ 全平面可微。\n2. 检查 C-R 方程：$u_x=2x,\\;v_y=2y,\\;u_y=0,\\;v_x=0$。\n令 $u_x=v_y$ 且 $u_y=-v_x$，得 $2x=2y \\implies y=x$。\n3. 结论：仅在直线 **$y=x$** 上处处可导，导数 $f\'(z)=u_x+\\mathrm iv_x = 2x$；由于直线不包含任何二维开邻域，故该函数在复平面上**处处不解析**！',
      rubric: '1) 写出四个偏导并列 C-R 方程（4分）；2) 解出仅在直线 y=x 可导且 f\'(z)=2x（3分）；3) 明确得出处处不解析结论（3分）。'
    },
    {
      id: 'm-1-2', ch: 1, tag: '初等复对数与复乘幂', diff: '重点',
      q: '计算 $\\operatorname{Ln}(-1+\\mathrm i)$ 的全部值及其主值 $\\ln(-1+\\mathrm i)$，再求 $(-1)^{\\mathrm i}$ 的全部值。',
      solution: '1. $-1+\\mathrm i$ 位于第二象限，模 $r=\\sqrt{2}$，主辐角 $\\arg(-1+\\mathrm i)=\\frac{3\\pi}{4}$。\n$$\\operatorname{Ln}(-1+\\mathrm i)=\\ln\\sqrt{2}+\\mathrm i\\left(\\frac{3\\pi}{4}+2k\\pi\\right)\\;(k\\in\\mathbb Z),\\quad \\ln(-1+\\mathrm i)=\\frac{1}{2}\\ln 2+\\frac{3\\pi}{4}\\mathrm i$$\n2. $(-1)^{\\mathrm i} = e^{\\mathrm i\\operatorname{Ln}(-1)} = e^{\\mathrm i(\\ln 1+\\mathrm i(\\pi+2k\\pi))} = e^{-(\\pi+2k\\pi)}\\;(k\\in\\mathbb Z)$。',
      rubric: '1) 正确求得 Ln(-1+i) 与主值（5分）；2) 正确求得 (-1)^i=e^{-(π+2kπ)}（5分）。'
    },
    {
      id: 'm-1-3', ch: 1, tag: '由解析性确定未知系数', diff: '中等',
      q: '若函数 $f(z) = (x^2 + axy + by^2) + \\mathrm i(cx^2 + dxy + y^2)$ 在全平面解析，求实常数 $a,b,c,d$ 的值。',
      solution: '1. 计算偏导：$u_x=2x+ay,\\;u_y=ax+2by,\\;v_x=2cx+dy,\\;v_y=dx+2y$。\n2. 由 $u_x=v_y$ 恒成立：$2=d,\\;a=2$。\n3. 由 $u_y=-v_x$ 恒成立：$a=-2c \\implies c=-1$；$2b=-d \\implies b=-1$。\n故 $a=2,\\;b=-1,\\;c=-1,\\;d=2$。',
      rubric: '1) 正确求偏导并列 C-R 恒等式（4分）；2) 准确解出全部四个常数（6分）。'
    },
    // Ch 2: 复变函数的积分
    {
      id: 'm-2-1', ch: 2, tag: '柯西积分公式与高阶导数', diff: '必考',
      q: '沿正向闭曲线 $C: |z|=2$，计算积分 $I = \\oint_C \\frac{\\sin(\\frac{\\pi}{4}z)}{(z-1)^2(z-3)}\\,\\mathrm dz$。',
      solution: '1. 奇点 $z=1$ 在圆 $|z|=2$ 内，$z=3$ 在圆外，故令解析分子 $f(z)=\\frac{\\sin(\\frac{\\pi}{4}z)}{z-3}$。\n2. 由高阶导数公式（$n=1$）：$I = 2\\pi\\mathrm i f\'(1)$。\n3. 求导并代 $z=1$：\n$$f\'(z)=\\frac{\\frac{\\pi}{4}\\cos(\\frac{\\pi}{4}z)(z-3)-\\sin(\\frac{\\pi}{4}z)}{(z-3)^2}$$\n$$f\'(1)=\\frac{\\frac{\\pi}{4}\\cdot\\frac{\\sqrt{2}}{2}(-2)-\\frac{\\sqrt{2}}{2}}{4}=\\frac{-\\frac{\\sqrt{2}\\pi}{4}-\\frac{\\sqrt{2}}{2}}{4}=-\\frac{\\sqrt{2}(\\pi+2)}{16}$$\n4. 故 $I = 2\\pi\\mathrm i f\'(1) = -\\frac{\\sqrt{2}\\pi(\\pi+2)}{8}\\mathrm i$。',
      rubric: '1) 正确判别圆内/外奇点并构造 f(z)（3分）；2) 正确求导 f\'(1)（4分）；3) 乘 2πi 得最终结果（3分）。'
    },
    {
      id: 'm-2-2', ch: 2, tag: '已知调和函数构造解析函数', diff: '必考',
      q: '验证 $u(x,y) = x^3 - 3xy^2$ 为调和函数，并求以 $u$ 为实部且满足 $f(0)=\\mathrm i$ 的解析函数 $f(z)$。',
      solution: '1. 验证调和：$u_{xx}=6x,\\;u_{yy}=-6x \\implies u_{xx}+u_{yy}=0$，故 $u$ 为调和函数。\n2. 由 C-R 方程：$v_y = u_x = 3x^2 - 3y^2$，对 $y$ 积分得 $v = 3x^2y - y^3 + \\varphi(x)$。\n3. 再对 $x$ 求导匹配 $-u_y$：$v_x = 6xy + \\varphi\'(x) = -(-6xy) = 6xy \\implies \\varphi\'(x)=0 \\implies \\varphi(x)=C$。\n4. 代 $f(0)=\\mathrm i$ 得 $C=1$，故 $f(z) = (x^3-3xy^2) + \\mathrm i(3x^2y-y^3+1) = z^3 + \\mathrm i$。',
      rubric: '1) 验证拉普拉斯方程（2分）；2) 偏积分正确求得 v=3x²y-y³+C（5分）；3) 由初值定 C=1 并写成 z³+i（3分）。'
    },
    {
      id: 'm-2-3', ch: 2, tag: '参数化复积分计算', diff: '中等',
      q: '计算沿从 $0$ 到 $1+\\mathrm i$ 的直线段 $L$ 的积分 $\\int_L \\bar z\\,\\mathrm dz$，并说明为何不能用原函数法。',
      solution: '1. 直线段参数方程 $z(t) = (1+\\mathrm i)t\\;(0\\le t\\le 1)$，则 $\\bar z = (1-\\mathrm i)t,\\;\\mathrm dz = (1+\\mathrm i)\\mathrm dt$。\n2. 代入计算：\n$$\\int_0^1 (1-\\mathrm i)t(1+\\mathrm i)\\,\\mathrm dt = 2\\int_0^1 t\\,\\mathrm dt = 1$$\n3. 因为 $f(z)=\\bar z$ 处处不解析，积分与路径有关，故不能使用牛顿-莱布尼茨原函数公式。',
      rubric: '1) 参数化正确（4分）；2) 积分算出结果 1（4分）；3) 说明 z̄ 不解析（2分）。'
    },
    // Ch 3: 级数
    {
      id: 'm-3-1', ch: 3, tag: '圆环域洛朗展开（间接法）', diff: '必考',
      q: '将函数 $f(z) = \\frac{1}{(z-1)(z+2)}$ 分别在：(1) $1<|z|<2$；(2) $|z|>2$ 内展开为洛朗级数。',
      solution: '先部分分式分解：$f(z) = \\frac{1}{3}\\left(\\frac{1}{z-1} - \\frac{1}{z+2}\\right)$。\n\n(1) 在 $1<|z|<2$ 内（$|z|>1$ 且 $|z|<2$）：\n$$\\frac{1}{z-1}=\\frac{1}{z}\\frac{1}{1-1/z}=\\sum_{n=0}^\\infty\\frac{1}{z^{n+1}},\\qquad -\\frac{1}{z+2}=-\\frac{1}{2}\\frac{1}{1+z/2}=\\sum_{n=0}^\\infty\\frac{(-1)^{n+1}}{2^{n+1}}z^n$$\n合得：$f(z)=\\frac{1}{3}\\sum_{n=0}^\\infty\\frac{1}{z^{n+1}} + \\frac{1}{3}\\sum_{n=0}^\\infty\\frac{(-1)^{n+1}}{2^{n+1}}z^n$。\n\n(2) 在 $|z|>2$ 内（全提 $1/z$）：\n$$f(z)=\\frac{1}{3}\\sum_{n=0}^\\infty\\frac{1-(-2)^n}{z^{n+1}}$$',
      rubric: '1) 部分分式分解正确（2分）；2) 1<|z|<2 展开正负幂方向均正确（4分）；3) |z|>2 展开正确（4分）。'
    },
    {
      id: 'm-3-2', ch: 3, tag: '非原点中心洛朗展开', diff: '重点',
      q: '将 $f(z) = \\frac{1}{z(z-1)}$ 在圆环 $0 < |z-1| < 1$ 内展开为 $(z-1)$ 的洛朗级数。',
      solution: '令 $t = z - 1$（$0<|t|<1$），则 $z = 1 + t$：\n$$f(z) = \\frac{1}{t(1+t)} = \\frac{1}{t}\\sum_{n=0}^\\infty (-1)^n t^n = \\sum_{n=0}^\\infty (-1)^n t^{n-1} = \\frac{1}{z-1} + \\sum_{n=0}^\\infty (-1)^{n+1}(z-1)^n$$',
      rubric: '1) 正确换元 t=z-1（3分）；2) 正确展开 1/(1+t)（4分）；3) 回代 z-1 写出最终级数（3分）。'
    },
    {
      id: 'm-3-3', ch: 3, tag: '幂级数收敛半径', diff: '基础',
      q: '求复幂级数 $\\sum_{n=1}^\\infty \\frac{(3+4\\mathrm i)^n}{n^2}(z - \\mathrm i)^n$ 的收敛半径 $R$ 及收敛圆盘。',
      solution: '1. 计算系数模 $|c_n| = \\frac{|3+4\\mathrm i|^n}{n^2} = \\frac{5^n}{n^2}$。\n2. 由根值法：$\\lim_{n\\to\\infty}\\sqrt[n]{|c_n|} = \\lim_{n\\to\\infty}\\frac{5}{n^{2/n}} = 5$，故 $R = \\frac{1}{5}$。\n3. 收敛圆盘为 $|z - \\mathrm i| < \\frac{1}{5}$。',
      rubric: '1) 算出 |3+4i|=5（3分）；2) 求得 R=1/5（5分）；3) 写出收敛圆盘 |z-i|<1/5（2分）。'
    },
    // Ch 4: 留数
    {
      id: 'm-4-1', ch: 4, tag: '孤立奇点分类与留数', diff: '必考',
      q: '求函数 $f(z) = \\frac{e^z - 1}{z^3}$ 及 $g(z) = z^2 \\sin\\frac{1}{z}$ 在 $z=0$ 处的奇点类型及留数。',
      solution: '1. $f(z) = \\frac{1}{z^3}(z + \\frac{z^2}{2!} + \\frac{z^3}{3!} + \\cdots) = \\frac{1}{z^2} + \\frac{1}{2z} + \\frac{1}{6} + \\cdots$。\n主要部最高负幂为 $z^{-2}$，故 $z=0$ 是 $f(z)$ 的**二级极点**，留数 $\\operatorname{Res}[f,0] = \\frac{1}{2}$。\n2. $g(z) = z^2(\\frac{1}{z} - \\frac{1}{3!z^3} + \\frac{1}{5!z^5} - \\cdots) = z - \\frac{1}{6z} + \\frac{1}{120z^3} - \\cdots$。\n含无穷多项负幂，故 $z=0$ 是 $g(z)$ 的**本性奇点**，留数 $\\operatorname{Res}[g,0] = -\\frac{1}{6}$。',
      rubric: '1) f(z) 判定二级极点且留数 1/2（5分）；2) g(z) 判定本性奇点且留数 -1/6（5分）。'
    },
    {
      id: 'm-4-2', ch: 4, tag: '留数计算无穷区间实积分', diff: '必考',
      q: '利用留数定理计算反常积分 $I = \\int_0^{+\\infty} \\frac{\\cos x}{x^2 + 4}\\,\\mathrm dx$。',
      solution: '1. 被积函数为偶函数，故 $I = \\frac{1}{2}\\int_{-\\infty}^{+\\infty}\\frac{\\cos x}{x^2+4}\\,\\mathrm dx = \\frac{1}{2}\\operatorname{Re}\\int_{-\\infty}^{+\\infty}\\frac{e^{\\mathrm ix}}{x^2+4}\\,\\mathrm dx$。\n2. 令 $f(z)=\\frac{e^{\\mathrm iz}}{z^2+4}$，上半平面唯一极点为单极点 $z=2\\mathrm i$：\n$$\\operatorname{Res}[f, 2\\mathrm i] = \\left.\\frac{e^{\\mathrm iz}}{2z}\\right|_{z=2\\mathrm i} = \\frac{e^{-2}}{4\\mathrm i}$$\n3. 由约当引理与留数定理：\n$$I = \\frac{1}{2}\\operatorname{Re}\\left(2\\pi\\mathrm i\\cdot\\frac{e^{-2}}{4\\mathrm i}\\right) = \\frac{\\pi}{4e^2}$$',
      rubric: '1) 利用偶性转化为 Re∫e^{iz}/(z²+4)dz（3分）；2) 算出上半平面单极点 2i 留数 e^{-2}/(4i)（4分）；3) 得出最终答案 π/(4e²)（3分）。'
    },
    {
      id: 'm-4-3', ch: 4, tag: '无穷远点留数巧算闭路积分', diff: '重点',
      q: '用无穷远点留数计算正向闭路积分 $I = \\oint_{|z|=3} \\frac{z^5}{(z-1)^2(z^2+4)^2}\\,\\mathrm dz$。',
      solution: '1. 全部有限奇点 $z=1, \\pm 2\\mathrm i$ 均在 $|z|=3$ 内部，故由全平面留数和为零：\n$$I = -2\\pi\\mathrm i\\operatorname{Res}[f,\\infty] = 2\\pi\\mathrm i\\operatorname{Res}\\!\\left[\\frac{1}{z^2}f\\!\\left(\\frac{1}{z}\\right), 0\\right]$$\n2. 化简 $\\frac{1}{z^2}f(\\frac{1}{z}) = \\frac{1}{z^2}\\cdot\\frac{1/z^5}{(1/z-1)^2(1/z^2+4)^2} = \\frac{1}{z(1-z)^2(1+4z^2)^2}$。\n3. $z=0$ 为单极点，留数 $= \\left.\\frac{1}{(1-z)^2(1+4z^2)^2}\\right|_{z=0} = 1$。\n4. 故 $I = 2\\pi\\mathrm i\\times 1 = 2\\pi\\mathrm i$。',
      rubric: '1) 正确应用全平面留数和为零公式（3分）；2) 准确化简 (1/z²)f(1/z)（4分）；3) 求得留数 1 及结果 2πi（3分）。'
    },
    // Ch 5: 共形映射
    {
      id: 'm-5-1', ch: 5, tag: '分式线性映射（三点定式）', diff: '必考',
      q: '求把 $z_1=0,\\;z_2=1,\\;z_3=\\infty$ 分别映成 $w_1=\\mathrm i,\\;w_2=-1,\\;w_3=-\\mathrm i$ 的分式线性映射 $w(z)$。',
      solution: '1. 利用交比不变式（当 $z_3=\\infty$ 时，$\frac{z-z_1}{z-z_2}:\\frac{z_3-z_1}{z_3-z_2} \\to \\frac{z-z_1}{z-z_2}$）：\n$$\\frac{w-\\mathrm i}{w+1}:\\frac{-\\mathrm i-\\mathrm i}{-\\mathrm i+1} = \\frac{z-0}{z-1}$$\n2. 化简左端常数：$\\frac{-2\\mathrm i}{1-\\mathrm i} = \\frac{-2\\mathrm i(1+\\mathrm i)}{2} = 1-\\mathrm i$，故 $\\frac{w-\\mathrm i}{w+1} = (1-\\mathrm i)\\frac{z}{z-1}$。\n3. 解出 $w$：$w = \\frac{\\mathrm i(z-1)+(1-\\mathrm i)z}{(z-1)-(1-\\mathrm i)z} = \\frac{z-\\mathrm i}{\\mathrm iz-1} = -\\mathrm i\\frac{z-\\mathrm i}{z+\\mathrm i}$（验证：$z=0\\to\\mathrm i,\\;z=1\\to -1,\\;z=\\infty\\to -\\mathrm i$ 完全正确！）。',
      rubric: '1) 正确列交比公式处理 ∞（4分）；2) 代数解出 w(z)（4分）；3) 回代三点验证正确（2分）。'
    },
    {
      id: 'm-5-2', ch: 5, tag: '组合共形映射（角域→单位圆）', diff: '重点',
      q: '求一个共形映射，将第一象限角形区域 $0 < \\arg z < \\frac{\\pi}{2}$ 映为单位圆盘 $|w|<1$。',
      solution: '采用经典“两步走”策略：\n1. **第一步（角域 $\\to$ 上半平面）**：用幂函数 $\\zeta = z^2$ 将辐角放大 2 倍，把第一象限映为上半平面 $\\operatorname{Im}\\zeta > 0$。\n2. **第二步（上半平面 $\\to$ 单位圆盘）**：取上半平面内点 $\\zeta_0 = \\mathrm i$，套标准式 $w = \\frac{\\zeta - \\mathrm i}{\\zeta + \\mathrm i}$。\n3. 复合得：$w = \\frac{z^2 - \\mathrm i}{z^2 + \\mathrm i}$（检验内点 $z=e^{\\mathrm i\\pi/4} \\Rightarrow z^2=\\mathrm i \\Rightarrow w=0$ 在单位圆内，正确！）。',
      rubric: '1) 第一步 ζ=z² 映到上半平面（4分）；2) 第二步分式线性映到单位圆（4分）；3) 复合式正确且内点检验无误（2分）。'
    },
    {
      id: 'm-5-3', ch: 5, tag: '保角旋转角与伸缩率', diff: '基础',
      q: '求解析映射 $w = e^z$ 在点 $z_0 = \\ln 2 + \\mathrm i\\frac{\\pi}{3}$ 处的局部伸缩率与旋转角。',
      solution: '1. 求导：$w\'(z) = e^z$。\n2. 代入 $z_0$：$w\'(z_0) = e^{\\ln 2 + \\mathrm i\\pi/3} = 2e^{\\mathrm i\\pi/3}$。\n3. 故局部伸缩率 $k = |w\'(z_0)| = 2$，逆时针旋转角 $\\theta = \\arg w\'(z_0) = \\frac{\\pi}{3}$。',
      rubric: '1) 求得 w\'(z_0)=2e^{iπ/3}（5分）；2) 伸缩率 2 与旋转角 π/3（5分）。'
    },
    // Ch 6: 傅里叶变换
    {
      id: 'm-6-1', ch: 6, tag: '单边指数函数傅里叶变换', diff: '基础',
      q: '求单边因果衰减函数 $f(t) = e^{-at}u(t)\\;(a>0)$ 的傅里叶变换 $F(\\omega)$ 及其幅度谱 $|F(\\omega)|$。',
      solution: '1. 由定义直接积分：\n$$F(\\omega) = \\int_0^{+\\infty} e^{-at}e^{-\\mathrm i\\omega t}\\,\\mathrm dt = \\left.\\frac{e^{-(a+\\mathrm i\\omega)t}}{-(a+\\mathrm i\\omega)}\\right|_0^{+\\infty} = \\frac{1}{a+\\mathrm i\\omega}$$\n2. 幅度谱：$|F(\\omega)| = \\frac{1}{\\sqrt{a^2+\\omega^2}}$。',
      rubric: '1) 积分上下限 0 到 ∞ 正确（3分）；2) 算得 F(ω)=1/(a+iω)（4分）；3) 幅度谱正确（3分）。'
    },
    {
      id: 'm-6-2', ch: 6, tag: '傅里叶变换频移与调制', diff: '中等',
      q: '已知 $f(t)$ 的傅里叶变换为 $F(\\omega)$，求调制信号 $g(t) = f(t)\\cos(\\omega_0 t)$ 的傅里叶变换。',
      solution: '利用欧拉公式 $\\cos(\\omega_0 t) = \\frac{1}{2}(e^{\\mathrm i\\omega_0 t} + e^{-\\mathrm i\\omega_0 t})$ 及频移性质：\n$$\\mathcal F\\{f(t)\\cos(\\omega_0 t)\\} = \\frac{1}{2}\\left[F(\\omega - \\omega_0) + F(\\omega + \\omega_0)\\right]$$',
      rubric: '1) 正确使用欧拉公式拆分（4分）；2) 正确应用频移性质得最终结果（6分）。'
    },
    {
      id: 'm-6-3', ch: 6, tag: '卷积定理求傅里叶变换', diff: '重点',
      q: '利用卷积定理求 $h(t) = [e^{-t}u(t)] * [e^{-2t}u(t)]$ 的傅里叶变换 $H(\\omega)$。',
      solution: '1. 已知 $\\mathcal F\\{e^{-t}u(t)\\} = \\frac{1}{1+\\mathrm i\\omega}$，$\\mathcal F\\{e^{-2t}u(t)\\} = \\frac{1}{2+\\mathrm i\\omega}$。\n2. 由时域卷积定理（卷积变乘积）：\n$$H(\\omega) = \\frac{1}{(1+\\mathrm i\\omega)(2+\\mathrm i\\omega)}$$',
      rubric: '1) 分别写出两项傅里叶变换（5分）；2) 套用卷积定理相乘（5分）。'
    },
    // Ch 7: 拉普拉斯变换
    {
      id: 'm-7-1', ch: 7, tag: '拉氏变换解二阶微分方程', diff: '必考',
      q: '用拉普拉斯变换法求解初值问题：$y\'\' + 4y = 4\\;(t>0)$，已知 $y(0)=0,\\;y\'(0)=2$。',
      solution: '1. 两边取单边拉氏变换：\n$$(s^2 Y - 0 - 2) + 4Y = \\frac{4}{s} \\implies (s^2+4)Y = \\frac{4}{s} + 2$$\n2. 解出 $Y(s)$ 并部分分式展开：\n$$Y(s) = \\frac{4}{s(s^2+4)} + \\frac{2}{s^2+4} = \\frac{1}{s} - \\frac{s}{s^2+4} + \\frac{2}{s^2+4}$$\n3. 反变换得：$y(t) = 1 - \\cos 2t + \\sin 2t\\;(t\\ge 0)$（检验：$y(0)=0,\\;y\'(0)=2$ 成立！）。',
      rubric: '1) 微分性质含初值正确（3分）；2) 部分分式展开正确（4分）；3) 反变换得 1-cos2t+sin2t（3分）。'
    },
    {
      id: 'm-7-2', ch: 7, tag: '共轭极点配方求拉氏逆变换', diff: '重点',
      q: '求象函数 $F(s) = \\frac{2s + 5}{s^2 + 4s + 13}$ 的拉普拉斯逆变换 $f(t)$。',
      solution: '1. 分母配方：$s^2 + 4s + 13 = (s+2)^2 + 3^2$。\n2. 分子凑 $(s+2)$ 与 $3$：\n$$F(s) = \\frac{2(s+2) + 1}{(s+2)^2 + 3^2} = 2\\cdot\\frac{s+2}{(s+2)^2+3^2} + \\frac{1}{3}\\cdot\\frac{3}{(s+2)^2+3^2}$$\n3. 由位移性质反变换：\n$$f(t) = e^{-2t}\\left(2\\cos 3t + \\frac{1}{3}\\sin 3t\\right)\\;(t\\ge 0)$$',
      rubric: '1) 分母配方 (s+2)²+3²（3分）；2) 分子准确拆分（4分）；3) 反变换含衰减因子 e^{-2t} 正确（3分）。'
    },
    {
      id: 'm-7-3', ch: 7, tag: '初值定理与终值定理', diff: '中等',
      q: '已知 $F(s) = \\frac{3s + 6}{s(s+1)(s+2)}$，不求逆变换直接利用初值与终值定理求 $f(0^+)$ 与 $f(\\infty)$。',
      solution: '1. **初值定理**：$f(0^+) = \\lim_{s\\to\\infty} sF(s) = \\lim_{s\\to\\infty}\\frac{3s+6}{(s+1)(s+2)} = 0$。\n2. **终值定理校验**：$sF(s) = \\frac{3s+6}{(s+1)(s+2)}$ 的全部极点为 $s=-1, -2$（均在左半开平面），满足适用条件！\n3. 故 $f(\\infty) = \\lim_{s\\to 0} sF(s) = \\frac{6}{1\\times 2} = 3$。',
      rubric: '1) f(0+)=0（4分）；2) 显式校验极点在左半开平面（2分）；3) f(∞)=3（4分）。'
    }
  ]

  function list(courseId) {
    if (courseId === 'circuit') return CIRCUIT
    if (courseId === 'complex') return COMPLEX
    return []
  }

  return { list }
})()
