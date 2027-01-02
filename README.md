# Antigravity Argon Prism

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D22-green)
![Prism](https://img.shields.io/badge/Prism-1.1.7--beta.2-purple)
![Licenses](https://img.shields.io/badge/license-GPL--3.0%20%2F%20CC--BY--NC--4.0%20%2F%20MIT-orange)

**简体中文** · [English](README.en.md)

为 Antigravity 的 Obsidian Prism 提供双主题视频壁纸、通透毛玻璃与 Argon 本地壁纸工坊。
安装工具零 npm 依赖，支持 Windows、macOS 和 Linux；补丁固定面向 `1.1.7-beta.2`（适配 Antigravity `2.43.1`）。
包含非商业授权的艺术素材，整仓不能视作 MIT 或无限制商用的软件包。

## 实机预览

### 浅色模式实机主界面

![浅色模式实机预览](docs/assets/light-preview.png)

### Argon 实时调参工坊

![Argon 实时调参工坊预览](docs/assets/argon-studio.png)

套件支持深/浅双主题自由切换与独立壁纸槽位；当前随附 Neon 壁纸预设面向浅色主题设计，深色模式可在工坊或 Prism 面板自由搭配深色底布/壁纸。

截图尺寸与取景建议见 [预览图说明](docs/assets/README.md)。

## 核心视觉特性

| 项目 | 基线行为 / 定制前 | 本套件目标 |
| --- | --- | --- |
| 视频壁纸主题 | 壁纸路径存在深色绑定 | 深浅主题可自由切换，独立槽位 |
| 浅色输入框 | Mica 限制真实模糊 | 单层白色毛玻璃、双层加粗流光 |
| 强调色 | 部分元素仍跟随壁纸 | 光标、焦点光晕与流光统一联动 |
| 壁纸通透度 | 顶部淡出、灰雾和叠层 | 底布跟随主题底色，透明度可至 1.0，移除顶部模糊淡出 |
| 首页环境光效 | 开启视频壁纸时整块隐藏 | 保留首页环境底光并联动壁纸取色，仅屏蔽冲突波纹层 |
| 模型菜单与推理滑条 | 壁纸模式下底部有白条、卡片易透字、弹出卡顿 | 去白条柔化边缘、高遮盖不透字磨砂、滑条弹出零回流去重 |
| Context Guard | 部分深色 iframe 出现白角 | 纯原创 MIT 精准补丁，按需注入 color-scheme 同步修复 |

详细规格与 7 个核心定制文件职责见 [SPEC](prism-patch/SPEC.md)。这是定制目标，最终效果需宿主实机复核。

## 3 步快速上手

1. 安装 Node.js 22+ 与 [Obsidian Prism v1.1.7-beta.2](https://github.com/RMvdesi/obsidian-prism)。下载并解压本仓库，在仓库目录运行 `npm run check`。
2. 关闭 Antigravity，运行 `npm run apply -- --dry-run` 查看清单，再运行 `npm run apply` 确认安装。Windows 可双击 `一键安装外观.cmd`。
3. 重启 Antigravity；运行 `npm run studio` 或双击 `启动Argon壁纸工坊.cmd`，打开控制台地址，渲染壁纸后在 Prism 壁纸面板选文件。

不需要 `npm install`。还原：`npm run restore` 或双击 `一键还原外观.cmd`；默认恢复最新快照。

```sh
npm run check -- --json
npm run apply -- --yes --with-context-guard
npm run apply -- --yes --wallpaper /path/to/your-video.webm
npm run restore -- --list
npm run restore -- --snapshot argon-prism-suite-YYYYMMDD-HHmmss --dry-run
npm test
```

`--yes` 自动确认主补丁；可选守护卡片只有明确 `--with-context-guard` 才自动启用。
`--no-context-guard` 跳过。配置默认位于主目录 `.gemini/config`，可设置
`ANTIGRAVITY_CONFIG_DIR` 指向隔离安装。脚本深合并外观键，保留语言、快捷键、凭据
与已有媒体选择；显式 `--wallpaper` 替换媒体路径，无路径时可关联 `outputs/` 中的视频。
备份保存在插件 `.backups/argon-prism-suite-*`，记录所有原有文件及新增文件。
还原逐字节恢复并删除原本不存在的文件；之后的手动修改也会回退，请先留存。

## 双轨版本兼容

同版且哈希匹配：安全安装轨道；已应用套件可重复安装，每次独立备份。
版本不同：默认拒绝写入并退出码 2；核心文件改动或缺失也中止。
3 个辅助文件没有原版基线，仅能备份后覆盖，建议先审查。
新版使用 [AI-MIGRATE.md](AI-MIGRATE.md) 的完整提示词按功能融合。
`--force` 只绕过版本/冲突保护，不执行智能迁移。建议在 Prism 设置关闭自动更新。

## 本地渲染

[Argon 工坊说明](argon-studio/README.md) 介绍调参和 CSS 同步。
预览只需 Node；导出需要 FFmpeg 和 Chromium 内核浏览器，导出面板会提示安装命令。
生成固定 16 秒循环，支持 1080p/1440p/2160p、30/60fps；WebM 保留 VP9 Alpha，
MP4 合成主题背景，文件保存在 `argon-studio/outputs/` 且不提交 Git。

```sh
npm run bake -- --format webm --resolution 1440p --fps 60
```

工坊默认同步主目录下 Prism 的 CSS；自定义位置使用 `ANTIGRAVITY_PRISM_CSS`。
使用 `ARGON_CHROME` 指定浏览器，`ARGON_STUDIO_PORT` 指定服务端口。

## 目录

```text
prism-patch/   GPL overlay、7 文件 diff、SHA-256 manifest、视觉规格
presets/       精简外观配置、脱敏壁纸参数、同源 CSS
scripts/       环境检查、安装、备份与还原
argon-studio/  工坊服务、Canvas 引擎、视频烘焙、outputs/
extras/        可选 Context Guard 修复
test/          隔离安装与工坊测试
docs/          上游 PR 拆分与截图规范
```

## 致谢与协议

感谢 **RMvdesi 及贡献者** 的 [obsidian-prism](https://github.com/RMvdesi/obsidian-prism)
与 **ricedebucat-glitch 及贡献者** 的 [h5-wallpapers / argon-gemini](https://github.com/ricedebucat-glitch/h5-wallpapers)。
修改摘要、作者和来源见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。本套件不代表上游背书。

| 范围 | 协议 |
| --- | --- |
| `prism-patch/` | [GPL-3.0-only](prism-patch/LICENSE) |
| `argon-studio/` 及衍生作品 | [CC BY-NC 4.0](argon-studio/LICENSE)，仅限非商业 |
| `scripts/`、原创 `presets/`、`extras/` 新增修复、`docs/`、测试及根文档 | [MIT](LICENSE) |
| `presets/custom.css` | 复制的 Prism 衍生 CSS 保留 GPL-3.0-only |

`extras/context-guard-dark-fix/` 仅包含纯原创 MIT 精准补丁脚本及说明，不分发
context-guard 任何原代码。锚点不匹配时中止；已打补丁时跳过重复写入。
当前自动测试验证行为和绘制命令，
不证明三平台实机视觉、真实 WebM 透明度或渲染性能。
