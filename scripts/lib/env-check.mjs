import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
export function detectFFmpeg(){const r=spawnSync('ffmpeg',['-version'],{encoding:'utf8',windowsHide:true,timeout:5000});return {ok:r.status===0,version:r.status===0?r.stdout.split(/\r?\n/)[0]:null,installHint:({win32:'winget install Gyan.FFmpeg',darwin:'brew install ffmpeg',linux:'sudo apt install ffmpeg'})[process.platform]||'Install FFmpeg and add it to PATH'};}
function executable(p){try{fs.accessSync(p,process.platform==='win32'?fs.constants.F_OK:fs.constants.X_OK);return fs.statSync(p).isFile();}catch{return false;}}
export function detectBrowser(){
 const candidates=[];if(process.env.ARGON_CHROME)candidates.push(process.env.ARGON_CHROME);
 if(process.platform==='win32')for(const base of [process.env.PROGRAMFILES,process.env['PROGRAMFILES(X86)'],process.env.LOCALAPPDATA].filter(Boolean))for(const rel of ['Google/Chrome/Application/chrome.exe','Microsoft/Edge/Application/msedge.exe','Chromium/Application/chrome.exe','BraveSoftware/Brave-Browser/Application/brave.exe'])candidates.push(path.join(base,rel));
 if(process.platform==='darwin')for(const base of ['/Applications',path.join(os.homedir(),'Applications')])for(const [app,exe] of [['Google Chrome','Google Chrome'],['Microsoft Edge','Microsoft Edge'],['Chromium','Chromium'],['Brave Browser','Brave Browser']])candidates.push(path.join(base,app+'.app','Contents','MacOS',exe));
 if(process.platform==='linux')candidates.push('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/microsoft-edge','/usr/bin/brave-browser','/opt/google/chrome/chrome','/snap/bin/chromium');
 for(const dir of (process.env.PATH||'').split(path.delimiter))if(dir)for(const name of ['google-chrome','chromium','chromium-browser','microsoft-edge','brave-browser'])for(const ext of process.platform==='win32'?['.exe','']:[''])candidates.push(path.join(dir,name+ext));
 const found=candidates.find(executable),installHint=({win32:'winget install Google.Chrome',darwin:'brew install --cask google-chrome',linux:'sudo apt install chromium'})[process.platform]||'Install Chromium; set ARGON_CHROME to its executable';
 return {ok:!!found,path:found||null,name:found?path.basename(found):null,installHint};
}
export function checkEnvironment(){return {nodeVersion:process.versions.node,nodeSupported:Number(process.versions.node.split('.')[0])>=22,platform:process.platform,ffmpeg:detectFFmpeg(),browser:detectBrowser()};}
