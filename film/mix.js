// Zet de Aoede-stem onder een opgenomen film: node film/mix.js <film-id> video.mp4 uit.mp4
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [id, vid, uit] = process.argv.slice(2);
const ctx = {}; new Function('ctx', fs.readFileSync(path.join(__dirname, 'films.js'), 'utf8') + ';' + fs.readFileSync(path.join(__dirname, 'stem/stem.js'), 'utf8') + ';ctx.FILMS=FILMS;ctx.STEMDUUR=STEMDUUR;')(ctx);
const F = ctx.FILMS[id], stem = F.stem, duur = F.tijden.eind;
const args = ['-y', '-loglevel', 'error', '-i', vid], f = [];
stem.forEach(([s, z], i) => { args.push('-i', path.join(__dirname, 'stem', ctx.STEMDUUR[z].bestand)); const ms = Math.round(s * 1000); f.push(`[${i + 1}:a]aresample=44100,adelay=${ms}|${ms}[a${i}]`); });
f.push(stem.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${stem.length}:normalize=0,apad=whole_dur=${duur}[uit]`);
args.push('-filter_complex', f.join(';'), '-map', '0:v', '-map', '[uit]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-t', String(duur), '-movflags', '+faststart', uit);
execFileSync('ffmpeg', args, { stdio: 'inherit' }); console.log('klaar', stem.length, 'zinnen');
