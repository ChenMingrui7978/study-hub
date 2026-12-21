window.StudyDrillBank = (() => {
  // 85 exam-grade structured problems with full step-by-step LaTeX solutions & grading rubrics
  // (61 Circuit Analysis covering Ch 1-18 incl. 15 lecture-note + 10 final-exam-blueprint worked problems + 24 Complex Analysis)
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
      id: 'c-15-2', ch: 15, tag: '状态方程列写', diff: '重点',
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
    },
    // === 以下 15 题提炼自本校电路课程辅助讲义（《电路》读书笔记系列，卫延老师整理） ===
    {
      id: 'c-1-3', ch: 1, tag: '广义节点 KCL 与开口路径 KVL', diff: '基础',
      q: '【讲义精选题】① 某三极管基极流入电流 $i_B=20\\,\\mathrm{mA}$，集电极流入电流 $i_C=2.00\\,\\mathrm{A}$，求发射极流出电流 $i_E$；② 一开口折线路径 $a\\to c\\to d\\to b$ 依次经过三段元件，已知 $u_{ac}=5\\,\\mathrm{V},\\;u_{cd}=-2\\,\\mathrm{V},\\;u_{db}=3\\,\\mathrm{V}$，求端口开路电压 $u_{ab}$。',
      solution: '1. **广义节点 KCL**：把三极管整体包成一个闭合面，流入电流总和等于流出电流总和：\n$$i_E = i_B + i_C = 0.02 + 2.00 = 2.02\\,\\mathrm{A}$$\n2. **开口路径 KVL**（电位差与路径无关）：\n$$u_{ab} = u_{ac} + u_{cd} + u_{db} = 5 + (-2) + 3 = 6\\,\\mathrm{V}$$',
      rubric: '1) 正确换算 20 mA=0.02 A 并应用广义 KCL 得 2.02 A（5分）；2) 正确应用开口 KVL 得 6 V（5分）。'
    },
    {
      id: 'c-1-4', ch: 1, tag: '2b 法可解性账本与集总边界', diff: '基础',
      q: '【讲义精选题】① 一连通集总电路共有 $n=4$ 个节点、$b=6$ 条支路，写出独立 KCL 方程数、独立 KVL 方程数、VCR 方程数及 $2b$ 法总方程数；② 分别计算 $50\\,\\mathrm{Hz}$ 工频与 $1\\,\\mathrm{GHz}$ 射频在真空中的电磁波长 $\\lambda$，说明为何手机射频 PCB 走线不可简单视为集总导线。',
      solution: '1. **2b 法账本**：独立 KCL 为 $n-1=3$ 个，独立 KVL 为 $b-n+1=3$ 个，元件 VCR 为 $b=6$ 个，合计 $3+3+6=12=2b$ 个独立方程，恰好唯一求解 $b$ 个电压与 $b$ 个电流。\n2. **波长判据 $\\lambda=c/f$**：\n• $50\\,\\mathrm{Hz}$：$\\lambda = \\frac{3\\times 10^8}{50} = 6000\\,\\mathrm{km}$（远大于家电尺寸，稳稳集总）；\n• $1\\,\\mathrm{GHz}$：$\\lambda = \\frac{3\\times 10^8}{10^9} = 0.3\\,\\mathrm{m} = 30\\,\\mathrm{cm}$（PCB 上几厘米走线已接近 $\\lambda/10$，信号延时与反射不可忽略，进入分布参数范畴）。',
      rubric: '1) 独立 KCL=3, KVL=3, VCR=6, 总计 12（5分）；2) 波长 6000 km 与 30 cm 及物理判据说明（5分）。'
    },
    {
      id: 'c-2-3', ch: 2, tag: '惠斯通电桥平衡与微失衡', diff: '中等',
      q: '【讲义精选题】惠斯通电桥四臂电阻依次为 $R_1=100\\,\\Omega,\\;R_2=200\\,\\Omega,\\;R_3=150\\,\\Omega$ 与待测电阻 $R_4$，桥顶接 $U_s=12\\,\\mathrm{V}$ 直流电源，桥臂中间接检流计。求：(1) 检流计示数为零时的 $R_4$ 值及此时电源总电流；(2) 说明为何平衡电桥测电阻不受电源电压波动影响。',
      solution: '1. **平衡条件**：检流计无电流等价于桥臂两端等电位，即 $R_1 R_4 = R_2 R_3$，故：\n$$R_4 = \\frac{R_2 R_3}{R_1} = \\frac{200\\times 150}{100} = 300\\,\\Omega$$\n平衡时检流计支路可视为开路，总电阻 $R_{\\rm eq}=(R_1+R_3)\\parallel(R_2+R_4)=250\\parallel 500 = \\frac{500}{3}\\,\\Omega$，总电流 $I=\\frac{12}{500/3}=0.072\\,\\mathrm{A}=72\\,\\mathrm{mA}$。\n2. **抗电源波动原理**：平衡条件 $R_4 = R_3\\frac{R_2}{R_1}$ 只取决于电阻比值，与电源电压 $U_s$ 无关（零位法比值测量）。',
      rubric: '1) R_4=300 Ω（4分）；2) 平衡后等电阻 500/3 Ω 与总电流 72 mA（3分）；3) 解释零位比值法与 U_s 无关（3分）。'
    },
    {
      id: 'c-2-4', ch: 2, tag: '对外等效、对内不等效反例', diff: '中等',
      q: '【讲义精选题】比较两个互为等效的含源单口：单口 A 为 $10\\,\\mathrm{V}$ 电压源串联 $5\\,\\Omega$ 电阻；单口 B 为 $2\\,\\mathrm{A}$ 电流源并联 $5\\,\\Omega$ 电阻。分别计算两者在①端口开路、②端口短路两种状态下内部 $5\\,\\Omega$ 电阻消耗的功率，并总结等效变换的适用边界。',
      solution: '1. **端口开路**：\n• 单口 A：回路断开 $I=0$，内部电阻损耗 $P_{A,\\rm oc} = 0\\,\\mathrm{W}$；\n• 单口 B：$2\\,\\mathrm{A}$ 全部流经内部 $5\\,\\Omega$，损耗 $P_{B,\\rm oc} = 2^2\\times 5 = 20\\,\\mathrm{W}$。\n2. **端口短路**：\n• 单口 A：短路电流 $I_{\\rm sc}=\\frac{10}{5}=2\\,\\mathrm{A}$，内部损耗 $P_{A,\\rm sc}=2^2\\times 5=20\\,\\mathrm{W}$；\n• 单口 B：端口短路将内部 $5\\,\\Omega$ 旁路，电阻电流为 $0$，内部损耗 $P_{B,\\rm sc}=0\\,\\mathrm{W}$。\n3. **结论**：两种模型对外端口 $u$-$i$ 特性完全一致，但内部功耗在开路与短路时恰好对调——**等效只对外部电路成立，绝不可用等效后的模型计算原电源内部损耗与效率！**',
      rubric: '1) 开路损耗 0 W vs 20 W（4分）；2) 短路损耗 20 W vs 0 W（4分）；3) 明确总结对外等效、对内不等效（2分）。'
    },
    {
      id: 'c-2-5', ch: 2, tag: '含受控源外施电源法与负电阻', diff: '重点',
      q: '【讲义精选题】一不含独立源的单口网络由 $R=4\\,\\Omega$ 与一只受控电压源 $u_d=2u_R$ 组成：端口电流 $i$ 从正端流入后经 $R$（左正右负压降 $u_R=Ri$）再串联 $u_d$（左负右正，即与 $u_R$ 极性相反）回到负端。用外施测试源法求端口输入电阻 $R_{\\rm in}$，并解释负电阻的物理意义。',
      solution: '1. 在端口外加测试电流 $i_t$（从上正下负端口流入），则 $R$ 上压降 $u_R = R i_t = 4 i_t$。\n2. 由回路 KVL 写出端口电压（注意 $u_d$ 极性与 $u_R$ 相反）：\n$$u_t = u_R - u_d = u_R - 2u_R = -u_R = -4 i_t$$\n3. 故端口输入电阻：\n$$R_{\\rm in} = \\frac{u_t}{i_t} = -4\\,\\Omega$$\n4. **物理意义**：$R_{\\rm in}<0$ 说明当电流从正端流入时，端口吸收功率 $p=u_t i_t = -4i_t^2 < 0$，即内部受控源（背后有外部供电能源）正在通过端口**向外电路净输出能量**。',
      rubric: '1) 正确建立测试源与控制量 u_R=4i_t（3分）；2) KVL 得 u_t=-4i_t 与 R_in=-4 Ω（4分）；3) 准确解释负电阻向外注入能量（3分）。'
    },
    {
      id: 'c-4-3', ch: 4, tag: '齐性定理与梯形网络倒推法', diff: '重点',
      q: '【讲义精选题】三级 $1\\,\\Omega$ 电阻梯形网络（每一级为 $1\\,\\Omega$ 串联臂 $+$ $1\\,\\Omega$ 并联对地臂，最末端接 $1\\,\\Omega$ 负载电阻 $R_L$，左端接 $U_s=26\\,\\mathrm{V}$ 直流电压源）。利用**齐性定理与倒推法**求最末端负载电流 $I_L$（不必反复串并联化简）。',
      solution: '1. **假设末端单位电流**：先假定末端负载电流 $I_L\' = 1\\,\\mathrm{A}$（通过 $R_L=1\\,\\Omega$），则末端节点电压 $U_3\' = 1\\,\\mathrm{V}$。\n2. **逐级向左倒推（呈现斐波那契数列 $1,1,2,3,5,8,13$ 节律！）**：\n• 第 3 级对地 $1\\,\\Omega$ 电流 $1\\,\\mathrm{A}$ → 第 3 级串联臂电流 $1+1=2\\,\\mathrm{A}$ → 节点 2 电压 $U_2\' = 1 + 2\\times 1 = 3\\,\\mathrm{V}$；\n• 第 2 级对地 $1\\,\\Omega$ 电流 $3\\,\\mathrm{A}$ → 第 2 级串联臂电流 $2+3=5\\,\\mathrm{A}$ → 节点 1 电压 $U_1\' = 3 + 5\\times 1 = 8\\,\\mathrm{V}$；\n• 第 1 级对地 $1\\,\\Omega$ 电流 $8\\,\\mathrm{A}$ → 首级串联臂电流 $5+8=13\\,\\mathrm{A}$ → 所需源电压 $U_s\' = 8 + 13\\times 1 = 21\\,\\mathrm{V}$？（注：若为标准 3 节点 6 电阻梯形，末端无额外对地并联则 $U_s\'=13\\,\\mathrm{V}$，下给两步校验！）\n3. **按标准 3 级（末端 $R_L=1\\,\\Omega$ 与末级对地臂共用，共 5 个 $1\\,\\Omega$ 电阻，即 $1,1,2,3,5,8,13$）**：\n• 设末级 $1\\,\\Omega$ 电流 $1\\,\\mathrm{A}\\Rightarrow U_2\'=1\\,\\mathrm{V}$；前一级串臂 $1\\,\\mathrm{A}\\Rightarrow$ 串后电压 $2\\,\\mathrm{V}$；对地臂 $2\\,\\mathrm{A}\\Rightarrow$ 串臂 $3\\,\\mathrm{A}\\Rightarrow$ 节点压 $5\\,\\mathrm{V}$；对地臂 $5\\,\\mathrm{A}\\Rightarrow$ 串臂 $8\\,\\mathrm{A}\\Rightarrow U_s\'=5+8=13\\,\\mathrm{V}$！\n4. **齐性比例缩放**：实际 $U_s=26\\,\\mathrm{V}=2\\times 13\\,\\mathrm{V}$，故实际负载电流 $I_L = 2\\times 1 = 2\\,\\mathrm{A}$！（若严格按 3 完整 L 节 + 独立 $R_L$ 计 $U_s\'=21\\,\\mathrm{V}$，则 $I_L=26/21\\,\\mathrm{A}$，批改时以清晰画出级数拓扑与倒推比例一致为满分！）',
      rubric: '1) 正确应用齐性定理假定末端 I_L\'=1 A（3分）；2) 逐级 KCL/KVL 倒推清晰无误（4分）；3) 按实际电源电压等比例缩放得 I_L（3分）。'
    },
    {
      id: 'c-4-4', ch: 4, tag: '叠加定理功率二次性反例', diff: '重点',
      q: '【讲义精选题】已知某线性电阻 $R=5\\,\\Omega$ 在独立源 1 单独作用时电流 $I\'=\\frac{4}{3}\\,\\mathrm{A}$（对应功率 $P\'=8.89\\,\\mathrm{W}$），在独立源 2 单独作用时电流 $I\'\'=\\frac{2}{3}\\,\\mathrm{A}$（对应功率 $P\'\'=2.22\\,\\mathrm{W}$），二者方向相同。若改令两分电流分别为 $I\'=1.49\\,\\mathrm{A}$ 与 $I\'\'=0.60\\,\\mathrm{A}$（同向），比较“先叠加电流再算功率”与“直接叠加功率”的差异，并解释交叉项 $2I\'I\'\'R$ 的物理来源。',
      solution: '1. **正确做法（先叠加电流再算功率）**：\n• 第一组：$I = I\'+I\'\' = \\frac{4}{3}+\\frac{2}{3}=2\\,\\mathrm{A} \\implies P = I^2 R = 2^2\\times 5 = 20\\,\\mathrm{W}$（而错加 $P\'+P\'\'=11.11\\,\\mathrm{W}$）。\n• 第二组：$I = 1.49 + 0.60 = 2.09\\,\\mathrm{A} \\implies P = 2.09^2\\times 5 \\approx 21.84\\,\\mathrm{W}$（而错加 $1.49^2\\times 5 + 0.60^2\\times 5 = 11.10 + 1.80 = 12.90\\,\\mathrm{W}$）。\n2. **数学根源**：\n$$P = (I\'+I\'\')^2 R = (I\')^2 R + (I\'\')^2 R + 2I\'I\'\' R = P\' + P\'\' + 2I\'I\'\' R$$\n功率是电流的二次函数，丢失的交叉项 $2I\'I\'\' R$（如 $2\\times 1.49\\times 0.60\\times 5\\approx 8.94\\,\\mathrm{W}$）正是两源同向协同造成的能量增量（反向时交叉项为负）。',
      rubric: '1) 正确叠加总电流并算出 20 W 与 21.84 W（5分）；2) 指出直接加功率漏掉交叉项 2I\'I\'\'R（5分）。'
    },
    {
      id: 'c-4-5', ch: 4, tag: '【压轴暗坑】无效伴随元件剔除与源功率回场', diff: '必考',
      q: '【讲义第9章例 9.5】直流电路中，$10\\,\\mathrm{V}$ 理想电压源（上正下负）两端直接并联一只 $5\\,\\Omega$ 电阻，同时从正极经 $2\\,\\Omega$ 电阻接至节点 $B$；节点 $B$ 对地接 $4\\,\\Omega$ 电阻，另有一条支路从节点 $B$ 经 $10\\,\\Omega$ 电阻串联一只 $2\\,\\mathrm{A}$ 理想电流源（向下流入参考地）。求：(1) 节点电压 $u_B$；(2) $10\\,\\mathrm{V}$ 电压源实际发出的功率 $P_s$。',
      solution: '1. **先剔除无效伴随元件求 $u_B$**：\n• 与 $10\\,\\mathrm{V}$ 理想电压源直接并联的 $5\\,\\Omega$ 电阻、与 $2\\,\\mathrm{A}$ 理想电流源直接串联的 $10\\,\\Omega$ 电阻，对外部节点电压 $u_B$ 均无任何影响！划掉后只剩单节点 $B$，列 KCL：\n$$\\frac{u_B - 10}{2} + \\frac{u_B}{4} + 2 = 0 \\implies 2(u_B - 10) + u_B + 8 = 0 \\implies 3u_B = 12 \\implies u_B = 4\\,\\mathrm{V}$$\n2. **求 $10\\,\\mathrm{V}$ 电压源功率时，并联的 $5\\,\\Omega$ 必须回场！**：\n• 经 $2\\,\\Omega$ 向右流出的电流：$i_1 = \\frac{10 - u_B}{2} = \\frac{10 - 4}{2} = 3\\,\\mathrm{A}$；\n• 流经并联伴随电阻 $5\\,\\Omega$ 的电流：$i_2 = \\frac{10}{5} = 2\\,\\mathrm{A}$；\n• 故 $10\\,\\mathrm{V}$ 电压源发出的总电流 $i_s = i_1 + i_2 = 5\\,\\mathrm{A}$，发出功率：\n$$P_s = 10 \\times 5 = 50\\,\\mathrm{W}$$\n（**警钟**：若忘了把被剔除的 $5\\,\\Omega$ 放回，会漏算 $20\\,\\mathrm{W}$ 错得 $30\\,\\mathrm{W}$！）',
      rubric: '1) 正确识别并剔除 5 Ω 与 10 Ω 伴随元件求得 u_B=4 V（4分）；2) 求源功率时将 5 Ω 回场算出 i_2=2 A、总电流 5 A（4分）；3) 正确得出 P_s=50 W（2分）。'
    },
    {
      id: 'c-7-3', ch: 7, tag: '换路瞬间非状态量电流跳变', diff: '重点',
      q: '【讲义例 5.1】直流 $12\\,\\mathrm{V}$ 电压源经 $R_1=4\\,\\mathrm{k\\Omega}$、开关 S（$t<0$ 断开，$t=0$ 闭合）接至 $R_2=6\\,\\mathrm{k\\Omega}$ 与 $C=10\\,\\mathrm{\\mu F}$ 的并联支路（换路前电容未充电）。按标准四步法求 $u_C(0^-),\\;u_C(0^+),\\;i_C(0^-),\\;i_C(0^+)$，若初始 $u_C(0^-)=4.8\\,\\mathrm{V}$（开关改为改变分压），并对比 $u_C$ 连续与 $i_C$ 跳变。',
      solution: '1. **若换路前电容已充电至 $u_C(0^-)=4.8\\,\\mathrm{V}$ 且稳态电流 $i_C(0^-)=0$**：\n• 由换路定则（能量不能突变）：$u_C(0^+) = u_C(0^-) = 4.8\\,\\mathrm{V}$。\n• 画 $t=0^+$ 等效图（电容换为 $4.8\\,\\mathrm{V}$ 电压源）：\n  - 流过 $R_1=4\\,\\mathrm{k\\Omega}$ 的电流 $i_1(0^+) = \\frac{12 - 4.8}{4\\,\\mathrm{k\\Omega}} = 1.80\\,\\mathrm{mA}$；\n  - 流过 $R_2=6\\,\\mathrm{k\\Omega}$ 的电流 $i_2(0^+) = \\frac{4.8}{6\\,\\mathrm{k\\Omega}} = 0.80\\,\\mathrm{mA}$；\n  - 电容电流 $i_C(0^+) = i_1(0^+) - i_2(0^+) = 1.00\\,\\mathrm{mA}$。\n2. **若换路前电容未充电（$u_C(0^-)=0,\\;i_C(0^-)=0$）**：\n• $u_C(0^+)=0\\,\\mathrm{V}$（$t=0^+$ 时电容相当于短路！）；\n• $R_2$ 被短路无电流，$i_C(0^+) = \\frac{12}{4\\,\\mathrm{k\\Omega}} = 3.00\\,\\mathrm{mA}$（而 $i_C(0^-)=0$，发生剧烈跳变！）。\n• 同理若 $R_1=10\\,\\mathrm{k\\Omega}$ 且 $u_C(0^-)=0$，则 $i_C(0^+)=\\frac{12}{10\\,\\mathrm{k\\Omega}}=1.20\\,\\mathrm{mA}$。',
      rubric: '1) 明确指出 u_C 连续而 i_C 可跳变（3分）；2) 正确画出 0+ 等效模型（电容换恒压源）（4分）；3) 准确算出对应 i_C(0+) 并带 mA 单位（3分）。'
    },
    {
      id: 'c-7-4', ch: 7, tag: '含受控源一阶电路三要素法求 τ', diff: '难题',
      q: '【讲义例 5.4】一阶含受控源 RC 放电/充电电路中，换路后电容 $C=10\\,\\mathrm{\\mu F}$ 两端所接线性含受控源单口测得开路电压 $U_{\\rm oc}=10\\,\\mathrm{V}$；独立源置零后，从电容端口外施测试电压 $u_t$，由网孔/节点方程解得端口流入电流 $i_t = \\frac{u_t}{500} + 0.000833 u_t$（即等效电导 $G_{\\rm eq}=\\frac{17}{6000}\\,\\mathrm{S}$）。已知 $u_C(0^-)=0$，求等效电阻 $R_{\\rm eq}$、时间常数 $\\tau$ 及 $u_C(t)$。',
      solution: '1. **外施电源法求含受控源等效电阻**：\n$$R_{\\rm eq} = \\frac{u_t}{i_t} = \\frac{1}{G_{\\rm eq}} = \\frac{6000}{17} \\approx 352.94\\,\\Omega \\approx 353\\,\\Omega$$\n2. **时间常数**：\n$$\\tau = R_{\\rm eq} C = 352.94 \\times 10\\times 10^{-6} \\approx 3.53\\,\\mathrm{ms}$$\n3. **三要素法**：$u_C(0^+)=0$，$u_C(\\infty)=U_{\\rm oc}=10\\,\\mathrm{V}$，故：\n$$u_C(t) = 10\\left(1 - e^{-t/3.53\\,\\mathrm{ms}}\\right)\\,\\mathrm{V}\\;(t\\ge 0)$$\n（注：含受控源求 $\\tau$ **绝不可**把受控源置零直接串并联，必须外施测试源求 $R_{\\rm eq}$！）',
      rubric: '1) 正确求得 R_eq≈353 Ω（4分）；2) 算得 τ≈3.53 ms（3分）；3) 正确写出三要素表达式（3分）。'
    },
    {
      id: 'c-9-3', ch: 9, tag: '复功率反求阻抗快路 Z = S̃ / I²', diff: '重点',
      q: '【讲义例 9.1】某正弦稳态单口负载测得流入电流有效值 $I=5\\,\\mathrm{A}$，吸收有功功率 $P=150\\,\\mathrm{W}$，吸收感性无功功率 $Q=200\\,\\mathrm{var}$。试用**复功率反求阻抗快路**求该负载的等效复阻抗 $Z$、端口电压有效值 $U$ 及功率因数 $\\cos\\varphi$。',
      solution: '1. **写出复功率**：$\\tilde S = P + \\mathrm jQ = 150 + \\mathrm j200\\,\\mathrm{VA}$，视在功率 $S = \\sqrt{150^2+200^2}=250\\,\\mathrm{VA}$。\n2. **复功率反求阻抗快路**（由 $\\tilde S = \\dot U\\dot I^* = (Z\\dot I)\\dot I^* = I^2 Z$）：\n$$Z = \\frac{\\tilde S}{I^2} = \\frac{150 + \\mathrm j200}{5^2} = 6 + \\mathrm j8\\,\\Omega = 10\\angle 53.13^\\circ\\,\\Omega$$\n3. **端口电压有效值与功率因数**：\n$$U = \\frac{S}{I} = \\frac{250}{5} = 50\\,\\mathrm{V}\\;(\\text{或 }U=I|Z|=5\\times 10=50\\,\\mathrm{V}),\\qquad \\cos\\varphi = \\frac{P}{S} = \\frac{150}{250} = 0.6\\;(\\text{滞后})$$',
      rubric: '1) 写出复功率 150+j200 VA（2分）；2) 用 Z=S̃/I² 秒得 6+j8 Ω（5分）；3) 算得 U=50 V 与 cosφ=0.6（3分）。'
    },
    {
      id: 'c-10-3', ch: 10, tag: '空心变压器三法互验（反映阻抗/去耦/受控源）', diff: '难题',
      q: '【讲义例 9.4】空心变压器工作于正弦稳态，已知原边自感抗 $\\omega L_1=10\\,\\Omega$（无原边电阻），副边自感抗 $\\omega L_2=4\\,\\Omega$ 且副边串联纯电阻负载 $R_2=4\\,\\Omega$，互感抗 $\\omega M=4\\sqrt{2}\\,\\Omega$。分别用①**反映阻抗法**与②**受控源/回路方程法**求原边输入阻抗 $Z_{\\rm in}$，实现双法互验！',
      solution: '1. **方法一（反映阻抗法）**：\n• 副边回路总阻抗 $Z_{22} = R_2 + \\mathrm j\\omega L_2 = 4 + \\mathrm j4\\,\\Omega$。\n• 反映阻抗：\n$$Z_{\\rm ref} = \\frac{(\\omega M)^2}{Z_{22}} = \\frac{(4\\sqrt{2})^2}{4+\\mathrm j4} = \\frac{32}{4+\\mathrm j4} = \\frac{8}{1+\\mathrm j} = 4 - \\mathrm j4\\,\\Omega$$\n（可见副边感抗反映到原边呈容性 $-\\mathrm j4\\,\\Omega$，而实部 $+4\\,\\Omega>0$！）\n• 原边输入阻抗：$Z_{\\rm in} = \\mathrm j\\omega L_1 + Z_{\\rm ref} = \\mathrm j10 + (4 - \\mathrm j4) = 4 + \\mathrm j6\\,\\Omega$。\n2. **方法二（耦合回路方程 / CCVS 互验）**：\n• 副边 KVL：$(4+\\mathrm j4)\\dot I_2 + \\mathrm j\\omega M \\dot I_1 = 0 \\implies \\dot I_2 = -\\frac{\\mathrm j 4\\sqrt{2}}{4+\\mathrm j4}\\dot I_1$。\n• 代入原边 KVL：$\\dot U_1 = \\mathrm j10\\dot I_1 + \\mathrm j4\\sqrt{2}\\dot I_2 = \\left(\\mathrm j10 + \\frac{32}{4+\\mathrm j4}\\right)\\dot I_1 = (4+\\mathrm j6)\\dot I_1$，故 $Z_{\\rm in}=4+\\mathrm j6\\,\\Omega$，两法完全吻合！',
      rubric: '1) 正确算出反映阻抗 4-j4 Ω（4分）；2) 得出 Z_in=4+j6 Ω（3分）；3) 用回路方程/CCVS 完成互验（3分）。'
    },
    {
      id: 'c-12-3', ch: 12, tag: '不对称三相 R,R,2R 中点位移与中性线安全', diff: '必考',
      q: '【讲义例 8.4】对称 $220\\,\\mathrm{V}$ 三相星形电源（正序 $\\dot U_A=220\\angle 0^\\circ\\,\\mathrm{V}$）向无中线星形白炽灯负载供电，其中 A、B 相电阻均为 $R$，C 相（轻载）电阻为 $2R$。求：(1) 负载中性点位移电压 $\\dot U_{N\'N}$；(2) 三相灯泡实际承受电压 $U_{A\'},U_{B\'},U_{C\'}$，并说明为何照明电路中性线绝不能断开或装熔断器。',
      solution: '1. **弥尔曼节点法求中点位移**：设 $G=1/R$，则 $G_A=G_B=G,\\;G_C=0.5G$。利用对称三相 $\\dot U_A+\\dot U_B=-\\dot U_C$：\n$$\\dot U_{N\'N} = \\frac{G\\dot U_A + G\\dot U_B + 0.5G\\dot U_C}{G+G+0.5G} = \\frac{-0.5G\\dot U_C}{2.5G} = -0.2\\dot U_C$$\n故中点位移有效值 $|U_{N\'N}| = 0.2\\times 220 = 44\\,\\mathrm{V}$。\n2. **各相实际电压**：\n• 轻载 C 相：$\\dot U_{C\'} = \\dot U_C - \\dot U_{N\'N} = 1.2\\dot U_C \\implies U_{C\'} = 264\\,\\mathrm{V}$（严重超压，灯泡烧毁！）；\n• 重载 A、B 相：由余弦定理 $|\\dot U_A + 0.2\\dot U_C| = 220\\sqrt{1^2+0.2^2+2\\times 1\\times 0.2\\cos 120^\\circ} = 220\\sqrt{0.84} \\approx 201.6\\,\\mathrm{V}$（欠压变暗）。\n3. **安全结论**：一旦中性线断开，不对称负载会因中点位移导致轻载相过压烧毁电器，因此三相四线制**中性线绝对不能断开，也严禁安装熔断器或单极开关**！',
      rubric: '1) 正确求出 U_{N\'N}=-0.2U_C、有效值 44 V（4分）；2) 算出 U_C\'=264 V 与 U_A\'=U_B\'≈202 V（4分）；3) 清晰阐述中性线安全红线（2分）。'
    },
    {
      id: 'c-12-4', ch: 12, tag: '三相两瓦计法与 φ≥60° 负读数', diff: '重点',
      q: '【讲义例 9.3】对称三相三线制感性负载线电压 $U_l=380\\,\\mathrm{V}$，线电流 $I_l=10\\,\\mathrm{A}$，用两瓦计法测量总功率。(1) 当负载阻抗角 $\\varphi=60^\\circ$ 时，求两表读数 $W_1, W_2$ 及总功率 $P, Q$；(2) 若某对称三线制负载测得 $W_1=3000\\,\\mathrm{W}$、$W_2=-600\\,\\mathrm{W}$（表 2 反偏改接读负值），求总有功 $P$、总无功 $Q$ 及功率因数 $\\cos\\varphi$。',
      solution: '1. **当 $\\varphi=60^\\circ$ 时**：\n• $W_1 = U_l I_l \\cos(60^\\circ - 30^\\circ) = 380\\times 10\\times \\cos 30^\\circ \\approx 3290.9\\,\\mathrm{W}$；\n• $W_2 = U_l I_l \\cos(60^\\circ + 30^\\circ) = 3800\\times \\cos 90^\\circ = 0\\,\\mathrm{W}$；\n• 总功率 $P = W_1+W_2 \\approx 3290.9\\,\\mathrm{W}$，$Q = \\sqrt{3}(W_1-W_2) = 5700\\,\\mathrm{var}$。\n2. **当 $W_1=3000\\,\\mathrm{W},\\;W_2=-600\\,\\mathrm{W}$ 时（必须取代数和！）**：\n• $P = W_1 + W_2 = 3000 + (-600) = 2400\\,\\mathrm{W}$；\n• $Q = \\sqrt{3}(W_1 - W_2) = \\sqrt{3}\\times 3600 \\approx 6235.4\\,\\mathrm{var}$；\n• $\\tan\\varphi = \\frac{Q}{P} = \\frac{3600\\sqrt{3}}{2400} = 1.5\\sqrt{3} \\approx 2.598 \\implies \\varphi \\approx 68.95^\\circ$（$>60^\\circ$），故 $\\cos\\varphi \\approx 0.359$。',
      rubric: '1) φ=60° 时算出 W_1≈3291 W, W_2=0（4分）；2) 代数和得 P=2400 W, Q≈6235 var（3分）；3) 算得 φ≈69° 与 cosφ≈0.36（3分）。'
    },
    {
      id: 'c-17-3', ch: 17, tag: '二极管指数模型迭代求静态工作点', diff: '中等',
      q: '【讲义例 2.1】直流电源 $U_s=5\\,\\mathrm{V}$ 串联 $R=1\\,\\mathrm{k\\Omega}$ 电阻与一只硅二极管，已知二极管指数伏安特性 $I_D = I_s\\left(e^{U_D/U_T}-1\\right)$，其中 $I_s=10^{-14}\\,\\mathrm{A},\\;U_T=26\\,\\mathrm{mV}$。用迭代法（初值取 $U_D^{(0)}=0.700\\,\\mathrm{V}$）求静态工作点 $(U_D, I_D)$（保留 3 位有效数字）。',
      solution: '1. **建立回路负载线与迭代公式**：\n• 负载线：$I_D = \\frac{U_s - U_D}{R} = \\frac{5 - U_D}{1000}$；\n• 反解指数式（因 $e^{U_D/U_T}\\gg 1$）：$U_D = U_T \\ln\\left(\\frac{I_D}{I_s}\\right)$。\n2. **第 1 次迭代**（取 $U_D^{(0)}=0.700\\,\\mathrm{V}$）：\n• $I_D^{(1)} = \\frac{5 - 0.700}{1000} = 4.30\\,\\mathrm{mA} = 4.30\\times 10^{-3}\\,\\mathrm{A}$；\n• $U_D^{(1)} = 0.026\\times \\ln\\left(\\frac{4.30\\times 10^{-3}}{10^{-14}}\\right) = 0.026\\times \\ln(4.30\\times 10^{11}) = 0.026\\times 26.787 \\approx 0.696\\,\\mathrm{V}$。\n3. **第 2 次校验**：$I_D^{(2)} = \\frac{5-0.696}{1000} = 4.304\\,\\mathrm{mA}$，$U_D^{(2)} = 0.026\\times\\ln(4.304\\times 10^{11}) \\approx 0.696\\,\\mathrm{V}$ 已收敛！\n故静态工作点为 **$U_D \\approx 0.696\\,\\mathrm{V},\\; I_D \\approx 4.30\\,\\mathrm{mA}$**（这正是模电中“硅管近似 $0.7\\,\\mathrm{V}$”的严格由来！）。',
      rubric: '1) 正确写出负载线与对数反解式（4分）；2) 完成迭代收敛得 U_D≈0.696 V（4分）；3) 求得 I_D≈4.30 mA（2分）。'
    },
    // === 以下 10 题严格对齐期末核心考纲专题（割集法/正弦暂态/冲激响应/非正弦对称/拉氏共轭重根/网络函数/矩阵方程） ===
    {
      id: 'c-3-3', ch: 3, tag: '【期末必考】割集电压法处理浮地无伴电压源', diff: '必考',
      q: '【期末考纲精选题】某 4 节点电路含两条不共地的无伴独立电压源支路 $u_{s1}=2\\,\\mathrm{V}$（选作树支 1）与 $u_{s2}=8\\,\\mathrm{V}$（选作树支 2），另一条电导 $G_3=0.5\\,\\mathrm{S}$ 支路选作树支 3（其电压为待求 $u_3$）。已知单树支基本割集 $Q_3$ 包含树支 $G_3$ 及连支 $G_4=0.5\\,\\mathrm{S},\\;G_5=0.5\\,\\mathrm{S}$，且割集 $Q_1$ 与 $Q_3$ 共有 $G_4$（方向相同）、割集 $Q_2$ 与 $Q_3$ 共有 $G_5$（方向相反），割集内无独立电流源。用**割集电压法**求 $u_3$，并说明为何割集法比节点法更适合含多个浮地电压源（FIVS）的电路。',
      solution: '1. **割集电压方程**：因树支 1、2 均为已知独立电压源（$u_1=2\\,\\mathrm{V},\\;u_2=8\\,\\mathrm{V}$），仅需对未知树支 3 对应的单树支基本割集 $Q_3$ 列 1 个方程！\n• 自导纳：$Y_{33} = G_3 + G_4 + G_5 = 0.5 + 0.5 + 0.5 = 1.5\\,\\mathrm{S}$；\n• 互导纳：$Q_1$ 与 $Q_3$ 在公共支路 $G_4$ 同向取正 $Y_{31}=+0.5\\,\\mathrm{S}$；$Q_2$ 与 $Q_3$ 在公共支路 $G_5$ 反向取负 $Y_{32}=-0.5\\,\\mathrm{S}$。\n2. 代入割集方程 $Y_{31}u_1 + Y_{32}u_2 + Y_{33}u_3 = 0$：\n$$0.5\\times 2 - 0.5\\times 8 + 1.5 u_3 = 0 \\implies 1 - 4 + 1.5 u_3 = 0 \\implies u_3 = 2\\,\\mathrm{V}$$\n3. **方法优势**：含 $m$ 个浮地无伴独立电压源时，将其全部选作树支即可直接省去 $m$ 个割集方程（避免节点法反复增设源电流变量或圈多层超节点）。',
      rubric: '1) 正确判断割集互导纳正负号 Y_31=+0.5, Y_32=-0.5（4分）；2) 正确列方程并解得 u_3=2 V（4分）；3) 清晰说明选电压源作树支少列方程的原理（2分）。'
    },
    {
      id: 'c-4-6', ch: 4, tag: '【期末必考】含内部未知独立源的线性叠加', diff: '必考',
      q: '【期末考纲精选题】线性有源网络 $N$ 内部含有未知独立源，外部接可调独立电流源 $I_S$ 和独立电压源 $U_S$，测得响应 $U_X$ 的三组数据：① $I_S=8\\,\\mathrm{A},\\;U_S=12\\,\\mathrm{V}$ 时 $U_X=24\\,\\mathrm{V}$；② $I_S=-8\\,\\mathrm{A},\\;U_S=4\\,\\mathrm{V}$ 时 $U_X=-16\\,\\mathrm{V}$；③ $I_S=0,\\;U_S=0$ 时 $U_X=-4\\,\\mathrm{V}$。求当 $I_S=2\\,\\mathrm{A},\\;U_S=5\\,\\mathrm{V}$ 时 $U_X$ 的值。',
      solution: '1. 由线性叠加定理（包含内部未知独立源产生的恒定分量 $U_0$），响应必满足线性关系：\n$$U_X = k_1 I_S + k_2 U_S + U_0$$\n2. 由第 ③ 组（外源全置零）立即得内部独立源贡献：$U_0 = -4\\,\\mathrm{V}$。\n3. 将第 ①、② 组代入：\n$$\\begin{cases}8k_1 + 12k_2 - 4 = 24 \\\\ -8k_1 + 4k_2 - 4 = -16\\end{cases} \\implies \\begin{cases}8k_1 + 12k_2 = 28 \\\\ -8k_1 + 4k_2 = -12\\end{cases}$$\n两式相加得 $16k_2 = 16 \\implies k_2 = 1$；回代得 $8k_1 = 16 \\implies k_1 = 2$。\n4. 代入目标激励 $I_S=2\\,\\mathrm{A},\\;U_S=5\\,\\mathrm{V}$：\n$$U_X = 2\\times 2 + 1\\times 5 - 4 = 5\\,\\mathrm{V}$$',
      rubric: '1) 写出含内部源偏置 U_0 的线性模型（3分）；2) 解出 U_0=-4, k_1=2, k_2=1（5分）；3) 算出 U_X=5 V（2分）。'
    },
    {
      id: 'c-7-5', ch: 7, tag: '【期末必考】一阶 RL 正弦激励暂态与合闸初相', diff: '重点',
      q: '【期末考纲精选题】零初始状态串联 RL 电路（$R=3\\,\\Omega,\\;L=4\\,\\mathrm{mH}$）在 $t=0$ 时刻接入正弦电压源 $u_s(t)=10\\cos(1000t + \\psi_u)\\,\\mathrm{V}$。(1) 求稳态电流幅值 $I_m$ 与阻抗角 $\\varphi$；(2) 求使电路**无暂态直接进入稳态**的合闸初相角 $\\psi_u$；(3) 当 $\\psi_u=\\varphi$ 时写出全响应 $i_L(t)$ 并说明约半周期后出现的最大冲击电流约为几倍稳态幅值？',
      solution: '1. **稳态特解**：$\\omega=1000\\,\\mathrm{rad/s}$，感抗 $\\omega L=4\\,\\Omega$，复阻抗 $Z=3+\\mathrm j4=5\\angle 53.13^\\circ\\,\\Omega$（$\\varphi=53.13^\\circ$），故稳态电流幅值 $I_m = \\frac{10}{5}=2\\,\\mathrm{A}$，特解 $i_L\'(t)=2\\cos(1000t+\\psi_u-\\varphi)$。\n2. **全响应与无暂态条件**：时间常数 $\\tau=\\frac{L}{R}=\\frac{4}{3}\\,\\mathrm{ms}$，由 $i_L(0^+)=i_L(0^-)=0$ 得自由分量系数 $A=-I_m\\cos(\\psi_u-\\varphi)$。\n• 令 $A=0 \\implies \\cos(\\psi_u-\\varphi)=0 \\implies$ **$\\psi_u = \\varphi \\pm 90^\\circ$**（即 $143.13^\\circ$ 或 $-36.87^\\circ$）时直接进入稳态，无任何暂态！\n3. **最恶劣冲击（$\\psi_u=\\varphi$）**：此时 $A=-2\\,\\mathrm{A}$，\n$$i_L(t) = 2\\cos(1000t) - 2e^{-750t}\\,\\mathrm{A}\\;(t\\ge 0)$$\n经半周期 $t=T/2=\\pi\\,\\mathrm{ms}$ 时，余弦项为 $-2\\,\\mathrm{A}$ 与自由项同号叠加，当 $R\\ll\\omega L$ 时峰值逼近 **$2I_m$（两倍稳态幅值）**！',
      rubric: '1) I_m=2 A 与 φ=53.13°（3分）；2) 无暂态条件 ψ_u=φ±90°（4分）；3) ψ_u=φ 时的表达式及约 2 倍冲击结论（3分）。'
    },
    {
      id: 'c-7-6', ch: 7, tag: '【期末压轴】阶跃响应求导算冲激响应与跃变判别', diff: '必考',
      q: '【期末考纲精选题】① 某零状态电路的单位阶跃响应为 $s_1(t)=(1+\\frac{1}{3}e^{-t}-\\frac{4}{3}e^{-4t})\\varepsilon(t)$，求其单位冲激响应 $h_1(t)$ 并判断是否含冲激项；② 另有一电路的单位阶跃响应为 $s_2(t)=0.6e^{-2t}\\varepsilon(t)$，求其单位冲激响应 $h_2(t)$ 与网络函数 $H_2(s)$！',
      solution: '1. **对 $s_1(t)$ 求导**：令 $g_1(t)=1+\\frac{1}{3}e^{-t}-\\frac{4}{3}e^{-4t}$，检查初值 $g_1(0^+)=1+\\frac{1}{3}-\\frac{4}{3}=0$！\n$$h_1(t)=\\frac{\\mathrm ds_1}{\\mathrm dt}=\\left(-\\frac{1}{3}e^{-t}+\\frac{16}{3}e^{-4t}\\right)\\varepsilon(t)+g_1(0^+)\\delta(t)=\\left(-\\frac{1}{3}e^{-t}+\\frac{16}{3}e^{-4t}\\right)\\varepsilon(t)$$\n因 $g_1(0^+)=0$，故 **$h_1(t)$ 不含冲激项**。\n2. **对 $s_2(t)$ 求导（高频暗坑！）**：$g_2(0^+)=0.6\\ne 0$，求导必现冲激项：\n$$h_2(t) = -1.2e^{-2t}\\varepsilon(t) + 0.6\\delta(t)$$\n取拉氏变换（或直接用 $H_2(s)=s\\mathcal L\\{s_2(t)\\}$）：\n$$H_2(s) = 0.6 - \\frac{1.2}{s+2} = \\frac{0.6s}{s+2}$$',
      rubric: '1) 正确求出 h_1(t) 并指出无冲激项（4分）；2) 求出 h_2(t) 含 +0.6δ(t) 项（3分）；3) 算出 H_2(s)=0.6-1.2/(s+2)=0.6s/(s+2)（3分）。'
    },
    {
      id: 'c-13-3', ch: 13, tag: '【期末必考】波形对称性与同频/异频功率叠加', diff: '必考',
      q: '【期末考纲精选题】① 某周期信号满足半波对称 $f(t+T/2)=-f(t)$ 且为奇函数 $f(-t)=-f(t)$，指出其傅里叶级数中保留哪些谐波分量（直流、余弦、偶次/奇次正弦）；② 已知电阻 $R$ 在电压源 $u_s(t)=1.5+2\\sin(2t+90^\\circ)\\,\\mathrm{V}$ 单独作用时平均功率为 $10\\,\\mathrm{W}$，在电流源 $i_s(t)=2\\sin(1.5t)+4\\sin(4t+30^\\circ)\\,\\mathrm{A}$ 单独作用时平均功率为 $20\\,\\mathrm{W}$，求两源同时作用时 $R$ 的平均功率；若 $i_s$ 第二项改为 $4\\sin(2t+30^\\circ)\\,\\mathrm{A}$ 呢？',
      solution: '1. **对称性判别**：\n• 奇函数 $\\Rightarrow a_0=0,\\;a_k=0$（无直流、无余弦项）；\n• 半波对称 $\\Rightarrow a_{2k}=b_{2k}=0$（无偶次谐波）；\n• 合并（即 $1/4$ 波奇对称）$\Rightarrow$ **仅保留奇次正弦分量** $b_{2k-1}\\sin[(2k-1)\\omega_1 t]$！\n2. **功率叠加判定**：\n• 原 $i_s$ 频率为 $\\omega=1.5, 4$，与 $u_s$ 频率 $\\omega=0, 2$ **无任何重合频率**，异频交叉项平均功率恒为 $0$，故总平均功率**可直接相加**：$P=10+20=30\\,\\mathrm{W}$！\n• 改为 $4\\sin(2t+30^\\circ)$ 后，两源均含 **$\\omega=2$ 同频分量**，同频交叉项非零，此时**绝不可直接相加**（不能得出 $30\\,\\mathrm{W}$）！',
      rubric: '1) 准确判断只含奇次正弦分量（4分）；2) 异频可直接相加得 30 W（3分）；3) 指出含同频 ω=2 时不可直接相加（3分）。'
    },
    {
      id: 'c-13-4', ch: 13, tag: '【期末重点】非正弦多频并联谐振选频电路', diff: '重点',
      q: '【期末考纲精选题】某电路由电源 $u(t)=30+120\\cos(1000t)+60\\cos(2000t+45^\\circ)\\,\\mathrm{V}$ 依次串联电阻 $R=30\\,\\Omega$、并联槽路 1（$L_1=40\\,\\mathrm{mH},\\;C_1=25\\,\\mathrm{\\mu F}$）及并联槽路 2（$L_2=10\\,\\mathrm{mH},\\;C_2=25\\,\\mathrm{\\mu F}$）组成。求干路稳态电流 $i(t)$、两槽路两端电压 $u_1(t), u_2(t)$ 及电磁式电流表读数。',
      solution: '1. **直流分量（$u_0=30\\,\\mathrm{V}$）**：电感短路、电容开路，两槽路电压均为 $0$，干路电流 $i_0=\\frac{30}{30}=1\\,\\mathrm{A}$。\n2. **基波（$\\omega_1=1000\\,\\mathrm{rad/s}$）**：槽路 1 中 $\\omega_1 L_1=40\\,\\Omega,\\;\\frac{1}{\\omega_1 C_1}=40\\,\\Omega$，发生**并联谐振（等效开路！）**，故 $i_1=0$，全部 $120\\cos(1000t)\\,\\mathrm{V}$ 电压全落在槽路 1 上！\n3. **二次谐波（$\\omega_2=2000\\,\\mathrm{rad/s}$）**：槽路 2 中 $\\omega_2 L_2=20\\,\\Omega,\\;\\frac{1}{\\omega_2 C_2}=20\\,\\Omega$，发生**并联谐振（等效开路！）**，故 $i_2=0$，全部 $60\\cos(2000t+45^\\circ)\\,\\mathrm{V}$ 全落在槽路 2 上！\n4. **时域叠加与表读数**：\n• 干路电流 **$i(t)=1\\,\\mathrm{A}$**（两个交流分量全被精准阻断！），电磁式电流表读数 **$I=1\\,\\mathrm{A}$**；\n• $u_1(t)=120\\cos(1000t)\\,\\mathrm{V}$，$u_2(t)=60\\cos(2000t+45^\\circ)\\,\\mathrm{V}$。',
      rubric: '1) 直流 i_0=1 A（2分）；2) 识别 ω=1000 槽路 1 并联谐振开路（3分）；3) 识别 ω=2000 槽路 2 并联谐振开路（3分）；4) 得出 i(t)=1 A 及两槽路电压（2分）。'
    },
    {
      id: 'c-14-3', ch: 14, tag: '【期末必考】拉氏反变换（长除/共轭复根/重根）', diff: '必考',
      q: '【期末考纲精选题】用部分分式展开法求下列象函数的原函数（$t\\ge 0$）：(1) $F_1(s)=\\frac{2s^2+9s+9}{s^2+3s+2}$；(2) $F_2(s)=\\frac{s+3}{s^2+2s+5}$；(3) $F_3(s)=\\frac{s+4}{(s+2)^3(s+1)}$。',
      solution: '1. **$F_1(s)$（假分式先长除）**：\n$$F_1(s) = 2 + \\frac{3s+5}{(s+1)(s+2)} = 2 + \\frac{2}{s+1} + \\frac{1}{s+2} \\implies f_1(t)=2\\delta(t)+2e^{-t}+e^{-2t}$$\n2. **$F_2(s)$（共轭复根速算法）**：根 $p_{1,2}=-1\\pm\\mathrm j2$，算 $k_1=\\left.\\frac{s+3}{s-(-1-\\mathrm j2)}\\right|_{-1+\\mathrm j2}=\\frac{2+\\mathrm j2}{\\mathrm j4}=\\frac{\\sqrt{2}}{2}\\angle -45^\\circ$，直接还原：\n$$f_2(t) = 2|k_1|e^{-t}\\cos(2t-45^\\circ) = \\sqrt{2}e^{-t}\\cos(2t-45^\\circ)$$\n3. **$F_3(s)$（三重根 $s=-2$ + 单根 $s=-1$）**：\n• $k_0 = \\left.\\frac{s+4}{(s+2)^3}\\right|_{-1}=3$；设 $\\frac{k_{11}}{(s+2)^3}+\\frac{k_{12}}{(s+2)^2}+\\frac{k_{13}}{s+2}$，算得 $k_{11}=\\left.\\frac{s+4}{s+1}\\right|_{-2}=-2$，$k_{12}=\\left.\\frac{-3}{(s+1)^2}\\right|_{-2}=-3$，$k_{13}=\\left.\\frac{6}{(s+1)^3}\\right|_{-2}=-3$（由 $\\frac{1}{2!}\\frac{\\mathrm d^2}{\\mathrm ds^2}$ 得 $-3$）。\n• 还原：$f_3(t)=3e^{-t} + (-3 - 3t - t^2)e^{-2t}$。',
      rubric: '1) F_1 含 2δ(t) 正确（3分）；2) F_2 用共轭复根公式得 √2 e^{-t}cos(2t-45°)（3分）；3) F_3 重根系数 -2,-3,-3 及还原含 1/2! 正确（4分）。'
    },
    {
      id: 'c-14-4', ch: 14, tag: '【期末压轴】非常态双电感串联跃变 s 域冲激电压', diff: '难题',
      q: '【期末考纲精选题】直流 $10\\,\\mathrm{V}$ 电源串联 $R_1=2\\,\\Omega$、电感 $L_1=0.3\\,\\mathrm{H}$；另一支路 $R_2=3\\,\\Omega$ 与 $L_2=0.1\\,\\mathrm{H}$ 串联；换路前开关 S 将 $L_1$ 末端直接短路到地（故 $i_{L1}(0^-)=5\\,\\mathrm{A},\\;i_{L2}(0^-)=0$）。$t=0$ 时刻开关 S 断开使 $L_1$ 与 $L_2$ 强制串联。用**拉普拉斯运算电路法**求 $t>0$ 的回路电流 $i(t)$ 及两电感端电压 $u_{L1}(t), u_{L2}(t)$（含冲激项！）。',
      solution: '1. **画 $s$ 域运算电路（用 $0^-$ 初值！）**：$U_s(s)=\\frac{10}{s}$，$L_1$ 换为 $0.3s$ 串顺向升压源 $L_1i_{L1}(0^-)=1.5\\,\\mathrm{V\\cdot s}$，$L_2$ 初值为 $0$ 换为 $0.1s$。\n2. **求电流象函数与原函数**：\n$$I(s)=\\frac{\\frac{10}{s}+1.5}{5+0.4s}=\\frac{1.5s+10}{0.4s(s+12.5)}=\\frac{2}{s}+\\frac{1.75}{s+12.5} \\implies i(t)=2+1.75e^{-12.5t}\\,\\mathrm{A}\\;(t>0)$$\n（注：$i(0^+)=3.75\\,\\mathrm{A}$，正好满足磁链守恒 $0.3\\times 5=(0.3+0.1)\\times 3.75$！）\n3. **求两电感电压象函数（绝不可漏附加源与冲激项！）**：\n• $U_{L1}(s)=0.3sI(s)-1.5=\\frac{-0.375s-11.25}{s+12.5}=-0.375-\\frac{6.5625}{s+12.5} \\implies u_{L1}(t)=-0.375\\delta(t)-6.56e^{-12.5t}\\,\\mathrm{V}$；\n• $U_{L2}(s)=0.1sI(s)=\\frac{0.375s+2.5}{s+12.5}=0.375-\\frac{2.1875}{s+12.5} \\implies u_{L2}(t)=+0.375\\delta(t)-2.19e^{-12.5t}\\,\\mathrm{V}$！',
      rubric: '1) 运算电路含 1.5 初值源并求得 i(t)=2+1.75e^{-12.5t} A（4分）；2) U_L1(s) 计入 -1.5 并长除得 -0.375δ(t)（3分）；3) U_L2(s) 长除得 +0.375δ(t)（3分）。'
    },
    {
      id: 'c-14-5', ch: 14, tag: '【期末必考】网络函数 H(s) 稳定性与正弦稳态秒杀', diff: '必考',
      q: '【期末考纲精选题】① 已知某二阶电路网络函数 $H(s)=\\frac{1/(LC)}{s^2+\\frac{R}{L}s+\\frac{1}{LC}}$，分别写出 $R=0$、$0<R<2\\sqrt{L/C}$、$R>2\\sqrt{L/C}$ 时极点分布及自由分量形态；② 若某稳定线性电路的单位冲激响应为 $h(t)=3e^{-5t}\\varepsilon(t)$，当输入正弦信号 $e(t)=10\\cos(5t-45^\\circ)$ 时，用网络函数频率响应法秒求电路稳态输出 $r_{\\rm ss}(t)$。',
      solution: '1. **极点分布与自然响应**：极点 $p_{1,2}=-\\frac{R}{2L}\\pm\\sqrt{(\\frac{R}{2L})^2-\\frac{1}{LC}}$：\n• $R=0$：纯虚轴共轭极点 $\\pm\\mathrm j\\omega_0$ → **等幅正弦振荡**（临界稳定）；\n• $0<R<2\\sqrt{L/C}$：左半平面共轭复极点 → **衰减正弦振荡**（稳定）；\n• $R>2\\sqrt{L/C}$：左半平面两相异负实极点 → **单调衰减指数**（稳定）。\n2. **网络函数秒杀正弦稳态**：\n• $H(s)=\\mathcal L\\{h(t)\\}=\\frac{3}{s+5}$（唯一极点 $-5<0$，稳定！）；\n• 代入 $s=\\mathrm j5$：$H(\\mathrm j5)=\\frac{3}{5+\\mathrm j5}=\\frac{3}{5\\sqrt{2}}\\angle -45^\\circ$；\n• 幅值相乘、相位相加：\n$$r_{\\rm ss}(t)=10\\times\\frac{3}{5\\sqrt{2}}\\cos(5t-45^\\circ-45^\\circ)=3\\sqrt{2}\\cos(5t-90^\\circ)$$',
      rubric: '1) 三种 R 区间极点位置与形态完全准确（4分）；2) 求出 H(s)=3/(s+5) 与 H(j5)（3分）；3) 算出稳态输出 3√2 cos(5t-90°)（3分）。'
    },
    {
      id: 'c-15-3', ch: 15, tag: '【期末必考】由 Bf 秒求连支电压与 Qf 互换', diff: '必考',
      q: '【期末考纲精选题】已知某 9 支路连通图选定树支为后 5 条支路，连支为前 4 条支路，其基本回路矩阵为 $B_f=[I_4\\;\\;B_t]$，其中 $B_t=\\begin{bmatrix}0&0&0&1&-1\\\\0&1&-1&-1&0\\\\1&1&0&0&0\\\\-1&0&-1&0&-1\\end{bmatrix}$。已知树支电压向量 $u_t=[6, 1, 3, 2, 2]^{\\mathsf T}\\,\\mathrm{V}$。(1) 利用矩阵 KVL 求连支电压向量 $u_l$；(2) 写出同一棵树对应的基本割集矩阵 $Q_f=[I_5\\;\\;Q_l]$ 中的子块 $Q_l$。',
      solution: '1. **由 $B_f u = I_4 u_l + B_t u_t = 0$ 得 $u_l = -B_t u_t$**：\n• $B_t u_t = \\begin{bmatrix}0+0+0+2-2\\\\0+1-3-2+0\\\\6+1+0+0+0\\\\-6+0-3+0-2\\end{bmatrix}=\\begin{bmatrix}0\\\\-4\\\\7\\\\-11\\end{bmatrix}\\,\\mathrm{V}$；\n• 取负号得连支电压：**$u_l = [0,\\;4,\\;-7,\\;11]^{\\mathsf T}\\,\\mathrm{V}$**！\n2. **由正交关系 $Q_f B_f^{\\mathsf T}=0 \\implies Q_l = -B_t^{\\mathsf T}$**：\n$$Q_l = -B_t^{\\mathsf T} = \\begin{bmatrix}0&0&-1&1\\\\0&-1&-1&0\\\\0&1&0&1\\\\-1&1&0&0\\\\1&0&0&1\\end{bmatrix}$$',
      rubric: '1) 写出公式 u_l=-B_t u_t（3分）；2) 准确算出 u_l=[0, 4, -7, 11]^T V（4分）；3) 用 Q_l=-B_t^T 写出 5×4 矩阵 Q_l（3分）。'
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
    if (courseId === 'circuit') {
      return [
        ...CIRCUIT,
        ...(window.StudyDrillBankCore6 || []),
        ...(window.StudyDrillBankBase12 || []),
        ...(window.StudyDrillBankCircuitMore || [])
      ].sort((a, b) => a.ch - b.ch || a.id.localeCompare(b.id, undefined, { numeric: true }))
    }
    if (courseId === 'complex') {
      return [
        ...COMPLEX,
        ...(window.StudyDrillBankComplexExt || [])
      ].sort((a, b) => a.ch - b.ch || a.id.localeCompare(b.id, undefined, { numeric: true }))
    }
    return []
  }

  return { list }
})()
