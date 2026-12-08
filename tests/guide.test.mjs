import test from 'node:test';
import assert from 'node:assert/strict';
import { guidedSteps, introduction } from '../workshops/guide-content.js';
import { replayIntroduction } from '../workshops/rewind/intro-content.js';
import { workshop } from '../workshops/content.js';
import { initialConfig, simulate } from '../workshops/engine.js';

test('guided decisions cover every control and use existing scenarios and choices',()=>{
  assert.equal(guidedSteps.length,4);
  assert.deepEqual(new Set(guidedSteps.map(s=>s.floor)),new Set(workshop.floors.map(f=>f.id)));
  for(const s of guidedSteps){
    assert.ok(workshop.cases.some(c=>c.id===s.caseId));
    assert.ok(workshop.floors.find(f=>f.id===s.floor).choices.some(c=>c.value===s.safe));
  }
});
test('the recommended guided choices pass all four actual engine cases',()=>{
  const config=Object.fromEntries(guidedSteps.map(s=>[s.floor,s.safe]));
  for(const c of workshop.cases)assert.equal(simulate(config,c).pass,true,c.id);
});
test('each guided decision exposes a real risk in its own teaching case',()=>{
  const safe=Object.fromEntries(guidedSteps.map(s=>[s.floor,s.safe]));
  for(const s of guidedSteps){
    const config={...safe,[s.floor]:initialConfig()[s.floor]};
    const c=workshop.cases.find(c=>c.id===s.caseId);
    assert.equal(simulate(config,c).pass,false,s.floor);
  }
});
test('both introductions explain a situation before the task',()=>{
  assert.equal(introduction.length,3);assert.equal(replayIntroduction.length,3);
  assert.match(introduction[0].text,/Kunden/);
  assert.match(introduction[1].text,/Boden/);
  assert.match(replayIntroduction[0].text,/Dienstag/);
  assert.match(replayIntroduction[1].text,/Sam/);
  assert.match(replayIntroduction[2].text,/Betriebsregel/);
});
