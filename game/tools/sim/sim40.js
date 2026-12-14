// Partida simulada: un jugador automático juega el juego real (mismo motor) con el tiempo acelerado.
// Uso:  node game/tools/sim/sim40.js --fac 0 --target 40 --max-min 150
//   --fac       0 = Humanos, 1 = Monstruos
//   --target    oleada a alcanzar (por defecto 40)
//   --max-min   minutos de juego simulados como máximo (por defecto 150)
//   --out       carpeta de resultados (por defecto game/tools/sim/out)
// Escribe:  out/sim_<bando>.json (datos)  y  out/informe_sim_<bando>.md (informe corto para pegar).
const fs = require('fs'), path = require('path');
const { args, startGame, mmss, FACN } = require('./common');
const A = args({ fac: 0, target: 40, 'max-min': 150, 'stall-min': 30, 'real-max-min': 25, ia: 'lista', heroe: '', 'gemas-hora': 0, 'invocar-heroes': 'si', params: '', renacer: 'si', mezcla: 'adaptable', dias: 0, sesiones: 3, 'min-sesion': 15, anuncio: 'si', out: path.join(__dirname, 'out') });
// --heroe id[:estrellas]  empieza con ese héroe (como si lo hubiera comprado) y lo deja siempre en el equipo. Sirve para probar cada héroe en una partida completa.
// --gemas-hora N          jugador que paga: recibe N gemas por hora de juego (además de las normales).
// --dias N: juega como una persona: --sesiones por día de --min-sesion minutos; entre sesiones el reloj avanza
//   (5 h, 7 h y la noche) y cobra el oro de ausencia (x2 con anuncio si --anuncio si). Informe por día.
// --stall-min: si pasa este tiempo de juego sin superar una oleada nueva, se detiene y lo informa como muro.
// --ia: "lista" (por defecto) o "simple" (la IA antigua: solo "Mejorar todo", para comparar).

