# Argon Prism 视觉规格

目标：obsidian-prism v1.1.7-beta.2（适配 Antigravity `2.43.1`）。这是验收目标；最终宿主画面需实机复核。

## 核心定制效果（目标规格）

1. **开启视频壁纸时自由切换浅色 / 深色主题（双主题壁纸）**
   - 取消开启壁纸时强制锁死深色模式的限制，顶部主题开关与棱镜控制坞明暗模式均可实时互切，无深色残留、不破坏深色模式原有表现。
   - 浅色壁纸通过 `html[data-ag-wp-live="light"]` 走独立白底玻璃与深石板墨色（`#0F172A` / `#334155`）体系，深色壁纸保持 `html[data-ag-wp-live="dark"]` 原貌。

2. **白色壁纸输入框：工坊同款单层纯白毛玻璃 + 双层加粗强流光**
   - `vendor/wallpaper/optics-css-stages.js`（`WP_MICA_ALL`）：将 `.surface-composer-card` 移出视频壁纸 Mica 禁用 `backdrop-filter` 的列表，彻底解锁浅色视频壁纸下输入框的真实实时毛玻璃模糊（深色模式 `WP_MICA_D` 独立保留，不受影响）。
   - `vendor/wallpaper/optics-css-surfaces.js`（`WP_L4`）与 `custom.css`：浅色壁纸下输入框使用与 Argon 工坊一致的**单层纯白毛玻璃**（`rgb(255 255 255 / var(--argon-composer-alpha, .52))` + `blur(16px) saturate(140%)` + 顶部冰白内高光），不再绑定「跟随壁纸取色」开关，且直接联动工坊「输入框透明度」滑块（当前同步值 `0.45`）。
   - `prism-rim-canvas.js`（`!dark && wpA` 分支）：浅色壁纸下始终绘制双层加粗流光（`4.0 * dpr` 外晕 + `1.85 * dpr` 内核），不因关闭「跟随壁纸取色」或切换「强调色倾向」而退化为细单线。

3. **「强调色倾向」全联动（不依赖关闭取色）**
   - `prism-rim-canvas.js`：浅色模式下手动选择 `cobalt` / `iris` / `amber` / `mono` 时，跳过壁纸色 `wpSpec`，直接使用对应强调色流光色板；选回 `follow` 时，开取色用壁纸色、关取色用默认彩色棱镜流光。
   - `vendor/wallpaper/optics-css-surfaces.js`：通过 `--ag-l-acc` / `--ag-l-acc2` / `--ag-l-caret` 联动输入框聚焦光晕与打字光标颜色：
     - `follow`（关取色）与 `cobalt`（钴蓝）：打字光标为清透亮冰蓝 `#8CCAF9`（带柔和外发光 `0 0 10px / 0 0 4px`）；
     - `iris` / `amber` / `mono`：光标与聚焦光晕同步切换为 `#7C3AED` / `#D97706` / `#475569`；
     - `follow`（开取色）：同步壁纸自动取色 `G0`。

4. **浅色壁纸通透度对齐工坊 & 顶部模糊淡出带移除**
   - `custom.css`：
     - 放开并默认启用 `--argon-wp-opacity: 1`、`--argon-wp-veil: 0`；浅色壁纸底布跟随主题 `--body-background`（自动兼容 Crystal / Alabaster），关掉多余的灰白全屏遮罩（改由 `--argon-wp-veil` 接管）、灰噪点 `.ag-prism-wp-grain`、晕染 `.ag-prism-wp-ambient` 及首页/清晰对话区雾面层；
     - **深色与浅色模式统一移除顶部模糊淡出带**：彻底隐藏 `[data-main-content-header="true"]::before` 与首页顶部 96px 淡出阴影条，并将清晰对话页的 `-40px` 上移穿入偏移及配套 `40px` 边距补偿还原为正常分界。
   - `argon-studio/`（`config.mjs`、`public/studio.js`）：将工坊前后端 `--argon-wp-opacity` 上限由 `0.85` 放开至 `1.0`。

5. **开启视频壁纸时保留首页环境光效**
   - `home-ripple-host.js`、`vendor/wallpaper/optics-css.js`、`vendor/wallpaper/optics-css-stages.js`、`vendor/wallpaper/wallpaper-client.js`：允许开启视频壁纸时继续在首页渲染环境底光并匹配壁纸取色调色板（仅隐藏对话区波纹宿主与波纹画布，不与壁纸冲突）。首页在视频壁纸模式下移动鼠标亦可唤醒底光流动，静置 1.2 秒后照常自动休眠省电。

6. **上下文守护卡片深夜模式白角修复（可选）**
   - `extras/context-guard-dark-fix/patch.mjs`（纯原创 MIT 精准补丁，不分发原插件源码）：在 `<agent-embed>` 警告卡片 HTML 中原位补充 `<meta name="color-scheme" content="dark light" />`、自适应 `color-scheme` 样式与实时同步脚本，并去掉 `.wrap` 上下 `2px` 缝隙，解决深色模式下 Chromium 因 `iframe` `color-scheme` 不匹配强制铺白底导致的四角露白瑕疵。

