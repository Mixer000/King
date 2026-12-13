// Torre con reglas: juega una partida hasta la oleada --hasta y luego prueba cada piso con y sin su regla.
// Mide si cada regla es un reto resoluble (pierde algo de margen) y no un muro.
// Uso: node torre.js --fac 0 --hasta 30 --reps 4
const fs = require('fs'), path = require('path');
const { args, startGame, FACN } = require('./common');
const A = args({ fac: 0, hasta: 30, reps: 4, pisos: 40, out: path.join(__dirname, 'out') });
(async () => {
  const { S, close } = await startGame(A.fac);
  // llegar a la oleada pedida con el jugador automático simple (rápido) + mejoras
  let lastLog = 0; while ((await S('state()')).best < A.hasta) { const bb = (await S('state()')).best; if (bb !== lastLog) { lastLog = bb; console.log('subiendo, oleada', bb); } await S('run(20)'); await S('closeOverlays()'); await S('refill()'); await S('upgradeAll(0.9)');
    const s = await S('state()'); if (s.own < s.cap && s.gold > await S('troopCost(10)')) await S('summonTroops(10)'); await S('freePulls()'); await S('equipBest()'); if (s.farm) await S('challenge()'); }
  const RULES = ['escudo', 'solo', 'enjambre', 'sinheroe', 'gigantes', 'furia', 'regen'], rate = async (f, r) => { let w = 0; for (let k = 0; k < A.reps; k++) w += await S('towerFight(a[0],a[1])', [f, r]); return w / A.reps; };
  // piso más alto que se gana sin reglas
  console.log('probando pisos'); let top = 0; for (let f = 1; f <= A.pisos; f++) { console.log('piso', f); if ((await rate(f, 'none')) >= .5) top = f; else break; }
  const L = [`# Torre con reglas · ${FACN[A.fac]} · ejército de la oleada ${A.hasta} · ${A.reps} intentos por caso`, '', `Sin reglas gana hasta el piso **${top}**.`, '',
    '| Regla | Piso más alto que gana con la regla | Pisos que "cuesta" | Victorias en el piso ' + Math.max(1, top - 2) + ' |', '|---|---|---|---|'];
  for (const r of RULES) { let t = 0; for (let f = 1; f <= top + 3; f++) { if ((await rate(f, r)) >= .5) t = f; else if (f > 2) break; }
    const v = await rate(Math.max(1, top - 2), r); L.push(`| ${r} | ${t} | ${top - t} | ${Math.round(v * 100)}% |`); console.log(r, t); }
  L.push('', 'Ideal: cada regla "cuesta" 1–3 pisos (un reto que se resuelve en pocos intentos o mejorando un poco). Más de 4 = muro; 0 o negativo = no se nota.');
  fs.mkdirSync(A.out, { recursive: true }); fs.writeFileSync(path.join(A.out, 'informe_torre_' + A.fac + '.md'), L.join('\n') + '\n'); console.log('\n' + L.join('\n'));
  await close();
})();