(async () => {
  const FAC = A.fac, TARGET = A.target, MAXSIM = A['max-min'] * 60, SMART = A.ia !== 'simple';
  fs.mkdirSync(A.out, { recursive: true });
  const { p, S, errs, close } = await startGame(FAC);
  const [FH, FHS] = String(A.heroe || '').split(':');
  // --invocar-heroes no: no invoca héroes (prueba controlada: solo el héroe dado o ninguno) · --params: parámetros de fuerza de héroes
  const GACHA = A['invocar-heroes'] !== 'no';
  if (A.params) console.log('parámetros', JSON.stringify(await S('heroParams(a)', JSON.parse(A.params))));
  if (FH && !(await S('giveHero(a[0],a[1])', [FH, +FHS || 1]))) { console.error('No existe el héroe ' + FH); process.exit(1); }
  const log = [], loss = {}, pulls = { t: 0, h: 0 }, smart = { fus: 0, ups: 0, hero: 0, form: 0, gemsClaim: 0 }, reb = [], walls = {}, ev = [], wins = {};
  const UNLS = await S('unlocks()'); let pw = 1, kSnap = null;
  // Medidor de enganche: foto de héroes/estrellas/evoluciones/tropas para detectar logros nuevos.
  const snapK = async () => { const ow = await S('owned()'), ar = await S('army()'); return { h: ow.length, st: ow.reduce((a, h) => a + h.stars, 0), ev: ar.reduce((a, t) => a + (t.lvl >= 9 ? 3 : t.lvl >= 4 ? 2 : 1) * (t.own > 0 ? 1 : 0), 0), tr: ar.filter(t => t.unlocked).length }; };
  let lastAI = -10, best = 0, bestT = 0, stalled = 0, lastW = 0, farmT = 0, cycBest = 0, cycT = 0;
  const ROLES = ['melee', 'ranged', 'fast', 'magic', 'healer', 'tank'], ADV = {};
  for (const a of ROLES) for (const b of ROLES) ADV[a + b] = await S('adv(a[0],a[1])', [a, b]);
  const roleCache = {};
  const waveRoles = async w => roleCache[w] || (roleCache[w] = await S('waveRoles(a)', w));
  // Amenaza: qué roles traen las próximas 3 oleadas (la siguiente pesa doble) → valor de cada rol propio.
  async function roleValue(w) {
    const R = {}; let tot = 0;
    for (const [dw, k] of [[1, 2], [2, 1], [3, 1]]) { const x = await waveRoles(w + dw);
      for (const r in x.roles) R[r] = (R[r] || 0) + x.roles[r] / x.n * k;
      if (x.boss && x.boss.role) R[x.boss.role] = (R[x.boss.role] || 0) + .25 * k;
      tot += k + (x.boss && x.boss.role ? .25 * k : 0); }
    const V = {}; for (const a of ROLES) { let v = 0; for (const e in R) v += R[e] / tot * ADV[a + e]; V[a] = v || 1; }
    return V;
  }
  // Mejoras con criterio: más poder por moneda, ponderado por la ventaja contra lo que viene.
  // Héroes incluidos: entrenarlos compite con mejorar tropas; antes de un jefe pesan 50% más (pelean contra una sola unidad enorme).
  async function smartUpgrade(frac, V, bossNext) {
    let bud = (await S('state()')).gold * frac;
    for (let it = 0; it < 300; it++) {
      const ar = await S('army()'); let best = null, bv = 0;
      for (const t of ar) { if (!t.unlocked || t.own === 0 || t.off || t.cost > bud) continue; if (t.evoNeed && t.fichas < t.evoNeed) continue;
        const v = (await S('troopGain(a)', t.i)) * (V[t.role] || 1) / t.cost; if (v > bv) { bv = v; best = { k: 't', i: t.i, cost: t.cost }; } }
      for (const h of await S('heroes()')) { if (h.cost > bud) continue;
        const v = h.gain * (bossNext ? 1.5 : 1) / h.cost; if (v > bv) { bv = v; best = { k: 'h', id: h.id, cost: h.cost }; } }
      if (!best) break;
      if (best.k === 't') { if (!(await S('upgrade(a)', best.i))) break; smart.ups++; }
      else { if (!(await S('trainHero(a)', best.id))) break; smart.hero++; }
      bud -= best.cost;
    }
  }
  // Fusión hacia una composición equilibrada (la que mejor rinde en las pruebas de combate):
  // las invocaciones dan sobre todo infantería, así que el sobrante de cada tipo se fusiona hacia el siguiente
  // (infantería → arqueros → rápidos → magos → tiradores → sanador → tanques) cuando ese tipo está por debajo de su meta.
  // Nunca deja un combo activo por debajo de su mínimo, y solo fusiona si hay oro para rellenar los huecos.
  const MIX = [30, 20, 30, 20, 18, 18, 4, 6, 4];
  // --mezcla adaptable: la meta de mezcla se inclina hacia los tipos con ventaja contra lo que viene (más fuerte si está trabado).
  async function smartFuse(V, stuck) {
    const s = await S('state()'); if (s.own < s.cap) return;
    const c1 = (await S('troopCost(10)')) / 10; let slots = 0;
    for (let it = 0; it < 20; it++) {
      if ((await S('state()')).gold < c1 * (slots + 2) * 1.3) break;
      const ar = await S('army()'), need = await S('comboNeeds()'), rc = {};
      for (const t of ar) if (!t.off) rc[t.role] = (rc[t.role] || 0) + t.own;
      const W = ar.map(t => MIX[t.i] * (A.mezcla === 'adaptable' && V ? Math.pow(V[t.role] || 1, stuck ? 4 : 2) : 1));
      const ok = ar.filter(t => t.unlocked), tot = ok.reduce((a, t) => a + W[t.i], 0), cap = s.cap;
      const T = ar.map(t => t.unlocked ? cap * W[t.i] / tot : 0);
      let best = null, bd = 0;
      for (const t of ar) { if (!t.canFuse || t.off || t.lost) continue; const u = ar[t.i + 1];
        const deficit = T[u.i] - u.own; if (deficit < 1 || t.own - 3 < T[t.i] * .6) continue;
        if (need[t.role] && rc[t.role] - 3 < need[t.role]) continue;                  // no romper un combo activo
        if (deficit / Math.max(1, T[u.i]) > bd) { bd = deficit / Math.max(1, T[u.i]); best = t; } }
      if (!best || !(await S('fuse(a)', best.i))) break;
      smart.fus++; slots += 2; await S('closeOverlays()');
    }
  }
  // Equipo de héroes: prueba todas las combinaciones de 3 entre los que tiene y elige la de más poder
  // (incluye estrellas, entrenamiento y vínculos entre héroes). El héroe forzado (--heroe) siempre va.
  async function smartEquip() {
    const own = (await S('owned()')).map(h => h.id); if (!own.length) return;
    let best = null, bp = -1; const n = own.length;
    for (let i = 0; i < n; i++) for (let j = i + 1; j <= n; j++) for (let k = j + 1; k <= n + 1; k++) {
      const t = [own[i], own[j], own[k]].filter(Boolean); if (FH && !t.includes(FH)) continue;
      const pw = await S('teamPower(a)', t); if (pw > bp) { bp = pw; best = t; } }
    if (best) await S('setTeam(a)', best);
  }
  // Jugador automático: decide cada 10 s de juego, como un jugador razonable.
  async function ai() {
    const st = await S('state()');
    const V = SMART ? await roleValue(st.wave) : null;
    // Trabado: la mezcla mira solo la oleada que lo frena.
    const Vw = SMART && st.farm && A.mezcla === 'adaptable' ? await (async () => { const x = await waveRoles(st.wave + 1), R = {}; let tt = 0; for (const r in x.roles) { R[r] = x.roles[r]; tt += x.roles[r]; }
      const o = {}; for (const a of ROLES) { let v = 0; for (const e in R) v += R[e] / tt * ADV[a + e]; o[a] = v || 1; } return o; })() : V;
    if (st.lost && st.phase !== 'battle') await S('refill()');                                   // 1) reponer bajas
    if (SMART) await smartFuse(Vw, st.farm);                                                                // 1b) fusionar lo débil
    { const s = await S('state()');                                                               // 3) seguir invocando por fichas
      const blocked = !SMART || (await S('army()')).some(t => t.unlocked && t.own > 0 && t.evoNeed && t.fichas < t.evoNeed);
      if (s.own >= s.cap && blocked) { let bud = s.gold * .15; const c = await S('troopCost(10)');   //    (la IA lista solo si alguna evolución espera fichas)
        while (bud >= c) { bud -= c; pulls.t += await S('summonTroops(10)'); } } }
    { const s = await S('state()'); if (s.own >= s.cap && (await S('ecoCost("cuartel")')) <= s.gold * .6) await S('buyEco("cuartel")'); } // 4) cuartel
    if (SMART) await smartUpgrade(st.farm ? 1 : .7, V, (st.wave + 1) % 5 === 0 || st.farm); else await S('upgradeAll(0.7)');   //    trabado: gasta todo                        // 5) mejorar con el 70%
    for (const k of ['atk', 'hp', 'tesoro']) { const s = await S('state()'); if ((await S('ecoCost(a)', k)) <= s.gold * .34) await S('buyEco(a)', k); } // 6) Reino
    { const s = await S('state()'); if (s.own < s.cap) {                                              // 6b) con el oro que sobra tras mejorar, completar el cuartel comprando directo
      let bud = s.gold * .5; const shop = (await S('troopShop()')).filter(t => t.unlocked);          //    (el cuartel también recluta solo)
      const best = shop.map(t => ({ ...t, sc: (Vw ? (Vw[t.role] || 1) : 1) * t.pow / t.cost })).sort((a, b) => b.sc - a.sc)[0];
      if (best) { const n = Math.min(s.cap - s.own, Math.floor(bud / best.cost)); if (n > 0) smart.buy = (smart.buy || 0) + await S('buyTroop(a[0],a[1])', [best.i, n]); } } }
    if (A['gemas-hora'] > 0) await S('addGems(a)', Math.round(A['gemas-hora'] / 360));              //    jugador que paga
    smart.gemsClaim += await S('claimAll()');                                                       //    reclamar misiones, ruta, calendario, pase
    if (GACHA) await S('useFreeTen()');
    if (GACHA) { await S('freePulls()'); if ((await S('state()')).gems >= await S('heroPullCost(10)')) pulls.h += await S('summonHeroes(10)'); } // 7) héroes con gemas
    if (SMART) await smartEquip(); else await S('equipBest()');
    if (SMART && (await S('arbFree()')) > 0) {                                                       //    gastar esencias en el árbol
      const ar = await S('army()'), rc = {}; ar.forEach(t => { if (t.own) rc[t.role] = (rc[t.role] || 0) + t.own; });
      const top = Object.keys(rc).filter(r => r !== 'healer').sort((a, b) => rc[b] - rc[a])[0];
      const PRI = ['marcha', 'filo', 'coraza', 'botin', 'jefes', 'mando', 'estandarte', 'm_' + top, 'recl', 'teso', 'instr', 'energ', 'vet', 'cofre', 'x3'];
      for (let it = 0; it < 60; it++) { const T = await S('arb()'), free = await S('arbFree()');
        const c = T.filter(n => PRI.includes(n.k) && !n.lock && n.lv < n.max && n.cost <= free).sort((a, b) => (PRI.indexOf(a.k) + a.lv * 1.5) - (PRI.indexOf(b.k) + b.lv * 1.5))[0];
        if (!c || !(await S('arbBuy(a)', c.k))) break; smart.arb = (smart.arb || 0) + 1; } }
    if (SMART) { const F = await S('forms()'), cur = (await S('save()')).form; const b = F.reduce((a, f) => f.p > a.p ? f : a);   //    formación con más poder
      if (b.k !== cur && b.p > F.find(f => f.k === cur).p * 1.005) { await S('setForm(a)', b.k); smart.form++; } }
    const s = await S('state()');                                                                   // 8) revancha
    if (s.farm) { farmT += 10; if (s.nextChance >= .6 || farmT > 240) { farmT = 0; await S('challenge()'); } } else farmT = 0;
    await S('closeOverlays()');
  }
  const t0 = Date.now(), DAYS = A.dias, GAPS = A.sesiones === 3 ? [5, 7, 12] : Array.from({ length: A.sesiones }, (_, i) => i === A.sesiones - 1 ? 24 - 14 * (A.sesiones - 1) / A.sesiones : 14 / A.sesiones);
  const days = []; let sesT = 0, ses = 0, offG = 0, st0 = (await S('save()')).st || {}, actG0 = st0.gold || 0, offDay = 0, rebDay = 0;
  while (true) {
    const r = await S('run(20)');
    for (const w of r.lost) loss[w] = (loss[w] || 0) + 1;
    log.push(...r.waves);
    for (const x of r.waves) { if (x.wave > pw) wins[pw] = (wins[pw] || 0) + 1; pw = x.wave; }
    if (r.t - lastAI >= 10) { lastAI = r.t; await ai();
      const k = await snapK(); if (kSnap) { if (k.h > kSnap.h) ev.push({ t: r.t, k: 'héroe nuevo' }); else if (k.st > kSnap.st) ev.push({ t: r.t, k: 'estrella de héroe' });
        if (k.ev > kSnap.ev) ev.push({ t: r.t, k: 'evolución' }); if (k.tr > kSnap.tr) ev.push({ t: r.t, k: 'tropa nueva' }); } kSnap = k; }
    if (r.blocked) { if (!(await S('closeOverlays()'))) await p.waitForTimeout(300); } // deja correr los temporizadores del juego
    if (r.best > cycBest) { cycBest = r.best; cycT = r.t; ev.push({ t: r.t, k: 'oleada', w: r.best }); }
    if (r.best > best) { for (const u of UNLS) if (u.w > best && u.w <= r.best) ev.push({ t: r.t, k: 'desbloqueo', n: u.n }); }
    if (r.best > best) { best = r.best; bestT = r.t; console.log('oleada', best, 'a los', mmss(r.t)); }
    // Diagnóstico: la primera vez que se traba 4 min en una oleada, anota qué trae el enemigo y cómo está el ejército.
    if (r.t - cycT > 240 && !walls[cycBest]) { const w = cycBest, x = await waveRoles(w), ar = await S('army()'), st2 = await S('state()'), sv = await S('save()');
      const mine = {}; ar.forEach(t => { if (!t.off) mine[t.role] = (mine[t.role] || 0) + t.own; });
      walls[w] = { enemy: x.roles, boss: x.boss, mine, form: sv.form, team: st2.team, pow: st2.powReal, rec: st2.rec, gold: st2.gold, lvl: st2.lvl }; }
    // Renacer: después de la 40, si lleva 6 min trabado y gana al menos 3 esencias (cada una +4% permanente).
    if (SMART && A.renacer !== 'no' && cycBest >= 40 && r.t - cycT > 360) { const e = await S('essGain()');
      const ess = (await S('save()')).ess || 0;                                                     // solo si suma de verdad: ≥30% más esencias
      const need = Math.max(.05, .3 - (r.t - cycT) / 3600 * .25);                              // cuanto más tiempo trabado, menos exige (un jugador real termina renaciendo)
      if (e >= 3 && e >= ess * need) { const n = await S('rebirth()'); if (n) { reb.push({ t: r.t, w: cycBest, ess: n }); ev.push({ t: r.t, k: 'renacer' }); console.log('renace en la oleada', cycBest, '+' + n + ' esencias'); cycBest = 0; cycT = r.t; } } }
    if (DAYS && r.t - sesT >= A['min-sesion'] * 60) {                                              // fin de la sesión: ausencia
      const gap = GAPS[ses % GAPS.length] * 3600, g = await S('offline(a[0],a[1])', [gap, A.anuncio === 'si']); offG += g; offDay += g; ses++; sesT = r.t; lastAI = -10;
      if (ses % A.sesiones === 0) { const sv = await S('save()'), stt = await S('state()'), actG = ((sv.st || {}).gold || 0) - actG0; actG0 = (sv.st || {}).gold || 0;
        const nov = ev.filter(e => e.t > (days.length ? days[days.length - 1].t : 0) && e.k !== 'oleada').length;
        days.push({ d: days.length + 1, t: r.t, nov, best, cyc: stt.best, reb: reb.length, ess: sv.ess || 0, heroes: stt.team, hn: stt.heroes, act: Math.round(actG), off: Math.round(offDay), lvl: stt.lvl, gems: stt.gems, mfr: sv.mfr || 0 });
        console.log('día', days.length, '· oleada máx', best, '· renacimientos', reb.length); offDay = 0;
        if (days.length >= DAYS) break; } }
    if (!DAYS && A['stall-min'] > 0 && r.t - bestT > A['stall-min'] * 60) { stalled = best; console.log('detenido: muro en la oleada', best, '(' + A['stall-min'] + ' min sin avanzar)'); break; }
    if (r.best >= TARGET + 1 || (!DAYS && r.t > MAXSIM) || Date.now() - t0 > A['real-max-min'] * 60000) break;
  }
  const end = await S('state()');
  end.hlv = (await S('owned()')).map(h => h.id + ' ' + h.stars + '★ nv' + h.lvl).join(', ');
  const d = { fac: FACN[FAC], build: end.build, ia: SMART ? 'lista' : 'simple', mezcla: A.mezcla, reb, walls, days, ev, wins, dcfg: DAYS ? A.sesiones + '×' + A['min-sesion'] + ' min/día' : '', heroe: A.heroe, gh: A['gemas-hora'], smart, log, loss, pulls, end, stalled, stallMin: A['stall-min'], errors: errs.slice(0, 10) };
  const tag = FAC + (A.heroe ? '_' + FH : '');
  fs.writeFileSync(path.join(A.out, 'sim_' + tag + '.json'), JSON.stringify(d));
  const md = report(d, TARGET, MAXSIM);
  fs.writeFileSync(path.join(A.out, 'informe_sim_' + tag + '.md'), md);
  console.log('\n' + md);
  await close();
})();

