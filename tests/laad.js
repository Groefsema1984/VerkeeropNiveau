// Laadt de broncode van de app in Node (zonder browser), voor de tests.
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = function laad() {
  const ctx = { console, gezinVuil() { }, gezinEvent() { }, Math, Date, JSON, Object, Array, Set, Map, String, Number, Error };
  vm.createContext(ctx);
  const code = ['src/rvv', 'src/teken', 'src/voorrang', 'film/films', 'film/stem/stem', 'src/inhoud', 'src/inhoud-vo', 'src/inhoud-varia', 'src/inhoud-extra', 'src/inhoud-gevaar', 'src/inhoud-groep8', 'src/inhoud-groep34', 'src/inhoud-beeld', 'src/inhoud-foto', 'src/inhoud-route', 'src/motor', 'src/route'].map(f => fs.readFileSync(path.join(__dirname, '..', f + '.js'), 'utf8')).join('\n').replace(/^if \(typeof module !== 'undefined'\).*$/m, '');
  vm.runInContext(code + '\n;Object.assign(globalThis,{HOUDBAAR,voorrangHint,voorrangReden,foutEvent,foutType,foutMisc,FOUT_TYPE,FOUT_MISC,zonderInleiding,gewicht,ZONDER_BEELD,S,PROEF_LD,proefArm,vraagAan,routePunt,getalWoord,getalKern,noemtAantal,BORDEN,VRAGEN,LD,LEERDOELEN,NIVEAUS,DOMEINEN,EXAMENS,VRAGENLIJST,VARIA,voorrangVolgorde,voorrangPaar,maakVoorrangVragen,beeldSvg,kruispuntSvg,idsVanNiveau,ldVanNiveau,kiesExamen,kiesToets,kiesRonde,FILMS,filmTijdlijn,losseVraag,stap,noteer,controleer,goedeKeuze,fouteKeuze,normInvul,TWEELING,TWEELINGEN,heeftTweeling,zonderTweelingen,uitspraak,zinEind,soortZin})', ctx);
  return ctx;
};
