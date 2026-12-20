# 理工科期末复习工作台（Study Hub）

**简体中文** | [English](./README.en.md)

开源、跨平台（Windows / macOS / Android / iOS PWA）、支持多学科插件扩展的大学课程期末复习系统。所有核心静态资源（含 KaTeX 字体与 PDF.js 引擎）**100% 本地同源托管**，无外部 CDN 阻塞，中国大陆网络环境可稳定直连并支持离线使用。

- **在线访问（GitHub Pages）**：https://chenmingrui7978.github.io/study-hub/
- **客户端下载（Windows `.exe` / Android `.apk`）**：https://github.com/ChenMingrui7978/study-hub/releases/latest
- **公开协作仓库**：https://github.com/ChenMingrui7978/study-hub
- **新增学科指南**：[CONTRIBUTING.md](./CONTRIBUTING.md) ｜ **多平台与阿里云部署**：[DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 📦 客户端下载（Windows `.exe` & Android `.apk`）

前往 [**Releases 页面**](https://github.com/ChenMingrui7978/study-hub/releases/latest) 直接下载对应平台安装包：

| 版本 | Windows 独立桌面端（免安装绿色版） | Android 签名安装包 | 账号与资料说明 |
| --- | --- | --- | --- |
| **发布版（公开精简加密版）** | `StudyHub-Public-Win.exe` | `StudyHub-Public.apk` | **无需账号，完全离线可用**。内置 AES-256-GCM 加密打包的全部原创精简复习资料（电路第六版 18 章 + 复变 8 章 + 26 章 SVG 深度图解与讲义 + 60 道全解刷题 + 369 题打卡 + 离线 KaTeX/PDF.js + AI 拍照批改 + 双轨云同步）。 |
| **私有完整版（电路 + 复变二合一）** | `StudyReview-Private-Win.exe` | `StudyReview-Private.apk` | **⚠️ 需联系管理员帮忙注册账号与密码后方可登录使用**。在同一个软件内整合「电路分析完整私有版（764 题逐题拆分 + 全套加密教材与真题 + AI 拍照批改）」与「复变函数完整私有版」，顶部一键切换课程；朋友账号登录后请在右下角「☁️ 同步设置」绑定自己的 GitHub Secret Gist 或自建 D1 同步进度。 |

> **安装提示**：
> - Windows 首次运行若弹出 SmartScreen 未知发布者提示，点击「更多信息 → 仍要运行」即可（可在 Release 附件 `SHA256SUMS.txt` 核验文件哈希）。
> - Android 安装时允许「安装未知应用」即可；发布版与私有版采用不同包名，可同时安装在同一台手机上。

---

## 核心特性

1. **双学科统一工作台（预留任意多学科插件接口）**：
   - **⚡ 电路分析（第六版统一目录）**：严格按邱关源《电路》第六版目录排序（绪论 5 节 + 第 1–18 章共 19 章、122 节），清晰标注第五版原书页码映射与跨版差异（第 2 章节号前移、原 5 版 §7.10 状态方程移至 6 版 §15.8、6 版新增 §17.7），整合第六版学习辅导书 369 题定位、`mumuowo.online` 读书笔记每章/每节直达链接、47 组参数化练习题及 **14 个交互式 SVG 电路实验室**。
   - **∫ 复变函数与积分变换（8 章完整升级）**：第 1–6 章对齐课程 PPT 全小节体系（§1.1–§6.4，涵盖复数与复球面、C-R 方程与初等函数、柯西积分公式与调和函数、泰勒/洛朗展开、留数定理与三类实积分、共形映射与分式线性映射），第 7–8 章衔接傅里叶变换与拉普拉斯变换，内置 32 节导读与 24 组参数化计算题。
2. **📷 AI 拍照识题与知识点整理**：
   - 支持手机直接拍照、相册选图、电脑拖拽图片与 `Ctrl+V` 粘贴截图（前端自动压缩）。
   - **默认接入 OpenAI / ChatGPT（`gpt-4o`）**，一键切换 **阿里云通义千问 Qwen（中国大陆免代理直连稳定推荐）**、**Google Gemini**、**DeepSeek**、**智谱 GLM-4V**、**硅基流动 SiliconFlow** 或任意 OpenAI 兼容接口。
   - 支持 **网页账号零费用直达**（自动复制标准 LaTeX 提示词并跳转 ChatGPT / 通义千问 / Gemini 网页版，回答可贴回本站渲染公式并入库）与 **无 API 离线存图模式**。
   - 解析结果流式渲染 KaTeX 公式，支持一键收入错题本（原图存于本机 IndexedDB）或一键追加到对应章节学习笔记。
3. **📖 本地电子教材 PDF 阅读器**：
   - 基于本地 PDF.js，支持导入个人 PDF 教材、习题详解、历年真题或另存为 PDF 的课件 PPT（仅保存在本机 IndexedDB，不上传服务器），支持单双页、缩放、全文检索、书签与逐页批注。
4. **📲 全平台 PWA（Windows / macOS / Android / iOS）**：
   - **Windows / macOS（Chrome / Edge）**：点击地址栏右侧「安装」图标生成独立桌面应用；Mac Safari 可点菜单「文件 → 添加到程序坞」。
   - **iPhone / iPad（Safari）**：点底部分享按钮 → **「添加到主屏幕」**。
   - **Android（Chrome / Edge）**：点菜单 → **「安装应用 / 添加到主屏幕」**。

---

## 跨设备学习进度保存与双模式云同步

本工作台提供 **本机自动保存** 与 **两种可选跨设备云同步**，不登录也可直接使用；开启云同步后支持自动防抖上传、断网暂存重连与多设备版本冲突保护（绝不静默覆盖）：

1. **默认：本机自动实时保存 + JSON 备份迁移**
   - 章节进度、掌握度、考纲范围、练习/模拟考记录、学习笔记与错题文字自动写入浏览器 `localStorage`；拍照图片与导入的本地 PDF 教材保存在本机 `IndexedDB`。
   - 进入「⚙️ 设置与学科扩展 → 💾 学习记录备份与跨设备迁移」可随时导出/导入完整 JSON 备份（不含任何 API Key 或同步 Token）。
2. **云同步模式 1：GitHub 私有 Gist 同步（推荐给所有同学，完全免费）**
   - 在 GitHub `Settings → Developer settings → Personal access tokens` 创建一个**仅勾选 `gist` 权限**的 Token。
   - 点击页面顶部同步按钮（或「设置 → 配置云同步」），选择「GitHub 私有 Gist 同步」并填入 Token：首次同步自动创建专属**私有（Secret）Gist**（`study-hub-progress.json`），在 Mac / Windows / iPhone / Android 填入同一 Token 即可自动发现并双向同步。
3. **云同步模式 2：自定义云同步接口（Cloudflare D1 / 阿里云）**
   - 支持填入任意兼容 `GET / POST + X-Version + Authorization: Bearer` 协议的自建同步接口。
   - 本仓库内置开箱即用的 Cloudflare D1 同步服务端模板 [cloudflare/sync-worker.mjs](./cloudflare/sync-worker.mjs)（含 CORS 校验、常量时间 Bearer 鉴权与乐观锁冲突检测），也可按相同协议部署至阿里云函数计算 FC / ESA。
4. **同步隐私边界**
   - 默认仅同步结构化学习进度标记（已学小节、考点掌握、收藏、薄弱标记、掌握等级与考纲范围）；可在同步弹窗中按需勾选「同时同步文字版学习笔记与错题本」。
   - **绝不上传** AI API Key、同步 Token、拍照图片二进制与本地 PDF 教材。

---

## 常见问题与故障排查（FAQ）

### 一、费用、Token 与存储空间归属

- **Q：大家使用拍照识题、新建科目或更新网站，消耗的是谁的 Token / 费用？**
  - **完全消耗使用者自己的，绝不消耗仓库作者的。** 网站是纯静态应用，代码里不含任何作者的 API Key；每位同学在自己浏览器中填写自己的 API Key（或用自己的网页版免费账号），请求直接从浏览器发往对应大模型厂商，账单由各人自理。GitHub Pages 托管对公开仓库完全免费。
- **Q：同学们上传的 PDF、拍照图片和笔记会占作者的云端空间吗？**
  - **完全不会，1 字节都不会占。** 导入的 PDF 与拍照图片只存在使用者自己设备的浏览器 `IndexedDB` 中；选择 GitHub Gist 云同步时只写入使用者自己账号下的私有 Gist；作者的私有同步接口密钥不公开，任何人都无法写入作者的云端数据库。

### 二、多人协作、新增学科与审核机制

- **Q：朋友想添加新科目或修改内容，在哪里提交？能直接改主站吗？**
  - 不能直接改主分支。公开仓库默认只有仓库所有者拥有直接推送权限，所有外部贡献均通过标准 **GitHub Fork + Pull Request（PR）** 流程提交审核：
    1. 打开本仓库点右上角 **Fork**；
    2. 参照 [courses/_template.js](./courses/_template.js) 新增 `courses/<新学科id>.js`，并在 `index.html` 与 `sw.js` 中注册；
    3. 提交 **Pull Request** 给仓库维护者审核；
    4. 维护者审核通过并点击 **Merge** 后，约 30 秒自动发布至同一网址，全员刷新即可看到新科目（域名不变）。
- **Q：开新科目时，可以把教材 PDF 或老师原始 PPT 直接传到这个仓库同步给大家吗？**
  - **禁止且强烈不建议。** 一方面公开仓库上传版权教材/课件存在 DMCA 下架风险；另一方面 GitHub 单文件上限 100 MB、Pages 站点上限 1 GB，大文件会拖慢所有人在中国大陆的访问速度。正确做法是：**仓库只提交几十 KB 的原创结构化知识提纲/公式/题库代码（`courses/*.js`），教材 PDF/PPT 私下分享后由各人在「📖 本地教材 PDF」中本地导入。**
- **Q：不会 Git 也能测试自己整理的新科目吗？**
  - 可以。进入「⚙️ 设置与学科扩展 → 扩展新学科接口」，点击「下载学科 JSON 模板」，填好后点击「导入自定义学科 JSON 包」即可立即在自己浏览器里使用并分享 JSON 文件。

### 三、中国大陆网络与 AI 大模型调用排查

- **Q：在中国大陆使用，选哪个大模型最稳定？**
  - 优先选 **阿里云通义千问 Qwen（`qwen-vl-max` / `qwen-vl-plus`，Base URL `https://dashscope.aliyuncs.com/compatible-mode/v1`）**，其次可选 **智谱 GLM-4V**、**硅基流动 SiliconFlow** 或 **DeepSeek**（纯文本）。以上均已实测支持中国大陆直连与浏览器 CORS。使用 OpenAI / Gemini 时需自备可访问海外接口的网络环境。
- **Q：AI 识题报错怎么办？**
  - `HTTP 401`：API Key 填写有误、包含多余空格或已失效，请重新核对。
  - `HTTP 402 / 429`：API 账户余额不足或触发限流，请检查服务商控制台余额/配额。
  - `HTTP 400 / image not supported`：当前模型不支持视觉识图（例如选择了纯文本模型 `deepseek-chat` 却上传了图片），请切换为 `qwen-vl-max`、`gpt-4o`、`gemini-2.5-flash` 或 `glm-4v-plus`。
  - `Failed to fetch` / 跨域错误：网络无法直连该接口或自定义中转站未开启 CORS，建议改用大陆直连模型或点击「网页账号」按钮免费提问。
  - **重要提示**：大模型对复杂电路拓扑或模糊手写可能存在识别误差，请务必结合公式推导人工复核。
- **Q：国内偶发打开 GitHub Pages 较慢怎么办？**
  - 首次打开后请立即将其安装为 PWA（已开启全资源本地离线缓存），之后断网也可秒开使用；亦可按 [DEPLOYMENT.md](./DEPLOYMENT.md) 部署一份镜像到**阿里云 ESA Pages / 阿里云 OSS**，或在宿舍局域网用 `node server.mjs` 本地运行。

### 四、PWA 安装、版本更新、iOS / Mac 与数据安全

- **Q：网站发布新版后，域名会变吗？已添加到手机桌面的 App 怎么更新？**
  - **域名永远不变**（仍是 https://chenmingrui7978.github.io/study-hub/）。刷新页面（或彻底关闭主屏幕 App 重新打开一次），Service Worker 会自动切换到最新缓存，**原有本机学习进度完全保留不会丢失**。
- **Q：为什么 iPhone Safari 在局域网 `http://192.168.x.x` 下无法离线缓存？**
  - iOS Safari 规定 Service Worker 仅在 **HTTPS**（或本机 `localhost`）下生效。实机测试 PWA 离线与拍照功能请直接访问线上 HTTPS 网址。
- **Q：在 iPhone / iPad 上长期使用，怎么防止浏览器自动清理本机进度？**
  - iOS Safari 对普通网页若超过 7 天未访问可能会自动回收本地存储。建议：① 将本网站 **「添加到主屏幕」** 以独立 PWA 形态运行；② 开启 **GitHub 私有 Gist 自动云同步** 或定期导出 JSON 备份。
- **Q：为什么不要在无痕 / 隐私模式下使用？**
  - 无痕模式关闭后浏览器会自动销毁所有 `localStorage` 与 `IndexedDB` 数据，导致进度、笔记、图片和 PDF 全部丢失。
- **Q：PDF 阅读器里「全文检索」搜不到字，或者 `.pptx` 导不进去怎么办？**
  - `.pptx` 课件请先在 PowerPoint / WPS / Keynote 中「另存为 / 导出为 PDF」后再导入。
  - 纯图片扫描版 PDF 没有内嵌文字层，因此无法直接全文检索，建议先使用 OCR 工具生成双层 PDF，或直接截图用「📷 AI 拍照识题」。
- **Q：多设备云同步提示「⚠️ 进度有冲突」怎么办？**
  - 这表示两台设备在未同步时各自修改了进度，系统为防数据丢失主动暂停了覆盖。请先在设置页点一次「导出完整 JSON 备份」，再点顶部黄色冲突提示，按需选择 **「采用本机进度覆盖云端」** 或 **「采用云端进度」**。
- **Q：在机房或同学电脑上用完怎么清理隐私？**
  - 打开「AI 配置弹窗 → 清除本机 Key」、「云同步弹窗 → 清除本机同步凭据」，并在浏览器中清除当前站点数据即可。

---

## 本地运行

无需任何构建工具或 `npm install`，仅需本机安装 Node.js（≥ 18）：

```bash
node server.mjs
# 浏览器打开 http://127.0.0.1:4173/
# 局域网共享给手机/平板预览：
HOST=0.0.0.0 PORT=4173 node server.mjs
```

## 开源与隐私声明

- 本公开仓库**不包含**任何受版权保护的教材 PDF、原始 PPT 文件或个人学习记录。
- 您的 AI API Key 与云同步 Token 仅存储在您本机浏览器的 `localStorage` 中，绝不经过第三方中转，也不会写入导出的 JSON 备份文件。
