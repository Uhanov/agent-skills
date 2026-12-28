import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const registry=JSON.parse(readFileSync(new URL('../registry/skills.json',import.meta.url),'utf8'));
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е');
const words=s=>normalize(s).match(/[\p{L}\p{N}]+/gu)??[];
export function discover(goal){if(typeof goal!=='string'||goal.length>20000)throw Error('invalid goal');const tokens=words(goal);return registry.skills.flatMap(s=>{const matched=s.keywords.filter(k=>{const phrase=words(k);return phrase.length&&tokens.some((_,i)=>phrase.every((w,j)=>tokens[i+j]===w));});if(!matched.length)return [];const score=matched.reduce((n,k)=>n+words(k).length**2,0);return [{id:s.id,path:s.path,matched,score}];}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(discover(process.argv.slice(2).join(' '))));
