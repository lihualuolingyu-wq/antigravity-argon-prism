# Antigravity Argon Prism

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D22-green)
![Prism](https://img.shields.io/badge/Prism-1.1.7--beta.2-purple)
![Licenses](https://img.shields.io/badge/license-GPL--3.0%20%2F%20CC--BY--NC--4.0%20%2F%20MIT-orange)

[简体中文](README.md) · **English**

Dual-theme video wallpaper, clear frosted surfaces and a local Argon wallpaper
studio for Antigravity's Obsidian Prism. Zero npm dependencies; installer code
supports Windows, macOS and Linux. The patch targets `1.1.7-beta.2` (verified on Antigravity `2.43.1`) exactly.
This distribution contains noncommercial artwork and is not an MIT-only package.

## Previews

### Light theme host preview

![Light theme host preview](docs/assets/light-preview.png)

### Argon Wallpaper Studio

![Argon Wallpaper Studio preview](docs/assets/argon-studio.png)

The suite supports free light/dark theme switching and independent wallpaper slots; the included Neon preset is designed for the light theme, while dark-mode backgrounds and wallpapers can be customized in the Studio or Prism panel.

See [image guidelines](docs/assets/README.md) for framing and resolution tips.

## Visual features

| Area | Baseline / before customization | Suite target |
| --- | --- | --- |
| Video wallpaper | Dark-theme coupling | Free light/dark switching, independent slots |
| Light composer | Mica restrictions on blur | Single white glass layer, thicker dual rim |
| Accent selection | Some elements follow wallpaper | Synchronized caret, focus glow and rim |
| Wallpaper clarity | Top fade, haze and stacked layers | Theme-matched canvas, opacity up to 1.0, no top blur band |
| Home ambient glow | Hidden while video wallpaper is on | Keeps home-screen bottom glow synced with wallpaper palette |
| Model menu & effort slider | White bottom fade strip, bleed-through glass & sluggish popup | Soft mask fade, high-opacity frost, zero-reflow effort slider |
| Context Guard | White iframe corners in some dark views | Optional original MIT surgical color-scheme patcher |

[SPEC](prism-patch/SPEC.md) describes the visual targets and all 7 patch files.
Host visual verification remains necessary.

## Get started in 3 steps

1. Install Node.js 22+ and [Obsidian Prism v1.1.7-beta.2](https://github.com/RMvdesi/obsidian-prism). Download/extract this repository and run `npm run check` from its directory.
2. Close Antigravity. Run `npm run apply -- --dry-run` to review targets, then `npm run apply` to confirm. Windows users can double-click `一键安装外观.cmd`.
3. Restart Antigravity. Run `npm run studio` or `启动Argon壁纸工坊.cmd`, open the printed URL, render a wallpaper and select the file in Prism's wallpaper panel.

No `npm install` is needed. If PowerShell blocks npm.ps1, use `npm.cmd` instead of `npm`. Run `npm run restore` or `一键还原外观.cmd` to restore
the newest snapshot.

```sh
npm run check -- --json
npm run apply -- --yes --with-context-guard
npm run apply -- --yes --wallpaper /path/to/your-video.webm
npm run restore -- --list
npm run restore -- --snapshot argon-prism-suite-YYYYMMDD-HHmmss --dry-run
npm test
```

`--yes` confirms the main patch; it does not implicitly enable Context Guard.
Use `--with-context-guard` or `--no-context-guard` explicitly. The default config
root is `.gemini/config` under the home directory; `ANTIGRAVITY_CONFIG_DIR` selects
an alternative installation. Appearance patches are deep-merged, retaining user
language, shortcuts, credentials and media selections. Explicit `--wallpaper`
replaces media choices; absent a choice, rendered files in `outputs/` can be linked.
Snapshots live under the plugin's `.backups/argon-prism-suite-*` and record both
existing and newly created files. Restore recovers original bytes and removes
new files. Later manual changes are also reverted, so save them first.

## Two compatibility tracks

Exact version with matching hashes: use the installer. Reapplying suite files is
supported and creates a separate snapshot. Version mismatch exits with code 2;
modified or missing core files also stop installation. Three auxiliary files
have no supplied baseline: review them before accepting backup-and-overwrite.
For newer versions, use the complete adaptation prompts in [AI-MIGRATE.md](AI-MIGRATE.md).
`--force` bypasses checks; it does not adapt code. Consider disabling Prism's
automatic updates to prevent overwriting the customization.

## Local rendering

The [studio guide](argon-studio/README.md) covers controls and live CSS sync.
Preview needs only Node. Baking needs FFmpeg and a Chromium browser; the export
panel displays missing prerequisites and copyable installation commands.
Render 16-second loops at 1080p/1440p/2160p and 30/60fps. VP9 WebM preserves alpha;
H.264 MP4 composites the selected background. Outputs stay in
`argon-studio/outputs/` and are ignored by Git.

```sh
npm run bake -- --format webm --resolution 1440p --fps 60
```

Set `ANTIGRAVITY_PRISM_CSS` for a custom CSS location; its default is the Prism
CSS under the home config directory. This setting is separate from the installer's
config override. `ARGON_CHROME` selects a browser executable and
`ARGON_STUDIO_PORT` selects the loopback server port.

## Repository layout

```text
prism-patch/   GPL overlay, 7-file diff, SHA-256 manifest, visual specification
presets/       Minimal appearance config, sanitized wallpaper tuning, copied CSS
scripts/       Environment checks, installer, backup and restore
argon-studio/  Studio server, Canvas engine, video baking and outputs/
extras/        Optional Context Guard fix
test/          Isolated installer and studio tests
docs/          Upstream PR roadmap and screenshot guidance
```

## Credits and licenses

Thanks to **RMvdesi and contributors** for [obsidian-prism](https://github.com/RMvdesi/obsidian-prism)
and **ricedebucat-glitch and contributors** for [h5-wallpapers / argon-gemini](https://github.com/ricedebucat-glitch/h5-wallpapers).
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) records attribution, sources and
modifications. No upstream endorsement is implied.

| Scope | License |
| --- | --- |
| `prism-patch/` | [GPL-3.0-only](prism-patch/LICENSE) |
| `argon-studio/` and its derivatives | [CC BY-NC 4.0](argon-studio/LICENSE), noncommercial only |
| Original scripts, presets, extra fixes, docs, tests and root documents | [MIT](LICENSE) |
| `presets/custom.css` | Copied Prism derivative remains GPL-3.0-only |

`extras/context-guard-dark-fix/` contains only an original MIT targeted patcher
and documentation; no original context-guard code is distributed. Unmatched anchors
stop installation; already patched scripts are skipped. Automated tests cover behavior and drawing commands, not three-platform host visuals,
actual encoded alpha or rendering performance.
