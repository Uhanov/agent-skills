import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
function series(a,signed=false){if(!Array.isArray(a)||!a.length||a.length>100000||a.some(v=>!Number.isFinite(v)||(!signed&&v<0)))throw Error('invalid samples');return a;}
function stats(a){const s=[...a].sort((a,b)=>a-b);return {count:s.length,p50:s[Math.ceil(s.length*.5)-1],p95:s[Math.ceil(s.length*.95)-1]};}
export function analyze(x){if(!Array.isArray(x.counts)||x.counts.length<2||x.counts.length>100||x.counts.some((v,i)=>!Number.isSafeInteger(v)||v<0||(i>0&&v>x.counts[i-1])))throw Error('invalid nested cohort');return {overall:x.counts[0]?x.counts.at(-1)/x.counts[0]:null,steps:x.counts.slice(1).map((v,i)=>x.counts[i]?v/x.counts[i]:null)};}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{const raw=readFileSync(process.argv[2]??0,'utf8');if(raw.length>8000000)throw Error('input too large');console.log(JSON.stringify(analyze(JSON.parse(raw))));}catch(e){console.error(String(e.message));process.exitCode=1;}}
