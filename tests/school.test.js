// Browsertest schoolaccount (school.js): inloggen met de inlogcode van het kaartje, opslaan bij de functie school,
// samenvatting met alleen getallen, fout- en signaal-events zonder antwoorden of naam. De server is nagebootst.
// Gebruik: node tests/school.test.js
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const POORT = 8793, root = path.join(__dirname, '..'), URL = 'http://localhost:' + POORT + '/';
let fout = 0; const ok = (v, t) => { if (v) console.log('✓ ' + t); else { fout++; console.log('✗ ' + t); } };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(POORT)], { cwd: root, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch(); const fouten = [], verzoeken = [];
  try {
    const c = await b.newContext({ viewport: { width: 1100, height: 900 } });
    await c.addInitScript(() => { window.GEZIN_URL = 'https://pgdnappzbdlukhtjpkhk.supabase.co'; });
    const p = await c.newPage(); p.on('pageerror', e => fouten.push(e.message));
    await p.route('https://media.op-niveau.nl/uitleg/films/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
    await p.route('**/functions/v1/app**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":false}' }));
    await p.route('**/functions/v1/school**', r => {
      const d = JSON.parse(r.request().postData() || '{}'); verzoeken.push({ url: r.request().url(), d });
      const h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
      if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
      if (d.actie === 'aanmelden') return d.code === 'ABCDEFGHJK'
        ? r.fulfill({ status: 200, contentType: 'application/json', headers: h, body: JSON.stringify({ ok: true, id: 'l1', code: 'tok', naam: 'Sanne de Vries', nr: 7, klas: 'groep 7', klasnaam: '7B Zonnebloem', school: 'De Proefschool', staat: null }) })
        : r.fulfill({ status: 400, contentType: 'application/json', headers: h, body: JSON.stringify({ ok: false, fout: 'Deze inlogcode klopt niet. Kijk goed of vraag je leerkracht.' }) });
      if (d.actie === 'sync2') return r.fulfill({ status: 200, contentType: 'application/json', headers: h, body: JSON.stringify({ ok: true, staat: null, verwerkt: (d.events || []).map(e => e.eid) }) });
      return r.fulfill({ status: 400, contentType: 'application/json', headers: h, body: '{"ok":false,"fout":"?"}' });
    });
    await p.goto(URL); await p.waitForTimeout(400);
    ok(await p.$('#scWelkom') !== null, 'welkom: knop "Ik heb een inlogcode van school"');
    await p.click('#scWelkom'); ok(await p.evaluate(() => SCHERM === 'schoolLogin'), 'inlogscherm voor school');
    ok(await p.$('#scLet') === null, 'nog niets geoefend: geen waarschuwing');
    await p.evaluate(() => { noteer(Object.keys(VRAGEN).find(i => losseVraag(i)), true); go('schoolLogin'); });
    ok(await p.$('#scLet') !== null, 'al geoefend zonder kaartje: waarschuwing dat dat niet meegaat');
    await p.fill('#scCode', 'XXXXX-XXXXX'); await p.click('#scStart'); await p.waitForTimeout(300);
    ok(/klopt niet/.test(await p.textContent('#scMelding')), 'verkeerde code: duidelijke melding');
    await p.fill('#scCode', 'abcde-fghjk'); await p.click('#scStart'); await p.waitForTimeout(500);
    const s = await p.evaluate(() => ({ scherm: SCHERM, school: S.school, niveau: S.niveau, gezin: !!S.gezin }));
    ok(s.scherm === 'home' && s.school && s.school.code === 'tok' && s.school.nr === '7', 'ingelogd: beginscherm, token en nummer bewaard');
    ok(s.niveau === 3 && !s.gezin, 'groep 7 begint op niveau 3, geen ouderaccount');
    ok(verzoeken.every(v => /\/functions\/v1\/school\?app=verkeer$/.test(v.url)), 'alles gaat naar de functie school van Verkeer');
    const aan = verzoeken.filter(v => v.d.actie === 'aanmelden');
    ok(aan.length === 2 && aan.every(v => Object.keys(v.d).sort().join() === 'actie,code'), 'aanmelden stuurt alleen actie en code');
    // oefenen: fout -> fout-event (zonder antwoord), noodrem -> signaal vastgelopen
    await p.evaluate(() => {
      const ld = LEERDOELEN.find(l => l.n === 3 && !l.items.some(id => VRAGEN[id].t === 'film' || VRAGEN[id].bij));
      startRonde(ld, 'oef'); for (let i = 0; i < 3; i++) { R.antw.push({ id: R.lijst[R.i], goed: false }); noteer(R.lijst[R.i], false); volgende(); }
      R = null; go('home');
    });
    verzoeken.length = 0; await p.evaluate(() => { S.leessteun = true; return sync(); }); await p.waitForTimeout(300);
    const sy = verzoeken.find(v => v.d.actie === 'sync2');
    ok(!!sy && sy.d.id === 'l1' && sy.d.code === 'tok', 'opslaan: sync2 met id en token');
    ok(sy && sy.d.staat && sy.d.staat.naam === '' && !sy.d.staat.school && !sy.d.staat.pin, 'staat zonder naam, schoolgegevens of pincode');
    ok(sy && !('leessteun' in sy.d.staat) && await p.evaluate(() => S.leessteun === true), 'dyslexiemodus blijft op het apparaat, niet naar de school');
    const geheim = /Sanne|Vries|Zonnebloem|Proefschool/i;
    ok(sy && !geheim.test(JSON.stringify(sy.d)), 'sync2 bevat nergens (ook niet genest) naam, klasnaam of school');
    const sam = sy ? sy.d.samenvatting : {};
    ok(sam && Object.values(sam).every(v => v === '' || typeof v === 'number') && Object.keys(sam).length <= 40, 'samenvatting: alleen getallen, hooguit 40 velden');
    ok(sam['Huidig niveau'] === 3 && sam['Opgaven gemaakt'] === 3 && 'Op examenniveau' in sam && 'Herhalen te laat' in sam && 'Terugval (open)' in sam, 'samenvatting: niveau, opgaven, examenniveau, herhaal te laat, terugval');
    ok(Object.keys(sam).some(k => /^Les 3\w+ %$/.test(k) && sam[k] === 0), 'samenvatting: % goed per les van het eigen niveau');
    const ev = sy ? sy.d.events : [];
    const f = ev.filter(e => e.t === 'fout'), sg = ev.filter(e => e.t === 'signaal');
    ok(f.length === 3 && f.every(e => e.leerdoel && e.opgave && !('gegeven' in e) && !('naam' in e)), 'fout-events: leerdoel en opgave, geen gegeven antwoord');
    ok(sg.length === 1 && sg[0].soort === 'vastgelopen', 'signaal vastgelopen bij de noodrem');
    const sam2 = await p.evaluate(() => samenvattingRij()), sl = Object.keys(sam2);
    ok(sam2['Vastgelopen'] === 1, 'samenvatting: Vastgelopen telt de noodrem (laatste 14 dagen)');
    ok(sl.length <= 40 && sl.findIndex(k => /^Les /.test(k)) > sl.indexOf('Vastgelopen'), 'samenvatting: vaste kolommen eerst, hooguit 40 velden');
    ok(await p.evaluate(() => outbox().length === 0), 'verwerkte events weg uit de wachtrij');
    // terugval: gekende vraag fout
    const tv = await p.evaluate(() => { const id = Object.keys(VRAGEN).find(i => losseVraag(i)); noteer(id, true); noteer(id, true); const k = !!S.w[id].k; noteer(id, false); return { k, tv: samenvattingRij()['Terugval (open)'] }; });
    ok(tv.k && tv.tv === 1, 'terugval: gekende vraag fout telt als terugval');
    // SCHOOL_AAN = false op een apparaat dat al is ingelogd: niets meer naar de school
    await p.addInitScript(() => { window.SCHOOL_AAN = false; }); await p.reload(); await p.waitForTimeout(400);
    verzoeken.length = 0;
    await p.evaluate(async () => { noteer(Object.keys(VRAGEN).find(i => losseVraag(i)), false); gezinEvent({ t: 'signaal', soort: 'test' }); await sync(); go('schoolLogin'); });
    await p.waitForTimeout(300);
    ok(verzoeken.length === 0 && await p.evaluate(() => !!S.school && SCHERM !== 'schoolLogin'), 'school uitgezet: ingelogd apparaat stuurt niets, inlogscherm dicht');
    // ouderhoek: schoolkaart en uitloggen
    await p.evaluate(() => { OUDER_OPEN = true; go('ouder'); });
    ok(/Schoolaccount/.test(await p.textContent('body')) && await p.$('#scUit') !== null, 'ouderhoek: kaart schoolaccount met uitloggen');
    await p.click('#scUit'); ok(await p.evaluate(() => !S.school && SCHERM === 'welkom'), 'uitloggen: account weg van dit apparaat');
    // SCHOOL_AAN = false: geen knop
    const c2 = await b.newContext(); await c2.addInitScript(() => { window.GEZIN_URL = 'https://pgdnappzbdlukhtjpkhk.supabase.co'; window.SCHOOL_AAN = false; });
    const p2 = await c2.newPage(); await p2.route('**/functions/v1/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    await p2.route('https://media.op-niveau.nl/uitleg/films/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
    await p2.goto(URL); await p2.waitForTimeout(300);
    ok(await p2.$('#scWelkom') === null, 'school uitgezet: geen knop');
    ok(fouten.length === 0, 'geen fouten in de pagina' + (fouten.length ? ': ' + fouten.join(' | ') : ''));
  } catch (e) { fout++; console.log('✗ ' + e.message); }
  await b.close(); srv.kill();
  console.log(fout ? fout + ' fout(en)' : 'school: alles goed'); process.exit(fout ? 1 : 0);
})();
