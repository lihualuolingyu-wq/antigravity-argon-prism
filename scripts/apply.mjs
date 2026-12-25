import {patchContextGuard} from '../extras/context-guard-dark-fix/patch.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {createInterface} from 'node:readline/promises';
import {root,manifest,inspect,merge,config,jsonBytes,assertSafeTarget,restoreEntries,sha} from './lib/core.mjs';
const prompt='请阅读本仓库 AI-MIGRATE.md、prism-patch/SPEC.md 和 changes.patch，先备份新版 obsidian-prism，按功能逐项合并双主题壁纸、毛玻璃与强调色联动，保留新版逻辑和个人配置；不要直接覆盖旧文件。完成后验证深浅主题、壁纸开关、强调色和还原流程。';
async function ask(s){if(!process.stdin.isTTY)throw Error('非交互环境请传 --yes；context-guard 需显式 --with-context-guard');const rl=createInterface({input:process.stdin,output:process.stdout});try{return /^y(es)?$/i.test((await rl.question(s+' [y/N] ')).trim());}finally{rl.close();}}
async function main(){
 const args=process.argv.slice(2),flags=new Set(),allowed=['--dry-run','--force','--yes','--with-context-guard','--no-context-guard'];let wallpaper;
 for(let i=0;i<args.length;i++){if(args[i]==='--wallpaper'){if(!args[i+1]||args[i+1].startsWith('--'))throw Error('--wallpaper 需要文件路径');wallpaper=path.resolve(args[++i]);}else if(allowed.includes(args[i]))flags.add(args[i]);else throw Error('未知参数 '+args[i]);}
 if(flags.has('--with-context-guard')&&flags.has('--no-context-guard'))throw Error('context-guard 参数互斥');
 const p=inspect();if(!p.installed)throw Error('请先安装 https://github.com/RMvdesi/obsidian-prism');
 if(!p.versionMatches&&!flags.has('--force')){console.error(`版本不匹配：${p.version}。拒绝写入。请阅读 AI-MIGRATE.md\n复制给 Antigravity：\n${prompt}`);process.exitCode=2;return;}
 const conflicts=p.files.filter(f=>f.baselineSha256!==null&&!['baseline','patched'].includes(f.state)&&!(f.path==='custom.css'&&f.state==='missing'));
 if(conflicts.length&&!flags.has('--force'))throw Error('检测到本地改动或核心文件缺失，已中止：\n'+conflicts.map(f=>f.path).join('\n')+'\n请阅读 AI-MIGRATE.md；--force 会覆盖这些文件。');
 let guard=p.contextGuard&&flags.has('--with-context-guard');if(p.contextGuard&&!flags.has('--with-context-guard')&&!flags.has('--no-context-guard')&&!flags.has('--yes')&&!flags.has('--dry-run'))guard=await ask('是否应用可选 context-guard 白角修复？');
 const plan=new Map();for(const f of manifest.files){const source=path.join(root,'prism-patch/overlay',f.path);if(sha(source)!==f.overlaySha256)throw Error('套件哈希不符：'+f.path);plan.set(path.join(p.prismDir,f.path),fs.readFileSync(source));}
 const css=fs.readFileSync(path.join(root,'presets/custom.css'));if(!css.equals(plan.get(p.prismCustomCss)))throw Error('CSS preset 与 overlay 不一致');plan.set(p.prismCustomCss,css);
 const oldConfig=config(p.prismConfigJson);plan.set(p.prismConfigJson,jsonBytes(merge(oldConfig,config(path.join(root,'presets/prism-config.patch.json')))));
 const oldWp=config(p.wallpaperConfigJson),wp=merge(oldWp,config(path.join(root,'presets/wallpaper-preset.json')));
 if(wallpaper&&(!fs.existsSync(wallpaper)||!fs.statSync(wallpaper).isFile()||! /\.(webm|mp4)$/i.test(wallpaper)))throw Error('壁纸必须是存在的 .webm 或 .mp4 文件');
 const outputs=path.join(root,'argon-studio/outputs');if(!wallpaper&&!oldWp.mediaPath&&fs.existsSync(outputs))wallpaper=fs.readdirSync(outputs).filter(n=>/\.(webm|mp4)$/i.test(n)).sort().map(n=>path.join(outputs,n)).find(n=>fs.statSync(n).isFile());
 const media=wallpaper||oldWp.mediaPath||oldWp.path||'';wp.mediaPath=media;wp.path=wallpaper||oldWp.path||media;
 for(const mode of ['dark','light']){const source=oldWp.slots?.[mode]?.source;if(wallpaper)wp.slots[mode].source={...wp.slots[mode].source,kind:'local',path:wallpaper};else if(source)wp.slots[mode].source=source;else if(media)wp.slots[mode].source={kind:'local',path:media};}
 plan.set(p.wallpaperConfigJson,jsonBytes(wp));if(guard){const raw=fs.readFileSync(p.contextGuardScript,'utf8'),patched=patchContextGuard(raw);if(patched.changed)plan.set(p.contextGuardScript,Buffer.from(patched.content));else console.log('context-guard 已包含暗色白角修复，跳过重复写入');}
 for(const target of plan.keys())assertSafeTarget(target);
 console.log('备份并写入：\n'+[...plan.keys()].map(t=>`${fs.existsSync(t)?'[备份]':'[新增]'} ${t}`).join('\n'));
 if(p.files.some(f=>f.baselineSha256===null))console.log('注意：3 个辅助文件无原版基线；覆盖前会备份。');
 if(flags.has('--dry-run')){console.log('dry-run：零写入。可选 context-guard：'+(guard?'包含':'未包含（可用 --with-context-guard 指定）'));return;}
 if(!flags.has('--yes')&&!await ask('确认安装？'))return;
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace('T','-').slice(0,15);let snapshot=path.join(p.backupRoot,'argon-prism-suite-'+stamp),n=0;while(fs.existsSync(snapshot))snapshot=path.join(p.backupRoot,'argon-prism-suite-'+stamp+'-'+String(++n).padStart(3,'0'));
 assertSafeTarget(path.join(snapshot,'backup-meta.json'));fs.mkdirSync(snapshot,{recursive:true});
 const entries=[...plan.keys()].map((target,i)=>({target,backup:`files/${i}`,existed:fs.existsSync(target)}));
 for(const e of entries)if(e.existed){const b=path.join(snapshot,e.backup);fs.mkdirSync(path.dirname(b),{recursive:true});fs.copyFileSync(e.target,b);}
 fs.writeFileSync(path.join(snapshot,'backup-meta.json'),jsonBytes({schemaVersion:1,createdAt:new Date().toISOString(),entries}));
 try{for(const [target,bytes] of plan){fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,bytes);}}catch(e){restoreEntries(snapshot,entries);throw Error('安装失败，已回滚：'+e.message);}
 console.log('备份：'+snapshot);if(!['off',false].includes(oldConfig.autoUpdate))console.log('建议在 Prism 设置中关闭自动更新，以免升级覆盖定制。');
 console.log('完成。运行 npm run studio 渲染壁纸，在 Prism 壁纸面板选文件，然后重启 Antigravity。');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
