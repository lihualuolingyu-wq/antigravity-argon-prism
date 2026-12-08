import http from 'node:http';
import os from 'node:os';
import {checkEnvironment} from '../scripts/lib/env-check.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {corner,preset,savePreset,cssRules,cssValues} from './config.mjs';
import {resolveFormat,resolveResolution,outputPath} from './export-options.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)), pub=path.join(root,'public'), presetPath=path.join(root,'preset.json');
const cssPath=process.env.ANTIGRAVITY_PRISM_CSS || path.join(os.homedir(),'.gemini','config','plugins','obsidian-prism','custom.css');
const START='/* ARGON-STUDIO-VARS:START */',END='/* ARGON-STUDIO-VARS:END */';
if(!fs.existsSync(presetPath))savePreset(corner);
let child=null,status={state:'idle',frame:0,total:960,elapsed:0};
const json=(res,code,v)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(v));};
async function body(req){let s='';for await(const c of req){s+=c;if(s.length>65536)throw Error('请求过大');}return JSON.parse(s||'{}');}
const server=http.createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://127.0.0.1');
 if(req.method==='POST' && req.headers.origin && req.headers.origin!==`http://${req.headers.host}`)return json(res,403,{error:'禁止跨站请求'});
 if(u.pathname==='/api/env' && req.method==='GET')return json(res,200,{...checkEnvironment(),prismCss:{path:process.env.ARGON_STUDIO_LOCAL_ONLY==='1'?null:cssPath,exists:process.env.ARGON_STUDIO_LOCAL_ONLY==='1'?false:fs.existsSync(cssPath),localOnly:process.env.ARGON_STUDIO_LOCAL_ONLY==='1'}});
 if(u.pathname==='/api/preset'){if(req.method==='GET')return json(res,200,preset(JSON.parse(fs.readFileSync(presetPath,'utf8'))));if(req.method==='POST')return json(res,200,savePreset(await body(req)));}
 if(u.pathname==='/api/css-vars'){
  if(process.env.ARGON_STUDIO_LOCAL_ONLY==='1')return json(res,403,{error:'本次测试禁用外部 CSS 访问'});
  if(!fs.existsSync(cssPath))return json(res,404,{error:'未找到 Antigravity custom.css，请先安装皮肤。'});
  const css=fs.readFileSync(cssPath,'utf8'),a=css.indexOf(START),b=css.indexOf(END);
  if((a<0)!==(b<0)||b>=0&&b<a||a>=0&&css.indexOf(START,a+1)>=0||b>=0&&css.indexOf(END,b+1)>=0)throw Error('CSS 标记不完整或重复，拒绝修改');
  const values=Object.fromEntries(Object.entries(cssRules).map(([k,r])=>[k,r[3]+r[2]]));
  if(a>=0)for(const m of css.slice(a+START.length,b).matchAll(/(--argon-[\w-]+)\s*:\s*([^;]+);/g)){if(m[1] in cssRules)Object.assign(values,cssValues({[m[1]]:m[2].trim()}));}
  if(req.method==='GET')return json(res,200,values);
  if(req.method==='POST'){Object.assign(values,cssValues(await body(req)));const block='\n:root {\n'+Object.entries(values).map(([k,v])=>`  ${k}: ${v};`).join('\n')+'\n}\n';fs.writeFileSync(cssPath,a<0?css+'\n'+START+block+END+'\n':css.slice(0,a+START.length)+block+css.slice(b));return json(res,200,values);}
 }
 if(u.pathname==='/api/bake-status')return json(res,200,{...status,elapsed:child?(Date.now()-status.started)/1000:status.elapsed});
 if(u.pathname==='/api/bake'&&req.method==='POST'){
  if(child)return json(res,409,{error:'已有导出任务正在运行'});
  const b=await body(req),fps=b.fps??60;if(![30,60].includes(fps))throw Error('帧率仅支持 30 或 60');
  if(Object.hasOwn(b,'format')&&!['webm','mp4'].includes(b.format))throw Error('格式仅支持 webm 或 mp4');
  const resSpec=resolveResolution(b.resolution??'1440p');
  const p=b.preset?preset(b.preset):preset(JSON.parse(fs.readFileSync(presetPath,'utf8')));const format=resolveFormat(b.format??(p.transparentBg?'webm':'mp4'),'',p);
  if(process.env.ARGON_STUDIO_LOCAL_ONLY==='1')return json(res,403,{error:'本次测试禁用实际烘焙',format,resolution:resSpec.id,outputPath:outputPath(path.join(root,'outputs'),format,resSpec.id)});
  savePreset(p);const job=path.join(root,'bake-preset.json');savePreset(p,job);
  status={outputPath:outputPath(path.join(root,'outputs'),format,resSpec.id),format,resolution:resSpec.id,state:'running',frame:0,total:fps*16,started:Date.now(),elapsed:0,error:''};
  child=spawn(process.execPath,[path.join(root,'bake.mjs'),'--format',format,'--fps',String(fps),'--resolution',resSpec.id,'--preset',job],{cwd:root,windowsHide:true});let log='',pending='';
  child.stdout.on('data',d=>{pending+=d;const lines=pending.split('\n');pending=lines.pop();for(const line of lines){const m=line.match(/\[PROGRESS\] (\d+)\/(\d+)/);if(m){status.frame=+m[1];status.total=+m[2];}}});
  child.stderr.on('data',d=>{log=(log+d).slice(-4000);});
  child.on('error',e=>{status.error=e.message;});child.on('close',code=>{status.state=code===0?'done':'error';status.elapsed=(Date.now()-status.started)/1000;status.error=code===0?'':status.error||log;child=null;});return json(res,202,status);
 }
 if(req.method!=='GET')return json(res,405,{error:'不支持的方法'});
 const rel=decodeURIComponent(u.pathname==='/'?'index.html':u.pathname.slice(1));const file=path.resolve(pub,rel);if(!file.startsWith(pub+path.sep))return json(res,403,{error:'禁止访问'});
 if(!fs.existsSync(file)||!fs.statSync(file).isFile())return json(res,404,{error:'文件不存在'});
 res.writeHead(200,{'Content-Type':{'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png'}[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);
}catch(e){json(res,400,{error:e.message});}});
let port=Number(process.env.ARGON_STUDIO_PORT ?? 47820);server.on('error',e=>{if(e.code==='EADDRINUSE')server.listen(++port,'127.0.0.1');else{console.error(e);process.exitCode=1;}});server.on('listening',()=>console.log(`Argon 壁纸工坊 http://127.0.0.1:${server.address().port}`));server.listen(port,'127.0.0.1');
function stop(){child?.kill();server.close(()=>process.exit());}process.on('SIGINT',stop);process.on('SIGTERM',stop);
