// Torre con reglas: juega una partida hasta la oleada --hasta y luego prueba cada piso con y sin su regla.
// Mide si cada regla es un reto resoluble (pierde algo de margen) y no un muro.
// Uso: node torre.js --fac 0 --hasta 30 --reps 4
const fs = require('fs'), path = require('path');
const { args, startGame, FACN } = require('./common');
const A = args({ fac: 0, hasta: 30, reps: 4, pisos: 40, out: path.join(__dirname, 'out') });
(async () => {
  const { S, close } = await startGame(A.fac);
  // ejército típico de la oleada pedida (rápido; antes se subía jugando y no alcanzaba el tiempo)
  await S('setArmy(a[0],a[1])', [A.hasta, Math.max(3, Math.round(A.hasta * .45))]); await S('setBest(a)', A.hasta);
  for (const h of (A.fac ? [['huesos', 1], ['grub', 1], ['lupa', 1]] : [['tobias', 1], ['nell', 1], ['kiri', 1]])) await S('giveHero(a[0],a[1])', h);
  await S('setTeam(a)', A.fac ? ['huesos', 'grub', 'lupa'] : ['tobias', 'nell', 'kiri']);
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
