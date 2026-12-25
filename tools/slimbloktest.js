// Slimme Start-blok van 10 minuten (Sander 25-12), ook in Verkeer: is een oefenronde klaar en loopt de tijd nog, dan gaat
// het kind in Verkeer verder (na herhalen nieuwe stof in het onderdeel dat het meest terugkwam), zonder andere knoppen.
// Is de tijd om, dan één knop naar deel 2 (verder=1) of terug naar het startscherm met slimklaar=1 (weekvinkje).
// Zonder Slimme Start verandert er niets. Draai: node tools/slimbloktest.js (start zelf een server op poort 8798)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
const POORT=process.env.POORT||8798, URL=`http://127.0.0.1:${POORT}/index.html?schil=1&slim=10&deel=herhaal&volgend=Rekenen`;
let fouten=0; const ok=(c,t)=>{ console.log((c?'✓ ':'✗ ')+t); if(!c) fouten++ };
(async()=>{
  const srv=spawn('python3',['-m','http.server',String(POORT),'--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const c=await b.newContext({viewport:{width:390,height:844}});
  await c.route(u=>!u.href.startsWith(`http://127.0.0.1:${POORT}`),r=>r.abort());
  const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL); await p.waitForTimeout(900);
  await p.evaluate(()=>{ S=nieuweToestand(); Object.assign(S,{naam:'Test',niveau:3,gezin:{code:'TEST'}}); sessionStorage.removeItem('opn-slim-start'); });
  // een ronde helemaal afmaken; herhaal: een herhaalronde met vragen uit één onderdeel
  const ronde=(herhaal)=>p.evaluate(h=>{
    if(h){ const ld=Object.values(LD).find(l=>l.n===3&&l.d==='V'); R={soort:'oef',fouten:true,ld:null,lijst:ld.items.slice(0,3),i:0,antw:[],naam:'Herhalen'}; if(typeof opnSlimVoorbij==='function') opnSlimVoorbij(R); }
    else startRonde(aanbevolen(),'oef');
    R.antw=R.lijst.map(id=>({id,goed:true})); R.i=R.lijst.length-1; volgende();
    const k=document.getElementById('opnSlimVerder'), a=k&&k.querySelector('a');
    return { knop:!!k, tekst:k?k.textContent:'', href:a?a.getAttribute('href'):'', scherm:SCHERM,
      anders:[...document.querySelectorAll('#app .rij button,#app .rij a')].filter(x=>x.offsetParent&&!(k&&k.contains(x))).length }; },herhaal);
  let r=await ronde(true);
  ok(r.scherm==='uitslag'&&r.knop&&/Verder oefenen/.test(r.tekst)&&/nieuwe vragen/.test(r.tekst),'herhaling klaar, tijd over: knop "Verder oefenen" met nieuwe vragen');
  ok(r.anders===0,'tijdens het blok geen andere knoppen onder de uitslag');
  ok(await p.evaluate(()=>{ const b=[...document.querySelectorAll('#opnSlimVerder button')].find(x=>x.textContent==='Stoppen'); return !!b&&!!b.offsetParent }),'kleine knop Stoppen staat erbij');
  await p.evaluate(()=>document.querySelector('#opnSlimVerder button').click()); await p.waitForTimeout(200);
  const na=await p.evaluate(()=>({scherm:SCHERM, soort:R&&R.soort, d:R&&R.ld&&R.ld.d}));
  ok(na.scherm==='spel'&&na.soort==='oef'&&na.d==='V','verder: nieuwe stof in hetzelfde onderdeel ('+na.d+', '+na.scherm+')');
  ok(await p.evaluate(()=>{ R.slimTot=Date.now()-1; R.antw.push({id:R.lijst[0],goed:true}); volgende(); return SCHERM==="uitslag"&&R.lijst.length===1 }),'tijd om midden in een ronde: de ronde stopt na de vraag van nu');
  // over de rondegrens: eindigt de vorige ronde met 2x meerkeuze, dan begint de volgende niet met meerkeuze (keuring 16)
  const grens=await p.evaluate(()=>{ let fout=0; const mk=Object.keys(VRAGEN).filter(id=>isMk(id)&&!VRAGEN[id].bij);
    for(let k=0;k<25;k++){ const vorig={soort:'oef',fouten:false,lijst:[mk[k%mk.length],mk[(k+7)%mk.length]],antw:[{},{}],i:1};
      sessionStorage.setItem('opn-slim-tot',String(Date.now()+600000)); OPN_VAK.verder(vorig); if(R&&R.lijst.length&&isMk(R.lijst[0])) fout++; }
    return {fout, staart:SPREID_STAART}; });
  ok(grens.fout===0&&grens.staart===null,'over de rondegrens nooit 3x meerkeuze op rij (25 rondes, '+grens.fout+' keer fout)');
  // een herhaal- of foutenronde stopt ook na de tijd, na de vraag van nu (keuring 16)
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()+600000)); const ids=Object.keys(VRAGEN).filter(id=>!VRAGEN[id].bij&&losseVraag(id)).slice(0,8);
    startFouten(ids); if(!R||!R.fouten||!R.slimTot) return false; R.slimTot=Date.now()-1; R.antw.push({id:R.lijst[0],goed:true}); volgende(); return SCHERM==='uitslag'&&R.lijst.length===1 }),'herhalen na de tijd: de ronde stopt na de vraag van nu');
  await p.evaluate(()=>sessionStorage.setItem('opn-slim-tot',String(Date.now()+600000)));
  r=await ronde(false);
  ok(r.knop&&/Goed bezig/.test(r.tekst),'daarna gaat het gewoon door tot de tijd om is');
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()+30000)); document.getElementById('opnSlimVerder').remove(); opnSlimNaRonde(document.querySelector('#app .kaart'),R); return /Nog even/.test(document.getElementById('opnSlimVerder').textContent) }),'onder een minuut: "Nog even" in plaats van "Nog 1 min"');
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()-1)); document.querySelector('#opnSlimVerder button').click(); const k=document.getElementById('opnSlimVerder'); return SCHERM==="uitslag"&&!!k&&!!k.querySelector('a') }),'Verder oefenen na de tijd: geen nieuwe ronde, maar de knop naar deel 2');
  await p.evaluate(()=>sessionStorage.setItem('opn-slim-tot',String(Date.now()-1000)));
  r=await ronde(false);
  ok(r.knop&&/deel 2: Rekenen/.test(r.tekst)&&/verder=1/.test(r.href),'tijd om: grote knop door naar deel 2');
  await p.evaluate(()=>sessionStorage.removeItem('opn-slim-volgend'));
  r=await ronde(false);
  ok(r.knop&&/klaar/.test(r.tekst)&&/slimklaar=1/.test(r.href)&&!/verder=1/.test(r.href),'laatste deel klaar: terug met slimklaar=1 (weekvinkje)');
  ok(await p.evaluate(()=>{ opnSlimBalk(); const b=document.getElementById('opnSlim'); return !!b&&/slimklaar=1/.test(b.getAttribute('href')||'') }),'ook het knopje bovenaan wijst naar slimklaar=1');
  await p.evaluate(()=>['opn-slim-tot','opn-slim-deel','opn-slim-volgend'].forEach(k=>sessionStorage.removeItem(k)));
  r=await ronde(false);
  ok(!r.knop&&r.anders>0,'zonder Slimme Start: uitslag zoals altijd');
  ok(!errs.length,'geen scriptfouten'+(errs.length?': '+errs.slice(0,2).join(' | '):''));
  await b.close(); srv.kill(); console.log(fouten?fouten+' fout(en)':'Slimme Start-blok: doorgaan tot de tijd om is'); process.exit(fouten?1:0);
})();
