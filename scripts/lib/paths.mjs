import os from 'node:os';
import path from 'node:path';
export function getConfigDir(){return path.resolve(process.env.ANTIGRAVITY_CONFIG_DIR||path.join(os.homedir(),'.gemini','config'));}
export function getPaths(){const configDir=getConfigDir(),prismDir=path.join(configDir,'plugins','obsidian-prism');return {configDir,prismDir,prismPackageJson:path.join(prismDir,'package.json'),prismConfigJson:path.join(prismDir,'config.json'),prismCustomCss:path.join(prismDir,'custom.css'),wallpaperConfigJson:path.join(configDir,'obsidian-prism-wallpaper.json'),contextGuardScript:path.join(configDir,'plugins','context-guard','scripts','context_guard.py'),backupRoot:path.join(prismDir,'.backups')};}
