import vm from 'node:vm';
import {patchContextGuard} from '../extras/context-guard-dark-fix/patch.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {root,manifest} from '../scripts/lib/core.mjs';
import {baselines,tree} from './helpers.mjs';
const guardSource = ['card = f"""', '<html><head>', '  <meta name="viewport" content="width=device-width, initial-scale=1" />', '<style>', '  * {{ box-sizing: border-box; }}', '.wrap {{', ' padding: 2px 0;', '}}', '</style></head><body>', '<p>synthetic fixture</p>', '</body></html>', '"""', ''].join('\r\n');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
function fixture(){const parent=path.join(root,'.test-tmp');fs.mkdirSync(parent,{recursive:true});const dir=fs.mkdtempSync(path.join(parent,'config-')),prism=path.join(dir,'plugins/obsidian-prism');const put=(p,b)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b);};for(const [p,b] of Object.entries(baselines())){assert.equal(hash(b),manifest.files.find(f=>f.path===p).baselineSha256,p);put(path.join(prism,p),b);}put(path.join(prism,'package.json'),JSON.stringify({version:'1.1.0-beta.6'}));put(path.join(prism,'config.json'),JSON.stringify({language:'example-language',shortcut:'Ctrl+Example',privateSetting:'keep-me',translation:{credential:'test-placeholder'},autoUpdate:'on'}));put(path.join(dir,'obsidian-prism-wallpaper.json'),JSON.stringify({mediaPath:'existing-selection.webm',path:'existing-selection.webm',peekHotkey:'Example',library:{recent:['keep']},slots:{dark:{source:{kind:'local',path:'dark-selection.webm'}},light:{source:{kind:'builtin',builtinId:'existing-light'}}}}));put(path.join(dir,'plugins/context-guard/scripts/context_guard.py'),guardSource);
 const run=(script,...args)=>spawnSync(process.execPath,[path.join(root,'scripts',script+'.mjs'),...args],{env:{...process.env,ANTIGRAVITY_CONFIG_DIR:dir},encoding:'utf8',windowsHide:true});return {dir,prism,run,clean:()=>{fs.rmSync(dir,{recursive:true,force:true});if(fs.readdirSync(parent).length===0)fs.rmdirSync(parent);},snapshots:()=>fs.readdirSync(path.join(prism,'.backups')).sort()};}
const success=r=>assert.equal(r.status,0,r.stderr+'\n'+r.stdout);
test('check reports exact baseline and dry-run writes nothing',()=>{const f=fixture();try{const before=tree(f.dir);const c=f.run('check','--json');success(c);const report=JSON.parse(c.stdout);assert.equal(report.prism.versionMatches,true);assert.equal(report.prism.files.filter(x=>x.state==='baseline').length,5);assert.equal(report.prism.contextGuard,true);success(f.run('apply','--dry-run','--with-context-guard'));assert.deepEqual(tree(f.dir),before);assert.equal(fs.existsSync(path.join(f.prism,'.backups')),false);}finally{f.clean();}});
test('apply preserves user data, writes 5 files and guard; restore is byte-exact',()=>{const f=fixture();try{const before=tree(f.dir);success(f.run('apply','--yes','--with-context-guard'));assert.equal(f.snapshots().length,1);for(const item of manifest.files)assert.equal(hash(fs.readFileSync(path.join(f.prism,item.path))),item.overlaySha256,item.path);const c=JSON.parse(fs.readFileSync(path.join(f.prism,'config.json')));assert.equal(c.language,'example-language');assert.equal(c.shortcut,'Ctrl+Example');assert.equal(c.translation.credential,'test-placeholder');assert.equal(c.privateSetting,'keep-me');assert.equal(c.customCss,'on');const wp=JSON.parse(fs.readFileSync(path.join(f.dir,'obsidian-prism-wallpaper.json')));assert.equal(wp.mediaPath,'existing-selection.webm');assert.equal(wp.slots.dark.source.path,'dark-selection.webm');assert.equal(wp.slots.light.source.builtinId,'existing-light');assert.equal(wp.peekHotkey,'Example');assert.deepEqual(wp.library.recent,['keep']);const guardPath=path.join(f.dir,'plugins/context-guard/scripts/context_guard.py');const patched=fs.readFileSync(guardPath,'utf8');assert.match(patched, /name="color-scheme" content="dark light"/);assert.match(patched, /:root \{\{ color-scheme: dark; \}\}/);assert.match(patched, /:root.light, :root\[data-theme="light"\] \{\{ color-scheme: light; \}\}/);assert.match(patched, /padding: 0;/);assert.match(patched, /root.style.colorScheme/);assert.match(patched, /themechange/);assert.match(patched, /MutationObserver/);const firstSnapshot=f.snapshots()[0];const repeat=f.run('apply','--yes','--with-context-guard');success(repeat);assert.match(repeat.stdout,/跳过重复写入/);assert.equal(fs.readFileSync(guardPath,'utf8'),patched);const meta=JSON.parse(fs.readFileSync(path.join(f.prism,'.backups',f.snapshots().at(-1),'backup-meta.json')));assert.ok(!meta.entries.some(e=>e.target===guardPath));success(f.run('restore'));assert.equal(fs.readFileSync(guardPath,'utf8'),patched);const after=tree(f.dir);success(f.run('restore','--dry-run'));assert.deepEqual(tree(f.dir),after);success(f.run('restore','--list'));success(f.run('restore','--snapshot',firstSnapshot));assert.deepEqual(tree(f.dir),before);}finally{f.clean();}});
test('version mismatch exits 2 with migration prompt and no writes',()=>{const f=fixture();try{fs.writeFileSync(path.join(f.prism,'package.json'),JSON.stringify({version:'1.1.0-beta.7'}));const before=tree(f.dir),r=f.run('apply','--yes');assert.equal(r.status,2);assert.match(r.stderr,/AI-MIGRATE.md/);assert.deepEqual(tree(f.dir),before);assert.equal(fs.existsSync(path.join(f.prism,'.backups')),false);}finally{f.clean();}});
test('repeat apply accepts overlay hashes and snapshots stay independently restorable',()=>{const f=fixture();try{const before=tree(f.dir);success(f.run('apply','--yes','--no-context-guard'));const once=tree(f.dir),first=f.snapshots()[0];success(f.run('apply','--yes','--no-context-guard'));assert.deepEqual(tree(f.dir),once);assert.equal(f.snapshots().length,2);const report=JSON.parse(f.run('check','--json').stdout);assert.equal(report.prism.files.filter(x=>x.state==='patched').length,5);success(f.run('restore'));assert.deepEqual(tree(f.dir),once);success(f.run('restore','--snapshot',first));assert.deepEqual(tree(f.dir),before);}finally{f.clean();}});
test('modified files and malformed config are refused before backup',()=>{const f=fixture();try{fs.appendFileSync(path.join(f.prism,'custom.css'),'\n/* local change */');const before=tree(f.dir);assert.equal(f.run('apply','--yes').status,1);assert.deepEqual(tree(f.dir),before);assert.equal(fs.existsSync(path.join(f.prism,'.backups')),false);fs.writeFileSync(path.join(f.prism,'config.json'),'{bad');assert.equal(f.run('apply','--yes','--force').status,1);assert.equal(fs.existsSync(path.join(f.prism,'.backups')),false);}finally{f.clean();}});
test('explicit wallpaper overrides selections and restore rejects path traversal',()=>{const f=fixture();try{const video=path.join(f.dir,'chosen.webm');fs.writeFileSync(video,'test fixture');success(f.run('apply','--yes','--wallpaper',video));const wp=JSON.parse(fs.readFileSync(path.join(f.dir,'obsidian-prism-wallpaper.json')));assert.equal(wp.mediaPath,video);assert.equal(wp.slots.light.source.path,video);const before=tree(f.dir);assert.equal(f.run('restore','--snapshot','../escape').status,1);assert.deepEqual(tree(f.dir),before);}finally{f.clean();}});

