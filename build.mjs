// يجمّع المشهد الثلاثي الأبعاد مع مكتبة three في ملف واحد: node build.mjs
import {createRequire} from 'node:module';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),kit=process.env.KIT||path.join(here,'..','motion-toolkit');
const esbuild=createRequire(path.join(kit,'package.json'))('esbuild');
const r=await esbuild.build({entryPoints:[path.join(here,'src/car3d.js')],outfile:path.join(here,'js/car3d.js'),bundle:true,minify:true,format:'esm',target:'es2022',nodePaths:[path.join(kit,'node_modules')],legalComments:'linked',metafile:true});
console.log(Object.entries(r.metafile.outputs).map(([k,v])=>k+' '+Math.round(v.bytes/1024)+'KB').join('\n'));
