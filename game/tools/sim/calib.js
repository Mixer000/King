// Calibración: para cada oleada, buscar el nivel de ejército donde gana ~50% y comparar su poder con el recomendado.
const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const FAC=+(process.argv[2]||0),WAVES=(process.argv[3]||'5,8,10,12,15,18,20,25,30,35,40').split(',').map(Number);
const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 7'],deviceScaleFactor:1});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8768/dbg.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('legApi','http://127.0.0.1:1')});await p.reload();await p.waitForTimeout(1500);
await p.fill('#accName','Cal');await p.click('#accCreate');await p.waitForTimeout(500);await p.click('[data-srv="s1"]');await p.click('.fac >> nth='+FAC);await p.click('#popF button >> nth=-1');await p.waitForTimeout(800);await p.click('#storyS');await p.waitForTimeout(2500);
const E=s=>p.evaluate(x=>__e(x),s);
await E(`(()=>{G.tut=99;G.auto=true;requestAnimationFrame=()=>0;setTimeout=(f,t)=>0;
window.ARMY=function(w,L){const ok=TIERS.map((t,i)=>i).filter(i=>TIERS[i].unlock<=w),W=[3,3,2,2,1.5,1.5,1,1,1];G.up.cuartel=Math.min(10,Math.floor(w/2.5));const cp=cap();
  const ws=ok.reduce((a,i)=>a+W[i],0);ids().forEach((id,i)=>{G.own[id]=ok.includes(i)?Math.max(1,Math.round(cp*W[i]/ws)):0;G.lvl[id]=Math.round(L);G.fichas[id]=0});
  G.up.atk=G.up.hp=Math.round(L*1.5);G.team=[];G.heroes={};G.lost={};G.vx={};G.off={};G.best=w};
window.FIGHT=function(w,L){ARMY(w,L);G.farm=true;G.wave=w;G.mode=null;units=[];projs=[];G.lost={};$('pop').hidden=true;POPQ.length=0;cds=[0,0,0];startMarch();
  let n=0;while(n<30*240){step(1/30);n++;if(phase==='won')return 1;if(phase==='lost')return 0;if(phase==='pause')phase='battle'}return 0};})()`);
const res=[];
for(const w of WAVES){let lo=0,hi=60;// bisección sobre nivel L: 2 de 3 victorias
  for(let it=0;it<7;it++){const L=(lo+hi)/2;let wins=0;for(let k=0;k<3;k++)wins+=await E(`FIGHT(${w},${L})`);if(wins>=2)hi=L;else lo=L}
  const L=hi,r=await E(`(()=>{ARMY(${w},${L});return [Math.round(power(true)),Math.round(wavePow(${w}))]})()`);
  res.push({w,L:Math.round(L*10)/10,pow:r[0],rec:r[1],ratio:Math.round(r[0]/r[1]*100)/100});console.log(JSON.stringify(res[res.length-1]))}
fs.writeFileSync('/tmp/claude-0/s/392762298194/scratchpad/calib_'+FAC+'.json',JSON.stringify(res));console.log(errs.slice(0,3));await b.close()})();