8. **2026-12-29：升级基准至 Obsidian Prism `v1.1.7-beta.2`（适配 Antigravity `2.43.1`）**
   - 将 5 个核心定制文件（`custom.css` + 首页底光 4 文件）定向融合升级至 Obsidian Prism `v1.1.7-beta.2`（保留上游新增的 `[data-plugin-theme-wallpaper]` 选择器与新版压缩重构），用户已在 Antigravity `2.43.1` 实机验收通过。
   - `custom.css` 新增针对「设置 → 模型 → API 密钥」区块的修复规则：移除 `native-skin` 误施加在 `[data-testid="api-keys-section"]` 上的外层零边距白框，并移除该区块内 `<input>` 嵌套双框与多余内聚焦环。
   - Upgraded target baseline to Obsidian Prism `v1.1.7-beta.2` (verified on Antigravity `2.43.1`), re-merging the 4-file home bottom aura patch on top of upstream changes and adding a `custom.css` fix for the Settings > Models > API Keys outer card wrapper & nested input double-box.

9. **2027-01-03：模型菜单底部去白条、高遮盖不透字磨砂与推理滑条弹出性能优化（7 文件补丁）**
   - `custom.css`：壁纸模式下移除模型菜单底部不透明原生渐变白条（改为 `mask-image` 柔化边缘），关闭模型弹窗与条目多余的入场慢动画，并采用高遮盖磨砂卡片（深色 `0.94` / 浅色 `0.96` + `blur(14px)`），彻底消除背后文字透出。
   - `vendor/effort-slider/model-sync-helper.js`：`isPanelOpenCandidate` 先判空文本再按需测 `getBoundingClientRect()`，消除菜单弹出瞬间的强制同步回流。
   - `vendor/effort-slider/upstream-client.js`：滑条启用后保持 `html[data-ces-slider-ready="1"]` 常驻（仅在关闭/卸载时移除）避免全窗口样式重算；单次 `scan()` 内缓存复用节点与状态，抑制挂载与刷新重入级联，100% 保留星尘、流光、刻度、配色与记忆功能。
   - Removed the opaque white bottom gradient strip on the model selector panel under wallpaper mode (replacing it with soft `mask-image` feathering), disabled sluggish enter transitions, restored high-opacity frosted cards to prevent bleed-through, and eliminated forced reflows / root attribute churn in `vendor/effort-slider` while keeping all visual effects intact.

10. **历史记录（2026-12-19 `v1.1.0-beta.6` & 2026-12-10 `v1.0.9`）**
   - `v1.1.0-beta.6`（`716cf90`，适配 Antigravity `2.42.0`）5 文件精简版保存在 Git 历史（commit `da78b75`）中。
   - 旧版 `v1.0.9` 正式版（`f7568ce`）28 文件移植保存在 Git 历史（commit `05bef07`）中。

7. **2026-12-09：浅色壁纸顶部操作按钮可读性**
   - 非图标操作按钮（如「重启以更新 →」）改为柔和浅蓝毛玻璃胶囊，文字为 `#1D4ED8`，解决白底白字隐身问题；深色模式与其他顶部图标零改动。用户已在 Antigravity 实机验收通过；本次未重复宿主视觉验收。
   - Light wallpaper non-icon topbar actions (e.g. “Restart to Update →”) use soft blue frosted pills with `#1D4ED8` text, fixing white-on-white invisibility. Dark mode and other topbar icons are unchanged. User-approved in Antigravity; host visuals were not rechecked in this sync.

---


## 文件职责

| 文件 | 职责 | 基线 |
| --- | --- | --- |
| `custom.css` | 构图、浅色毛玻璃（×8 提权）、顶部去淡出、浅蓝胶囊、底栏文字防裁剪、模型下拉去白条/不透字磨砂与 API 密钥栏双框修复 | 有 |
| `home-ripple-host.js` | 视频壁纸下放行首页底光、壁纸取色调色盘、鼠标唤醒与 1.2s 休眠 | 有 |
| `vendor/wallpaper/optics-css.js` | 壁纸 L1 仅屏蔽对话页涟漪宿主与涟漪画布 | 有 |
| `vendor/wallpaper/optics-css-stages.js` | 首页底光接入开关/欣赏/偷看模式联动隐藏，移除 `.ag-cs-brand-glow` 无条件隐藏 | 有 |
| `vendor/wallpaper/wallpaper-client.js` | 壁纸 L0 仅屏蔽对话页涟漪宿主与涟漪画布 | 有 |
| `vendor/effort-slider/model-sync-helper.js` | 调整弹窗候选判空顺序，消除模型菜单弹出瞬间的强制同步回流 | 有 |
| `vendor/effort-slider/upstream-client.js` | 常驻 `data-ces-slider-ready` 根属性、单次 `scan()` 复用与重入抑制，优化菜单弹出速度 | 有 |

`manifest.json` 记录原始字节 SHA-256；换行转换也会产生冲突。不要把本套件的 package.json 覆盖到插件。
