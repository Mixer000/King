// Partida simulada: un jugador automático juega el juego real (mismo motor) con el tiempo acelerado.
// Uso:  node game/tools/sim/sim40.js --fac 0 --target 40 --max-min 150
//   --fac       0 = Humanos, 1 = Monstruos
//   --target    oleada a alcanzar (por defecto 40)
//   --max-min   minutos de juego simulados como máximo (por defecto 150)
//   --out       carpeta de resultados (por defecto game/tools/sim/out)
// Escribe:  out/sim_<bando>.json (datos)  y  out/informe_sim_<bando>.md (informe corto para pegar).
const fs = require('fs'), path = require('path');
const { args, startGame, closeAll, mmss, FACN } = require('./common');
const A = args({ fac: 0, target: 40, 'max-min': 150, 'real-max-min': 25, out: path.join(__dirname, 'out') });

(async () => {
  const FAC = A.fac, TARGET = A.target, MAXSIM = A['max-min'] * 60;
  fs.mkdirSync(A.out, { recursive: true });
  const { p, E, errs, close } = await startGame(FAC, 'Sim');
  await closeAll(p);
  // Jugador automático: decide cada 10 s de juego, como un jugador razonable.
  await E(`(()=>{G.tut=99;G.auto=true;window.SIM={t:0,log:[],lw:G.wave,fs:0,pulls:{t:0,h:0},loss:{}};
window.AI=function(){
  if(lostN()&&phase!=='battle')refill(false);                       // 1) reponer bajas
  for(let k=0;k<6&&totalOwn()<cap();k++){const n=cap()-totalOwn()>=10&&G.gold>=pullCost('t',10)?10:1;if(G.gold<pullCost('t',n)*(n===1?1.5:1))break;pull('t',n);SIM.pulls.t+=n} // 2) llenar el cuartel
  if(totalOwn()>=cap()){let bud=G.gold*.15;while(bud>=pullCost('t',10)){bud-=pullCost('t',10);pull('t',10);SIM.pulls.t+=10}} // 3) seguir invocando por fichas
  if(totalOwn()>=cap()&&G.up.cuartel<ECO.cuartel.max){const cc=ecoCost('cuartel',G.up.cuartel);if(cc<=G.gold*.6){G.gold-=cc;G.up.cuartel++}} // 4) cuartel
  const keep=G.gold*.3;G.gold-=keep;upAll();G.gold+=keep;            // 5) "Mejorar todo" con el 70%
  for(const k of ['atk','hp','tesoro']){const cc=ecoCost(k,G.up[k]);if(cc<=G.gold*.34){G.gold-=cc;G.up[k]++}} // 6) Reino
  try{pull('h',0)}catch(e){}if(G.gems>=900){pull('h',10);SIM.pulls.h+=10} // 7) héroes con gemas
  G.team=HEROES[G.fac].filter(h=>G.heroes[h[0]]).sort((a,c)=>(c[3]*10+G.heroes[c[0]].stars)-(a[3]*10+G.heroes[a[0]].stars)).slice(0,3).map(h=>h[0]);
  if(G.farm){SIM.fs+=10;if(winP(power(true),wavePow(G.wave+1))>=.6||SIM.fs>240){SIM.fs=0;challenge()}}else SIM.fs=0}; // 8) revancha
window.SNAP=function(){return{wave:G.wave,t:Math.round(SIM.t),pow:Math.round(power()),rec:Math.round(wavePow(G.wave)),gold:Math.round(G.gold),gems:G.gems,own:totalOwn(),cap:cap(),lvl:ids().map(id=>G.lvl[id]).join('/'),vet:ids().map(id=>vetRank(id)).join(''),combos:Object.keys(COMBO).join(','),heroes:Object.keys(G.heroes).length,team:G.team.join(','),up:G.up.atk+'/'+G.up.hp+'/'+G.up.tesoro+'/'+G.up.cuartel,lost:lostN()}};
requestAnimationFrame=()=>0;})()`);
  const t0 = Date.now(); let lastAI = 0, best = 0, lastW = 0;
  while (true) {
    const r = await E(`(()=>{let n=0;while(n<600){if(phase==='pause'||!document.getElementById('pop').hidden||!document.getElementById('gacha').hidden||!document.getElementById('story').hidden)break;
      const w0=G.wave;step(1/30);SIM.t+=1/30;n++;if(G.wave<w0)SIM.loss[w0]=(SIM.loss[w0]||0)+1;if(G.wave!==SIM.lw){SIM.log.push(SNAP());SIM.lw=G.wave}}
      return [SIM.t,G.wave,phase,G.best]})()`);
    if (r[0] - lastAI >= 10) { lastAI = r[0]; await E('AI()'); }
    await closeAll(p);
    if (r[2] === 'pause') await p.waitForTimeout(300); // deja correr los temporizadores del juego (cofres, capítulos)
    if (r[3] > best) { best = r[3]; console.log('oleada', best, 'a los', mmss(r[0])); }
    if (r[3] >= TARGET + 1 || r[0] > MAXSIM || Date.now() - t0 > A['real-max-min'] * 60000) break;
  }
  const d = JSON.parse(await E('JSON.stringify({log:SIM.log,loss:SIM.loss,pulls:SIM.pulls,end:SNAP()})'));
  d.fac = FACN[FAC]; d.errors = errs.slice(0, 10); d.build = await E('window.BUILD||""');
  fs.writeFileSync(path.join(A.out, 'sim_' + FAC + '.json'), JSON.stringify(d));
  const md = report(d, TARGET, MAXSIM);
  fs.writeFileSync(path.join(A.out, 'informe_sim_' + FAC + '.md'), md);
  console.log('\n' + md);
  await close();
})();

