import fs from 'node:fs';
import path from 'node:path';
import {getPaths} from './lib/paths.mjs';
import {readJson,restoreEntries,assertSafeTarget} from './lib/core.mjs';
try{const args=process.argv.slice(2);let name,list=false,dry=false;for(let i=0;i<args.length;i++){if(args[i]==='--list')list=true;else if(args[i]==='--dry-run')dry=true;else if(args[i]==='--snapshot'&&args[i+1])name=args[++i];else throw Error('未知参数 '+args[i]);}
const {backupRoot}=getPaths();const snapshots=fs.existsSync(backupRoot)?fs.readdirSync(backupRoot,{withFileTypes:true}).filter(e=>e.isDirectory()&&e.name.startsWith('argon-prism-suite-')&&fs.existsSync(path.join(backupRoot,e.name,'backup-meta.json'))).map(e=>e.name).sort().reverse():[];
if(list){console.log(snapshots.join('\n')||'没有快照');}else{if(!snapshots.length)throw Error('没有可恢复的快照');name??=snapshots[0];if(!snapshots.includes(name))throw Error('快照不存在或名称无效');const snapshot=path.join(backupRoot,name);assertSafeTarget(path.join(snapshot,'backup-meta.json'));const meta=readJson(path.join(snapshot,'backup-meta.json'));if(meta.schemaVersion!==1||!Array.isArray(meta.entries))throw Error('无效备份元数据');restoreEntries(snapshot,meta.entries,dry);console.log(`${dry?'将恢复':'已恢复'} ${name}\n`+meta.entries.map(e=>(e.existed?'还原 ':'移除 ')+e.target).join('\n'));}}
catch(e){console.error(e.message);process.exitCode=1;}
