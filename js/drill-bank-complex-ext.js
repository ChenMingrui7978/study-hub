// 复变函数与积分变换全 8 章原创精编全解大题（+96 题，含原 24 题共 120 道全解大题）
// 100% 原创自编，零第三方商业教材版权内容；全部配套规范 LaTeX 详解与 10 分制 AI 批改细则
window.StudyDrillBankComplexExt = [
  // ===== 第 1 章：复数与复变函数（ch: 0，+7 题，共 10 题） =====
  {
    id: 'm-0-4', ch: 0, tag: '复数模与主辐角（第三象限避坑）', diff: '基础',
    q: '求复数 $z = -1 - \\sqrt{3}\\mathrm i$ 的模 $|z|$、主辐角 $\\arg z$ 及三角、指数表示式。',
    solution: '1. 点 $(-1, -\\sqrt{3})$ 位于**第三象限**，$|z| = \\sqrt{1 + 3} = 2$。\n2. 主辐角取值区间为 $(-\\pi, \\pi]$，故 $\\arg z = -\\pi + \\frac{\\pi}{3} = -\\frac{2\\pi}{3}$（切勿错写为 $+\\frac{4\\pi}{3}$！）。\n3. $z = 2\\left(\\cos\\left(-\\frac{2\\pi}{3}\\right) + \\mathrm i\\sin\\left(-\\frac{2\\pi}{3}\\right)\\right) = 2e^{-\\mathrm i\\frac{2\\pi}{3}}$。',
    rubric: '1) 算出模 2（3分）；2) 正确给出第三象限主辐角 -2π/3（5分）；3) 写出三角与指数式（2分）。'
  },
  {
    id: 'm-0-5', ch: 0, tag: '棣莫弗公式高次幂计算', diff: '基础',
    q: '用指数形式计算 $(1 + \\mathrm i)^{12}$。',
    solution: '1. $1 + \\mathrm i = \\sqrt{2}e^{\\mathrm i\\frac{\\pi}{4}}$。\n2. $(1+\\mathrm i)^{12} = (\\sqrt{2})^{12} e^{\\mathrm i 3\\pi} = 64 e^{\\mathrm i\\pi} = -64$。',
    rubric: '1) 化指数式 √2 e^{iπ/4}（5分）；2) 算出 -64（5分）。'
  },
  {
    id: 'm-0-6', ch: 0, tag: '复数开四次方全部复根', diff: '必考',
    q: '求 $\\sqrt[4]{-16}$ 的全部四个复根，并说明它们在复平面上的几何分布。',
    solution: '$-16 = 16e^{\\mathrm i\\pi}$，由开方公式：\n$$w_k = 2\\exp\\!\\left(\\mathrm i\\frac{\\pi + 2k\\pi}{4}\\right)\\quad(k=0,1,2,3)$$\n分别得 $w_0 = \\sqrt{2}(1+\\mathrm i),\\;w_1 = \\sqrt{2}(-1+\\mathrm i),\\;w_2 = \\sqrt{2}(-1-\\mathrm i),\\;w_3 = \\sqrt{2}(1-\\mathrm i)$，四根构成半径为 2 的圆内接正方形。',
    rubric: '1) 写出正确通式（4分）；2) 列出全部 4 个根及几何分布（6分）。'
  },
  {
    id: 'm-0-7', ch: 0, tag: '复方程表示平面几何曲线', diff: '基础',
    q: '指出方程 $|z - 2\\mathrm i| = |z + 2|$ 与 $|z - 1| + |z + 1| = 4$ 在复平面上分别表示什么几何图形。',
    solution: '1. $|z - 2\\mathrm i| = |z - (-2)|$ 表示到两点 $(0,2)$ 与 $(-2,0)$ 等距的点的轨迹，即**垂直平分线 $y = -x$**。\n2. $|z-1|+|z+1|=4$ 表示到焦点 $(\\pm 1, 0)$ 距离之和为 4 的**椭圆** $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$。',
    rubric: '1) 判定第一条为中垂线 y=-x（5分）；2) 判定第二条为椭圆（5分）。'
  },
  {
    id: 'm-0-8', ch: 0, tag: '复变函数极限不存在证明', diff: '中等',
    q: '证明当 $z\\to 0$ 时，函数 $f(z) = \\frac{\\operatorname{Re}(z)}{|z|}$ 的极限不存在。',
    solution: '沿实轴正向 $z=x\\to 0^+$ 时，$f(z) = \\frac{x}{x} = 1$；沿虚轴 $z=\\mathrm iy\\to 0$ 时，$f(z) = 0$。\n沿不同路径趋于 0 极限不等（$1\\neq 0$），故极限不存在！',
    rubric: '1) 构造两条不同路径（6分）；2) 得出极限不等故不存在（4分）。'
  },
  {
    id: 'm-0-9', ch: 0, tag: '单连通与多连通区域判定', diff: '基础',
    q: '判断区域 $D_1: 1 < |z - \\mathrm i| < 3$ 与 $D_2: \\operatorname{Re}(z) > 0$ 是否为区域、是否有界、是否为单连通区域。',
    solution: '1. $D_1$ 为开圆环，连通且开，是**有界多连通区域**（内部有洞 $|z-\\mathrm i|\\le 1$）。\n2. $D_2$ 为右半开平面，是**无界单连通区域**。',
    rubric: '1) 准确判定 D1 有界多连通（5分）；2) 准确判定 D2 无界单连通（5分）。'
  },
  {
    id: 'm-0-10', ch: 0, tag: '复数共轭运算与分式化简', diff: '基础',
    q: '将复数 $w = \\frac{2 + 3\\mathrm i}{1 - 2\\mathrm i} + \\overline{3 - 4\\mathrm i}$ 化为 $a + \\mathrm ib$ 标准形式。',
    solution: '$$\\frac{(2+3\\mathrm i)(1+2\\mathrm i)}{1+4} + (3+4\\mathrm i) = \\frac{-4+7\\mathrm i}{5} + 3 + 4\\mathrm i = 2.2 + 5.4\\mathrm i$$',
    rubric: '1) 正确分母实数化与取共轭（6分）；2) 算出 2.2+5.4i（4分）。'
  },

  // ===== 第 2 章：解析函数（ch: 1，+7 题，共 10 题） =====
  {
    id: 'm-1-4', ch: 1, tag: 'C-R 方程判定可导点与解析域', diff: '必考',
    q: '讨论函数 $f(z) = z \\operatorname{Re}(z)$ 在复平面上何处可导、何处解析，并求可导点处的导数。',
    solution: '1. 写为实虚部：$f(z) = (x+\\mathrm iy)x = x^2 + \\mathrm ixy$，故 $u=x^2, v=xy$（偏导均连续）。\n2. 列 C-R 方程：$u_x=2x=v_y=x \\implies x=0$；$u_y=0=-v_x=-y \\implies y=0$。\n3. 仅在原点 $z=0$ 处满足 C-R 方程，故**仅在 $z=0$ 可导**（$f\'(0)=u_x+\\mathrm iv_x|_0 = 0$），但在复平面上**处处不解析**！',
    rubric: '1) 拆出 u, v 并列 C-R 方程解出 z=0（6分）；2) 区分点可导与处处不解析（4分）。'
  },
  {
    id: 'm-1-5', ch: 1, tag: '由 C-R 方程定未知常数使函数解析', diff: '必考',
    q: '已知 $f(z) = (x^2 + axy + by^2) + \\mathrm i(cx^2 + 2xy - y^2)$ 在全复平面解析，求常数 $a, b, c$ 并写出 $f(z)$ 关于 $z$ 的表达式。',
    solution: '1. $u_x = 2x + ay,\\;u_y = ax + 2by,\\;v_x = 2cx + 2y,\\;v_y = 2x - 2y$。\n2. 由 $u_x = v_y \\implies a = -2$；由 $u_y = -v_x \\implies a = -2c \\implies c = 1$，$2b = -2 \\implies b = -1$。\n3. 故 $f(z) = (x^2 - y^2 - 2xy) + \\mathrm i(x^2 - y^2 + 2xy) = (1 + \\mathrm i)z^2$！',
    rubric: '1) 列 C-R 方程解得 a=-2, b=-1, c=1（6分）；2) 整理为 (1+i)z²（4分）。'
  },
  {
    id: 'm-1-6', ch: 1, tag: '复对数函数全部值与主值', diff: '基础',
    q: '求 $\\operatorname{Ln}(-1 + \\mathrm i)$ 的全部值及主值 $\\ln(-1 + \\mathrm i)$。',
    solution: '|-1+i| = $\\sqrt{2}$，主辐角 $\\arg(-1+\\mathrm i) = \\frac{3\\pi}{4}$：\n$$\\operatorname{Ln}(-1+\\mathrm i) = \\ln\\sqrt{2} + \\mathrm i\\left(\\frac{3\\pi}{4} + 2k\\pi\\right)\\;(k\\in\\mathbb Z)$$\n主值取 $k=0$：$\\ln(-1+\\mathrm i) = \\frac{1}{2}\\ln 2 + \\mathrm i\\frac{3\\pi}{4}$。',
    rubric: '1) 正确求模与第二象限主辐角 3π/4（5分）；2) 写出多值与主值（5分）。'
  },
  {
    id: 'm-1-7', ch: 1, tag: '一般复幂函数计算', diff: '必考',
    q: '求 $(-1)^{\\mathrm i}$ 与 $(1+\\mathrm i)^{\\mathrm i}$ 的主值。',
    solution: '1. $(-1)^{\\mathrm i}$ 主值 $= e^{\\mathrm i\\ln(-1)} = e^{\\mathrm i(\\mathrm i\\pi)} = e^{-\\pi}$。\n2. $(1+\\mathrm i)^{\\mathrm i}$ 主值 $= e^{\\mathrm i(\\frac{1}{2}\\ln 2 + \\mathrm i\\frac{\\pi}{4})} = e^{-\\frac{\\pi}{4}}\\left(\\cos\\frac{\\ln 2}{2} + \\mathrm i\\sin\\frac{\\ln 2}{2}\\right)$。',
    rubric: '1) 算出 e^{-π}（5分）；2) 算出第二问主值（5分）。'
  },
  {
    id: 'm-1-8', ch: 1, tag: '复指数方程与复三角方程求解', diff: '重点',
    q: '求解复方程：(1) $e^z = -2$；(2) $\\cos z = 2$。',
    solution: '1. $z = \\operatorname{Ln}(-2) = \\ln 2 + \\mathrm i(2k+1)\\pi\\;(k\\in\\mathbb Z)$。\n2. $\\frac{e^{\\mathrm iz}+e^{-\\mathrm iz}}{2} = 2 \\implies e^{2\\mathrm iz} - 4e^{\\mathrm iz} + 1 = 0 \\implies e^{\\mathrm iz} = 2\\pm\\sqrt{3}$，故 $\\mathrm iz = \\ln(2\\pm\\sqrt{3}) + 2k\\pi\\mathrm i \\implies z = 2k\\pi - \\mathrm i\\ln(2\\pm\\sqrt{3}) = 2k\\pi \\pm \\mathrm i\\ln(2+\\sqrt{3})$。',
    rubric: '1) 解出 e^z=-2（4分）；2) 换元解出 cos z=2 全部解（6分）。'
  },
  {
    id: 'm-1-9', ch: 1, tag: '解析函数实部为常数则恒为常数', diff: '基础',
    q: '证明：若函数 $f(z) = u + \\mathrm iv$ 在区域 $D$ 内解析且模 $|f(z)|$ 恒为常数 $C$，则 $f(z)$ 在 $D$ 内必为常数。',
    solution: '若 $C=0$ 则 $f\\equiv 0$。若 $C>0$，对 $u^2+v^2=C^2$ 求偏导得 $uu_x+vv_x=0$ 与 $uu_y+vv_y=0$；代入 C-R 方程 $u_y=-v_x, v_y=u_x$ 得 $-uv_x + vu_x = 0$。因系数行列式 $u^2+v^2=C^2\\neq 0$，必有 $u_x=v_x=0 \\implies f\'(z)\\equiv 0$，故 $f(z)$ 恒为常数！',
    rubric: '1) 结合 C-R 方程建立齐次方程组（6分）；2) 由行列式非零推出 f\'(z)=0（4分）。'
  },
  {
    id: 'm-1-10', ch: 1, tag: '极坐标形式 C-R 方程', diff: '中等',
    q: '验证主值对数函数 $f(z) = \\ln r + \\mathrm i\\theta\\;(-\\pi<\\theta<\\pi, r>0)$ 满足极坐标形式 C-R 方程，并求其导数。',
    solution: '极坐标 C-R 方程为 $u_r = \\frac{1}{r}v_\\theta,\\;v_r = -\\frac{1}{r}u_\\theta$。\n代入：$u_r = \\frac{1}{r} = \\frac{1}{r}(1)$，$v_r = 0 = -\\frac{1}{r}(0)$ 均成立！\n导数 $f\'(z) = e^{-\\mathrm i\\theta}(u_r + \\mathrm iv_r) = \\frac{1}{r e^{\\mathrm i\\theta}} = \\frac{1}{z}$。',
    rubric: '1) 写出极坐标 C-R 并验证（6分）；2) 推出导数 1/z（4分）。'
  },

  // ===== 第 3 章：复变函数的积分（ch: 2，+7 题，共 10 题） =====
  {
    id: 'm-2-4', ch: 2, tag: '参数化路径直接积分', diff: '基础',
    q: '沿连接原点 $0$ 到 $1+\\mathrm i$ 的直线段 $C$ 计算积分 $\\int_C \\bar z\\,\\mathrm dz$。',
    solution: '参数化直线段：$z(t) = (1+\\mathrm i)t\\;(0\\le t\\le 1)$，$\\bar z = (1-\\mathrm i)t$，$\\mathrm dz = (1+\\mathrm i)\\mathrm dt$。\n$$\\int_0^1 (1-\\mathrm i)(1+\\mathrm i)t\\,\\mathrm dt = \\int_0^1 2t\\,\\mathrm dt = 1$$',
    rubric: '1) 正确参数化路径（5分）；2) 算出积分值为 1（5分）。'
  },
  {
    id: 'm-2-5', ch: 2, tag: '柯西-古萨定理快速判零', diff: '基础',
    q: '计算正向闭路积分 $\\oint_{|z|=1} \\frac{\\sin z}{z^2 - 4}\\,\\mathrm dz$。',
    solution: '被积函数奇点为 $z = \\pm 2$，均严格位于闭路 $|z|=1$ 的**外部**！\n故被积函数在 $|z|\\le 1$ 上处处解析，由柯西-古萨定理，积分值直接为 **$0$**！',
    rubric: '1) 找出奇点 ±2 均在圆外（5分）；2) 由柯西定理直接判 0（5分）。'
  },
  {
    id: 'm-2-6', ch: 2, tag: '柯西积分公式标准计算', diff: '必考',
    q: '计算正向闭路积分 $I = \\oint_{|z|=2} \\frac{\\cos z}{z - \\pi/2}\\,\\mathrm dz$。',
    solution: '奇点 $z_0 = \\frac{\\pi}{2} \\approx 1.57 < 2$ 在闭路内部，分子 $f(z)=\\cos z$ 全平面解析：\n$$I = 2\\pi\\mathrm i\\cdot f\\!\\left(\\frac{\\pi}{2}\\right) = 2\\pi\\mathrm i\\cos\\frac{\\pi}{2} = 0$$',
    rubric: '1) 判断 π/2 在 |z|=2 内并套柯西公式（6分）；2) 算出结果为 0（4分）。'
  },
  {
    id: 'm-2-7', ch: 2, tag: '高阶导数公式（三阶分母）', diff: '必考',
    q: '计算正向闭路积分 $I = \\oint_{|z-1|=2} \\frac{e^{2z}}{(z - 1)^3}\\,\\mathrm dz$。',
    solution: '令 $f(z) = e^{2z}$，奇点 $z_0=1$ 在圆内，分母为 $(z-1)^{2+1}$（$n=2$）：\n$$I = \\frac{2\\pi\\mathrm i}{2!} f\'\'(1) = \\pi\\mathrm i (4e^2) = 4\\pi\\mathrm i e^2$$',
    rubric: '1) 正确识别 n=2 与除以 2!（5分）；2) 算出 4πi e²（5分）。'
  },
  {
    id: 'm-2-8', ch: 2, tag: '复合闭路定理拆多奇点', diff: '必考',
    q: '计算正向闭路积分 $I = \\oint_{|z|=3} \\frac{1}{(z-1)(z+2)}\\,\\mathrm dz$。',
    solution: '奇点 $1, -2$ 均在 $|z|=3$ 内，拆部分分式：$\\frac{1}{(z-1)(z+2)} = \\frac{1}{3}\\left(\\frac{1}{z-1} - \\frac{1}{z+2}\\right)$。\n由柯西积分公式：$I = \\frac{1}{3}(2\\pi\\mathrm i - 2\\pi\\mathrm i) = 0$！',
    rubric: '1) 部分分式或复合闭路拆分（5分）；2) 算出两项相消为 0（5分）。'
  },
  {
    id: 'm-2-9', ch: 2, tag: '由已知调和实部 u 构造解析函数', diff: '必考',
    q: '验证 $u(x,y) = x^3 - 3xy^2 + 2x$ 为调和函数，并求满足 $f(0)=\\mathrm i$ 的解析函数 $f(z) = u + \\mathrm iv$。',
    solution: '1. $u_{xx}=6x, u_{yy}=-6x \\implies u_{xx}+u_{yy}=0$，是调和函数。\n2. 由 C-R：$v_y = u_x = 3x^2 - 3y^2 + 2 \\implies v = 3x^2 y - y^3 + 2y + \\varphi(x)$。\n对 $x$ 求导匹配 $-u_y$：$6xy + \\varphi\'(x) = 6xy \\implies \\varphi(x) = C$。\n3. 由 $f(0) = \\mathrm i C = \\mathrm i \\implies C = 1$，故 $f(z) = z^3 + 2z + \\mathrm i$！',
    rubric: '1) 验证调和（2分）；2) 偏积分求得 v（5分）；3) 定常数并写成 z³+2z+i（3分）。'
  },
  {
    id: 'm-2-10', ch: 2, tag: '负向（顺时针）闭路积分符号陷阱', diff: '重点',
    q: '计算沿**顺时针方向**闭路 $|z|=2$ 的积分 $I = \\oint_{|z|=2^-} \\frac{z^2 + 1}{z - 1}\\,\\mathrm dz$。',
    solution: '奇点 $z=1$ 在圆内，**顺时针负向加负号**：\n$$I = -2\\pi\\mathrm i (1^2 + 1) = -4\\pi\\mathrm i$$',
    rubric: '1) 识别顺时针加负号（5分）；2) 算出 -4πi（5分）。'
  },

  // ===== 第 4 章：级数（ch: 3，+7 题，共 10 题） =====
  {
    id: 'm-3-4', ch: 3, tag: '幂级数收敛半径求法', diff: '基础',
    q: '求幂级数 $\\sum_{n=1}^\\infty \\frac{2^n}{n^2}(z - \\mathrm i)^n$ 的收敛半径 $R$ 与收敛圆域。',
    solution: '比值法：$\\lim_{n\\to\\infty}\\left|\\frac{c_{n+1}}{c_n}\\right| = \\lim_{n\\to\\infty}\\frac{2n^2}{(n+1)^2} = 2 \\implies R = \\frac{1}{2}$。\n收敛圆域为 $|z - \\mathrm i| < \\frac{1}{2}$。',
    rubric: '1) 算出 R=1/2（6分）；2) 写出收敛圆域 |z-i|<1/2（4分）。'
  },
  {
    id: 'm-3-5', ch: 3, tag: '由最近奇点直判泰勒收敛半径', diff: '基础',
    q: '不作展开，直接求出 $f(z) = \\frac{1}{z^2 + 2z + 5}$ 在 $z_0 = 1$ 处的泰勒展开收敛半径 $R$。',
    solution: '奇点为 $z^2+2z+5=0 \\implies z = -1 \\pm 2\\mathrm i$。\n展开中心 $z_0 = 1$ 到两奇点的距离均为 $|1 - (-1\\pm 2\\mathrm i)| = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}$，故 $R = 2\\sqrt{2}$！',
    rubric: '1) 找出奇点 -1±2i（5分）；2) 算出到 z_0=1 距离 2√2（5分）。'
  },
  {
    id: 'm-3-6', ch: 3, tag: '非原点中心泰勒展开', diff: '必考',
    q: '将 $f(z) = \\frac{1}{z + 2}$ 在 $z_0 = 1$ 处展开为泰勒级数，并写出收敛圆域。',
    solution: '凑 $z - 1$：$$f(z) = \\frac{1}{3 + (z-1)} = \\frac{1}{3}\\cdot\\frac{1}{1 - \\left(-\\frac{z-1}{3}\\right)} = \\sum_{n=0}^\\infty \\frac{(-1)^n}{3^{n+1}}(z-1)^n$$\n收敛域：$|z - 1| < 3$。',
    rubric: '1) 正确凑出 (z-1)/3 展开（7分）；2) 给出收敛域 |z-1|<3（3分）。'
  },
  {
    id: 'm-3-7', ch: 3, tag: '洛朗展开·三区域全展开对比', diff: '必考',
    q: '将 $f(z) = \\frac{1}{z(z - 2)}$ 在区域 $|z| > 2$ 内展开为洛朗级数。',
    solution: '部分分式 $f(z) = \\frac{1}{2}\\left(\\frac{1}{z-2} - \\frac{1}{z}\\right)$。在 $|z|>2$ 中「大吃小」提 $z$：\n$$\\frac{1}{z-2} = \\frac{1}{z}\\cdot\\frac{1}{1 - 2/z} = \\sum_{n=0}^\\infty \\frac{2^n}{z^{n+1}}$$\n故 $f(z) = \\frac{1}{2}\\left(\\sum_{n=0}^\\infty\\frac{2^n}{z^{n+1}} - \\frac{1}{z}\\right) = \\sum_{n=1}^\\infty \\frac{2^{n-1}}{z^{n+1}}$。',
    rubric: '1) 在 |z|>2 正确提取 z 展开（6分）；2) 合并消去 1/z 项（4分）。'
  },
  {
    id: 'm-3-8', ch: 3, tag: '非原点中心圆环洛朗展开', diff: '必考',
    q: '将 $f(z) = \\frac{1}{z(z - 1)}$ 在圆环 $0 < |z - 1| < 1$ 内展开为洛朗级数。',
    solution: '令 $t = z - 1$（$0 < |t| < 1$），则 $z = 1 + t$：\n$$f(z) = \\frac{1}{t(1+t)} = \\frac{1}{t}\\sum_{n=0}^\\infty (-1)^n t^n = \\frac{1}{z-1} + \\sum_{n=0}^\\infty (-1)^{n+1}(z-1)^n$$',
    rubric: '1) 换元 t=z-1 展开（6分）；2) 写回 (z-1) 幂次（4分）。'
  },
  {
    id: 'm-3-9', ch: 3, tag: '含本性奇点函数洛朗展开', diff: '重点',
    q: '将 $f(z) = z^2 e^{1/z}$ 在 $0 < |z| < \\infty$ 内展开为洛朗级数，并直接读出 $z=0$ 处的留数 $c_{-1}$。',
    solution: '$$z^2 e^{1/z} = z^2\\sum_{n=0}^\\infty \\frac{1}{n! z^n} = z^2 + z + \\frac{1}{2!} + \\frac{1}{3! z} + \\frac{1}{4! z^2} + \\cdots$$\n直接读出 $1/z$ 的系数：$\\operatorname{Res}[f, 0] = c_{-1} = \\frac{1}{3!} = \\frac{1}{6}$！',
    rubric: '1) 正确展开至负幂项（6分）；2) 准确读出 c_{-1}=1/6（4分）。'
  },
  {
    id: 'm-3-10', ch: 3, tag: '已知洛朗展式反算闭路积分', diff: '基础',
    q: '利用 $\\sin\\frac{1}{z}$ 在 $0<|z|<\\infty$ 的洛朗展式，求积分 $\\oint_{|z|=1} \\sin\\frac{1}{z}\\,\\mathrm dz$。',
    solution: '$\\sin\\frac{1}{z} = \\frac{1}{z} - \\frac{1}{3! z^3} + \\cdots$，其 $1/z$ 项系数 $c_{-1} = 1$。\n由洛朗系数公式，积分 $= 2\\pi\\mathrm i c_{-1} = 2\\pi\\mathrm i$！',
    rubric: '1) 读出 c_{-1}=1（5分）；2) 乘 2πi 得 2πi（5分）。'
  },

  // ===== 第 5 章：留数及其应用（ch: 4，+7 题，共 10 题） =====
  {
    id: 'm-4-4', ch: 4, tag: '孤立奇点类型精准判别', diff: '必考',
    q: '判断以下函数在 $z=0$ 处的孤立奇点类型：(1) $\\frac{\\sin z}{z}$；(2) $\\frac{1 - \\cos z}{z^4}$；(3) $e^{1/z^2}$。',
    solution: '1. $\\lim_{z\\to 0}\\frac{\\sin z}{z} = 1$（有限），故为**可去奇点**（留数 $=0$）。\n2. $1-\\cos z = \\frac{z^2}{2}-\\cdots$，$z=0$ 是分子 2 级零点、分母 4 级零点，故为 **$4-2=2$ 级极点**。\n3. 洛朗展开含无穷多负幂项，故为**本性奇点**。',
    rubric: '1) 判可去奇点（3分）；2) 判 2 级极点（4分）；3) 判本性奇点（3分）。'
  },
  {
    id: 'm-4-5', ch: 4, tag: '单极点规则 III（P/Q\'）秒算留数', diff: '必考',
    q: '用规则 III 计算 $f(z) = \\frac{e^z}{z^2 + 1}$ 在两个单极点 $z = \\pm\\mathrm i$ 处的留数。',
    solution: '令 $P(z)=e^z, Q(z)=z^2+1, Q\'(z)=2z$：\n$$\\operatorname{Res}[f, \\mathrm i] = \\frac{e^{\\mathrm i}}{2\\mathrm i},\\qquad \\operatorname{Res}[f, -\\mathrm i] = \\frac{e^{-\\mathrm i}}{-2\\mathrm i}$$',
    rubric: '1) 正确使用 P(z_0)/Q\'(z_0)（5分）；2) 算出两留数（5分）。'
  },
  {
    id: 'm-4-6', ch: 4, tag: '高阶极点求留数', diff: '必考',
    q: '计算 $f(z) = \\frac{z}{(z - 1)^3}$ 在 $z=1$ 处的留数与正向积分 $\\oint_{|z|=2} f(z)\\,\\mathrm dz$。',
    solution: '三级极点套导数公式（$m=3$）：\n$$\\operatorname{Res}[f, 1] = \\frac{1}{2!}\\left.\\frac{\\mathrm d^2}{\\mathrm dz^2}(z)\\right|_{z=1} = 0 \\implies \\oint_{|z|=2} f(z)\\,\\mathrm dz = 0$$\n（直接展开 $z=(z-1)+1$ 得 $\\frac{1}{(z-1)^2}+\\frac{1}{(z-1)^3}$，确实无 $\\frac{1}{z-1}$ 项！）。',
    rubric: '1) 用导数公式或直接展开得留数 0（7分）；2) 得出积分为 0（3分）。'
  },
  {
    id: 'm-4-7', ch: 4, tag: '无穷远点留数巧算大闭路积分', diff: '压轴',
    q: '利用无穷远点留数计算积分 $I = \\oint_{|z|=2} \\frac{z^{10}}{(z^2 + 1)(z^9 - 1)}\\,\\mathrm dz$。',
    solution: '所有有限奇点（$|z|=1$）全在 $|z|=2$ 内部，直接转求无穷远点留数：\n$$I = -2\\pi\\mathrm i\\operatorname{Res}[f, \\infty] = 2\\pi\\mathrm i\\operatorname{Res}\\!\\left[\\frac{1}{z^2}f\\!\\left(\\frac{1}{z}\\right), 0\\right]$$\n计算 $\\frac{1}{z^2}f\\!\\left(\\frac{1}{z}\\right) = \\frac{1}{z(1+z^2)(1-z^9)}$，在 $z=0$ 为单极点，留数 $= 1$！\n故 $I = 2\\pi\\mathrm i$！（1 行秒杀 11 个极点！）。',
    rubric: '1) 正确转成 -2πi Res[f,∞]（5分）；2) 算出 0 处留数为 1 得 2πi（5分）。'
  },
  {
    id: 'm-4-8', ch: 4, tag: '留数算三角函数有理式定积分', diff: '必考',
    q: '用留数定理计算实积分 $I = \\int_0^{2\\pi} \\frac{\\mathrm d\\theta}{5 + 3\\cos\\theta}$。',
    solution: '令 $z=e^{\\mathrm i\\theta},\\;\\cos\\theta=\\frac{z+z^{-1}}{2},\\;\\mathrm d\\theta=\\frac{\\mathrm dz}{\\mathrm iz}$：\n$$I = \\oint_{|z|=1} \\frac{2\\,\\mathrm dz}{\\mathrm i(3z^2 + 10z + 3)} = \\frac{2}{\\mathrm i}\\oint_{|z|=1} \\frac{\\mathrm dz}{(3z+1)(z+3)}$$\n单位圆内唯一单极点 $z = -\\frac{1}{3}$，留数 $= \\frac{1}{3(-\\frac{1}{3}+3)} = \\frac{1}{8}$。\n故 $I = \\frac{2}{\\mathrm i}\\cdot 2\\pi\\mathrm i\\cdot\\frac{1}{8} = \\frac{\\pi}{2}$！',
    rubric: '1) 正确换元转为单位圆闭路积分（4分）；2) 只取圆内极点 -1/3 算留数 1/8（4分）；3) 算出 π/2（2分）。'
  },
  {
    id: 'm-4-9', ch: 4, tag: '留数算含 cos(ax) 傅里叶型实积分', diff: '必考',
    q: '用留数定理计算 $I = \\int_{-\\infty}^{+\\infty} \\frac{\\cos(2x)}{x^2 + 4}\\,\\mathrm dx$。',
    solution: '构造辅助函数 $g(z) = \\frac{e^{\\mathrm i2z}}{z^2 + 4}$，上半平面唯一单极点 $z = 2\\mathrm i$：\n$$\\operatorname{Res}[g, 2\\mathrm i] = \\frac{e^{-4}}{4\\mathrm i}$$\n故 $I = \\operatorname{Re}\\left(2\\pi\\mathrm i\\cdot\\frac{e^{-4}}{4\\mathrm i}\\right) = \\frac{\\pi}{2}e^{-4}$！',
    rubric: '1) 换 e^{i2z} 找上半极点 2i（5分）；2) 算出 πe^{-4}/2（5分）。'
  },
  {
    id: 'm-4-10', ch: 4, tag: '留数算有理分式无穷积分', diff: '重点',
    q: '用留数定理计算 $I = \\int_0^{+\\infty} \\frac{\\mathrm dx}{(x^2 + 1)(x^2 + 4)}$。',
    solution: '偶函数取半：上半平面两单极点 $z=\\mathrm i$ 与 $z=2\\mathrm i$：\n• $\\operatorname{Res}[f, \\mathrm i] = \\frac{1}{2\\mathrm i(3)} = \\frac{1}{6\\mathrm i}$；\n• $\\operatorname{Res}[f, 2\\mathrm i] = \\frac{1}{(-3)(4\\mathrm i)} = -\\frac{1}{12\\mathrm i}$。\n故 $I = \\frac{1}{2}\\cdot 2\\pi\\mathrm i\\left(\\frac{1}{6\\mathrm i} - \\frac{1}{12\\mathrm i}\\right) = \\frac{\\pi}{12}$！',
    rubric: '1) 算出两上半极点留数（6分）；2) 取半算出 π/12（4分）。'
  },

  // ===== 第 6 章：共形映射（ch: 5，+7 题，共 10 题） =====
  {
    id: 'm-5-4', ch: 5, tag: '分式线性映射三点定交比', diff: '必考',
    q: '求将 $z_1=0, z_2=1, z_3=\\infty$ 依次映射为 $w_1=1, w_2=\\mathrm i, w_3=-1$ 的分式线性映射 $w(z)$。',
    solution: '由交比不变式（含 $\\infty$ 消去对应因子）：\n$$\\frac{w - 1}{w + 1}\\cdot\\frac{\\mathrm i + 1}{\\mathrm i - 1} = \\frac{z - 0}{1 - 0} = z$$\n注意到 $\\frac{\\mathrm i+1}{\\mathrm i-1} = -\\mathrm i$，故 $\\frac{w-1}{w+1} = \\mathrm iz \\implies w = \\frac{1 + \\mathrm iz}{1 - \\mathrm iz}$！（验算三点全吻合！）。',
    rubric: '1) 正确写出交比式并处理 ∞（5分）；2) 解得 w=(1+iz)/(1-iz)（5分）。'
  },
  {
    id: 'm-5-5', ch: 5, tag: '单位圆盘映为单位圆盘标准式', diff: '必考',
    q: '求将单位圆盘 $|z|<1$ 映为 $|w|<1$，且满足 $w(1/2) = 0,\\;\\arg w\'(1/2) = 0$ 的分式线性映射。',
    solution: '套用标准式 $w = e^{\\mathrm i\\theta}\\frac{z - z_0}{1 - \\bar z_0 z} = e^{\\mathrm i\\theta}\\frac{z - 1/2}{1 - z/2}$。\n求导 $w\'(1/2) = e^{\\mathrm i\\theta}\\frac{1}{3/4} = \\frac{4}{3}e^{\\mathrm i\\theta}$，由 $\\arg w\'(1/2)=0 \\implies \\theta=0$，故 $w = \\frac{2z - 1}{2 - z}$。',
    rubric: '1) 正确套用单位圆标准式（5分）；2) 由导数辐角定 θ=0 得 (2z-1)/(2-z)（5分）。'
  },
  {
    id: 'm-5-6', ch: 5, tag: '角形域经幂函数展为上半平面', diff: '重点',
    q: '求将角形域 $0 < \\arg z < \\frac{\\pi}{4}$ 共形映射为上半平面 $\\operatorname{Im}(w) > 0$ 的解析函数。',
    solution: '将张角 $\\frac{\\pi}{4}$ 放大 4 倍至 $\\pi$，直接取幂函数：$w = z^4$！（验证内点 $z = e^{\\mathrm i\\pi/8} \\mapsto w = \\mathrm i$ 确在上半平面！）。',
    rubric: '1) 确定幂次 4 得 w=z⁴（7分）；2) 代内点验证（3分）。'
  },
  {
    id: 'm-5-7', ch: 5, tag: '水平带形域经指数函数映射', diff: '重点',
    q: '求将水平带形域 $0 < \\operatorname{Im}(z) < 2$ 共形映射为上半平面 $\\operatorname{Im}(w) > 0$ 的映射。',
    solution: '先缩放使虚部区间变为 $(0, \\pi)$：$\\zeta = \\frac{\\pi}{2}z$，再取指数映射 $w = e^{\\zeta} = e^{\\frac{\\pi}{2}z}$！',
    rubric: '1) 确定缩放系数 π/2（5分）；2) 写出 w=e^{πz/2}（5分）。'
  },
  {
    id: 'm-5-8', ch: 5, tag: '关于圆周的对称点计算', diff: '基础',
    q: '求点 $z_1 = 2 + 2\\mathrm i$ 关于圆周 $|z| = 2$ 的对称点 $z_1^*$。',
    solution: '关于圆 $|z - a| = R$ 的对称点满足 $(z^* - a)(\\overline{z_1 - a}) = R^2$，这里 $a=0, R=2$：\n$$z_1^* = \\frac{4}{\\bar z_1} = \\frac{4}{2 - 2\\mathrm i} = 1 + \\mathrm i$$',
    rubric: '1) 正确使用对称点公式 R²/z̄（5分）；2) 算出 1+i（5分）。'
  },
  {
    id: 'm-5-9', ch: 5, tag: '映射导数的伸缩率与旋转角', diff: '基础',
    q: '求映射 $w = z^2$ 在点 $z_0 = 1 + \\mathrm i$ 处的伸缩率 $|w\'(z_0)|$ 与旋转角 $\\arg w\'(z_0)$。',
    solution: '$w\'(z) = 2z \\implies w\'(1+\\mathrm i) = 2 + 2\\mathrm i = 2\\sqrt{2}e^{\\mathrm i\\frac{\\pi}{4}}$。\n伸缩率为 $2\\sqrt{2}$，旋转角为 $\\frac{\\pi}{4}$（$45^\\circ$）。',
    rubric: '1) 求导代入得 2+2i（5分）；2) 给出伸缩率 2√2 与旋转角 π/4（5分）。'
  },
  {
    id: 'm-5-10', ch: 5, tag: '组合映射：第一象限映为单位圆盘', diff: '必考',
    q: '构造一个将第一象限（$x>0, y>0$）共形映射为单位圆盘 $|w|<1$ 的解析函数。',
    solution: '两步组合：\n1. 先用 $\\zeta = z^2$ 将第一象限展开为上半平面 $\\operatorname{Im}(\\zeta) > 0$；\n2. 再用 $w = \\frac{\\zeta - \\mathrm i}{\\zeta + \\mathrm i}$ 将上半平面映为单位圆盘。\n复合得：$w = \\frac{z^2 - \\mathrm i}{z^2 + \\mathrm i}$（验证内点 $z=1+\\mathrm i \\implies \\zeta=2\\mathrm i \\implies w=\\frac{1}{3}$ 在单位圆内！）。',
    rubric: '1) 分两步构造组合映射（7分）；2) 代内点检验正确（3分）。'
  },

  // ===== 第 7 章：傅里叶变换（ch: 6，+7 题，共 10 题） =====
  {
    id: 'm-6-4', ch: 6, tag: '单边指数衰减信号傅里叶变换', diff: '基础',
    q: '计算因果指数衰减信号 $f(t) = e^{-at}\\varepsilon(t)\\;(a>0)$ 的傅里叶变换 $F(\\omega)$ 及其幅频谱 $|F(\\omega)|$。',
    solution: '$$F(\\omega) = \\int_0^\\infty e^{-(a+\\mathrm i\\omega)t}\\,\\mathrm dt = \\frac{1}{a + \\mathrm i\\omega},\\qquad |F(\\omega)| = \\frac{1}{\\sqrt{a^2 + \\omega^2}}$$',
    rubric: '1) 算出 1/(a+iω)（6分）；2) 写出幅频谱（4分）。'
  },
  {
    id: 'm-6-5', ch: 6, tag: '矩形脉冲频谱与抽样函数 Sa', diff: '必考',
    q: '求宽为 $2\\tau$、高为 $E$ 的对称矩形脉冲（$|t|<\\tau$ 时为 $E$，其余为 0）的傅里叶变换 $F(\\omega)$。',
    solution: '$$F(\\omega) = \\int_{-\\tau}^\\tau E e^{-\\mathrm i\\omega t}\\,\\mathrm dt = \\frac{2E\\sin(\\omega\\tau)}{\\omega} = 2E\\tau\\,\\mathrm{Sa}(\\omega\\tau)$$',
    rubric: '1) 积分化为 sin(ωτ)（6分）；2) 整理为 2Eτ Sa(ωτ)（4分）。'
  },
  {
    id: 'm-6-6', ch: 6, tag: '傅里叶对称性秒求 Sa 函数频谱', diff: '必考',
    q: '利用对称性（对偶性）直接求 $f(t) = \\frac{\\sin(2t)}{\\pi t}$ 的傅里叶变换 $F(\\omega)$。',
    solution: '已知门函数 $g_{4}(t)\\;(|t|<2) \\leftrightarrow \\frac{2\\sin(2\\omega)}{\\omega}$，由对称性 $\\mathcal F\\{F(t)\\} = 2\\pi f(-\\omega)$：\n$$\\mathcal F\\!\\left\\{\\frac{\\sin(2t)}{\\pi t}\\right\\} = \\begin{cases}1, & |\\omega| < 2 \\\\ 0, & |\\omega| > 2\\end{cases}$$',
    rubric: '1) 正确应用对偶对称性（6分）；2) 准确给出理想低通门函数 |ω|<2（4分）。'
  },
  {
    id: 'm-6-7', ch: 6, tag: '调制（频移）性质求余弦脉冲频谱', diff: '必考',
    q: '已知 $f(t) \\leftrightarrow F(\\omega)$，求已调信号 $y(t) = f(t)\\cos(\\omega_0 t)$ 的傅里叶变换 $Y(\\omega)$。',
    solution: '由欧拉公式 $\\cos\\omega_0 t = \\frac{1}{2}(e^{\\mathrm i\\omega_0 t}+e^{-\\mathrm i\\omega_0 t})$ 与频移性质：\n$$Y(\\omega) = \\frac{1}{2}\\left[F(\\omega - \\omega_0) + F(\\omega + \\omega_0)\\right]$$',
    rubric: '1) 展开余弦并应用频移（6分）；2) 得出半幅双边搬移谱（4分）。'
  },
  {
    id: 'm-6-8', ch: 6, tag: '广义函数 δ(t) 与直流 1 的变换对', diff: '基础',
    q: '写出 $\\delta(t - t_0)$、直流常数 $1$ 与 $\\cos(\\omega_0 t)$ 的傅里叶变换。',
    solution: '• $\\mathcal F\\{\\delta(t-t_0)\\} = e^{-\\mathrm i\\omega t_0}$；\n• $\\mathcal F\\{1\\} = 2\\pi\\delta(\\omega)$；\n• $\\mathcal F\\{\\cos\\omega_0 t\\} = \\pi[\\delta(\\omega-\\omega_0) + \\delta(\\omega+\\omega_0)]$。',
    rubric: '三个广义变换对依次 3、3、4 分。'
  },
  {
    id: 'm-6-9', ch: 6, tag: '傅里叶卷积定理与帕塞瓦尔能量', diff: '重点',
    q: '利用帕塞瓦尔（Parseval）等式 $\\int_{-\\infty}^\\infty |f(t)|^2\\,\\mathrm dt = \\frac{1}{2\\pi}\\int_{-\\infty}^\\infty |F(\\omega)|^2\\,\\mathrm d\\omega$ 计算积分 $\\int_{-\\infty}^\\infty \\frac{\\mathrm d\\omega}{(a^2 + \\omega^2)}\\;(a>0)$。',
    solution: '取 $f(t) = e^{-at}\\varepsilon(t) \\leftrightarrow F(\\omega) = \\frac{1}{a+\\mathrm i\\omega}$，时域能量 $\\int_0^\\infty e^{-2at}\\,\\mathrm dt = \\frac{1}{2a}$。\n由帕塞瓦尔等式：$\\frac{1}{2\\pi}\\int_{-\\infty}^\\infty \\frac{\\mathrm d\\omega}{a^2+\\omega^2} = \\frac{1}{2a} \\implies \\int_{-\\infty}^\\infty \\frac{\\mathrm d\\omega}{a^2+\\omega^2} = \\frac{\\pi}{a}$！',
    rubric: '1) 选对变换对算时域能量 1/(2a)（5分）；2) 推出积分 π/a（5分）。'
  },
  {
    id: 'm-6-10', ch: 6, tag: '展缩与反转性质综合计算', diff: '基础',
    q: '已知 $\\mathcal F\\{f(t)\\} = F(\\omega)$，求 $\\mathcal F\\{f(-2t + 4)\\}$。',
    solution: '改写为 $f(-2(t - 2))$：先展缩（$a=-2, |a|=2$）得 $\\frac{1}{2}F\\!\\left(-\\frac{\\omega}{2}\\right)$，再右移 $2$ 乘 $e^{-\\mathrm i2\\omega}$：\n$$\\mathcal F\\{f(-2t+4)\\} = \\frac{1}{2}e^{-\\mathrm i2\\omega}F\\!\\left(-\\frac{\\omega}{2}\\right)$$',
    rubric: '1) 正确提取 -2(t-2)（5分）；2) 系数 1/2 不丢绝对值且时移因子正确（5分）。'
  },

  // ===== 第 8 章：拉普拉斯变换（ch: 7，+7 题，共 10 题） =====
  {
    id: 'm-7-4', ch: 7, tag: '拉氏频域微分求 t·sin(ωt) 变换', diff: '基础',
    q: '利用频域微分性质 $\\mathcal L\\{t f(t)\\} = -F\'(s)$，求 $t\\sin(\\omega t)\\varepsilon(t)$ 的拉氏变换。',
    solution: '已知 $\\mathcal L\\{\\sin\\omega t\\} = \\frac{\\omega}{s^2+\\omega^2}$，对其求导并加负号：\n$$\\mathcal L\\{t\\sin\\omega t\\} = -\\frac{\\mathrm d}{\\mathrm ds}\\left(\\frac{\\omega}{s^2+\\omega^2}\\right) = \\frac{2\\omega s}{(s^2+\\omega^2)^2}$$',
    rubric: '1) 正确套用 -F\'(s)（5分）；2) 算出 2ωs/(s²+ω²)²（5分）。'
  },
  {
    id: 'm-7-5', ch: 7, tag: '拉氏共轭复根配方反变换', diff: '必考',
    q: '求 $F(s) = \\frac{2s + 5}{s^2 + 4s + 13}$ 的拉普拉斯逆变换 $f(t)$。',
    solution: '配方法：$s^2+4s+13 = (s+2)^2 + 3^2$，分子凑 $s+2$：\n$$F(s) = \\frac{2(s+2) + 1}{(s+2)^2 + 3^2} = 2\\cdot\\frac{s+2}{(s+2)^2+3^2} + \\frac{1}{3}\\cdot\\frac{3}{(s+2)^2+3^2}$$\n反变换：$f(t) = e^{-2t}\\left(2\\cos 3t + \\frac{1}{3}\\sin 3t\\right)\\varepsilon(t)$。',
    rubric: '1) 正确配方 (s+2)²+3² 并拆分子（5分）；2) 反变换写出完整余弦+正弦项（5分）。'
  },
  {
    id: 'm-7-6', ch: 7, tag: '含延迟因子 e^{-2s} 的拉氏逆变换', diff: '必考',
    q: '求 $F(s) = \\frac{e^{-2s}}{s(s + 1)}$ 的拉氏逆变换 $f(t)$。',
    solution: '1. 先求去掉时移因子的原函数：$\\mathcal L^{-1}\\!\\left\\{\\frac{1}{s(s+1)}\\right\\} = (1 - e^{-t})\\varepsilon(t)$。\n2. 乘 $e^{-2s}$ 对应整体右移 $2$：\n$$f(t) = \\left(1 - e^{-(t-2)}\\right)\\varepsilon(t - 2)$$',
    rubric: '1) 求出无延迟原函数（5分）；2) 正确右移且勿忘 ε(t-2)（5分）。'
  },
  {
    id: 'm-7-7', ch: 7, tag: '拉氏变换解二阶非齐次微分方程', diff: '必考',
    q: '用拉氏变换求解 $y\'\' + y = \\sin t$，初始条件 $y(0) = 0, y\'(0) = 0$（注意共振项！）。',
    solution: '1. 取拉氏变换：$(s^2 + 1)Y(s) = \\frac{1}{s^2 + 1} \\implies Y(s) = \\frac{1}{(s^2+1)^2}$。\n2. 由卷积定理 $y(t) = (\\sin t) * (\\sin t) = \\int_0^t \\sin\\tau\\sin(t-\\tau)\\,\\mathrm d\\tau = \\frac{1}{2}(\\sin t - t\\cos t)\\varepsilon(t)$！',
    rubric: '1) 得出 Y(s)=1/(s²+1)²（4分）；2) 用卷积算出 (sin t - t cos t)/2（6分）。'
  },
  {
    id: 'm-7-8', ch: 7, tag: '拉氏变换解一阶线性微分方程组', diff: '重点',
    q: '用拉氏变换求解方程组 $\\begin{cases}x\' = y \\\\ y\' = -x\\end{cases}$，初值 $x(0)=1, y(0)=0$。',
    solution: '取拉氏变换：$\\begin{cases}sX - 1 = Y \\\\ sY = -X\\end{cases} \\implies Y = -\\frac{X}{s}$。\n代入第一式：$(s + \\frac{1}{s})X = 1 \\implies X(s) = \\frac{s}{s^2+1},\\;Y(s) = -\\frac{1}{s^2+1}$。\n反变换：$x(t) = \\cos t,\\;y(t) = -\\sin t$。',
    rubric: '1) 联立解得 X(s) 与 Y(s)（6分）；2) 反变换得 cos t 与 -sin t（4分）。'
  },
  {
    id: 'm-7-9', ch: 7, tag: '周期信号（方波）拉氏变换', diff: '重点',
    q: '周期为 $2a$ 的单极性方波在首周期满足 $f_1(t) = 1\\;(0<t<a),\\;0\\;(a<t<2a)$。用周期函数公式求其拉氏变换 $F(s)$。',
    solution: '1. 首周期变换：$F_1(s) = \\int_0^a e^{-st}\\,\\mathrm dt = \\frac{1 - e^{-as}}{s}$。\n2. 除以 $1 - e^{-Ts} = 1 - e^{-2as} = (1-e^{-as})(1+e^{-as})$：\n$$F(s) = \\frac{F_1(s)}{1 - e^{-2as}} = \\frac{1}{s(1 + e^{-as})}$$',
    rubric: '1) 正确使用周期公式 F_1(s)/(1-e^{-Ts})（6分）；2) 约分得 1/[s(1+e^{-as})]（4分）。'
  },
  {
    id: 'm-7-10', ch: 7, tag: '拉氏变换解 Volterra 卷积积分方程', diff: '重点',
    q: '用拉氏变换求解积分方程 $f(t) = 1 + \\int_0^t f(\\tau)\\,\\mathrm d\\tau$。',
    solution: '右边积分即 $f(t) * 1$，取拉氏变换：\n$$F(s) = \\frac{1}{s} + \\frac{F(s)}{s} \\implies F(s)\\left(1 - \\frac{1}{s}\\right) = \\frac{1}{s} \\implies F(s) = \\frac{1}{s - 1}$$\n反变换得：$f(t) = e^t\\varepsilon(t)$！（验算 $1 + \\int_0^t e^\\tau\\,\\mathrm d\\tau = e^t$ 完美成立！）。',
    rubric: '1) 转为代数方程解出 F(s)=1/(s-1)（6分）；2) 反变换得 e^t（4分）。'
  },

  // ===== 高频期末真题同型强化专练（+20 题，覆盖全部 8 章核心压轴与高频填空模板） =====
  {
    id: 'm-0-11', ch: 0, tag: '高次复数幂实虚部、共轭与主辐角综合', diff: '必考',
    q: '已知复数 $z = \\frac{\\sqrt{2}}{2}(1 + \\mathrm i)$，求 $w = z^{80} + z^{40} - 1$ 的实部、虚部、共轭复数与主辐角。',
    solution: '1. 化为指数形式：$z = e^{\\mathrm i\\frac{\\pi}{4}}$。\n2. 计算高次幂：$z^{80} = e^{\\mathrm i 20\\pi} = 1$，$z^{40} = e^{\\mathrm i 10\\pi} = 1$。\n3. 故 $w = 1 + 1 - 1 = 1$，因此实部为 $1$，虚部为 $0$，共轭复数 $\\bar w = 1$，主辐角 $\\arg w = 0$。',
    rubric: '1) 化为指数式 e^{iπ/4}（4分）；2) 准确算出 w=1 及四项属性（6分）。'
  },
  {
    id: 'm-0-12', ch: 0, tag: '复数模平方恒等式证明（平行四边形法则）', diff: '重点',
    q: '证明对任意复数 $z_1, z_2 \\in \\mathbb C$，均有 $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$，并说明几何意义。',
    solution: '利用 $|w|^2 = w\\bar w$ 展开：\n$$|z_1 + z_2|^2 = (z_1 + z_2)(\\bar z_1 + \\bar z_2) = |z_1|^2 + |z_2|^2 + 2\\operatorname{Re}(z_1\\bar z_2)$$\n$$|z_1 - z_2|^2 = (z_1 - z_2)(\\bar z_1 - \\bar z_2) = |z_1|^2 + |z_2|^2 - 2\\operatorname{Re}(z_1\\bar z_2)$$\n两式相加交叉项抵消，立得 $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$。\n几何意义：平行四边形两条对角线长度的平方和等于四条边长度的平方和。',
    rubric: '1) 展开两模平方并正确写出交叉项 ±2Re(z₁z̄₂)（7分）；2) 相加得证并述几何意义（3分）。'
  },
  {
    id: 'm-1-11', ch: 1, tag: '分段复变函数在原点的连续性判定', diff: '必考',
    q: '讨论分段函数 $f(z) = \\begin{cases}\\dfrac{z\\operatorname{Im}(z)}{\\bar z}, & z\\neq 0 \\\\ 0, & z = 0\\end{cases}$ 在 $z = 0$ 处的连续性。',
    solution: '对任意 $z \\neq 0$，利用 $|\\bar z| = |z|$ 与 $|\\operatorname{Im}(z)| = |y| \\le |z|$，做模估计：\n$$|f(z) - f(0)| = \\left|\\frac{z\\operatorname{Im}(z)}{\\bar z}\\right| = \\frac{|z|\\cdot|\\operatorname{Im}(z)|}{|\\bar z|} = |\\operatorname{Im}(z)| \\le |z|$$\n当 $z \\to 0$ 时 $|z| \\to 0$，由夹逼准则知 $\\lim_{z\\to 0} f(z) = 0 = f(0)$，故 $f(z)$ 在 $z = 0$ 处**连续**！',
    rubric: '1) 写出 |f(z)-f(0)|=|Im(z)|≤|z|（7分）；2) 由夹逼准则得出在 z=0 连续（3分）。'
  },
  {
    id: 'm-1-12', ch: 1, tag: '定参数使 u 调和并求带初值解析函数', diff: '必考',
    q: '设 $u(x, y) = 3x^2 + 4xy - ay^2$。(1) 求常数 $a$ 使 $u$ 为调和函数；(2) 求解析函数 $f(z) = u + \\mathrm iv$，使其满足 $f(\\mathrm i) = -3 + 2\\mathrm i$。',
    solution: '1. 由调和条件 $u_{xx} + u_{yy} = 6 - 2a = 0 \\implies a = 3$。\n2. 由 C-R 方程：$v_y = u_x = 6x + 4y \\implies v = 6xy + 2y^2 + \\varphi(x)$。\n3. 对 $x$ 求偏导并匹配 $-u_y = -(4x - 6y) = 6y - 4x$：\n$$v_x = 6y + \\varphi\'(x) = 6y - 4x \\implies \\varphi\'(x) = -4x \\implies \\varphi(x) = -2x^2 + C$$\n4. 故 $f(z) = (3x^2+4xy-3y^2) + \\mathrm i(-2x^2+6xy+2y^2+C) = (3 - 2\\mathrm i)z^2 + \\mathrm iC$。\n5. 代入初值 $f(\\mathrm i) = -(3 - 2\\mathrm i) + \\mathrm iC = -3 + (2 + C)\\mathrm i = -3 + 2\\mathrm i \\implies C = 0$，故 $f(z) = (3 - 2\\mathrm i)z^2$。',
    rubric: '1) 求出 a=3（3分）；2) 用 C-R 偏积分求出 v(x,y)（4分）；3) 代初值定出 C=0 并化为 z 表达式（3分）。'
  },
  {
    id: 'm-1-13', ch: 1, tag: '复初等函数周期、双曲三角与多值对数', diff: '基础',
    q: '计算：(1) $f(z) = e^{z/3}$ 的基本周期；(2) $\\cos\\!\\left(\\mathrm i\\frac{\\pi}{3}\\right)$ 的值；(3) $\\operatorname{Ln}(-2 + 2\\mathrm i)$ 的全部值。',
    solution: '1. 令 $e^{(z+T)/3} = e^{z/3} \\implies \\frac{T}{3} = 2\\pi\\mathrm i \\implies$ 基本周期 $T = 6\\pi\\mathrm i$。\n2. $\\cos(\\mathrm iy) = \\cosh y$，故 $\\cos\\!\\left(\\mathrm i\\frac{\\pi}{3}\\right) = \\cosh\\frac{\\pi}{3} = \\frac{e^{\\pi/3} + e^{-\\pi/3}}{2}$。\n3. $|-2+2\\mathrm i| = 2\\sqrt{2}$，第二象限主辐角 $\\frac{3\\pi}{4}$，故 $\\operatorname{Ln}(-2+2\\mathrm i) = \\frac{3}{2}\\ln 2 + \\mathrm i\\left(\\frac{3\\pi}{4} + 2k\\pi\\right)\\;(k\\in\\mathbb Z)$。',
    rubric: '三小问依次 3、3、4 分；注意基本周期为 6πi 及 Ln 必带 +2kπi。'
  },
  {
    id: 'm-2-11', ch: 2, tag: '含参数 a 分类讨论的柯西高阶导数积分', diff: '必考',
    q: '计算正向圆周积分 $I = \\oint_{|z|=2} \\frac{e^{2z}}{(z - a)^3}\\,\\mathrm dz$，其中 $a$ 为满足 $|a| \\neq 2$ 的任意复数。',
    solution: '被积函数唯一奇点为 $z = a$，按其相对闭路 $|z| = 2$ 的位置分两种情形：\n1. **当 $|a| > 2$ 时**：奇点 $a$ 在闭路外部，被积函数在 $|z|\\le 2$ 上处处解析，由柯西-古萨定理得 $I = 0$。\n2. **当 $|a| < 2$ 时**：奇点 $a$ 在闭路内部，令 $f(z) = e^{2z}$，由高阶导数公式（$n = 2$）：\n$$I = \\frac{2\\pi\\mathrm i}{2!} f\'\'(a) = \\pi\\mathrm i \\cdot 4e^{2a} = 4\\pi\\mathrm i e^{2a}$$',
    rubric: '1) 明确按 |a|>2 与 |a|<2 分类（4分）；2) |a|>2 得 0（2分）；3) |a|<2 正确算出 4πi e^{2a}（4分）。'
  },
  {
    id: 'm-2-12', ch: 2, tag: '路径无关原函数求值与复分部积分', diff: '必考',
    q: '计算下列复积分：(1) $I_1 = \\int_C z e^{z^2}\\,\\mathrm dz$，其中 $C$ 是曲线 $z = e^{\\mathrm it}\\sin^2 t\\;(t: 0\\to\\frac{\\pi}{2})$；(2) $I_2 = \\int_0^{\\mathrm i} z\\cos z\\,\\mathrm dz$。',
    solution: '1. $ze^{z^2}$ 全平面解析，积分与路径无关！起点 $z(0) = 0$，终点 $z(\\pi/2) = \\mathrm i$，原函数为 $\\frac{1}{2}e^{z^2}$：\n$$I_1 = \\left.\\frac{1}{2}e^{z^2}\\right|_0^{\\mathrm i} = \\frac{1}{2}(e^{-1} - 1)$$\n2. $z\\cos z$ 全平面解析，直接分部积分：\n$$I_2 = \\left[z\\sin z + \\cos z\\right]_0^{\\mathrm i} = \\mathrm i\\sin(\\mathrm i) + \\cos(\\mathrm i) - 1 = -\\sinh 1 + \\cosh 1 - 1 = e^{-1} - 1$$',
    rubric: '1) 指出解析性、确定起终点并算出 I₁=(e⁻¹-1)/2（5分）；2) 分部积分并化简得 I₂=e⁻¹-1（5分）。'
  },
  {
    id: 'm-2-13', ch: 2, tag: '闭路积分奇点定位快速判零', diff: '基础',
    q: '计算正向闭路积分 $I = \\oint_{|z|=1} \\frac{\\cos(z^{50} + z + 1)}{z^2 - 2z - 8}\\,\\mathrm dz$。',
    solution: '分解分母：$z^2 - 2z - 8 = (z - 4)(z + 2)$。\n两奇点 $z_1 = 4\\;(|4|=4>1)$ 与 $z_2 = -2\\;(|-2|=2>1)$ 均严格位于闭路 $|z| = 1$ 的**外部**！\n分子 $\\cos(z^{50}+z+1)$ 在全平面解析，故被积函数在 $|z|\\le 1$ 上处处解析；由柯西-古萨定理，**积分直接为 $0$**（切勿被高次 $z^{50}$ 吓住！）。',
    rubric: '1) 分解分母找出奇点 4, -2 均在单位圆外（6分）；2) 由柯西-古萨定理直接判 0（4分）。'
  },
  {
    id: 'm-3-11', ch: 3, tag: '泰勒展开收敛半径（到最近奇点距离）', diff: '必考',
    q: '求下列函数在指定中心 $z_0$ 展开为泰勒级数的收敛半径 $R$：(1) $f_1(z) = \\frac{1}{z^2 + 2z - 8}$ 在 $z_0 = 1 + \\mathrm i$；(2) $f_2(z) = \\frac{1}{z - 2\\mathrm i} e^{\\frac{1}{z - 4}}$ 在 $z_0 = 0$；(3) $f_3(z) = \\tan z$ 在 $z_0 = \\frac{\\pi}{4}$。',
    solution: '收敛半径 $R$ 恒等于展开中心 $z_0$ 到函数**最近奇点**的距离：\n1. $f_1$ 奇点为 $z = 2$ 与 $z = -4$。距 $z_0 = 1+\\mathrm i$ 的距离分别为 $|2 - (1+\\mathrm i)| = \\sqrt{2}$ 与 $|-4 - (1+\\mathrm i)| = \\sqrt{26}$，故 $R_1 = \\sqrt{2}$。\n2. $f_2$ 奇点为 $z = 2\\mathrm i$（距原点 $2$）与 $z = 4$（距原点 $4$），故 $R_2 = \\min(2, 4) = 2$。\n3. $\\tan z$ 的奇点为 $z = \\frac{\\pi}{2} + k\\pi$，距 $z_0 = \\frac{\\pi}{4}$ 最近的奇点是 $\\frac{\\pi}{2}$，故 $R_3 = \\left|\\frac{\\pi}{2} - \\frac{\\pi}{4}\\right| = \\frac{\\pi}{4}$。',
    rubric: '三小题分别 4、3、3 分；核心是找全所有奇点并取最小欧氏距离。'
  },
  {
    id: 'm-3-12', ch: 3, tag: '同一有理函数在两不同去心邻域洛朗展开', diff: '必考',
    q: '将 $f(z) = \\frac{1}{(z - 2)(z - 5)}$ 分别在去心邻域 (1) $0 < |z - 2| < 3$ 与 (2) $0 < |z - 5| < 3$ 内展开为洛朗级数。',
    solution: '先部分分式分解：$f(z) = \\frac{1}{3}\\left(\\frac{1}{z - 5} - \\frac{1}{z - 2}\\right)$。\n1. 在 $0 < |z - 2| < 3$ 内，令 $t = z - 2\\;(0 < |t| < 3)$，则 $z - 5 = t - 3$：\n$$\\frac{1}{t - 3} = -\\frac{1}{3}\\cdot\\frac{1}{1 - t/3} = -\\sum_{n=0}^\\infty \\frac{(z-2)^n}{3^{n+1}}$$\n故 $f(z) = -\\frac{1}{3(z-2)} - \\sum_{n=0}^\\infty \\frac{(z-2)^n}{3^{n+2}}$。\n2. 在 $0 < |z - 5| < 3$ 内，令 $u = z - 5\\;(0 < |u| < 3)$，则 $z - 2 = u + 3$：\n$$\\frac{1}{u + 3} = \\frac{1}{3}\\cdot\\frac{1}{1 + u/3} = \\sum_{n=0}^\\infty (-1)^n \\frac{(z-5)^n}{3^{n+1}}$$\n故 $f(z) = \\frac{1}{3(z-5)} - \\sum_{n=0}^\\infty (-1)^n \\frac{(z-5)^n}{3^{n+2}}$。',
    rubric: '1) 正确拆部分分式（2分）；2) 第一环域展式正确（4分）；3) 第二环域展式正确且全用 (z-5) 表示（4分）。'
  },
  {
    id: 'm-3-13', ch: 3, tag: '指数分式 e^z/(z-2) 洛朗与泰勒双展开', diff: '必考',
    q: '已知函数 $f(z) = \\frac{e^z}{z - 2}$：(1) 在 $z_0 = 2$ 的去心邻域 $0 < |z - 2| < \\infty$ 展开为洛朗级数；(2) 指出其在 $z_0 = 0$ 的泰勒展开式收敛半径，并写出前 3 项。',
    solution: '1. 令 $t = z - 2$，则 $e^z = e^2 e^t = e^2 \\sum_{n=0}^\\infty \\frac{t^n}{n!}$，除以 $t$ 得：\n$$f(z) = e^2 \\sum_{n=0}^\\infty \\frac{(z - 2)^{n-1}}{n!} = \\frac{e^2}{z - 2} + e^2 + \\frac{e^2}{2!}(z - 2) + \\cdots\\quad(0 < |z-2| < \\infty)$$\n2. 奇点为 $z = 2$，故在 $z_0 = 0$ 泰勒展开收敛半径 $R = 2$。利用 $\\frac{1}{z-2} = -\\frac{1}{2}(1 + \\frac{z}{2} + \\frac{z^2}{4} + \\cdots)$ 与 $e^z = 1 + z + \\frac{z^2}{2} + \\cdots$ 柯西乘积得：\n$$f(z) = -\\frac{1}{2} - \\frac{3}{4}z - \\frac{5}{8}z^2 - \\cdots\\quad(|z| < 2)$$',
    rubric: '1) 正确换元得 z₀=2 洛朗展式（6分）；2) 给出 R=2 及 z₀=0 前三项系数（4分）。'
  },
  {
    id: 'm-4-11', ch: 4, tag: '无穷远点留数秒杀圆内超高阶极点积分', diff: '压轴',
    q: '利用留数定理计算正向圆周积分 $I = \\oint_{|z|=2} \\frac{\\mathrm dz}{(z - \\mathrm i)^9 (z + 1)(z - 4)}$（提示：勿对 9 阶极点硬求 8 阶导！）。',
    solution: '被积函数 $f(z)$ 在扩充复平面内的全部孤立奇点为：圆内 $z = \\mathrm i$（9 阶极点）、$z = -1$（单极点）；圆外仅 $z = 4$（单极点）与 $z = \\infty$！\n由**扩充复平面全留数和为零**：\n$$I = 2\\pi\\mathrm i\\left(\\operatorname{Res}[f, \\mathrm i] + \\operatorname{Res}[f, -1]\\right) = -2\\pi\\mathrm i\\left(\\operatorname{Res}[f, 4] + \\operatorname{Res}[f, \\infty]\\right)$$\n1. 求圆外单极点留数：$\\operatorname{Res}[f, 4] = \\left.\\frac{1}{(z-\\mathrm i)^9(z+1)}\\right|_{z=4} = \\frac{1}{5(4 - \\mathrm i)^9}$。\n2. 求无穷远点留数：因 $f(z) \\sim z^{-11}$ 衰减阶数 $\\ge 2$，故 $\\operatorname{Res}[f, \\infty] = 0$！\n3. 两行秒杀得：$I = -\\frac{2\\pi\\mathrm i}{5(4 - \\mathrm i)^9}$！',
    rubric: '1) 巧妙改用圆外奇点+无穷远点全留数和公式（5分）；2) 算出 Res[f,4] 与 Res[f,∞]=0（3分）；3) 勿漏负号给出最终结果（2分）。'
  },
  {
    id: 'm-4-12', ch: 4, tag: '留数计算有理偶函数实定积分', diff: '必考',
    q: '利用留数计算实积分 $I = \\int_0^{+\\infty} \\frac{x^2}{(x^2 + 1)(x^2 + 9)}\\,\\mathrm dx$。',
    solution: '1. 被积函数为偶函数，故 $I = \\frac{1}{2}\\int_{-\\infty}^{+\\infty} \\frac{x^2}{(x^2+1)(x^2+9)}\\,\\mathrm dx$。\n2. 令 $f(z) = \\frac{z^2}{(z^2+1)(z^2+9)}$，分母次数比分子高 2，上半平面有两个单极点 $z_1 = \\mathrm i,\\;z_2 = 3\\mathrm i$：\n$$\\operatorname{Res}[f, \\mathrm i] = \\frac{-1}{(2\\mathrm i)(8)} = \\frac{\\mathrm i}{16},\\qquad \\operatorname{Res}[f, 3\\mathrm i] = \\frac{-9}{(-8)(6\\mathrm i)} = -\\frac{3\\mathrm i}{16}$$\n3. 由留数定理：\n$$I = \\frac{1}{2} \\cdot 2\\pi\\mathrm i \\left(\\frac{\\mathrm i}{16} - \\frac{3\\mathrm i}{16}\\right) = \\pi\\mathrm i\\left(-\\frac{\\mathrm i}{8}\\right) = \\frac{\\pi}{8}$$',
    rubric: '1) 化为 1/2 乘全实轴积分并找准上半平面极点 i, 3i（3分）；2) 准确算出两留数（5分）；3) 合并得 π/8（2分）。'
  },
  {
    id: 'm-4-13', ch: 4, tag: '留数计算含 sin²x / cos²x 的三角实积分', diff: '压轴',
    q: '利用留数计算含参实积分 $I = \\int_0^\\pi \\frac{\\mathrm dx}{a + \\sin^2 x}\\;(a > 0)$。',
    solution: '1. 二倍角降幂：$\\sin^2 x = \\frac{1 - \\cos 2x}{2}$，令 $\\theta = 2x$，则 $x\\in[0,\\pi]\\Rightarrow \\theta\\in[0,2\\pi]$：\n$$I = \\int_0^{2\\pi} \\frac{\\mathrm d\\theta}{(2a + 1) - \\cos\\theta}$$\n2. 令 $z = e^{\\mathrm i\\theta},\\;\\cos\\theta = \\frac{z+z^{-1}}{2},\\;\\mathrm d\\theta = \\frac{\\mathrm dz}{\\mathrm iz}$：\n$$I = \\oint_{|z|=1} \\frac{2\\mathrm i\\,\\mathrm dz}{z^2 - 2(2a+1)z + 1}$$\n3. 分母两根 $z_{1,2} = (2a+1) \\pm 2\\sqrt{a(a+1)}$，因 $z_1 z_2 = 1$ 且 $2a+1 > 1$，仅有 $z_2 = (2a+1) - 2\\sqrt{a(a+1)}$ 位于单位圆内！\n4. 单极点留数：$\\operatorname{Res} = \\frac{2\\mathrm i}{z_2 - z_1} = \\frac{2\\mathrm i}{-4\\sqrt{a(a+1)}} = \\frac{-\\mathrm i}{2\\sqrt{a(a+1)}}$，故：\n$$I = 2\\pi\\mathrm i \\cdot \\frac{-\\mathrm i}{2\\sqrt{a(a+1)}} = \\frac{\\pi}{\\sqrt{a(a+1)}}$$',
    rubric: '1) 二倍角换元化为 0 到 2π 积分（3分）；2) 正确化为单位圆围道并筛出圆内根 z₂（4分）；3) 算出 π/√[a(a+1)]（3分）。'
  },
  {
    id: 'm-4-14', ch: 4, tag: '高阶零点、极点与无穷远点极点阶数综合', diff: '必考',
    q: '分别判定：(1) $z = 0$ 是 $f_1(z) = z^{10}(\\cos z^2 - 1)$ 的几阶零点；(2) $z = 0$ 是 $f_2(z) = \\frac{e^{z^2} - 1 - z^2}{z^{2026}}$ 的几阶极点；(3) $z = \\infty$ 是 $f_3(z) = -\\frac{3}{z} - z^6(z^8 - z^3 + 1)$ 的几阶极点。',
    solution: '1. 泰勒展开首项：$\\cos z^2 - 1 = -\\frac{z^4}{2!} + \\cdots$，乘 $z^{10}$ 后首项为 $-\\frac{1}{2}z^{14}$，故 $z = 0$ 是 **$14$ 阶零点**。\n2. 分子展开首项：$e^{z^2} - 1 - z^2 = \\frac{z^4}{2!} + \\cdots$，除以 $z^{2026}$ 后最低次幂为 $z^{-2022}$，故 $z = 0$ 是 **$2022$ 阶极点**。\n3. 令 $t = 1/z$，$f_3(1/t) = -3t - t^{-14} + t^{-9} - t^{-6}$，负幂最高次为 $t^{-14}$，故 $z = \\infty$ 是 **$14$ 阶极点**（多项式最高次数即 $\\infty$ 点极点阶数！）。',
    rubric: '三小题依次 3、3、4 分；用泰勒首项对比可 10 秒准确秒杀。'
  },
  {
    id: 'm-5-11', ch: 5, tag: '组合共形映射：狭角形域映为单位圆盘', diff: '必考',
    q: '构造一个共形映射，将角形域 $D: 0 < \\arg z < \\frac{\\pi}{6}$ 映为单位圆盘 $|w| < 1$。',
    solution: '两步组合法：\n1. 用幂映射 $\\zeta = z^6$ 将张角 $\\frac{\\pi}{6}$ 乘 6 展开为上半平面 $\\operatorname{Im}(\\zeta) > 0$；\n2. 用标准分式线性映射 $w = \\frac{\\zeta - \\mathrm i}{\\zeta + \\mathrm i}$ 将上半平面映为单位圆盘 $|w| < 1$。\n复合得：$w = \\frac{z^6 - \\mathrm i}{z^6 + \\mathrm i}$。\n**内点验算**：取 $z = e^{\\mathrm i\\frac{\\pi}{12}} \\in D \\implies \\zeta = e^{\\mathrm i\\frac{\\pi}{2}} = \\mathrm i \\implies w = 0$（恰在单位圆盘圆心！）。',
    rubric: '1) 用 z⁶ 展成上半平面（4分）；2) 复合分式线性映射（4分）；3) 代内点检验正确（2分）。'
  },
  {
    id: 'm-5-12', ch: 5, tag: '组合共形映射：半带形域映为单位圆盘', diff: '压轴',
    q: '求一个共形映射，将垂直半带形域 $D: 0 < \\operatorname{Re}(z) < \\frac{\\pi}{2},\\;\\operatorname{Im}(z) > 0$ 映为单位圆盘 $|w| < 1$。',
    solution: '三步组合法：\n1. **半带形 $\\to$ 第一象限**：用 $\\zeta_1 = \\sin z$（令 $z=x+\\mathrm iy$，则 $\\sin z = \\sin x\\cosh y + \\mathrm i\\cos x\\sinh y$；当 $0<x<\\frac{\\pi}{2}, y>0$ 时实虚部均严格大于 0，恰映为第一象限！）。\n2. **第一象限 $\\to$ 上半平面**：$\\zeta_2 = \\zeta_1^2 = \\sin^2 z$。\n3. **上半平面 $\\to$ 单位圆盘**：$w = \\frac{\\zeta_2 - \\mathrm i}{\\zeta_2 + \\mathrm i} = \\frac{\\sin^2 z - \\mathrm i}{\\sin^2 z + \\mathrm i}$。\n**验算**：取内点 $z = \\frac{\\pi}{4} + \\mathrm i$，实虚部均正故 $\\operatorname{Im}(\\sin^2 z) > 0 \\implies |w| < 1$！',
    rubric: '1) 选用 sin z（或 cos z）把半带形展开到象限/半平面（5分）；2) 组合平方与分式线性映射至单位圆（3分）；3) 内点验算无误（2分）。'
  },
  {
    id: 'm-6-11', ch: 6, tag: '广义余弦谱逆变换与时移性质综合', diff: '基础',
    q: '已知某实信号的傅里叶变换为 $F(\\omega) = \\pi[\\delta(\\omega + \\omega_0) + \\delta(\\omega - \\omega_0)]$，求该原函数 $f(t)$，并写出 $f(t - t_0)$ 的傅里叶变换。',
    solution: '1. 由逆变换公式与 $\\delta$ 筛选性质：\n$$f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty} \\pi[\\delta(\\omega+\\omega_0)+\\delta(\\omega-\\omega_0)]e^{\\mathrm i\\omega t}\\,\\mathrm d\\omega = \\frac{e^{-\\mathrm i\\omega_0 t} + e^{\\mathrm i\\omega_0 t}}{2} = \\cos(\\omega_0 t)$$\n2. 由时移性质 $\\mathcal F\\{f(t - t_0)\\} = e^{-\\mathrm i\\omega t_0}F(\\omega)$：\n$$\\mathcal F\\{\\cos\\omega_0(t - t_0)\\} = \\pi e^{-\\mathrm i\\omega t_0}[\\delta(\\omega + \\omega_0) + \\delta(\\omega - \\omega_0)]$$',
    rubric: '1) 正确反推出 f(t)=cos(ω₀t)（6分）；2) 写出时移因子 e^{-iωt₀}（4分）。'
  },
  {
    id: 'm-7-11', ch: 7, tag: '拉普拉斯卷积计算（t * cos t 与 t * t）', diff: '必考',
    q: '当 $t > 0$ 时，利用拉氏卷积定理计算：(1) $t * t$；(2) $t * \\cos t$。',
    solution: '1. $\\mathcal L\\{t * t\\} = \\frac{1}{s^2}\\cdot\\frac{1}{s^2} = \\frac{1}{s^4} = \\frac{1}{6}\\cdot\\frac{3!}{s^4} \\implies t * t = \\frac{t^3}{6}$。\n2. $\\mathcal L\\{t * \\cos t\\} = \\frac{1}{s^2}\\cdot\\frac{s}{s^2+1} = \\frac{1}{s(s^2+1)} = \\frac{1}{s} - \\frac{s}{s^2+1}$，反变换得：\n$$t * \\cos t = 1 - \\cos t\\quad(t > 0)$$',
    rubric: '1) 算出 t*t = t³/6（4分）；2) 拆部分分式反变换得 1 - cos t（6分）。'
  },
  {
    id: 'm-7-12', ch: 7, tag: '拉氏变换解含共振项二阶常系数 ODE', diff: '必考',
    q: '用拉普拉斯变换求解常微分方程初值问题：$y\'\' - 5y\' + 6y = e^{3t},\\;y(0) = 0,\\;y\'(0) = 1$。',
    solution: '1. 两边取拉氏变换并代入 $y(0)=0, y\'(0)=1$：\n$$(s^2 Y - 1) - 5sY + 6Y = \\frac{1}{s - 3} \\implies (s - 2)(s - 3)Y = 1 + \\frac{1}{s - 3} = \\frac{s - 2}{s - 3}$$\n2. 约去 $(s - 2)$ 惊喜化简！得：\n$$Y(s) = \\frac{1}{(s - 3)^2}$$\n3. 查表（频移性质 $\\mathcal L\\{te^{at}\\} = \\frac{1}{(s-a)^2}$）立得：\n$$y(t) = t e^{3t}\\quad(t \\ge 0)$$\n（验算：$y(0)=0,\\;y\'(0)=1,\\;y\'\'-5y\'+6y=(9t+6)e^{3t}-5(3t+1)e^{3t}+6te^{3t}=e^{3t}$ 完全正确！）。',
    rubric: '1) 正确取拉氏变换并带入初值（4分）；2) 化简得 Y(s)=1/(s-3)²（3分）；3) 反变换得 y(t)=t e^{3t} 并验算（3分）。'
  },

  // ===== 进阶核心方法与易错陷阱精练（+20 题，覆盖全 8 章高阶技巧与压轴变式） =====
  {
    id: 'm-0-13', ch: 0, tag: '阿波罗尼斯圆轨迹方程与圆心半径', diff: '重点',
    q: '已知动点 $z$ 满足复方程 $|z - 3| = 2|z + 3|$，求该轨迹的直角坐标方程，并指出其几何图形（圆心与半径）。',
    solution: '令 $z = x + \\mathrm iy$，两边平方：\n$$(x - 3)^2 + y^2 = 4\\left[(x + 3)^2 + y^2\\right]$$\n展开整理得 $3x^2 + 30x + 3y^2 + 27 = 0 \\implies x^2 + 10x + y^2 + 9 = 0$，配方得：\n$$(x + 5)^2 + y^2 = 16$$\n故该轨迹是以点 **$(-5, 0)$ 为圆心、半径 $R = 4$** 的阿波罗尼斯圆（验算端点 $x=-1$ 与 $x=-9$ 均满足等式！）。',
    rubric: '1) 正确平方展开并整理为圆方程（6分）；2) 配方准确给出圆心 (-5,0) 与半径 4（4分）。'
  },
  {
    id: 'm-0-14', ch: 0, tag: '含共轭复方程 z²=4z̄ 与分数幂 (-i)^{2/3}', diff: '必考',
    q: '(1) 求复方程 $z^2 = 4\\bar z$ 的全部复根；(2) 求分数幂 $(-\\mathrm i)^{2/3}$ 的全部值。',
    solution: '1. 两边取模得 $|z|^2 = 4|z| \\implies |z| = 0$ 或 $|z| = 4$。\n• $|z| = 0$ 给出零根 $z_0 = 0$（切勿漏掉！）；\n• 当 $|z| = 4$ 时，原方程两边同乘 $z$ 得 $z^3 = 4|z|^2 = 64 = 64e^{\\mathrm i 0}$，开三次方得三个非零根：\n$$z_k = 4e^{\\mathrm i\\frac{2k\\pi}{3}}\\;(k=0,1,2) \\implies 4,\\quad -2 + 2\\sqrt{3}\\mathrm i,\\quad -2 - 2\\sqrt{3}\\mathrm i$$\n共 4 个根！\n2. $(-\\mathrm i)^{2/3} = e^{\\frac{2}{3}\\operatorname{Ln}(-\\mathrm i)} = \\exp\\!\\left[\\mathrm i\\frac{2}{3}\\left(-\\frac{\\pi}{2}+2k\\pi\\right)\\right] = e^{\\mathrm i\\left(-\\frac{\\pi}{3}+\\frac{4k\\pi}{3}\\right)}\\;(k=0,1,2)$，即三个不同值：\n$$\\frac{1}{2} - \\frac{\\sqrt{3}}{2}\\mathrm i,\\qquad -1,\\qquad \\frac{1}{2} + \\frac{\\sqrt{3}}{2}\\mathrm i$$',
    rubric: '1) 解出全部 4 个根且不漏 z=0（5分）；2) 写出 (-i)^{2/3} 的全部 3 个值（5分）。'
  },
  {
    id: 'm-1-14', ch: 1, tag: '复数形式 C-R 方程 ∂f/∂z̄=0 秒判可导性', diff: '必考',
    q: '利用复数形式 C-R 方程 $\\frac{\\partial f}{\\partial \\bar z} = 0$，讨论函数 $f(z) = |z|^2 e^{2z}$ 在复平面上何处可导、何处解析，并求可导点处的导数。',
    solution: '1. 利用 $|z|^2 = z\\bar z$ 将函数写为 $z, \\bar z$ 的函数：$f(z, \\bar z) = z\\bar z e^{2z}$（实虚部偏导处处连续）。\n2. 对 $\\bar z$ 求偏导并令其为零：\n$$\\frac{\\partial f}{\\partial \\bar z} = z e^{2z} = 0$$\n因 $e^{2z} \\neq 0$ 恒成立，故唯一解为 $z = 0$！\n3. 结论：$f(z)$ **仅在原点 $z = 0$ 处可导**，在复平面上**处处不解析**；且 $f\'(0) = \\left.\\frac{\\partial f}{\\partial z}\\right|_{z=0} = \\left.(\\bar z + 2z\\bar z)e^{2z}\\right|_{z=0} = 0$。',
    rubric: '1) 化为 z z̄ e^{2z} 并求 ∂f/∂z̄=z e^{2z}（5分）；2) 得出仅 z=0 可导、处处不解析及 f\'(0)=0（5分）。'
  },
  {
    id: 'm-1-15', ch: 1, tag: '对数多值陷阱 Ln(z²)≠2Lnz 与无理复幂', diff: '重点',
    q: '(1) 分别计算 $\\operatorname{Ln}[(2\\mathrm i)^2]$ 与 $2\\operatorname{Ln}(2\\mathrm i)$，说明为何一般地 $\\operatorname{Ln}(z^2) \\neq 2\\operatorname{Ln}z$；(2) 求无理复幂 $1^{\\sqrt{3}}$ 的全部值，并说明其几何分布。',
    solution: '1. 计算对比：\n• $\\operatorname{Ln}[(2\\mathrm i)^2] = \\operatorname{Ln}(-4) = \\ln 4 + \\mathrm i(\\pi + 2k\\pi) = 2\\ln 2 + \\mathrm i(2k + 1)\\pi\\;(k\\in\\mathbb Z)$（虚部系数取遍所有奇数 $\\pm 1, \\pm 3, \\dots$）；\n• $2\\operatorname{Ln}(2\\mathrm i) = 2\\left[\\ln 2 + \\mathrm i\\left(\\frac{\\pi}{2} + 2k\\pi\\right)\\right] = 2\\ln 2 + \\mathrm i(4k + 1)\\pi\\;(k\\in\\mathbb Z)$（虚部系数只取 $\\dots,-3,1,5,\\dots$）。\n可见 $2\\operatorname{Ln}(2\\mathrm i)$ 只是 $\\operatorname{Ln}[(2\\mathrm i)^2]$ 的**真子集**，两者作为多值集合并不相等！\n2. $1^{\\sqrt{3}} = e^{\\sqrt{3}\\operatorname{Ln}1} = e^{\\mathrm i 2\\sqrt{3}k\\pi}\\;(k\\in\\mathbb Z)$。因 $\\sqrt{3}$ 为无理数，不同整数 $k$ 对应的辐角永不相差 $2\\pi$ 的整数倍，故有**无穷多个互不相等的值**，且模恒为 1，稠密分布在单位圆 $|w| = 1$ 上。',
    rubric: '1) 准确对比 (2k+1)π 与 (4k+1)π 揭示集合不等（5分）；2) 写出 1^{√3} 通式并指出无穷多值全在单位圆上（5分）。'
  },
  {
    id: 'm-1-16', ch: 1, tag: '反余弦 Arccos2 与 x=z,y=0 速写 f(z)', diff: '必考',
    q: '(1) 利用反三角对数公式求 $\\operatorname{Arccos} 2$ 的全部值；(2) 已知解析函数 $f(z) = (x^2 - y^2 + 3x) + \\mathrm i(2xy + 3y + 2)$，用“令 $x = z,\\;y = 0$”快捷法直接写出 $f(z)$ 关于 $z$ 的表达式并验算。',
    solution: '1. 套用 $\\operatorname{Arccos} z = -\\mathrm i\\operatorname{Ln}(z + \\sqrt{z^2 - 1})$，代入 $z = 2$：\n$$\\operatorname{Arccos} 2 = -\\mathrm i\\operatorname{Ln}(2 \\pm \\sqrt{3}) = -\\mathrm i\\left[\\ln(2 \\pm \\sqrt{3}) + 2k\\pi\\mathrm i\\right] = 2k\\pi \\pm \\mathrm i\\ln(2 + \\sqrt{3})\\;(k\\in\\mathbb Z)$$\n（注：$\\ln(2-\\sqrt{3}) = -\\ln(2+\\sqrt{3})$）。\n2. 因 $f(z)$ 在含实轴的区域内解析，由唯一性直接令 $x = z,\\;y = 0$ 立得：\n$$f(z) = (z^2 + 3z) + \\mathrm i(2) = z^2 + 3z + 2\\mathrm i$$\n验算：$(x+\\mathrm iy)^2 + 3(x+\\mathrm iy) + 2\\mathrm i = (x^2 - y^2 + 3x) + \\mathrm i(2xy + 3y + 2)$，完全一致！',
    rubric: '1) 准确算出 Arccos 2 = 2kπ ± i ln(2+√3)（5分）；2) 用快捷法得 z²+3z+2i 并验算（5分）。'
  },
  {
    id: 'm-2-14', ch: 2, tag: '非解析函数 |z|² 沿直线与抛物线积分对比', diff: '必考',
    q: '分别沿连接原点 $0$ 到 $1 + \\mathrm i$ 的两条路径计算积分 $\\int_C |z|^2\\,\\mathrm dz$：(1) 直线段 $C_1: y = x$；(2) 抛物线弧 $C_2: y = x^2$。',
    solution: '1. 沿直线段 $C_1$：参数化 $z(t) = (1 + \\mathrm i)t\\;(0\\le t\\le 1)$，$|z|^2 = 2t^2$，$\\mathrm dz = (1+\\mathrm i)\\mathrm dt$：\n$$I_1 = (1 + \\mathrm i)\\int_0^1 2t^2\\,\\mathrm dt = \\frac{2}{3}(1 + \\mathrm i)$$\n2. 沿抛物线 $C_2$：取 $x$ 为参数 $z(x) = x + \\mathrm ix^2\\;(0\\le x\\le 1)$，$|z|^2 = x^2 + x^4$，$\\mathrm dz = (1 + 2\\mathrm ix)\\mathrm dx$：\n$$I_2 = \\int_0^1 (x^2 + x^4)(1 + 2\\mathrm ix)\\,\\mathrm dx = \\int_0^1 (x^2 + x^4)\\,\\mathrm dx + \\mathrm i\\int_0^1 (2x^3 + 2x^5)\\,\\mathrm dx = \\left(\\frac{1}{3}+\\frac{1}{5}\\right) + \\mathrm i\\left(\\frac{1}{2}+\\frac{1}{3}\\right) = \\frac{8}{15} + \\frac{5}{6}\\mathrm i$$\n因 $|z|^2$ 不解析，两路径结果不同（$I_1 \\neq I_2$）！',
    rubric: '1) 算出直线积分 2(1+i)/3（4分）；2) 正确参数化抛物线算出 8/15 + 5i/6（6分）。'
  },
  {
    id: 'm-2-15', ch: 2, tag: '共轭调和函数顺序不可互换经典陷阱', diff: '重点',
    q: '已知 $u(x, y) = e^x\\cos y$ 与 $v(x, y) = e^x\\sin y$。(1) 验证 $v$ 是 $u$ 的共轭调和函数；(2) 判断“$u$ 也是 $v$ 的共轭调和函数”是否正确，并求 $v$ 的真正共轭调和函数。',
    solution: '1. $u_x = e^x\\cos y = v_y$，$u_y = -e^x\\sin y = -v_x$，偏导连续，故 $f(z) = u + \\mathrm iv = e^z$ 全平面解析，$v$ 确为 $u$ 的共轭调和函数。\n2. **“$u$ 也是 $v$ 的共轭调和函数”是错误的！**若成立则 $v + \\mathrm iu$ 须解析，要求 $v_x = u_y \\implies e^x\\sin y = -e^x\\sin y$，显然不成立！\n3. 令 $g(z) = -\\mathrm i f(z) + \\mathrm iC = v + \\mathrm i(-u + C)$ 依然解析，故 $v$ 的真正共轭调和函数是：\n$$w(x, y) = -u(x, y) + C = -e^x\\cos y + C\\quad(C\\in\\mathbb R)$$',
    rubric: '1) 验证 C-R 得 v 是 u 的共轭调和（3分）；2) 明确指出不可互换并说明理由（3分）；3) 求出 -e^x cos y + C（4分）。'
  },
  {
    id: 'm-3-14', ch: 3, tag: '复级数条件收敛与阿贝尔定理定半径', diff: '必考',
    q: '(1) 判断复数项级数 $\\sum_{n=1}^\\infty \\left[\\frac{(-1)^n}{n} + \\mathrm i\\frac{1}{n^2}\\right]$ 的敛散性（绝对收敛 / 条件收敛 / 发散）；(2) 已知幂级数 $\\sum_{n=0}^\\infty c_n (z - 1)^n$ 在点 $z_1 = 4 + 4\\mathrm i$ 处条件收敛，求其收敛半径 $R$，并判断其在 $z_2 = 5 - 2\\mathrm i$ 与 $z_3 = -3 + 4\\mathrm i$ 处的敛散性。',
    solution: '1. 实部级数 $\\sum\\frac{(-1)^n}{n}$ 收敛（莱布尼茨交错级数），虚部级数 $\\sum\\frac{1}{n^2}$ 收敛（$p=2>1$），故原复级数**收敛**；但模级数通项 $|a_n| = \\sqrt{\\frac{1}{n^2}+\\frac{1}{n^4}} > \\frac{1}{n}$，由调和级数发散知 $\\sum|a_n|$ 发散，因此原级数**条件收敛**！\n2. 由阿贝尔定理，幂级数只能在收敛圆周上条件收敛，故收敛半径：\n$$R = |z_1 - 1| = |3 + 4\\mathrm i| = 5$$\n• 在 $z_2 = 5 - 2\\mathrm i$：$|z_2 - 1| = |4 - 2\\mathrm i| = \\sqrt{20} < 5 \\implies$ **绝对收敛**；\n• 在 $z_3 = -3 + 4\\mathrm i$：$|z_3 - 1| = |-4 + 4\\mathrm i| = \\sqrt{32} > 5 \\implies$ **发散**！',
    rubric: '1) 正确判定第一问条件收敛（5分）；2) 用阿贝尔定理得 R=5 并判出 z₂ 绝对收敛、z₃ 发散（5分）。'
  },
  {
    id: 'm-3-15', ch: 3, tag: '幂级数变形收敛半径与双曲系数 cos(in)', diff: '必考',
    q: '(1) 已知幂级数 $\\sum_{n=0}^\\infty c_n z^n$ 的收敛半径为 $R = 4$，求 $\\sum_{n=0}^\\infty c_n z^{2n}$ 与 $\\sum_{n=0}^\\infty c_n^2 z^n$ 的收敛半径；(2) 求幂级数 $\\sum_{n=0}^\\infty (\\cos\\mathrm in) z^n$ 的收敛半径。',
    solution: '1. 变形收敛半径：\n• $\\sum c_n (z^2)^n$ 要求 $|z^2| < R = 4 \\iff |z| < \\sqrt{4} = 2$，故 $R_1 = 2$；\n• 由柯西-阿达马公式 $\\varlimsup |c_n|^{1/n} = \\frac{1}{R}$，故 $\\varlimsup |c_n^2|^{1/n} = \\frac{1}{R^2} \\implies R_2 = R^2 = 16$。\n2. 化简系数 $\\cos(\\mathrm in) = \\cosh n = \\frac{e^n + e^{-n}}{2}$，比值法：\n$$\\lim_{n\\to\\infty}\\left|\\frac{\\cosh(n+1)}{\\cosh n}\\right| = \\lim_{n\\to\\infty}\\frac{e^{n+1} + e^{-n-1}}{e^n + e^{-n}} = e \\implies R = \\frac{1}{e}$$',
    rubric: '1) 算出 R₁=2 与 R₂=16（5分）；2) 识别 cos(in)=cosh n 并求得 R=1/e（5分）。'
  },
  {
    id: 'm-3-16', ch: 3, tag: '逐项求导法巧算高阶极点洛朗展开', diff: '压轴',
    q: '利用“先展开低阶分式再逐项求导”的技巧，将 $f(z) = \\frac{1}{z^2(z - 2)}$ 在去心邻域 $0 < |z - 2| < 2$ 内展开为洛朗级数。',
    solution: '令 $t = z - 2\\;(0 < |t| < 2)$，则 $z = 2 + t$。\n1. 先展开 $-\\frac{1}{z}$ 成 $t$ 的几何级数：\n$$-\\frac{1}{z} = -\\frac{1}{2 + t} = -\\frac{1}{2}\\cdot\\frac{1}{1 + t/2} = \\sum_{n=0}^\\infty \\frac{(-1)^{n+1}}{2^{n+1}} t^n\\quad(|t| < 2)$$\n2. 两边对 $t$ **逐项求导**立得 $\\frac{1}{z^2}$ 的展开式（免去繁琐部分分式！）：\n$$\\frac{1}{z^2} = \\frac{1}{(2+t)^2} = \\sum_{n=1}^\\infty \\frac{(-1)^{n+1} n}{2^{n+1}} t^{n-1} = \\sum_{k=0}^\\infty \\frac{(-1)^k (k + 1)}{2^{k+2}} t^k$$\n3. 整体除以 $t = z - 2$ 得洛朗级数：\n$$f(z) = \\sum_{k=0}^\\infty \\frac{(-1)^k (k + 1)}{2^{k+2}} (z - 2)^{k-1} = \\frac{1}{4(z - 2)} - \\frac{1}{4} + \\frac{3}{16}(z - 2) - \\cdots$$',
    rubric: '1) 换元展开 -1/(2+t)（3分）；2) 逐项求导正确得 1/z² 级数（4分）；3) 除以 (z-2) 写出完整洛朗展式（3分）。'
  },
  {
    id: 'm-4-15', ch: 4, tag: '抽象函数极点阶数的四则运算规则', diff: '必考',
    q: '设 $z = a$ 分别是 $f(z)$ 的 $m$ 级极点与 $g(z)$ 的 $n$ 级极点，且 $1 \\le m < n$。判断 $z = a$ 是下列函数的何种奇点（或几阶零点）：(1) $f(z)g(z)$；(2) $f(z) + g(z)$；(3) $\\frac{f(z)}{g(z)}$。',
    solution: '在 $a$ 的去心邻域内可记 $f(z) = (z - a)^{-m}\\varphi(z)$，$g(z) = (z - a)^{-n}\\psi(z)$，其中 $\\varphi, \\psi$ 在 $a$ 解析且 $\\varphi(a)\\neq 0,\\;\\psi(a)\\neq 0$：\n1. $f(z)g(z) = (z - a)^{-(m+n)}\\varphi(z)\\psi(z) \\implies$ **$(m + n)$ 级极点**。\n2. $f(z) + g(z) = (z - a)^{-n}\\left[(z - a)^{n-m}\\varphi(z) + \\psi(z)\\right]$，因 $n > m$，括号内 $z\\to a$ 趋于 $\\psi(a)\\neq 0 \\implies$ **$n$ 级极点**。\n3. $\\frac{f(z)}{g(z)} = (z - a)^{n-m}\\frac{\\varphi(z)}{\\psi(z)}$，因 $n - m \\ge 1$，极限为 $0 \\implies$ **可去奇点**（补充定义后是 **$(n - m)$ 阶零点**！）。',
    rubric: '三小问依次 3、3、4 分；强调可去奇点补充定义后为 (n-m) 阶零点。'
  },
  {
    id: 'm-4-16', ch: 4, tag: '换元展开求非原点本性奇点留数', diff: '必考',
    q: '计算函数 $f(z) = z^2\\sin\\frac{1}{z - 1}$ 在本性奇点 $z = 1$ 处的留数 $\\operatorname{Res}[f, 1]$，并求正向积分 $\\oint_{|z-1|=2} z^2\\sin\\frac{1}{z - 1}\\,\\mathrm dz$。',
    solution: '1. 令 $w = z - 1$，则 $z = w + 1$，$z^2 = w^2 + 2w + 1$。\n2. 展开 $\\sin\\frac{1}{w} = \\frac{1}{w} - \\frac{1}{3!w^3} + \\frac{1}{5!w^5} - \\cdots$ 并相乘：\n$$f(z) = (w^2 + 2w + 1)\\left(\\frac{1}{w} - \\frac{1}{6w^3} + \\cdots\\right)$$\n3. 精准收集 $\\frac{1}{w}$ 的全部贡献项（$w^2\\cdot(-\\frac{1}{6w^3})$ 与 $1\\cdot\\frac{1}{w}$）：\n$$\\operatorname{Res}[f, 1] = c_{-1} = 1 - \\frac{1}{6} = \\frac{5}{6}$$\n4. 由留数定理，积分 $= 2\\pi\\mathrm i \\cdot \\frac{5}{6} = \\frac{5\\pi\\mathrm i}{3}$。',
    rubric: '1) 正确换元 w=z-1 展开 z² 与 sin(1/w)（5分）；2) 收全两项算出留数 5/6 与积分 5πi/3（5分）。'
  },
  {
    id: 'm-4-17', ch: 4, tag: '全平面有限留数之和 = -Res[f,∞] 秒杀', diff: '压轴',
    q: '求函数 $f(z) = \\frac{z^{11}}{(z^2 + 1)^2(z^4 + 3)^2}$ 在复平面内全部有限孤立奇点处的留数之和，并求正向积分 $\\oint_{|z|=5} f(z)\\,\\mathrm dz$。',
    solution: '1. 所有有限奇点均满足 $|z|=1$ 或 $|z|=\\sqrt[4]{3} < 5$，全部落在圆周 $|z| = 5$ 内部！\n2. 由扩充复平面全留数和为零，全部有限留数之和等于 $-\\operatorname{Res}[f, \\infty] = \\operatorname{Res}\\!\\left[\\frac{1}{t^2}f\\!\\left(\\frac{1}{t}\\right), 0\\right]$。\n3. 化简：$$\\frac{1}{t^2}f\\!\\left(\\frac{1}{t}\\right) = \\frac{1}{t^2}\\cdot\\frac{t^{-11}}{(t^{-2}+1)^2(t^{-4}+3)^2} = \\frac{1}{t(1 + t^2)^2(1 + 3t^4)^2}$$\n在 $t = 0$ 处为单极点，留数 $= \\left.\\frac{1}{(1+t^2)^2(1+3t^4)^2}\\right|_{t=0} = 1$！\n4. 故全部有限奇点留数之和为 **$1$**，积分 $\\oint_{|z|=5} f(z)\\,\\mathrm dz = 2\\pi\\mathrm i$！',
    rubric: '1) 转化为 -Res[f,∞] = Res[t⁻²f(1/t),0]（5分）；2) 化简得单极点留数 1 及积分 2πi（5分）。'
  },
  {
    id: 'm-4-18', ch: 4, tag: '约当引理求含余弦与移位分母实积分', diff: '压轴',
    q: '利用留数定理与约当引理，计算实定积分 $I = \\int_{-\\infty}^{+\\infty} \\frac{\\cos(2x)}{x^2 - 2x + 5}\\,\\mathrm dx$。',
    solution: '1. 构造辅助函数 $g(z) = \\frac{e^{\\mathrm i 2z}}{z^2 - 2z + 5} = \\frac{e^{\\mathrm i 2z}}{(z - 1)^2 + 4}$（切忌直接写 $\\cos 2z$！）。\n2. 分母两单极点为 $z = 1 \\pm 2\\mathrm i$，位于上半平面 $\\operatorname{Im}(z) > 0$ 的仅有 $z_1 = 1 + 2\\mathrm i$：\n$$\\operatorname{Res}[g, 1 + 2\\mathrm i] = \\left.\\frac{e^{\\mathrm i 2z}}{2z - 2}\\right|_{z=1+2\\mathrm i} = \\frac{e^{-4 + 2\\mathrm i}}{4\\mathrm i} = \\frac{e^{-4}(\\cos 2 + \\mathrm i\\sin 2)}{4\\mathrm i}$$\n3. 由约当引理与留数定理，取实部得：\n$$I = \\operatorname{Re}\\!\\left(2\\pi\\mathrm i\\cdot\\frac{e^{-4}(\\cos 2 + \\mathrm i\\sin 2)}{4\\mathrm i}\\right) = \\frac{\\pi}{2}e^{-4}\\cos 2$$',
    rubric: '1) 正确构造 e^{i2z} 并找准上半平面极点 1+2i（4分）；2) 算对复留数并乘 2πi（4分）；3) 取实部得 (π/2)e⁻⁴ cos 2（2分）。'
  },
  {
    id: 'm-5-13', ch: 5, tag: '不保角临界点、缩小区域与扇形像面积', diff: '必考',
    q: '已知映射 $w = f(z) = z^2 - 4z$：(1) 指出该映射在何处不具保角性；(2) 求使映射成为“缩小映射”（$|f\'(z)| < 1$）的区域；(3) 另求扇形域 $D: 0 < |z| < 2,\\;0 < \\arg z < \\frac{\\pi}{6}$ 在映射 $w = z^3$ 下的像域及其面积。',
    solution: '1. 求导 $f\'(z) = 2z - 4$，令 $f\'(z) = 0$ 得唯一不保角临界点 **$z = 2$**。\n2. 缩小区域由 $|f\'(z)| < 1 \\iff |2z - 4| < 1 \\iff \\left|z - 2\\right| < \\frac{1}{2}$，即以 $z = 2$ 为圆心、半径为 $\\frac{1}{2}$ 的开圆盘。\n3. 在 $w = z^3$ 下，$|w| = |z|^3 \\in (0, 8)$，$\\arg w = 3\\arg z \\in (0, \\frac{\\pi}{2})$，故像域是第一象限内半径 $R = 8$ 的四分之一圆盘，其面积为：\n$$S = \\frac{1}{4}\\pi R^2 = \\frac{1}{4}\\pi\\times 8^2 = 16\\pi$$',
    rubric: '三小问依次 3、3、4 分；第三问也可用二重积分 ∬|3z²|² dxdy = 16π 互验。'
  },
  {
    id: 'm-5-14', ch: 5, tag: '分式线性映射四步初等分解与像域追踪', diff: '重点',
    q: '将分式线性映射 $w = \\frac{z + 1}{z - 1}$ 分解为平移、反演、伸缩等初等映射的复合，并据此追踪直线 $\\operatorname{Re}(z) = 1$ 与半平面 $\\operatorname{Re}(z) > 1$ 在该映射下的像。',
    solution: '改写为 $w = 1 + \\frac{2}{z - 1}$，分解为四步初等映射：\n1. 平移 $\\zeta_1 = z - 1$：直线 $\\operatorname{Re}(z) = 1 \\mapsto$ 虚轴 $\\operatorname{Re}(\\zeta_1) = 0$；半平面 $\\operatorname{Re}(z) > 1 \\mapsto$ 右半平面 $\\operatorname{Re}(\\zeta_1) > 0$。\n2. 反演 $\\zeta_2 = \\frac{1}{\\zeta_1}$：因 $\\frac{1}{\\mathrm iy} = -\\frac{\\mathrm i}{y}$ 且 $\\operatorname{Re}(1/\\zeta_1) = \\frac{\\operatorname{Re}(\\zeta_1)}{|\\zeta_1|^2}$，虚轴仍映为虚轴，右半平面仍映为右半平面！\n3. 伸缩 $\\zeta_3 = 2\\zeta_2$：虚轴与右半平面均保持不变。\n4. 平移 $w = \\zeta_3 + 1$：虚轴 $\\mapsto$ **直线 $\\operatorname{Re}(w) = 1$**；右半平面 $\\mapsto$ **半平面 $\\operatorname{Re}(w) > 1$**！\n（内点验算：$z = 2 \\mapsto w = 3$ 确满足 $\\operatorname{Re}(w) > 1$！）。',
    rubric: '1) 正确改写为 1 + 2/(z-1) 并分四步（5分）；2) 准确追踪直线与半平面像并验算（5分）。'
  },
  {
    id: 'm-6-12', ch: 6, tag: '傅里叶逆变换巧算实无穷积分与广义谱', diff: '必考',
    q: '(1) 利用已知傅里叶变换对 $\\mathcal F\\{e^{-a|t|}\\} = \\frac{2a}{a^2 + \\omega^2}\\;(a > 0)$，直接求实无穷积分 $I = \\int_0^{+\\infty} \\frac{\\cos(3\\omega)}{4 + \\omega^2}\\,\\mathrm d\\omega$；(2) 写出 $\\delta\'(t)$ 与单位阶跃函数 $u(t)$ 的傅里叶变换。',
    solution: '1. 写出逆变换公式并利用奇偶性（$\\sin\\omega t$ 为奇函数积分为 0）：\n$$e^{-a|t|} = \\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty} \\frac{2a}{a^2 + \\omega^2}e^{\\mathrm i\\omega t}\\,\\mathrm d\\omega = \\frac{2a}{\\pi}\\int_0^{+\\infty} \\frac{\\cos(\\omega t)}{a^2 + \\omega^2}\\,\\mathrm d\\omega$$\n整理得通用公式 $\\int_0^{+\\infty}\\frac{\\cos(\\omega t)}{a^2+\\omega^2}\\,\\mathrm d\\omega = \\frac{\\pi}{2a}e^{-a|t|}$。代入 $a = 2,\\;t = 3$ 立得：\n$$I = \\frac{\\pi}{4}e^{-6}$$\n2. 广义变换对：$\\mathcal F\\{\\delta\'(t)\\} = \\mathrm i\\omega$；$\\mathcal F\\{u(t)\\} = \\frac{1}{\\mathrm i\\omega} + \\pi\\delta(\\omega)$。',
    rubric: '1) 由傅里叶逆变换推出实积分公式并算出 (π/4)e⁻⁶（6分）；2) 准确写出 δ\'(t) 与 u(t) 的变换（4分）。'
  },
  {
    id: 'm-6-13', ch: 6, tag: '傅里叶频域微分性质与三角脉冲频谱', diff: '必考',
    q: '(1) 利用频域微分性质 $\\mathcal F\\{t f(t)\\} = \\mathrm i F\'(\\omega)$，求 $g(t) = t e^{-a|t|}\\;(a > 0)$ 的傅里叶变换；(2) 已知对称三角脉冲 $\\Lambda(t) = 1 - |t|\\;(|t|\\le 1)$（其余为 0）是宽为 1 的单位矩形脉冲自身的卷积，求 $\\mathcal F\\{\\Lambda(t)\\}$。',
    solution: '1. 已知 $F(\\omega) = \\mathcal F\\{e^{-a|t|}\\} = \\frac{2a}{a^2 + \\omega^2}$，对其求导得 $F\'(\\omega) = \\frac{-4a\\omega}{(a^2+\\omega^2)^2}$，故：\n$$\\mathcal F\\{t e^{-a|t|}\\} = \\mathrm i F\'(\\omega) = \\frac{-4\\mathrm i a\\omega}{(a^2 + \\omega^2)^2}$$\n2. 宽为 1 的对称矩形脉冲 $p(t) = 1\\;(|t|<\\frac{1}{2})$ 的频谱为 $P(\\omega) = \\int_{-1/2}^{1/2} e^{-\\mathrm i\\omega t}\\,\\mathrm dt = \\frac{2\\sin(\\omega/2)}{\\omega}$。由卷积定理：\n$$\\mathcal F\\{\\Lambda(t)\\} = [P(\\omega)]^2 = \\frac{4\\sin^2(\\omega/2)}{\\omega^2} = \\frac{2(1 - \\cos\\omega)}{\\omega^2} = \\mathrm{Sa}^2\\!\\left(\\frac{\\omega}{2}\\right)$$',
    rubric: '1) 正确套用 iF\'(ω) 算出 -4iaω/(a²+ω²)²（5分）；2) 用卷积定理平方得 2(1-cos ω)/ω²（5分）。'
  },
  {
    id: 'm-7-13', ch: 7, tag: '拉普拉斯逆变换留数和公式（不含 2πi！）', diff: '必考',
    q: '利用拉普拉斯逆变换留数和公式 $f(t) = \\sum \\operatorname{Res}[F(s)e^{st}, s_k]$，求 $F(s) = \\frac{s + 1}{s(s + 2)^2}$ 的原函数 $f(t)\\;(t > 0)$，并说明为何此处不含系数 $2\\pi\\mathrm i$。',
    solution: '被积象函数 $F(s)e^{st} = \\frac{(s+1)e^{st}}{s(s+2)^2}$ 有单极点 $s_1 = 0$ 与二重极点 $s_2 = -2$：\n1. 单极点留数：$\\operatorname{Res}[F(s)e^{st}, 0] = \\left.\\frac{(s+1)e^{st}}{(s+2)^2}\\right|_{s=0} = \\frac{1}{4}$。\n2. 二重极点留数：\n$$\\operatorname{Res}[F(s)e^{st}, -2] = \\left.\\frac{\\mathrm d}{\\mathrm ds}\\left[\\left(1 + \\frac{1}{s}\\right)e^{st}\\right]\\right|_{s=-2} = \\left.\\left[-\\frac{1}{s^2} + \\left(1 + \\frac{1}{s}\\right)t\\right]e^{st}\\right|_{s=-2} = \\left(\\frac{1}{2}t - \\frac{1}{4}\\right)e^{-2t}$$\n3. 相加即得：$f(t) = \\frac{1}{4} + \\left(\\frac{1}{2}t - \\frac{1}{4}\\right)e^{-2t}\\;(t > 0)$。\n**为何不含 $2\\pi\\mathrm i$**：反演积分 $f(t) = \\frac{1}{2\\pi\\mathrm i}\\int_{\\beta-\\mathrm i\\infty}^{\\beta+\\mathrm i\\infty} F(s)e^{st}\\,\\mathrm ds$ 前面的 $\\frac{1}{2\\pi\\mathrm i}$ 与留数定理的 $2\\pi\\mathrm i$ 恰好抵消！',
    rubric: '1) 正确算出 s=0 与 s=-2 两留数（6分）；2) 不乘 2πi 合并结果并解释抵消原因（4分）。'
  },
  {
    id: 'm-7-14', ch: 7, tag: '拉氏频域积分巧算反常积分与微积方程', diff: '压轴',
    q: '(1) 利用频域积分性质 $\\mathcal L\\!\\left\\{\\frac{f(t)}{t}\\right\\} = \\int_s^\\infty F(\\sigma)\\,\\mathrm d\\sigma$，计算反常积分 $I = \\int_0^{+\\infty} \\frac{e^{-2t} - e^{-5t}}{t}\\,\\mathrm dt$；(2) 用拉氏变换求解微分-积分方程 $y\'(t) + 4\\int_0^t y(\\tau)\\,\\mathrm d\\tau = 4\\;(t > 0)$，初值 $y(0) = 0$。',
    solution: '1. 令 $f(t) = e^{-2t} - e^{-5t}$，其象函数 $F(\\sigma) = \\frac{1}{\\sigma+2} - \\frac{1}{\\sigma+5}$。由频域积分性质：\n$$\\mathcal L\\!\\left\\{\\frac{e^{-2t} - e^{-5t}}{t}\\right\\} = \\int_s^\\infty \\left(\\frac{1}{\\sigma + 2} - \\frac{1}{\\sigma + 5}\\right)\\mathrm d\\sigma = \\left[\\ln\\frac{\\sigma+2}{\\sigma+5}\\right]_s^\\infty = \\ln\\frac{s + 5}{s + 2}$$\n令 $s \\to 0^+$，由拉氏定义立得：$I = \\ln\\frac{5}{2}$！\n2. 方程两边取拉氏变换（$y(0)=0$，积分项 $\\mathcal L\\{\\int_0^t y\\} = \\frac{Y(s)}{s}$）：\n$$sY(s) + \\frac{4}{s}Y(s) = \\frac{4}{s} \\implies (s^2 + 4)Y(s) = 4 \\implies Y(s) = 2\\cdot\\frac{2}{s^2 + 2^2}$$\n反变换得：$y(t) = 2\\sin(2t)\\;(t \\ge 0)$（验算：$y\'+4\\int_0^t y = 4\\cos 2t + 4(1 - \\cos 2t) = 4$ 完全成立！）。',
    rubric: '1) 用频域积分性质算出 ln(5/2)（5分）；2) 解出 Y(s)=4/(s²+4) 反变换得 2sin(2t)（5分）。'
  }
]
