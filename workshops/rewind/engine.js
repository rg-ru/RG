import { scenario } from './scenario.js';
const clone = value => structuredClone(value);
const incoming = request => ({...request, direction:'in', kind:'request'});
export function initialState() {
  return {
    calendar:Object.fromEntries(scenario.slots.map(s=>[s.id,s.initialCustomer])),
    messages:[incoming(scenario.requests.lea)], confirmations:[], pending:[],
    moveOutcome:null, reservationOutcome:null,
    events:[{id:'initial',number:0,title:'Leas Anfrage wartet.',detail:'Dienstag 16:30 ist für Lea gebucht. Freitag 16:30 ist frei.',kind:'start'}],
    finished:false
  };
}
// Calendar writes are atomic in this model: failed writes never release a slot.
export function moveBooking(calendar, person, from, to, failWrites = false) {
  if(calendar[from]!==person)return {ok:false,calendar:clone(calendar),reason:'source'};
  if(calendar[to]!==null)return {ok:false,calendar:clone(calendar),reason:'occupied'};
  if(failWrites)return {ok:false,calendar:clone(calendar),reason:'write'};
  return {ok:true,calendar:{...calendar,[from]:null,[to]:person},reason:null};
}
export function reserveBooking(calendar, person, slot, failWrites = false) {
  if(calendar[slot]!==null)return {ok:false,calendar:clone(calendar),reason:'occupied'};
  if(failWrites)return {ok:false,calendar:clone(calendar),reason:'write'};
  return {ok:true,calendar:{...calendar,[slot]:person},reason:null};
}
export function inspect(state) {
  const friday=state.confirmations.filter(c=>c.slot==='friday');
  return {
    promises:friday.length,
    doublePromise:friday.length>1,
    mismatch:friday.some(c=>state.calendar.friday!==c.person),
    oldBlocked:friday.some(c=>c.person==='Lea')&&state.calendar.tuesday==='Lea',
    pending:state.pending.length
  };
}
export function applyStep(previous, action, {rule='mail',failWrites=false}={}) {
  const state=clone(previous);
  if(state.finished)return state;
  const event={id:action,number:state.events.length,title:'',detail:'',kind:'normal'};
  const addReply=(person,text,kind)=>state.messages.push({id:`reply-${person.toLowerCase()}`,person,direction:'out',kind,text});
  const confirm=(person,text)=>{addReply(person,text,'confirmation');state.confirmations.push({person,slot:'friday'});};
  const hold=person=>{if(!state.pending.includes(person))state.pending.push(person);};
  if(action==='read-lea') {
    event.title='Freitag wird im Kalender geprüft.';event.detail=state.calendar.friday===null?'16:30 ist noch frei. Lea steht weiterhin am Dienstag.':'16:30 ist bereits belegt.';
  } else if(action==='move-lea') {
    state.moveOutcome=moveBooking(state.calendar,'Lea','tuesday','friday',failWrites);
    state.calendar=state.moveOutcome.calendar;
    event.title=state.moveOutcome.ok?'Umbuchung gespeichert.':'Umbuchung nicht gespeichert.';
    event.detail=state.moveOutcome.ok?'Dienstag ist freigegeben. Lea steht jetzt am Freitag um 16:30.':'Der bisherige Dienstagstermin bleibt erhalten. Freitag wurde nicht für Lea reserviert.';
    event.kind=state.moveOutcome.ok?'saved':'blocked';
  } else if(action==='reply-lea') {
    if(rule==='mail'||(state.moveOutcome?.ok&&state.calendar.friday==='Lea')) {
      confirm('Lea',scenario.replies.lea);
      if(rule==='mail') {event.title='Hier laufen Mail und Kalender auseinander.';event.detail='Lea erhält die Zusage für Freitag. Es gab aber keine Umbuchung: Dienstag bleibt belegt, Freitag bleibt frei.';event.kind='divergence';}
      else {event.title='Lea erhält die Bestätigung.';event.detail='Die Speicherung ist erfolgreich. Nachricht und Kalender nennen denselben Termin.';event.kind='confirmed';}
    } else {hold('Lea');event.title='Keine Zusage an Lea.';event.detail='Ohne erfolgreich gespeicherte Umbuchung bleibt der Fall zur Prüfung offen.';event.kind='blocked';}
  } else if(action==='request-sam') {
    state.messages.push(incoming(scenario.requests.sam));event.title='Sam fragt denselben Platz an.';event.detail='Die zweite Anfrage gilt ebenfalls für Freitag um 16:30.';
  } else if(action==='read-sam') {
    event.title='Sam: Kalender erneut gelesen.';event.detail=state.calendar.friday===null?'Freitag 16:30 wird weiterhin als frei gemeldet.':`Freitag 16:30 ist für ${state.calendar.friday} eingetragen.`;
  } else if(action==='reserve-sam') {
    state.reservationOutcome=reserveBooking(state.calendar,'Sam','friday',failWrites);
    state.calendar=state.reservationOutcome.calendar;
    if(state.reservationOutcome.ok){event.title='Sams Buchung gespeichert.';event.detail='Freitag 16:30 ist jetzt verbindlich für Sam eingetragen.';event.kind='saved';}
    else if(state.reservationOutcome.reason==='occupied'){event.title='Kein zweiter Kalendereintrag.';event.detail='Lea belegt den Platz bereits. Für Sam wird keine Buchung angelegt.';}
    else {event.title='Auch Sams Buchung scheitert.';event.detail='Der Kalender konnte nicht speichern. Es entsteht keine Reservierung.';event.kind='blocked';}
  } else if(action==='reply-sam') {
    if(rule==='mail'||(state.reservationOutcome?.ok&&state.calendar.friday==='Sam')) {
      confirm('Sam',scenario.replies.sam);event.title=rule==='mail'?'Sam erhält ebenfalls eine Zusage.':'Sam erhält die Bestätigung.';event.detail=rule==='mail'?'Zwei Personen haben Freitag 16:30 zugesagt bekommen. Der Kalender enthält noch immer keinen Freitags-Eintrag.':'Die Zusage folgt auf die erfolgreiche Speicherung.';event.kind=rule==='mail'?'conflict':'confirmed';
    } else if(state.reservationOutcome?.reason==='occupied') {
      addReply('Sam',scenario.replies.samBusy,'alternative');event.title='Sam erhält keine zweite Zusage.';event.detail='Die Nachricht erklärt, dass Freitag belegt ist, und fragt nach einem anderen Termin.';
    } else {hold('Sam');event.title='Keine Zusage an Sam.';event.detail='Auch dieser Fall bleibt wegen des Speicherfehlers zur Prüfung offen.';event.kind='blocked';}
  } else if(action==='audit') {
    const result=inspect(state);state.finished=true;
    if(result.doublePromise){event.title='Zwei Zusagen. Ein Platz.';event.detail='Zusätzlich blockiert Leas alter Dienstagstermin weiterhin den Kalender.';event.kind='conflict';}
    else if(result.pending){event.title='Speicherfehler sicher aufgefangen.';event.detail='Keine ungespeicherte Buchung wurde bestätigt. Die offenen Fälle müssen Menschen prüfen.';event.kind='blocked';}
    else {event.title='Kalender und Nachrichten stimmen überein.';event.detail='Lea hat Freitag. Sam hat keine Zusage für diesen Platz. Dienstag ist wieder frei.';event.kind='saved';}
  } else throw new Error(`Unknown scenario action: ${action}`);
  state.events.push(event);return state;
}
export function simulate(rule='mail',failWrites=false) {
  return scenario.rules[rule].steps.reduce((state,step)=>applyStep(state,step,{rule,failWrites}),initialState());
}
