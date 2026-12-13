// Banco de pruebas de héroes: cuánto aporta cada héroe de verdad en combate (habilidad incluida).
// Mismo ejército y mismo enemigo; solo cambia el héroe. Prueba TODOS los héroes del bando (también los míticos).
// Medida principal: "niveles que ahorra" = con cuántos niveles menos de ejército gana la oleada gracias al héroe.
// Uso:  node heroes.js --fac 0 --waves 15,25,35 --reps 3 --stars 1 --lvl 5
// Escribe out/heroes_<bando>.json y out/informe_heroes_<bando>.md
const fs = require('fs'), path = require('path');
const { args, startGame, FACN } = require('./common');
const A = args({ fac: 0, waves: '15,25,35', reps: 3, stars: 1, lvl: 5, params: '', only: '', out: path.join(__dirname, 'out') });
// --params '{"hwk":0.12}'  prueba otros parámetros de fuerza de héroes · --only aldric,pip  solo esos héroes
const RAR = ['Común', 'Raro', 'Épico', 'Legendario', 'Mítico'];

(async () => {
  fs.mkdirSync(A.out, { recursive: true });
  const { S, close, errs } = await startGame(A.fac);
  await S('calibMode()');
  if (A.params) console.log('parámetros', await S('heroParams(a)', JSON.parse(A.params)));
  const H = (await S('heroList()')).filter(h => !A.only || A.only.split(',').includes(h.id)), waves = String(A.waves).split(',').map(Number), res = {};
  const armyAt = async (w, l) => { await S('setArmy(a[0],a[1])', [w, l]); return (await S('army()')).map(t => t.own); };
  // Pelea con el ejército de nivel l reducido a la fracción f de sus tropas.
  const fight = async (w, l, f, team) => { const own = (await armyAt(w, l)).map(n => n ? Math.max(1, Math.round(n * f)) : 0), lvl = own.map(() => l); let wn = 0, m = 0, c = 0, pow = 0;
    for (let k = 0; k < A.reps; k++) { const r = await S('fightArmy(a[0],a[1],a[2],a[3])', [w, own, lvl, team]); wn += r.win; m += r.myHp - r.foeHp; c += r.casts; pow = r.pow; }
    return { win: wn / A.reps, m: m / A.reps, casts: c / A.reps, pow }; };
  // Fracción mínima de tropas con la que se gana (≥50%), por búsqueda binaria.
  const minFrac = async (w, l, team) => { let lo = .05, hi = 1, info = null;
    if ((await fight(w, l, hi, team)).win < .5) return { f: 1.2, info: await fight(w, l, 1, team) };
    for (let k = 0; k < 6; k++) { const mid = (lo + hi) / 2, r = await fight(w, l, mid, team); if (r.win >= .5) hi = mid; else lo = mid; }
    return { f: hi, info: await fight(w, l, hi, team) }; };
  for (const w of waves) {
    // Nivel del ejército: el mínimo con el que gana sin héroes, +1 (para que sobre algo y la búsqueda tenga rango).
    let L0 = 1; for (let l = 1; l <= 80; l++) if ((await fight(w, l, 1, [])).win >= .5) { L0 = l; break; }
    const L = L0 + 1, b = await minFrac(w, L, []), basePow = (await fight(w, L, b.f, [])).pow;
    console.log(`oleada ${w}: ejército nivel ${L}, sin héroes necesita el ${Math.round(b.f * 100)}% de las tropas`);
    res[w] = { L, f0: b.f, h: {} };
    for (const h of H) {
      const team = [[h.id, A.stars, Math.min(A.lvl, h.cap)]], m = await minFrac(w, L, team);
      const withPow = (await fight(w, L, b.f, team)).pow;
      const r = { save: (b.f - m.f) / b.f, casts: m.info.casts, powK: withPow / Math.max(1, basePow) - 1 };
      res[w].h[h.id] = r;
      console.log(`  ${h.name.padEnd(20)} ${RAR[h.rar].padEnd(10)} reemplaza ${Math.round(r.save * 100)}% del ejército · habilidades ${r.casts.toFixed(1)} · promete +${Math.round(r.powK * 100)}%`);
    }
  }
  fs.writeFileSync(path.join(A.out, 'heroes_' + A.fac + '.json'), JSON.stringify({ fac: FACN[A.fac], A, H, res }));
  const md = report(H, res, waves);
  fs.writeFileSync(path.join(A.out, 'informe_heroes_' + A.fac + '.md'), md);
  console.log('\n' + md); if (errs.length) console.log('Errores:', errs.slice(0, 5));
  await close();
})();

function report(H, res, waves) {
  const L = [`# Banco de héroes · ${FACN[A.fac]} · ${A.stars}★ nivel ${A.lvl} · ${A.reps} peleas por caso`, '',
    '- **Reemplaza**: qué parte del ejército vale el héroe (con él necesitas ese % menos de tropas para ganar). Más = mejor.',
    '- **Promete**: cuánto sube el "poder" que muestra el juego. Si promete mucho y reemplaza poco, el poder engaña.', '',
    '| Héroe | Calidad | Habilidad | ' + waves.map(w => `Ol. ${w}`).join(' | ') + ' | Media | Promete | Habilidades/pelea |',
    '|---|---|---|' + waves.map(() => '---').join('|') + '|---|---|---|'];
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const rows = H.map(h => { const R = waves.map(w => res[w].h[h.id]);
    return { h, sv: R.map(r => Math.round(r.save * 100) + '%'), sc: avg(R.map(r => r.save)), pr: avg(R.map(r => r.powK)), c: avg(R.map(r => r.casts)) }; });
  rows.sort((a, b) => a.h.rar - b.h.rar || b.sc - a.sc);
  for (const r of rows) L.push(`| ${r.h.name} | ${RAR[r.h.rar]} | ${r.h.sk} | ${r.sv.join(' | ')} | ${Math.round(r.sc * 100)}% | +${Math.round(r.pr * 100)}% | ${r.c.toFixed(1)} |`);
  L.push('', '## Sin héroes', ...waves.map(w => `- Oleada ${w}: ejército nivel ${res[w].L}, gana con el ${Math.round(res[w].f0 * 100)}% de las tropas`));
  L.push('', '## Dentro de cada calidad (lo ideal: puntajes parecidos y que suban con la calidad)');
  for (let q = 0; q < 5; q++) { const g = rows.filter(r => r.h.rar === q); if (!g.length) continue; const m = avg(g.map(r => r.sc));
    L.push(`- ${RAR[q]} (media ${Math.round(m * 100)}%): ` + g.map(r => `${r.h.name} ${(r.sc - m >= 0 ? '+' : '') + Math.round((r.sc - m) * 100)}`).join(' · ')); }
  return L.join('\n') + '\n';
}
