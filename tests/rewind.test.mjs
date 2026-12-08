import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scenario } from '../workshops/rewind/scenario.js';
import { initialState, applyStep, simulate, inspect, moveBooking, reserveBooking } from '../workshops/rewind/engine.js';

test('initial state has exactly the original chat and calendar',()=>{
 const s=initialState();assert.deepEqual(s.calendar,{tuesday:'Lea',friday:null});assert.equal(s.messages.length,1);assert.equal(s.messages[0].person,'Lea');assert.equal(s.events.length,1);assert.equal(s.confirmations.length,0);
});
test('mail-only rule causes two promises and leaves Tuesday blocked',()=>{
 const s=simulate('mail');assert.deepEqual(s.calendar,{tuesday:'Lea',friday:null});assert.deepEqual(s.confirmations.map(c=>c.person),['Lea','Sam']);assert.equal(inspect(s).doublePromise,true);assert.equal(inspect(s).oldBlocked,true);
});
test('the exact first divergence is Leas confirmation, before Sam asks',()=>{
 let s=initialState();s=applyStep(s,'read-lea',{rule:'mail'});assert.equal(inspect(s).mismatch,false);
 s=applyStep(s,'reply-lea',{rule:'mail'});assert.equal(inspect(s).mismatch,true);assert.equal(s.events.at(-1).kind,'divergence');assert.equal(s.messages.some(m=>m.person==='Sam'),false);
});
test('calendar-first rule saves the move before confirming and rejects second promise',()=>{
 const s=simulate('calendar');assert.deepEqual(s.calendar,{tuesday:null,friday:'Lea'});assert.deepEqual(s.confirmations,[{person:'Lea',slot:'friday'}]);assert.equal(inspect(s).doublePromise,false);assert.equal(inspect(s).mismatch,false);
 assert.equal(s.messages.find(m=>m.person==='Sam'&&m.direction==='out').kind,'alternative');
 const saved=s.events.findIndex(e=>e.id==='move-lea');const confirmed=s.events.findIndex(e=>e.id==='reply-lea');assert.ok(saved<confirmed);assert.equal(s.events[saved].kind,'saved');
});
test('failed writes preserve the old booking and send no confirmations',()=>{
 const s=simulate('calendar',true);assert.deepEqual(s.calendar,{tuesday:'Lea',friday:null});assert.deepEqual(s.confirmations,[]);assert.deepEqual(s.pending,['Lea','Sam']);assert.equal(s.messages.filter(m=>m.direction==='out').length,0);assert.equal(s.finished,true);
});
test('a blocked or failed atomic move never releases the original appointment',()=>{
 for(const c of [{tuesday:'Lea',friday:'Sam'},{tuesday:'Lea',friday:null}]){
  const original=structuredClone(c);const r=moveBooking(c,'Lea','tuesday','friday',true);assert.equal(r.ok,false);assert.deepEqual(r.calendar,original);assert.deepEqual(c,original);
 }
 assert.equal(reserveBooking({tuesday:null,friday:'Lea'},'Sam','friday').ok,false);
});
test('rewinding is a fresh, identical starting state; runs never mutate it',()=>{
 const start=initialState();const snapshot=structuredClone(start);simulate('mail');simulate('calendar');simulate('calendar',true);assert.deepEqual(start,snapshot);assert.deepEqual(initialState(),snapshot);
});
test('both rules consume identical incoming requests in identical order',()=>{
 const incoming=rule=>simulate(rule).messages.filter(m=>m.direction==='in').map(m=>({person:m.person,text:m.text}));assert.deepEqual(incoming('mail'),incoming('calendar'));assert.deepEqual(incoming('mail').map(m=>m.person),['Lea','Sam']);
});
test('same rule produces the same outcome, and template includes failure behavior',()=>{
 assert.deepEqual(simulate('mail'),simulate('mail'));assert.match(scenario.template,/Schlägt die Speicherung fehl/);assert.match(scenario.template,/bisherige Termin unverändert/);
});
