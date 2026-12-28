import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const registry=JSON.parse(readFileSync(new URL('../registry/skills.json',import.meta.url),'utf8'));
export function discover(goal){if(typeof goal!=='string'||goal.length>20000)throw Error('invalid goal');const normalized=goal.toLowerCase();return registry.skills.flatMap(s=>{const matched=s.keywords.filter(k=>normalized.includes(k));return matched.length?[{id:s.id,path:s.path,matched}]:[]});}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(discover(process.argv.slice(2).join(' '))));
