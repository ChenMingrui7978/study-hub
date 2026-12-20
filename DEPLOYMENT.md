# 多平台部署与中国大陆稳定访问指南（DEPLOYMENT.md）

本项目为纯静态零构建 PWA（全部 KaTeX 字体与 PDF.js 均本地托管），可在以下任意平台直接发布：

## 方案 1：GitHub Pages（已自动配置，免费且中国大陆常规可达）

- 推送到 `main` 分支后，`.github/workflows/pages.yml` 会自动发布至：
  `https://chenmingrui7978.github.io/study-hub/`
- 首次启用仅需在仓库 `Settings → Pages → Source` 选择 **GitHub Actions**。
- 配合浏览器端直连 **阿里云通义千问 Qwen（`dashscope.aliyuncs.com`）**、DeepSeek、智谱 GLM 或硅基流动 API，在中国大陆网络环境下无需代理即可完成网页加载与 AI 拍照识题。

## 方案 2：阿里云部署（中国大陆毫秒级直连镜像）

若希望全校同学在中国大陆获得极致秒开体验，可将本仓库直接托管至阿里云：

1. **阿里云 ESA Pages（免费额度每日 10 万次请求）**：
   - 登录阿里云 ESA 控制台 → 函数和 Pages → 创建 Pages 项目并关联本 GitHub 仓库（构建命令留空，输出目录填 `.`）。
   - 有已备案域名：选择「中国内地 / 全球」加速区，大陆毫秒级直连。
   - 无备案域名：选择「海外（不含中国内地）」香港/新加坡边缘节点（免备案）。
2. **阿里云 OSS 静态网站托管 + CDN**：
   - 将仓库根目录静态文件上传至阿里云 OSS（华东/华北地域），开启静态网站托管并绑定已备案域名即可。

## 方案 3：本机 / 宿舍局域网零依赖离线运行

```bash
HOST=0.0.0.0 PORT=4173 node server.mjs
```
同一 Wi-Fi 下的电脑、手机、平板直接访问 `http://<本机局域网IP>:4173/` 即可使用。
