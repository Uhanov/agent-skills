const statuses=new Set(['selected','running','completed','failed','skipped']);
export function event({skillId,status,reason}){if(!/^[a-z0-9-]{1,64}$/.test(skillId)||!statuses.has(status)||typeof reason!=='string'||reason.length>240||/[\r\n]/.test(reason))throw Error('invalid event');return {version:1,type:'skill.lifecycle',skillId,status,reason};}
export function markdown(e){const v=event(e);return '**'+v.skillId+' — '+v.status+'**: '+v.reason.replace(/[\\`*_<>\[\]]/g,'\\$&');}
