// Calibración: para cada oleada busca el nivel mínimo de un ejército tipo que gana 2 de 3 peleas,
// y compara ese poder con el "poder recomendado" del juego. Sirve para detectar muros y picos.
// Uso:  node game/tools/sim/calib.js --fac 0 --waves 2-40
//   --waves   lista o rango: "10,20,30" o "2-40"
//   --out     carpeta de resultados (por defecto game/tools/sim/out)
// Escribe:  out/calib_<bando>.json  y  out/informe_calib_<bando>.md
const fs = require('fs'), path = require('path');
const { args, startGame, FACN } = require('./common');
const A = args({ fac: 0, waves: '5,10,15,20,25,30,35,40', out: path.join(__dirname, 'out') });
const WAVES = String(A.waves).includes('-') ? (([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))(A.waves.split('-').map(Number)) : String(A.waves).split(',').map(Number);

(async () => {
  fs.mkdirSync(A.out, { recursive: true });
  const { S, errs, close } = await startGame(A.fac);
  await S('calibMode()');
  const res = [];
  for (const w of WAVES) {
    let lo = 0, hi = 60;
    for (let it = 0; it < 7; it++) { const L = (lo + hi) / 2; let wins = 0; for (let k = 0; k < 3; k++) wins += await S('fight(a[0],a[1])', [w, L]); if (wins >= 2) hi = L; else lo = L; }
    const r = await S('setArmy(a[0],a[1])', [w, hi]);
    const row = { w, L: Math.round(hi * 10) / 10, pow: r.pow, rec: r.rec, ratio: Math.round(r.pow / r.rec * 100) / 100 };
    res.push(row); console.log(JSON.stringify(row));
  }
  fs.writeFileSync(path.join(A.out, 'calib_' + A.fac + '.json'), JSON.stringify(res));
  // Informe: un pico es una oleada que pide 2+ niveles más que el promedio de sus vecinas.
  const md = ['# Calibración · ' + FACN[A.fac], '',
    'Nivel = nivel mínimo del ejército tipo para ganar. Relación = poder necesario / poder recomendado (ideal ≈ 0,6–1,0).', '',
    '| Oleada | Nivel | Poder necesario | Recomendado | Relación | |', '|---|---|---|---|---|---|'];
  res.forEach((r, i) => {
    const nb = [res[i - 1], res[i + 1]].filter(Boolean), avg = nb.length ? nb.reduce((a, x) => a + x.L, 0) / nb.length : r.L;
    const flag = r.L - avg >= 2 ? '⚠ pico' : r.ratio > 1.3 ? '⚠ recomendado bajo' : '';
    md.push(`| ${r.w}${r.w % 10 === 0 ? ' (supremo)' : r.w % 5 === 0 ? ' (jefe)' : ''} | ${r.L} | ${r.pow} | ${r.rec} | ${r.ratio} | ${flag} |`);
  });
  if (errs.length) md.push('', '## Errores', ...errs.slice(0, 10).map(x => '- ' + x));
  fs.writeFileSync(path.join(A.out, 'informe_calib_' + A.fac + '.md'), md.join('\n') + '\n');
  console.log('\n' + md.join('\n'));
  await close();
})();
