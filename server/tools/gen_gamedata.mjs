// Extrae del juego las tablas necesarias para calcular el poder en el servidor.
// uso: node server/tools/gen_gamedata.mjs   (desde la raíz del repositorio)
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../../game/src/script.html', import.meta.url), 'utf8');
const end = src.indexOf('const formOf=');
const code = src.slice(src.indexOf('const FW='), src.indexOf('\n', end)) ;
const fn = new Function('window', 'document', code + '\nreturn {TIERS,FAC,HEROES,HROLE,HR,RMULT,HSTAR,HLVL,HWK,HW0,HWK2,HADJ,SPAS,EVO,HODDS,TODDS,TRAR,PITY};');
const D = fn({}, { getElementById: () => null, createElement: () => ({ getContext: () => ({}) }) });
const out = {
  tiers: D.TIERS.map(t => ({ hp: t.hp, atk: t.atk, unlock: t.unlock, role: t.role })),
  hodds: D.HODDS, todds: D.TODDS, trar: D.TRAR, pity: D.PITY,
  heroesByFac: Object.fromEntries(Object.entries(D.HEROES).map(([f, L]) => [f, L.map(h => [h[0], h[3]])])),
  fac: Object.fromEntries(Object.entries(D.FAC).map(([k, f]) => [k, f.ids])),
  heroes: Object.fromEntries(Object.values(D.HEROES).flat().map(h => [h[0], { r: h[3], bonus: h[6].filter(b => !b[2]).map(b => [b[0], b[1]]) }])),
  hrole: Object.fromEntries(Object.entries(D.HROLE).map(([k, r]) => [k, { hp: r.hp, atk: r.atk }])),
  hr: D.HR, rmult: D.RMULT, hstar: D.HSTAR, hlvl: D.HLVL, hwk: D.HWK, hw0: D.HW0, hwk2: D.HWK2, hadj: D.HADJ, spas: D.SPAS, evo: D.EVO,
};
fs.writeFileSync(new URL('../src/gamedata.js', import.meta.url), '// Generado por tools/gen_gamedata.mjs desde game/src/script.html — no editar a mano\nexport default ' + JSON.stringify(out) + ';\n');
console.log('gamedata ok:', out.tiers.length, 'tiers,', Object.keys(out.heroes).length, 'héroes');
