// ===== Makerstoegang (master.js) in Verkeer op Niveau =====
// Het startscherm van de Op Niveau-app opent een vak met #gsm=<code>; master.js controleert die en onthoudt hem.
// Is dit apparaat ontgrendeld (gsMaster) en niet gekoppeld aan een kind, dan werkt Verkeer zonder ouderomgeving:
// alles open op dit apparaat, geen instaptoets-slot, niets naar de server. Een gekoppeld apparaat blijft gewoon synchroniseren.
if (typeof gsMaster === 'function' && gsMaster() && !S.gezin) {
  GEZIN.url = '';
  opnTestStap = () => false;
}
