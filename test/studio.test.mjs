import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
async function run(file){await new Promise((resolve,reject)=>{const child=spawn(process.execPath,[fileURLToPath(new URL('../argon-studio/'+file,import.meta.url))],{windowsHide:true,stdio:['ignore','pipe','pipe']});let out='';child.stdout.on('data',d=>out+=d);child.stderr.on('data',d=>out+=d);const timer=setTimeout(()=>{child.kill();reject(Error('Timed out: '+out));},45000);child.on('error',e=>{clearTimeout(timer);reject(e);});child.on('close',code=>{clearTimeout(timer);try{assert.equal(code,0,out);resolve();}catch(e){reject(e);}});});}
test('studio routes, environment, invalid presets, CSS isolation and bake validation',()=>run('test-server.mjs'));
test('ArgonEngine loop seam, quiet peaks, composition, alpha and encoder arguments',()=>run('test-engine.mjs'));
