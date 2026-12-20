// 自动整理生成：电路分析（统一按邱关源《电路》第六版章节目录排序）
// 明确区分三方来源：① 第六版目录与核心脉络（参考 mumuowo.online 读书笔记）② 邱关源《电路》第五版原书页码映射 ③ 《电路》第六版学习辅导书 369 题定位
// 公开仓库仅包含原创结构化导读、公式、练习模板与公开笔记链接，不含受版权保护的 PDF 原件。

(() => {
  const CHAPTERS = [
  {
    "num": "绪论",
    "title": "绪论（第六版导论）",
    "summary": "绪论不承担任何计算任务，它承担的是定位任务：在正式引入 KCL、KVL 与欧姆定律之前，先把\"电路理论是什么、从哪里来、用到哪里去、应当怎样学\"这四件事讲清楚。教材把它放在第1章之前，用意是让学习者在接触第一个公式时就已经知道这个公式属于哪条历史线索、服务于哪类工程问题。 本章的五节构成一条完整的论证链：第 1 节给出课程在培养方案中的坐标（专业基础课、承前启后）；第 2 节给出这门学科的历史生成过程（从库仑定律到近代电路理论）；第 3",
    "sourceNote": "第六版独立绪论（5节） · 第五版归入第1章引言",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%BB%AA%E8%AE%BA/%E7%BB%AA%E8%AE%BA.html",
    "book5Page": 26,
    "book6Guide": null,
    "hwList": [],
    "sections": [
      {
        "code": "0.1",
        "title": "课程定位",
        "guide": "明确电路理论在电类专业中的基础地位，建立“工程建模 -> 数学分析 -> 物理检验”的思维主线。",
        "formula": "",
        "ref5": "第六版新增独立绪论节",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%BB%AA%E8%AE%BA/%E7%AC%AC1%E8%8A%82-%E8%AF%BE%E7%A8%8B%E5%AE%9A%E4%BD%8D.html"
      },
      {
        "code": "0.2",
        "title": "电路理论及相关科学技术的发展简史",
        "guide": "了解从库仑定律、欧姆定律、基尔霍夫定律到现代网络理论的演进脉络。",
        "formula": "",
        "ref5": "第六版新增独立绪论节",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%BB%AA%E8%AE%BA/%E7%AC%AC2%E8%8A%82-%E7%94%B5%E8%B7%AF%E7%90%86%E8%AE%BA%E5%8F%8A%E7%9B%B8%E5%85%B3%E7%A7%91%E5%AD%A6%E6%8A%80%E6%9C%AF%E7%9A%84%E5%8F%91%E5%B1%95%E7%AE%80%E5%8F%B2.html"
      },
      {
        "code": "0.3",
        "title": "电路理论的应用与相关产业的发展历程",
        "guide": "认识电路理论在电力系统、通信、集成电路与新能源领域的工程应用。",
        "formula": "",
        "ref5": "第六版新增独立绪论节",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%BB%AA%E8%AE%BA/%E7%AC%AC3%E8%8A%82-%E7%94%B5%E8%B7%AF%E7%90%86%E8%AE%BA%E7%9A%84%E5%BA%94%E7%94%A8%E4%B8%8E%E7%9B%B8%E5%85%B3%E4%BA%A7%E4%B8%9A%E7%9A%84%E5%8F%91%E5%B1%95%E5%8E%86%E7%A8%8B.html"
      },
      {
        "code": "0.4",
        "title": "电类专业面向的相关科学技术领域",
        "guide": "了解强电（新型电力系统）与弱电（芯片、高速互联）两大方向对电路分析的核心需求。",
        "formula": "",
        "ref5": "第六版新增独立绪论节",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%BB%AA%E8%AE%BA/%E7%AC%AC4%E8%8A%82-%E7%94%B5%E7%B1%BB%E4%B8%93%E4%B8%9A%E9%9D%A2%E5%90%91%E7%9A%84%E7%9B%B8%E5%85%B3%E7%A7%91%E5%AD%A6%E6%8A%80%E6%9C%AF%E9%A2%86%E5%9F%9F.html"
      },
      {
        "code": "0.5",
        "title": "电路理论和电路课程",
        "guide": "区分电路分析与网络综合，建立时域、相量/频域、复频域三条核心求解路线。",
        "formula": "",
        "ref5": "第六版新增独立绪论节",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%BB%AA%E8%AE%BA/%E7%AC%AC5%E8%8A%82-%E7%94%B5%E8%B7%AF%E7%90%86%E8%AE%BA%E5%92%8C%E7%94%B5%E8%B7%AF%E8%AF%BE%E7%A8%8B.html"
      }
    ]
  },
  {
    "num": "第1章",
    "title": "电路模型和电路定律",
    "summary": "本章不求解任何一个\"真正复杂\"的电路，它做的是建立语言：定义什么是电路（模型）、怎样描述电路里的量（参考方向）、有哪些基本元件（电阻、独立源、受控源）、以及元件怎样被连接约束（KCL、KVL）。这四件事做完，电路才成为一个\"可以算\"的对象。 本章的组织有一条清晰的主轴——两类约束。教材在导读里说得很直接：电路中电压、电流这些变量受两类约束，一类来自元件本身的特性方程（元件约束，即 VCR），一类来自元件的相互连接（几何约束或拓扑约束，由",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.26 · 6版辅导书笔记 p.5 / 习题详解 p.12",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B.html",
    "book5Page": 26,
    "book6Guide": {
      "notePage": 5,
      "hwPage": 12,
      "kaoyanPage": 29
    },
    "hwList": [
      "1-1 (辅导书 p.12)",
      "1-2 (辅导书 p.12)",
      "1-3 (辅导书 p.13)",
      "1-4 (辅导书 p.14)",
      "1-5 (辅导书 p.14)",
      "1-6 (辅导书 p.15)",
      "1-7 (辅导书 p.15)",
      "1-8 (辅导书 p.16)",
      "1-9 (辅导书 p.17)",
      "1-10 (辅导书 p.19)",
      "1-11 (辅导书 p.20)",
      "1-12 (辅导书 p.20)",
      "1-13 (辅导书 p.21)",
      "1-14 (辅导书 p.22)",
      "1-15 (辅导书 p.23)",
      "1-16 (辅导书 p.24)",
      "1-17 (辅导书 p.24)",
      "1-18 (辅导书 p.25)",
      "1-19 (辅导书 p.26)",
      "1-20 (辅导书 p.27)",
      "1-21 (辅导书 p.27)"
    ],
    "sections": [
      {
        "code": "1.1",
        "title": "电路和电路模型",
        "guide": "先按端口行为抽象元件。导线传播时间远小于信号变化时间时，才适合忽略沿线延时。",
        "formula": "t_d\\ll T",
        "ref5": "第五版 §1.1（PDF p.26）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC1%E8%8A%82-%E7%94%B5%E8%B7%AF%E5%92%8C%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B.html"
      },
      {
        "code": "1.2",
        "title": "电流和电压的参考方向",
        "guide": "先在图上指定电流正方向，把电压正端写在前面。反向取电压只需把原值变号。",
        "formula": "u_{ab}=v_a-v_b=-u_{ba}",
        "ref5": "第五版 §1.2（PDF p.28）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC2%E8%8A%82-%E7%94%B5%E6%B5%81%E5%92%8C%E7%94%B5%E5%8E%8B%E7%9A%84%E5%8F%82%E8%80%83%E6%96%B9%E5%90%91.html"
      },
      {
        "code": "1.3",
        "title": "电功率和能量",
        "guide": "电流从正端进入时，功率为正表示吸收。把每个元件的吸收功率相加，可以检查整张电路图的列式。",
        "formula": "\\sum_k p_k=0,\\quad w=\\int_{t_1}^{t_2}p(t)\\,\\mathrm dt",
        "ref5": "第五版 §1.3（PDF p.30）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC3%E8%8A%82-%E7%94%B5%E5%8A%9F%E7%8E%87%E5%92%8C%E8%83%BD%E9%87%8F.html"
      },
      {
        "code": "1.4",
        "title": "电路元件",
        "guide": "两端元件只需给出一条电压电流约束。检查元件关系时，把端口参考方向一起标出来。",
        "formula": "F(u,i,t)=0",
        "ref5": "第五版 §1.4（PDF p.31）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC4%E8%8A%82-%E7%94%B5%E8%B7%AF%E5%85%83%E4%BB%B6.html"
      },
      {
        "code": "1.5",
        "title": "电阻元件",
        "guide": "线性正电阻的功率恒非负。已知电流用第一种形式，已知端电压用第二种。",
        "formula": "p=Ri^2=u^2/R",
        "ref5": "第五版 §1.5（PDF p.32）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC5%E8%8A%82-%E7%94%B5%E9%98%BB%E5%85%83%E4%BB%B6.html"
      },
      {
        "code": "1.6",
        "title": "电压源和电流源",
        "guide": "理想电压源只规定电压，电流由外电路确定。理想电流源相反。源置零时区分短路与开路。",
        "formula": "u=u_s(t)\\quad\\text{或}\\quad i=i_s(t)",
        "ref5": "第五版 §1.6（PDF p.35）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC6%E8%8A%82-%E7%94%B5%E5%8E%8B%E6%BA%90%E5%92%8C%E7%94%B5%E6%B5%81%E6%BA%90.html"
      },
      {
        "code": "1.7",
        "title": "受控电源",
        "guide": "找出控制支路，再写受控支路的关系。四种增益中，跨阻的单位是欧姆，跨导的单位是西门子。",
        "formula": "u_o=\\mu u_c,\\quad u_o=r i_c,\\quad i_o=g u_c,\\quad i_o=\\beta i_c",
        "ref5": "第五版 §1.7（PDF p.37）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC7%E8%8A%82-%E5%8F%97%E6%8E%A7%E7%94%B5%E6%BA%90.html"
      },
      {
        "code": "1.8",
        "title": "基尔霍夫定律",
        "guide": "列节点方程时先规定流出为正。列回路方程时只看绕行方向与元件电压极性的关系。",
        "formula": "\\sum_{\\rm node} i_k=0,\\qquad\\sum_{\\rm loop}u_k=0",
        "ref5": "第五版 §1.8（PDF p.39）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B%E5%92%8C%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B/%E7%AC%AC8%E8%8A%82-%E5%9F%BA%E5%B0%94%E9%9C%8D%E5%A4%AB%E5%AE%9A%E5%BE%8B.html"
      }
    ]
  },
  {
    "num": "第2章",
    "title": "电阻电路的等效变换",
    "summary": "本章只做一件事：在不改变对外表现的前提下，把电路变简单。它不引入新的物理定律，全部方法都是第1章两类约束（元件约束 + 拓扑约束）的推论。教材在第 1 节就把总原则说清楚了——两个电路如果端口上的伏安特性完全相同，就互为等效；等效\"只对外部电路成立，对内部不成立\"。 这条原则解释了一个常被误解的现象：等效变换会改变电路内部的电压、电流和功率分布，甚至让内部功率变得毫无物理意义（第 5 节的开路/短路反例）。所以本章的每一个公式，适用范围",
    "sourceNote": "版本对照：6版删去5版§2.1引言，节号前移1位 · 5版主教材 p.51 · 6版辅导书笔记 p.33 / 习题详解 p.42",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2.html",
    "book5Page": 51,
    "book6Guide": {
      "notePage": 33,
      "hwPage": 42,
      "kaoyanPage": 70
    },
    "hwList": [
      "2-1 (辅导书 p.42)",
      "2-2 (辅导书 p.42)",
      "2-3 (辅导书 p.43)",
      "2-4 (辅导书 p.44)",
      "2-5 (辅导书 p.46)",
      "2-6 (辅导书 p.49)",
      "2-7 (辅导书 p.50)",
      "2-8 (辅导书 p.52)",
      "2-9 (辅导书 p.53)",
      "2-10 (辅导书 p.55)",
      "2-11 (辅导书 p.58)",
      "2-12 (辅导书 p.59)",
      "2-13 (辅导书 p.60)",
      "2-14 (辅导书 p.61)",
      "2-15 (辅导书 p.62)",
      "2-16 (辅导书 p.63)",
      "2-17 (辅导书 p.65)",
      "2-18 (辅导书 p.66)",
      "2-19 (辅导书 p.67)",
      "2-20 (辅导书 p.68)"
    ],
    "sections": [
      {
        "code": "2.1",
        "title": "电路的等效变换",
        "guide": "用同一个外部激励测试两个网络，比较所有允许工作点的端口伏安关系，单个数值相同并不足够。",
        "formula": "f_1(u,i)=0\\iff f_2(u,i)=0",
        "ref5": "第五版 §2.2（PDF p.51，第六版删去原2.1引言，节号前移1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2/%E7%AC%AC1%E8%8A%82-%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2.html"
      },
      {
        "code": "2.2",
        "title": "电阻的串联和并联",
        "guide": "先给等电位节点染色。两端分别接同一对节点才并联，中间节点无其他支路才串联。",
        "formula": "R_s=\\sum_k R_k,\\quad G_p=\\sum_k G_k",
        "ref5": "第五版 §2.3（PDF p.52，第六版删去原2.1引言，节号前移1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2/%E7%AC%AC2%E8%8A%82-%E7%94%B5%E9%98%BB%E7%9A%84%E4%B8%B2%E8%81%94%E5%92%8C%E5%B9%B6%E8%81%94.html"
      },
      {
        "code": "2.3",
        "title": "电阻的Y形联结和Δ形联结的等效变换",
        "guide": "桥式网络不能直接串并联时，先选一个三角形。星形臂分子取相邻两边的乘积。",
        "formula": "R_a=R_{ab}R_{ca}/\\sum R_{\\triangle}",
        "ref5": "第五版 §2.4（PDF p.56，第六版删去原2.1引言，节号前移1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2/%E7%AC%AC3%E8%8A%82-%E7%94%B5%E9%98%BB%E7%9A%84Y%E5%BD%A2%E8%81%94%E7%BB%93%E5%92%8C%CE%94%E5%BD%A2%E8%81%94%E7%BB%93%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2.html"
      },
      {
        "code": "2.4",
        "title": "电压源电流源的串联和并联",
        "guide": "串联电压源按极性相加，并联电流源按方向相加。不同电压的理想源不可并联。",
        "formula": "U_s=\\sum_k\\pm U_k,\\quad I_p=\\sum_k\\pm I_k",
        "ref5": "第五版 §2.5（PDF p.60，第六版删去原2.1引言，节号前移1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2/%E7%AC%AC4%E8%8A%82-%E7%94%B5%E5%8E%8B%E6%BA%90%E7%94%B5%E6%B5%81%E6%BA%90%E7%9A%84%E4%B8%B2%E8%81%94%E5%92%8C%E5%B9%B6%E8%81%94.html"
      },
      {
        "code": "2.5",
        "title": "实际电源的两种模型及其等效变换",
        "guide": "电压源串内阻与电流源并同值内阻可互换。电流源箭头指向开路时的正端。",
        "formula": "I_N=U_T/R,\\quad R_N=R_T",
        "ref5": "第五版 §2.6（PDF p.61，第六版删去原2.1引言，节号前移1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2/%E7%AC%AC5%E8%8A%82-%E5%AE%9E%E9%99%85%E7%94%B5%E6%BA%90%E7%9A%84%E4%B8%A4%E7%A7%8D%E6%A8%A1%E5%9E%8B%E5%8F%8A%E5%85%B6%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2.html"
      },
      {
        "code": "2.6",
        "title": "输入电阻",
        "guide": "从端口向网络内注入测试电流。求线性网络等效电阻时独立源置零，受控源保留。",
        "formula": "R_{\\rm in}=U_{\\rm test}/I_{\\rm test}",
        "ref5": "第五版 §2.7（PDF p.64，第六版删去原2.1引言，节号前移1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E7%AD%89%E6%95%88%E5%8F%98%E6%8D%A2/%E7%AC%AC6%E8%8A%82-%E8%BE%93%E5%85%A5%E7%94%B5%E9%98%BB.html"
      }
    ]
  },
  {
    "num": "第3章",
    "title": "电阻电路的一般分析",
    "summary": "第2章解决的是\"能化简的电路怎么化简\"——串并联、Y-Δ、电源等效变换。但当电路结构复杂到无法用串并联化简时（例如桥形电路不平衡、含多个独立源且相互耦合），等效变换就无能为力了。本章提供的是\"不化简、直接列方程\"的通用武器。 本章的核心是一次视角转换：从\"看图找关系\"转为\"选变量、列方程、解方程\"。所有方法都遵循同一个模板：",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.71 · 6版辅导书笔记 p.75 / 习题详解 p.79",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90.html",
    "book5Page": 71,
    "book6Guide": {
      "notePage": 75,
      "hwPage": 79,
      "kaoyanPage": 111
    },
    "hwList": [
      "3-1 (辅导书 p.79)",
      "3-2 (辅导书 p.80)",
      "3-3 (辅导书 p.80)",
      "3-4 (辅导书 p.81)",
      "3-5 (辅导书 p.81)",
      "3-6 (辅导书 p.82)",
      "3-7 (辅导书 p.82)",
      "3-8 (辅导书 p.83)",
      "3-9 (辅导书 p.83)",
      "3-10 (辅导书 p.84)",
      "3-11 (辅导书 p.85)",
      "3-12 (辅导书 p.86)",
      "3-13 (辅导书 p.87)",
      "3-14 (辅导书 p.89)",
      "3-15 (辅导书 p.90)",
      "3-16 (辅导书 p.91)",
      "3-17 (辅导书 p.94)",
      "3-18 (辅导书 p.95)",
      "3-19 (辅导书 p.98)",
      "3-20 (辅导书 p.101)",
      "3-21 (辅导书 p.102)",
      "3-22 (辅导书 p.103)",
      "3-23 (辅导书 p.104)",
      "3-24 (辅导书 p.105)",
      "3-25 (辅导书 p.107)",
      "3-26 (辅导书 p.108)",
      "3-27 (辅导书 p.109)"
    ],
    "sections": [
      {
        "code": "3.1",
        "title": "电路的图",
        "guide": "把元件换成有方向的支路，只保留连接关系。连通图的树可连接全部节点且不形成回路。",
        "formula": "b_{\\rm tree}=n-1",
        "ref5": "第五版 §3.1（PDF p.71）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90/%E7%AC%AC1%E8%8A%82-%E7%94%B5%E8%B7%AF%E7%9A%84%E5%9B%BE.html"
      },
      {
        "code": "3.2",
        "title": "KCL和KVL的独立方程数",
        "guide": "把所有节点方程相加恒为零，故少列一个。每条连支与树合成一个基本回路。",
        "formula": "N_{\\rm KCL}=n-1,\\quad N_{\\rm KVL}=b-n+1",
        "ref5": "第五版 §3.2（PDF p.73）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90/%E7%AC%AC2%E8%8A%82-KCL%E5%92%8CKVL%E7%9A%84%E7%8B%AC%E7%AB%8B%E6%96%B9%E7%A8%8B%E6%95%B0.html"
      },
      {
        "code": "3.3",
        "title": "支路电流法",
        "guide": "把每条支路电流设为未知数，先列独立节点方程，再把电压用元件关系代入回路方程。",
        "formula": "(n-1)+(b-n+1)=b",
        "ref5": "第五版 §3.3（PDF p.77）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90/%E7%AC%AC3%E8%8A%82-%E6%94%AF%E8%B7%AF%E7%94%B5%E6%B5%81%E6%B3%95.html"
      },
      {
        "code": "3.4",
        "title": "网孔电流法",
        "guide": "平面电路的所有网孔统一顺时针绕行，共边电阻压降取本孔电流减邻孔电流再乘电阻。",
        "formula": "u_{12}=R(i_{m1}-i_{m2})",
        "ref5": "第五版 §3.4（PDF p.79）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90/%E7%AC%AC4%E8%8A%82-%E7%BD%91%E5%AD%94%E7%94%B5%E6%B5%81%E6%B3%95.html"
      },
      {
        "code": "3.5",
        "title": "回路电流法",
        "guide": "选独立回路时，尽量让每个理想电流源只属于一个回路。支路电流等于经过它的各回路电流代数和。",
        "formula": "i_b=\\sum_k \\sigma_k i_{\\ell k},\\quad\\sigma_k\\in\\{-1,0,1\\}",
        "ref5": "第五版 §3.5（PDF p.83）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90/%E7%AC%AC5%E8%8A%82-%E5%9B%9E%E8%B7%AF%E7%94%B5%E6%B5%81%E6%B3%95.html"
      },
      {
        "code": "3.6",
        "title": "节点电压法",
        "guide": "选连接支路较多的节点作地，用相邻节点电位差表示支路压降。理想电压源跨两未知节点时先圈超节点。",
        "formula": "\\sum_j G_{aj}(u_a-u_j)=I_{a,\\rm in}",
        "ref5": "第五版 §3.6（PDF p.88）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E7%AB%A0-%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF%E7%9A%84%E4%B8%80%E8%88%AC%E5%88%86%E6%9E%90/%E7%AC%AC6%E8%8A%82-%E8%8A%82%E7%82%B9%E7%94%B5%E5%8E%8B%E6%B3%95.html"
      }
    ]
  },
  {
    "num": "第4章",
    "title": "电路定理",
    "summary": "前三章做的事是\"把电路算出来\"：第 1 章给语言，第 2 章给化简，第 3 章给通用方程。本章不再教新的算法，而是回答一个更高层的问题——线性电路有哪些普遍成立的性质？ 这七条定理各自的价值不同：",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.101 · 6版辅导书笔记 p.133 / 习题详解 p.137",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86.html",
    "book5Page": 101,
    "book6Guide": {
      "notePage": 133,
      "hwPage": 137,
      "kaoyanPage": 174
    },
    "hwList": [
      "4-1 (辅导书 p.137)",
      "4-2 (辅导书 p.138)",
      "4-3 (辅导书 p.139)",
      "4-4 (辅导书 p.141)",
      "4-5 (辅导书 p.144)",
      "4-6 (辅导书 p.145)",
      "4-7 (辅导书 p.147)",
      "4-8 (辅导书 p.148)",
      "4-9 (辅导书 p.149)",
      "4-10 (辅导书 p.151)",
      "4-11 (辅导书 p.154)",
      "4-12 (辅导书 p.155)",
      "4-13 (辅导书 p.159)",
      "4-14 (辅导书 p.162)",
      "4-15 (辅导书 p.163)",
      "4-16 (辅导书 p.163)",
      "4-17 (辅导书 p.165)",
      "4-18 (辅导书 p.167)",
      "4-19 (辅导书 p.167)",
      "4-20 (辅导书 p.169)",
      "4-21 (辅导书 p.170)",
      "4-22 (辅导书 p.171)",
      "4-23 (辅导书 p.172)",
      "4-24 (辅导书 p.173)"
    ],
    "sections": [
      {
        "code": "4.1",
        "title": "叠加定理",
        "guide": "每次只保留一组独立激励，始终使用相同的输出方向。先叠加电压或电流，最后计算功率。",
        "formula": "y(a x_1+b x_2)=a y(x_1)+b y(x_2)",
        "ref5": "第五版 §4.1（PDF p.101）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC1%E8%8A%82-%E5%8F%A0%E5%8A%A0%E5%AE%9A%E7%90%86.html"
      },
      {
        "code": "4.2",
        "title": "替代定理",
        "guide": "若一条支路的工作电流已经求出，可用同方向、同电流的电流源替代，前提是新电路有唯一解。",
        "formula": "i_s=i_{\\rm branch}",
        "ref5": "第五版 §4.2（PDF p.107）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC2%E8%8A%82-%E6%9B%BF%E4%BB%A3%E5%AE%9A%E7%90%86.html"
      },
      {
        "code": "4.3",
        "title": "戴维南定理和诺顿定理",
        "guide": "先把负载断开求开路电压，再由测试源求端口电阻。若短路电流存在且非零，也可用下式。",
        "formula": "R_T=U_{\\rm oc}/I_{\\rm sc}",
        "ref5": "第五版 §4.3（PDF p.109）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC3%E8%8A%82-%E6%88%B4%E7%BB%B4%E5%8D%97%E5%AE%9A%E7%90%86%E5%92%8C%E8%AF%BA%E9%A1%BF%E5%AE%9A%E7%90%86.html"
      },
      {
        "code": "4.4",
        "title": "最大功率传输定理",
        "guide": "正内阻直流源接可变负载。代入负载功率式求极值，检查开路和短路两个极限都为零。",
        "formula": "P_L=\\frac{U_T^2R_L}{(R_T+R_L)^2},\\quad R_L=R_T",
        "ref5": "第五版 §4.4（PDF p.116）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC4%E8%8A%82-%E6%9C%80%E5%A4%A7%E5%8A%9F%E7%8E%87%E4%BC%A0%E8%BE%93%E5%AE%9A%E7%90%86.html"
      },
      {
        "code": "4.5",
        "title": "特勒根定理",
        "guide": "在相同有向图上，一组满足回路定律的电压与另一组满足节点定律的电流也可交叉求和。",
        "formula": "\\sum_k u_k^{(1)}i_k^{(2)}=0",
        "ref5": "第五版 §4.5（PDF p.118）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC5%E8%8A%82-%E7%89%B9%E5%8B%92%E6%A0%B9%E5%AE%9A%E7%90%86.html"
      },
      {
        "code": "4.6",
        "title": "互易定理",
        "guide": "在线性互易、无独立内源的网络中，统一端口参考方向后，两个方向的开路转移阻抗相同。",
        "formula": "z_{12}=z_{21}",
        "ref5": "第五版 §4.6（PDF p.121）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC6%E8%8A%82-%E4%BA%92%E6%98%93%E5%AE%9A%E7%90%86.html"
      },
      {
        "code": "4.7",
        "title": "对偶原理",
        "guide": "在平面网络中，把节点与网孔、电压与电流、串联与并联成对交换，同时交换对应元件关系。",
        "formula": "R\\leftrightarrow G,\\quad L\\leftrightarrow C",
        "ref5": "第五版 §4.7（PDF p.124）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E7%AB%A0-%E7%94%B5%E8%B7%AF%E5%AE%9A%E7%90%86/%E7%AC%AC7%E8%8A%82-%E5%AF%B9%E5%81%B6%E5%8E%9F%E7%90%86.html"
      }
    ]
  },
  {
    "num": "第5章",
    "title": "含有运算放大器的电阻电路",
    "summary": "前四章的对象都是\"由电阻和独立源、受控源构成的电路\"。本章第一次引入一个有源器件——运算放大器——并把它作为新的电路元件放进已有的分析框架里。章节标题的用词很讲究：含有运算放大器的电阻电路，而不是\"运算放大器电路\"。它声明本章的边界：只讨论运放与电阻构成的电路，只讨论运放的线性应用（比例、加和），不涉及电容、电感带来的微分、积分与频率特性，也暂不涉及非线性应用（比较器、精密整流）。 本章在全书中的作用是验证前四章方法的普适性，并同时给出",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.134 · 6版辅导书笔记 p.200 / 习题详解 p.205",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF.html",
    "book5Page": 134,
    "book6Guide": {
      "notePage": 200,
      "hwPage": 205,
      "kaoyanPage": 214
    },
    "hwList": [
      "5-1 (辅导书 p.205)",
      "5-2 (辅导书 p.205)",
      "5-3 (辅导书 p.207)",
      "5-4 (辅导书 p.208)",
      "5-5 (辅导书 p.209)",
      "5-6 (辅导书 p.210)",
      "5-7 (辅导书 p.211)",
      "5-8 (辅导书 p.212)"
    ],
    "sections": [
      {
        "code": "5.1",
        "title": "运算放大器的电路模型",
        "guide": "理想输入端不取电流。只有线性负反馈工作时，才可把两输入端视作等电位。",
        "formula": "i_+=i_-=0,\\quad u_+\\approx u_-",
        "ref5": "第五版 §5.1（PDF p.134）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E8%8A%82-%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E7%94%B5%E8%B7%AF%E6%A8%A1%E5%9E%8B.html"
      },
      {
        "code": "5.2",
        "title": "比例电路的分析",
        "guide": "先判断信号接在哪个输入端。反相接法输出翻转，同相接法由反馈分压比决定闭环增益。",
        "formula": "A_-=-R_f/R_i,\\quad A_+=1+R_f/R_g",
        "ref5": "第五版 §5.2（PDF p.137）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E8%8A%82-%E6%AF%94%E4%BE%8B%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90.html"
      },
      {
        "code": "5.3",
        "title": "含有理想运算放大器的电路的分析",
        "guide": "同相端接地的反相加法器，所有输入电流在求和点汇合，反馈电阻把它们转成输出电压。",
        "formula": "u_o=-R_f\\sum_k u_k/R_k",
        "ref5": "第五版 §5.3（PDF p.139）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E7%94%B5%E9%98%BB%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E8%8A%82-%E5%90%AB%E6%9C%89%E7%90%86%E6%83%B3%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90.html"
      }
    ]
  },
  {
    "num": "第6章",
    "title": "储能元件",
    "summary": "前五章处理的全部是电阻性电路：电阻、独立源、受控源、运算放大器，它们的 VCR 都是代数关系。这类电路不论多复杂，第3章的节点法、回路法总能列出一组线性代数方程，一次解出。 本章引入的电容和电感彻底改变了这个局面：",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.145 · 6版辅导书笔记 p.222 / 习题详解 p.228",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC6%E7%AB%A0-%E5%82%A8%E8%83%BD%E5%85%83%E4%BB%B6/%E7%AC%AC6%E7%AB%A0-%E5%82%A8%E8%83%BD%E5%85%83%E4%BB%B6.html",
    "book5Page": 145,
    "book6Guide": {
      "notePage": 222,
      "hwPage": 228,
      "kaoyanPage": 238
    },
    "hwList": [
      "6-1 (辅导书 p.228)",
      "6-2 (辅导书 p.228)",
      "6-3 (辅导书 p.229)",
      "6-4 (辅导书 p.230)",
      "6-5 (辅导书 p.230)",
      "6-6 (辅导书 p.232)",
      "6-7 (辅导书 p.233)",
      "6-8 (辅导书 p.233)",
      "6-9 (辅导书 p.234)",
      "6-10 (辅导书 p.236)"
    ],
    "sections": [
      {
        "code": "6.1",
        "title": "电容元件",
        "guide": "关联方向下，电容电压的改变量由流入的净电荷决定。直流稳态下理想电容开路。",
        "formula": "u_C(t)=u_C(0)+\\frac1C\\int_0^t i_C(\\xi)\\,\\mathrm d\\xi",
        "ref5": "第五版 §6.1（PDF p.145）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC6%E7%AB%A0-%E5%82%A8%E8%83%BD%E5%85%83%E4%BB%B6/%E7%AC%AC1%E8%8A%82-%E7%94%B5%E5%AE%B9%E5%85%83%E4%BB%B6.html"
      },
      {
        "code": "6.2",
        "title": "电感元件",
        "guide": "电感电流的改变量取决于电压时间积分。直流稳态电感可视为短路，但电流不一定为零。",
        "formula": "i_L(t)=i_L(0)+\\frac1L\\int_0^t u_L(\\xi)\\,\\mathrm d\\xi",
        "ref5": "第五版 §6.2（PDF p.148）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC6%E7%AB%A0-%E5%82%A8%E8%83%BD%E5%85%83%E4%BB%B6/%E7%AC%AC2%E8%8A%82-%E7%94%B5%E6%84%9F%E5%85%83%E4%BB%B6.html"
      },
      {
        "code": "6.3",
        "title": "电容、电感元件的串联与并联",
        "guide": "并联电容电压相同，串联电感电流相同。电感直接相加要求没有互感，初始条件另行保留。",
        "formula": "C_p=\\sum C_k,\\quad L_s=\\sum L_k",
        "ref5": "第五版 §6.3（PDF p.150）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC6%E7%AB%A0-%E5%82%A8%E8%83%BD%E5%85%83%E4%BB%B6/%E7%AC%AC3%E8%8A%82-%E7%94%B5%E5%AE%B9%E3%80%81%E7%94%B5%E6%84%9F%E5%85%83%E4%BB%B6%E7%9A%84%E4%B8%B2%E8%81%94%E4%B8%8E%E5%B9%B6%E8%81%94.html"
      }
    ]
  },
  {
    "num": "第7章",
    "title": "一阶电路和二阶电路的时域分析",
    "summary": "第6章定义了电容和电感两种储能元件，它们的 VCR 是微分或积分关系——一旦电路含动态元件，电路方程就从代数方程升级为线性常系数常微分方程。本章研究如何解这些微分方程，从而得到电路的时域响应。这条路线称为经典法。 本章在全书中的位置有三个特殊性：",
    "sourceNote": "版本对照：原5版§7.10状态方程在6版移至第15章§15.8 · 5版主教材 p.156 · 6版辅导书笔记 p.241 / 习题详解 p.252",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90.html",
    "book5Page": 156,
    "book6Guide": {
      "notePage": 241,
      "hwPage": 252,
      "kaoyanPage": 303
    },
    "hwList": [
      "7-1 (辅导书 p.252)",
      "7-2 (辅导书 p.252)",
      "7-3 (辅导书 p.253)",
      "7-4 (辅导书 p.254)",
      "7-5 (辅导书 p.256)",
      "7-6 (辅导书 p.256)",
      "7-7 (辅导书 p.257)",
      "7-8 (辅导书 p.258)",
      "7-9 (辅导书 p.259)",
      "7-10 (辅导书 p.259)",
      "7-11 (辅导书 p.260)",
      "7-12 (辅导书 p.261)",
      "7-13 (辅导书 p.262)",
      "7-14 (辅导书 p.262)",
      "7-15 (辅导书 p.263)",
      "7-16 (辅导书 p.264)",
      "7-17 (辅导书 p.264)",
      "7-18 (辅导书 p.266)",
      "7-19 (辅导书 p.268)",
      "7-20 (辅导书 p.269)",
      "7-21 (辅导书 p.270)",
      "7-22 (辅导书 p.271)",
      "7-23 (辅导书 p.272)",
      "7-24 (辅导书 p.274)",
      "7-25 (辅导书 p.276)",
      "7-26 (辅导书 p.277)",
      "7-27 (辅导书 p.278)",
      "7-28 (辅导书 p.280)",
      "7-29 (辅导书 p.282)",
      "7-30 (辅导书 p.283)",
      "7-31 (辅导书 p.284)",
      "7-32 (辅导书 p.285)",
      "7-33 (辅导书 p.286)",
      "7-34 (辅导书 p.286)",
      "7-35 (辅导书 p.287)",
      "7-36 (辅导书 p.288)",
      "7-37 (辅导书 p.289)",
      "7-38 (辅导书 p.291)",
      "7-39 (辅导书 p.292)",
      "7-40 (辅导书 p.293)",
      "7-41 (辅导书 p.294)",
      "7-42 (辅导书 p.295)",
      "7-43 (辅导书 p.297)",
      "7-44 (辅导书 p.298)",
      "7-45 (辅导书 p.300)",
      "7-46 (辅导书 p.301)"
    ],
    "sections": [
      {
        "code": "7.1",
        "title": "动态电路的方程及其初始条件",
        "guide": "先画换路前稳态图，再画换路后的瞬间图。没有冲激电流或电压时，分别沿用原电容电压、电感电流。",
        "formula": "u_C(0^+)=u_C(0^-),\\quad i_L(0^+)=i_L(0^-)",
        "ref5": "第五版 §7.1（PDF p.156）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC1%E8%8A%82-%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E6%96%B9%E7%A8%8B%E5%8F%8A%E5%85%B6%E5%88%9D%E5%A7%8B%E6%9D%A1%E4%BB%B6.html"
      },
      {
        "code": "7.2",
        "title": "一阶电路的零输入响应",
        "guide": "外加激励置零，只让初始储能驱动电路。稳定一阶电路的自然响应按指数衰减。",
        "formula": "y_{\\rm zi}=y(0^+)e^{-t/\\tau}",
        "ref5": "第五版 §7.2（PDF p.159）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC2%E8%8A%82-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E9%9B%B6%E8%BE%93%E5%85%A5%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "7.3",
        "title": "一阶电路的零状态响应",
        "guide": "初始储能为零，施加恒定阶跃。若响应从零开始，一倍时间常数时达到终值的约六成三。",
        "formula": "y_{\\rm zs}=y_\\infty(1-e^{-t/\\tau})",
        "ref5": "第五版 §7.3（PDF p.166）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC3%E8%8A%82-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E9%9B%B6%E7%8A%B6%E6%80%81%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "7.4",
        "title": "一阶电路的全响应",
        "guide": "把初值、终值和时间常数分别求出。把时间取零和无穷大，检查结果是否回到两端状态。",
        "formula": "y=y_\\infty+[y(0^+)-y_\\infty]e^{-t/\\tau}",
        "ref5": "第五版 §7.4（PDF p.171）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC4%E8%8A%82-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E5%85%A8%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "7.5",
        "title": "二阶电路的零输入响应",
        "guide": "把独立源置零，求特征根。两个不同实根对应两支指数，重根要补乘时间因子的一项。",
        "formula": "y_{\\rm cr}=(A+Bt)e^{-\\alpha t}",
        "ref5": "第五版 §7.5（PDF p.175）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC5%E8%8A%82-%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E9%9B%B6%E8%BE%93%E5%85%A5%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "7.6",
        "title": "二阶电路的零状态响应和全响应",
        "guide": "恒值激励下先减去稳态特解。欠阻尼时用初始值和初始导数确定两个常数。",
        "formula": "y=y_\\infty+e^{-\\alpha t}(A\\cos\\omega_dt+B\\sin\\omega_dt)",
        "ref5": "第五版 §7.6（PDF p.183）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC6%E8%8A%82-%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E9%9B%B6%E7%8A%B6%E6%80%81%E5%93%8D%E5%BA%94%E5%92%8C%E5%85%A8%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "7.7",
        "title": "一阶电路和二阶电路的阶跃响应",
        "guide": "线性时不变系统在零状态下，输入阶跃延迟多少，输出就整体延迟多少。",
        "formula": "A\\,\\varepsilon(t-t_0)\\longmapsto A g(t-t_0)",
        "ref5": "第五版 §7.7（PDF p.187）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC7%E8%8A%82-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E9%98%B6%E8%B7%83%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "7.8",
        "title": "一阶电路和二阶电路的冲激响应",
        "guide": "对单位阶跃响应求广义导数，可得到单位冲激响应。跳变处不能漏掉冲激项。",
        "formula": "h(t)=\\mathrm dg(t)/\\mathrm dt",
        "ref5": "第五版 §7.8（PDF p.191）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC8%E8%8A%82-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E5%86%B2%E6%BF%80%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "7.9",
        "title": "卷积积分",
        "guide": "把输入分解为许多微小脉冲，对每个脉冲的延迟响应加权求和。以下针对因果零状态系统。",
        "formula": "y(t)=\\int_0^t x(\\xi)h(t-\\xi)\\,\\mathrm d\\xi",
        "ref5": "第五版 §7.9（PDF p.200）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC9%E8%8A%82-%E5%8D%B7%E7%A7%AF%E7%A7%AF%E5%88%86.html"
      },
      {
        "code": "7.10",
        "title": "动态电路时域分析中的几个问题",
        "guide": "先判断是否存在电容与电压源闭环、电感与电流源割集等约束。阶数由独立状态数决定。",
        "formula": "n_{\\rm state}\\le n_C+n_L",
        "ref5": "第五版 §7.11（PDF p.206；原5版§7.10状态方程已移至6版§15.8）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E7%AB%A0-%E4%B8%80%E9%98%B6%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BA%8C%E9%98%B6%E7%94%B5%E8%B7%AF%E7%9A%84%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC10%E8%8A%82-%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E6%97%B6%E5%9F%9F%E5%88%86%E6%9E%90%E4%B8%AD%E7%9A%84%E5%87%A0%E4%B8%AA%E9%97%AE%E9%A2%98.html"
      }
    ]
  },
  {
    "num": "第8章",
    "title": "相量法",
    "summary": "第1至7章研究的都是直流或阶跃/冲激激励。本章开始进入全书篇幅最大的板块——正弦稳态电路（第8至13章）。本章只做一件事：建立语言。 具体说，本章要回答\"如何把正弦时间函数变成复数\"这个纯数学问题，并推出电路三大定律（KCL、KVL、VCR）的相量形式。它不涉及任何具体的分析方法——那是第9章的任务。",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.221 · 6版辅导书笔记 p.335 / 习题详解 p.339",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC8%E7%AB%A0-%E7%9B%B8%E9%87%8F%E6%B3%95/%E7%AC%AC8%E7%AB%A0-%E7%9B%B8%E9%87%8F%E6%B3%95.html",
    "book5Page": 221,
    "book6Guide": {
      "notePage": 335,
      "hwPage": 339,
      "kaoyanPage": 355
    },
    "hwList": [
      "8-1 (辅导书 p.339)",
      "8-2 (辅导书 p.340)",
      "8-3 (辅导书 p.340)",
      "8-4 (辅导书 p.341)",
      "8-5 (辅导书 p.341)",
      "8-6 (辅导书 p.341)",
      "8-7 (辅导书 p.341)",
      "8-8 (辅导书 p.342)",
      "8-9 (辅导书 p.343)",
      "8-10 (辅导书 p.345)",
      "8-11 (辅导书 p.346)",
      "8-12 (辅导书 p.347)",
      "8-13 (辅导书 p.347)",
      "8-14 (辅导书 p.348)",
      "8-15 (辅导书 p.349)",
      "8-16 (辅导书 p.349)",
      "8-17 (辅导书 p.350)",
      "8-18 (辅导书 p.351)",
      "8-19 (辅导书 p.352)",
      "8-20 (辅导书 p.353)"
    ],
    "sections": [
      {
        "code": "8.1",
        "title": "复数",
        "guide": "加减用直角坐标，乘除用极坐标。由实虚部求角度时要看象限。",
        "formula": "z=a+\\mathrm jb=\\sqrt{a^2+b^2}\\,e^{\\mathrm j\\arg z}",
        "ref5": "第五版 §8.1（PDF p.221）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC8%E7%AB%A0-%E7%9B%B8%E9%87%8F%E6%B3%95/%E7%AC%AC1%E8%8A%82-%E5%A4%8D%E6%95%B0.html"
      },
      {
        "code": "8.2",
        "title": "正弦量",
        "guide": "先把正弦统一改写为余弦，确定峰值、初相和角频率，再把峰值换为有效值。",
        "formula": "u=\\sqrt2 U\\cos(\\omega t+\\varphi),\\quad\\omega=2\\pi f",
        "ref5": "第五版 §8.2（PDF p.224）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC8%E7%AB%A0-%E7%9B%B8%E9%87%8F%E6%B3%95/%E7%AC%AC2%E8%8A%82-%E6%AD%A3%E5%BC%A6%E9%87%8F.html"
      },
      {
        "code": "8.3",
        "title": "相量法的基础",
        "guide": "同频正弦量含有相同时间因子，计算时可以先去掉，最后按统一余弦基准还原。",
        "formula": "\\dot U=U\\angle\\varphi,\\quad u(t)=\\sqrt2\\Re\\{\\dot U e^{\\mathrm j\\omega t}\\}",
        "ref5": "第五版 §8.3（PDF p.227）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC8%E7%AB%A0-%E7%9B%B8%E9%87%8F%E6%B3%95/%E7%AC%AC3%E8%8A%82-%E7%9B%B8%E9%87%8F%E6%B3%95%E7%9A%84%E5%9F%BA%E7%A1%80.html"
      },
      {
        "code": "8.4",
        "title": "电路定律的相量形式",
        "guide": "线性同频稳态下，微分相当于乘以虚角频率，节点与回路定律仍成立。",
        "formula": "\\dot U_L=\\mathrm j\\omega L\\dot I,\\quad\\dot I_C=\\mathrm j\\omega C\\dot U",
        "ref5": "第五版 §8.4（PDF p.230）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC8%E7%AB%A0-%E7%9B%B8%E9%87%8F%E6%B3%95/%E7%AC%AC4%E8%8A%82-%E7%94%B5%E8%B7%AF%E5%AE%9A%E5%BE%8B%E7%9A%84%E7%9B%B8%E9%87%8F%E5%BD%A2%E5%BC%8F.html"
      }
    ]
  },
  {
    "num": "第9章",
    "title": "正弦稳态电路的分析",
    "summary": "第8章建立了相量法这套\"翻译工具\"，但只用它算了几个简单电路的电压电流。本章把工具全面铺开，完成两件事： - 方法论的完备移植（§9-1 ~ §9-3）：定义复阻抗 ZZ 与复导纳 YY，把第2、3、4章的全部方法与定理搬到复数域。至此，\"电阻电路怎么算，正弦稳态就怎么算\"成为一条可执行的操作规程。",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.239 · 6版辅导书笔记 p.358 / 习题详解 p.361",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90.html",
    "book5Page": 239,
    "book6Guide": {
      "notePage": 358,
      "hwPage": 361,
      "kaoyanPage": 393
    },
    "hwList": [
      "9-1 (辅导书 p.361)",
      "9-2 (辅导书 p.361)",
      "9-3 (辅导书 p.362)",
      "9-4 (辅导书 p.365)",
      "9-5 (辅导书 p.366)",
      "9-6 (辅导书 p.368)",
      "9-7 (辅导书 p.369)",
      "9-8 (辅导书 p.370)",
      "9-9 (辅导书 p.370)",
      "9-10 (辅导书 p.372)",
      "9-11 (辅导书 p.372)",
      "9-12 (辅导书 p.373)",
      "9-13 (辅导书 p.374)",
      "9-14 (辅导书 p.375)",
      "9-15 (辅导书 p.376)",
      "9-16 (辅导书 p.377)",
      "9-17 (辅导书 p.378)",
      "9-18 (辅导书 p.382)",
      "9-19 (辅导书 p.384)",
      "9-20 (辅导书 p.384)",
      "9-21 (辅导书 p.384)",
      "9-22 (辅导书 p.386)",
      "9-23 (辅导书 p.387)",
      "9-24 (辅导书 p.389)",
      "9-25 (辅导书 p.390)",
      "9-26 (辅导书 p.391)",
      "9-27 (辅导书 p.391)"
    ],
    "sections": [
      {
        "code": "9.1",
        "title": "阻抗和导纳",
        "guide": "串联网络优先加阻抗，并联网络优先加导纳。求倒数时先乘共轭，电纳符号会翻转。",
        "formula": "Y=\\frac{R-\\mathrm jX}{R^2+X^2}",
        "ref5": "第五版 §9.1（PDF p.239）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90/%E7%AC%AC1%E8%8A%82-%E9%98%BB%E6%8A%97%E5%92%8C%E5%AF%BC%E7%BA%B3.html"
      },
      {
        "code": "9.2",
        "title": "电路的相量图",
        "guide": "串联选电流作参考，并联选电压作参考。电感电压超前电流直角，电容电压滞后直角。",
        "formula": "\\angle\\dot U_L-\\angle\\dot I=90^\\circ",
        "ref5": "第五版 §9.2（PDF p.245）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90/%E7%AC%AC2%E8%8A%82-%E7%94%B5%E8%B7%AF%E7%9A%84%E7%9B%B8%E9%87%8F%E5%9B%BE.html"
      },
      {
        "code": "9.3",
        "title": "正弦稳态电路的分析",
        "guide": "把电源化为有效值相量，储能元件换成复阻抗，再沿用节点法或网孔法。最后检查答案要求的形式。",
        "formula": "\\dot I=\\dot U/Z",
        "ref5": "第五版 §9.3（PDF p.246）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90/%E7%AC%AC3%E8%8A%82-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90.html"
      },
      {
        "code": "9.4",
        "title": "正弦稳态电路的功率",
        "guide": "有效值乘积给出视在功率，平均功率还要乘电压电流相角差的余弦。",
        "formula": "P=UI\\cos\\varphi,\\quad Q=UI\\sin\\varphi",
        "ref5": "第五版 §9.4（PDF p.252）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90/%E7%AC%AC4%E8%8A%82-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%8A%9F%E7%8E%87.html"
      },
      {
        "code": "9.5",
        "title": "复功率",
        "guide": "取电流共轭以得到相角差。各支路复功率可相加，但视在功率的模通常不能直接加。",
        "formula": "\\underline S=P+\\mathrm jQ,\\quad S=\\sqrt{P^2+Q^2}",
        "ref5": "第五版 §9.5（PDF p.257）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90/%E7%AC%AC5%E8%8A%82-%E5%A4%8D%E5%8A%9F%E7%8E%87.html"
      },
      {
        "code": "9.6",
        "title": "最大功率传输",
        "guide": "源内阻实部为正。允许复负载时用共轭匹配，只能调纯电阻时取源阻抗的模。",
        "formula": "Z_L=Z_T^*,\\qquad R_L=\\lvert Z_T\\rvert\\ \\text{（纯电阻）}",
        "ref5": "第五版 §9.6（PDF p.260）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E7%AB%A0-%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90/%E7%AC%AC6%E8%8A%82-%E6%9C%80%E5%A4%A7%E5%8A%9F%E7%8E%87%E4%BC%A0%E8%BE%93.html"
      }
    ]
  },
  {
    "num": "第10章",
    "title": "含有耦合电感的电路",
    "summary": "第6章定义的电感是\"孤立\"的，第9章的正弦稳态分析也默认各元件互不相干。本章第一次让两个电感通过磁场相互联系——引入互感 MM 与同名端，把\"磁耦合\"这一物理现象写进电路方程。 本章在全课程中的位置可以这样理解：",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.271 · 6版辅导书笔记 p.423 / 习题详解 p.430",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E7%94%B5%E8%B7%AF.html",
    "book5Page": 271,
    "book6Guide": {
      "notePage": 423,
      "hwPage": 430,
      "kaoyanPage": 455
    },
    "hwList": [
      "10-1 (辅导书 p.430)",
      "10-2 (辅导书 p.430)",
      "10-3 (辅导书 p.431)",
      "10-4 (辅导书 p.432)",
      "10-5 (辅导书 p.432)",
      "10-6 (辅导书 p.434)",
      "10-7 (辅导书 p.436)",
      "10-8 (辅导书 p.436)",
      "10-9 (辅导书 p.438)",
      "10-10 (辅导书 p.439)",
      "10-11 (辅导书 p.440)",
      "10-12 (辅导书 p.442)",
      "10-13 (辅导书 p.443)",
      "10-14 (辅导书 p.445)",
      "10-15 (辅导书 p.446)",
      "10-16 (辅导书 p.447)",
      "10-17 (辅导书 p.448)",
      "10-18 (辅导书 p.449)",
      "10-19 (辅导书 p.449)",
      "10-20 (辅导书 p.450)",
      "10-21 (辅导书 p.452)",
      "10-22 (辅导书 p.453)"
    ],
    "sections": [
      {
        "code": "10.1",
        "title": "互感",
        "guide": "先标同名端，再画电流参考箭头。两电流同进同出时，按关联方向写互感项为正。",
        "formula": "M=k\\sqrt{L_1L_2},\\quad 0\\le k\\le1",
        "ref5": "第五版 §10.1（PDF p.271）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E8%8A%82-%E4%BA%92%E6%84%9F.html"
      },
      {
        "code": "10.2",
        "title": "含有耦合电感电路的计算",
        "guide": "两个线圈串联时电流相同。按同名端判断磁通互相增强还是抵消，两次互感贡献同号。",
        "formula": "L_{\\rm eq}=L_1+L_2\\pm2M",
        "ref5": "第五版 §10.2（PDF p.276）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E8%8A%82-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%94%B5%E8%B7%AF%E7%9A%84%E8%AE%A1%E7%AE%97.html"
      },
      {
        "code": "10.3",
        "title": "耦合电感的功率",
        "guide": "把两个自感能量和互感能量一起计算。互感项符号随参考方向改变，总能量应非负。",
        "formula": "w=\\tfrac12 L_1i_1^2+\\tfrac12 L_2i_2^2\\pm Mi_1i_2",
        "ref5": "第五版 §10.3（PDF p.281）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E8%8A%82-%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E5%8A%9F%E7%8E%87.html"
      },
      {
        "code": "10.4",
        "title": "变压器原理",
        "guide": "先画一次与二次绕组各自回路。副边串联回路的总阻抗经互感在原边体现为反射阻抗。",
        "formula": "Z_{\\rm ref}=\\omega^2M^2/Z_{\\rm sec}",
        "ref5": "第五版 §10.4（PDF p.284）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E8%8A%82-%E5%8F%98%E5%8E%8B%E5%99%A8%E5%8E%9F%E7%90%86.html"
      },
      {
        "code": "10.5",
        "title": "理想变压器",
        "guide": "两电压正端取同名端，两电流都流入同名端。电压比等于匝比，电流比取负倒数。",
        "formula": "u_1=n u_2,\\quad i_1=-i_2/n",
        "ref5": "第五版 §10.5（PDF p.287）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E7%AB%A0-%E5%90%AB%E6%9C%89%E8%80%A6%E5%90%88%E7%94%B5%E6%84%9F%E7%9A%84%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E8%8A%82-%E7%90%86%E6%83%B3%E5%8F%98%E5%8E%8B%E5%99%A8.html"
      }
    ]
  },
  {
    "num": "第11章",
    "title": "电路的频率响应",
    "summary": "前八章（第8—10章）一直在讨论固定频率下的正弦稳态：给定 ω\\omega，算出响应就结束了。本章第一次把 ω\\omega 当作变量，问\"响应随频率如何变化\"。 这一转向带来三个全新的量：",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.298 · 6版辅导书笔记 p.480 / 习题详解 p.485",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94.html",
    "book5Page": 298,
    "book6Guide": {
      "notePage": 480,
      "hwPage": 485,
      "kaoyanPage": 507
    },
    "hwList": [
      "11-1 (辅导书 p.485)",
      "11-2 (辅导书 p.485)",
      "11-3 (辅导书 p.486)",
      "11-4 (辅导书 p.487)",
      "11-5 (辅导书 p.488)",
      "11-6 (辅导书 p.489)",
      "11-7 (辅导书 p.492)",
      "11-8 (辅导书 p.493)",
      "11-9 (辅导书 p.493)",
      "11-10 (辅导书 p.494)",
      "11-11 (辅导书 p.494)",
      "11-12 (辅导书 p.496)",
      "11-13 (辅导书 p.496)",
      "11-14 (辅导书 p.497)",
      "11-15 (辅导书 p.498)",
      "11-16 (辅导书 p.500)",
      "11-17 (辅导书 p.502)",
      "11-18 (辅导书 p.503)",
      "11-19 (辅导书 p.504)"
    ],
    "sections": [
      {
        "code": "11.1",
        "title": "网络函数",
        "guide": "指定输入与输出后，求正弦稳态输出相量和输入相量之比。注意量纲随端口量选择而变。",
        "formula": "H(\\mathrm j\\omega)=\\dot Y/\\dot X",
        "ref5": "第五版 §11.1（PDF p.298）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94/%E7%AC%AC1%E8%8A%82-%E7%BD%91%E7%BB%9C%E5%87%BD%E6%95%B0.html"
      },
      {
        "code": "11.2",
        "title": "RLC串联电路的谐振",
        "guide": "电感与电容压降相消，但各自的电压可能远超电源电压。先检查电抗虚部。",
        "formula": "\\omega_0L=1/(\\omega_0 C)",
        "ref5": "第五版 §11.2（PDF p.300）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94/%E7%AC%AC2%E8%8A%82-RLC%E4%B8%B2%E8%81%94%E7%94%B5%E8%B7%AF%E7%9A%84%E8%B0%90%E6%8C%AF.html"
      },
      {
        "code": "11.3",
        "title": "RLC串联电路的频率响应",
        "guide": "用半功率频率间距描述通带，品质因数越大，串联谐振曲线越窄。",
        "formula": "Q=\\omega_0L/R=\\omega_0/\\Delta\\omega",
        "ref5": "第五版 §11.3（PDF p.304）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94/%E7%AC%AC3%E8%8A%82-RLC%E4%B8%B2%E8%81%94%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "11.4",
        "title": "RLC并联谐振电路",
        "guide": "理想并联 RLC 中电感和电容电纳相消，端口阻抗达到最大，内部支路电流仍可能很大。",
        "formula": "Y=G+\\mathrm j(\\omega C-1/\\omega L)",
        "ref5": "第五版 §11.4（PDF p.309）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94/%E7%AC%AC4%E8%8A%82-RLC%E5%B9%B6%E8%81%94%E8%B0%90%E6%8C%AF%E7%94%B5%E8%B7%AF.html"
      },
      {
        "code": "11.5",
        "title": "波特图",
        "guide": "幅值比取常用对数后，多个因子的乘积变成加法。每个一阶极点在拐点后增加负二十的每十倍频程斜率。",
        "formula": "A_{\\rm dB}=20\\log_{10}\\lvert H\\rvert",
        "ref5": "第五版 §11.5（PDF p.311）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94/%E7%AC%AC5%E8%8A%82-%E6%B3%A2%E7%89%B9%E5%9B%BE.html"
      },
      {
        "code": "11.6",
        "title": "滤波器简介",
        "guide": "判断低通或高通，先看零频和高频极限。下面是串联 RC 取电容电压的低通。",
        "formula": "H=\\frac1{1+\\mathrm j\\omega RC}",
        "ref5": "第五版 §11.6（PDF p.314）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E7%AB%A0-%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94/%E7%AC%AC6%E8%8A%82-%E6%BB%A4%E6%B3%A2%E5%99%A8%E7%AE%80%E4%BB%8B.html"
      }
    ]
  },
  {
    "num": "第12章",
    "title": "三相电路",
    "summary": "前 11 章讨论的都是\"一个电源、一个端口\"的电路。本章第一次面对多相系统：三个幅值相等、相位互差 120∘120^\\circ 的电源同时工作。 但本章的真正主题不是\"多了两相\"，而是对称性带来的简化与破坏对称后的代价：",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.320 · 6版辅导书笔记 p.519 / 习题详解 p.524",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC12%E7%AB%A0-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF/%E7%AC%AC12%E7%AB%A0-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF.html",
    "book5Page": 320,
    "book6Guide": {
      "notePage": 519,
      "hwPage": 524,
      "kaoyanPage": 547
    },
    "hwList": [
      "12-1 (辅导书 p.524)",
      "12-2 (辅导书 p.525)",
      "12-3 (辅导书 p.527)",
      "12-4 (辅导书 p.528)",
      "12-5 (辅导书 p.530)",
      "12-6 (辅导书 p.531)",
      "12-7 (辅导书 p.532)",
      "12-8 (辅导书 p.533)",
      "12-9 (辅导书 p.535)",
      "12-10 (辅导书 p.536)",
      "12-11 (辅导书 p.538)",
      "12-12 (辅导书 p.541)",
      "12-13 (辅导书 p.543)",
      "12-14 (辅导书 p.544)",
      "12-15 (辅导书 p.545)",
      "12-16 (辅导书 p.546)"
    ],
    "sections": [
      {
        "code": "12.1",
        "title": "三相电路",
        "guide": "对称三相电源幅值相等，相位依次相差三分之一周期。先标明正序或逆序。",
        "formula": "\\dot U_A+\\dot U_B+\\dot U_C=0",
        "ref5": "第五版 §12.1（PDF p.320）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC12%E7%AB%A0-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E8%8A%82-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF.html"
      },
      {
        "code": "12.2",
        "title": "线电压（电流）与相电压（电流）的关系",
        "guide": "对称星形用相电压相减求线电压，三角形用相电流相减求线电流。相位还需按相序确定。",
        "formula": "U_{L,Y}=\\sqrt3 U_P,\\quad I_{L,\\Delta}=\\sqrt3 I_P",
        "ref5": "第五版 §12.2（PDF p.322）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC12%E7%AB%A0-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E8%8A%82-%E7%BA%BF%E7%94%B5%E5%8E%8B%EF%BC%88%E7%94%B5%E6%B5%81%EF%BC%89%E4%B8%8E%E7%9B%B8%E7%94%B5%E5%8E%8B%EF%BC%88%E7%94%B5%E6%B5%81%EF%BC%89%E7%9A%84%E5%85%B3%E7%B3%BB.html"
      },
      {
        "code": "12.3",
        "title": "对称三相电路的计算",
        "guide": "先把对称三角形化成星形，中点可引入等电位中性线，取一相计算，再旋转恢复其余两相。",
        "formula": "Z_Y=Z_\\Delta/3",
        "ref5": "第五版 §12.3（PDF p.325）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC12%E7%AB%A0-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E8%8A%82-%E5%AF%B9%E7%A7%B0%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF%E7%9A%84%E8%AE%A1%E7%AE%97.html"
      },
      {
        "code": "12.4",
        "title": "不对称三相电路的概念",
        "guide": "中性点悬浮时不能假设中性点电位为零。对负载中性点列节点方程求位移电压。",
        "formula": "\\dot U_N=\\frac{\\sum_kY_k\\dot U_k}{\\sum_kY_k}",
        "ref5": "第五版 §12.4（PDF p.327）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC12%E7%AB%A0-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E8%8A%82-%E4%B8%8D%E5%AF%B9%E7%A7%B0%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF%E7%9A%84%E6%A6%82%E5%BF%B5.html"
      },
      {
        "code": "12.5",
        "title": "三相电路的功率",
        "guide": "对称负载取线电压、线电流有效值和每相功率因数。三线电路用两表法时保留读数正负号。",
        "formula": "P=\\sqrt3 U_L I_L\\cos\\varphi,\\quad P=W_1+W_2",
        "ref5": "第五版 §12.5（PDF p.329）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC12%E7%AB%A0-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E8%8A%82-%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF%E7%9A%84%E5%8A%9F%E7%8E%87.html"
      }
    ]
  },
  {
    "num": "第13章",
    "title": "非正弦周期电流电路和信号的频谱",
    "summary": "维度内容从哪来第8–11章处理正弦稳态，第12章处理对称三相。但实际电源与信号大量是非正弦的（整流、变频、脉冲、发电机磁场畸变）解决什么非正弦周期激励下线性电路稳态响应的计算；非正弦量的有效值、平均值、功率；信号的频谱表示到哪去第14章拉普拉斯变换（非周期信号的复频域分析）、第16章二端口网络（网络函数描述滤波）方法论贡献① 分解—分别计算—时域叠加的一般范式；② 频谱这一\"看信号\"的新视角；③ 从傅里叶级数到傅里叶变换的极限过渡 本章",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.336 · 6版辅导书笔记 p.569 / 习题详解 p.573",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1.html",
    "book5Page": 336,
    "book6Guide": {
      "notePage": 569,
      "hwPage": 573,
      "kaoyanPage": 590
    },
    "hwList": [
      "13-1 (辅导书 p.573)",
      "13-2 (辅导书 p.576)",
      "13-3 (辅导书 p.577)",
      "13-4 (辅导书 p.579)",
      "13-5 (辅导书 p.580)",
      "13-6 (辅导书 p.580)",
      "13-7 (辅导书 p.580)",
      "13-8 (辅导书 p.581)",
      "13-9 (辅导书 p.581)",
      "13-10 (辅导书 p.582)",
      "13-11 (辅导书 p.584)",
      "13-12 (辅导书 p.586)",
      "13-13 (辅导书 p.588)"
    ],
    "sections": [
      {
        "code": "13.1",
        "title": "非正弦周期信号",
        "guide": "先找最小正周期。多个正弦叠加时，周期必须同时适用于所有非零分量。",
        "formula": "x(t+T)=x(t),\\quad f_1=1/T",
        "ref5": "第五版 §13.1（PDF p.336）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC1%E8%8A%82-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E4%BF%A1%E5%8F%B7.html"
      },
      {
        "code": "13.2",
        "title": "非正弦周期函数分解为傅里叶级数",
        "guide": "利用一个周期内的正交性，把波形投影到直流、正弦和余弦基上。奇偶对称可以直接消去一组系数。",
        "formula": "a_k=\\frac2T\\int_0^T x(t)\\cos(k\\omega_1t)\\,\\mathrm dt",
        "ref5": "第五版 §13.2（PDF p.337）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC2%E8%8A%82-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E5%87%BD%E6%95%B0%E5%88%86%E8%A7%A3%E4%B8%BA%E5%82%85%E9%87%8C%E5%8F%B6%E7%BA%A7%E6%95%B0.html"
      },
      {
        "code": "13.3",
        "title": "有效值、平均值和平均功率",
        "guide": "不同频率分量的交叉项在整周期平均后消失。保留直流项和每个同频电压电流对。",
        "formula": "P=U_0I_0+\\sum_{k\\ge1}U_k I_k\\cos\\varphi_k",
        "ref5": "第五版 §13.3（PDF p.344）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC3%E8%8A%82-%E6%9C%89%E6%95%88%E5%80%BC%E3%80%81%E5%B9%B3%E5%9D%87%E5%80%BC%E5%92%8C%E5%B9%B3%E5%9D%87%E5%8A%9F%E7%8E%87.html"
      },
      {
        "code": "13.4",
        "title": "非正弦周期电流电路的计算",
        "guide": "直流、基波、各次谐波分别画等效图。每次按实际频率计算阻抗，再在时域合成。",
        "formula": "Z_{L,k}=\\mathrm jk\\omega_1L",
        "ref5": "第五版 §13.4（PDF p.347）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC4%E8%8A%82-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E7%9A%84%E8%AE%A1%E7%AE%97.html"
      },
      {
        "code": "13.5",
        "title": "对称三相电路中的高次谐波",
        "guide": "对称三相波形按时间平移三分之一周期，三的整数倍次谐波在相线上同相，线电压里相消。",
        "formula": "\\Delta\\varphi_k=k\\cdot120^\\circ",
        "ref5": "第五版 §13.5（PDF p.349）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC5%E8%8A%82-%E5%AF%B9%E7%A7%B0%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF%E4%B8%AD%E7%9A%84%E9%AB%98%E6%AC%A1%E8%B0%90%E6%B3%A2.html"
      },
      {
        "code": "13.6",
        "title": "傅里叶级数的指数形式",
        "guide": "复指数把幅值与相位统一到复系数。实信号的负频率系数等于正频率系数的共轭。",
        "formula": "c_k=\\frac1T\\int_0^T x(t)e^{-\\mathrm jk\\omega_1t}\\,\\mathrm dt",
        "ref5": "第五版 §13.6（PDF p.352）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC6%E8%8A%82-%E5%82%85%E9%87%8C%E5%8F%B6%E7%BA%A7%E6%95%B0%E7%9A%84%E6%8C%87%E6%95%B0%E5%BD%A2%E5%BC%8F.html"
      },
      {
        "code": "13.7",
        "title": "傅里叶积分简介",
        "guide": "把非周期信号看作周期延长的极限，离散谱线变为连续谱。注意正反变换的常数约定。",
        "formula": "X(\\omega)=\\int_{-\\infty}^{\\infty}x(t)e^{-\\mathrm j\\omega t}\\,\\mathrm dt",
        "ref5": "第五版 §13.7（PDF p.355）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC13%E7%AB%A0-%E9%9D%9E%E6%AD%A3%E5%BC%A6%E5%91%A8%E6%9C%9F%E7%94%B5%E6%B5%81%E7%94%B5%E8%B7%AF%E5%92%8C%E4%BF%A1%E5%8F%B7%E7%9A%84%E9%A2%91%E8%B0%B1/%E7%AC%AC7%E8%8A%82-%E5%82%85%E9%87%8C%E5%8F%B6%E7%A7%AF%E5%88%86%E7%AE%80%E4%BB%8B.html"
      }
    ]
  },
  {
    "num": "第14章",
    "title": "线性动态电路的复频域分析",
    "summary": "本章是全书方法论的第二次跃升。 阶段分析域激励数学工具对应章节第一阶段实数域（时域）直流代数方程第1–4章第二阶段复数域（相量）正弦稳态复数代数第8–13章第三阶段复频域（ss 域）任意激励拉氏变换第14章第四阶段矩阵域任意状态方程第15章",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.363 · 6版辅导书笔记 p.605 / 习题详解 p.611",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90.html",
    "book5Page": 363,
    "book6Guide": {
      "notePage": 605,
      "hwPage": 611,
      "kaoyanPage": 656
    },
    "hwList": [
      "14-1 (辅导书 p.611)",
      "14-2 (辅导书 p.611)",
      "14-3 (辅导书 p.612)",
      "14-4 (辅导书 p.614)",
      "14-5 (辅导书 p.617)",
      "14-6 (辅导书 p.618)",
      "14-7 (辅导书 p.619)",
      "14-8 (辅导书 p.620)",
      "14-9 (辅导书 p.621)",
      "14-10 (辅导书 p.622)",
      "14-11 (辅导书 p.623)",
      "14-12 (辅导书 p.624)",
      "14-13 (辅导书 p.625)",
      "14-14 (辅导书 p.626)",
      "14-15 (辅导书 p.627)",
      "14-16 (辅导书 p.629)",
      "14-17 (辅导书 p.629)",
      "14-18 (辅导书 p.630)",
      "14-19 (辅导书 p.631)",
      "14-20 (辅导书 p.633)",
      "14-21 (辅导书 p.634)",
      "14-22 (辅导书 p.635)",
      "14-23 (辅导书 p.636)",
      "14-24 (辅导书 p.637)",
      "14-25 (辅导书 p.639)",
      "14-26 (辅导书 p.640)",
      "14-27 (辅导书 p.640)",
      "14-28 (辅导书 p.641)",
      "14-29 (辅导书 p.642)",
      "14-30 (辅导书 p.643)",
      "14-31 (辅导书 p.643)",
      "14-32 (辅导书 p.643)",
      "14-33 (辅导书 p.645)",
      "14-34 (辅导书 p.646)",
      "14-35 (辅导书 p.647)",
      "14-36 (辅导书 p.648)",
      "14-37 (辅导书 p.650)",
      "14-38 (辅导书 p.651)",
      "14-39 (辅导书 p.652)",
      "14-40 (辅导书 p.652)",
      "14-41 (辅导书 p.653)"
    ],
    "sections": [
      {
        "code": "14.1",
        "title": "拉普拉斯变换的定义",
        "guide": "把因果时域量乘衰减核再积分。先确认收敛范围，电路中常取单边形式处理换路。",
        "formula": "F(s)=\\int_{0^-}^\\infty f(t)e^{-st}\\,\\mathrm dt",
        "ref5": "第五版 §14.1（PDF p.363）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC1%E8%8A%82-%E6%8B%89%E6%99%AE%E6%8B%89%E6%96%AF%E5%8F%98%E6%8D%A2%E7%9A%84%E5%AE%9A%E4%B9%89.html"
      },
      {
        "code": "14.2",
        "title": "拉普拉斯变换的基本性质",
        "guide": "分部积分后，导数变为乘复频率，同时产生初值项。非零储能问题最容易在此漏项。",
        "formula": "\\mathcal L\\{f'\\}=sF(s)-f(0^-)",
        "ref5": "第五版 §14.2（PDF p.365）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC2%E8%8A%82-%E6%8B%89%E6%99%AE%E6%8B%89%E6%96%AF%E5%8F%98%E6%8D%A2%E7%9A%84%E5%9F%BA%E6%9C%AC%E6%80%A7%E8%B4%A8.html"
      },
      {
        "code": "14.3",
        "title": "拉普拉斯反变换的部分分式展开",
        "guide": "先做多项式除法，再按极点分解。单极点对应指数项，重复极点需要高次分母。",
        "formula": "A_k=\\lim_{s\\to p_k}(s-p_k)F(s)",
        "ref5": "第五版 §14.3（PDF p.370）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC3%E8%8A%82-%E6%8B%89%E6%99%AE%E6%8B%89%E6%96%AF%E5%8F%8D%E5%8F%98%E6%8D%A2%E7%9A%84%E9%83%A8%E5%88%86%E5%88%86%E5%BC%8F%E5%B1%95%E5%BC%80.html"
      },
      {
        "code": "14.4",
        "title": "运算电路",
        "guide": "用变换后的元件关系替换时域关系。电容的初始电压可等效成串联源。",
        "formula": "U_C(s)=\\frac{I_C(s)}{sC}+\\frac{u_C(0^-)}s",
        "ref5": "第五版 §14.4（PDF p.374）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC4%E8%8A%82-%E8%BF%90%E7%AE%97%E7%94%B5%E8%B7%AF.html"
      },
      {
        "code": "14.5",
        "title": "应用拉普拉斯变换法分析线性电路",
        "guide": "列代数方程，求解目标变量后反变换。初值定理可检查无冲激、具有有限右极限的响应。",
        "formula": "f(0^+)=\\lim_{s\\to\\infty}sF(s)",
        "ref5": "第五版 §14.5（PDF p.378）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC5%E8%8A%82-%E5%BA%94%E7%94%A8%E6%8B%89%E6%99%AE%E6%8B%89%E6%96%AF%E5%8F%98%E6%8D%A2%E6%B3%95%E5%88%86%E6%9E%90%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF.html"
      },
      {
        "code": "14.6",
        "title": "网络函数的定义",
        "guide": "固定端口和输入输出，在零初始条件下取比值。非零初始储能引起的响应要单独叠加。",
        "formula": "H(s)=Y_{\\rm zs}(s)/X(s)",
        "ref5": "第五版 §14.6（PDF p.384）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC6%E8%8A%82-%E7%BD%91%E7%BB%9C%E5%87%BD%E6%95%B0%E7%9A%84%E5%AE%9A%E4%B9%89.html"
      },
      {
        "code": "14.7",
        "title": "网络函数的极点和零点",
        "guide": "先约去公因子，分子根是有限零点、分母根是有限极点。不要把被抵消的内部模态算成传递函数极点。",
        "formula": "H(s)=K\\frac{\\prod(s-z_i)}{\\prod(s-p_i)}",
        "ref5": "第五版 §14.7（PDF p.387）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC7%E8%8A%82-%E7%BD%91%E7%BB%9C%E5%87%BD%E6%95%B0%E7%9A%84%E6%9E%81%E7%82%B9%E5%92%8C%E9%9B%B6%E7%82%B9.html"
      },
      {
        "code": "14.8",
        "title": "极点、零点与冲激响应",
        "guide": "单位冲激的变换为一，因此网络函数反变换就是冲激响应。每个单极点贡献一支指数。",
        "formula": "h(t)=\\mathcal L^{-1}\\{H(s)\\}",
        "ref5": "第五版 §14.8（PDF p.389）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC8%E8%8A%82-%E6%9E%81%E7%82%B9%E3%80%81%E9%9B%B6%E7%82%B9%E4%B8%8E%E5%86%B2%E6%BF%80%E5%93%8D%E5%BA%94.html"
      },
      {
        "code": "14.9",
        "title": "极点、零点与频率响应",
        "guide": "稳定系统的虚轴在收敛域内时，沿虚轴计算网络函数。靠近极点通常升高幅值，靠近零点通常降低幅值。",
        "formula": "H(\\mathrm j\\omega)=H(s)\\big\\vert_{s=\\mathrm j\\omega}",
        "ref5": "第五版 §14.9（PDF p.391）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC14%E7%AB%A0-%E7%BA%BF%E6%80%A7%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E7%9A%84%E5%A4%8D%E9%A2%91%E5%9F%9F%E5%88%86%E6%9E%90/%E7%AC%AC9%E8%8A%82-%E6%9E%81%E7%82%B9%E3%80%81%E9%9B%B6%E7%82%B9%E4%B8%8E%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94.html"
      }
    ]
  },
  {
    "num": "第15章",
    "title": "电路方程的矩阵形式",
    "summary": "前14章的所有分析方法（支路法、节点法、回路法、割集法、戴维南、相量法、复频域法）都是人看着电路写方程。本章换成计算机看着矩阵写方程。 维度回答从哪来第3章的\"独立方程数 n−1n-1、b−n+1b-n+1\"只是计数；第15章给出这些数目的代数来源（矩阵的秩）；第2章的图与树在此升级为割集；第10–14章各类元件在此统一进 Z\\boldsymbol Z 或 Y\\boldsymbol Y解决什么① 大规模电路（超大规模集成电路，成千上万个",
    "sourceNote": "版本对照：6版新增§15.8状态方程（原在5版§7.10） · 5版主教材 p.407 · 6版辅导书笔记 p.671 / 习题详解 p.676",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F.html",
    "book5Page": 407,
    "book6Guide": {
      "notePage": 671,
      "hwPage": 676,
      "kaoyanPage": 703
    },
    "hwList": [
      "15-1 (辅导书 p.676)",
      "15-2 (辅导书 p.676)",
      "15-3 (辅导书 p.677)",
      "15-4 (辅导书 p.679)",
      "15-5 (辅导书 p.680)",
      "15-6 (辅导书 p.682)",
      "15-7 (辅导书 p.684)",
      "15-8 (辅导书 p.686)",
      "15-9 (辅导书 p.687)",
      "15-10 (辅导书 p.689)",
      "15-11 (辅导书 p.691)",
      "15-12 (辅导书 p.693)",
      "15-13 (辅导书 p.694)",
      "15-14 (辅导书 p.696)",
      "15-15 (辅导书 p.697)",
      "15-16 (辅导书 p.700)"
    ],
    "sections": [
      {
        "code": "15.1",
        "title": "割集",
        "guide": "把连通图分成两块，列出跨越边界的支路。按同一个穿越方向，对整个割集列电流守恒。",
        "formula": "Q\\boldsymbol i=\\boldsymbol0",
        "ref5": "第五版 §15.1（PDF p.407）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC1%E8%8A%82-%E5%89%B2%E9%9B%86.html"
      },
      {
        "code": "15.2",
        "title": "关联矩阵、回路矩阵、割集矩阵",
        "guide": "行对应节点、独立回路或割集，列始终按同一支路次序。符号由支路和行参考方向的一致性决定。",
        "formula": "A\\boldsymbol i=0,\\quad B\\boldsymbol u=0",
        "ref5": "第五版 §15.2（PDF p.410）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC2%E8%8A%82-%E5%85%B3%E8%81%94%E7%9F%A9%E9%98%B5%E3%80%81%E5%9B%9E%E8%B7%AF%E7%9F%A9%E9%98%B5%E3%80%81%E5%89%B2%E9%9B%86%E7%9F%A9%E9%98%B5.html"
      },
      {
        "code": "15.3",
        "title": "矩阵A、Bf、Qf之间的关系",
        "guide": "闭合回路进出一个割集的代数次数为零。正交关系可用来检查矩阵的方向和排序。",
        "formula": "AB^{\\mathsf T}=0,\\quad QB^{\\mathsf T}=0",
        "ref5": "第五版 §15.3（PDF p.416）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC3%E8%8A%82-%E7%9F%A9%E9%98%B5A%E3%80%81Bf%E3%80%81Qf%E4%B9%8B%E9%97%B4%E7%9A%84%E5%85%B3%E7%B3%BB.html"
      },
      {
        "code": "15.4",
        "title": "回路电流方程的矩阵形式",
        "guide": "先从回路电流恢复支路电流，乘支路阻抗矩阵，再沿回路累加电压。",
        "formula": "Z_\\ell=BZ_bB^{\\mathsf T}",
        "ref5": "第五版 §15.4（PDF p.417）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC4%E8%8A%82-%E5%9B%9E%E8%B7%AF%E7%94%B5%E6%B5%81%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F.html"
      },
      {
        "code": "15.5",
        "title": "节点电压方程的矩阵形式",
        "guide": "从节点电位得到各支路电压，通过导纳求电流，再按节点汇总。",
        "formula": "Y_n=AY_bA^{\\mathsf T}",
        "ref5": "第五版 §15.5（PDF p.421）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC5%E8%8A%82-%E8%8A%82%E7%82%B9%E7%94%B5%E5%8E%8B%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F.html"
      },
      {
        "code": "15.6",
        "title": "割集电压方程的矩阵形式",
        "guide": "以树支电压为未知量，用基本割集矩阵把树支量变为全支路量，再代入电流约束。",
        "formula": "Y_t=QY_bQ^{\\mathsf T}",
        "ref5": "第五版 §15.6（PDF p.426）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC6%E8%8A%82-%E5%89%B2%E9%9B%86%E7%94%B5%E5%8E%8B%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F.html"
      },
      {
        "code": "15.7",
        "title": "列表法",
        "guide": "把节点电位、支路电压和电流一起保留，分别列连接约束和元件约束。未知量较多，但可统一处理各种元件。",
        "formula": "\\boldsymbol u=A^{\\mathsf T}\\boldsymbol e,\\quad A\\boldsymbol i=0",
        "ref5": "第五版 §15.7（PDF p.428）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC7%E8%8A%82-%E5%88%97%E8%A1%A8%E6%B3%95.html"
      },
      {
        "code": "15.8",
        "title": "状态方程",
        "guide": "选独立电容电压和电感电流作状态变量，用节点与回路定律消去其余变量。",
        "formula": "\\dot{\\boldsymbol x}=A\\boldsymbol x+B\\boldsymbol u",
        "ref5": "第五版位于第7章 §7.10（PDF p.203；第六版调整至本章第8节）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC15%E7%AB%A0-%E7%94%B5%E8%B7%AF%E6%96%B9%E7%A8%8B%E7%9A%84%E7%9F%A9%E9%98%B5%E5%BD%A2%E5%BC%8F/%E7%AC%AC8%E8%8A%82-%E7%8A%B6%E6%80%81%E6%96%B9%E7%A8%8B.html"
      }
    ]
  },
  {
    "num": "第16章",
    "title": "二端口网络",
    "summary": "第1–15 章处理的是\"给定电路，求响应\"：支路法、节点法、回路法、矩阵形式、状态方程——方法越来越系统，但对象越来越具体。本章转向一个完全不同的问题：当电路内部不需要知道时，如何只用端口上的量描述它？ 阶段问题工具第2–13章给定结构求响应等效变换、方程法、定理第14–15章动态电路与系统化列方程拉氏变换、矩阵、状态方程第16章只知端口、不知内部二端口参数第17–18章非线性、分布参数图解法、偏微分方程",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.437 · 6版辅导书笔记 p.710 / 习题详解 p.717",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C.html",
    "book5Page": 437,
    "book6Guide": {
      "notePage": 710,
      "hwPage": 717,
      "kaoyanPage": 737
    },
    "hwList": [
      "16-1 (辅导书 p.717)",
      "16-2 (辅导书 p.720)",
      "16-3 (辅导书 p.721)",
      "16-4 (辅导书 p.723)",
      "16-5 (辅导书 p.725)",
      "16-6 (辅导书 p.726)",
      "16-7 (辅导书 p.727)",
      "16-8 (辅导书 p.728)",
      "16-9 (辅导书 p.730)",
      "16-10 (辅导书 p.731)",
      "16-11 (辅导书 p.732)",
      "16-12 (辅导书 p.732)",
      "16-13 (辅导书 p.734)",
      "16-14 (辅导书 p.734)",
      "16-15 (辅导书 p.735)"
    ],
    "sections": [
      {
        "code": "16.1",
        "title": "二端口网络",
        "guide": "每个端口必须有一进一出的成对电流。检查端口条件后再把四端网络当作二端口网络。",
        "formula": "i_{1+}+i_{1-}=0",
        "ref5": "第五版 §16.1（PDF p.437）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C/%E7%AC%AC1%E8%8A%82-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C.html"
      },
      {
        "code": "16.2",
        "title": "二端口的方程和参数",
        "guide": "测阻抗参数让另一端口开路，测导纳参数令另一端口短路。下标先写响应端口，再写激励端口。",
        "formula": "z_{21}=\\left.\\frac{U_2}{I_1}\\right\\vert_{I_2=0}",
        "ref5": "第五版 §16.2（PDF p.438）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C/%E7%AC%AC2%E8%8A%82-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%9A%84%E6%96%B9%E7%A8%8B%E5%92%8C%E5%8F%82%E6%95%B0.html"
      },
      {
        "code": "16.3",
        "title": "二端口的等效电路",
        "guide": "互易网络可按阻抗参数构造 T 形网络。中间公共支路取转移阻抗，两侧扣除公共部分。",
        "formula": "Z_a=z_{11}-z_{12},\\quad Z_b=z_{12},\\quad Z_c=z_{22}-z_{12}",
        "ref5": "第五版 §16.3（PDF p.446）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C/%E7%AC%AC3%E8%8A%82-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%9A%84%E7%AD%89%E6%95%88%E7%94%B5%E8%B7%AF.html"
      },
      {
        "code": "16.4",
        "title": "二端口的转移函数",
        "guide": "两端电流都指向端口内部时，负载电压与第二端口电流反号。把负载关系代入端口方程。",
        "formula": "Z_{\\rm in}=z_{11}-\\frac{z_{12}z_{21}}{z_{22}+Z_L}",
        "ref5": "第五版 §16.4（PDF p.448）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C/%E7%AC%AC4%E8%8A%82-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%9A%84%E8%BD%AC%E7%A7%BB%E5%87%BD%E6%95%B0.html"
      },
      {
        "code": "16.5",
        "title": "二端口的连接",
        "guide": "端口条件保持时，串联用阻抗矩阵、并联用导纳矩阵、级联用传输矩阵。",
        "formula": "Z_s=Z_1+Z_2,\\quad Y_p=Y_1+Y_2",
        "ref5": "第五版 §16.5（PDF p.451）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C/%E7%AC%AC5%E8%8A%82-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%9A%84%E8%BF%9E%E6%8E%A5.html"
      },
      {
        "code": "16.6",
        "title": "回转器和负阻抗变换器",
        "guide": "理想回转器将负载阻抗变换为与之成反比的输入阻抗。负载接电容可在输入端模拟电感。",
        "formula": "Z_{\\rm in}=R_g^2/Z_L",
        "ref5": "第五版 §16.6（PDF p.454）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC16%E7%AB%A0-%E4%BA%8C%E7%AB%AF%E5%8F%A3%E7%BD%91%E7%BB%9C/%E7%AC%AC6%E8%8A%82-%E5%9B%9E%E8%BD%AC%E5%99%A8%E5%92%8C%E8%B4%9F%E9%98%BB%E6%8A%97%E5%8F%98%E6%8D%A2%E5%99%A8.html"
      }
    ]
  },
  {
    "num": "第17章",
    "title": "非线性电路",
    "summary": "前十六章有一条共同的前提：所有元件都是线性的。RR、LL、CC 是常数，所以电路方程是线性代数方程或线性微分方程，于是叠加、等效、相量、拉普拉斯变换这一整套工具才有用武之地。本章把这个前提撤掉。 撤掉之后发生了什么：",
    "sourceNote": "版本对照：6版新增§17.7小扰动下的动态电路分析，后续节号顺延1位 · 5版主教材 p.461 · 6版辅导书笔记 p.755 / 习题详解 p.759",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF.html",
    "book5Page": 461,
    "book6Guide": {
      "notePage": 755,
      "hwPage": 759,
      "kaoyanPage": 774
    },
    "hwList": [
      "17-1 (辅导书 p.759)",
      "17-2 (辅导书 p.759)",
      "17-3 (辅导书 p.759)",
      "17-4 (辅导书 p.760)",
      "17-5 (辅导书 p.760)",
      "17-6 (辅导书 p.761)",
      "17-7 (辅导书 p.761)",
      "17-8 (辅导书 p.762)",
      "17-9 (辅导书 p.763)",
      "17-10 (辅导书 p.764)",
      "17-11 (辅导书 p.765)",
      "17-12 (辅导书 p.766)",
      "17-13 (辅导书 p.767)",
      "17-14 (辅导书 p.768)",
      "17-15 (辅导书 p.768)",
      "17-16 (辅导书 p.771)",
      "17-17 (辅导书 p.773)"
    ],
    "sections": [
      {
        "code": "17.1",
        "title": "非线性电阻",
        "guide": "在伏安图上画外电路负载线，交点才是实际工作点。曲线斜率一般随工作点而变。",
        "formula": "u=f(i)",
        "ref5": "第五版 §17.1（PDF p.461）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC1%E8%8A%82-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E9%98%BB.html"
      },
      {
        "code": "17.2",
        "title": "非线性电容和非线性电感",
        "guide": "区分总量之比与局部斜率。小扰动下用工作点处电荷或磁链曲线的导数。",
        "formula": "C_d=\\mathrm dq/\\mathrm du,\\quad L_d=\\mathrm d\\psi/\\mathrm di",
        "ref5": "第五版 §17.2（PDF p.466）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC2%E8%8A%82-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E5%AE%B9%E5%92%8C%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E6%84%9F.html"
      },
      {
        "code": "17.3",
        "title": "非线性电路的方程",
        "guide": "先写拓扑约束，再代入非线性元件关系。求到候选值后检查工作区和原方程残差。",
        "formula": "F(\\boldsymbol x)=\\boldsymbol0",
        "ref5": "第五版 §17.3（PDF p.468）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC3%E8%8A%82-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF%E7%9A%84%E6%96%B9%E7%A8%8B.html"
      },
      {
        "code": "17.4",
        "title": "小信号分析法",
        "guide": "先算直流偏置，再在偏置附近作切线。小信号模型只描述增量，不直接给总电压。",
        "formula": "\\Delta u\\approx r_d\\Delta i",
        "ref5": "第五版 §17.4（PDF p.470）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC4%E8%8A%82-%E5%B0%8F%E4%BF%A1%E5%8F%B7%E5%88%86%E6%9E%90%E6%B3%95.html"
      },
      {
        "code": "17.5",
        "title": "分段线性化方法",
        "guide": "按每段斜率和截距建立线性方程。每段算完必须回代，确认结果落在假定区间。",
        "formula": "i=a_k u+b_k,\\quad u_k\\le u<u_{k+1}",
        "ref5": "第五版 §17.5（PDF p.473）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC5%E8%8A%82-%E5%88%86%E6%AE%B5%E7%BA%BF%E6%80%A7%E5%8C%96%E6%96%B9%E6%B3%95.html"
      },
      {
        "code": "17.6",
        "title": "工作在非线性范围的运算放大器",
        "guide": "失去线性负反馈或达到供电限制后不能再令输入电压相等，分区判断输出是否饱和。",
        "formula": "u_o=\\min(U_H,\\max(U_L,A u_d))",
        "ref5": "第五版 §17.6（PDF p.477）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC6%E8%8A%82-%E5%B7%A5%E4%BD%9C%E5%9C%A8%E9%9D%9E%E7%BA%BF%E6%80%A7%E8%8C%83%E5%9B%B4%E7%9A%84%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8.html"
      },
      {
        "code": "17.7",
        "title": "小扰动下的动态电路分析",
        "guide": "先求非线性动态电路直流平衡点，再对非线性元件作小信号线性化，建立增量动态方程判断局部稳定性。",
        "formula": "\\Delta\\dot{\\boldsymbol x}=J(Q)\\Delta\\boldsymbol x",
        "ref5": "第六版新增小节（第五版无独立对应节）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC7%E8%8A%82-%E5%B0%8F%E6%89%B0%E5%8A%A8%E4%B8%8B%E7%9A%84%E5%8A%A8%E6%80%81%E7%94%B5%E8%B7%AF%E5%88%86%E6%9E%90.html"
      },
      {
        "code": "17.8",
        "title": "二阶非线性电路的状态平面",
        "guide": "用两个独立状态作坐标，把微分方程理解为平面每个点上的运动方向。平衡点的两个导数都为零。",
        "formula": "\\dot x=f(x,y),\\quad\\dot y=g(x,y)",
        "ref5": "第五版 §17.7（PDF p.480；因6版新增§17.7，节号顺延1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC8%E8%8A%82-%E4%BA%8C%E9%98%B6%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF%E7%9A%84%E7%8A%B6%E6%80%81%E5%B9%B3%E9%9D%A2.html"
      },
      {
        "code": "17.9",
        "title": "非线性振荡电路",
        "guide": "自激振荡的稳态可对应孤立闭轨。沿闭轨一个周期后，储能回到初值，输入能量与损耗相等。",
        "formula": "\\boldsymbol x(t+T)=\\boldsymbol x(t)",
        "ref5": "第五版 §17.8（PDF p.482；因6版新增§17.7，节号顺延1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC9%E8%8A%82-%E9%9D%9E%E7%BA%BF%E6%80%A7%E6%8C%AF%E8%8D%A1%E7%94%B5%E8%B7%AF.html"
      },
      {
        "code": "17.10",
        "title": "混沌电路简介",
        "guide": "对初始条件的敏感性可用两条邻近轨迹的早期分离速度描述。仅观察一段不规则波形不足以判断混沌。",
        "formula": "\\delta(t)\\approx\\delta(0)e^{\\lambda t}",
        "ref5": "第五版 §17.9（PDF p.485；因6版新增§17.7，节号顺延1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC10%E8%8A%82-%E6%B7%B7%E6%B2%8C%E7%94%B5%E8%B7%AF%E7%AE%80%E4%BB%8B.html"
      },
      {
        "code": "17.11",
        "title": "人工神经元电路",
        "guide": "用加权求和电路合成输入，再通过非线性传输特性实现激活。先由电阻比判断每项权重。",
        "formula": "y=f\\left(\\sum_k w_k x_k+b\\right)",
        "ref5": "第五版 §17.10（PDF p.488；因6版新增§17.7，节号顺延1位）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC17%E7%AB%A0-%E9%9D%9E%E7%BA%BF%E6%80%A7%E7%94%B5%E8%B7%AF/%E7%AC%AC11%E8%8A%82-%E4%BA%BA%E5%B7%A5%E7%A5%9E%E7%BB%8F%E5%85%83%E7%94%B5%E8%B7%AF.html"
      }
    ]
  },
  {
    "num": "第18章",
    "title": "均匀传输线",
    "summary": "前 17 章有一个共同的隐含前提：电路是\"集总\"的——电场被关在电容里，磁场被关在电感里，能量损耗被关在电阻里，三者互不干扰，可以用一个节点电压同时描述整块导体。 本章第一次拆掉这个前提。当电磁作用传遍全线需要的时间可与信号周期相比时，同一时刻线上各点的电压电流不再相同，\"节点\"这个概念本身解体，只能用偏微分方程描述。教材的第一句话就点明了这个跃迁：电路参数不再集中，而是沿线分布。",
    "sourceNote": "版本对照：第5版与第6版节序一致 · 5版主教材 p.494 · 6版辅导书笔记 p.779 / 习题详解 p.782",
    "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF.html",
    "book5Page": 494,
    "book6Guide": {
      "notePage": 779,
      "hwPage": 782,
      "kaoyanPage": 789
    },
    "hwList": [
      "18-1 (辅导书 p.782)",
      "18-2 (辅导书 p.783)",
      "18-3 (辅导书 p.783)",
      "18-4 (辅导书 p.784)",
      "18-5 (辅导书 p.785)",
      "18-6 (辅导书 p.786)",
      "18-7 (辅导书 p.787)"
    ],
    "sections": [
      {
        "code": "18.1",
        "title": "分布参数电路",
        "guide": "当导线传播时延不可忽略时，电压和电流随位置变化。把线路切成短段，每段保留串联阻抗和并联导纳。",
        "formula": "u=u(x,t),\\quad i=i(x,t)",
        "ref5": "第五版 §18.1（PDF p.494）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC1%E8%8A%82-%E5%88%86%E5%B8%83%E5%8F%82%E6%95%B0%E7%94%B5%E8%B7%AF.html"
      },
      {
        "code": "18.2",
        "title": "均匀传输线及其方程",
        "guide": "对微段写回路电压定律，再除以段长取极限。电压沿线的下降来自分布电阻与电感。",
        "formula": "-\\partial_x u=R'i+L'\\partial_t i",
        "ref5": "第五版 §18.2（PDF p.497）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC2%E8%8A%82-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF%E5%8F%8A%E5%85%B6%E6%96%B9%E7%A8%8B.html"
      },
      {
        "code": "18.3",
        "title": "均匀传输线方程的正弦稳态解",
        "guide": "频域电压由前行波和反行波组成。先统一坐标原点和电流方向，再代边界条件。",
        "formula": "\\dot U(x)=U^+e^{-\\gamma x}+U^-e^{\\gamma x}",
        "ref5": "第五版 §18.3（PDF p.499）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC3%E8%8A%82-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF%E6%96%B9%E7%A8%8B%E7%9A%84%E6%AD%A3%E5%BC%A6%E7%A8%B3%E6%80%81%E8%A7%A3.html"
      },
      {
        "code": "18.4",
        "title": "均匀传输线的原参数和副参数",
        "guide": "单位长度的串联阻抗和并联导纳决定传播常数与波阻抗，二者分别取乘积和比值的平方根。",
        "formula": "\\gamma=\\sqrt{Z'Y'},\\quad Z_0=\\sqrt{Z'/Y'}",
        "ref5": "第五版 §18.4（PDF p.506）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC4%E8%8A%82-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF%E7%9A%84%E5%8E%9F%E5%8F%82%E6%95%B0%E5%92%8C%E5%89%AF%E5%8F%82%E6%95%B0.html"
      },
      {
        "code": "18.5",
        "title": "无损耗传输线",
        "guide": "忽略导体电阻与介质漏电时，前行波幅度不随距离衰减，速度由单位长度电感和电容决定。",
        "formula": "v=1/\\sqrt{L'C'},\\quad\\beta=\\omega/v",
        "ref5": "第五版 §18.5（PDF p.510）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC5%E8%8A%82-%E6%97%A0%E6%8D%9F%E8%80%97%E4%BC%A0%E8%BE%93%E7%BA%BF.html"
      },
      {
        "code": "18.6",
        "title": "无损耗线方程的通解",
        "guide": "前行波向正方向移动，固定波形上的同一点时，时间与位置之差保持不变。",
        "formula": "u(x,t)=f(t-x/v)+g(t+x/v)",
        "ref5": "第五版 §18.6（PDF p.517）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC6%E8%8A%82-%E6%97%A0%E6%8D%9F%E8%80%97%E7%BA%BF%E6%96%B9%E7%A8%8B%E7%9A%84%E9%80%9A%E8%A7%A3.html"
      },
      {
        "code": "18.7",
        "title": "无损耗线的波过程",
        "guide": "先算单程延时，再按负载反射系数画反射路径。短路使电压反号，开路保持同号。",
        "formula": "t_d=\\ell/v,\\quad \\Gamma_L=(Z_L-Z_0)/(Z_L+Z_0)",
        "ref5": "第五版 §18.7（PDF p.520）",
        "notesUrl": "https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%AC%AC18%E7%AB%A0-%E5%9D%87%E5%8C%80%E4%BC%A0%E8%BE%93%E7%BA%BF/%E7%AC%AC7%E8%8A%82-%E6%97%A0%E6%8D%9F%E8%80%97%E7%BA%BF%E7%9A%84%E6%B3%A2%E8%BF%87%E7%A8%8B.html"
      }
    ]
  }
]

  const RAW_TOPICS = [
  {
    "ch": 1,
    "name": "电流与电荷",
    "formula": "i=\\frac{\\mathrm dq}{\\mathrm dt}",
    "explain": "在导线上选一个截面并规定正向。累计穿过的净电荷除以时间得到平均电流，缩短时间间隔就得到瞬时电流。",
    "pitfall": "负号只说明实际方向相反。",
    "question": "# C 电荷在 2 s 内匀速通过截面，求电流。",
    "unit": "A",
    "fnExpr": "x/2",
    "hint": "电荷除以时间"
  },
  {
    "ch": 1,
    "name": "电压与功率",
    "formula": "p=ui",
    "explain": "电压是单位正电荷从正端到负端减少的电势能。电流流入正端时，每秒传入的能量等于电压乘电流。",
    "pitfall": "非关联参考方向求吸收功率要变号。",
    "question": "电压 # V，2 A 电流从正端流入，求吸收功率。",
    "unit": "W",
    "fnExpr": "2*x",
    "hint": "采用关联方向，相乘"
  },
  {
    "ch": 1,
    "name": "欧姆定律",
    "formula": "u=Ri",
    "explain": "线性电阻的电压与电流成正比。把电压画在纵轴，电流画在横轴，直线斜率就是电阻。",
    "pitfall": "理想电源不能当作电阻。",
    "question": "# Ω 电阻两端加 12 V，求电流大小。",
    "unit": "A",
    "fnExpr": "12/x",
    "hint": "电压除以电阻"
  },
  {
    "ch": 1,
    "name": "基尔霍夫电流定律 KCL",
    "formula": "\\sum i_{\\rm in}=\\sum i_{\\rm out}",
    "explain": "把节点圈起来，理想节点不积累净电荷。把各支路在同一段时间内输送的电荷相加，再除以时间，就得到电流守恒。",
    "pitfall": "流入与流出各选一个符号，负值不要再变号。",
    "question": "节点流入 # A 和 3 A，只有一条流出支路，求流出电流。",
    "unit": "A",
    "fnExpr": "x+3",
    "hint": "相加两条流入电流"
  },
  {
    "ch": 1,
    "name": "基尔霍夫电压定律 KVL",
    "formula": "\\sum_{k=1}^n u_k=0",
    "explain": "沿闭合回路走一圈，每段电位差首尾相消。先固定绕向，从正到负记为压降，从负到正记为负压降。",
    "pitfall": "绕向和电流方向可以不同。",
    "question": "串联回路升压 48 V，两段压降分别为 # V 和未知量，求后者。",
    "unit": "V",
    "fnExpr": "48-x",
    "hint": "总升压扣除已知压降"
  },
  {
    "ch": 1,
    "name": "独立源与受控源",
    "formula": "i_o=g u_c",
    "explain": "独立源按给定规律输出，受控源还要读取另一处变量。压控电流源的比例系数是跨导，单位为西门子。",
    "pitfall": "独立源置零时保留受控源和控制方程。",
    "question": "跨导 2 S，控制电压 # V，求输出电流。",
    "unit": "A",
    "fnExpr": "2*x",
    "hint": "跨导乘控制电压"
  },
  {
    "ch": 2,
    "name": "串联与分压",
    "formula": "U_2=U\\frac{R_2}{R_1+R_2}",
    "explain": "中间节点没有分支，两电阻电流一致。先用总电压除以总电阻，再乘第二个电阻。",
    "pitfall": "接入负载后要重新合并并联部分。",
    "question": "# Ω 与 4 Ω 串联接 12 V，求 4 Ω 上的压降。",
    "unit": "V",
    "fnExpr": "48/(x+4)",
    "hint": "总电流乘 4"
  },
  {
    "ch": 2,
    "name": "并联与分流",
    "formula": "I_1=I\\frac{R_2}{R_1+R_2}",
    "explain": "两端接同一对节点时电压相等。用总电流除以总电导得到端电压，再乘第一支路电导。",
    "pitfall": "分子是另一支路的电阻。",
    "question": "# Ω 与 6 Ω 并联，总电流 4 A，求前者电流。",
    "unit": "A",
    "fnExpr": "24/(x+6)",
    "hint": "总电流乘另一电阻再除以电阻之和"
  },
  {
    "ch": 2,
    "name": "电源等效变换",
    "formula": "I_s=U_s/R",
    "explain": "写出串联电源端电压随输出电流下降的直线。并联电源有同一开路电压和短路电流时，外部负载看不出差别。",
    "pitfall": "内部功率未必相同。",
    "question": "# V 电源串联 2 Ω，求诺顿电流大小。",
    "unit": "A",
    "fnExpr": "x/2",
    "hint": "短接端口后求电流"
  },
  {
    "ch": 2,
    "name": "星形与三角形",
    "formula": "R_a=\\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}}",
    "explain": "第三端悬空时比较任意两端的等效电阻。列出三组等式，消去另外两个星形臂。",
    "pitfall": "只取与该顶点相邻的两条边相乘。",
    "question": "三角形各边均为 # Ω，求等效星形一臂。",
    "unit": "Ω",
    "fnExpr": "x/3",
    "hint": "两边乘积除以三边和"
  },
  {
    "ch": 3,
    "name": "支路电流法",
    "formula": "n_{\\rm KCL}=n-1",
    "explain": "连通电路中每个支路电流在两个节点方程中一正一负。所有方程相加为零，最后一个可以删去。",
    "pitfall": "支路电流要统一编号。",
    "question": "连通电路有 # 个节点，独立节点方程有几个？",
    "unit": "",
    "fnExpr": "x-1",
    "hint": "节点数减一"
  },
  {
    "ch": 3,
    "name": "网孔与回路",
    "formula": "l=b-n+1",
    "explain": "先选一棵连接全部节点的树，每增加一条非树支路就形成一个独立回路。平面图还可以按网孔列式。",
    "pitfall": "同向绕两个相邻网孔时，共边电流取差。",
    "question": "连通网络有 3 个节点，# 条支路，求独立回路数。",
    "unit": "",
    "fnExpr": "x-2",
    "hint": "支路数减节点数再加一"
  },
  {
    "ch": 3,
    "name": "节点电压法",
    "formula": "G_{aa}u_a-\\sum_{b\\ne a}G_{ab}u_b=I_a",
    "explain": "选参考地。各支路用节点电位差乘电导表示电流，按流出列 KCL，移项合并。未知节点少时优先用此法。",
    "pitfall": "只把注入的电流源算作右端正项。",
    "question": "节点对地并接 2 Ω 和 4 Ω，注入 # A，求电位。",
    "unit": "V",
    "fnExpr": "x/0.75",
    "hint": "注入电流除以总电导 0.75"
  },
  {
    "ch": 3,
    "name": "超节点",
    "formula": "u_a-u_b=U_s",
    "explain": "两个非参考节点间夹有理想电压源，电流未知。把它们圈成整体列 KCL，用源电压补一条约束。",
    "pitfall": "内部电源电流不写进外边界。",
    "question": "电源正端 a、负端 b，源压 # V，b 电位 3 V，求 a 电位。",
    "unit": "V",
    "fnExpr": "x+3",
    "hint": "负端电位加源压"
  },
  {
    "ch": 4,
    "name": "叠加定理",
    "formula": "u=\\sum_k u_k",
    "explain": "线性方程的各激励可以分开求解再相加。独立电压源置零变短路，独立电流源置零变开路。",
    "pitfall": "功率含平方项，不能直接叠加。",
    "question": "两个独立源单独作用时响应为 # V 和 −2 V，求共同响应。",
    "unit": "V",
    "fnExpr": "x-2",
    "hint": "按同一参考方向代数相加"
  },
  {
    "ch": 4,
    "name": "戴维宁与诺顿",
    "formula": "U=U_{\\rm oc}-R_{\\rm th}I",
    "explain": "端口电压是输出电流的一次函数。开路给截距，独立源置零后外加测试源，用电压除以流入电流求等效电阻。",
    "pitfall": "有受控源时尤其要保留控制量。",
    "question": "开路 18 V，内阻 # Ω，接 3 Ω，求负载电流。",
    "unit": "A",
    "fnExpr": "18/(x+3)",
    "hint": "开路电压除以内外电阻之和"
  },
  {
    "ch": 4,
    "name": "最大功率传输",
    "formula": "P_{\\max}=\\frac{U_{\\rm oc}^2}{4R_{\\rm th}}",
    "explain": "正内阻直流源接可变电阻。把负载功率分母展开，用内外电阻差的平方非负，得到两者相等时功率最大。",
    "pitfall": "最大功率点的效率只有一半。",
    "question": "内阻 # Ω，开路电压 12 V，求最大负载功率。",
    "unit": "W",
    "fnExpr": "36/x",
    "hint": "电压平方除以四倍内阻"
  },
  {
    "ch": 4,
    "name": "替代定理",
    "formula": "U_s=U_{\\rm branch}",
    "explain": "已知某支路的端电压，可以用同电压、同极性的理想电压源替换。原解仍满足方程，替换后解唯一时其余变量不变。",
    "pitfall": "替代只保证这个工作点。",
    "question": "# Ω 支路通过 3 A，按关联方向求替代源电压。",
    "unit": "V",
    "fnExpr": "3*x",
    "hint": "先用欧姆定律求原支路电压"
  },
  {
    "ch": 5,
    "name": "反相放大器",
    "formula": "A_v=-R_f/R_i",
    "explain": "理想运放在线性负反馈下两输入端等电位且输入电流为零。同相端接地时，输入电流全部流过反馈电阻。",
    "pitfall": "虚地不能当导线接地。",
    "question": "反馈 # kΩ，输入电阻 2 kΩ，求理想反相电压增益。",
    "unit": "",
    "fnExpr": "-x/2",
    "hint": "反馈阻值除以输入阻值并取负"
  },
  {
    "ch": 5,
    "name": "同相放大器",
    "formula": "A_v=1+R_f/R_g",
    "explain": "输出经分压送到反相端，负反馈令该分压跟随输入。反过来解分压式便得增益。",
    "pitfall": "先确认输出没有饱和。",
    "question": "反馈 # kΩ，反相端到地 2 kΩ，求同相增益。",
    "unit": "",
    "fnExpr": "1+x/2",
    "hint": "电阻比加一"
  },
  {
    "ch": 6,
    "name": "电容储能",
    "formula": "w_C=\\frac12 Cu^2",
    "explain": "电荷与电压成正比。把微小充电量乘当时电压再累加，得到电压与电荷关系图下的三角形面积。",
    "pitfall": "无冲激电流时电压连续。",
    "question": "# F 电容充到 2 V，求储能。",
    "unit": "J",
    "fnExpr": "2*x",
    "hint": "电容乘电压平方再减半"
  },
  {
    "ch": 6,
    "name": "电感储能",
    "formula": "w_L=\\frac12 Li^2",
    "explain": "电流改变会感应电压。把电感电压乘电流，对通电时间积分得到磁场能量。",
    "pitfall": "无冲激电压时电流连续。",
    "question": "# H 电感流过 3 A，求储能。",
    "unit": "J",
    "fnExpr": "4.5*x",
    "hint": "电感乘电流平方再减半"
  },
  {
    "ch": 7,
    "name": "一阶三要素",
    "formula": "y(t)=y_\\infty+(y_{0^+}-y_\\infty)e^{-t/\\tau}",
    "explain": "先由换路前稳态和连续性求初值，再画换路后直流稳态图求终值。差值每经过一个时间常数缩到原来的约 36.8%。",
    "pitfall": "时间常数用换路后储能元件看出去的等效电阻。",
    "question": "一阶 RC，等效电阻 # Ω，电容 2 F，求时间常数。",
    "unit": "s",
    "fnExpr": "2*x",
    "hint": "等效电阻乘电容"
  },
  {
    "ch": 7,
    "name": "RL 零输入响应",
    "formula": "i(t)=I_0 e^{-Rt/L}",
    "explain": "断开激励并保留放电回路，电阻压降与电感电压之和为零。分离变量后积分得到衰减指数。",
    "pitfall": "电阻越大，电流衰减越快。",
    "question": "# H 与 2 Ω 构成放电回路，求时间常数。",
    "unit": "s",
    "fnExpr": "x/2",
    "hint": "电感除以电阻"
  },
  {
    "ch": 7,
    "name": "串联二阶阻尼",
    "formula": "s_{1,2}=-\\alpha\\pm\\sqrt{\\alpha^2-\\omega_0^2},\\quad\\alpha=\\frac R{2L}",
    "explain": "把串联回路的 KVL 对时间求导得到二阶方程。比较衰减系数与固有角频率，大于、等于、小于分别对应过阻尼、临界、欠阻尼。",
    "pitfall": "并联电路衰减系数不同。",
    "question": "串联 RLC 中 R 为 # Ω，L 为 1 H，求衰减系数。",
    "unit": "1/s",
    "fnExpr": "x/2",
    "hint": "电阻除以两倍电感"
  },
  {
    "ch": 8,
    "name": "有效值",
    "formula": "U=U_m/\\sqrt2",
    "explain": "让交流与直流在同一电阻上一个周期内发热相等。正弦平方的平均值为一半，开方得到有效值。",
    "pitfall": "该峰值换算只适用于纯正弦。",
    "question": "正弦电压峰值 # V，求有效值。",
    "unit": "V",
    "fnExpr": "x/Math.sqrt(2)",
    "hint": "峰值除以根号二"
  },
  {
    "ch": 8,
    "name": "相量与相位",
    "formula": "\\dot U=U e^{\\mathrm j\\varphi}",
    "explain": "把同频余弦看成旋转矢量在实轴上的投影，抽掉共同的旋转因子，留下有效值和初相。",
    "pitfall": "先统一正弦与余弦基准。",
    "question": "电压初相 #°，电流初相 −20°，求电压超前角。",
    "unit": "°",
    "fnExpr": "x+20",
    "hint": "电压相位减电流相位"
  },
  {
    "ch": 9,
    "name": "串联阻抗",
    "formula": "Z=R+\\mathrm j(\\omega L-1/(\\omega C))",
    "explain": "正弦微分相当于相量乘虚数单位和角频率，积分则相除。按 KVL 相加各压降并提出电流。",
    "pitfall": "感抗为正，容抗项为负。",
    "question": "串联感抗 # Ω、容抗幅值 3 Ω，求总电抗。",
    "unit": "Ω",
    "fnExpr": "x-3",
    "hint": "感抗减容抗幅值"
  },
  {
    "ch": 9,
    "name": "复功率",
    "formula": "\\underline S=\\dot U\\dot I^*=P+\\mathrm jQ",
    "explain": "相量相乘时对电流取共轭，得到相位差。实部是周期平均功率，虚部表示无功交换。",
    "pitfall": "使用有效值，负载按关联方向。",
    "question": "电压 # V、电流 5 A，均为有效值，功率因数 0.8，求有功功率。",
    "unit": "W",
    "fnExpr": "4*x",
    "hint": "两有效值相乘再乘功率因数"
  },
  {
    "ch": 10,
    "name": "互感同名端",
    "formula": "u_{21}=M\\,\\mathrm di_1/\\mathrm dt",
    "explain": "一次电流流入同名端且增加时，二次同名端感应为正。先点同名端，再定电压参考极性。",
    "pitfall": "任一参考方向反转，互感项变号。",
    "question": "互感 # H，一次电流变化率 2 A/s，求感应电压大小。",
    "unit": "V",
    "fnExpr": "2*x",
    "hint": "互感乘变化率"
  },
  {
    "ch": 10,
    "name": "理想变压器",
    "formula": "Z_{\\rm in}=n^2Z_L",
    "explain": "同名端电压比等于原副匝比。功率守恒使电流幅值比为倒数，因此阻抗折算要乘匝比平方。",
    "pitfall": "辨清折算方向。",
    "question": "原副匝比 #，副边接 2 Ω，求原边输入电阻。",
    "unit": "Ω",
    "fnExpr": "2*x*x",
    "hint": "负载乘匝比平方"
  },
  {
    "ch": 11,
    "name": "串联谐振",
    "formula": "\\omega_0=1/\\sqrt{LC}",
    "explain": "令电抗虚部为零，感抗与容抗幅值相等。固定源电压时电流幅值达到峰值。",
    "pitfall": "角频率换算赫兹需除以两倍圆周率。",
    "question": "电感 # H，电容 1 F，求谐振角频率。",
    "unit": "rad/s",
    "fnExpr": "1/Math.sqrt(x)",
    "hint": "电感电容乘积开方再取倒数"
  },
  {
    "ch": 11,
    "name": "半功率带宽",
    "formula": "\\Delta\\omega=R/L",
    "explain": "串联 RLC 电流有效值降至峰值除以根号二时，电阻功率减半。解两侧电抗幅值等于电阻的方程并相减。",
    "pitfall": "带宽和中心频率的单位要一致。",
    "question": "串联 RLC 电阻 # Ω，电感 2 H，求角频率带宽。",
    "unit": "rad/s",
    "fnExpr": "x/2",
    "hint": "电阻除以电感"
  },
  {
    "ch": 12,
    "name": "星形线电压",
    "formula": "U_L=\\sqrt3 U_P",
    "explain": "对称星形接法中，线电压是相差 120 度的两相电压之差，用余弦定理求模。",
    "pitfall": "三角形接法线电压等于相电压。",
    "question": "对称星形相电压 # V，求线电压幅值（同一度量）。",
    "unit": "V",
    "fnExpr": "x*Math.sqrt(3)",
    "hint": "相电压乘根号三"
  },
  {
    "ch": 12,
    "name": "三相功率",
    "formula": "P=3U_P I_P\\cos\\varphi",
    "explain": "对称负载每相平均功率相同，相加得总功率。相角取每相电压与对应相电流之差。",
    "pitfall": "不对称时逐相求和。",
    "question": "对称三相负载，每相耗 # W，求总有功。",
    "unit": "W",
    "fnExpr": "3*x",
    "hint": "三倍单相功率"
  },
  {
    "ch": 13,
    "name": "谐波频率",
    "formula": "f_k=k f_1",
    "explain": "周期信号可以分解为直流和不同倍频的正弦分量。线性时不变电路对各次谐波分别响应。",
    "pitfall": "电抗要按每次频率重算。",
    "question": "基频 50 Hz，求第 # 次谐波频率。",
    "unit": "Hz",
    "fnExpr": "50*x",
    "hint": "次数乘基频"
  },
  {
    "ch": 13,
    "name": "非正弦有效值",
    "formula": "I=\\sqrt{I_0^2+\\sum I_k^2}",
    "explain": "整周期积分时，不同频率正弦的乘积平均值为零。保留直流及各次谐波平方项再开方。",
    "pitfall": "同频分量要先合成。",
    "question": "直流 # A 叠加有效值 3 A 的正弦，求总有效值。",
    "unit": "A",
    "fnExpr": "Math.hypot(x,3)",
    "hint": "两分量平方相加再开方"
  },
  {
    "ch": 14,
    "name": "电感运算模型",
    "formula": "U_L(s)=sLI(s)-Li(0^-)",
    "explain": "对电感微分关系做单边拉普拉斯变换，分部积分的下限贡献初始电流项。",
    "pitfall": "非零初值不能直接丢掉。",
    "question": "零初始，电感 # H，在实数 s 为 2 每秒处求运算阻抗。",
    "unit": "Ω",
    "fnExpr": "2*x",
    "hint": "复频率乘电感"
  },
  {
    "ch": 14,
    "name": "一阶极点",
    "formula": "H(s)=\\frac1{1+sRC}",
    "explain": "零初值下用电容运算阻抗分压。分母为零给出自然衰减的指数系数。",
    "pitfall": "稳定无源一阶低通极点应为负。",
    "question": "RC 低通时间常数 # s，求极点实部。",
    "unit": "1/s",
    "fnExpr": "-1/x",
    "hint": "负的时间常数倒数"
  },
  {
    "ch": 15,
    "name": "关联矩阵",
    "formula": "A i=0",
    "explain": "每列对应一条有向支路，流出填正一、流入填负一。删参考节点行，乘电流向量得到独立 KCL。",
    "pitfall": "矩阵列序必须和支路向量一致。",
    "question": "连通图 # 个节点，求降阶关联矩阵行数。",
    "unit": "",
    "fnExpr": "x-1",
    "hint": "删去一个参考节点"
  },
  {
    "ch": 15,
    "name": "节点导纳矩阵",
    "formula": "Y_n=A Y_b A^{\\mathsf T}",
    "explain": "先从节点电压得到支路电压，再用支路导纳求电流，最后汇总至各节点。",
    "pitfall": "自导纳为相接支路导纳之和，互项要看方向。",
    "question": "节点只接 # 条 2 S 的非自环支路，求自导纳。",
    "unit": "S",
    "fnExpr": "2*x",
    "hint": "相接电导求和"
  },
  {
    "ch": 16,
    "name": "开路阻抗参数",
    "formula": "U_1=z_{11}I_1+z_{12}I_2",
    "explain": "两端口电流均取流入。令第二端口开路消去第二项，第一端口电压电流比即输入开路阻抗。",
    "pitfall": "开路令电流为零。",
    "question": "端口二开路，端口一电压 # V，电流 2 A，求输入电阻。",
    "unit": "Ω",
    "fnExpr": "x/2",
    "hint": "电压除以电流"
  },
  {
    "ch": 16,
    "name": "级联传输矩阵",
    "formula": "T=T_1 T_2",
    "explain": "输出电流取流出方向，将后级的输入变量代入前级，依连接次序乘矩阵。",
    "pitfall": "交换顺序通常会改变结果。",
    "question": "两个理想变压器级联，原副匝比分别为 # 和 2，求总电压比。",
    "unit": "",
    "fnExpr": "2*x",
    "hint": "逐级电压比相乘"
  },
  {
    "ch": 17,
    "name": "静态工作点",
    "formula": "U=U_s-RI",
    "explain": "非线性元件伏安曲线与外电路负载线交点同时满足两组约束。先画直线再找交点。",
    "pitfall": "多个交点时不能随意选解。",
    "question": "50 V 源串联 1 Ω 和非线性负载，工作电流 # A，求负载电压。",
    "unit": "V",
    "fnExpr": "50-x",
    "hint": "源压减电阻压降"
  },
  {
    "ch": 17,
    "name": "小信号电阻",
    "formula": "r_d=\\left.\\frac{\\mathrm du}{\\mathrm di}\\right\\rvert_{Q}",
    "explain": "用工作点处切线近似局部曲线。切线斜率给出小变化的比值。",
    "pitfall": "不要用原点到工作点的割线。",
    "question": "局部线性，小变化 2 mA 引起 # mV 改变，求微变电阻。",
    "unit": "Ω",
    "fnExpr": "x/2",
    "hint": "毫伏除以毫安"
  },
  {
    "ch": 18,
    "name": "无损线波阻抗",
    "formula": "Z_0=\\sqrt{L'/C'}",
    "explain": "导线足够长时，不同位置电压不再同时变化。将前行波代入无损传输线方程得到电压电流之比。",
    "pitfall": "波阻抗不是直流电阻。",
    "question": "单位长度电感 # H/m、电容 1 F/m，求无损线波阻抗。",
    "unit": "Ω",
    "fnExpr": "Math.sqrt(x)",
    "hint": "电感与电容之比开方"
  },
  {
    "ch": 18,
    "name": "负载反射系数",
    "formula": "\\Gamma_L=\\frac{Z_L-Z_0}{Z_L+Z_0}",
    "explain": "负载电压是入射和反射电压之和，电流按传播方向取差。用端口欧姆关系消元。",
    "pitfall": "匹配时为零，短路时为负一。",
    "question": "线阻抗 5 Ω，纯电阻负载 # Ω，求电压反射系数。",
    "unit": "",
    "fnExpr": "(x-5)/(x+5)",
    "hint": "差除以和"
  }
]

  const EVAL_FNS = [
    x=>x/2,x=>2*x,x=>12/x,x=>x+3,x=>48-x,x=>2*x,x=>48/(x+4),x=>24/(x+6),x=>x/2,x=>x/3,
    x=>x-1,x=>x-2,x=>x/0.75,x=>x+3,x=>x-2,x=>18/(x+3),x=>36/x,x=>3*x,x=>-x/2,x=>1+x/2,
    x=>2*x,x=>4.5*x,x=>2*x,x=>x/2,x=>x/2,x=>x/Math.sqrt(2),x=>x+20,x=>x-3,x=>4*x,x=>2*x,
    x=>2*x*x,x=>1/Math.sqrt(x),x=>x/2,x=>x*Math.sqrt(3),x=>3*x,x=>50*x,x=>Math.hypot(x,3),
    x=>2*x,x=>-1/x,x=>x-1,x=>2*x,x=>x/2,x=>2*x,x=>50-x,x=>x/2,x=>Math.sqrt(x),x=>(x-5)/(x+5)
  ]

  const topics = RAW_TOPICS.map((t, idx) => ({
    ...t,
    answer: EVAL_FNS[idx],
    expr: x => t.fnExpr
      .replaceAll('Math.sqrt', '√')
      .replace('Math.hypot(x,3)', '√(x^2+3^2)')
      .replaceAll('√', '\\sqrt')
      .replaceAll('x', String(x))
      .replaceAll('*', '\\times ')
      .replace(/\\sqrt\((.*?)\)/g, '\\sqrt{$1}')
  }))

  window.StudyCourses.register({
    id: 'circuit',
    name: '电路分析',
    shortName: '电路分析',
    icon: '⚡',
    accent: '#2563eb',
    accentDark: '#60a5fa',
    subtitle: '统一按邱关源《电路》第六版目录排序 · 整合第五版页码映射、第六版 369 题定位与读书笔记',
    editionNote: '目录体系：《电路》第六版（绪论 + 18章，122节）｜参考映射：第五版主教材页码 + 第六版学习辅导书题号 + mumuowo 电路笔记',
    hasLab: true,
    externalLinks: [
      { label: '电路读书笔记总览 (mumuowo)', url: 'https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%94%B5%E8%B7%AF.html' }
    ],
    examTips: [
      '先选方法再列方程：能串并联就先化简，节点少优先节点电压法，平面网孔少选网孔法，仅关注单一负载先求戴维宁等效。',
      '遇到储能元件先区分「换路时域暂态」与「同频正弦稳态」；三要素法务必核查 $0^-$ 到 $0^+$ 是否存在冲激跳变。',
      '单位换算警觉：$1\,\mathrm{k\Omega}=10^3\,\Omega$，$1\,\mathrm{\mu F}=10^{-6}\,\mathrm{F}$，$1\,\mathrm{mH}=10^{-3}\,\mathrm{H}$。',
      '复数与相量运算务必标明参考方向与同名端，功率计算切记先叠加电压/电流，绝不可直接叠加功率。'
    ],
    chapters: CHAPTERS,
    topics
  })
})()
