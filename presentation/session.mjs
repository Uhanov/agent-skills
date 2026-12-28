import {readFileSync} from 'node:fs';
import {event} from './events.mjs';
const catalog=new Map(JSON.parse(readFileSync(new URL('../registry/skills.json',import.meta.url),'utf8')).skills.map(s=>[s.id,s]));
const allowed={selected:['running','skipped'],running:['completed','failed','skipped'],completed:[],failed:[],skipped:[]};
const symbols={selected:'○',running:'▶',completed:'✓',failed:'×',skipped:'–'};
const clean=s=>s.replace(/[\\`*_<>\[\]|]/g,'\\$&');
export function createSession(){const state=new Map();let sequence=0;
return {record(input){const e=event(input),meta=catalog.get(e.skillId);if(!meta)throw Error('unknown skill');const old=state.get(e.skillId);if(old?.status===e.status&&old.reason===e.reason)return null;if(old?!allowed[old.status].includes(e.status):!['selected','running'].includes(e.status))throw Error('invalid lifecycle transition');const next={...e,sequence:++sequence,name:meta.name,icon:meta.icon,color:meta.color};state.set(e.skillId,next);return {...next};},snapshot(){return [...state.values()].map(e=>({...e}));},markdown(){return [...state.values()].map(e=>symbols[e.status]+' **'+clean(e.name)+'** · '+e.status+' — '+clean(e.reason)).join('\n');}};}
