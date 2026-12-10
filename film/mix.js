// Zet de Aoede-stem onder een opgenomen film: node film/mix.js <film-id> video.mp4 uit.mp4
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { FILMS, filmTijdlijn } = require('./films.js');
const [id, vid, uit] = process.argv.slice(2);
const ctx = {}; new Function('ctx', fs.readFileSync(path.join(__dirname, 'stem/stem.js'), 'utf8') + ';ctx.STEMDUUR=STEMDUUR;')(ctx);
const SD = ctx.STEMDUUR, TL = filmTijdlijn(FILMS[id], z => (SD[z] || {}).duur || 0), duur = TL.T.eind;
const mist = TL.stem.filter(([, z]) => !SD[z]); if (mist.length) throw new Error('geen opname voor: ' + mist.map(x => x[1]).join(' | '));
const args = ['-y', '-loglevel', 'error', '-i', vid], f = [];
TL.stem.forEach(([s, z], i) => { args.push('-i', path.join(__dirname, 'stem', SD[z].bestand)); const ms = Math.round(s * 1000); f.push(`[${i + 1}:a]aresample=44100,adelay=${ms}|${ms}[a${i}]`); });
f.push(TL.stem.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${TL.stem.length}:normalize=0,apad=whole_dur=${duur}[uit]`);
args.push('-filter_complex', f.join(';'), '-map', '0:v', '-map', '[uit]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-t', String(duur), '-movflags', '+faststart', uit);
execFileSync('ffmpeg', args, { stdio: 'inherit' }); console.log('klaar', id, TL.stem.length, 'zinnen', duur, 's');
