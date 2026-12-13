let last=performance.now(),uiT=0;
let lastF=0;
function frame(now){
  // cuadros por segundo según la situación: 60 en batalla, 30 fuera de ella o en ahorro, 10 con el menú abierto
  const iv=(!G||titleOn)?33:!$('menu').hidden?100:(saving()||phase!=='battle')?33:15;
  if(now-lastF<iv){requestAnimationFrame(frame);return}lastF=now;
  const rdt=Math.min(.05,(now-last)/1000);last=now;
  if(hitStop>0){hitStop-=rdt;TS=.04}else if(slowT>0){slowT-=rdt;TS=slowT>.35?.2:.2+.8*(1-Math.max(0,slowT)/.35)}else TS=1;
  hsCD=Math.max(0,hsCD-rdt);
  if(G&&!titleOn&&$('menu').hidden){const n=Math.max(1,Math.min(G.spd||1,al('x3')?3:2));for(let i=0;i<n;i++)step(rdt*TS);camUpdate(rdt);uiT+=rdt;if(uiT>.25){uiT=0;refreshUI()}}
  if(G&&!titleOn)draw();
  if(titleOn)drawTitle(now/1000,rdt);
  if(tab==='portal')drawPortal(now/1000);
  requestAnimationFrame(frame);
}