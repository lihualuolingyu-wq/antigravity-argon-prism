import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import './public/presets.js';
export const ROOT=path.dirname(fileURLToPath(import.meta.url));
// Share the generated sharp-vector corner defaults with the UI and exports.
export const corner=globalThis.ArgonPresets.CORNER_PRESET;
export const quiet=globalThis.ArgonPresets.QUIET_PRESET;
export function preset(v){if(!v||typeof v!=='object'||Array.isArray(v))throw Error('预设必须为对象');const out={...quiet};for(const [k,x] of Object.entries(v)){if(!Object.hasOwn(quiet,k))throw Error('未知参数：'+k);if(typeof quiet[k]==='boolean'){if(typeof x!=='boolean')throw Error(k+' 必须是布尔值');}else if(k==='themeMode'){if(!['light','dark'].includes(x))throw Error('底色无效');}else if(k==='hudLayout'){if(!['topRight','classic'].includes(x))throw Error('HUD 排版位置无效');}else if(k==='modelName'||k==='modelNumber'){if(typeof x!=='string')throw Error(k+' 必须是文本');const lim=k==='modelName'?20:8;out[k]=x.replace(/[\r\n\0]/g,'').trim().slice(0,lim);continue;}else{const range=k==='sceneScale'?[.25,1]:k==='sceneX'?[-960,960]:k==='sceneY'?[-540,540]:k==='floatAmp'?[0,2]:k==='charOffsetX'?[-300,300]:[0,1.5];if(typeof x!=='number'||!Number.isFinite(x)||x<range[0]||x>range[1])throw Error(k+' 超出范围');}out[k]=x;}return out;}
export const cssRules={'--argon-wp-opacity':[.08,1,'',.48],'--argon-wp-veil':[0,.85,'',0],'--argon-wp-blur':[0,12,'px',0],'--argon-wp-pos-x':[0,100,'%',50],'--argon-wp-pos-y':[0,100,'%',50],'--argon-sidebar-alpha':[.4,1,'',.96],'--argon-composer-alpha':[.35,.98,'',.78],'--argon-bubble-alpha':[.35,.98,'',.84]};
export function cssValues(v){const out={};for(const [k,x] of Object.entries(v)){const r=cssRules[k];if(!r)throw Error('未知 CSS 变量');const s=String(x);if(!/^\d+(?:\.\d+)?(?:px|%)?$/.test(s))throw Error('变量格式无效');const unit=s.replace(/[\d.]/g,'');if(unit&&unit!==r[2])throw Error('变量单位无效');const n=parseFloat(s);if(n<r[0]||n>r[1])throw Error('变量超出范围');out[k]=n+r[2];}return out;}
export function savePreset(v,file=path.join(ROOT,'preset.json')){const p=preset(v);fs.writeFileSync(file,JSON.stringify(p,null,2)+'\n');return p;}
