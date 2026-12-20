# 理工科期末复习工作台（Study Hub）

**简体中文** | [English](./README.en.md)

开源、跨平台（Windows / macOS / Android / iOS PWA）、支持多学科插件扩展的大学课程期末复习系统。所有核心静态资源（含 KaTeX 字体与 PDF.js 引擎）**100% 本地同源托管**，无外部 CDN 阻塞，中国大陆网络环境可稳定直连并支持离线使用。

- **在线访问（GitHub Pages）**：https://chenmingrui7978.github.io/study-hub/
- **客户端下载（Windows `.exe` / macOS `.dmg` / Android `.apk`）**：https://github.com/ChenMingrui7978/study-hub/releases/latest
- **公开协作仓库**：https://github.com/ChenMingrui7978/study-hub
- **新增学科指南**：[CONTRIBUTING.md](./CONTRIBUTING.md) ｜ **多平台与阿里云部署**：[DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🙏 公开致谢（Acknowledgements）

1. **特别致谢 Muon（木木 · [mumuowo.online 知识图谱](https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%94%B5%E8%B7%AF.html) 站主）**
   - 衷心感谢站主公开分享体系清晰、深入浅出的《电路》学习读书笔记。本站电路分析各章与各节均保留并突出标注了前往原作者知识图谱的直达链接，欢迎前往原站支持阅读！
2. **致谢本校电路课程辅助讲义（《电路》读书笔记系列 · 卫延老师整理）**
   - 感谢老师授权整理与使用 9 章读书笔记讲义。本站已将其中核心直觉、工程落点、「深一度」数学与对称视角、15 道经典精选题及第 9 章《备考与避坑》（含「及时剔除无效伴随元件与子电路」专题与考前 3 分钟 22 条避坑总表）完整融入电路分析章节精讲、刷题库与考前冲刺页。

---

## 📦 客户端下载（Windows `.exe` / macOS `.dmg` / Android `.apk`）

前往 [**Releases 页面**](https://github.com/ChenMingrui7978/study-hub/releases/latest) 直接下载对应平台安装包：

| 版本 | Windows 独立桌面端（免安装绿色版） | Android 签名安装包 | 账号与资料说明 |
| --- | --- | --- | --- |
| **发布版（公开精简双层加密版）** | `StudyHub-Public-Win.exe` | `StudyHub-Public.apk` | **无需账号，完全离线可用**。内置**双层 AES-256-GCM（PBKDF2 独立双密钥 `SHUBENC2`）**内存解密打包的全部原创精简复习资料（电路分析 19 章 + 复变函数 8 章 + 26 章 SVG 深度图解 + 本校 9 章辅助讲义精讲与 22 条考前避坑专题 + 75 道全解刷题 + 离线 KaTeX/PDF.js + AI 拍照批改 + 双轨云同步），绝不含任何受版权保护的第三方出版物。 |
| **私有完整版（电路 + 复变二合一）** | `StudyReview-Private-Win.exe` | `StudyReview-Private.apk` | **⚠️ 需联系管理员帮忙注册账号与密码后方可登录使用**。在同一个软件内整合「电路分析完整私有版」与「复变函数完整私有版」，顶部一键切换课程；朋友账号登录后请在右下角「☁️ 同步设置」绑定自己的 GitHub Secret Gist 或自建 D1 同步进度。 |

> **安装提示**：
> - **macOS（12+，Apple 芯片 / Intel 通用）**：公开版提供 `StudyHub-Public-Mac.dmg`，无需账号、完全离线。打开 DMG 后将 Study Hub 拖入「应用程序」；因未做 Apple 开发者签名，首次请在应用上**右键 → 打开 → 打开**（可用 `SHA256SUMS.txt` 核验哈希）。私有完整版暂无 Mac 安装包，请使用网页版。
> - Windows 首次运行若弹出 SmartScreen 未知发布者提示，点击「更多信息 → 仍要运行」即可（可在 Release 附件 `SHA256SUMS.txt` 核验文件哈希）。
> - Android 安装时允许「安装未知应用」即可；发布版与私有版采用不同包名，可同时安装在同一台手机上。

---

## 核心特性

1. **双学科统一工作台（预留任意多学科插件接口）**：
   - **⚡ 电路分析（19 章 · 122 节）**：原创结构化知识脉络，深度融合本校 9 章辅助讲义的物理直觉、工程落点与「深一度」视角，专设 **「🔥 考前避坑专题」**（无效伴随元件剔除四步法 + 22 条考前 3 分钟避坑总表 + 四大难点拆解），配备 **51 道完整解析大题**、47 组参数化练习题、**14 个交互式 SVG 电路实验室**以及 `mumuowo.online` 公开读书笔记直达链接。
   - **∫ 复变函数与积分变换（8 章 · 32 节）**：涵盖复数与复球面、C-R 方程与初等函数、柯西积分公式与调和函数、泰勒/洛朗展开、留数定理与三类实积分、共形映射与分式线性映射及傅里叶/拉普拉斯变换，内置 24 道完整解析大题与 24 组参数化计算题。
2. **📷 AI 拍照识题、刷题批改与知识点整理**：
   - 支持手机直接拍照、相册选图、电脑拖拽图片与 `Ctrl+V` 粘贴截图（前端自动压缩）。
   - **75 道精选大题支持手写拍照批改**：在纸上完成推导后拍照上传，大模型结合标准答案与 10 分制评分细则逐行批改打分，错题连同原图一键归档。
   - **默认接入 OpenAI / ChatGPT（`gpt-4o`）**，一键切换 **阿里云通义千问 Qwen（中国大陆免代理直连稳定推荐）**、**Google Gemini**、**DeepSeek**、**智谱 GLM-4V**、**硅基流动 SiliconFlow** 或任意 OpenAI 兼容接口；并支持 **网页账号零费用直达** 与 **无 API 离线存图模式**。
3. **📖 个人本地 PDF 笔记阅读器**：
   - 基于本地 PDF.js，支持导入你自己整理的个人学习笔记、手写扫描件或自制讲义 PDF（仅保存在本机 IndexedDB，绝不上传服务器），支持单双页、缩放、全文检索、书签与逐页批注。
4. **📲 全平台支持（Windows / macOS / Android / iOS）**：
   - 既可直接下载 Releases 中的独立 `.exe` / `.apk` 客户端，也可通过浏览器一键安装为跨平台离线 PWA。

---

## 跨设备学习进度保存与双模式云同步

本工作台提供 **本机自动保存** 与 **两种可选跨设备云同步**，不登录也可直接使用；开启云同步后支持自动防抖上传、断网暂存重连与多设备版本冲突保护（绝不静默覆盖）：

1. **默认：本机自动实时保存 + JSON 备份迁移**
   - 章节进度、掌握度、考纲范围、练习/模拟考记录、学习笔记与错题文字自动写入浏览器 `localStorage`；拍照图片与导入的个人本地 PDF 保存在本机 `IndexedDB`。
   - 进入「⚙️ 设置与学科扩展 → 💾 学习记录备份与跨设备迁移」可随时导出/导入完整 JSON 备份（不含任何 API Key 或同步 Token）。
2. **云同步模式 1：GitHub 私有 Gist 同步（推荐给所有同学，完全免费）**
   - 在 GitHub `Settings → Developer settings → Personal access tokens` 创建一个**仅勾选 `gist` 权限**的 Token。
   - 点击页面顶部同步按钮（或「设置 → 配置云同步」），选择「GitHub 私有 Gist 同步」并填入 Token：首次同步自动创建专属**私有（Secret）Gist**（`study-hub-progress.json`），在 Mac / Windows / iPhone / Android 填入同一 Token 即可自动发现并双向同步。
3. **云同步模式 2：自定义云同步接口（Cloudflare D1 / 阿里云）**
   - 支持填入任意兼容 `GET / POST + X-Version + Authorization: Bearer` 协议的自建同步接口。
   - 本仓库内置开箱即用的 Cloudflare D1 同步服务端模板 [cloudflare/sync-worker.mjs](./cloudflare/sync-worker.mjs)（含 CORS 校验、常量时间 Bearer 鉴权与乐观锁冲突检测），也可按相同协议部署至阿里云函数计算 FC / ESA。
4. **同步隐私边界**
   - 默认仅同步结构化学习进度标记；可在同步弹窗中按需勾选「同时同步文字版学习笔记与错题本」。
   - **绝不上传** AI API Key、同步 Token、拍照图片二进制与本地 PDF 文件。

---

## 常见问题与故障排查（FAQ）

### 一、费用、Token 与存储空间归属

- **Q：大家使用拍照识题、新建科目或更新网站，消耗的是谁的 Token / 费用？**
  - **完全消耗使用者自己的，绝不消耗仓库作者的。** 网站是纯静态应用，代码里不含任何作者的 API Key；每位同学在自己浏览器中填写自己的 API Key（或用自己的网页版免费账号），请求直接从浏览器发往对应大模型厂商，账单由各人自理。
- **Q：同学们导入的 PDF、拍照图片和笔记会占作者的云端空间吗？**
  - **完全不会，1 字节都不会占。** 个人导入的 PDF 与拍照图片只存在使用者自己设备的浏览器 `IndexedDB` 中；选择 GitHub Gist 云同步时只写入使用者自己账号下的私有 Gist。

### 二、多人协作、新增学科与合规审核

- **Q：朋友想添加新科目或修改内容，在哪里提交？能直接改主站吗？**
  - 通过标准 **GitHub Fork + Pull Request（PR）** 流程提交审核：Fork 仓库 → 参照 [courses/_template.js](./courses/_template.js) 新增 `courses/<新学科id>.js` → 在 `index.html` 与 `sw.js` 注册 → 提 PR → 维护者审核合并后约 30 秒自动发布至同一网址（域名不变）。
- **Q：开新科目时，可以提交受版权保护的第三方出版物或扫描件吗？**
  - **严禁提交。** 公开仓库仅接受轻量、原创或获明确授权的结构化知识提纲、公式与练习代码（`courses/*.js`）。
- **Q：不会 Git 也能测试自己整理的新科目吗？**
  - 可以。进入「⚙️ 设置与学科扩展 → 扩展新学科接口」，下载 JSON 模板填好后导入即可在自己浏览器中立即启用。

### 三、中国大陆网络与 AI 大模型调用排查

- **Q：在中国大陆使用，选哪个大模型最稳定？**
  - 优先选 **阿里云通义千问 Qwen（`qwen-vl-max` / `qwen-vl-plus`，Base URL `https://dashscope.aliyuncs.com/compatible-mode/v1`）**，其次可选 **智谱 GLM-4V**、**硅基流动 SiliconFlow** 或 **DeepSeek**（纯文本）。使用 OpenAI / Gemini 时需自备可访问海外接口的网络环境。
- **Q：AI 识题报错怎么办？**
  - `HTTP 401`：API Key 填写有误、含多余空格或已失效。
  - `HTTP 402 / 429`：API 账户余额不足或触发限流。
  - `HTTP 400 / image not supported`：选择了纯文本模型却上传了图片，请切换为视觉模型（如 `qwen-vl-max`、`gpt-4o`、`gemini-2.5-flash`、`glm-4v-plus`）。
  - `Failed to fetch` / CORS 错误：网络无法直连该接口，建议改用大陆直连模型或点击「网页账号」免费提问。

### 四、PWA 更新、iOS / Mac 与隐私清理

- **Q：网站发布新版后，域名会变吗？已添加到手机桌面的 App 怎么更新？**
  - **域名永远不变**（仍是 https://chenmingrui7978.github.io/study-hub/）。刷新页面或重启主屏幕 App 即可自动更新缓存，原有学习进度完整保留。
- **Q：在 iPhone / iPad 上如何防止系统自动清理本机进度？**
  - 建议「添加到主屏幕」以独立 PWA 运行，并开启 GitHub 私有 Gist 自动云同步或定期导出 JSON 备份；切勿在无痕/隐私模式下使用。
- **Q：多设备云同步提示「⚠️ 进度有冲突」怎么办？**
  - 先导出 JSON 备份，再点击顶部黄色冲突提示，按需选择「采用本机进度覆盖云端」或「采用云端进度」。

---

## 本地运行

无需构建工具或 `npm install`，仅需 Node.js（≥ 18）：

```bash
node server.mjs
# 浏览器打开 http://127.0.0.1:4173/
```

## 开源合规与隐私声明

- 本公开仓库及公开版安装包**绝不包含**任何受版权保护的第三方出版物、扫描件或个人隐私数据；公开版离线客户端内置数据采用双层 AES-256-GCM 加密打包且仅在内存解密。
- 您的 AI API Key 与云同步 Token 仅存储在您本机浏览器的 `localStorage` 中，绝不经过第三方中转，也不会写入导出的 JSON 备份文件。
