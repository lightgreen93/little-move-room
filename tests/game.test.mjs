import test from 'node:test';
import assert from 'node:assert/strict';
import {MOVEMENTS,poolFor,makeRound} from '../dist/movements.js';
import {ARTWORK} from '../dist/artwork.js';
import {DEFAULTS,sanitizeSaved,validateRange,Countdown} from '../dist/core.js';

test('each age group has 18 counted actions and 6 timed poses with artwork',()=>{
 assert.equal(new Set(MOVEMENTS.map(m=>m.id)).size,48);
 for(const level of ['easy','hard']){const group=MOVEMENTS.filter(m=>m.level===level);assert.equal(group.length,24);assert.equal(group.filter(m=>m.yoga).length,6);assert.equal(group.filter(m=>!m.yoga).length,18);}
 for(const m of MOVEMENTS){assert.ok(ARTWORK[m.id]);assert.equal(ARTWORK[m.id].sprite,!m.yoga);if(!m.yoga){assert.equal(ARTWORK[m.id].frames.length,ARTWORK[m.id].neutralFile?3:2);assert.notEqual(...ARTWORK[m.id].frames);}}
});
test('standing and yoga filters combine, and excluded actions are never drawn',()=>{
 const s={...DEFAULTS,level:'hard',type:'yoga',standing:true};
 const pool=poolFor(s);assert.equal(pool.length,3);assert.ok(pool.every(m=>m.yoga&&!m.floor));
 const excluded=pool.map(m=>m.id);assert.equal(makeRound(s,excluded),null);
 const only=pool[0];const others=MOVEMENTS.filter(m=>m.id!==only.id).map(m=>m.id);assert.equal(makeRound(s,others,only.id).movement.id,only.id);
});
test('dice use independent six-sided results and preserve totals for 1–3 dice',()=>{
 for(const dice of [1,2,3])for(const [rng,face] of [[()=>0,1],[()=>.999999,6]]){const r=makeRound({...DEFAULTS,type:'move',dice},[],null,rng);assert.equal(r.dice.length,dice);assert.ok(r.dice.every(d=>d===face));assert.equal(r.quantity,dice*face);}
});
test('number boundaries include 1 and 20, custom single-number range works',()=>{
 assert.equal(makeRound({...DEFAULTS,mode:'number',type:'move'},[],null,()=>0).quantity,1);
 assert.equal(makeRound({...DEFAULTS,mode:'number',type:'move'},[],null,()=>.999999).quantity,20);
 assert.equal(makeRound({...DEFAULTS,mode:'number',type:'move',min:7,max:7}).quantity,7);
 for(const pair of [[0,20],[1,21],[4,3],[1.5,5],[NaN,3]])assert.equal(validateRange(...pair),false);
 assert.equal(validateRange(1,20),true);
});
test('timed poses use 10–30 seconds even with three dice and one-rep settings',()=>{
 for(const [rng,expected] of [[()=>0,10],[()=>.999999,30]]){const r=makeRound({...DEFAULTS,type:'yoga',dice:3,min:1,max:1},[],null,rng);assert.equal(r.quantity,expected);assert.deepEqual(r.dice,[]);}
});
test('avoid immediate repeats when more than one eligible action remains',()=>{
 const s={...DEFAULTS,type:'move'};const first=makeRound(s,[],null,()=>0);const next=makeRound(s,[],first.movement.id,()=>0);assert.notEqual(first.movement.id,next.movement.id);
});
test('invalid saved settings and unknown excluded ids do not break startup',()=>{
 const s=sanitizeSaved({settings:{level:'bad',mode:'bad',dice:99,type:'bad',min:-1,max:100,standing:'yes'},excluded:['e01','e01','junk',null]});assert.deepEqual(s.settings,DEFAULTS);assert.deepEqual(s.excluded,['e01']);assert.deepEqual(sanitizeSaved(null).settings,DEFAULTS);
});
test('countdown accounts for delayed ticks, pause, resume, completion and reset',()=>{
 let now=0;const c=new Countdown(10,()=>now);assert.equal(c.tick(),10);c.start();now=2350;assert.equal(c.tick(),8);c.pause();now=20000;assert.equal(c.tick(),8);c.start();now=27500;assert.equal(c.tick(),1);now=28000;assert.equal(c.tick(),0);assert.equal(c.running,false);c.start();assert.equal(c.running,false);c.reset();assert.equal(c.tick(),10);assert.equal(c.running,false);
});
