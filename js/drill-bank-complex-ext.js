// 复变函数与积分变换全 8 章原创精编全解大题（+56 题，含原 24 题共 80 道全解大题）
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
  }
]