// Informe corto (para pegar en el chat): hitos, muros, estado final.
function report(d, TARGET, MAXSIM) {
  const L = d.log, e = d.end, first = {}; let best = 0, prev = 0; const walls = [];
  for (const r of L) if (r.wave > best) { const dt = r.t - prev; if (dt > 240) walls.push([r.wave - 1, dt]); best = r.wave; prev = r.t; first[r.wave] = r; }
  const reached = Math.max(0, ...Object.keys(first).map(Number)) - 1, ok = reached >= TARGET;
  const lines = [];
  lines.push(`# Partida simulada · ${d.fac} · build ${d.build}`);
  lines.push(`Resultado: ${ok ? 'llegó a la oleada ' + TARGET : 'NO llegó a la ' + TARGET + ' (máx. superada: ' + reached + ')'} · tiempo de juego ${mmss(e.t)}${!ok && e.t >= MAXSIM ? ' (tope)' : ''}`);
  lines.push('', '## Hitos (oleada → tiempo para alcanzarla, poder / recomendado)');
  lines.push('| Oleada | Tiempo | Poder | Recom. | Tropas | Niveles (tier 1→9) | Veteranía | Combos |', '|---|---|---|---|---|---|---|---|');
  for (const w of Object.keys(first).map(Number).filter(w => w % 5 === 0)) { const r = first[w]; lines.push(`| ${w} | ${mmss(r.t)} | ${fmt(r.pow)} | ${fmt(r.rec)} | ${r.own}/${r.cap} | ${r.lvl} | ${r.vet} | ${r.combos || '—'} |`); }
  lines.push('', '## Muros (oleadas donde se quedó trabado más de 4 min)');
  if (!walls.length) lines.push('Ninguno.');
  for (const [w, dt] of walls) lines.push(`- Oleada ${w}: ${mmss(dt)}${d.loss[w] ? ' · ' + d.loss[w] + ' derrotas' : ''}`);
  lines.push('', '## Estado final');
  lines.push(`Oleada ${e.wave} · poder ${fmt(e.pow)} (recom. ${fmt(e.rec)}) · tropas ${e.own}/${e.cap} · bajas pendientes ${e.lost} · niveles ${e.lvl} · veteranía ${e.vet} · combos ${e.combos || '—'} · héroes ${e.heroes} (${e.team}) · Reino atk/vida/tesoro/cuartel ${e.up} · oro ${fmt(e.gold)} · gemas ${e.gems} · invocaciones tropas ${d.pulls.t}, héroes ${d.pulls.h}`);
  if (d.errors.length) lines.push('', '## Errores del juego', ...d.errors.map(x => '- ' + x));
  return lines.join('\n') + '\n';
}
function fmt(n) { return n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(n); }
