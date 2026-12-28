import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function analyze(x){const lum=s=>{if(typeof s!=='string'||!/^#[0-9a-f]{6}$/i.test(s))throw Error('expected #RRGGBB');return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)};const a=lum(x.foreground),b=lum(x.background),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);return {ratio,normalAA:ratio>=4.5,largeAA:ratio>=3};}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{const raw=readFileSync(process.argv[2]??0,'utf8');if(raw.length>8000000)throw Error('input too large');console.log(JSON.stringify(analyze(JSON.parse(raw))));}catch(e){console.error(String(e.message));process.exitCode=1;}}
