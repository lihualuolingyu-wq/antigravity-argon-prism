# Context Guard 深色白角修复 / Dark-corner fix

本目录仅包含纯原创 MIT 精准补丁脚本及说明，不分发 context-guard 任何原代码。
Original MIT targeted patcher only; no original context-guard code is distributed.

加入 color-scheme meta、深浅主题 CSS、零 padding 和实时主题同步。
Adds color-scheme metadata, light/dark CSS, zero padding and live theme synchronization.

自动 / Installer: `npm run apply -- --yes --with-context-guard`。
仅在本机插件脚本存在时应用；`--no-context-guard` 跳过，单独 `--yes` 不启用。
Only an existing local script is patched; `--yes` alone does not enable the fix.
`npm run restore` 从安装快照逐字节还原 / restores original bytes from the installer snapshot.

单独运行 / Standalone (先关闭宿主 / close the host first):

```sh
node extras/context-guard-dark-fix/patch.mjs /path/to/context_guard.py
```

CLI 在目标旁创建唯一 `.bak` 备份后写入；手动还原此备份。原插件仍需要 Python。
The CLI creates an adjacent `.bak` before writing; restore it manually. The plugin still needs Python.

缺失、重复或顺序异常的核心锚点会报错，原文件不写入。已打补丁时跳过重复写入。
Missing, ambiguous or out-of-order core anchors fail without writing; already patched scripts are skipped.

API: `patchContextGuard(source)` returns `{ changed, content }` without filesystem writes.
重启后检查深浅主题卡片；自动测试不代替宿主视觉验证。
Check both themes after restart; automated tests do not establish host visual correctness.
