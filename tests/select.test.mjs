import test from 'node:test';import assert from 'node:assert/strict';import {select} from '../scripts/select.mjs';
test('Russian selection',()=>assert.ok(select('миграция базы').selected.some(s=>s.id==='backend-engineering')));
test('budget',()=>{assert.equal(select('responsive dashboard',{maxBytes:1}).selected.length,0);assert.equal(select('responsive dashboard vue nuxt',{maxSkills:1}).selected.length,1);});
test('unrelated',()=>assert.equal(select('translate a poem').selected.length,0));
