// لقطات للمعاينة: node tools/shots.mjs name "query" WxH ...
import {createRequire} from 'node:module';import path from 'node:path';import {fileURLToPath} from 'node:url';import os from 'node:os';
const here=path.dirname(fileURLToPath(import.meta.url)),{chromium}=createRequire(path.join(here,'..','..','games','dana','package.json'))('playwright-core');
const b=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']});const a=process.argv.slice(2);
for(let i=0;i<a.length;i+=3){const[w,h]=a[i+2].split('x').map(Number),p=await b.newPage({viewport:{width:w,height:h}});p.on('console',m=>['error','warning'].includes(m.type())&&console.log(a[i],m.text().slice(0,300)));p.on('pageerror',e=>console.log(a[i],'ERR',e.message));
  const t=Date.now();await p.goto('http://localhost:8799/tools/test3d.html?'+a[i+1]);await p.waitForFunction(()=>window.done,null,{timeout:30000}).catch(()=>console.log(a[i],'timeout'));await p.waitForTimeout(500);await p.screenshot({path:path.join(os.tmpdir(),'scn',a[i]+'.png')});console.log(a[i],Date.now()-t,'ms',await p.evaluate(()=>JSON.stringify(window.S3?.stats?.()||{})));await p.close()}
await b.close();
