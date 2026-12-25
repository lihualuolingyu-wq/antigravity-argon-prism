import {spawn} from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
const presetURL=new URL('preset.json',import.meta.url),saved=fs.readFileSync(presetURL);
const child=spawn(process.execPath,[fileURLToPath(new URL('server.mjs',import.meta.url))],{windowsHide:true,env:{...process.env,ARGON_STUDIO_LOCAL_ONLY:'1',ARGON_STUDIO_PORT:'0'},stdio:['ignore','pipe','pipe']});
let logs='';child.stderr.on('data',d=>logs+=d);
const closed=once(child,'close');
try{const base=await new Promise((r,j)=>{let s='';const timeout=setTimeout(()=>j(Error('服务启动超时 '+logs)),10000);child.on('error',j);child.stdout.on('data',d=>{s+=d;const m=s.match(/http:\/\/127\.0\.0\.1:\d+/);if(m){clearTimeout(timeout);r(m[0]);}});});
const results=[];for(const url of ['/','/argon-engine.js','/argon-char.png','/api/preset','/api/env']){const r=await fetch(base+url);const bytes=(await r.arrayBuffer()).byteLength;if(r.status!==200)throw Error(url+' '+r.status);results.push({url,status:r.status,bytes});}
for(const payload of [{floatAmp:3},{cameraShake:'false'},{themeMode:'oops'}]){const r=await fetch(base+'/api/preset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(r.status!==400)throw Error('参数校验未拒绝');results.push({invalid:payload,status:r.status});}
const css=await fetch(base+'/api/css-vars');if(css.status!==403)throw Error('外部 CSS 访问防护未生效');
const post=(route,payload)=>fetch(base+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
for(const url of ['/presets.js','/studio.js','/studio.css']){const r=await fetch(base+url);assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/charset=utf-8/);await r.text();}
for(const payload of [{format:'gif'},{format:''},{format:null},{format:4},{fps:24},{fps:'60'},{preset:{sceneScale:.1}},{preset:{sceneX:961}},{preset:{sceneY:541}},{preset:{edgeFeather:1}},{preset:{transparentBg:'yes'}}]){
 const r=await post('/api/bake',payload);assert.equal(r.status,400,JSON.stringify(payload));await r.json();results.push({invalidBake:payload,status:r.status});
}
for(const format of ['webm','mp4'])for(const fps of [30,60]){
 const r=await post('/api/bake',{format,fps,preset:JSON.parse(saved)});assert.equal(r.status,403);const v=await r.json();assert.equal(v.format,format);assert.ok(v.outputPath.endsWith(format==='webm'?'argon-gemini-transparent-1440p.webm':'argon-gemini-1440p-60fps.mp4'));results.push({format,fps,validated:true,bake:'blocked by local-only mode'});
}
const write=await post('/api/preset',{transparentBg:true,sceneScale:.54,sceneX:-128,sceneY:80,edgeFeather:true});assert.equal(write.status,200);const expected=await write.json();assert.deepEqual(await(await fetch(base+'/api/preset')).json(),expected);
const legacy=await post('/api/preset',{charFloat:false});const defaults=await legacy.json();assert.equal(defaults.sceneScale,1);assert.equal(defaults.transparentBg,false);assert.equal(defaults.sceneX,0);assert.equal(defaults.sceneY,0);
assert.equal((await(await fetch(base+'/api/bake-status')).json()).state,'idle');
const env=await(await fetch(base+'/api/env')).json();assert.equal(typeof env.ffmpeg.ok,'boolean');assert.equal(typeof env.browser.ok,'boolean');assert.equal(typeof env.browser.installHint,'string');assert.equal(env.prismCss.localOnly,true);assert.equal(env.prismCss.path,null);console.log(JSON.stringify(results,null,2));
}finally{fs.writeFileSync(presetURL,saved);child.kill();await closed;console.log('测试服务已关闭，预设已恢复；未启动 Chrome 或 FFmpeg');}
