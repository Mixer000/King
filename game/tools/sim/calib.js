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
  const { E, errs, close } = await startGame(A.fac, 'Cal');
  await E(`(()=>{G.tut=99;G.auto=true;requestAnimationFrame=()=>0;setTimeout=()=>0;
// Ejército tipo: cuartel según la oleada, más tropas básicas que de élite, todas al mismo nivel L.
window.ARMY=function(w,L){const ok=TIERS.map((t,i)=>i).filter(i=>TIERS[i].unlock<=w),W=[3,3,2,2,1.5,1.5,1,1,1];G.up.cuartel=Math.min(10,Math.floor(w/2.5));const cp=cap();
  const ws=ok.reduce((a,i)=>a+W[i],0);ids().forEach((id,i)=>{G.own[id]=ok.includes(i)?Math.max(1,Math.round(cp*W[i]/ws)):0;G.lvl[id]=Math.round(L);G.fichas[id]=0});
  G.up.atk=G.up.hp=Math.round(L*1.5);G.team=[];G.heroes={};G.lost={};G.vx={};G.off={};G.best=w};
window.FIGHT=function(w,L){ARMY(w,L);G.farm=true;G.wave=w;G.mode=null;units=[];projs=[];G.lost={};$('pop').hidden=true;POPQ.length=0;cds=[0,0,0];startMarch();
  let n=0;while(n<30*240){step(1/30);n++;if(phase==='won')return 1;if(phase==='lost')return 0;if(phase==='pause')phase='battle'}return 0};})()`);
  const res = [];
  for (const w of WAVES) {
    let lo = 0, hi = 60;
    for (let it = 0; it < 7; it++) { const L = (lo + hi) / 2; let wins = 0; for (let k = 0; k < 3; k++) wins += await E(`FIGHT(${w},${L})`); if (wins >= 2) hi = L; else lo = L; }
    const r = await E(`(()=>{ARMY(${w},${hi});return [Math.round(power(true)),Math.round(wavePow(${w}))]})()`);
    const row = { w, L: Math.round(hi * 10) / 10, pow: r[0], rec: r[1], ratio: Math.round(r[0] / r[1] * 100) / 100 };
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
