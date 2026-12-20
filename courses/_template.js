/**
 * 扩展新学科模板（courses/_template.js）
 *
 * 贡献新学科只需 3 步：
 * 1. 复制本文件为 courses/<你的学科英文id>.js（例如 courses/linear-algebra.js）
 * 2. 取消底部 StudyCourses.register(...) 注释并按下方格式填写章节、公式与参数化练习题
 * 3. 在 index.html 中增加一行 <script src="./courses/linear-algebra.js"></script>
 *
 * 注意：公开仓库严禁提交受版权保护的教材 PDF 或原始 PPT 文件；
 * 仅提交原创整理的知识提纲、公式、例题、练习生成函数与公开参考链接。
 */

const TEMPLATE_COURSE = {
  id: 'sample-subject',
  name: '示例学科（如：线性代数 / 信号与系统）',
  shortName: '示例',
  icon: '📐',
  accent: '#ea580c',
  accentDark: '#fb923c',
  subtitle: '在此填写主教材版本与课程定位说明',
  editionNote: '参考教材与来源说明',
  externalLinks: [
    // { label: '推荐课程笔记', url: 'https://...' }
  ],
  examTips: [
    '先核对适用条件，再套公式；计算完检查量纲与边界极限。'
  ],
  chapters: [
    {
      num: '第1章',
      title: '行列式与矩阵（示例）',
      summary: '本章核心主线与学习建议。',
      sourceNote: '来源标注（如：同济第七版第1章）',
      notesUrl: '',
      hwNote: '课后重点题号示例：1-1, 1-3, 1-5',
      sections: [
        {
          code: '1.1',
          title: '二阶与三阶行列式',
          guide: '掌握对角线法则与排列逆序数定义。',
          formula: '\\det(A) = a_{11}a_{22} - a_{12}a_{21}',
          ref5: '',
          notesUrl: ''
        }
      ]
    }
  ],
  topics: [
    {
      ch: 0, // 对应 chapters 数组下标
      name: '二阶行列式计算',
      formula: '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc',
      explain: '主对角线元素乘积减去副对角线元素乘积。',
      pitfall: '副对角线项注意取负号。',
      question: '求二阶行列式 $|A|$，其中第一行为 $(#, 2)$，第二行为 $(3, 4)$。',
      unit: '',
      answer: x => 4 * x - 6,
      expr: x => `4 \\times ${x} - 2 \\times 3`,
      hint: '主对角线乘积 $4x$ 减去副对角线乘积 $6$'
    }
  ]
}

// 启用新学科时取消下面一行注释：
// window.StudyCourses?.register(TEMPLATE_COURSE)
