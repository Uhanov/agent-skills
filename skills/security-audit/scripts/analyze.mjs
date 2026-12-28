import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
function series(a,signed=false){if(!Array.isArray(a)||!a.length||a.length>100000||a.some(v=>!Number.isFinite(v)||(!signed&&v<0)))throw Error('invalid samples');return a;}
function stats(a){const s=[...a].sort((a,b)=>a-b);return {count:s.length,p50:s[Math.ceil(s.length*.5)-1],p95:s[Math.ceil(s.length*.95)-1]};}
export function analyze(x){if(!Array.isArray(x.cases)||!x.cases.length||x.cases.length>10000)throw Error('invalid cases');const failures=[];for(const c of x.cases){if(typeof c.expected!=='boolean'||typeof c.observed!=='boolean')throw Error('invalid decision');if(c.expected!==c.observed)failures.push({id:String(c.id??'').slice(0,120),unexpectedAllow:c.observed});}return {count:x.cases.length,failed:failures.length,findings:failures.slice(0,20)};}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{const raw=readFileSync(process.argv[2]??0,'utf8');if(raw.length>8000000)throw Error('input too large');console.log(JSON.stringify(analyze(JSON.parse(raw))));}catch(e){console.error(String(e.message));process.exitCode=1;}}
