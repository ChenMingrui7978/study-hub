// 复变函数与积分变换（8章完整复习体系）
// 第1–6章严格对齐课程 6 章教学 PPT 节序与核心定理（§1.1–§6.4），第7–8章衔接傅里叶变换与拉普拉斯变换。
// 全部讲解、公式、例题与参数化习题均为原创结构化整理，不含受版权保护的原始 PPT/PDF 二进制文件。

(() => {
  const CHAPTERS = [
    {
      num: '第1章',
      title: '复数与复变函数',
      summary: '建立复数代数、三角与指数三种表示的互化能力，掌握乘幂/方根的多值性、扩充复平面（复球面）及单连通/多连通区域概念，理解复变函数极限与连续性归结为实虚部二元函数的等价性。',
      sourceNote: '对应课程第1章 PPT（§1.1–§1.6）',
      sections: [
        { code: '1.1', title: '复数及其代数运算', guide: '实部 $\\operatorname{Re}(z)=x$、虚部 $\\operatorname{Im}(z)=y$，复数一般不能比较大小；共轭运算满足 $\\overline{z_1\\pm z_2}=\\bar z_1\\pm\\bar z_2$、$z\\bar z=|z|^2$，除法通过分子分母同乘分母共轭化简。', formula: 'z=x+\\mathrm iy,\\quad z\\bar z=x^2+y^2=|z|^2' },
        { code: '1.2', title: '复数的几何表示与复球面', guide: '复数对应平面点或向量；非零复数的辐角 $\\operatorname{Arg} z=\\arg z+2k\\pi$（主值 $\\arg z\\in(-\\pi,\\pi]$ 必须按象限确定！）。引入北极 $N$ 对应无穷远点 $\\infty$ 得到扩充复平面与黎曼球面。', formula: 'z=r(\\cos\\theta+\\mathrm i\\sin\\theta)=re^{\\mathrm i\\theta},\\quad |z_1+z_2|\\le |z_1|+|z_2|' },
        { code: '1.3', title: '复数的乘幂与方根', guide: '乘法模相乘、辐角相加；除法模相除、辐角相减。棣莫弗公式用于整数次幂；开 $n$ 次方共有 $n$ 个相异根，均匀分布在半径 $\\sqrt[n]{r}$ 的圆周上。', formula: 'z^n=r^ne^{\\mathrm in\\theta},\\quad \\sqrt[n]{z}=\\sqrt[n]{r}\\exp\\!\\left(\\mathrm i\\frac{\\theta+2k\\pi}{n}\\right)\\;(k=0,1,\\dots,n-1)' },
        { code: '1.4', title: '区域与单/多连通域', guide: '区分邻域、内点、边界点、开集、区域（非空连通开集）与闭区域。若区域内任意简单闭曲线内部总在该区域内，称为单连通域；否则为多连通域（如去心邻域、圆环）。', formula: '0<|z-z_0|<\\delta\\;\\text{（去心邻域，多连通）}' },
        { code: '1.5', title: '复变函数与映射观点', guide: '$w=f(z)=u(x,y)+\\mathrm iv(x,y)$ 等价于一对二元实函数，几何上视为从 $z$ 平面区域到 $w$ 平面点集的映射。注意反函数可能是多值的（如 $w=\\sqrt{z}$）。', formula: 'w=f(z)=u(x,y)+\\mathrm iv(x,y)' },
        { code: '1.6', title: '复变函数的极限与连续性', guide: '$z\\to z_0$ 必须沿任意方向趋近极限均存在且相等；充要条件是实部 $u$ 与虚部 $v$ 分别收敛到 $u_0,v_0$。有界闭区域上连续函数必有界且能取到模的最大/最小值。', formula: '\\lim_{z\\to z_0}f(z)=A\\iff\\lim_{(x,y)\\to(x_0,y_0)}u=u_0,\\;\\lim_{(x,y)\\to(x_0,y_0)}v=v_0' }
      ]
    },
    {
      num: '第2章',
      title: '解析函数',
      summary: '掌握复导数与区域解析的严格区别（点解析要求在邻域内处处可导！），熟练应用 Cauchy-Riemann 方程判定可导/解析性并求导，全面掌握复指数、复对数、一般幂函数及复三角/双曲函数的多值性与解析域。',
      sourceNote: '对应课程第2章 PPT（§2.1–§2.3）',
      sections: [
        { code: '2.1', title: '解析函数的概念', guide: '复可导要求差商极限与 $\\Delta z\\to 0$ 的路径无关；在 $z_0$ 解析是指在 $z_0$ 的某个邻域内处处可导。函数在区域内解析等价于在区域内处处可导；奇点是不解析的点。', formula: "f'(z_0)=\\lim_{\\Delta z\\to 0}\\frac{f(z_0+\\Delta z)-f(z_0)}{\\Delta z}" },
        { code: '2.2', title: '函数解析的充要条件（C-R 方程）', guide: '$f=u+\\mathrm iv$ 在 $D$ 内解析 $\\iff$ $u,v$ 在 $D$ 内可微且满足 Cauchy-Riemann 方程 $u_x=v_y,\\;u_y=-v_x$。极坐标形式：$u_r=\\frac{1}{r}v_\\theta,\\;v_r=-\\frac{1}{r}u_\\theta$。求导可直接沿实轴计算。', formula: '\\begin{cases}u_x=v_y\\\\u_y=-v_x\\end{cases},\\qquad f\'(z)=u_x+\\mathrm iv_x=v_y-\\mathrm iu_y' },
        { code: '2.3', title: '初等函数（指数、对数、乘幂、三角）', guide: '指数 $e^z=e^x(\\cos y+\\mathrm i\\sin y)$ 全平面解析且以 $2\\pi\\mathrm i$ 为周期；对数 $\\operatorname{Ln}z=\\ln|z|+\\mathrm i\\operatorname{Arg}z$ 为无穷多值函数，主值 $\\ln z$ 除去负实轴与原点解析；复 $\\sin z,\\cos z$ 无界！', formula: '\\operatorname{Ln}z=\\ln|z|+\\mathrm i(\\arg z+2k\\pi),\\quad z^\\alpha=e^{\\alpha\\operatorname{Ln}z},\\quad \\cos z=\\frac{e^{\\mathrm iz}+e^{-\\mathrm iz}}{2},\\;\\sin z=\\frac{e^{\\mathrm iz}-e^{-\\mathrm iz}}{2\\mathrm i}' }
      ]
    },
    {
      num: '第3章',
      title: '复变函数的积分',
      summary: '掌握复积分的参数化计算与基本性质；重点打通“柯西-古萨基本定理 → 复合闭路定理 → 柯西积分公式 → 高阶导数公式”这条复变函数核心主线，并能由实部（或虚部）调和函数利用偏积分/线积分构造共轭调和函数。',
      sourceNote: '对应课程第3章 PPT（§3.1–§3.6）',
      sections: [
        { code: '3.1', title: '复变函数积分的概念与计算', guide: '沿有向光滑曲线 $C: z(t)\\;(a\\le t\\le b)$ 化为实参数定积分；重要结论：$\\oint_{|z-z_0|=r}(z-z_0)^n\\,\\mathrm dz$ 仅在 $n=-1$ 时等于 $2\\pi\\mathrm i$，其余整数 $n$ 均为 $0$。', formula: '\\int_C f(z)\\,\\mathrm dz=\\int_a^b f(z(t))z\'(t)\\,\\mathrm dt,\\qquad \\left|\\int_C f(z)\\,\\mathrm dz\\right|\\le ML' },
        { code: '3.2', title: '柯西-古萨（Cauchy-Goursat）基本定理', guide: '若 $f(z)$ 在单连通域 $B$ 内解析，则沿 $B$ 内任意简单闭曲线 $C$ 的积分为零。核心推论：单连通域内解析函数的积分与路径无关！', formula: '\\oint_C f(z)\\,\\mathrm dz=0\\quad(f\\text{ 在单连通域 }B\\text{ 内解析})' },
        { code: '3.3', title: '复合闭路定理（多连通域推广）', guide: '在多连通域内，外边界正向积分等于所有内边界正向（逆时针）积分之和。计算绕多个奇点的闭路积分时，可把闭路收缩为包围各奇点的小圆之和。', formula: '\\oint_C f(z)\\,\\mathrm dz=\\sum_{k=1}^n\\oint_{C_k} f(z)\\,\\mathrm dz' },
        { code: '3.4', title: '原函数与不定积分', guide: '若 $f(z)$ 在单连通域 $B$ 内解析，则变上限积分 $F(z)=\\int_{z_0}^z f(\\zeta)\\,\\mathrm d\\zeta$ 为原函数，满足复牛顿-莱布尼茨公式。', formula: '\\int_{z_1}^{z_2} f(z)\\,\\mathrm dz=F(z_2)-F(z_1)' },
        { code: '3.5', title: '柯西积分公式与高阶导数公式', guide: '用边界值决定内部任意点的函数值与各阶导数！解析函数在解析域内具有任意阶导数，且导数仍解析（实变函数不具备的奇迹）。注意：分母为 $(z-z_0)^{n+1}$ 时取 $n$ 阶导数。', formula: 'f^{(n)}(z_0)=\\frac{n!}{2\\pi\\mathrm i}\\oint_C\\frac{f(z)}{(z-z_0)^{n+1}}\\,\\mathrm dz\\quad(n=0,1,2,\\dots)' },
        { code: '3.6', title: '解析函数与调和函数的关系', guide: '解析函数的实部 $u$ 与虚部 $v$ 均为调和函数（满足拉普拉斯方程 $\\Delta u=u_{xx}+u_{yy}=0$），且 $v$ 是 $u$ 的共轭调和函数。已知 $u$ 求 $v$：用 C-R 方程配全微分 $\\mathrm dv=-u_y\\,\\mathrm dx+u_x\\,\\mathrm dy$ 积分即可。', formula: '\\frac{\\partial^2 u}{\\partial x^2}+\\frac{\\partial^2 u}{\\partial y^2}=0,\\qquad \\mathrm dv=-u_y\\,\\mathrm dx+u_x\\,\\mathrm dy' }
      ]
    },
    {
      num: '第4章',
      title: '级数',
      summary: '掌握复数项级数收敛与实虚部分别收敛的等价性、幂级数阿贝尔定理与收敛半径求法；重点攻克解析函数在圆盘内的泰勒展开与在圆环域内的洛朗展开（直接法与几何级数/部分分式间接展开法）。',
      sourceNote: '对应课程第4章 PPT（§4.1–§4.4）',
      sections: [
        { code: '4.1', title: '复数项级数', guide: '$\\sum(a_n+\\mathrm ib_n)$ 收敛 $\\iff$ $\\sum a_n$ 与 $\\sum b_n$ 同时收敛；绝对收敛 $\\sum|c_n|<\\infty$ 必推出收敛，反之不成立。', formula: '\\sum_{n=1}^\\infty |c_n|<\\infty \\implies \\sum_{n=1}^\\infty c_n\\text{ 收敛}' },
        { code: '4.2', title: '幂级数与收敛半径', guide: '阿贝尔定理确定收敛域必为圆盘；收敛圆内部绝对收敛且可逐项求导、逐项积分（收敛半径不变）。比值法与根值法是求收敛半径 $R$ 的主力工具。', formula: 'R=\\lim_{n\\to\\infty}\\left|\\frac{c_n}{c_{n+1}}\\right|=\\frac{1}{\\lim_{n\\to\\infty}\\sqrt[n]{|c_n|}}' },
        { code: '4.3', title: '泰勒（Taylor）级数', guide: '在 $|z-z_0|<R$ 内解析的函数唯一展开为泰勒级数；收敛半径等于 $z_0$ 到最近奇点的距离。熟记 $e^z,\\sin z,\\cos z,\\frac{1}{1-z},\\ln(1+z)$ 五大标准展开式！', formula: 'f(z)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n,\\quad \\frac{1}{1-w}=\\sum_{n=0}^\\infty w^n\\;(|w|<1)' },
        { code: '4.4', title: '洛朗（Laurent）级数', guide: '在圆环 $R_1<|z-z_0|<R_2$ 内解析的函数唯一展开为含正幂（解析部）与负幂（主要部）的双边幂级数。核心技巧：先做部分分式分解，再按给定圆环大小提出模大的项凑 $|w|<1$。', formula: 'f(z)=\\sum_{n=-\\infty}^{\\infty}c_n(z-z_0)^n,\\quad c_n=\\frac{1}{2\\pi\\mathrm i}\\oint_C\\frac{f(\\zeta)}{(\\zeta-z_0)^{n+1}}\\,\\mathrm d\\zeta' }
      ]
    },
    {
      num: '第5章',
      title: '留数',
      summary: '期末计算压轴章节！准确辨别三类孤立奇点（可去、$m$ 级极点、本性奇点）及零点与极点互为倒数的关系；熟练运用留数定理、留数四条计算规则与无穷远点留数（全平面留数和为零），并解决三类实变定积分。',
      sourceNote: '对应课程第5章 PPT（§5.1–§5.3）',
      sections: [
        { code: '5.1', title: '孤立奇点分类与零点极点关系', guide: '按洛朗主要部项数分类：无负幂项→可去奇点（极限存在）；有限项最高负幂 $(z-z_0)^{-m}$→$m$ 级极点（极限为 $\\infty$）；无穷多负幂项→本性奇点（极限不存在）。若 $z_0$ 是 $f$ 的 $m$ 级零点，则是 $1/f$ 的 $m$ 级极点。', formula: '\\text{可去}:\\lim_{z\\to z_0}f(z)=A;\\quad m\\text{级极点}:\\lim_{z\\to z_0}(z-z_0)^mf(z)=c_{-m}\\ne 0' },
        { code: '5.2', title: '留数定理与四条计算规则', guide: '留数是洛朗展式中 $(z-z_0)^{-1}$ 项的系数 $c_{-1}$。规则I（单极点极限）、规则II（$m$ 级极点导数）、规则III（$P(z_0)/Q\'(z_0)$ 极快！）、规则IV（无穷远点留数，当闭路内奇点多而外部少时用全平面留数和为零极简！）。', formula: '\\oint_C f(z)\\,\\mathrm dz=2\\pi\\mathrm i\\sum_k\\operatorname{Res}[f,z_k],\\quad \\operatorname{Res}[f,\\infty]=-\\operatorname{Res}\\!\\left[\\frac{1}{z^2}f\\!\\left(\\frac{1}{z}\\right),0\\right]' },
        { code: '5.3', title: '留数在三类定积分计算中的应用', guide: '① 三角有理积分 $\\int_0^{2\\pi}R(\\cos\\theta,\\sin\\theta)\\,\\mathrm d\\theta$：令 $z=e^{\\mathrm i\\theta}$ 化为单位圆周积分；② 无穷有理积分 $\\int_{-\\infty}^\\infty\\frac{P(x)}{Q(x)}\\,\\mathrm dx$（$\\deg Q\\ge\\deg P+2$）：取上半平面极点留数和乘 $2\\pi\\mathrm i$；③ 含 $\\cos ax/\\sin ax$ 积分：用约当引理取 $e^{\\mathrm iax}$ 实/虚部。', formula: '\\int_{-\\infty}^{+\\infty}R(x)\\,\\mathrm dx=2\\pi\\mathrm i\\sum_{\\operatorname{Im}z_k>0}\\operatorname{Res}[R(z),z_k]' }
      ]
    },
    {
      num: '第6章',
      title: '共形映射',
      summary: '理解解析函数导数非零处的伸缩率不变性与保角性；重点掌握分式线性映射（莫比乌斯变换）的保角性、保圆性、保对称点性及三点唯一决定法（交比公式），掌握幂函数、指数函数将角形/带形区域化为半平面的典型组合映射。',
      sourceNote: '对应课程第6章 PPT（§6.1–§6.4）',
      sections: [
        { code: '6.1', title: '共形映射的概念', guide: '在 $z_0$ 解析且 $f\'(z_0)\\ne 0$ 时，映射具有局部保角性与伸缩率不变性：切线旋转角为 $\\arg f\'(z_0)$，长度伸缩率为 $|f\'(z_0)|$。区域内单叶且解析的映射构成共形映射。', formula: '\\lim_{\\Delta z\\to 0}\\frac{|\\Delta w|}{|\\Delta z|}=|f\'(z_0)|,\\quad \\theta=\\arg f\'(z_0)' },
        { code: '6.2', title: '分式线性映射及其三大性质', guide: '分式线性映射 $w=\\frac{az+b}{cz+d}\\;(ad-bc\\ne 0)$ 可分解为平移、旋转伸缩与反演 $w=1/z$ 的复合，在扩充复平面一一对应，具有**保角性、保圆性（直线视为过 $\\infty$ 的圆）、保对称点性**。', formula: 'w=\\frac{az+b}{cz+d}\\;(ad-bc\\ne 0),\\quad \\text{反演对称点: }z_1\\bar z_2=R^2' },
        { code: '6.3', title: '唯一决定分式线性映射的条件', guide: '给定三个不同点 $z_1,z_2,z_3$ 及其像 $w_1,w_2,w_3$ 可唯一确定分式线性映射（交比不变式）。常用标准式：上半平面映为单位圆 $w=e^{\\mathrm i\\theta}\\frac{z-z_0}{z-\\bar z_0}\\;(\\operatorname{Im}z_0>0)$；单位圆映为单位圆 $w=e^{\\mathrm i\\theta}\\frac{z-z_0}{1-\\bar z_0 z}\\;(|z_0|<1)$。', formula: '\\frac{w-w_1}{w-w_2}:\\frac{w_3-w_1}{w_3-w_2}=\\frac{z-z_1}{z-z_2}:\\frac{z_3-z_1}{z_3-z_2}' },
        { code: '6.4', title: '初等函数构成的映射', guide: '幂函数 $w=z^n$ 将角域 $0<\\arg z<\\pi/n$ 映为上半平面（辐角放大 $n$ 倍）；指数函数 $w=e^z$ 将水平带域 $0<\\operatorname{Im}z<\\pi$ 映为上半平面；对数函数为其逆映射。组合映射常按“角/带 → 半平面 → 单位圆”两步走。', formula: 'w=z^n\\;(\\text{角域}\\to\\text{半平面}),\\quad w=e^z\\;(\\text{带域}\\to\\text{角域/半平面})' }
      ]
    },
    {
      num: '第7章',
      title: '傅里叶变换',
      summary: '掌握非周期信号的傅里叶积分与频谱概念，熟练运用线性、时移、频移、尺度变换、微分、卷积定理与 $\\delta(t)$ 广义函数变换，与《电路》第13章信号频谱融会贯通。',
      sourceNote: '积分变换衔接章（原复习站第7章升级）',
      sections: [
        { code: '7.1', title: '傅里叶积分与傅里叶变换定义', guide: '把信号分解为连续角频率分量。注意正逆变换常数约定（$\\frac{1}{2\\pi}$ 置于逆变换）。实偶函数频谱为实偶函数，实奇函数频谱为纯虚奇函数。', formula: 'F(\\omega)=\\int_{-\\infty}^{\\infty}f(t)e^{-\\mathrm i\\omega t}\\,\\mathrm dt,\\quad f(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}F(\\omega)e^{\\mathrm i\\omega t}\\,\\mathrm d\\omega' },
        { code: '7.2', title: '单位冲激函数与常用变换对', guide: '利用筛选性 $\\int_{-\\infty}^\\infty f(t)\\delta(t-t_0)\\,\\mathrm dt=f(t_0)$ 得 $\\mathcal F\\{\\delta(t)\\}=1$、$\\mathcal F\\{1\\}=2\\pi\\delta(\\omega)$；矩形脉冲对应抽样函数 $\\operatorname{Sa}$；双边指数 $e^{-a|t|}$ 对应 $\\frac{2a}{a^2+\\omega^2}$。', formula: '\\mathcal F\\{\\delta(t)\\}=1,\\quad \\mathcal F\\{e^{-a|t|}\\}=\\frac{2a}{a^2+\\omega^2}\\;(a>0)' },
        { code: '7.3', title: '基本性质与卷积定理', guide: '时移只改相位不改幅度谱；微分等价于乘 $\\mathrm i\\omega$；时域卷积对应频域乘积（$\mathcal F\\{f_1*f_2\\}=F_1(\\omega)F_2(\\omega)$），是线性系统频域分析的基石。', formula: '\\mathcal F\\{f(t-t_0)\\}=e^{-\\mathrm i\\omega t_0}F(\\omega),\\quad \\mathcal F\\{f\'(t)\\}=\\mathrm i\\omega F(\\omega)' }
      ]
    },
    {
      num: '第8章',
      title: '拉普拉斯变换',
      summary: '掌握单边拉氏变换与收敛半平面概念，熟练运用微分/积分性质、延迟/位移性质、初值/终值定理、卷积定理与部分分式/留数法求逆变换，与《电路》第14章复频域分析完全打通！',
      sourceNote: '积分变换衔接章（原复习站第8章升级）',
      sections: [
        { code: '8.1', title: '拉普拉斯变换定义与常用变换对', guide: '乘衰减因子 $e^{-\\sigma t}$ 使多项式、阶跃、指数等不绝对可积的因果信号亦可变换。熟记 $1,t^n,e^{at},\\sin\\omega t,\\cos\\omega t,\\delta(t)$ 的拉氏变换对。', formula: 'F(s)=\\int_0^\\infty f(t)e^{-st}\\,\\mathrm dt,\\quad \\mathcal L\\{e^{at}\\}=\\frac{1}{s-a}\\;(\\operatorname{Re}s>a)' },
        { code: '8.2', title: '基本性质与初值/终值定理', guide: '微分性质自动引入初值 $f(0^+)$，是求解带初始条件常系数线性微分方程的核心。终值定理务必先检查 $sF(s)$ 的所有极点都在左半开平面！', formula: '\\mathcal L\\{f\'(t)\\}=sF(s)-f(0^+),\\quad \\mathcal L\\{f\'\'(t)\\}=s^2F(s)-sf(0^+)-f\'(0^+)' },
        { code: '8.3', title: '逆变换与微分方程求解', guide: '优先用部分分式展开（单极点用留数遮盖法，共轭极点配方化为衰减正余弦，重极点高次分母展开），也可由反演公式 $f(t)=\\sum\\operatorname{Res}[F(s)e^{st},s_k]$ 直接求得。', formula: 'f(t)=\\sum_k\\operatorname{Res}\\!\\left[F(s)e^{st},s_k\\right],\\quad \\mathcal L\\{f_1*f_2\\}=F_1(s)F_2(s)' }
      ]
    }
  ]

  // 24 Parametric Practice Topics covering all 8 chapters (3 per chapter, x in [2..12])
  const topics = [
    // Ch0: 复数与复变函数
    { ch: 0, name: '复数模长计算', formula: '|x+\\mathrm iy|=\\sqrt{x^2+y^2}', explain: '利用勾股数 $(3k,4k,5k)$ 快速求模。', pitfall: '虚部系数不要把 $\\mathrm i^2=-1$ 带入模的平方和。', question: '求复数 $z=3\\cdot# - 4\\cdot#\\,\\mathrm i$ 的模 $|z|$（其中参数取 $# $）。', unit: '', answer: x => 5 * x, expr: x => `\\sqrt{(${3*x})^2+(-${4*x})^2}`, hint: '实部平方加虚部平方再开方，3-4-5 勾股数。' },
    { ch: 0, name: '主辐角与象限判断', formula: '\\arg z\\in(-\\pi,\\pi]', explain: '先看实部、虚部符号确定象限，再结合 $\\arctan$ 求主辐角。', pitfall: '第三象限主辐角为负值，不要写成 $\\frac{5\\pi}{4}$。', question: '求复数 $-# - #\\,\\mathrm i$ 的主辐角除以 $\\pi$ 的值。', unit: '', answer: () => -0.75, expr: () => '-\\frac{3}{4}', hint: '实部与虚部均负且相等，位于第三象限角平分线，主辐角为 $-\\frac{3\\pi}{4}$。' },
    { ch: 0, name: '棣莫弗与乘幂运算', formula: '(a+\\mathrm ib)^2=(a^2-b^2)+2ab\\mathrm i', explain: '展开平方项，注意 $\\mathrm i^2=-1$，提取实部与虚部。', pitfall: '虚部是实数，不要带 $\\mathrm i$。', question: '求 $(# + \\mathrm i)^2$ 的虚部。', unit: '', answer: x => 2 * x, expr: x => `2\\times ${x}`, hint: '交叉项为 $2\\cdot #\\cdot \\mathrm i$。' },

    // Ch1: 解析函数
    { ch: 1, name: 'C-R 方程确定参数', formula: 'u_x=v_y,\\quad u_y=-v_x', explain: '由偏导数相等直接确定解析所需的未知常数。', pitfall: '两个方程必须同时满足，切勿漏检第二组。', question: '设 $u=#x,\\;v=ky$，若 $f(z)=u+\\mathrm iv$ 全平面解析，求 $k$。', unit: '', answer: x => x, expr: x => `${x}`, hint: '由 $u_x=v_y$ 直接得 $k=#$，且 $u_y=0=-v_x$ 成立。' },
    { ch: 1, name: '解析函数求导', formula: 'f\'(z)=u_x+\\mathrm iv_x', explain: '多项式与初等解析函数求导法则与实变微积分一致。', pitfall: '代入点 $z$ 时区分实数点与纯虚点。', question: '求 $f(z)=z^2+3z$ 在 $z=#$ 处的导数 $f\'(#)$。', unit: '', answer: x => 2 * x + 3, expr: x => `2\\times ${x}+3`, hint: '$f\'(z)=2z+3$，代入 $z=#$。' },
    { ch: 1, name: '复指数函数的模', formula: '|e^{x+\\mathrm iy}|=e^x', explain: '复指数的模只与实部有关，虚部仅贡献旋转因子 $|e^{\\mathrm iy}|=1$。', pitfall: '不要把虚部也放进模长计算。', question: '求 $|e^{\\ln # + 5\\mathrm i}|$ 的值。', unit: '', answer: x => x, expr: x => `e^{\\ln ${x}}`, hint: '$|e^{\\ln #}\\cdot e^{5\\mathrm i}|=#\\cdot 1=#$。' },

    // Ch2: 复变函数的积分
    { ch: 2, name: '柯西积分公式', formula: '\\frac{1}{2\\pi\\mathrm i}\\oint_C\\frac{f(z)}{z-a}\\,\\mathrm dz=f(a)', explain: '确认奇点 $a$ 在简单闭曲线 $C$ 内部且分子 $f(z)$ 解析，直接代入 $f(a)$。', pitfall: '若奇点在曲线外部，积分直接为 0！', question: '沿正向单位圆 $|z|=1$，求 $\\frac{1}{2\\pi\\mathrm i}\\oint_C\\frac{z+#}{z}\\,\\mathrm dz$。', unit: '', answer: x => x, expr: x => `0+${x}`, hint: '奇点 $z=0$ 在圆内，分子在 $0$ 处的值即为结果。' },
    { ch: 2, name: '高阶导数公式', formula: '\\frac{1}{2\\pi\\mathrm i}\\oint_C\\frac{f(z)}{(z-a)^{n+1}}\\,\\mathrm dz=\\frac{f^{(n)}(a)}{n!}', explain: '分母次数减一得到求导阶数 $n$，别忘了除以 $n!$。', pitfall: '容易漏掉 $n!$ 或把 $n+1$ 当成 $n$。', question: '沿正向单位圆 $|z|=1$，求 $\\frac{1}{2\\pi\\mathrm i}\\oint_C\\frac{#e^z}{z^2}\\,\\mathrm dz$。', unit: '', answer: x => x, expr: x => `${x}\\cdot e^0`, hint: '分母二次取一阶导数，$(#e^z)\'|_{z=0}=#$。' },
    { ch: 2, name: '柯西-古萨定理（圆外奇点）', formula: '\\oint_C f(z)\\,\\mathrm dz=0', explain: '先判断奇点位置与积分路径的关系，若闭路内部及边界处处解析，积分为零。', pitfall: '切勿不看奇点位置就盲目套柯西积分公式。', question: '沿正向单位圆 $|z|=1$，求 $\\oint_C\\frac{\\mathrm dz}{z-(#+2)}$。', unit: '', answer: () => 0, expr: () => '0', hint: '奇点 $z=#+2>1$ 位于单位圆外部，圆内处处解析，积分为 0。' },

    // Ch3: 级数
    { ch: 3, name: '泰勒展开收敛半径', formula: 'R=\\operatorname{dist}(z_0,\\text{最近奇点})', explain: '不必展开即可由展开中心到最近奇点的距离直接确定收敛半径。', pitfall: '注意分子与分母是否可约去可去奇点。', question: '求 $f(z)=\\frac{1}{#-z}$ 在原点展开的泰勒级数收敛半径 $R$。', unit: '', answer: x => x, expr: x => `${x}`, hint: '唯一奇点在 $z=#$，距原点距离为 $#$。' },
    { ch: 3, name: '洛朗展开负幂系数', formula: '\\frac{1}{z-a}=\\frac{1}{z}\\sum_{n=0}^\\infty\\left(\\frac{a}{z}\\right)^n\\;(|z|>|a|)', explain: '在圆环外域 $|z|>a$ 展开时，必须提出 $\\frac{1}{z}$ 使公比 $|a/z|<1$。', pitfall: '方向搞反会导致在 $|z|>a$ 内不收敛。', question: '在 $|z|>#$ 内展开 $\\frac{1}{z-#}$，求 $z^{-3}$ 项的系数。', unit: '', answer: x => x * x, expr: x => `${x}^2`, hint: '$\\frac{1}{z}(1+\\frac{#}{z}+\\frac{#^2}{z^2}+\\cdots)$，$z^{-3}$ 系数为 $#^2$。' },
    { ch: 3, name: '泰勒展开指定项系数', formula: '\\frac{1}{1-az}=\\sum_{n=0}^\\infty a^n z^n', explain: '套用标准几何级数展开公式直接读出 $z^n$ 系数。', pitfall: '注意公比符号正负。', question: '将 $\\frac{1}{1-#z}$ 在原点展开为泰勒级数，求 $z^2$ 项的系数。', unit: '', answer: x => x * x, expr: x => `${x}^2`, hint: '公比为 $#z$，二次项系数为 $#^2$。' },

    // Ch4: 留数
    { ch: 4, name: '单极点留数计算', formula: '\\operatorname{Res}[f,z_0]=\\lim_{z\\to z_0}(z-z_0)f(z)', explain: '对单极点乘 $(z-z_0)$ 约去分母后直接代值，或用 $P(z_0)/Q\'(z_0)$。', pitfall: '先确认不是更高阶极点或可去奇点。', question: '求 $f(z)=\\frac{z^2}{z-#}$ 在极点 $z=#$ 处的留数。', unit: '', answer: x => x * x, expr: x => `${x}^2`, hint: '单极点直接把 $z=#$ 代入分子得 $#^2$。' },
    { ch: 4, name: '二级极点留数（展开法）', formula: '\\operatorname{Res}[f,z_0]=c_{-1}', explain: '遇到 $e^{az}/z^2$ 型极点，用泰勒展开读出 $1/z$ 系数往往比导数公式更快不易错。', pitfall: '别忘了乘以系数 $a$。', question: '求 $f(z)=\\frac{e^{#z}}{z^2}$ 在原点 $z=0$ 处的留数。', unit: '', answer: x => x, expr: x => `${x}`, hint: '$e^{#z}=1+#z+\\frac{(#z)^2}{2}+\\cdots$，除以 $z^2$ 后 $1/z$ 系数为 $#$。' },
    { ch: 4, name: '无穷远点与留数和定理', formula: '\\sum\\operatorname{Res}[f,z_k]+\\operatorname{Res}[f,\\infty]=0', explain: '扩充复平面内仅有有限个奇点时，所有有限奇点留数之和等于 $-\\operatorname{Res}[f,\\infty]$。', pitfall: '无穷远点留数定义带负号，注意方向！', question: '求 $f(z)=\\frac{#}{z-1}$ 在无穷远点 $\\infty$ 处的留数 $\\operatorname{Res}[f,\\infty]$。', unit: '', answer: x => -x, expr: x => `-${x}`, hint: '有限奇点仅 $z=1$，其留数为 $#$，故无穷远点留数为 $-#$。' },

    // Ch5: 共形映射
    { ch: 5, name: '局部伸缩率计算', formula: 'k=|f\'(z_0)|', explain: '解析映射在 $z_0$ 处的长度伸缩率等于导数的模 $|f\'(z_0)|$。', pitfall: '结果是非负实数（导数的模），不是导数本身。', question: '求共形映射 $w=z^2$ 在点 $z=#\\mathrm i$ 处的局部伸缩率。', unit: '', answer: x => 2 * x, expr: x => `|2\\cdot ${x}\\mathrm i|`, hint: '$f\'(z)=2z$，在 $#\\mathrm i$ 处导数为 $2#\\mathrm i$，模为 $2#$。' },
    { ch: 5, name: '局部旋转角计算', formula: '\\theta=\\arg f\'(z_0)', explain: '导数的辐角给出微小向量经映射后的逆时针旋转角。', pitfall: '旋转角单位注意是否除以 $\\pi$。', question: '求线性映射 $w=#\\mathrm i z+1$ 在原点的旋转角主值除以 $\\pi$ 的值。', unit: '', answer: () => 0.5, expr: () => '\\frac{1}{2}', hint: '导数为正纯虚数 $#\\mathrm i$，辐角为 $\\frac{\\pi}{2}$。' },
    { ch: 5, name: '分式线性映射极点定位', formula: 'cz+d=0\\implies z=-d/c', explain: '分母为零的点被映至扩充平面的无穷远点 $\\infty$。', pitfall: '需确认 $ad-bc\\ne 0$ 保证映射不退化为常数。', question: '分式线性映射 $w=\\frac{z+1}{z-#}$ 把哪一点映到 $\\infty$？', unit: '', answer: x => x, expr: x => `${x}`, hint: '令分母 $z-#=0$ 得 $z=#$。' },

    // Ch6: 傅里叶变换
    { ch: 6, name: '矩形脉冲零频值', formula: 'F(0)=\\int_{-\\infty}^{\\infty}f(t)\\,\\mathrm dt', explain: '频谱在 $\\omega=0$ 处的值等于时域信号的总面积。', pitfall: '区间 $[-a,a]$ 的长度是 $2a$ 不是 $a$。', question: '高度为 $1$、支撑区间为 $[-#, #]$ 的矩形脉冲，求频谱零频值 $F(0)$。', unit: '', answer: x => 2 * x, expr: x => `1\\times 2\\times ${x}`, hint: '矩形宽度为 $2#$，面积为 $2#$。' },
    { ch: 6, name: '时移性质幅度谱', formula: '|e^{-\\mathrm i\\omega t_0}F(\\omega)|=|F(\\omega)|', explain: '时域平移仅引入单位模的相位因子，幅度谱完全不变。', pitfall: '不要把延迟时间乘到幅度里。', question: '已知 $|F(2)|=#$，将信号右移 $3$ 个单位后，在 $\\omega=2$ 处的幅度谱是多少？', unit: '', answer: x => x, expr: x => `${x}`, hint: '时移因子 $|e^{-3\\mathrm i\\omega}|=1$，幅度不变仍为 $#$。' },
    { ch: 6, name: '实偶函数频谱对称性', formula: 'F(\\omega)=2\\int_0^\\infty f(t)\\cos(\\omega t)\\,\\mathrm dt', explain: '实偶可积函数的正弦积分为零，频谱为实偶函数（虚部恒为零）。', pitfall: '区分实偶（实偶谱）与实奇（纯虚奇谱）。', question: '若 $f(t)$ 为实偶可积函数，求 $F(#)$ 的虚部。', unit: '', answer: () => 0, expr: () => '0', hint: '实偶函数傅里叶变换为实函数，虚部为 0。' },

    // Ch7: 拉普拉斯变换
    { ch: 7, name: '指数函数拉氏变换', formula: '\\mathcal L\\{e^{at}\\}=\\frac{1}{s-a}', explain: '确认 $s$ 落在收敛域 $\\operatorname{Re}(s)>a$ 内后直接代入公式。', pitfall: '分母是 $s-a$ 不是 $s+a$。', question: '求 $e^{#t}$ 的拉普拉斯变换 $F(s)$ 在 $s=#+2$ 处的数值。', unit: '', answer: () => 0.5, expr: () => '\\frac{1}{2}', hint: '$F(#+2)=\\frac{1}{(#+2)-#}=\\frac{1}{2}=0.5$。' },
    { ch: 7, name: '导数性质与初值项', formula: '\\mathcal L\\{f\'(t)\\}=sF(s)-f(0^+)', explain: '求导对应乘 $s$ 并减去初值 $f(0^+)$。', pitfall: '最易遗漏减 $f(0^+)$ 项！', question: '已知 $F(2)=#+1,\\;f(0^+)=#$，求 $\\mathcal L\\{f\'(t)\\}$ 在 $s=2$ 处的值。', unit: '', answer: x => 2 * (x + 1) - x, expr: x => `2\\times(${x}+1)-${x}`, hint: '计算 $2F(2)-f(0^+)=2(#+1)-#=#+2$。' },
    { ch: 7, name: '一阶象函数初值还原', formula: '\\mathcal L^{-1}\\left\\{\\frac{A}{s+a}\\right\\}=Ae^{-at}', explain: '反变换得因果原函数，或用初值定理 $\\lim_{s\\to\\infty}sF(s)$ 验证。', pitfall: '注意仅对因果函数 $t\\ge 0^+$ 成立。', question: '求象函数 $F(s)=\\frac{#}{s+2}$ 的因果原函数在 $t=0^+$ 处的值。', unit: '', answer: x => x, expr: x => `${x}e^0`, hint: '原函数为 $#e^{-2t}$，在 $0^+$ 处等于 $#$。' }
  ]

  window.StudyCourses.register({
    id: 'complex',
    name: '复变函数与积分变换',
    shortName: '复变函数',
    icon: '∫',
    accent: '#0d9488',
    accentDark: '#2dd4bf',
    subtitle: '第1–6章全面对齐课程 PPT 节序与核心定理（§1.1–§6.4）· 衔接第7–8章傅里叶与拉普拉斯变换',
    editionNote: '8 章完整复习体系（32 节导读 + 24 组参数化练习题 + 公式卡 + 错题本 + 拍照识题）',
    hasLab: false,
    externalLinks: [
      { label: 'B 站检索：复变函数与积分变换课程', url: 'https://search.bilibili.com/all?keyword=%E5%A4%8D%E5%8F%98%E5%87%BD%E6%95%B0%E4%B8%8E%E7%A7%AF%E5%88%86%E5%8F%98%E6%8D%A2' }
    ],
    examTips: [
      '计算主辐角 $\\arg z\\in(-\\pi,\\pi]$ 务必先画复平面确定象限；开 $n$ 次方根勿漏掉全部 $n$ 个根。',
      '判定解析性不能只看一点满足 C-R 方程，必须验证邻域内可微且处处满足 C-R 方程。',
      '闭路积分三板斧：先判奇点位置（圆外直接 0）→ 单极点/高阶极点选柯西公式或留数 → 奇点过多时改用无穷远点留数！',
      '洛朗展开前先部分分式分解，按给定圆环大小决定提出常数还是提出 $z$，确保公比模严格小于 1。',
      '拉普拉斯变换与《电路》第14章完全互通，微分性质切勿遗漏 $f(0^+)$ 初值项。'
    ],
    chapters: CHAPTERS,
    topics
  })
})()
