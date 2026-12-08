# Upstream PR roadmap

Target: [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism).
These are proposed independent reviews, not submitted PRs. Shared files require
hunk-level splitting and tests against the current upstream branch.

| PR | Purpose | File scope |
| --- | --- | --- |
| 1 | 双主题视频壁纸 / dual-theme video wallpaper | `src/runtime/theme-toggle.js`, `src/channels/builders-wallpaper.cjs`, `src/daemon/wallpaper-theme-rpc.mjs`, `src/daemon/wallpaper-studio-server.mjs`, `vendor/wallpaper/{wallpaper-client,wallpaper-runtime,runtime-dom,living-stage,mica-sampler}.js`, `vendor/prism-dock/{dock-bridges,dock-host-trigger,dock-shell,dock-tab-wallpaper}.js`, `ui-runtime.js`, `home-ripple-host.js`, `stream-choreography.js` |
| 2 | 浅色强调色全联动 / light accent synchronization | `prism-rim-canvas.js`, `vendor/wallpaper/{optics-vars-applier,optics-css-surfaces,optics-css-secondary,optics-css}.js`, `vendor/prism-dock/dock-tab-appearance.js` |
| 3 | 可选毛玻璃与顶部淡出开关 / optional glass and top fade | `vendor/wallpaper/{optics-css-stages,optics-css-surfaces,optics-css}.js`, `vendor/prism-dock/dock-tab-appearance.js`, relevant `custom.css` rules translated into opt-in settings |

PR 1 verifies light/dark transitions, independent slots and no stale dark styles.
PR 2 tests follow/cobalt/iris/amber/mono with sampling enabled and disabled.
PR 3 defaults to upstream behavior, exposes explicit switches, respects motion
and performance settings, and checks readability with wallpaper disabled.

Permanent suite aesthetics: Argon character/artwork, bottom-right composition,
exact ice-blue caret, thick rim weights, fixed white-glass alpha, disabled grain,
full wallpaper opacity and zero veil. Do not impose these as upstream defaults.
The three baseline-less auxiliary files (`module-lifecycle-service.mjs`,
`titlebar-overlay.js`, `capsule-skin.js`) require independent review before any PR.
The context-guard fix belongs to its own upstream after provenance verification.
