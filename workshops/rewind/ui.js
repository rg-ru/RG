import { scenario } from './scenario.js';
import { initialState, applyStep, inspect } from './engine.js';
import { explainReplay } from './intro.js';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
class DecisionReplay {
  constructor(root) {
    this.root=root;this.timer=null;this.typing=null;this.animations=new Set();
    root.innerHTML=`<div class="replay-console"><div class="replay-console-head"><span><b>RG</b> REPLAY / FAHRRADWERKSTATT</span><button class="replay-quiet" data-action="reset">Neu starten</button></div><div data-controls></div><div class="replay-progress" role="progressbar" aria-label="Ereignisfortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span data-progress></span></div><div data-rule-picker></div><div class="replay-board"><section class="replay-chat"><div class="replay-panel-head"><span class="replay-panel-index">01</span><h2>Kundenchat</h2><span>Simulierte Nachrichten</span></div><div class="replay-message-list" data-messages></div><div data-pending></div></section><section class="replay-calendar"><div class="replay-panel-head"><span class="replay-panel-index">02</span><h2>Werkstattkalender</h2><span>Ein Platz je Termin</span></div><div data-calendar></div><div data-calendar-note></div></section><section class="replay-timeline"><div class="replay-panel-head"><span class="replay-panel-index">03</span><h2>Ereignisverlauf</h2><span>Was passiert wann?</span></div><ol class="replay-event-list" data-events></ol></section></div><div data-outcome></div><p class="replay-live" data-live role="status" aria-live="polite" aria-atomic="true"></p><div class="replay-console-foot">Simulation mit Beispieldaten · Zustände nur im Browser · Kein Login · Kein Tracking</div></div><div data-comparison></div><div data-template-section></div>`;
    root.addEventListener('click',event=>{const b=event.target.closest('button[data-action]');if(!b||!root.contains(b))return;this.act(b.dataset.action);});
    root.addEventListener('change',event=>{
      if(event.target.name==='operating-rule'){this.rule=event.target.value;if(this.rule==='mail')this.failWrites=false;this.render();this.root.querySelector(`[name="operating-rule"][value="${this.rule}"]`).focus({preventScroll:true});}
      if(event.target.matches('[data-fail-write]'))this.failWrites=event.target.checked;
    });
    reduced.addEventListener('change',()=>{if(reduced.matches){this.animations.forEach(a=>a.cancel());this.finishTyping();if(this.phase==='running')this.skip();}});
    this.reset();
  }
  stop(){clearTimeout(this.timer);this.timer=null;this.finishTyping();}
  finishTyping(){if(this.typing!==null)clearInterval(this.typing);this.typing=null;this.root.querySelectorAll('[data-type-text]').forEach(n=>{n.textContent=n.dataset.typeText;});}
  animate(el,frames,duration=420){if(reduced.matches||!el?.animate)return;const a=el.animate(frames,{duration,easing:'cubic-bezier(.22,1,.36,1)'});this.animations.add(a);a.finished.then(()=>this.animations.delete(a),()=>this.animations.delete(a));}
  reset(){this.stop();this.animations.forEach(a=>a.cancel());this.state=initialState();this.baseline=null;this.phase='ready';this.runKind='baseline';this.rule='mail';this.failWrites=false;this.index=0;this.playing=false;this.render();this.say('Ausgangslage: Lea am Dienstag um 16:30. Freitag um 16:30 ist frei.');}
  say(text){this.root.querySelector('[data-live]').textContent=text;}
  act(action){
    if(action==='start')this.start();
    else if(action==='pause'){this.playing=!this.playing;clearTimeout(this.timer);this.timer=null;this.renderControls();if(this.playing)this.schedule();}
    else if(action==='next'){clearTimeout(this.timer);this.advance();}
    else if(action==='skip')this.skip();
    else if(action==='rewind')this.rewind();
    else if(action==='breakpoint'){const event=this.root.querySelector('.replay-breakpoint')?.closest('li');event?.focus({preventScroll:true});event?.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'center'});}
    else if(action==='reset'){this.reset();this.root.querySelector('[data-action="start"]').focus({preventScroll:true});}
    else if(action==='copy')this.copy();
  }
  start(){
    if(!['ready','choosing'].includes(this.phase))return;
    this.stop();this.runKind=this.baseline?'replay':'baseline';if(this.runKind==='baseline'){this.rule='mail';this.failWrites=false;}
    this.state=initialState();this.index=0;this.phase='running';this.playing=!reduced.matches;
    if(reduced.matches)this.skip();else this.advance();
  }
  schedule(){clearTimeout(this.timer);this.timer=setTimeout(()=>this.advance(),1050);}
  advance({instant=false}={}){
    if(this.phase!=='running')return;
    clearTimeout(this.timer);this.finishTyping();
    const oldCount=this.state.messages.length;
    const oldPosition=this.root.querySelector('.replay-booking[data-person="Lea"]')?.getBoundingClientRect();
    const steps=scenario.rules[this.rule].steps;
    this.state=applyStep(this.state,steps[this.index++],{rule:this.rule,failWrites:this.failWrites});
    if(this.index===steps.length){this.phase='complete';this.playing=false;if(this.runKind==='baseline')this.baseline=structuredClone(this.state);}
    this.render();
    if(!instant){
      const booking=this.root.querySelector('.replay-booking[data-person="Lea"]');
      if(oldPosition&&booking){const now=booking.getBoundingClientRect();if(Math.abs(oldPosition.top-now.top)>5)this.animate(booking,[{transform:`translate(${oldPosition.left-now.left}px,${oldPosition.top-now.top}px)`},{transform:'translate(0,0)'}],600);}
      this.animate(this.root.querySelector('.replay-event-list li:last-child'),[{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}]);
      if(this.state.messages.length>oldCount)this.typeMessage(this.state.messages.at(-1).id);
    }
    this.say(this.state.events.at(-1).title+' '+this.state.events.at(-1).detail);
    if(this.phase==='running'&&this.playing)this.schedule();
  }
  skip(){this.stop();this.playing=false;while(this.phase==='running')this.advance({instant:true});this.finishTyping();}
  typeMessage(id){
    const node=this.root.querySelector(`[data-message="${id}"] [data-type-text]`);if(!node||reduced.matches)return;
    const text=node.dataset.typeText;node.textContent='';let i=0;
    this.typing=setInterval(()=>{i=Math.min(text.length,i+5);node.textContent=text.slice(0,i);if(i===text.length)this.finishTyping();},18);
  }
  rewind(){
    if(this.phase!=='complete'||!this.baseline)return;
    this.stop();const oldPosition=this.root.querySelector('.replay-booking[data-person="Lea"]')?.getBoundingClientRect();
    this.state=initialState();this.index=0;this.phase='choosing';this.playing=false;this.render();
    const booking=this.root.querySelector('.replay-booking[data-person="Lea"]');if(booking&&oldPosition){const now=booking.getBoundingClientRect();this.animate(booking,[{transform:`translate(${oldPosition.left-now.left}px,${oldPosition.top-now.top}px)`},{transform:'translate(0,0)'}],500);}
    this.animate(this.root.querySelector('[data-events]'),[{opacity:.2,transform:'translateY(-28px)'},{opacity:1,transform:'translateY(0)'}],440);
    this.root.querySelector('#rule-title').focus({preventScroll:true});this.root.querySelector('[data-rule-picker]').scrollIntoView({behavior:'instant',block:'start'});
    this.say('Zurück am selben Ausgangspunkt. Lea steht wieder am Dienstag. Freitag ist frei. Sam hat noch nicht angefragt. Wähle jetzt die Betriebsregel.');
  }
  renderControls(){
    const controls=this.root.querySelector('[data-controls]');const current=this.phase==='choosing'?'Ausgangspunkt wiederhergestellt':this.phase==='complete'?'Lauf abgeschlossen':this.phase==='running'?(this.playing?'Ablauf läuft':'Ablauf pausiert'):'Ausgangslage';
    controls.innerHTML=`<div class="replay-toolbar"><div><span class="replay-phase">${this.runKind==='replay'?'Erneuter Lauf':'Erster Lauf'} · ${current}</span><p>${esc(scenario.rules[this.rule].short)}</p>${this.failWrites?'<p class="replay-test-flag">Fehlertest: Der Kalender kann nicht speichern.</p>':''}</div><div class="replay-actions">${this.phase==='ready'?'<button class="replay-primary" data-action="start">Ablauf starten</button>':this.phase==='choosing'?'<button class="replay-primary" data-action="start">Gleichen Fall erneut abspielen</button>':this.phase==='running'?`<button class="replay-secondary" data-action="pause">${this.playing?'Pause':'Weiter abspielen'}</button><button class="replay-secondary" data-action="next">Nächster Schritt</button><button class="replay-primary" data-action="skip">Zum Ergebnis springen</button>`:`${this.runKind==='baseline'?'<button class="replay-secondary" data-action="breakpoint">Fehlerstelle zeigen</button>':''}<button class="replay-primary" data-action="rewind">Zur Entscheidung zurück</button>`}</div></div>`;
    const progress=this.phase==='choosing'||this.phase==='ready'?0:this.index/scenario.rules[this.rule].steps.length*100;
    this.root.querySelector('[data-progress]').style.width=`${progress}%`;const bar=this.root.querySelector('[role="progressbar"]');bar.setAttribute('aria-valuenow',String(Math.round(progress)));bar.setAttribute('aria-valuetext',`${this.index} von ${scenario.rules[this.rule].steps.length} Ereignissen abgespielt`);
  }
  rulePicker(){return this.phase==='choosing'?`<div class="replay-rule-box"><div><p class="eyebrow">Die Entscheidung</p><h2 id="rule-title" tabindex="-1">Ändere die Regel.<br>Der Fall bleibt gleich.</h2><p>Lea und Sam stellen dieselben Anfragen in derselben Reihenfolge. Du änderst nur, wann der Betrieb eine Zusage geben darf.</p></div><div><fieldset><legend>Betriebsregel wählen</legend>${Object.entries(scenario.rules).map(([id,r])=>`<label class="replay-rule"><input type="radio" name="operating-rule" value="${id}" ${this.rule===id?'checked':''}><span>${esc(r.label)}</span></label>`).join('')}</fieldset>${this.rule==='calendar'?`<label class="replay-failure"><input type="checkbox" data-fail-write ${this.failWrites?'checked':''}><span>Speichern im Kalender scheitern lassen<small>Zusätzlicher Fehlertest: Keine Zusage ohne erfolgreiche Speicherung.</small></span></label>`:''}</div></div>`:'';}
  render(){
    const focused=this.root.contains(document.activeElement)?document.activeElement?.dataset.action:null;
    this.renderControls();this.root.querySelector('[data-rule-picker]').innerHTML=this.rulePicker();
    this.root.querySelector('[data-messages]').innerHTML=this.state.messages.map(m=>`<article class="replay-message ${m.direction==='out'?'is-out':'is-in'} ${m.kind==='confirmation'?'is-confirmation':''}" data-message="${m.id}"><div><strong>${m.direction==='in'?esc(m.person):`Werkstatt an ${esc(m.person)}`}</strong><span>${m.direction==='in'?'Anfrage':m.kind==='confirmation'?'Zusage · simuliert':'Keine Terminzusage'}</span></div><p><span class="replay-sr">${esc(m.text)}</span><span class="replay-ghost" aria-hidden="true">${esc(m.text)}</span><span aria-hidden="true" data-type-text="${esc(m.text)}">${esc(m.text)}</span></p></article>`).join('');
    this.root.querySelector('[data-pending]').innerHTML=this.state.pending.length?`<div class="replay-pending"><strong>Zur Prüfung offen</strong><p>${this.state.pending.map(esc).join(' und ')}: Speicherung fehlgeschlagen. Keine Bestätigung freigegeben. Dies ist ein interner Hinweis, keine Kundennachricht.</p></div>`:'';
    this.root.querySelector('[data-calendar]').innerHTML=`<div class="replay-calendar-caption">Verbindlicher Kalenderstand</div>${scenario.slots.map(slot=>`<div class="replay-slot ${this.state.calendar[slot.id]?'is-booked':'is-free'}" data-slot="${slot.id}"><div><strong>${slot.day}</strong><span>${slot.time}</span></div>${this.state.calendar[slot.id]?`<div class="replay-booking" data-person="${esc(this.state.calendar[slot.id])}"><span class="replay-person">${esc(this.state.calendar[slot.id].slice(0,1))}</span><span><strong>${esc(this.state.calendar[slot.id])}</strong><small>Im Kalender eingetragen</small></span></div>`:'<span class="replay-free">Frei · kein Eintrag</span>'}</div>`).join('')}`;
    const check=inspect(this.state);
    this.root.querySelector('[data-calendar-note]').innerHTML=`<div class="replay-calendar-note"><strong>${check.promises} ${check.promises===1?'Zusage':'Zusagen'} für Freitag 16:30</strong><p>${check.doublePromise?'Zwei Zusagen für einen Platz. Der Kalender kennt keine der beiden Buchungen.':check.mismatch?'Lea hat eine Freitags-Zusage. Der Kalender zeigt Freitag trotzdem als frei.':this.state.pending.length?'Ohne erfolgreiche Speicherung wird nichts bestätigt.':'Nur der Kalendereintrag belegt einen Platz. Eine Nachricht allein ändert ihn nicht.'}</p></div>`;
    this.root.querySelector('[data-events]').innerHTML=this.state.events.map(e=>`<li tabindex="-1" class="replay-event ${['divergence','conflict'].includes(e.kind)?'is-fault':''} ${e.kind==='blocked'?'is-blocked':''}"><span class="replay-event-number">${String(e.number).padStart(2,'0')}</span><div>${e.kind==='divergence'?'<span class="replay-breakpoint">Genau hier entsteht der Fehler</span>':''}<strong>${esc(e.title)}</strong><p>${esc(e.detail)}</p></div></li>`).join('');
    this.root.querySelector('[data-outcome]').innerHTML=this.phase==='complete'?`<div class="replay-outcome"><span>${check.doublePromise?'!':check.pending?'…':'✓'}</span><div><h3>${check.doublePromise?'Zwei Zusagen. Ein Platz.':check.pending?'Keine ungespeicherte Zusage.':'Eine Zusage. Ein Kalendereintrag.'}</h3><p>${check.doublePromise?'Lea und Sam erwarten denselben Freitagstermin. Leas alter Dienstagstermin blockiert weiterhin den Kalender.':check.pending?'Der Kalender ist unverändert. Lea und Sam warten auf interne Prüfung. Keine Terminbestätigung wurde verschickt.':'Lea ist am Freitag eingetragen. Sam erhält keine zweite Zusage. Dienstag ist wieder frei.'}</p></div></div>`:'';
    this.root.querySelector('[data-comparison]').innerHTML=this.phase==='complete'&&this.runKind==='replay'?this.comparison():'';
    this.root.querySelector('[data-template-section]').innerHTML=this.phase==='complete'&&this.runKind==='replay'&&this.rule==='calendar'?`<section class="replay-template"><div><p class="eyebrow">Für deinen Betrieb</p><h2>Speichern ist ein Schritt.<br>Bestätigen ein anderer.</h2><p>Lege fest, welcher Systemstand vor einer Zusage nachweislich vorliegen muss – und was bei einem Fehler passiert.</p></div><div><label for="replay-template">Kopierbare Betriebsregel</label><textarea id="replay-template" data-template readonly spellcheck="false">${esc(scenario.template)}</textarea><button class="replay-primary" data-action="copy">Regel kopieren</button></div></section>`:'';
    const messages=this.root.querySelector('[data-messages]');messages.scrollTop=messages.scrollHeight;const events=this.root.querySelector('[data-events]');events.scrollTop=events.scrollHeight;
    if(focused)(this.root.querySelector(`[data-action="${focused}"]`)||this.root.querySelector('.replay-actions button'))?.focus({preventScroll:true});
  }
  comparison(){
    const views=[{title:'Erster Lauf',rule:scenario.rules.mail.label,state:this.baseline},{title:'Erneuter Lauf',rule:scenario.rules[this.rule].label,state:this.state}];
    return `<section class="replay-comparison" aria-labelledby="comparison-title"><p class="eyebrow">Derselbe Fall · dieselbe Reihenfolge</p><h2 id="comparison-title">Was hat die Regel verändert?</h2><div class="replay-comparison-grid">${views.map(v=>{const c=inspect(v.state);return `<article><div class="replay-comparison-top"><span>${v.title}</span><strong>${esc(v.rule)}</strong></div><dl><div><dt>Kalender: Dienstag 16:30</dt><dd>${v.state.calendar.tuesday?esc(v.state.calendar.tuesday):'Frei'}</dd></div><div><dt>Kalender: Freitag 16:30</dt><dd>${v.state.calendar.friday?esc(v.state.calendar.friday):'Frei'}</dd></div><div><dt>Was Lea gesagt wurde</dt><dd>${v.state.confirmations.some(x=>x.person==='Lea')?'Freitag 16:30 bestätigt.':'Keine Terminzusage. Fall zur Prüfung offen.'}</dd></div><div><dt>Was Sam gesagt wurde</dt><dd>${v.state.confirmations.some(x=>x.person==='Sam')?'Freitag 16:30 bestätigt.':v.state.pending.includes('Sam')?'Keine Terminzusage. Fall zur Prüfung offen.':'Freitag belegt. Nach anderer Zeit gefragt.'}</dd></div><div><dt>Konflikt</dt><dd>${c.doublePromise?'Doppelzusage: Mail bestätigt, Kalender wurde nicht geändert.':c.pending?'Keine Doppelzusage. Speicherfehler hält die Fälle offen.':'Keine Doppelzusage. Der Kalender wurde vor der Zusage geändert.'}</dd></div></dl></article>`;}).join('')}</div>${this.rule==='mail'?'<p class="replay-comparison-note">Die Mail-Regel ist unverändert. Deshalb entsteht der Fehler erneut. Spule zurück und ändere die Reihenfolge.</p>':''}</section>`;
  }
  async copy(){const area=this.root.querySelector('[data-template]');try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(area.value);if(this.root.contains(area))this.say('✓ Betriebsregel kopiert. Vor dem echten Einsatz an euren Kalender und eure Zuständigkeiten anpassen.');}catch{if(!this.root.contains(area))return;area.focus({preventScroll:true});area.select();area.setSelectionRange(0,area.value.length);this.say('Die Regel ist markiert. Wähle Kopieren im Auswahlmenü oder nutze Strg+C / ⌘C.');}}
}
const replayRoot=document.querySelector('#replay-app');
explainReplay(replayRoot,()=>new DecisionReplay(replayRoot));
