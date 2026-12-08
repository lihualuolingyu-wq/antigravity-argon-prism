import fs from 'node:fs';
import {checkEnvironment} from '../scripts/lib/env-check.mjs';
import http from 'node:http';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {preset} from './config.mjs';
import {resolveFormat,resolveResolution,outputPath,encoderArgs} from './export-options.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),workspace=root;
const args=process.argv.slice(2),opts={fps:'60',preset:path.join(root,'preset.json'),out:'',format:'',resolution:'1080p'};
for(let i=0;i<args.length;i+=2){const k=args[i].slice(2);if(!args[i].startsWith('--')||!(k in opts)||!args[i+1])throw Error('参数：--fps 60|30 --preset <path> --out <path> --format webm|mp4 --resolution 1080p|1440p|2160p');opts[k]=args[i+1];}
if(!['60','30'].includes(opts.fps))throw Error('帧率仅支持 30 或 60');
function local(p){const full=path.resolve(p);const rel=path.relative(workspace,full);if(!rel||rel.startsWith('..')||path.isAbsolute(rel))throw Error('路径必须位于工作目录内');return full;}
const presetFile=local(opts.preset),config=preset(JSON.parse(fs.readFileSync(presetFile,'utf8'))),fps=+opts.fps,total=fps*16;
const resSpec=resolveResolution(opts.resolution),outW=resSpec.width,outH=resSpec.height,frameBytes=outW*outH*4;
const format=resolveFormat(opts.format,opts.out,config);
const out=local(opts.out||outputPath(path.join(root,'outputs'),format,resSpec.id));
// H.264 has no alpha; composite the chosen theme before collecting RGBA frames.
if(format==='mp4')config.transparentBg=false;
const env=checkEnvironment();
if(!env.ffmpeg.ok)throw Error('缺少 FFmpeg：'+env.ffmpeg.installHint);
if(!env.browser.ok)throw Error('缺少 Chromium 浏览器：'+env.browser.installHint+'；或设置 ARGON_CHROME');
fs.mkdirSync(path.dirname(out),{recursive:true});
const temp=out+`.pending-${process.pid}.${format}`;
const profile=fs.mkdtempSync(path.join(root,'chrome-bake-'));
let ff,chrome,server,frame=0,last=Date.now(),timer,stderr='',chromeLog='';
let resolveDone,rejectDone;const done=new Promise((r,j)=>{resolveDone=r;rejectDone=j;});done.catch(()=>{});
const page=`<!doctype html><meta charset="utf-8"><canvas id="wp"></canvas><script src="/argon-engine.js"></script><script>(async()=>{try{const e=new ArgonEngine(document.querySelector('canvas'),${JSON.stringify(config)},{width:${outW},height:${outH}});await e.init('/argon-char.png');for(let i=0;i<${total};i++){e.renderPhase(i/${total});const r=await fetch('/frame?i='+i,{method:'POST',body:e.ctx.getImageData(0,0,${outW},${outH}).data});if(!r.ok)throw Error(await r.text());}await fetch('/done',{method:'POST'});}catch(e){await fetch('/error',{method:'POST',body:String(e.stack||e)});}})();</script>`;
try{
 ff=spawn('ffmpeg',encoderArgs(format,fps,temp,resSpec.id),{windowsHide:true,stdio:['pipe','ignore','pipe']});
 const encoded=new Promise((r,j)=>{ff.on('error',j);ff.on('close',c=>c===0?r():j(Error('ffmpeg 退出 '+c+'\n'+stderr)));});encoded.catch(rejectDone);ff.stdin.on('error',rejectDone);ff.stderr.on('data',d=>stderr=(stderr+d).slice(-3000));
 server=http.createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://localhost');if(req.method==='GET'){if(u.pathname==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(page);}const files={'/argon-engine.js':'text/javascript; charset=utf-8','/argon-char.png':'image/png'};if(files[u.pathname]){res.setHeader('Content-Type',files[u.pathname]);return fs.createReadStream(path.join(root,'public',u.pathname.slice(1))).pipe(res);}res.writeHead(404);return res.end();}
 if(u.pathname==='/frame'){if(Number(u.searchParams.get('i'))!==frame||frame>=total)throw Error('帧顺序错误');let len=0,chunks=[];for await(const c of req){len+=c.length;if(len>frameBytes)throw Error('帧数据过大');chunks.push(c);}if(len!==frameBytes)throw Error('帧尺寸错误');await new Promise((r,j)=>ff.stdin.write(Buffer.concat(chunks),e=>e?j(e):r()));frame++;last=Date.now();console.log(`[PROGRESS] ${frame}/${total}`);return res.end('ok');}
 if(u.pathname==='/done'){if(frame!==total)throw Error('帧数不完整');res.end('ok');resolveDone();return;}
 if(u.pathname==='/error'){let msg='';for await(const c of req)msg+=c;throw Error('Chrome 渲染失败：'+msg);}res.writeHead(404);res.end();
 }catch(e){res.writeHead(500);res.end(e.message);rejectDone(e);}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 chrome=spawn(env.browser.path,['--headless=new','--disable-gpu-sandbox','--no-first-run','--no-default-browser-check','--disable-background-timer-throttling','--disable-renderer-backgrounding',`--user-data-dir=${profile}`,`--window-size=${outW},${outH}`,`http://127.0.0.1:${server.address().port}/`],{windowsHide:true,stdio:['ignore','ignore','pipe']});
 chrome.stderr.on('data',d=>chromeLog=(chromeLog+d).slice(-2500));chrome.on('error',rejectDone);chrome.on('exit',c=>{if(frame<total)rejectDone(Error(`Chrome 提前退出 ${c}，帧 ${frame}/${total}\n${chromeLog}`));});
 timer=setInterval(()=>{if(Date.now()-last>120000)rejectDone(Error(`120 秒无帧进展，帧 ${frame}/${total}\n${chromeLog}\n${stderr}`));},1000);
 await done;ff.stdin.end();await encoded;fs.renameSync(temp,out);console.log('SUCCESS: '+out);
}catch(e){console.error(e.stack||e);process.exitCode=1;}finally{
 if(fs.existsSync(temp))fs.rmSync(temp,{force:true});
 clearInterval(timer);chrome?.kill();ff?.kill();server?.closeAllConnections();server?.close();
 // The profile is created directly under root; validate containment before recursive cleanup.
 const target=path.resolve(profile);
 if(path.dirname(target)!==root||!path.basename(target).startsWith('chrome-bake-'))throw Error('Unsafe profile cleanup path');
 await new Promise(r=>setTimeout(r,400));
 try{await fs.promises.rm(target,{recursive:true,force:true,maxRetries:10,retryDelay:200});}
 catch(e){console.error('Chrome 临时目录清理失败：'+e.message);process.exitCode=1;}
}
