# University STEM Final Review Workbench (Study Hub)

[简体中文](./README.md) | **English**

An open-source, cross-platform (**Windows / macOS / Android / iOS PWA**), extensible study workbench for university STEM courses. All frontend dependencies — including **KaTeX with embedded woff2 fonts** and **PDF.js** — are **100% self-hosted** with zero external CDN dependencies, ensuring reliable access in Mainland China and full offline capability.

- **Live Web App (GitHub Pages)**: https://chenmingrui7978.github.io/study-hub/
- **Desktop & Android Downloads (`.exe` / `.apk`)**: https://github.com/ChenMingrui7978/study-hub/releases/latest
- **Public GitHub Repository**: https://github.com/ChenMingrui7978/study-hub
- **Contributor & New-Subject Guide**: [CONTRIBUTING.md](./CONTRIBUTING.md) ｜ **Deployment & Mirroring Guide**: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 📦 Desktop (`.exe`) & Android (`.apk`) Downloads

Download prebuilt packages from the [**Latest Release**](https://github.com/ChenMingrui7978/study-hub/releases/latest):

| Edition | Windows Portable Desktop | Android Signed APK | Account & Content Notes |
| --- | --- | --- | --- |
| **Public Edition (Offline Encrypted Lite)** | `StudyHub-Public-Win.exe` | `StudyHub-Public.apk` | **No account required, 100% offline-ready.** Bundles all original study guides, 26 SVG diagrams, 60 full-solution drill problems, 369 6th-ed exercise tracker, self-hosted KaTeX/PDF.js, AI photo grader, and dual cloud sync inside an AES-256-GCM encrypted offline archive. |
| **Private Full Edition (Circuit + Complex All-in-One)** | `StudyReview-Private-Win.exe` | `StudyReview-Private.apk` | **⚠️ Requires an account registered by the administrator to sign in.** Combines the full private Circuit Analysis (764 split problems + protected textbooks & past exams + AI photo grader) and Complex Analysis systems inside a single app with an instant top course switcher. Friends sync progress to their own GitHub Secret Gist or self-hosted D1 in Settings. |

> **Installation Notes**:
> - On Windows, if SmartScreen warns about an unsigned executable, click **More info → Run anyway** (verify integrity against `SHA256SUMS.txt` in the release assets).
> - On Android, allow installing APKs from your browser/file manager; Public and Private editions use distinct application IDs so both can coexist on the same device.

---

## Key Features

1. **Unified Multi-Course Workbench (Extensible Plugin Architecture)**
   - **⚡ Circuit Analysis (Unified 6th-Edition Syllabus)**: Organized strictly by Qiu Guanyuan's *Circuits* (6th Edition: Introduction + 18 Chapters, 122 Sections). Explicitly cross-references 5th-Edition textbook page numbers and edition differences (e.g., Chapter 2 renumbering, 5th-ed §7.10 State Equations moved to 6th-ed §15.8, new 6th-ed §17.7), integrates 369 6th-edition exercise index entries, direct links to `mumuowo.online` chapter/section notes, 47 parametric problem templates, and **14 interactive SVG + waveform Circuit Labs**.
   - **∫ Complex Analysis & Integral Transforms (8 Chapters)**: Chapters 1–6 systematically aligned with university lecture slide structure (§1.1–§6.4: complex numbers & Riemann sphere, Cauchy-Riemann equations & elementary functions, Cauchy's integral formula & harmonic functions, Taylor/Laurent series, residues & real definite integrals, conformal & Möbius mappings), plus Chapters 7–8 (Fourier & Laplace Transforms), totaling 32 guided sections and 24 parametric problem templates.
2. **📷 AI Photo Problem Solver & Knowledge Organizer**
   - Supports mobile camera capture, photo library upload, desktop drag-and-drop, and clipboard screenshot paste (`Ctrl+V`), with automatic client-side image compression.
   - **Defaults to OpenAI / ChatGPT (`gpt-4o`)**, with one-click presets for **Alibaba Cloud Qwen (`dashscope.aliyuncs.com`, direct & stable in Mainland China)**, **Google Gemini**, **DeepSeek**, **Zhipu GLM-4V**, **SiliconFlow**, or any custom OpenAI-compatible endpoint.
   - **Zero-Cost Web Account Workflow**: One-click button copies a structured LaTeX prompt (with current course & chapter context) and opens ChatGPT / Tongyi Qwen / Gemini Web so students can use their own web accounts for free and paste answers back into Study Hub for KaTeX rendering and archiving.
   - **Offline Photo-Only Mode**: Save snapped problem/whiteboard photos directly into your local Mistake Book or Chapter Notes (`IndexedDB`) even without an API key or internet connection.
3. **📖 Local PDF Textbook & Slide Reader**
   - Powered by self-hosted PDF.js. Import your own textbook PDFs, solution manuals, past exams, or slides exported as PDF directly into local `IndexedDB` (never uploaded to any server), with single/dual-page modes, zoom, full-text search, bookmarks, and per-page annotations.
4. **📲 Installable Cross-Platform PWA**
   - **Windows / macOS (Chrome / Edge)**: Click the **Install** icon in the address bar; on macOS Safari, use **File → Add to Dock**.
   - **iPhone / iPad (Safari)**: Tap **Share → Add to Home Screen**.
   - **Android (Chrome / Edge)**: Open menu → **Install App / Add to Home Screen**.

---

## Progress Saving & Dual-Mode Cloud Sync

Study Hub works out-of-the-box with zero sign-up, and offers **two optional cross-device cloud sync modes** with automatic debounced uploads, offline queueing/retry, and optimistic-locking conflict protection (never silently overwrites your progress):

1. **Default: Automatic Local Persistence + JSON Backup**
   - Structured progress, mastery levels, exam scope, practice/mock-exam logs, notes, and text mistakes save automatically to `localStorage`; uploaded photos and imported PDFs stay locally in `IndexedDB`.
   - Use **Settings → Export / Import JSON Backup** anytime to migrate across devices (AI API keys and sync tokens are never included in exported backups).
2. **Cloud Sync Mode 1: GitHub Secret Gist (Recommended & Free for Every Student)**
   - Create a GitHub Personal Access Token with **only the `gist` scope** (`GitHub → Settings → Developer settings → Personal access tokens`).
   - Click the sync button in the top bar (or **Settings → Configure Cloud Sync**), select **GitHub Secret Gist**, and paste your token. Study Hub automatically creates a private (`public: false`) Gist (`study-hub-progress.json`) and syncs automatically across any Mac, Windows, iPhone, or Android device using the same token.
3. **Cloud Sync Mode 2: Custom Cloud Sync API (Cloudflare D1 / Aliyun)**
   - Compatible with any `GET / POST + X-Version + Authorization: Bearer` endpoint.
   - Includes a ready-to-deploy Cloudflare D1 Worker template at [cloudflare/sync-worker.mjs](./cloudflare/sync-worker.mjs) (with CORS allowlisting, constant-time Bearer auth, and `409` optimistic-locking conflict detection). The same protocol can also be hosted on Aliyun Function Compute / ESA.
4. **Privacy Boundary**
   - By default, cloud sync only transmits lightweight progress flags (completed sections/topics, favorites, weak flags, chapter mastery, exam scope). Syncing text notes & mistakes is opt-in.
   - AI API keys, sync tokens, raw photo binaries, and imported PDFs are **never** uploaded to cloud sync.

---

## Frequently Asked Questions & Troubleshooting (FAQ)

### 1. Costs, API Tokens & Cloud Storage Ownership

- **Q: When classmates use AI photo solving, import PDFs, or add subjects, whose API tokens or cloud quota are consumed?**
  - **Always the individual user's own — never the repository owner's (cost to maintainer is \$0).** No API key is embedded in the codebase. Every user enters their own Qwen / OpenAI / Gemini API key (or uses their own free web account) locally in their browser, and requests go directly from their browser to the model provider. GitHub Pages hosting is free for public repositories.
- **Q: Do PDFs, photos, or notes uploaded by other students take up the maintainer's cloud storage?**
  - **No — zero bytes.** Imported PDFs and snapped photos remain strictly inside each user's local browser `IndexedDB`. Custom JSON course imports stay in local `localStorage`. GitHub Gist sync writes only to each user's own private Gist under their own GitHub account.

### 2. Multi-User Collaboration & Adding New Subjects

- **Q: Where do friends submit new subjects or improvements for review? Can they overwrite the live site directly?**
  - Only the repository owner can push directly to `main`. Friends contribute safely via standard **GitHub Fork + Pull Request (PR)** review:
    1. Click **Fork** on https://github.com/ChenMingrui7978/study-hub.
    2. Copy [courses/_template.js](./courses/_template.js) to `courses/<subject-id>.js` and register it in `index.html` and `sw.js`.
    3. Open a **Pull Request** for maintainer review.
    4. Once the maintainer reviews and clicks **Merge**, GitHub Pages automatically updates the same live URL within ~30 seconds for everyone.
- **Q: Can contributors upload textbook PDFs or original lecture `.pptx` files to the public repository?**
  - **No — strictly prohibited.** Uploading copyrighted textbooks or instructor slides to a public repository risks DMCA takedowns and bloats the repository (GitHub enforces a 100 MB file limit and 1 GB Pages limit, degrading load speed in Mainland China). Commit only lightweight, original structured study modules (`courses/*.js`, typically 10–100 KB each). Share copyrighted PDFs/PPTs privately and let each student import them locally in **Local PDF Reader**.
- **Q: Can someone try a custom subject without using Git?**
  - Yes. Go to **Settings → Course Extension**, download the starter JSON template, fill it out, and click **Import Custom Course JSON** to activate it immediately in your browser.

### 3. Mainland China Access & AI Model Troubleshooting

- **Q: Which AI models work reliably in Mainland China without a proxy?**
  - **Alibaba Cloud Qwen (`qwen-vl-max` / `qwen-vl-plus` via `https://dashscope.aliyuncs.com/compatible-mode/v1`)** is recommended first, along with **Zhipu GLM-4V**, **SiliconFlow**, and **DeepSeek** (text-only). All have been verified for direct browser CORS access. OpenAI and Google Gemini require a network route that can reach their endpoints.
- **Q: Common AI error messages and fixes**
  - `HTTP 401`: Invalid API key, stray whitespace, or expired token.
  - `HTTP 402 / 429`: Insufficient balance or rate limit exceeded on your provider account.
  - `HTTP 400 / image not supported`: You attached an image while using a text-only model (e.g., `deepseek-chat`). Switch to a vision model (`qwen-vl-max`, `gpt-4o`, `gemini-2.5-flash`, `glm-4v-plus`).
  - `Failed to fetch` / CORS error: Endpoint unreachable on current network or custom proxy lacks CORS headers. Switch to a direct Mainland China preset or use the free **Web Account** workflow.
  - **Accuracy note**: Always verify AI-parsed circuit topologies and math derivations manually when photos are blurry or complex.
- **Q: What if GitHub Pages loads slowly occasionally in Mainland China?**
  - Install Study Hub as a PWA after the first load so the Service Worker serves the entire app shell offline. You can also deploy a mirror on **Aliyun ESA Pages / Aliyun OSS** (see [DEPLOYMENT.md](./DEPLOYMENT.md)) or run locally with `node server.mjs`.

### 4. PWA Updates, iOS/macOS Behavior, PDFs & Sync Conflicts

- **Q: Does the URL change after an update? How do installed mobile/desktop PWAs update?**
  - **The URL never changes** (always https://chenmingrui7978.github.io/study-hub/). Reload the page (or close and reopen the installed Home Screen app) to pick up the latest Service Worker cache — **all local progress and notes remain intact**.
- **Q: Why does iOS Safari disable offline caching on `http://192.168.x.x` during LAN testing?**
  - iOS Safari restricts Service Workers to **HTTPS** (or `localhost`). Always test PWA installation, offline mode, and camera capture on the live HTTPS URL.
- **Q: How do I prevent iOS Safari from purging local study data after prolonged inactivity?**
  - iOS Safari may evict script-writable storage for regular web tabs unused for 7+ days. Always: (1) **Add to Home Screen** as a standalone PWA, and (2) enable **GitHub Secret Gist sync** or periodically export a JSON backup.
- **Q: Avoid Private / Incognito Browsing**
  - Closing a private window immediately erases all `localStorage` and `IndexedDB` progress, notes, photos, and imported PDFs.
- **Q: PDF search finds nothing, or `.pptx` cannot be imported?**
  - Export `.pptx` slides to `.pdf` in PowerPoint / WPS / Keynote before importing.
  - Scanned image-only PDFs lack a selectable text layer; run OCR first or screenshot pages into **AI Photo Solver**.
- **Q: What does the `⚠️ Progress Conflict` alert mean?**
  - Two devices modified progress before syncing. Export a JSON backup first, then click the conflict badge and choose either **Keep Local** or **Use Cloud** — Study Hub will never silently overwrite your records.
- **Q: Using a shared/public computer?**
  - Click **Clear Local Key** in AI Settings, **Clear Sync Credentials** in Cloud Sync, and clear browser site data when finished.

---

## Local Development

No build step or `npm install` required — just Node.js (≥ 18):

```bash
node server.mjs
# Open http://127.0.0.1:4173/
# Share over local Wi-Fi for phone/tablet preview:
HOST=0.0.0.0 PORT=4173 node server.mjs
```

## Privacy & Copyright

- This public repository contains **no** copyrighted PDFs, raw PPT binaries, or personal study logs.
- AI API keys and cloud sync tokens stay exclusively in your local browser `localStorage` and are never included in exported backups or transmitted to any third-party relay.
