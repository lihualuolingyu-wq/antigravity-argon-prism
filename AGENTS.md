# Project guide

- Scope is this repository. Runtime installers target the user's explicitly selected configuration.
- Node.js 22+, ESM, zero npm dependencies.
- `npm test` validates sanitization, installer round trips and local studio behavior.
- `npm run check -- --json` is read-only.
- Prism target is `1.0.9-beta.6`; version mismatch exits 2.
- Manifest hashes describe exact bytes, including line endings.
- Preserve both upstream LICENSE files byte for byte.
- `prism-patch/` is GPL-3.0-only; studio is CC BY-NC 4.0.
- Original installer/docs code is MIT; copied CSS retains GPL.
- Context Guard uses an original MIT targeted patcher; never distribute its upstream script.
- Keep secrets, personal paths, renders, browser profiles and logs out of Git.
- Configuration patches contain only appearance options.
- Back up every write; restore removes originally absent files.
- Changes to installers require simulated config directories, never a live installation in tests.
- Studio tests use local-only mode and an ephemeral port.
- Visual claims require host screenshots or actual rendered video evidence.
- Keep docs bilingual and report verification limits honestly.
