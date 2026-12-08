# Argon 壁纸工坊 / Wallpaper Studio

基于 [ricedebucat-glitch/h5-wallpapers](https://github.com/ricedebucat-glitch/h5-wallpapers)
的 argon-gemini，由原作者及贡献者创作。目录采用 **CC BY-NC 4.0，仅限非商业使用**，
完整协议见 [LICENSE](LICENSE)。本套件增加本地调参、CSS 同步与透明视频导出。

需要 Node.js 22+；预览不需要 FFmpeg。导出需要 FFmpeg 及 Chrome、Edge、Chromium
或 Brave。运行根目录 `npm run studio`，打开控制台地址（默认 127.0.0.1:47820，
占用时递增）。服务仅监听回环地址。导出区提示缺失依赖及安装命令。

调整构图位置、缩放、主题、角色浮动、HUD、透明背景及羽化；保存参数写入本目录
`preset.json`。CSS 控件会更新 Prism `custom.css` 中 `ARGON-STUDIO-VARS` 标记块。
默认定位用户主目录下 `.gemini/config/plugins/obsidian-prism/custom.css`；可用
`ANTIGRAVITY_PRISM_CSS` 指定其他 CSS 文件。修改立即写入，请先用套件安装建立备份。
`ANTIGRAVITY_CONFIG_DIR` 只控制安装脚本；自定义工坊 CSS 路径需单独设置前述变量。

```sh
npm run bake -- --format webm --fps 60 --resolution 1440p
npm run bake -- --format mp4 --fps 30 --resolution 1080p
```

每次导出固定 16 秒；分辨率支持 1080p/1440p/2160p，帧率 30/60。
CLI 默认 1080p，网页默认 1440p。WebM 使用 VP9 Alpha，MP4 使用 H.264 并合成
所选主题背景。输出在 `outputs/`，同名成功导出会替换旧视频，请自行另存重要版本。
MP4 默认文件名保留历史 `60fps` 后缀，实际帧率以 `--fps` 为准。
`--preset` 和 `--out` 接受工坊目录内的路径；`ARGON_CHROME` 可指定浏览器可执行文件。

环境安装命令：Windows `winget install Gyan.FFmpeg` / `winget install Google.Chrome`；
macOS `brew install ffmpeg` / `brew install --cask google-chrome`；
Debian/Ubuntu `sudo apt install ffmpeg` / `sudo apt install chromium`。
其他 Linux 发行版使用其软件包管理器，或设置 `ARGON_CHROME`。

`GET /api/env` 返回环境状态；`ARGON_STUDIO_LOCAL_ONLY=1` 禁用外部 CSS 访问与烘焙，
供测试使用。`ARGON_STUDIO_PORT=0` 选择空闲端口。
`node argon-studio/test-server.mjs` 和 `node argon-studio/test-engine.mjs` 可独立执行。
绘制命令测试不等于浏览器像素验证；透明度与循环接缝应检查实际导出的视频。

English: run `npm run studio`, open the printed loopback URL, edit/save controls,
and export locally. Node 22+ is required; FFmpeg and a Chromium browser are needed
only for baking. Outputs stay in `outputs/`. WebM preserves alpha; MP4 composites
the selected theme. CSS synchronization writes the marked block in the installed
Prism CSS, configurable through `ANTIGRAVITY_PRISM_CSS`. Studio derivatives and
artwork remain noncommercial under CC BY-NC 4.0.
