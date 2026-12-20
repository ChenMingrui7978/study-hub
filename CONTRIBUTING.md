# 协作与新增学科指南（CONTRIBUTING.md）

欢迎同学们一起维护并扩充更多理工科课程（如几何光学、大学物理、线性代数、概率论与数理统计、信号与系统、模拟电子技术、数据结构等）！

## 方式一：通过 GitHub PR 添加内置学科（推荐）

1. Fork 本仓库并创建新分支（例如 `feat/add-optics`）。
2. 复制模板文件 [courses/_template.js](./courses/_template.js) 为 `courses/<英文学科id>.js`（例如 `courses/optics.js`）。
3. 取消文件底部 `window.StudyCourses.register(...)` 注释，按模板格式填写：
   - `id`、`name`、`shortName`、`icon`、`accent`、`subtitle`、`editionNote`
   - `chapters[]`：每章包含 `num`、`title`、`summary`、`sourceNote`、`notesUrl`（可选公开笔记链接）、`sections[]`（`code`、`title`、`guide`、`formula`）
   - `topics[]`：参数化练习题，用 `#` 作为随机参数占位符，并提供 `answer: x => ...` 与 `expr: x => ...`
4. 在 `index.html` 的「内置学科插件」注释下方加一行：
   ```html
   <script src="./courses/optics.js"></script>
   ```
5. 在 `sw.js` 的 `APP_SHELL` 数组中也加入 `'./courses/optics.js'` 以支持离线缓存。
6. 本地运行 `node server.mjs` 验证所有公式渲染与练习判分无误后提交 Pull Request！

## 方式二：零代码在线导入 JSON 学科包

打开网站 → 左侧菜单「⚙️ 设置与学科扩展」→ 点击 **「下载学科 JSON 模板」**，按结构填好后点击 **「导入自定义学科 JSON 包」** 即可立刻在浏览器中启用并与同学分享 JSON 文件。

## 开源合规底线（必须遵守）

- **严禁提交**任何受版权保护的第三方出版物、扫描件、商业题库或受限文件。
- **严禁提交**任何 API Key、密码、邮箱、学号或个人隐私信息。
- 引用公开学习资源或授权讲义时，请在 `sourceNote` 与首页致谢区清晰标注原作者与来源链接。
