import {discover} from './discover.mjs';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function select(goal,{maxSkills=2,maxBytes=12000,exclude=[]}={}){
if(!Number.isInteger(maxSkills)||maxSkills<1||maxSkills>5||!Number.isInteger(maxBytes)||maxBytes<1||maxBytes>100000)throw Error('invalid budget');
if(!Array.isArray(exclude)||exclude.some(id=>typeof id!=='string'))throw Error('invalid exclusions');
const ranked=discover(goal);
let bytes=0;const selected=[],skipped=[];
for(const s of ranked){if(exclude.includes(s.id)){skipped.push({id:s.id,reason:'explicit exclusion'});continue;}const size=readFileSync(new URL('../'+s.path,import.meta.url)).length;if(selected.length>=maxSkills||bytes+size>maxBytes){skipped.push({id:s.id,reason:'budget'});continue;}selected.push({...s,role:selected.length?'support':'primary',bytes:size});bytes+=size;}
return {version:1,selected,skipped,bytes,maxBytes,limitation:'Keyword suggestions only; host confirms relevance. Bytes are not tokens. Reference loading is host-controlled.'};}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(select(process.argv.slice(2).join(' '))));
