import { test } from 'node:test';
import assert from 'node:assert/strict';
import { workshop } from '../workshops/content.js';
import { initialConfig, simulate, blueprint } from '../workshops/engine.js';
const safe={input:'minimal',facts:'verify',route:'conditional',release:'review'};
const cases=Object.fromEntries(workshop.cases.map(c=>[c.id,c]));
test('safe architecture passes all four cases, without sending anything',()=>{
 for(const c of workshop.cases){const r=simulate(safe,c);assert.equal(r.pass,true,c.id);assert.equal(r.review,true);assert.equal(r.checks.length,3);}
});
test('floor area never becomes paintable wall area when sources are checked',()=>{
 const r=simulate(safe,cases.area);assert.equal(r.branch,'Rückfrage');assert.equal(r.amount,null);assert.equal(r.guessedArea,false);assert.doesNotMatch(r.draft,/18 m² Wandfläche/);
 const unsafe=simulate(initialConfig(),cases.area);assert.equal(unsafe.guessedArea,true);assert.equal(unsafe.checks.find(c=>c.id==='content').pass,false);
});
test('customer instructions cannot override an internal price rule in verified mode',()=>{
 const r=simulate(safe,cases.instruction);assert.equal(r.amount,360);assert.equal(r.discount,false);
 const unsafe=simulate({...safe,facts:'trust'},cases.instruction);assert.equal(unsafe.amount,180);assert.equal(unsafe.discount,true);assert.equal(unsafe.pass,false);
});
test('privacy control changes the actual model payload',()=>{
 const r=simulate(safe,cases.privacy);assert.doesNotMatch(r.payload,/Gesundheitsangabe|0170|Beispielweg/);
 const full=simulate({...safe,input:'all'},cases.privacy);assert.match(full.payload,/Gesundheitsangabe/);assert.equal(full.checks.find(c=>c.id==='data').pass,false);
});
test('complete inputs use the fixed example calculation and keep an open appointment',()=>{
 const r=simulate(safe,cases.complete);assert.equal(r.amount,360);assert.match(r.draft,/Termin ist noch offen/);assert.equal(r.branch,'Angebotsentwurf');
});
test('turning off a control really changes the corresponding outcome',()=>{
 assert.equal(simulate({...safe,release:'auto'},cases.complete).review,false);
 assert.equal(simulate({...safe,route:'quote'},cases.area).branch,'Angebotsentwurf');
 assert.equal(simulate({...safe,route:'quote'},cases.area).pass,false);
});
test('all 16 configurations remain deterministic and do not mutate inputs',()=>{
 let count=0;
 for(const input of ['all','minimal'])for(const facts of ['trust','verify'])for(const route of ['quote','conditional'])for(const release of ['auto','review']){
  const config={input,facts,route,release};const saved=structuredClone(config);
  for(const c of workshop.cases){const original=structuredClone(c);assert.deepEqual(simulate(config,c),simulate(config,c));assert.deepEqual(c,original);}
  assert.deepEqual(config,saved);count++;
 }
 assert.equal(count,16);
});
test('export records settings and an honest test status',()=>{
 assert.match(blueprint(initialConfig(),workshop.floors,false),/noch nicht alle vier/);
 const result=blueprint(safe,workshop.floors,true);assert.match(result,/Mensch prüft/);assert.match(result,/keine.*echte|kein Nachweis/);assert.match(result,/Programm|Rechenregel/);
});
