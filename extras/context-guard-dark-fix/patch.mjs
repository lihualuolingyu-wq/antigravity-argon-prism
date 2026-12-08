// SPDX-License-Identifier: MIT
// Original targeted patcher; no third-party Context Guard implementation.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export function patchContextGuard(source) {
  if (source.includes('name="color-scheme" content="dark light"') && source.includes('root.style.colorScheme')) {
    return {changed: false, content: source};
  }
  const unique = (pattern, label) => {
    const matches = [...source.matchAll(pattern)];
    if (matches.length !== 1) throw Error(`Context Guard patch: expected one ${label} anchor, found ${matches.length}; original file unchanged.`);
    return matches[0];
  };
  const meta = unique(/^[ \t]*<meta name="viewport" content="width=device-width, initial-scale=1" \/>/gm, 'viewport');
  const css = unique(/^[ \t]*\* \{\{ box-sizing: border-box; \}\}/gm, 'box-sizing');
  const wrap = unique(/\.wrap \{\{\r?\n[ \t]*padding:[^;]+;/g, 'wrap padding');
  const body = unique(/<\/body>/g, 'closing body');
  if (!(meta.index < css.index && css.index < wrap.index && wrap.index < body.index)) {
    throw Error('Context Guard patch: template anchors out of order; original file unchanged.');
  }
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const indent = match => match[0].match(/^[ \t]*/)[0];
  const js = [
    '(() => {{',
    '  const root = document.documentElement;',
    '  function syncScheme() {{',
    '    const scheme = root.classList.contains("light") || root.dataset.theme === "light" ? "light" : "dark";',
    '    if (root.style.colorScheme !== scheme) root.style.colorScheme = scheme;',
    '  }}',
    '  window.addEventListener("themechange", syncScheme);',
    '  document.addEventListener("themechange", syncScheme);',
    '  new MutationObserver(syncScheme).observe(root, {{attributes: true, attributeFilter: ["class", "data-theme"]}});',
    '  syncScheme();',
    '}})();'
  ].join(eol);
  const template = source.slice(meta.index, body.index);
  const closes = [...template.matchAll(/<\/script>/g)];
  const scriptAt = closes.length ? meta.index + closes.at(-1).index : body.index;
  const edits = [
    [meta.index + meta[0].length, 0, eol + indent(meta) + '<meta name="color-scheme" content="dark light" />'],
    [css.index + css[0].length, 0, eol + indent(css) + ':root {{ color-scheme: dark; }}' + eol + indent(css) + ':root.light, :root[data-theme="light"] {{ color-scheme: light; }}'],
    [wrap.index, wrap[0].length, wrap[0].replace(/padding:[^;]+;/, 'padding: 0;')],
    [scriptAt, 0, eol + (closes.length ? js : '<script>' + eol + js + eol + '</script>') + eol]
  ];
  let content = source;
  for (const [at, length, text] of edits.sort((a, b) => b[0] - a[0])) content = content.slice(0, at) + text + content.slice(at + length);
  return {changed: true, content};
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    if (process.argv.length !== 3) throw Error('Usage: node patch.mjs <context_guard.py>');
    const target = path.resolve(process.argv[2]);
    const raw = fs.readFileSync(target);
    const result = patchContextGuard(raw.toString('utf8'));
    if (result.changed) {
      const backup = target + '.argon-prism-' + Date.now() + '.bak';
      fs.writeFileSync(backup, raw, {flag: 'wx'});
      try { fs.writeFileSync(target, result.content); }
      catch (error) { fs.writeFileSync(target, raw); throw error; }
      console.log('Context Guard patched; backup: ' + backup);
    } else console.log('context-guard 已包含暗色白角修复，跳过重复写入');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
