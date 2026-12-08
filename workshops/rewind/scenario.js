// A single complete exercise; future exercises may provide their own scenario.
export const scenario = {
  id: 'bicycle-reschedule',
  title: 'Dreh die Entscheidung zurück',
  slots: [
    { id: 'tuesday', day: 'Dienstag', time: '16:30', initialCustomer: 'Lea' },
    { id: 'friday', day: 'Freitag', time: '16:30', initialCustomer: null }
  ],
  requests: {
    lea: { id: 'lea-request', person: 'Lea', text: 'Können wir meinen Termin auf Freitag um 16:30 verschieben?' },
    sam: { id: 'sam-request', person: 'Sam', text: 'Habt ihr Freitag um 16:30 noch einen Termin für mich?' }
  },
  replies: {
    lea: 'Hallo Lea, dein Termin ist auf Freitag um 16:30 verschoben. Bis dann!',
    sam: 'Hallo Sam, Freitag um 16:30 ist für dich bestätigt. Bis dann!',
    samBusy: 'Hallo Sam, Freitag um 16:30 ist bereits belegt. Lass uns einen anderen Termin finden.'
  },
  rules: {
    mail: { label: 'Nur per Mail bestätigen', short: 'Termin per Mail bestätigen.', steps: ['read-lea', 'reply-lea', 'request-sam', 'read-sam', 'reply-sam', 'audit'] },
    calendar: { label: 'Erst im Kalender umbuchen, dann bestätigen', short: 'Erst speichern. Dann zusagen.', steps: ['read-lea', 'move-lea', 'reply-lea', 'request-sam', 'read-sam', 'reserve-sam', 'reply-sam', 'audit'] }
  },
  template: 'BETRIEBSREGEL: ERST SPEICHERN, DANN BESTÄTIGEN\n\n1. Prüfe den gewünschten Termin im verbindlichen Werkstattkalender.\n2. Buche eine Verschiebung als zusammenhängende Änderung: alten Termin freigeben und neuen Termin für dieselbe Person eintragen.\n3. Bestätige erst nach einer erfolgreichen Speicherung. Prüfe, dass der neue Kalendereintrag zur Bestätigung passt.\n4. Ist der Zieltermin belegt, gib keine Zusage für diesen Termin. Bereite eine Rückfrage nach einer Alternative vor.\n5. Schlägt die Speicherung fehl, bleibt der bisherige Termin unverändert. Keine Terminbestätigung verschicken; den Fall zur menschlichen Prüfung offenhalten.\n6. Auch neue Buchungen müssen vor einer Zusage erfolgreich im Kalender stehen.\n\nVor dem echten Einsatz: Zugriffsrechte, verlässliche Speicherbestätigung, Fehlerbehandlung und gleichzeitige Buchungen im eigenen Kalendersystem prüfen. Diese Simulation verschickt nichts und ist keine fertige Kalenderintegration.'
};
