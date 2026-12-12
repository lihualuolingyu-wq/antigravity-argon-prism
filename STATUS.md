# 当前状态

版本：1.0.0。首版已发布至 GitHub（`lihualuolingyu-wq/antigravity-argon-prism`，tag `v1.0.0`）。

## 已完成

- 2026-12-13：同步 Antigravity `2.40.0` 输入框底栏模型选择按钮（`model-selector-trigger`）与权限模式按钮（`permissions-selector-trigger`）文字上下裁剪修复（移除 `:has()` 保持 300Hz 安全，通过 `line-height: 1.4`、`text-box-trim: none` 与 `overflow-x: clip; overflow-y: visible` 修复中文与英文升降部被切）；脱敏后的 overlay 与 preset 均为 `10676` 字节、纯 LF，SHA-256（`72bfefbc458730efe620a10153bf5664b74a2290ecebdade1ccd8512df59daa4`）与 `manifest.json` 一致，`custom.css` diff 还原逐字节一致，其余 27 段 diff 零改动，同步更新完美备份目录。
- 2026-12-13: Synced Antigravity `2.40.0` composer footer label vertical-clipping fix (`model-selector-trigger` & `permissions-selector-trigger`, 300Hz-safe without `:has()`) across sanitized `custom.css` overlay/preset (`10676` B, pure LF), `manifest.json`, `changes.patch` (byte-verified round trip, other 27 diffs unchanged), and perfect backup.
- 2026-12-10：升级基准至 **Obsidian Prism `v1.0.9` 正式版**（`f7568ce`），完整保留官方 Antigravity `2.39.0` 兼容修复（周配额、分叉横幅、侧边栏置顶区等），新增 `src/channels/builders-ch18-ch19.cjs` 压缩与 `dock-shell.js` 空安全兜底，28 个文件全部补齐官方 `v1.0.9` 原版基线 SHA-256 与统一 diff；用户已在 Antigravity `2.39.0` 实机验收满意。
- Upgraded target baseline to **Obsidian Prism `v1.0.9` stable** (`f7568ce`) with full Antigravity `2.39.0` compatibility across all 28 files (all baseline-backed in `manifest.json` & `changes.patch`). User-verified live in Antigravity `2.39.0`.
- 2026-12-09：同步浅色壁纸顶部非图标操作按钮（如「重启以更新 →」）的柔和浅蓝毛玻璃胶囊与 `#1D4ED8` 文字，解决白底白字隐身；深色模式与其他顶部图标零改动。用户已在 Antigravity 实机验收通过，本次同步仅做代码脱敏与自动校验。
- Light wallpaper non-icon topbar actions use soft blue frosted pills and `#1D4ED8` text; dark mode and other topbar icons are unchanged. User-approved in Antigravity; this sync covers sanitized CSS, manifest, diff and automated verification.
- CSS 校验通过：脱敏后的 overlay 与 preset 均为 9671 字节、纯 LF，SHA-256（`707945a95d9c7660499e2264f28beba620800c3d15bd987f46db3d0748fdb27f`）与 manifest 一致；`custom.css` diff 应用于基线（`core.autocrlf=false`）后逐字节还原新版；其余 23 个 diff 段与上一提交逐字节一致。
- 2026-12-09：浅色实机图 `docs/assets/light-preview.png`（2560×1392）已落盘，与 `argon-studio.png` 按顺序展示；中英文说明同步，仅展示这两张图。
- 首页视频壁纸模式鼠标唤醒底光已按用户实测版本同步 overlay、完美备份、manifest 与 diff；静置 1.2 秒自动休眠。
- 字节校验：两份 JS 与暂存源精确一致，manifest 哈希一致；原版 + 新 patch 按既有 CRLF 格式还原后等于新版；其他 23 个 diff 段字节不变；暂存文件已清理。

- 2026-12-09 本次同步最新测试：`npm.cmd test`，15 项通过，0 失败，0 跳过。
- Latest verification: 15 passed, 0 failed, 0 skipped; sanitization, manifest/hash checks, installer round trips and local studio tests all passed.

- 27 文件 overlay 脱敏，24 个原版基线 SHA-256，公开视觉规格及差异补丁。
- 安装/检查/还原 CLI，版本保护、冲突保护、独立备份和配置深合并。
- 精简外观与壁纸预设；保留用户配置和媒体选择。
- 跨平台浏览器/FFmpeg 探测，工坊环境接口与提示，项目内视频输出。
- 中文/英文 README、迁移提示词、上游 PR 方案、署名与分目录协议。
- 两份上游 LICENSE 字节哈希验证一致；临时参考目录已删除。
- 测试覆盖：脱敏、协议、哈希、dry-run、27 文件安装、配置保留、守护卡片、
  字节级还原、版本拒绝、重复安装、冲突、媒体覆盖、HTTP 接口及 Canvas 绘制逻辑。

## 后续演进方向

1. 在 macOS/Linux 实测环境探测与安装流程；当前自动测试实际运行平台是 Windows。
2. 跟进 Obsidian Prism 新版本升级时，同步校验并刷新 `prism-patch/` 与 `AI-MIGRATE.md`。
3. 视反馈整理并提交上游 PR（详见 `docs/UPSTREAM-PR-ROADMAP.md`）。

## 注意

- `presets/custom.css` 是 GPL overlay 的副本，不因目录名改成 MIT。
- Studio 及其衍生艺术内容仅限非商业使用；原创安装代码独立采用 MIT。
- 自动测试使用项目内临时模拟目录，不修改真实插件安装；测试产物自动清理。
- 当前 PowerShell 执行策略阻止 npm.ps1；可使用 npm.cmd，或在 cmd.exe 运行 npm。
- 首页鼠标唤醒效果由用户在 Antigravity 实测通过；本次仅同步与自动校验，未重新验证宿主画面、真实视频烘焙或 FPS。

- `extras/context-guard-dark-fix/` 仅含纯原创 MIT 精准补丁及说明，不分发 context-guard 原代码。
- Original MIT targeted patcher only; no upstream context-guard code distributed.
- `prism-patch/`、`presets/custom.css` 保留 GPL-3.0-only；`argon-studio/` 保留 CC BY-NC 4.0，署名 `ricedebucat-glitch/h5-wallpapers`。
