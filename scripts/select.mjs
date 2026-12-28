import {discover} from './discover.mjs';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function select(goal,{maxSkills=2,maxBytes=12000}={}){
if(!Number.isInteger(maxSkills)||maxSkills<1||maxSkills>5||!Number.isInteger(maxBytes)||maxBytes<1||maxBytes>100000)throw Error('invalid budget');
const ranked=discover(goal).sort((a,b)=>b.matched.reduce((n,k)=>n+k.length,0)-a.matched.reduce((n,k)=>n+k.length,0)||a.id.localeCompare(b.id));
let bytes=0;const selected=[],skipped=[];
for(const s of ranked){const size=readFileSync(new URL('../'+s.path,import.meta.url)).length;if(selected.length>=maxSkills||bytes+size>maxBytes){skipped.push({id:s.id,reason:'budget'});continue;}selected.push({...s,role:selected.length?'support':'primary',bytes:size});bytes+=size;}
return {version:1,selected,skipped,bytes,maxBytes,limitation:'Keyword suggestions only; host confirms relevance. Bytes are not tokens. Reference loading is host-controlled.'};}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(select(process.argv.slice(2).join(' '))));
