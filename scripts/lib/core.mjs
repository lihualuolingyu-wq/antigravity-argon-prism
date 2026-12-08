import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {getPaths} from './paths.mjs';
export const root=fileURLToPath(new URL('../../',import.meta.url));
export const readJson=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
export const manifest=readJson(path.join(root,'prism-patch/manifest.json'));
export const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
export function inspect(){const p=getPaths(),installed=fs.existsSync(p.prismPackageJson),version=installed?readJson(p.prismPackageJson).version:null;return {...p,installed,version,versionMatches:version===manifest.targetVersion,contextGuard:fs.existsSync(p.contextGuardScript),files:manifest.files.map(f=>{const target=path.join(p.prismDir,f.path),hash=fs.existsSync(target)?sha(target):null;return {...f,state:hash===f.overlaySha256?'patched':hash&&hash===f.baselineSha256?'baseline':!hash?'missing':f.baselineSha256===null?'unverified':'modified'};})};}
export function merge(a,b){const out={...a};for(const [k,v] of Object.entries(b)){if(['__proto__','constructor','prototype'].includes(k))throw Error('Unsafe config key');out[k]=v&&typeof v==='object'&&!Array.isArray(v)?merge(a?.[k]&&typeof a[k]==='object'?a[k]:{},v):v;}return out;}
export function config(p){if(!fs.existsSync(p))return {};const v=readJson(p);if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Invalid config: '+p);return v;}
export const jsonBytes=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
export function assertSafeTarget(p){const base=getPaths().configDir,rel=path.relative(base,p);if(!rel||rel.startsWith('..')||path.isAbsolute(rel))throw Error('Unsafe target: '+p);let cur=base;for(const part of rel.split(path.sep)){if(fs.existsSync(cur)&&fs.lstatSync(cur).isSymbolicLink())throw Error('Symlink target refused: '+cur);cur=path.join(cur,part);}if(fs.existsSync(cur)&&fs.lstatSync(cur).isSymbolicLink())throw Error('Symlink target refused: '+cur);}
export function restoreEntries(snapshot,entries,dry=false){const p=getPaths(),allowed=new Set([...manifest.files.map(f=>path.join(p.prismDir,f.path)),p.prismConfigJson,p.wallpaperConfigJson,p.contextGuardScript]);const prepared=entries.map(e=>{if(!allowed.has(e.target)||typeof e.existed!=='boolean')throw Error('Invalid backup target');assertSafeTarget(e.target);const backup=path.resolve(snapshot,e.backup);if(!backup.startsWith(snapshot+path.sep))throw Error('Unsafe backup path');assertSafeTarget(backup);if(e.existed){if(fs.lstatSync(backup).isSymbolicLink())throw Error('Symlink backup refused');return {...e,bytes:fs.readFileSync(backup)};}return e;});if(dry)return;for(const e of prepared){if(e.existed){fs.mkdirSync(path.dirname(e.target),{recursive:true});fs.writeFileSync(e.target,e.bytes);}else fs.rmSync(e.target,{force:true});}}