// Informe corto (para pegar en el chat): hitos, muros, estado final.
function report(d, TARGET, MAXSIM) {
  const L = d.log, e = d.end, first = {}; let best = 0, prev = 0; const walls = [];
  for (const r of L) if (r.wave > best) { const dt = r.t - prev; if (dt > 240) walls.push([r.wave - 1, dt]); best = r.wave; prev = r.t; first[r.wave] = r; }
  const reached = Math.max(0, ...Object.keys(first).map(Number)) - 1, ok = reached >= TARGET;
  const lines = [];
  lines.push(`# Partida simulada · ${d.fac}${d.heroe ? ' · con ' + d.heroe : ''}${d.gh ? ' · paga ' + d.gh + ' gemas/h' : ''} · build ${d.build} · IA ${d.ia || 'simple'}${d.ia === 'lista' ? ' · mezcla ' + (d.mezcla || 'fija') : ''}${d.ia === 'lista' ? ` (fusiones ${d.smart.fus}, mejoras ${d.smart.ups}, entrenamientos de héroe ${d.smart.hero}, cambios de formación ${d.smart.form || 0}, gemas reclamadas ${d.smart.gemsClaim || 0}, renacimientos ${(d.reb || []).length}, nodos del árbol ${d.smart.arb || 0})` : ''}`);
  if (d.stalled) lines.push(`⛔ Se detuvo antes: llevaba ${d.stallMin} min de juego sin superar la oleada ${d.stalled} (muro).`);
  lines.push(`Resultado: ${ok ? 'llegó a la oleada ' + TARGET : 'NO llegó a la ' + TARGET + ' (máx. superada: ' + reached + ')'} · tiempo de juego ${mmss(e.t)}${!ok && e.t >= MAXSIM ? ' (tope)' : ''}`);
  lines.push('', '## Hitos (oleada → tiempo para alcanzarla, poder / recomendado)');
  lines.push('| Oleada | Tiempo | Poder | Recom. | Tropas | Niveles (tier 1→9) | Veteranía | Combos |', '|---|---|---|---|---|---|---|---|');
  for (const w of Object.keys(first).map(Number).filter(w => w % 5 === 0)) { const r = first[w]; lines.push(`| ${w} | ${mmss(r.t)} | ${fmt(r.pow)} | ${fmt(r.rec)} | ${r.own}/${r.cap} | ${r.lvl} | ${r.vet} | ${r.combos || '—'} |`); }
  lines.push('', '## Muros (oleadas donde se quedó trabado más de 4 min)');
  if (!walls.length) lines.push('Ninguno.');
  for (const [w, dt] of walls) lines.push(`- Oleada ${w}: ${mmss(dt)}${d.loss[w] ? ' · ' + d.loss[w] + ' derrotas' : ''}`);
  lines.push('', ...engage(d));
  if (d.days && d.days.length) { lines.push('', `## Progreso por días (${d.dcfg}, oro de ausencia ${A.anuncio === 'si' ? 'x2 con anuncio' : 'sin anuncio'})`,
    '| Día | Novedades | Oleada máx | Oleada actual | Renac. | Esencias | Oro jugando | Oro ausente | Gemas | Fragm. míticos | Héroes (equipo) | Niveles |', '|---|---|---|---|---|---|---|---|---|---|---|---|');
    for (const x of d.days) lines.push(`| ${x.d} | ${x.nov} | ${x.best} | ${x.cyc} | ${x.reb} | ${x.ess} | ${fmt(x.act)} | ${fmt(x.off)} (${Math.round(x.off / Math.max(1, x.act + x.off) * 100)}%) | ${x.gems} | ${x.mfr} | ${x.hn} (${x.heroes}) | ${x.lvl} |`); }
  if (d.reb && d.reb.length) lines.push('', '## Renacimientos', ...d.reb.map(x => `- ${mmss(x.t)}: renació en la oleada ${x.w} (+${x.ess} esencias)`));
  if (d.walls && Object.keys(d.walls).length) { lines.push('', '## Diagnóstico de muros (qué traía el enemigo y cómo estaba el ejército al trabarse)');
    for (const w in d.walls) { const x = d.walls[w], pc = o => Object.entries(o).map(([k, v]) => k + ' ' + v).join(', ');
      lines.push(`- Oleada ${w}${x.boss ? (x.boss.sup ? ' (jefe supremo)' : ' (comandante ' + x.boss.role + ')') : ''}: enemigo {${pc(x.enemy)}} · mío {${pc(x.mine)}} · formación ${x.form} · poder ${fmt(x.pow)}/${fmt(x.rec)} · oro ${fmt(x.gold)} · niveles ${x.lvl} · héroes ${x.team}`); } }
  lines.push('', '## Estado final');
  lines.push(`Oleada ${e.wave} · poder ${fmt(e.pow)} (recom. ${fmt(e.rec)}) · tropas ${e.own}/${e.cap} · bajas pendientes ${e.lost} · niveles ${e.lvl} · veteranía ${e.vet} · combos ${e.combos || '—'} · héroes ${e.heroes} (${e.team}; ${e.hlv}) · Reino atk/vida/tesoro/cuartel ${e.up} · oro ${fmt(e.gold)} · gemas ${e.gems} · invocaciones tropas ${d.pulls.t}, héroes ${d.pulls.h}`);
  if (d.errors.length) lines.push('', '## Errores del juego', ...d.errors.map(x => '- ' + x));
  return lines.join('\n') + '\n';
}
// Medidor de enganche: intentos por jefe, tiempo trabado, tiempo sin logros (tiempo de juego activo), comparado con las metas.
function engage(d) {
  const ev = (d.ev || []).slice().sort((a, b) => a.t - b.t), t40 = (ev.find(e => e.k === 'oleada' && e.w >= 41) || { t: Infinity }).t;
  const stage = t => t < t40 ? 0 : 1, gaps = [[], []]; let prev = 0;
  for (const e of ev) { gaps[stage(e.t)].push({ g: e.t - prev, t: e.t }); prev = e.t; }
  const bossA = [[], []]; for (const w in d.wins) if (w % 5 === 0) bossA[+w > 40 ? 1 : 0].push(((d.loss[w] || 0) + d.wins[w]) / d.wins[w]);
  const stuck = [[], []]; { let b = 0, pt = 0; for (const r of d.log) { if (r.wave > b) { stuck[(b > 40) ? 1 : 0].push(r.t - pt); b = r.wave; pt = r.t; } } }
  const mx = a => a.length ? Math.max(...a) : 0, avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, p90 = a => { if (!a.length) return 0; const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length * .9)]; };
  const ok = (v, m) => v <= m ? '✅' : '❌', L = ['## Medidor de enganche (tiempo de juego activo)', '| Métrica | Inicio (1–40) | Meta | Medio (41+) | Meta |', '|---|---|---|---|---|'];
  const row = (n, a, ma, b, mb, f) => L.push(`| ${n} | ${f(a)} ${ok(a, ma)} | ≤ ${f(ma)} | ${b ? f(b) + ' ' + ok(b, mb) : '—'} | ≤ ${f(mb)} |`);
  row('Intentos por jefe (promedio)', avg(bossA[0]), 2, avg(bossA[1]), 3, x => x.toFixed(1));
  row('Intentos por jefe (peor)', mx(bossA[0]), 3, mx(bossA[1]), 5, x => x.toFixed(0));
  row('Tiempo máximo trabado en una oleada', mx(stuck[0]), 300, mx(stuck[1]), 900, mmss);
  row('Tiempo sin ningún logro (peor)', mx(gaps[0].map(x => x.g)), 120, mx(gaps[1].map(x => x.g)), 300, mmss);
  row('Tiempo sin ningún logro (90% de las veces)', p90(gaps[0].map(x => x.g)), 60, p90(gaps[1].map(x => x.g)), 180, mmss);
  const cnt = {}; for (const e of ev) if (e.k !== 'oleada') cnt[e.k] = (cnt[e.k] || 0) + 1;
  L.push('', 'Logros (además de oleadas): ' + (Object.entries(cnt).map(([k, v]) => k + ' ' + v).join(' · ') || 'ninguno'));
  return L;
}
function fmt(n) { return n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(n); }
