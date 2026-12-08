import path from 'node:path';
export const RESOLUTIONS=Object.freeze({
  '1080p':{id:'1080p',width:1920,height:1080,label:'1080p (1920×1080)'},
  '1440p':{id:'1440p',width:2560,height:1440,label:'2K QHD (2560×1440)'},
  '2160p':{id:'2160p',width:3840,height:2160,label:'4K UHD (3840×2160)'},
});
export function resolveResolution(resolution='1080p') {
  const key=String(resolution||'1080p').toLowerCase();
  if(!Object.hasOwn(RESOLUTIONS,key))throw Error('分辨率仅支持 1080p、1440p (2K) 或 2160p (4K)');
  return RESOLUTIONS[key];
}
export function resolveFormat(format,out,config) {
  if(format && !['webm','mp4'].includes(format))throw Error('格式仅支持 webm 或 mp4');
  const ext=path.extname(out).toLowerCase();
  if(ext && !['.webm','.mp4'].includes(ext))throw Error('输出后缀必须为 .webm 或 .mp4');
  const result=format||ext.slice(1)||(config.transparentBg?'webm':'mp4');
  if(ext && ext!=='.'+result)throw Error('导出格式与文件后缀不一致');
  return result;
}
export function outputPath(workspace,format,resolution='1080p') {
  const res=resolveResolution(resolution);
  return path.join(workspace,format==='webm'?`argon-gemini-transparent-${res.id}.webm`:`argon-gemini-${res.id}-60fps.mp4`);
}
export function encoderArgs(format,fps,temp,resolution='1080p') {
  const res=resolveResolution(resolution);
  return ['-y','-f','rawvideo','-pix_fmt','rgba','-s',`${res.width}x${res.height}`,'-r',String(fps),'-i','pipe:0',
    ...(format==='webm'?['-c:v','libvpx-vp9','-pix_fmt','yuva420p','-auto-alt-ref','0','-b:v','0','-crf','28','-deadline','good','-cpu-used','4','-row-mt','1']:
      ['-c:v','libx264','-preset','medium','-crf','17','-profile:v','high','-pix_fmt','yuv420p','-movflags','+faststart']),'-an',temp];
}