test('guard patch preserves newlines, supports existing scripts and synchronizes theme changes',()=>{
 for(const eol of ['\n','\r\n'])for(const existing of [false,true]){
  const source=guardSource.replaceAll('\r\n',eol).replace('</body>',(existing?'<script>globalThis.kept = true;</script>'+eol:'')+'</body>');
  const {content}=patchContextGuard(source);
  assert.equal(content.includes('\r\n'),eol==='\r\n');
  assert.ok(content.includes('  <meta name="viewport" content="width=device-width, initial-scale=1" />'+eol+'  <meta name="color-scheme" content="dark light" />'));
  assert.equal((content.match(/<script>/g)||[]).length,1);
  assert.deepEqual(patchContextGuard(content),{changed:false,content});
  const handlers={},root={style:{},dataset:{},classList:{contains:()=>false}};let observer;
  const context={document:{documentElement:root,addEventListener:(name,fn)=>handlers[name]=fn},window:{addEventListener:(name,fn)=>handlers[name]=fn},MutationObserver:class {constructor(fn){observer=fn;}observe(){}}};
  vm.runInNewContext(content.match(/<script>([\s\S]*?)<\/script>/)[1].replaceAll('{{','{').replaceAll('}}','}'),context);
  assert.equal(root.style.colorScheme,'dark');root.dataset.theme='light';observer();assert.equal(root.style.colorScheme,'light');
  root.dataset.theme='dark';handlers.themechange();assert.equal(root.style.colorScheme,'dark');root.classList.contains=()=>true;observer();assert.equal(root.style.colorScheme,'light');
  if(existing)assert.equal(context.kept,true);
 }
});

test('guard missing or ambiguous anchors abort the entire installer without writes',()=>{
 const f=fixture();try{
  const target=path.join(f.dir,'plugins/context-guard/scripts/context_guard.py');
  for(const source of [guardSource.replace('box-sizing','unknown'),guardSource+guardSource,guardSource.replace('</body>','')]){
   fs.writeFileSync(target,source);const before=tree(f.dir);const result=f.run('apply','--yes','--with-context-guard');assert.equal(result.status,1);assert.match(result.stderr,/anchor/);assert.deepEqual(tree(f.dir),before);assert.equal(fs.existsSync(path.join(f.prism,'.backups')),false);
  }
 }finally{f.clean();}
});

test('standalone guard CLI backs up exact bytes, is idempotent and refuses invalid input',()=>{
 const f=fixture();try{
  const target=path.join(f.dir,'plugins/context-guard/scripts/context_guard.py');
  const run=()=>spawnSync(process.execPath,[path.join(root,'extras/context-guard-dark-fix/patch.mjs'),target],{encoding:'utf8',windowsHide:true});
  success(run());const backups=()=>fs.readdirSync(path.dirname(target)).filter(n=>n.endsWith('.bak'));assert.equal(backups().length,1);assert.deepEqual(fs.readFileSync(path.join(path.dirname(target),backups()[0])),Buffer.from(guardSource));const once=tree(f.dir);success(run());assert.deepEqual(tree(f.dir),once);
  fs.writeFileSync(target,'invalid');const before=tree(f.dir);assert.equal(run().status,1);assert.deepEqual(tree(f.dir),before);
 }finally{f.clean();}
});
