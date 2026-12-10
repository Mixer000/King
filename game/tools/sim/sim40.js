// Partida simulada: jugador automático sobre el motor real, tiempo acelerado.
const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const FAC=+(process.argv[2]||0),TARGET=+(process.argv[3]||40),MAXSIM=+(process.argv[4]||5400);
const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 7'],deviceScaleFactor:1});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8768/dbg.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('legApi','http://127.0.0.1:1')});await p.reload();await p.waitForTimeout(1500);
await p.fill('#accName','Sim');await p.click('#accCreate');await p.waitForTimeout(500);await p.click('[data-srv="s1"]');await p.click('.fac >> nth='+FAC);await p.click('#popF button >> nth=-1');await p.waitForTimeout(800);await p.click('#storyS');await p.waitForTimeout(2500);
const E=s=>p.evaluate(x=>__e(x),s);
// cerrar ventanas que aparezcan (como haría un jugador)
const closeAll=async()=>{for(let i=0;i<6;i++){const v=await p.evaluate(()=>{const vis=id=>{const e=document.getElementById(id);return e&&!e.hidden};
  if(vis('gacha')){const b=document.getElementById('gClose');if(b&&b.offsetParent){b.click();return 'g'}const s=document.getElementById('gSkip');s&&s.click();return 'gs'}
  if(vis('story')){const b=document.getElementById('storyB');if(b&&!b.hidden){b.click();return 's'}const k=document.querySelector('#story button:not([hidden])');k&&k.click();return 'ss'}
  if(vis('pop')){const bs=[...document.querySelectorAll('#popF button')].filter(b=>!b.disabled);const b=bs.find(b=>/Reponer todo|Reponer lo que alcance|Reclamar|Continuar|Aceptar|Genial|Cerrar|OK|Listo/i.test(b.textContent))||bs[bs.length-1];b&&b.click();return 'p:'+(b?b.textContent:'')}
  if(vis('evo')){document.getElementById('evo').click();return 'e'}
  return ''});if(!v)break;await p.waitForTimeout(250)}};
await closeAll();
await E(`(()=>{G.tut=99;G.auto=true;window.SIM={t:0,log:[],lw:G.wave,deaths:0,losses:{},fs:0,ws:0,pulls:{t:0,h:0}};
const oL=window.onLose;window.onLose=function(){SIM.losses[G.wave+1]=(SIM.losses[G.wave+1]||0)+1;return oL.apply(this,arguments)};
window.AI=function(){const g0=G.gold;
  if(lostN()&&phase!=='battle')refill(false);
  // 1) tropas mientras haya espacio
  for(let k=0;k<6&&totalOwn()<cap();k++){const n=cap()-totalOwn()>=10&&G.gold>=pullCost('t',10)?10:1;if(G.gold<pullCost('t',n)*(n===1?1.5:1))break;pull('t',n);SIM.pulls.t+=n}
  // 1b) con el cuartel lleno, seguir invocando por fichas (25% del oro)
  if(totalOwn()>=cap()){let bud=G.gold*.15;while(bud>=pullCost('t',10)){bud-=pullCost('t',10);pull('t',10);SIM.pulls.t+=10}}
  // 2) cuartel si el ejército está lleno
  if(totalOwn()>=cap()&&G.up.cuartel<ECO.cuartel.max){const cc=ecoCost('cuartel',G.up.cuartel);if(cc<=G.gold*.6){G.gold-=cc;G.up.cuartel++}}
  // 3) niveles con 70% del oro, 4) ataque/vida/tesorería con el resto
  const keep=G.gold*.3;G.gold-=keep;upAll();G.gold+=keep;
  for(const k of ['atk','hp','tesoro']){const cc=ecoCost(k,G.up[k]);if(cc<=G.gold*.34){G.gold-=cc;G.up[k]++}}
  // gemas: tiradas x10 de héroes, gratis diarias
  try{pull('h',0)}catch(e){}if(G.gems>=900){pull('h',10);SIM.pulls.h+=10}
  G.team=HEROES[G.fac].filter(h=>G.heroes[h[0]]).sort((a,c)=>(c[3]*10+G.heroes[c[0]].stars)-(a[3]*10+G.heroes[a[0]].stars)).slice(0,3).map(h=>h[0]);
  // desafiar al jefe cuando la probabilidad es buena o tras 4 min entrenando
  if(G.farm){SIM.fs+=10;if(winP(power(true),wavePow(G.wave+1))>=.6||SIM.fs>240){SIM.fs=0;challenge()}}else SIM.fs=0};
window.SNAP=function(){const r=ids().map(id=>vetRank(id));return{wave:G.wave,t:Math.round(SIM.t),pow:Math.round(power()),rec:Math.round(wavePow(G.wave)),gold:Math.round(G.gold),gems:G.gems,own:totalOwn(),cap:cap(),lvl:ids().map(id=>G.lvl[id]).join('/'),vet:r.join(''),combos:Object.keys(COMBO).join(','),fb:FACB,heroes:Object.keys(G.heroes).length,team:G.team.join(','),farm:G.farm,up:G.up.atk+'/'+G.up.hp+'/'+G.up.tesoro+'/'+G.up.cuartel,lost:lostN()}};
requestAnimationFrame=()=>0;})()`);
await p.waitForTimeout(200);
const t0=Date.now();let lastAI=0,best=0;const OUT='/tmp/claude-0/s/392762298194/scratchpad/sim_'+FAC+'.json';
while(true){
  const r=await E(`(()=>{let n=0;while(n<600){if(phase==='pause'||!document.getElementById('pop').hidden||!document.getElementById('gacha').hidden||!document.getElementById('story').hidden)break;step(1/30);SIM.t+=1/30;n++;if(G.wave!==SIM.lw){SIM.log.push(SNAP());SIM.lw=G.wave}}
    return [SIM.t,G.wave,phase,G.best]})()`);
  if(r[0]-lastAI>=10){lastAI=r[0];await E('AI()')}
  await closeAll();
  if(r[2]==='pause'){await p.waitForTimeout(300)} // deja correr los setTimeout del juego (cofres, capítulos)
  if(r[3]>best){best=r[3];console.log('oleada',best,'t='+Math.floor(r[0]/60)+'m',Math.round((Date.now()-t0)/1000)+'s reales')}
  if(r[3]>=TARGET+1||r[0]>MAXSIM)break;
  if((Date.now()-t0)>25*60*1000)break;
}
const out=await E('JSON.stringify({log:SIM.log,losses:SIM.losses,pulls:SIM.pulls,end:SNAP(),bes:Object.keys(G.heroes)})');
fs.writeFileSync('/tmp/claude-0/s/392762298194/scratchpad/sim_'+FAC+'.json',out);console.log('real',Math.round((Date.now()-t0)/1000),'s');console.log(errs.slice(0,5));await b.close()})();
