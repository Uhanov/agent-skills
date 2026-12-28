import test from 'node:test';import assert from 'node:assert/strict';import {discover} from '../scripts/discover.mjs';import {select} from '../scripts/select.mjs';
test('word boundaries avoid substring matches',()=>{assert.equal(discover('translate a paragraph').some(s=>s.id==='rag-engineering'),false);assert.equal(discover('debugger').some(s=>s.id==='debugging'),false);});
test('multilingual phrases',()=>{assert.equal(discover('векторный поиск')[0].id,'rag-engineering');assert.equal(discover('Datenbankmigration')[0].id,'backend-engineering');assert.equal(discover('DATABASE MIGRATION')[0].id,'backend-engineering');});
test('explicit exclusion',()=>{const r=select('responsive dashboard',{exclude:['frontend-design']});assert.equal(r.selected.some(s=>s.id==='frontend-design'),false);assert.ok(r.skipped.some(s=>s.reason==='explicit exclusion'));});
test('phrase ranking',()=>assert.equal(discover('game audio animation')[0].id,'game-audio'));
