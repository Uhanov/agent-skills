import test from 'node:test';import assert from 'node:assert/strict';
import {analyze as contrast} from '../skills/frontend-design/scripts/analyze.mjs';import {analyze as geometry} from '../skills/visual-qa/scripts/analyze.mjs';import {analyze as timing} from '../skills/game-feel/scripts/analyze.mjs';import {analyze as balance} from '../skills/game-balancing/scripts/analyze.mjs';import {discover} from '../scripts/discover.mjs';import {event,markdown} from '../presentation/events.mjs';
test('contrast',()=>{assert.equal(contrast({foreground:'#000000',background:'#ffffff'}).ratio,21);assert.throws(()=>contrast({foreground:'bad',background:'#ffffff'}));});
test('geometry',()=>{assert.equal(geometry({viewportWidth:360,elements:[{left:0,right:400},{left:0,right:500,intentional:true}]}).count,1);});
test('timing',()=>{assert.equal(timing({samples:[10,16,30],budgetMs:16.67}).overBudget,1);assert.throws(()=>timing({samples:[],budgetMs:1}));});
test('balance',()=>{assert.equal(balance({pairs:[{seed:'1',baseline:'loss',candidate:'win'}]}).winRateDelta,1);});
test('discovery',()=>{assert.equal(discover('translate a poem').length,0);assert.ok(discover('database migration').some(s=>s.id==='backend-engineering'));assert.ok(discover('responsive dashboard').some(s=>s.id==='frontend-design'));});
test('presentation',()=>{const e=event({skillId:'game-feel',status:'running',reason:'input review'});assert.match(markdown(e),/running/);assert.throws(()=>event({...e,status:'fake'}));});
