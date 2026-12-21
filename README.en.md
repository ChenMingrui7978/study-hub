# University STEM Final Review Workbench (Study Hub)

[简体中文](./README.md) | **English**

An open-source, cross-platform (**Windows / macOS / Android / iOS PWA**), extensible study workbench for university STEM courses. All frontend dependencies — including **KaTeX with embedded woff2 fonts** and **PDF.js** — are **100% self-hosted** with zero external CDN dependencies, ensuring reliable access in Mainland China and full offline capability.

- **Live Web App (GitHub Pages)**: https://chenmingrui7978.github.io/study-hub/
- **Desktop & Android Downloads (`.exe` / `.dmg` / `.apk`)**: https://github.com/ChenMingrui7978/study-hub/releases/latest
- **Public GitHub Repository**: https://github.com/ChenMingrui7978/study-hub
- **Contributor & New-Subject Guide**: [CONTRIBUTING.md](./CONTRIBUTING.md) ｜ **Deployment & Mirroring Guide**: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🙏 Acknowledgements

1. **Special Thanks to Muon (mumuowo · [mumuowo.online Knowledge Atlas](https://mumuowo.online/knowledgeatlas/coursenotes/%E4%B8%93%E4%B8%9A%E8%AF%BE%E7%AC%94%E8%AE%B0/%E5%B7%A5%E7%A7%91/%E7%94%B5%E8%B7%AF/%E7%94%B5%E8%B7%AF.html))**
   - Heartfelt thanks to the site owner for openly sharing clear, well-structured Circuit Analysis reading notes. Every chapter and section in Study Hub's Circuit Analysis module links directly back to the original site.
2. **Thanks to Our University Circuit Analysis Lecture Notes Series (compiled by Prof. Wei Yan)**
   - Permitted 9-chapter course reading notes covering engineering intuition, deeper Hilbert-space / group-theory / matrix perspectives, 15 worked problems, and the Chapter 9 *Exam Strategy & Pitfall Guide* (including the "Eliminating Redundant Accompanying Elements" method and the 22-item 3-minute exam checklist) have been integrated across our chapter guides, drill bank, and exam sprint view.

---

## 📦 Desktop (`.exe` / `.dmg`) & Android (`.apk`) Downloads

Download prebuilt packages from the [**Latest Release**](https://github.com/ChenMingrui7978/study-hub/releases/latest):

| Edition | Windows Portable Desktop | Android Signed APK | Account & Content Notes |
| --- | --- | --- | --- |
| **Public Edition (Offline Double-Encrypted Lite)** | `StudyHub-Public-Win.exe` | `StudyHub-Public.apk` | **No account required, 100% offline-ready**. Bundles all original & permitted study guides, 26 SVG diagrams, the L1–L16 Final Exam Main Spine & 22-pitfall Circuit Sprint Guide, **229 full-solution drill problems**, **AI Similar-Problem & Topic Finder**, self-hosted KaTeX/PDF.js, AI photo grader, and dual cloud sync inside a double-layer AES-256-GCM (`SHUBENC2`) archive decrypted strictly in memory. Zero copyrighted third-party publications. |
| **Private Full Edition · Built-in Encrypted Vault (Recommended)** | `StudyReview-Private-Full-Win.exe` | `StudyReview-Private-Full.apk` | **⚠️ Requires an admin-registered account to sign in.** Combines full Circuit Analysis + Complex Analysis with **all ~131 MB of documents bundled inside a zero-key-in-binary per-file AES-256-GCM vault (`PRIVVLT1`)**. Because **zero decryption keys exist inside the binary**, unauthorized users cannot extract any file. Upon login, the Worker releases the 256-bit session key into RAM only for instant local on-demand decryption without downloading large files over the internet. |
| **Private Online Edition · Lightweight (No Built-in Docs)** | `StudyReview-Private-Online-Win.exe` | `StudyReview-Private-Online.apk` | **⚠️ Requires an admin-registered account to sign in.** Compact installer (~80 MB Win / ~1.5 MB Android) without bundled documents; fetches documents on demand from the private cloud (see network requirements below). |

> **📌 Requirements for the Private Online Edition (without built-in docs) to download documents from the internet**:
> 1. **Admin-Issued Account & Password**: Contact the administrator to create your account under **Cloud Sync → Friend Accounts** and sign in (revoking an account immediately blocks access).
> 2. **Reliable Access to Cloudflare Workers (`*.workers.dev`)**: Documents are served from `circuit-review.cmr2006id.workers.dev` and `complex-review.cmr2006id.workers.dev`. On some Mainland China ISPs, `workers.dev` may load slowly or be intermittently blocked, requiring a working proxy/VPN to Cloudflare (or use the **Private Built-in Encrypted Vault Edition** above so only a <1 KB auth check is needed and all 131 MB of documents open instantaneously from local encrypted storage).
> 3. **Stable Bandwidth**: The complete private document set totals ~130 MB (~25–75 MB per large book), streamed on demand in chunks on first open.
>
> **Installation Notes**:
> - On macOS (12+, Apple Silicon & Intel), the Public Edition is available as `StudyHub-Public-Mac.dmg` (no account, fully offline). Drag Study Hub into Applications. It is not Apple-notarized, so on first launch **right-click → Open → Open** (verify against `SHA256SUMS.txt`). There is no Private Edition Mac build yet; use the web version.
> - On Windows, if SmartScreen warns about an unsigned executable, click **More info → Run anyway** (verify hashes against `SHA256SUMS.txt`).
> - On Android, allow installing APKs from your browser/file manager; **Public**, **Private Online**, and **Private Full** use distinct application IDs and can coexist on the same device.
> - Friend accounts should bind **their own GitHub Secret Gist or self-hosted D1** under the bottom-right **☁️ Sync Settings**.

---

## Key Features

1. **Unified Multi-Course Workbench (Extensible Plugin Architecture)**
   - **⚡ Circuit Analysis (19 Chapters · 122 Sections · L1–L16 Exam Spine First)**: Original structured knowledge map organized around the 6-module L1–L16 final-exam spine (cutset analysis for FIVS, superposition/Thevenin, sinusoidal transients & impulse response, non-sinusoidal symmetry & filtering, Laplace partial fractions & network functions, matrix topological equations), enriched with our permitted 9-chapter university lecture notes, **205 original full-solution end-of-chapter problems (122 on the 6 core modules)**, 47 parametric generators, **14 interactive SVG Circuit Labs**, and direct links to `mumuowo.online` reading notes.
   - **∫ Complex Analysis & Integral Transforms (8 Chapters · 32 Sections)**: Covers complex numbers & Riemann sphere, Cauchy-Riemann equations & elementary functions, Cauchy's integral formula & harmonic functions, Taylor/Laurent series, residues & real definite integrals, conformal & Möbius mappings, and Fourier/Laplace Transforms, with 24 full-solution drill problems and 24 parametric problem generators.
2. **📷 AI Photo Problem Solver & Handwritten Grading**
   - Supports mobile camera capture, photo library upload, desktop drag-and-drop, and clipboard paste (`Ctrl+V`) with automatic compression.
   - **229 Full-Solution Drill Problems + AI Photo Grading & Similar/Topic Problem Finder**: Write derivations on paper for step-by-step LLM grading, instantly discover similar problems from any exercise (offline concept matcher + AI deep semantic recommendations), or search the full bank by any knowledge point.
   - **Defaults to OpenAI / ChatGPT (`gpt-4o`)**, with one-click presets for **Alibaba Cloud Qwen (`dashscope.aliyuncs.com`, direct & stable in Mainland China)**, **Google Gemini**, **DeepSeek**, **Zhipu GLM-4V**, **SiliconFlow**, or any custom OpenAI-compatible endpoint, plus a zero-cost **Web Account** workflow and offline photo-only mode.
3. **📖 Personal Local PDF Notes Reader**
   - Powered by self-hosted PDF.js. Import your own personal study note PDFs or handwritten scans into local `IndexedDB` (never uploaded to any server), with single/dual-page modes, zoom, full-text search, bookmarks, and per-page annotations.
4. **📲 Cross-Platform Delivery (Windows / macOS / Android / iOS)**
   - Use standalone `.exe` / `.apk` releases or install directly from the browser as an offline-capable PWA.

---

## Progress Saving & Dual-Mode Cloud Sync

Study Hub works out-of-the-box with zero sign-up, and offers **two optional cross-device cloud sync modes** with debounced uploads, offline queueing, and optimistic-locking conflict protection:

1. **Default: Automatic Local Persistence + JSON Backup** (`localStorage` + local `IndexedDB`; exported backups never include API keys or sync tokens).
2. **Cloud Sync Mode 1: GitHub Secret Gist (Recommended & Free)** — create a PAT with only the `gist` scope; Study Hub creates a private `study-hub-progress.json` Gist and syncs across all your devices.
3. **Cloud Sync Mode 2: Custom Cloud Sync API (Cloudflare D1 / Aliyun)** — ready-to-deploy Worker template at [cloudflare/sync-worker.mjs](./cloudflare/sync-worker.mjs).
4. **Privacy Boundary**: AI API keys, sync tokens, raw photos, and local PDFs are **never** uploaded to cloud sync.

---

## FAQ & Troubleshooting

- **Costs & Storage**: Every user supplies their own AI API key (or free web account) and their own GitHub Gist/local storage. Cost and storage impact on the maintainer is \$0 / 0 bytes.
- **Contributing New Subjects**: Fork → copy [courses/_template.js](./courses/_template.js) → register in `index.html` and `sw.js` → open a Pull Request. Only original or explicitly authorized structured study modules are accepted — never commit copyrighted third-party publications.
- **Mainland China Access**: Prefer Alibaba Cloud Qwen (`qwen-vl-max` / `qwen-vl-plus`), Zhipu GLM-4V, SiliconFlow, or DeepSeek for direct CORS access; install as PWA or download the offline `.exe`/`.apk` for instant offline startup.

## Local Development

```bash
node server.mjs
# Open http://127.0.0.1:4173/
```

## 🤝 Contribute More Materials & New Subjects!

We warmly welcome students, teaching assistants, and instructors to contribute original study outlines, formula sheets, pitfall checklists, or authorized lecture notes to expand this workbench to more university courses (such as University Physics, Linear Algebra, Probability & Statistics, Analog/Digital Electronics, Signals & Systems, Automatic Control, Electromagnetics, Optics, Data Structures, etc.):

1. **Submit a Subject Plugin PR (Recommended)**: Fork this repo → copy [courses/_template.js](./courses/_template.js) to `courses/<subject-id>.js` → add chapters, formulas, and parametric practice generators → open a Pull Request.
2. **Share Authorized Study Notes**: Open a GitHub Issue or reach out to the maintainer to share your own notes or authorized course materials — we will integrate and credit every contributor prominently.
3. **Zero-Code JSON Testing**: Download the JSON subject template under **Settings → Course Extension** to test and share new subjects locally right away.

---

## Compliance & Privacy

- This public repository and public release binaries contain **zero** copyrighted third-party publications or personal logs. Public offline binaries wrap all bundled assets in double-layer AES-256-GCM encryption decrypted strictly in memory.
- The Private Built-in Vault edition uses a zero-key-in-binary server key escrow architecture (`PRIVVLT1`), making unauthorized extraction mathematically infeasible.
- AI API keys and sync tokens stay exclusively in local `localStorage` and are never included in exported backups.

---

> 🎓 **Wishing everyone the very best on your final exams — may you ace every single one!**
