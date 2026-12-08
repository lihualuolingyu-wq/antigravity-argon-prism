import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {root,manifest,sha} from '../scripts/lib/core.mjs';
// Reconstruct exact upstream baselines from the public unified diff, without
// shipping private staging inputs or requiring Git in the test environment.
export function baselines(){const result={};const patch=fs.readFileSync(path.join(root,'prism-patch/changes.patch'),'utf8').replace(/\r\n/g,'\n').split('\n');let file,hunks=[];
 function finish(){if(!file)return;let lines=fs.readFileSync(path.join(root,'prism-patch/overlay',file),'utf8').replace(/\r\n/g,'\n').split('\n');for(const h of hunks.reverse()){const old=h.lines.filter(l=>l[0]!=='+'&&l[0]!=='\\').map(l=>l.slice(1)),next=h.lines.filter(l=>l[0]!=='-'&&l[0]!=='\\').map(l=>l.slice(1));assert.deepEqual(lines.slice(h.start,h.start+next.length),next,'diff context '+file);lines.splice(h.start,next.length,...old);}result[file]=Buffer.from(lines.join('\n'));}
 for(let i=0;i<patch.length;i++){const l=patch[i];if(l.startsWith('--- a/')){finish();file=l.slice(6);hunks=[];}else if(l.startsWith('@@')){const m=l.match(/\+(\d+)(?:,(\d+))? @@/);hunks.push({start:Number(m[1])-1,lines:[]});}else if(hunks.length&&!l.startsWith('+++')&&/^[ +\\-]/.test(l))hunks.at(-1).lines.push(l);}finish();return result;}
export function tree(dir){const out={};function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(e.name==='.backups')continue;const p=path.join(d,e.name);if(e.isDirectory())walk(p);else out[path.relative(dir,p)]=fs.readFileSync(p).toString('base64');}}walk(dir);return out;}
