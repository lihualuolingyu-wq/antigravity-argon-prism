# 新版融合 / Migration to a newer Prism

同版轨道：`1.0.9-beta.6` 且核心文件匹配基线或本套件哈希时，用 `npm run apply`。
新版轨道：版本不符默认退出码 2；先融合再测试。`--force` 仅跳过保护，不会自动适配新版。

## 复制给 Antigravity / Codex

```text
请将 antigravity-argon-prism 的视觉规格融合到我当前的 obsidian-prism。
先读 AI-MIGRATE.md、prism-patch/SPEC.md、manifest.json 与 changes.patch。
确认实际插件版本和目录，先列出冲突，备份所有拟修改文件与外部壁纸配置，
记录原本不存在的文件。不要覆盖整个旧版 overlay 或 package.json。
按双主题视频壁纸、浅色强调色联动、可选毛玻璃及顶部淡出三组逐项移植；
保留新版 API、修复、安全检查、用户语言、快捷键、密钥和自选媒体路径。
24 个文件有原版哈希与 diff；3 个辅助文件没有原版，必须单独审查。
先在隔离副本修改，说明每个冲突的解决方式，再运行测试与实机验收。
验证壁纸开关、深浅切换、取色开关与五种强调色、输入框/光标/流光同步、
工坊 CSS 同步、视频透明度及还原。不要自动发布或升级其他插件。
最终提供修改清单、测试证据、剩余风险和可执行的回退步骤。
```

## 合并原则与验收

1. 取得新版本原始源码、当前安装副本和本套件；记录版本与哈希。
2. 按功能理解 diff，在新版本对应模块中实现，保留上游新增逻辑。
3. 深合并配置；不复制个人配置全文。备份后再写入，失败即回滚。
4. 自动测试验证配置保留、幂等安装、冲突拒绝、逐字节还原。
5. 实机检查深/浅 × 壁纸开/关；follow/cobalt/iris/amber/mono × 取色开/关。
6. 验证单层毛玻璃、双层流光、顶部无灰带、输入与滚动正常；可选卡片无白角。
7. 工坊预览、CSS 实时同步、WebM alpha、MP4 背景与循环接缝均需复核。
8. 审核新 diff 后，更新 targetVersion 和基线哈希；不能仅改版本号绕过保护。

## English

The exact-version track accepts only `1.0.9-beta.6` with baseline or suite hashes.
Other versions exit with code 2. `--force` bypasses checks; it does not migrate code.

Copy this complete prompt:

```text
Adapt antigravity-argon-prism to my current obsidian-prism installation.
Read AI-MIGRATE.md, prism-patch/SPEC.md, manifest.json and changes.patch first.
Identify the installed version and location. List conflicts and back up every
planned target, including external wallpaper config and originally absent files.
Do not copy the old overlay wholesale or replace the plugin package.json.
Port features separately: dual-theme video wallpaper, linked light-theme accents,
and optional frosted surfaces/top fade. Preserve new APIs, fixes and safeguards.
Keep user language, shortcuts, credentials and media selections intact.
There are 24 baseline-backed diff files and 3 auxiliary files without baselines;
review those three individually. Work in an isolated copy and explain conflicts.
Test wallpaper on/off, light/dark switching, sampling on/off and all five accent
choices; verify composer, caret and rim synchronization, studio CSS sync,
video alpha and byte-exact restore. Do not publish or update other plugins.
Deliver the change list, test evidence, remaining risks and executable rollback.
```

Merge against the new original source, retaining its behavior. Deep-merge only
appearance settings. Validate config preservation, conflict refusal, repeat apply
and restore automatically; verify the complete visual matrix in Antigravity.
Check WebM alpha, MP4 compositing and loop seams in a real render. Update version
and baseline hashes only after reviewing and testing the adapted patch.
