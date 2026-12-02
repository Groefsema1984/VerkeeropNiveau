// Laadt de broncode van de app in Node (zonder browser), voor de tests.
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = function laad() {
  const ctx = { console, gezinVuil() { }, gezinEvent() { }, Math, Date, JSON, Object, Array, Set, Map, String, Number, Error };
  vm.createContext(ctx);
  const code = ['teken', 'voorrang', 'inhoud', 'inhoud-vo', 'inhoud-varia', 'motor'].map(f => fs.readFileSync(path.join(__dirname, '..', 'src', f + '.js'), 'utf8')).join('\n');
  vm.runInContext(code + '\n;Object.assign(globalThis,{BORDEN,VRAGEN,LD,LEERDOELEN,NIVEAUS,DOMEINEN,EXAMENS,VRAGENLIJST,voorrangVolgorde,voorrangPaar,maakVoorrangVragen,beeldSvg,kruispuntSvg,idsVanNiveau,ldVanNiveau,kiesExamen,kiesRonde,stap,noteer,controleer,goedeKeuze,fouteKeuze,normInvul})', ctx);
  return ctx;
};
