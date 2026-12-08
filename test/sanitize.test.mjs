import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {root,manifest,sha} from '../scripts/lib/core.mjs';
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>['.git','.test-tmp'].includes(e.name)?[]:e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
test('repository contains no private paths, secrets, staging, logs or rendered videos',()=>{assert.equal(fs.existsSync(path.join(root,'_staging_ref')),false);const forbidden=[['46','117'].join(''),['C:',String.fromCharCode(92),'Users',String.fromCharCode(92)].join(''),['C:','/Users/'].join(''),['dual-theme-wallpaper','20261207'].join('-')];for(const p of files(root)){assert.ok(!/\.(webm|mp4|log)$/i.test(p),p);if(p.endsWith('.png'))continue;const s=fs.readFileSync(p,'utf8');for(const token of forbidden)assert.ok(!s.toLowerCase().includes(token.toLowerCase()),path.relative(root,p)+' private token');assert.ok(!/\bsk-[A-Za-z0-9]{24,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(s),p);assert.ok(!/[A-Za-z]:[\\/][^\r\n"<>]*\.(?:webm|mp4)/i.test(s),p);}});
test('licenses preserved, manifest complete, preset CSS identical',()=>{assert.match(fs.readFileSync(path.join(root,'prism-patch/LICENSE'),'utf8'),/GNU GENERAL PUBLIC LICENSE\s+Version 3/);assert.match(fs.readFileSync(path.join(root,'argon-studio/LICENSE'),'utf8'),/Attribution-NonCommercial 4.0 International/);assert.equal(manifest.files.length,27);assert.equal(manifest.files.filter(f=>f.baselineSha256).length,24);for(const f of manifest.files)assert.equal(sha(path.join(root,'prism-patch/overlay',f.path)),f.overlaySha256);assert.deepEqual(fs.readFileSync(path.join(root,'presets/custom.css')),fs.readFileSync(path.join(root,'prism-patch/overlay/custom.css')));});

test("original license byte hashes",()=>{
assert.equal(sha(path.join(root,'prism-patch/LICENSE')),'ebdc0e5b7005f8b7597d69cdbf3d11a57d7c8b8fce39236e62e8b90882f4875c');
assert.equal(sha(path.join(root,'argon-studio/LICENSE')),'3711f963c05d0be80d53e5923308a6dee31b203da23435c9cfb7c7b6e4dd5e19');
});

test('no upstream guard copy or internal delivery checklist is distributed',()=>{for(const name of ['extras/context-guard-dark-fix/context_guard.py','docs/DELIVERY-FILES.md'])assert.equal(fs.existsSync(path.join(root,name)),false,name);});
