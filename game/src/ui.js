/* ================= interfaz ================= */
const SV={
 coin:'<svg class="ico" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="#f2b21f" stroke="#7a4a00" stroke-width="1.5"/><circle cx="10" cy="10" r="5" fill="none" stroke="#ffe8a0" stroke-width="1.5"/><rect x="8" y="8" width="4" height="4" fill="#7a4a00"/></svg>',
 gem:'<svg class="ico" viewBox="0 0 20 20"><path d="M10 1l7 7-7 11-7-11z" fill="#b07aff" stroke="#3a1a6a" stroke-width="1.3"/><path d="M10 1l3 7h-6z" fill="#efe0ff"/></svg>',
 sword:'<svg viewBox="0 0 24 24"><path d="M14 3l7-1-1 7-9 9-6-6z" fill="#e8e4dc" stroke="#3a2a1f" stroke-width="1.5"/><path d="M5 13l6 6-2 2-6-6zM3 19l2 2" stroke="#3a2a1f" stroke-width="2" fill="#8a5a2a"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7-10 13z" fill="#ffd0b0" stroke="#5a1a0a" stroke-width="1.5"/></svg>',
 bag:'<svg viewBox="0 0 24 24"><path d="M8 7h8l3 4v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-7z" fill="#e0a85a" stroke="#4a2a0a" stroke-width="1.5"/><path d="M9 7l-1-4h8l-1 4" fill="#c98a3a" stroke="#4a2a0a" stroke-width="1.5"/><text x="12" y="18" font-size="8" text-anchor="middle" fill="#4a2a0a" font-family="JerseyUI,Pixelify Sans">$</text></svg>',
 chest:'<svg viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="11" rx="2" fill="#c97a2a" stroke="#4a2a0a" stroke-width="1.5"/><path d="M3 11a9 6 0 0 1 18 0" fill="#e0a85a" stroke="#4a2a0a" stroke-width="1.5"/><rect x="10" y="11" width="4" height="5" fill="#ffd24a" stroke="#4a2a0a"/></svg>',
 tent:'<svg viewBox="0 0 24 24"><path d="M12 3L2 20h20z" fill="#d8c3a0" stroke="#4a2a0a" stroke-width="1.5"/><path d="M12 3v17M9 20l3-7 3 7" stroke="#4a2a0a" stroke-width="1.5" fill="#7a4a20"/><path d="M12 3l4-1v3" fill="#d8423a" stroke="#4a2a0a"/></svg>',
 castle:'<svg viewBox="0 0 24 24"><path d="M3 21V9h3v2h2V9h3v2h2V9h3v2h2V9h3v12z" fill="#c9b9a6" stroke="#3a2a1f" stroke-width="1.5"/><rect x="10" y="15" width="4" height="6" fill="#5a3a20"/></svg>',
 scroll:'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2" fill="#f3e3c3" stroke="#5a3a20" stroke-width="1.5"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#8a6a40" stroke-width="1.5"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.4 5l1.6 1.2-2 3.4-1.9-.7a8 8 0 0 1-2 1.2L15.8 21h-4l-.3-2.1a8 8 0 0 1-2-1.2l-1.9.7-2-3.4 1.6-1.2a8 8 0 0 1 0-2.4L5.6 10.2l2-3.4 1.9.7a8 8 0 0 1 2-1.2L11.8 3h4l.3 2.1a8 8 0 0 1 2 1.2l1.9-.7 2 3.4-1.6 1.2a8 8 0 0 1 0 2.4z" fill="#c9b9a6" stroke="#3a2a1f" stroke-width="1.1" transform="translate(-1.8 0)"/></svg>',
 helm:'<svg viewBox="0 0 24 24"><path d="M4 14a8 8 0 0 1 16 0v5H4z" fill="#b0b8c4" stroke="#2a2a3a" stroke-width="1.5"/><path d="M12 6v13M7 14h10" stroke="#2a2a3a" stroke-width="1.5"/></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M5 21V3" stroke="#e8e4dc" stroke-width="2"/><path d="M6 4h12l-3 4 3 4H6z" fill="#d8423a" stroke="#4a0a0a" stroke-width="1.3"/></svg>',
 crown:'<svg viewBox="0 0 24 24"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" fill="#ffc93f" stroke="#5a3a00" stroke-width="1.5"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffe46a" stroke="#6a4a00" stroke-width="1.3"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 3l8 9h-5v9H9v-9H4z" fill="#8bd05a" stroke="#1f4a0a" stroke-width="1.5"/></svg>',
 cgem:'<svg viewBox="0 0 24 24"><path d="M12 2l9 8-9 12-9-12z" fill="#b07aff" stroke="#3a1a6a" stroke-width="1.5"/><path d="M12 2l4 8H8z" fill="#efe0ff"/></svg>'
};
const MICO={kills:'sword',wins:'flag',bosses:'crown',pulls:'cgem',heroPull:'cgem',skills:'star',ups:'up',gold:'bag'};
function icon(c,key,sz){c.width=sz;c.height=sz;const x=c.getContext('2d');x.clearRect(0,0,sz,sz);x.imageSmoothingEnabled=false;if(!imgs[key])return;const M=typeof SPRM!=='undefined'&&SPRM[key];if(M){const k=sz/Math.max(M.fw,M.fh);x.imageSmoothingEnabled=true;x.drawImage(imgs[key],0,M.fh,M.fw,M.fh,(sz-M.fw*k)/2,(sz-M.fh*k)/2,M.fw*k,M.fh*k);return}x.drawImage(imgs[key],AX-24,2*FH+AY-46,48,48,0,0,sz,sz)}
function cvIcon(key,sz,dark){const c=document.createElement('canvas');icon(c,key,sz);if(dark){const x=c.getContext('2d');x.globalCompositeOperation='source-in';x.fillStyle='#0b0806';x.fillRect(0,0,sz,sz)}return c}
// Íconos propios de las 3 habilidades del ejército (PixelLab): sk_icons.png, 6×64 px (Humanos 0-2, Monstruos 3-5)
const SKI=new Image();SKI.src='sk_icons.png';
function skIcon(c,i,fb){const k=(G.fac==='monstruos'?3:0)+i,dr=()=>{c.width=64;c.height=64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(SKI,k*64,0,64,64,4,4,56,56)};
  if(SKI.complete&&SKI.naturalWidth)dr();else{fxIcon(c,fb,.45,46);SKI.addEventListener('load',dr,{once:true})}}
function fxIcon(c,name,frac,sz){c.width=sz;c.height=sz;const x=c.getContext('2d'),M=FXM[name],k=Math.floor((M.n-1)*frac),sx=(k%M.per)*M.fw,sy=M.y+Math.floor(k/M.per)*M.fh,s=Math.min(sz/M.fw,sz/M.fh)*1.1;
  x.imageSmoothingEnabled=false;x.drawImage(imgs.fx,sx,sy,M.fw,M.fh,(sz-M.fw*s)/2,(sz-M.fh*s)/2,M.fw*s,M.fh*s)}
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const txt=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=s;return e};
let tab=null,mult=1,selH=null,pk='h',showOdds=false,reinoSub='train',sheetUpd=[];
/* ---------- HUD ---------- */
// Ofertas: tiempo hasta el próximo pack semanal (o "¡Nuevo!" si falta el de bienvenida)
// ---- Desbloqueo progresivo (rediseño v3) ----
// [clave, oleada, nombre, botón al que apunta la manito]
const UNL=[['heroes',3,'Héroes','[data-nav="heroes"]'],['missions',5,'Misiones','#hubBtn'],['cal',5,'Diario','#hubBtn'],['form',8,'Formación','[data-nav="army"]'],['combos',10,'Combos de clase','[data-nav="army"]'],['pass',10,'Pase','#hubBtn'],
  ['tower',12,'Aventuras: Torre','[data-nav="adv"]'],['eco',15,'Reino','#hubBtn'],['arena',20,'Arena','[data-nav="adv"]'],['rank',20,'Ranking','#hubBtn'],['wb',25,'Jefe mundial','[data-nav="adv"]']];
const UNLW=k=>(UNL.find(x=>x[0]===k)||[0,0])[1];
function unl(k){if(!G||G.pro)return true;const u=UNL.find(x=>x[0]===k);return !u||(G.best||0)>=u[1]}
function unlTick(){if(!G||G.pro)return;
  // primera vez (partida antigua o nueva): lo ya alcanzado queda desbloqueado sin avisos en cadena
  if(!Array.isArray(G.unl)){G.unl=UNL.filter(u=>(G.best||0)>=u[1]).map(u=>u[0]);return}
  const nw=UNL.filter(u=>(G.best||0)>=u[1]&&!G.unl.includes(u[0]));if(!nw.length)return;
  nw.forEach(u=>G.unl.push(u[0]));G.unlHand=nw[nw.length-1][0];banner('¡Nuevo!',nw.map(x=>x[2]).join(' · '));try{sfx('legend',{vol:.7})}catch(e){}buildHUD();save()}
function applyUnl(){if(!G)return;const hide=(sel,k)=>{const e=document.querySelector(sel);if(e)e.hidden=!unl(k)};
  hide('#sbMis','missions');hide('#sbCal','cal');hide('#sbPass','pass');hide('#sbEco','eco');hide('#sbRank','rank');
  const cm=$('combos');if(cm)cm.hidden=!unl('combos');
  if(G.unlHand){const u=UNL.find(x=>x[0]===G.unlHand),e=u&&document.querySelector(u[3]),d=e&&e.querySelector('.dot');if(d)d.hidden=false}}
function offerTick(){const t=$('offT');if(!t)return;let s='';if(!G.shop.welcome)s='¡Nueva!';else if(G.shop.mweek!==weekNum()){const now=new Date(),end=new Date(now);end.setHours(24,0,0,0);const d=(7-((dayNum()+3)%7)-1),ms=end-now+d*864e5,h=Math.floor(ms/36e5);s=h>=24?Math.floor(h/24)+'d '+(h%24)+'h':h+'h '+Math.floor(ms%36e5/6e4)+'m'}if(t._s!==s){t.textContent=s;t._s=s}$('offerBtn').classList.toggle('hot',!!s)}
function buildHUD(){
  const f=FAC[G.fac],sb=$('skillbar');sb.textContent='';
  const cb=$('qctl');cb.textContent='';$('ctrlB').textContent='';const a=el('button','rbtn auto','A');a.id='autoBtn';a.setAttribute('aria-pressed',G.auto);a.setAttribute('aria-label','Habilidades automáticas');cb.append(a);const spB=[];
  const sp=el('button','rbtn auto spd','x'+G.spd);sp.id='spdBtn';sp.setAttribute('aria-pressed',G.spd>1);sp.setAttribute('aria-label','Velocidad del juego');spB.push(sp);
  for(let k=0;k<(unl('heroes')?3:0);k++){const id=G.team[k],ok=id&&G.heroes[id],b=el('button','hslot'+(ok?'':' empty'));if(ok){b.dataset.hcast=id;b.setAttribute('aria-label','Habilidad de '+heroOf(id)[1]+': '+HSK[id][0]);b.append(cvIcon('h_'+id,40),el('i','en'))}else{b.dataset.nav='heroes';b.setAttribute('aria-label','Héroes')}sb.append(b)}
  if(sb.children.length)sb.append(el('i','sbdiv'));const ic=[G.fac==='monstruos'?'spikes':'impact','healring','firering'];
  f.sk.forEach(([n,d],i)=>{const b=el('button','rbtn');b.dataset.s=i;b.title=n+': '+d;b.setAttribute('aria-label',n);const c=document.createElement('canvas');skIcon(c,i,ic[i]);b.append(c,el('div','cd'));sb.append(b)});
  spB.forEach(x=>cb.append(x));
  const av=$('avCv');const x=av.getContext('2d');x.clearRect(0,0,44,44);const k=G.team[0]&&G.heroes[G.team[0]]?'h_'+G.team[0]:ids()[0]+'_'+formOf(G.lvl[ids()[0]]);icon(av,k,44);
  $('pName').textContent=G.name;buildNav();
}
function buildNav(){
  const n=$('nav');n.textContent='';n.style.setProperty('--nn',1+(unl('heroes')?1:0)+1+(unl('tower')?1:0)+1);
  const items=[['army','Ejército',()=>el('span','',SV.sword)],['heroes','Héroes',()=>el('span','',SV.helm)],['portal','Invocar'],['adv','Aventuras',()=>el('span','',SV.map)],['shop','Tienda',()=>el('span','',SV.shop)]];
  items.forEach(([k,l,ic])=>{if((k==='heroes'&&!unl('heroes'))||(k==='adv'&&!unl('tower')))return;
    if(k==='portal'){const b=el('button','nb nc'+(tab?' x':''));b.dataset.nav='center';b.append(el('div','gemb',(tab?'':SV.portal)+'<span>'+(tab?'✕':'Invocar')+'</span>'));b.firstChild.append(el('i','dot'));b.firstChild.lastChild.id='dot-portal';b.setAttribute('aria-label',tab?'Cerrar panel':'Invocar');n.append(b);return}
    const on=tab===k||(k==='adv'&&['dungeon','arena'].includes(tab));const b=el('button','nb'+(on?' on':''));b.dataset.nav=k;const ni=el('div','ni');ni.append(ic());b.append(ni,txt('span','',l));const d=el('i','dot');d.id=k==='adv'?'sd-chal':'dot-'+k;d.hidden=true;b.append(d);n.append(b)});
}
const FLOAT_TABS=['missions'];
function openTab(t){tab=t;$('sheet').hidden=!t;$('app').dataset.tab=t||'';$('app').style.setProperty('--nh',$('nav').offsetHeight+'px');const fl=FLOAT_TABS.includes(t);$('app').classList.toggle('fl',fl);$('app').classList.toggle('open',!!t&&!fl);if(t)renderSheet();buildNav();requestAnimationFrame(resize)}
function guidePick(){if(!G.ms)return null;const L=G.ms.list;let i=L.findIndex(m=>!m.c&&m.p>=m.n);if(i<0)i=L.findIndex(m=>!m.c);if(i>=0)return{i,m:L[i]};if(!G.ms.bonus)return{chest:true};return null}
function refreshUI(){
  if(!G)return;ensureMissions();
  $('gold').textContent=fmt(G.gold);$('gps').textContent='+'+(gps()<10?gps().toFixed(1):fmt(gps()))+'/s';$('gems').textContent=fmt(G.gems);$('pPow').textContent=fmt(power());try{powTick()}catch(e){}
  // oleada
  $('stTitle').textContent=ZONES[zoneIdx(G.wave)].sh+' · Oleada '+G.wave;const B=units.find(u=>u.boss&&!u.dead),bar=$('stBar');
  if(B){bar.classList.add('boss');bar.style.width=Math.max(0,B.hp/B.max*100)+'%';$('stKc').textContent=(B.bossName||(B.wild?WILD[B.id].name:'Jefe'))+' · '+fmt(Math.max(0,B.hp))}
  else{bar.classList.remove('boss');const p=phase==='battle'?Math.min(1,waveKills/Math.max(1,waveTotal*(waveBoss?.75:1))):phase==='won'?1:0;bar.style.width=(p*100)+'%';$('stKc').textContent=phase==='march'?'En marcha…':Math.min(waveKills,waveTotal)+'/'+waveTotal}
  $('bossI').classList.toggle('on',!!B);$('stTr').classList.toggle('bf',!!B||!!G.mode);
  // guía
  const g=unl('missions')?guidePick():null,gb=$('guide');gb.hidden=!g;
  if(g){if(g.chest){const ok=G.ms.list.every(m=>m.c);$('gT').textContent='Cofre diario';$('gD').textContent=ok?'¡Listo para abrir!':'Completa las 5 misiones';$('gR').innerHTML=SV.gem+'100';gb.classList.toggle('ok',ok)}
    else{const def=MPOOL.find(x=>x[0]===g.m.k);$('gT').textContent='Misión';$('gD').textContent=def[1].replace('{n}',fmt(g.m.n))+' ['+fmt(g.m.p)+'/'+fmt(g.m.n)+']';$('gR').innerHTML=SV.gem+g.m.g;gb.classList.toggle('ok',g.m.p>=g.m.n)}}
  // habilidades
  document.querySelectorAll('#skillbar [data-hcast]').forEach(b=>{const u=units.find(x=>x.hid===b.dataset.hcast&&!x.dead);const e=u?u.en:0;b.style.setProperty('--e',e+'%');b.classList.toggle('ready',!!u&&e>=100&&phase==='battle')});
  document.querySelectorAll('#skillbar [data-s]').forEach(b=>{const i=+b.dataset.s,cd=b.querySelector('.cd');cd.style.setProperty('--p',(cds[i]/SKCD[i]*100)+'%');cd.textContent=cds[i]>0?Math.ceil(cds[i]):'';b.classList.toggle('ready',phase==='battle'&&cds[i]<=0)});
  // puntos rojos
  try{unlTick();applyUnl()}catch(e){}
  {const hd=$('hubDot');if(hd)hd.hidden=![...document.querySelectorAll('#hub .dot')].some(x=>!x.hidden);offerTick()}
  const today=new Date().toDateString(),d=(k,v)=>{const e=$('dot-'+k);if(e)e.hidden=!v};
  d('portal',!tab&&(G.free.h!==today||G.free.t!==today||G.gems>=100));d('missions',G.ms.list.some(m=>!m.c&&m.p>=m.n)||(!G.ms.bonus&&G.ms.list.every(m=>m.c)));
  d('army',ids().some((id,i)=>{const l=G.lvl[id],e=EVO.indexOf(l+1);return G.own[id]>0&&e>=0&&G.fichas[id]>=EVOF[e]&&G.gold>=upCostAt(i,l)}));
  d('heroes',HEROES[G.fac].some(h=>G.heroes[h[0]])&&G.team.length<Math.min(3,Object.keys(G.heroes).length));
  sheetUpd.forEach(f=>f());metaUI();
}
/* ---------- mejoras de tropas ---------- */
const upCostAt=(i,l)=>Math.round(TIERS[i].cost*4*Math.pow(1.45,l)*(EVO.includes(l+1)?2:1));
function planUp(i,n){const id=ids()[i];let l=G.lvl[id],f=G.fichas[id],c=0,s=0,gold=G.gold;
  while(s<n){const cc=upCostAt(i,l),e=EVO.indexOf(l+1);if(e>=0&&f<EVOF[e])break;if(c+cc>gold)break;c+=cc;if(e>=0)f-=EVOF[e];l++;s++;if(e>=0&&n>1)break}
  return{s,c,next:upCostAt(i,G.lvl[id]),evo:EVO.includes(G.lvl[id]+1)}}
function upgradeTroop(i){const id=ids()[i],c=upCost(i),ev=EVO.indexOf(G.lvl[id]+1);if(G.gold<c||G.own[id]===0||(ev>=0&&G.fichas[id]<EVOF[ev]))return false;
  G.gold-=c;if(ev>=0)G.fichas[id]-=EVOF[ev];track('ups');tutEvent('up');
  const f0=formOf(G.lvl[id]),m0=statMult(G.lvl[id]);G.lvl[id]++;const f1=formOf(G.lvl[id]),k=statMult(G.lvl[id])/m0;
  for(const u of units)if(u.side===0&&u.id===id&&!u.dead&&!u.hero){if(f1>f0){fx('shock',u.x,u.y-12,{s:2});fx('burst',u.x,u.y-20,{s:.7})}u.max*=k;u.hp*=k;u.atk*=k;u.heal*=k;u.key=id+'_'+f1}
  if(f1>f0){evoAnim(id,i,f0,f1);jingle('legend');sfx('evo',{vol:1});const n=FAC[G.fac].names[i];banner('¡Evolución!',n[f0-1]+' → '+n[f1-1]);const us=units.filter(u=>u.side===0&&u.id===id&&!u.dead);if(us.length)say(rnd(us),rnd(['¡Me siento poderoso!','¿Esto viene con capa nueva?','¡Mírenme, soy otro!','¡Subí de nivel y de autoestima!']),2.6);buildHUD()}
  return true}
// Mejorar todo: elige la mejora que más poder da por cada moneda (no la más barata)
function upAll(){let n=0;for(let it=0;it<400;it++){let best=-1,bc=1e99;ids().forEach((id,i)=>{if(G.own[id]===0||G.best<TIERS[i].unlock)return;const e=EVO.indexOf(G.lvl[id]+1);if(e>=0&&G.fichas[id]<EVOF[e])return;const c=upCost(i);if(c>G.gold)return;const T=TIERS[i],l=G.lvl[id],v=-(G.own[id]*Math.sqrt(T.hp*T.atk)*(statMult(l+1)-statMult(l)))/c;if(v<bc){bc=v;best=i}});if(best<0)break;upgradeTroop(best);n++}
  toast(n?'Mejoras aplicadas: '+n:'No alcanza el oro para más mejoras',1800);save()}
function planEco(k,n){const E=ECO[k];let l=G.up[k],c=0,s=0;while(s<n&&l<E.max+(E.off||0)&&(k!=='cuartel'||l<E.max)){const cc=ecoCost(k,l);if(c+cc>G.gold)break;c+=cc;l++;s++}return{s,c,next:ecoCost(k,G.up[k])}}
const MULTS=[1,10,100];
function multPills(){const p=el('div','pills');MULTS.forEach(m=>{const b=txt('button','pill'+(mult===m?' on':''),'x'+m);b.dataset.mult=m;p.append(b)});return p}
/* ---------- paneles ---------- */
// ---- Panel Ejército (rediseño v3): sub-pestañas Tropas | Formación | Combos, una fila por tropa y detalle al tocarla ----
let armySub='tropas',armySel=-1;
function armyField(){try{return formation().length}catch(e){return totalOwn()}}
function evoLine(id,i){const l=G.lvl[id],nE=EVO.find(e=>e>l);if(nE===undefined)return null;const need=EVOF[EVO.indexOf(nE)],have=G.fichas[id]||0,w=el('div','evol');const br=el('div','bar'),bi=el('i');bi.style.width=Math.min(100,have/need*100)+'%';br.append(bi);
  w.append(txt('div','s','Evolución: '+have+'/'+need+' fichas'+(have>=need?' ✓':'')+' · Nv '+(nE+1)),br);return w}
function upBtn(i){const id=ids()[i],ub=el('button','ubtn big2');ub.dataset.up=i;const upd=()=>{const T=TIERS[i],lock=G.best<T.unlock,P=planUp(i,mult);ub.classList.toggle('evo',P.evo);ub.innerHTML='';ub.append(P.evo?'Evolucionar':(mult>1&&P.s>1?'Mejorar x'+P.s:'Mejorar'));const cc=el('span','cost',SV.coin);cc.append(fmt(P.s?P.c:P.next));ub.append(cc);ub.disabled=lock||G.own[id]===0||P.s===0};upd();sheetUpd.push(upd);return ub}
function armySheet(H,Bd,F,f){
  H.append(txt('h2','','Ejército'),txt('span','chip','En campo '+armyField()+' · Cuartel '+cap()+(totalOwn()<cap()?' · +1 cada '+recInt().toFixed(1)+' s':' · lleno')));
  if(armySub==='tropas'&&armySel<0)H.append(multPills());
  if(armySub==='tropas'&&armySel>=0){const i=armySel,id=f.ids[i],T=TIERS[i],l=G.lvl[id],fo=formOf(l),lock=G.best<T.unlock;
    const bk=txt('button','gbtn abk','‹ Tropas');bk.dataset.asel=-1;Bd.append(bk);
    const d=el('div','tdet');const pt=el('div','pt rb'+TRAR[i]);pt.append(cvIcon(id+'_'+fo,84,lock&&G.own[id]===0));const hd=el('div','');hd.append(txt('div','n',f.names[i][fo-1]),txt('div','s','')); hd.lastChild.append(txt('span','r'+TRAR[i],RAR[TRAR[i]]),' · Nv '+(l+1)+' · '+(G.own[id]||0)+' en el ejército');d.append(pt,hd);Bd.append(d);
    const ro=RLI[T.role],sc=ADV[T.role];Bd.append(txt('div','tline',ro[0]+' '+ro[1]+(sc?' · fuerte contra '+sc.map(k=>RLI[k][0]+' '+RLI[k][1]).join(', '):'')));
    const TR=TRAITS[id];if(TR)Bd.append(el('div','trait','<b style="color:'+TCOL[TR[0]]+'">◆ '+TR[1]+':</b> '+TR[2]));
    if(G.own[id]){const vr=vetRank(id),va=vetAvg(id),nx=VR[vr];const v=el('div','evol');v.append(txt('div','s','Veteranía: '+(vr?'★'.repeat(vr)+' ':'')+VN[vr]+(nx?' · '+Math.floor(va)+'/'+nx+' XP':' · máxima')));if(nx){const vb=el('div','bar vbar2'),vi=el('i');vi.style.width=Math.min(100,va/nx*100)+'%';vb.append(vi);v.append(vb)}Bd.append(v)}
    if(lock)Bd.append(txt('p','rsub','Se desbloquea en la oleada '+T.unlock));else{const e=evoLine(id,i);Bd.append(e||txt('div','tline','Forma final · fichas '+(G.fichas[id]||0)))}
    const tg=txt('button','gbtn fieldtg2'+(G.off[id]?' off':''),G.off[id]?'En reserva · tocar para llevar al campo':'En el campo · tocar para dejar en reserva');tg.dataset.field=id;Bd.append(tg);
    if(i<8){const fz=el('div','fusebx');fz.append(txt('div','s','Fusionar: 3 '+f.names[i][fo-1]+' → 1 '+f.names[i+1][formOf(G.lvl[f.ids[i+1]])-1]+' (+1 ficha). Útil cuando tienes demasiadas tropas débiles.'));const fb=txt('button','gbtn','Fusionar 3 → 1');fb.dataset.fuse=i;fz.append(fb);sheetUpd.push(()=>{fb.disabled=!canFuse(i)});Bd.append(fz)}
    if(!lock){const bz=el('div','fusebx');bz.append(txt('div','s','Reclutar directo: eliges este tipo y llega al tiro (sin fichas). El cuartel también recluta tropas básicas solo.'));
      const row=el('div','');[1,10].forEach(n=>{const bb=txt('button','gbtn','');bb.dataset.buyt=i;bb.dataset.n=n;row.append(bb);sheetUpd.push(()=>{const c=buyCost(i)*n;bb.textContent='+'+n+' · '+fmt(c)+' oro';bb.disabled=G.gold<buyCost(i)||totalOwn()>=cap()})});bz.append(row);Bd.append(bz)}
    F.hidden=false;F.append(upBtn(i))}
  else if(armySub==='tropas'){
    const L=el('div','tlist');Bd.append(L);
    f.ids.forEach((id,i)=>{const T=TIERS[i],lock=G.best<T.unlock,l=G.lvl[id],fo=formOf(l);if(lock&&!G.own[id]&&TIERS[Math.max(0,i-1)].unlock>G.best)return;
      const r=el('div','trow'+(lock?' lock':'')+(G.off[id]?' benched':''));const sel=el('button','tsel');sel.dataset.asel=i;sel.setAttribute('aria-label','Ver '+f.names[i][fo-1]);
      const pt=el('div','pt rb'+TRAR[i]);pt.append(cvIcon(id+'_'+fo,40,lock&&G.own[id]===0));const vr=G.own[id]?vetRank(id):0;
      const tx=el('div','tt');tx.append(txt('div','n',f.names[i][fo-1]),txt('div','s',lock?'🔒 Oleada '+T.unlock:'Nv '+(l+1)+(vr?' · '+'★'.repeat(vr):'')+' · '+(G.own[id]||0)+(G.off[id]?' · reserva':'')));
      const e=EVO.find(x=>x>l),need=e!==undefined?EVOF[EVO.indexOf(e)]:0;if(!lock&&need&&(G.fichas[id]||0)>=need)tx.append(txt('span','evok','¡Puede evolucionar!'));
      sel.append(pt,tx);r.append(sel,upBtn(i));L.append(r)});
    F.hidden=false;const a=txt('button','ybtn','Mejorar todo');a.id='upAll';F.append(a)}
  else if(armySub==='formacion'){
    Bd.append(txt('p','rsub','La formación decide en qué orden y en qué filas salen tus tropas.'));const p=el('div','fgrid');Object.entries(FORMS).forEach(([k,fm])=>{const b=el('button','fcard'+(G.form===k?' on':''));b.dataset.form=k;b.append(txt('b','',fm[0]),txt('span','',fm[1]));p.append(b)});Bd.append(p)}
  else if(armySub==='combos'){Bd.append(txt('p','rsub','Combina clases en tu ejército para activar bonos.'));Bd.append(comboPanel())}
  // sub-pestañas abajo
  const st=el('div','subtabs');[['tropas','Tropas'],['formacion','Formación'],['combos','Combos']].filter(([k])=>k==='tropas'||unl(k==='formacion'?'form':'combos')).forEach(([k,l])=>{const b=txt('button','stab'+(armySub===k?' on':''),l);b.dataset.asub=k;st.append(b)});F.hidden=false;F.append(st)}
function renderSheet(){
  if(!G||!tab)return;const H=$('shead'),Bd=$('sbody'),F=$('sfoot');H.textContent='';Bd.textContent='';F.textContent='';F.hidden=true;sheetUpd=[];
  const f=FAC[G.fac];
  if(tab==='army'){armySheet(H,Bd,F,f)}
  else if(tab==='heroes'){
    const own=HEROES[G.fac].filter(h=>G.heroes[h[0]]).length;
    H.append(txt('h2','','Héroes'),txt('span','chip','Equipo '+G.team.length+'/3 · '+own+'/'+HEROES[G.fac].length+' obtenidos'));
    const tm=el('div','team');for(let k=0;k<3;k++){const id=G.team[k];const b=el('button',id?'':'empty');if(id){b.append(cvIcon('h_'+id,60));b.dataset.selh=id}else b.textContent='+';tm.append(b)}Bd.append(tm);
    if(!selH||!heroOf(selH))selH=(G.team[0])||(HEROES[G.fac].find(h=>G.heroes[h[0]])||HEROES[G.fac][0])[0];
    const h=heroOf(selH),st=G.heroes[selH],dt=el('div','hdet');const pt=el('div','pt rb'+h[3]);pt.append(cvIcon('h_'+selH,72,!st));
    const nm=el('div','');nm.append(txt('b','fd',h[1]+' '),txt('span','chip r'+h[3],RAR[h[3]]));const RL=hRole(h[0]),tt=txt('div','s',h[2]+' · '+RL.ic+' '+RL.n+(st?' · nv '+((st.lvl||0)+1):''));tt.style.color='var(--mute)';tt.style.fontSize='12px';
    const ps=el('div','');const mm=hMult(h[3],st||{stars:1,lvl:0},h[0])*hWave(G.best);ps.append(txt('div','stars',st?'★'.repeat(st.stars)+'☆'.repeat(5-st.stars):'No obtenido'),txt('div','hstat','❤ '+fmt(RL.hp*mm)+'  ⚔ '+fmt(RL.atk*mm)+(RL.heal?'  ✚ '+fmt(RL.heal*mm):'')+'  ◎ '+(RL.rng>60?'Distancia':'Cuerpo a cuerpo')),txt('div','',h[7]),txt('div','','Habilidad: '+HSK[h[0]][0]+' — '+HSK[h[0]][2]));ps.children[2].style.cssText='font-size:12px;color:#ffe2a8';ps.children[3].style.cssText='font-size:12px;color:#9fe0ff';ps.append(txt('div','',hRole(h[0]).ic+' '+hRole(h[0]).n+': '+hRole(h[0]).d));ps.lastChild.style.cssText='font-size:11px;color:var(--mute)';
    const bt=el('div','bt');if(st){const eq=txt('button','ubtn',G.team.includes(selH)?'Quitar del equipo':'Equipar');eq.dataset.eq=selH;const tr=el('button','ubtn evo');tr.dataset.tr=selH;bt.append(eq,tr);
      sheetUpd.push(()=>{const c=heroTrainCost(st),cap=heroLvlCap(h[3]);if((st.lvl||0)>=cap){tr.textContent='Nivel máximo ('+(cap+1)+')';tr.disabled=true;return}tr.innerHTML='Entrenar ';const cc=el('span','cost',SV.coin);cc.append(fmt(c));tr.append(cc);tr.disabled=G.gold<c})}else bt.append(txt('div','s','Consíguelo en el Portal de héroes'));
    dt.append(pt,nm,tt,ps,bt);Bd.append(dt);
    const g=el('div','grid4');Bd.append(g);
    HEROES[G.fac].filter(h=>h[3]<4||G.heroes[h[0]]).sort((a,b)=>b[3]-a[3]).forEach(h=>{const st=G.heroes[h[0]],c=el('button','hc rb'+h[3]+(st?'':' no')+(selH===h[0]?' sel':''));c.dataset.selh=h[0];c.append(cvIcon('h_'+h[0],56,!st),el('i','rfr'),txt('div','stars',st?'★'.repeat(st.stars):'—'),txt('div','hn',h[1]),txt('span','hrol',hRole(h[0]).ic));if(G.team.includes(h[0]))c.append(txt('span','eq','E'));g.append(c)});
    F.hidden=false;const a=txt('button','ybtn','Equipar mejores');a.id='autoEq';F.append(a);
  }
  else if(tab==='portal'){renderPortal(H,Bd)}
  else if(tab==='adv'){
    H.append(txt('h2','','Aventuras'));const c=chalBody(),ar=el('div','mc');ar.append(el('div','mi',SV.sword));const am=el('div','');am.append(txt('div','n','Arena'),txt('div','s','Pelea contra ejércitos de otros jugadores'),el('div','rw',SV.gem+' gemas por victoria'));
    const ab=txt('button','ubtn cl',unl('arena')?'Entrar':'🔒 Oleada '+UNLW('arena'));ab.dataset.nav='arena';ab.disabled=!unl('arena');ar.append(am,ab);c.append(ar);Bd.append(c)}
  else if(tab==='dungeon'){
    H.append(txt('h2','','Mazmorras'),txt('span','chip','Torre · Jefe mundial'));Bd.append(chalBody());
  }
  else if(tab==='arena'){arenaRender(H,Bd,F)}
  else if(tab==='missions'){
    const now=new Date(),md=new Date(now);md.setHours(24,0,0,0);const mins=Math.ceil((md-now)/60000);
    H.append(txt('h2','','Misiones diarias'),txt('span','chip','Se renuevan en '+Math.floor(mins/60)+' h '+(mins%60)+' min'));{const x=txt('button','xbtn shx','✕');x.dataset.nav='missions';x.setAttribute('aria-label','Cerrar');H.append(x)}
    G.ms.list.forEach((m,i)=>{const def=MPOOL.find(x=>x[0]===m.k),c=el('div','mc');const mi=el('div','mi',SV[MICO[m.k]]);const mid=el('div','');mid.append(txt('div','n',def[1].replace('{n}',fmt(m.n))));const br=el('div','bar'),bi=el('i');br.append(bi);mid.append(br);const rw=el('div','rw',SV.gem+'+'+m.g+' · '+SV.coin+'+'+fmt(50*G.best));mid.append(rw);
      const b=el('button','ubtn cl');b.dataset.claim=i;c.append(mi,mid,b);Bd.append(c);
      sheetUpd.push(()=>{bi.style.width=(m.p/m.n*100)+'%';b.textContent=m.c?'Hecho':m.p>=m.n?'Reclamar':fmt(m.p)+'/'+fmt(m.n);b.disabled=m.c||m.p<m.n;c.classList.toggle('done',m.c)})});
    const c=el('div','mc chest');c.append(el('div','mi',SV.chest));const mid=el('div','');mid.append(txt('div','n','Cofre diario'),el('div','rw','Completa las 5 misiones · '+SV.gem+'+100'));const b=el('button','ubtn evo cl');b.id='mBonus';c.append(mid,b);Bd.append(c);
    sheetUpd.push(()=>{const ok=G.ms.list.every(m=>m.c);b.textContent=G.ms.bonus?'Abierto':ok?'Abrir':G.ms.list.filter(m=>m.c).length+'/5';b.disabled=G.ms.bonus||!ok});
    F.hidden=false;const a=txt('button','ybtn','Reclamar todo');a.id='claimAll';F.append(a);
  }
  else if(tab==='eco'){
    H.append(txt('h2','','Reino'));const p=el('div','pills');[['train','Entrenamiento'],['eco','Economía']].forEach(([k,l])=>{const b=txt('button','pill'+(reinoSub===k?' on':''),l);b.dataset.rs=k;p.append(b)});H.append(p,multPills());
    if(reinoSub==='ren'){renderRebirth(Bd)}else{const g=el('div','grid2');Bd.append(g);
    const defs=reinoSub==='train'?[['atk','Ataque','sword',l=>'+'+(l*2)+'%','Ataque de todo el ejército (+2% por nivel)'],['hp','Vida','heart',l=>'+'+(l*2)+'%','Vida de todo el ejército (+2% por nivel)']]
      :[['tesoro','Tesorería','bag',()=>'+'+fmt(gps())+'/s','Oro por segundo, también sin conexión'],['botin','Saqueo','chest',l=>'+'+(l*25)+'%','Oro extra por enemigo derrotado'],['cuartel','Cuarteles','tent',()=>cap()+' tropas','+10 tropas máximas y recluta más rápido por nivel (hasta 150)']];
    defs.forEach(([k,n,ic,val,d])=>{const c=el('div','uc');const hx=el('div','hx',SV[ic]);const lv=txt('div','lv','');const nm=txt('div','n',n),v=txt('div','v',''),ds=txt('div','d',d);const b=el('button','ubtn');b.dataset.eco=k;c.append(hx,lv,nm,v,ds,b);g.append(c);
      sheetUpd.push(()=>{const L=G.up[k]-(ECO[k].off||0);lv.textContent='Nv: '+L;v.textContent=val(G.up[k]);const mx=G.up[k]>=ECO[k].max+(ECO[k].off||0)||(k==='cuartel'&&cap()>=CAPMAX);
        if(mx){b.textContent='MAX';b.disabled=true;return}const P=planEco(k,mult);b.innerHTML=(mult>1&&P.s>1?'Subir x'+P.s+' ':'Subir de nivel ');const cc=el('span','cost',SV.coin);cc.append(fmt(P.s?P.c:P.next));b.append(cc);b.disabled=P.s===0})});}
  }
  metaSheet(H,Bd);refreshUI();
}
/* ---------- menú ---------- */
let mtab='perfil';
function openMenu(t){mtab=t||mtab;$('menu').hidden=false;document.querySelectorAll('#mTabs .pill').forEach(b=>b.classList.toggle('on',b.dataset.mt===mtab));const B=$('mBody');B.textContent='';
  if(mtab==='perfil'){
    const top=el('div','');top.style.cssText='display:flex;gap:10px;align-items:center';const av=el('div','');av.style.cssText='width:76px;height:76px;border-radius:12px;border:2px solid #a07448;overflow:hidden;flex:none;background:#1d140d';const c=document.createElement('canvas');icon(c,G.team[0]&&G.heroes[G.team[0]]?'h_'+G.team[0]:ids()[0]+'_'+formOf(G.lvl[ids()[0]]),76);c.style.cssText='width:76px;height:76px;image-rendering:pixelated';av.append(c);
    const inp=document.createElement('input');inp.className='nmin';inp.id='nameIn';inp.maxLength=16;inp.value=G.name;inp.setAttribute('aria-label','Nombre del comandante');const w=el('div','');w.style.flex='1';w.append(txt('div','s','Nombre del comandante'),inp);w.firstChild.style.cssText='font-size:12px;color:var(--mute);margin-bottom:4px';top.append(av,w);B.append(top);
    const kv=el('div','kv');[['Bando',FAC[G.fac].name],['Oleada actual',G.wave],['Mejor oleada',G.best],['Poder de combate',fmt(power())],['Tropas',totalOwn()+'/'+cap()],['Héroes',Object.keys(G.heroes).length+'/'+HEROES[G.fac].length],['Invocaciones',(G.sl.h||0)+(G.sl.t||0)]].forEach(([a,b])=>kv.append(txt('div','',a),txt('div','',String(b))));B.append(kv);B.append(powBox());if(online()){const rb=txt('button','gbtn','🏆 Ranking del servidor');rb.id='rankBtn';rb.style.width='100%';B.append(rb)}
    B.append(txt('h3','fd','Bonificaciones activas'));B.lastChild.style.margin='10px 0 6px';
    const b=bonus(),L=[];if(G.up.atk)L.push(['(Entrenamiento) Ataque del ejército','+'+G.up.atk*2+'%']);if(G.up.hp)L.push(['(Entrenamiento) Vida del ejército','+'+G.up.hp*2+'%']);if(G.up.botin)L.push(['(Saqueo) Oro por enemigo','+'+G.up.botin*25+'%']);
    G.team.forEach(id=>{const h=heroOf(id),st=G.heroes[id];if(h&&st){const k=(1+.25*(st.stars-1))*(1+.02*(st.lvl||0));L.push(['('+h[1]+' '+st.stars+'★)',h[7].replace(/\d+%/g,m=>Math.round(parseInt(m)*k)+'%')])}});
    if(!L.length)L.push(['Sin bonificaciones aún','—']);L.forEach(([a,v])=>{const r=el('div','bl');r.append(txt('span','',a),txt('span','',v));B.append(r)});B.append(chaptersBox());
  }else if(mtab==='ajustes'){
    B.append(txt('h3','fd','Distancia de la cámara'));const z=el('div','zrow');['Muy lejos','Lejos','Media','Cerca'].forEach((l,i)=>{const b=txt('button','pill'+(zi===i?' on':''),l);b.dataset.zoom=i;b.style.background=zi===i?'':'#170f0a';z.append(b)});B.append(z);
    B.append(txt('h3','fd','Música'));const mz=el('div','zrow');[['1','Activada'],['0','Desactivada']].forEach(([v,l])=>{const b=txt('button','pill'+((musicOn?'1':'0')===v?' on':''),l);b.dataset.music=v;if((musicOn?'1':'0')!==v)b.style.background='#170f0a';mz.append(b)});B.append(mz);
    const vz=el('div','zrow');[[.2,'Bajo'],[.5,'Medio'],[.85,'Alto']].forEach(([v,l])=>{const b=txt('button','pill'+(Math.abs(musicVol-v)<.01?' on':''),'Volumen '+l);b.dataset.vol=v;if(Math.abs(musicVol-v)>=.01)b.style.background='#170f0a';vz.append(b)});B.append(vz);
    B.append(txt('h3','fd','Efectos de sonido'));const sz=el('div','zrow');[['1','Activados'],['0','Desactivados']].forEach(([v,l])=>{const b=txt('button','pill'+((sfxOn?'1':'0')===v?' on':''),l);b.dataset.sfx=v;if((sfxOn?'1':'0')!==v)b.style.background='#170f0a';sz.append(b)});B.append(sz);
    B.append(txt('h3','fd','Batería'));const bz=el('div','zrow');[['0','Normal (60 fps)'],['1','Ahorro (30 fps)']].forEach(([v,l])=>{const on=(SAVER?'1':'0')===v;const b=txt('button','pill'+(on?' on':''),l);b.dataset.saver=v;if(!on)b.style.background='#170f0a';bz.append(b)});B.append(bz);if(LOWBAT)B.append(txt('p','s','Ahorro activado automáticamente: batería baja.'));
    B.append(txt('h3','fd','Margen inferior (barra del teléfono)'));const sbz=el('div','zrow'),cur=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sb'))||0;[[0,'Ninguno'],[24,'Pequeño'],[48,'Grande']].forEach(([v,l])=>{const b=txt('button','pill'+(cur===v?' on':''),l);b.dataset.sbm=v;if(cur!==v)b.style.background='#170f0a';sbz.append(b)});B.append(sbz);
    if(ACC){B.append(txt('h3','fd','Cuenta'));B.append(el('div','accrow','<span>ID de jugador <b>#'+ACC.id+'</b></span><span>Servidor <b>'+srvName(ACC.srv)+'</b></span><span>Bando <b>'+FAC[G.fac].name+' (permanente)</b></span>'));B.lastChild.append(el('span','','Inicio de sesión <b>'+(ACC.google?'Google ✓':'invitado')+'</b>'));B.lastChild.append(el('span','',online()?'Nube <b>'+(NET.last?'guardado hace '+Math.max(0,Math.round((Date.now()-NET.last)/60000))+' min':'conectado')+'</b>':'Nube <b>sin conexión</b>'));if(online()&&!ACC.google){const gl=el('div','glink');gl.append(txt('p','s','Vincula tu cuenta con Google para no perder tu progreso si cambias o pierdes el teléfono.'));const gb=el('div','gsi');gl.append(gb);B.append(gl);setTimeout(()=>gButton(gb,'link').then(ok=>{if(!ok)gl.remove()}),0)}const cs=txt('button','gbtn','Cambiar de servidor');cs.id='chSrv';cs.style.width='100%';B.append(cs)}
    if(isDev()){B.append(txt('h3','fd devh','Modo desarrollador'));const dv=el('div','devbox');const a1=txt('button','gbtn','Cambiar de bando (borra este servidor)');a1.id='newGame';const a2=txt('button','gbtn','Borrar perfil completo');a2.id='devWipe';const a3=txt('button','gbtn','Salir del modo desarrollador');a3.id='devOff';dv.append(a1,a2,a3);B.append(dv)}
    {const ib=txt('button','gbtn instb','📲 Instalar como app');ib.id='instBtn2';ib.style.width='100%';ib.hidden=!instEvt||isApp();B.append(ib)}const vv=txt('p','s','Tu progreso se guarda en la nube y en este dispositivo. Versión 0.22');vv.id='verTap';vv.style.cssText='font-size:12px;color:var(--mute);margin-top:12px';B.append(vv);
  }else if(mtab==='coleccion'){renderCollection(B)}else{B.innerHTML=$('creditsTpl').innerHTML+$('credits').innerHTML}
}
/* ---------- clics ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.zoom!==undefined){zi=+b.dataset.zoom;try{localStorage.setItem('legZoom',zi)}catch(_){}resize();openMenu('ajustes');return}
  if(b.dataset.mt){openMenu(b.dataset.mt);return}
  if(b.id==='mClose'){$('menu').hidden=true;return}
  if(b.id==='chSrv'){$('menu').hidden=true;openTab(null);save();netPush();G=null;stopGame();showStart('servers');return}
  if(b.id==='devWipe'){if(!b.dataset.c){b.dataset.c='1';b.textContent='¿Seguro? Borra perfil y TODOS los servidores';return}try{Object.keys(localStorage).filter(k=>k.startsWith('legiones')||k==='legAcc').forEach(k=>localStorage.removeItem(k))}catch(_){}ACC=null;G=null;$('menu').hidden=true;openTab(null);stopGame();showStart();return}
  if(b.id==='devOff'){try{localStorage.removeItem('legDev')}catch(_){}openMenu('ajustes');return}
  if(b.id==='newGame'){if(!b.dataset.c){b.dataset.c='1';b.textContent='¿Seguro? Toca otra vez para borrar';return}if(online()){api('DELETE','/s/'+ACC.srv+'/character').then(r=>{if(r.s===403)toast('El servidor no te reconoce como desarrollador. Pásale tu ID #'+ACC.id+' a Claude para activarlo.',4200)});setVer(0)}try{localStorage.removeItem(SKEY())}catch(_){}G=null;$('menu').hidden=true;openTab(null);stopGame();showStart();return}
  if(!G)return;
  if(b.closest('#hub')&&b.classList.contains('hi'))$('hub').hidden=true;
  if(metaClick(b)){refreshUI();return}
  if(G&&G.unlHand){const u=UNL.find(x=>x[0]===G.unlHand);if(u&&b.matches(u[3]))G.unlHand=null}
  if(b.dataset.asub){armySub=b.dataset.asub;armySel=-1;renderSheet();return}
  if(b.dataset.asel!==undefined){armySel=+b.dataset.asel;renderSheet();$('sbody').scrollTop=0;return}
  if(b.dataset.nav){const n=b.dataset.nav;if(n==='center'){openTab(tab?null:'portal')}else if(n==='shop'){openShop('ofertas')}else if(n==='adv'&&['adv','dungeon','arena'].includes(tab)){openTab(null)}else openTab(tab===n?null:n)}
  else if(b.id==='profBtn')openMenu('perfil');
  else if(b.id==='menuBtn')openMenu('ajustes');
  else if(b.id==='offerBtn'||b.id==='curGems')openShop('ofertas');
  else if(b.id==='curGold')openShop('anuncios');
  else if(b.id==='hubBtn')$('hub').hidden=false;
  else if(b.id==='hubClose')$('hub').hidden=true;
  else if(b.id==='hbCol'||b.id==='hbProf'||b.id==='hbCfg'){$('hub').hidden=true;openMenu(b.id==='hbCol'?'coleccion':b.id==='hbProf'?'perfil':'ajustes')}
  else if(b.id==='guide'){const g=guidePick();if(!g)return;if(g.chest){if(G.ms.list.every(m=>m.c)){G.ms.bonus=true;gainGems(100);G.mfr=(G.mfr||0)+2;toast('¡Cofre diario! +100 gemas',2000);save()}else openTab('missions')}else if(g.m.p>=g.m.n){claim(g.i)}else openTab('missions')}
  else if(b.dataset.s!==undefined)skill(+b.dataset.s);
  else if(b.dataset.hcast){const u=units.find(x=>x.hid===b.dataset.hcast&&!x.dead);if(u&&u.en>=100&&phase==='battle')castHero(u);else if(!u||phase!=='battle'){openTab('heroes')}else toast(HSK[b.dataset.hcast][0]+': cargando '+Math.floor(u.en)+'%',1200)}
  else if(b.id==='autoBtn'){G.auto=!G.auto;b.setAttribute('aria-pressed',G.auto);save()}
  else if(b.id==='spdBtn'){G.spd=G.spd>=(al('x3')?3:2)?1:G.spd+1;b.textContent='x'+G.spd;b.setAttribute('aria-pressed',G.spd>1);toast(G.spd>1?'Velocidad x'+G.spd:'Velocidad normal',1200);save()}
  else if(b.dataset.mult){mult=+b.dataset.mult;renderSheet()}
  else if(b.dataset.up!==undefined){const P=planUp(+b.dataset.up,mult);for(let k=0;k<Math.max(1,P.s);k++)if(!upgradeTroop(+b.dataset.up))break;save();renderSheet()}
  else if(b.id==='upAll'){upAll();renderSheet()}
  else if(b.dataset.goportal){pk=b.dataset.goportal;openTab('portal')}
  else if(b.dataset.selh){selH=b.dataset.selh;renderSheet()}
  else if(b.dataset.eq){const id=b.dataset.eq,k=G.team.indexOf(id);if(k>=0)G.team.splice(k,1);else if(G.team.length<3)G.team.push(id);else{toast('Tu equipo ya tiene 3 héroes. Quita uno primero.',2500)}buildHUD();renderSheet();save()}
  else if(b.id==='autoEq'){G.team=HEROES[G.fac].filter(h=>G.heroes[h[0]]).sort((a,c)=>(c[3]*10+G.heroes[c[0]].stars)-(a[3]*10+G.heroes[a[0]].stars)).slice(0,3).map(h=>h[0]);buildHUD();renderSheet();save()}
  else if(b.dataset.tr){const st=G.heroes[b.dataset.tr],c=heroTrainCost(st);if(G.gold<c||(st.lvl||0)>=heroLvlCap(heroOf(b.dataset.tr)[3]))return;G.gold-=c;st.lvl=(st.lvl||0)+1;renderSheet();save()}
  else if(b.dataset.pk){pk=b.dataset.pk;renderSheet()}
  else if(b.id==='probBtn'){showOdds=!showOdds;renderSheet()}
  else if(b.dataset.pull){pull(b.dataset.pull,+b.dataset.n);buildHUD()}
  else if(b.id==='gClose'){$('gacha').hidden=true;cancelAnimationFrame(GX.raf);buildHUD()}
  else if(b.id==='gSkip'){skipSummon()}
  else if(b.dataset.claim!==undefined){claim(+b.dataset.claim)}
  else if(b.id==='claimAll'){let n=0;G.ms.list.forEach((m,i)=>{if(!m.c&&m.p>=m.n){claim(i,true);n++}});if(!G.ms.bonus&&G.ms.list.every(m=>m.c)){G.ms.bonus=true;gainGems(100);G.mfr=(G.mfr||0)+2;n++}toast(n?'Recompensas reclamadas':'Aún no hay recompensas',1800);renderSheet();save()}
  else if(b.id==='mBonus'){if(G.ms.bonus||!G.ms.list.every(m=>m.c))return;G.ms.bonus=true;gainGems(100);G.mfr=(G.mfr||0)+2;toast('¡Cofre diario! +100 gemas',2200);renderSheet();save()}
  else if(b.dataset.rs){reinoSub=b.dataset.rs;renderSheet()}
  else if(b.dataset.eco){const k=b.dataset.eco,P=planEco(k,mult);if(!P.s)return;G.gold-=P.c;G.up[k]+=P.s;save();renderSheet()}
  refreshUI();
});
document.addEventListener('change',e=>{if(e.target.id==='nameIn'&&G){G.name=(e.target.value||'').trim().slice(0,16)||'Comandante';if(ACC){ACC.name=G.name;saveAcc();if(online())api('PATCH','/me',{name:G.name})}$('pName').textContent=G.name;save()}});
function claim(i,quiet){const m=G.ms.list[i];if(!m||m.c||m.p<m.n)return;m.c=true;gainGems(m.g);const gg=50*G.best;G.gold+=gg;if(!quiet)toast('Misión cumplida: +'+m.g+' gemas y +'+fmt(gg)+' de oro',2200);save()}
/* ---------- arte del portal ---------- */
function drawPortal(t){const c=$('portalCv');if(!c)return;const r=c.getBoundingClientRect();if(!r.width)return;const d=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(r.width*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}
  const x=c.getContext('2d'),W=c.width,H=c.height,cx=W/2,cy=H*.62,col=pk==='f'?'#ff7ad8':pk==='h'?'#ffcf4a':'#7ad8ff';x.setTransform(1,0,0,1,0,0);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1a24');g.addColorStop(1,'#120a10');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#3a2630';for(let i=0;i<6;i++){x.fillRect(W*(.05+i*.18),0,W*.05,H*.7)}
  x.save();x.translate(cx,cy);x.scale(1,.38);x.strokeStyle=col;x.lineWidth=2*d;x.globalAlpha=.9;
  for(let k=0;k<3;k++){const R=H*(.55+k*.18);x.save();x.rotate(t*(k%2?-.4:.3));x.beginPath();x.arc(0,0,R,0,7);x.stroke();for(let q=0;q<16;q++){x.rotate(Math.PI/8);x.fillStyle=col;x.fillRect(R-3*d,-2*d,6*d,4*d)}x.restore()}
  x.globalCompositeOperation='lighter';const rg=x.createRadialGradient(0,0,0,0,0,H*.9);rg.addColorStop(0,col);rg.addColorStop(1,'transparent');x.globalAlpha=.35+.1*Math.sin(t*3);x.fillStyle=rg;x.beginPath();x.arc(0,0,H*.9,0,7);x.fill();x.restore();
  const fh=featHero(),keys=pk==='f'?[HEROES[G.fac].find(h=>h[3]===3)[0],fh[0],HEROES[G.fac].filter(h=>h[3]===2&&h[0]!==fh[0])[0][0]].map(k=>'h_'+k):pk==='h'?HEROES[G.fac].filter(h=>h[3]>=2&&h[3]<4).map(h=>'h_'+h[0]).slice(-3):[ids()[8]+'_3',ids()[6]+'_3',ids()[7]+'_3'];
  x.imageSmoothingEnabled=false;keys.forEach((k,i)=>{const s=H/150,bx=cx+(i-1)*Math.min(W*.26,H*.55),by=cy+18*d-Math.sin(t*2+i)*4*d-(i===1?10*d:0);x.globalAlpha=1;x.drawImage(imgs[k],0,2*FH,FW,FH,bx-AX*s*(i===1?1.25:1),by-AY*s*(i===1?1.25:1),FW*s*(i===1?1.25:1),FH*s*(i===1?1.25:1))});
  x.fillStyle=col;for(let i=0;i<14;i++){const a=(t*.6+i*.7)%1;x.globalAlpha=1-a;x.fillRect((i*97%W),H-a*H*.9,2*d,2*d)}x.globalAlpha=1}
/* ---------- pantalla de título ---------- */
let titleOn=false,tScroll=0,tUnits=[];
const SERVERS=[['s1','Albor','Fluido'],['s2','Brasa','Nuevo']];
const srvName=id=>{const r=NET.srvs&&NET.srvs.find(x=>x.id===id);if(r)return 'S'+id.slice(1)+' · '+r.name;const s=SERVERS.find(x=>x[0]===id);return s?'S'+id.slice(1)+' · '+s[1]:id};
const isDev=()=>{try{return localStorage.getItem('legDev')==='1'}catch(e){return false}};
let tStep=null;
function stopGame(){try{phase='pause';units=[];stopMusic&&stopMusic()}catch(e){}}
function srvMine(id){const r=NET.srvs&&NET.srvs.find(x=>x.id===id);return r&&r.me}
function showStart(step){
  $('start').hidden=false;titleOn=true;
  document.querySelectorAll('.lineup').forEach(l=>{if(l.childElementCount)return;FAC[l.dataset.l].ids.forEach(id=>l.append(cvIcon(id+'_3',34)))});
  if(!tUnits.length){const pool=['caballero_3','paladin_3','h_aldric','h_aria','barbaro_3','minotauro_3','orco_3','lobo_3','h_asterion','h_gorrak','troll_3','arquera_3'];
  for(let i=0;i<12;i++)tUnits.push({k:pool[i],x:.08+((i*37)%84)/100,y:.6+((i*53)%10)/100,f:i,sp:.9+(i%4)*.1})}
  tStep=step||(!ACC?'profile':!ACC.srv?'servers':(loadSave()||srvMine(ACC.srv))?'enter':'faction');renderFlow();
  if(ACC)netBoot().then(()=>{if(titleOn&&tStep!=='profile'){if(tStep==='faction'&&srvMine(ACC.srv))tStep='enter';renderFlow()}});
}
function renderFlow(){
  const P=$('tflow');P.textContent='';const facs=document.querySelector('.facs');facs.hidden=tStep!=='faction';$('contBtn').hidden=true;$('newWarn').hidden=true;$('tflow2').textContent='';{const ib=txt('button','ghost instb','📲 Instalar app');ib.id='instBtn';ib.hidden=!instEvt||isApp();$('tflow2').append(ib)}
  if(tStep==='profile'){
    P.append(txt('div','tft','Crea tu perfil de comandante'));
    const inp=document.createElement('input');inp.className='nmin tinp';inp.id='accName';inp.maxLength=16;inp.placeholder='Nombre del comandante';inp.setAttribute('aria-label','Nombre del comandante');P.append(inp);
    const b=txt('button','big','Crear perfil');b.id='accCreate';P.append(b);
    P.append(txt('div','tor','o'));const gb=el('div','gsi');gb.id='gsiLogin';gb.append(txt('button','gbtn gplay','Iniciar con Google · próximamente'));gb.firstChild.disabled=true;P.append(gb);gButton(gb,'login');
  }else if(tStep==='servers'){
    P.append(txt('div','tft','Elige tu servidor'));
    const L=el('div','srvl');
    const list=NET.srvs?NET.srvs.map(s=>[s.id,s.name,s.status,s.recommended,s.me,s.full]):SERVERS.slice().reverse().map(([id,n,st],i)=>[id,n,st,i===0,null,false]);
    list.forEach(([id,n,st,rec,me,full])=>{const ls=loadSave(id);const info=me?FAC[me.fac].name+' · oleada '+Math.max(me.best,ls?ls.best:0):ls?FAC[ls.fac].name+' · oleada '+ls.best:'Sin personaje';
      const b=el('button','srv'+(ACC.srv===id?' on':''),'<b>S'+id.slice(1)+' · '+n+'</b><span class="st st'+st[0]+'">'+st+'</span>'+(rec?'<i class="rec">Recomendado</i>':'')+'<small>'+info+'</small>');b.dataset.srv=id;if(full&&!me&&!ls)b.disabled=true;L.append(b)});P.append(L);
    P.append(txt('div','twarn',online()?'Cada servidor tiene su propio progreso.':'Sin conexión: verás los servidores al conectarte.'));
  }else if(tStep==='faction'){
    P.append(txt('div','tft','Elige tu bando · '+srvName(ACC.srv)));
    const w=$('newWarn');w.hidden=false;w.textContent='⚠ Elección permanente: no podrás cambiar de bando en este servidor.';
    const bk=txt('button','ghost tback','◂ Cambiar servidor');bk.id='toSrv';$('tflow2').prepend(bk);
  }else{
    const s=loadSave(),me=srvMine(ACC.srv);
    const card=el('div','acccard','<div><b>'+ACC.name+'</b><small>ID #'+ACC.id+(online()?' · ☁ conectado':' · sin conexión')+'</small></div><button class="ghost" id="toSrv2">'+srvName(ACC.srv)+' ▸</button>');P.append(card);
    const fac=s?s.fac:me?me.fac:null,wv=Math.max(s?s.wave:0,me?me.best:0)||1;
    const b=txt('button','big','Entrar · '+(fac?FAC[fac].name:'')+' · oleada '+wv);b.id='enterBtn';P.append(b);
  }
}
let TART=0;{const ti=new Image();ti.onload=()=>{TART=1;document.documentElement.classList.add('tart')};ti.src='bg/title.webp'}
function drawTitle(t,dt){const c=$('scv'),r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;if(TART){if(c.width){c.width=0;c.height=0}return}if(c.width!==Math.round(r.width*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}
  const x=c.getContext('2d'),W=c.width,H=c.height;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.imageSmoothingEnabled=false;
  // montañas
  x.fillStyle='#6f8fb0';x.beginPath();x.moveTo(0,H*.5);for(let i=0;i<=8;i++)x.lineTo(W*i/8,H*(i%2?.4:.5));x.lineTo(W,H*.62);x.lineTo(0,H*.62);x.fill();
  x.fillStyle='#4f7a50';x.beginPath();x.moveTo(0,H*.56);for(let i=0;i<=10;i++)x.lineTo(W*i/10,H*(.53+(i%3)*.02));x.lineTo(W,H);x.lineTo(0,H);x.fill();
  // suelo con el fondo del juego
  const s=H/700;tScroll+=dt*40;const oy=H*.58;x.save();x.beginPath();x.rect(0,oy,W,H-oy);x.clip();
  const tb=getBg(0);for(let px=-((tScroll*s)%(TW*s));px<W;px+=TW*s)x.drawImage(tb,0,BH/2-260,TW,700,px,oy-40*s,TW*s,700*s);x.restore();
  const us=tUnits.slice().sort((a,b)=>a.y-b.y);const sc=Math.max(1.3,H/460);
  for(const u of us){u.f=(u.f+dt*10)%8;const im=imgs[u.k];const fr=1+Math.floor(u.f);const px=W*u.x+Math.sin(t*u.sp+u.y*9)*6*d,py=H*u.y;
    x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(px,py,9*sc,3.5*sc,0,0,7);x.fill();x.drawImage(im,fr*FW,3*FH,FW,FH,px-AX*sc,py-AY*sc,FW*sc,FH*sc)}}
function begin(state){
  if(ACC&&!state.pro)state.name=ACC.name;G=state;fxs=[];units=[];projs=[];parts=[];texts=[];bubbles=[];cds=[0,0,0];buffT=0;pendingBoss=null;bossOn=false;curZone=-1;cineBusy=false;
  $('start').hidden=true;titleOn=false;openTab(null);resize();buildHUD();startMarch();startMusic();
  ensureMissions();metaBegin();
  refreshUI();save();
}
function initUI(){
  document.querySelectorAll('.fac').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.f;
    popOpen('¿Unirte a los '+FAC[f].name+'?',el('div','fconf','<p>Esta decisión es <b>permanente</b> en '+srvName(ACC.srv)+'. No podrás cambiar de bando después.</p>'),[['Volver','ghost',null],['Confirmar','big',async()=>{
      if(online()){const r=await api('POST','/s/'+ACC.srv+'/character',{fac:f});
        if(r.s===0){toast('Sin conexión. Necesitas internet para elegir bando.',2600);return}
        if(r.s===409&&r.j.error==='fac_locked'){toast(r.j.message||'Ya tienes bando en este servidor',2600);await netServers();tStep='enter';renderFlow();return}
        if(r.s!==201){toast(r.j.message||'No se pudo crear el personaje',2600);return}
        await netServers();setVer(0)}
      $('start').hidden=true;startPrologue(f)}]],'force')}));
  document.addEventListener('click',async e=>{const b=e.target.closest('button,#verTap');if(!b)return;
    if(!G&&b.dataset&&b.dataset.pop!==undefined){const fn=popCb[b.dataset.pop];popClose();if(fn)fn();return}
    if(b.id==='accCreate'){const n=($('accName').value||'').trim().slice(0,16);if(n.length<2){toast('Escribe un nombre de al menos 2 letras',1800);return}
      b.disabled=true;b.textContent='Creando…';ACC={name:n,id:String(100000+Math.floor(Math.random()*899999)),srv:null,t:Date.now()};
      const ok=await netRegister(n);if(!ok){ACC.local=1;toast('Sin conexión: tu cuenta se creará en el servidor al conectarte',2800)}saveAcc();
      await netServers();tStep='servers';renderFlow();return}
    if(b.dataset&&b.dataset.srv){ACC.srv=b.dataset.srv;saveAcc();tStep=(loadSave()||srvMine(ACC.srv))?'enter':'faction';renderFlow();return}
    if(b.id==='toSrv'||b.id==='toSrv2'){tStep='servers';renderFlow();netServers().then(()=>{if(tStep==='servers')renderFlow()});return}
    if(b.id==='enterBtn'){b.disabled=true;b.textContent='Conectando…';const st=await netEnter();if(!st){b.disabled=false;renderFlow();return}
      const away=(Date.now()-(st.t||Date.now()))/1000;begin(st);if(away>30){offlinePop(Math.min(away,offCap()),offGold(away));refreshUI()}netGrants();return}
    if(b.id==='instBtn'||b.id==='instBtn2'){instGo();return}
    if(b.id==='rankBtn'&&G){rankPop('power');return}
    if(b.id==='recP'&&G){openTab('army');return}
    if(b.id==='chalB'&&G){challenge();return}
    if(b.dataset&&b.dataset.combo&&G){comboCard(b.dataset.combo);return}
    if(b.id==='bossI'&&G){if(G.farm&&!G.mode&&!G.pro)challenge();else if(!G.mode&&!G.pro){const nx=Math.ceil(G.wave/5)*5,bi=bossInfo(nx),l=nx-G.wave;toast(l?'Jefe en '+l+' oleada'+(l>1?'s':'')+': '+bi.name:'¡Este es el jefe: '+bi.name+'!',2200)}return}
    if(b.dataset&&b.dataset.go&&G){$('menu').hidden=true;openTab(b.dataset.go);return}
    if(b.id==='verTap'){b._n=(b._n||0)+1;if(b._n>=7){try{localStorage.setItem('legDev','1')}catch(_){}toast('Modo desarrollador activado',1600);openMenu('ajustes')}return}
  });
}

/* ---------- música ---------- */
const MV='?v=2',TRK={titulo:{f:'m_titulo.mp3'+MV},batalla:{f:'m_batalla.mp3'+MV},marcha:{f:'m_marcha.mp3'+MV},jefe:{f:'m_jefe.mp3'+MV},victoria:{f:'j_victoria.mp3'+MV,jingle:1},legend:{f:'j_legend.mp3'+MV,jingle:1}};/* música propia (tools/make_music.py): temas largos, se libera de memoria el que deja de sonar */
let AC=null,master=null,musicOn=true,musicVol=.5,cur=null,bufs={},loading={},lastPhase=null,duckT=0;
try{musicOn=localStorage.getItem('legMusic')!=='0';const v=localStorage.getItem('legVol');if(v!==null)musicVol=+v}catch(_){}
function musicIcon(){const w=document.getElementById('mWaves'),x=document.getElementById('mX');if(w){w.style.display=musicOn?'':'none';x.style.display=musicOn?'none':''}}
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=musicVol;master.connect(AC.destination);setTimeout(preloadMusic,0)}catch(_){return null}}if(AC.state==='suspended')AC.resume();return AC}
const PREF={},MUSB={};const preAB=u=>PREF[u]||(PREF[u]=fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}));
const preMus=k=>fetch(TRK[k].f).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{MUSB[k]=URL.createObjectURL(b)}).catch(()=>{});
function getBuf(k){if(bufs[k])return Promise.resolve(bufs[k]);if(!loading[k])loading[k]=preAB(TRK[k].f).then(b=>AC.decodeAudioData(b.slice(0))).then(b=>bufs[k]=b);return loading[k]}
/* bucles largos: se transmiten con <audio> (empiezan al instante y no ocupan memoria decodificada); se precargan al crear el audio */
const EL={};function elOf(k){if(!EL[k]){const a=new Audio(MUSB[k]||TRK[k].f);a.loop=true;a.preload='auto';const g=AC.createGain();g.gain.value=0;AC.createMediaElementSource(a).connect(g);g.connect(master);EL[k]={a,g}}return EL[k]}
function preloadMusic(){['titulo','marcha','batalla','jefe'].forEach(k=>{try{elOf(k).a.load()}catch(_){}});getBuf('victoria').catch(()=>{});getBuf('legend').catch(()=>{})}
function playTrack(k){if(!musicOn||!ac())return;if(cur&&cur.k===k)return;const old=cur,e=elOf(k),t=AC.currentTime;cur={k,g:e.g,a:e.a};
  if(old){old.g.gain.cancelScheduledValues(t);old.g.gain.setValueAtTime(old.g.gain.value,t);old.g.gain.linearRampToValueAtTime(0,t+.8);const oa=old.a;setTimeout(()=>{if(!cur||cur.a!==oa)oa.pause()},900)}
  if(k==='jefe'||k==='titulo')try{e.a.currentTime=0}catch(_){}
  e.g.gain.cancelScheduledValues(t);e.g.gain.setValueAtTime(0,t);e.g.gain.linearRampToValueAtTime(1,t+.5);e.a.play().catch(()=>{})}
function stopAll(){if(cur){try{cur.a.pause()}catch(_){}cur=null}}
function jingle(k){if(!musicOn||!ac())return;getBuf(k).then(buf=>{const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=1.1;s.buffer=buf;s.connect(g);g.connect(master);s.start();
  if(cur){const t=AC.currentTime;cur.g.gain.cancelScheduledValues(t);cur.g.gain.setValueAtTime(cur.g.gain.value,t);cur.g.gain.linearRampToValueAtTime(.2,t+.3);cur.g.gain.setValueAtTime(.2,t+buf.duration-1.2);cur.g.gain.linearRampToValueAtTime(1,t+buf.duration+.6)}}).catch(()=>{})}
function wantedTrack(){if(titleOn||!G)return'titulo';if(units.some(u=>u.boss&&!u.dead))return'jefe';return Math.floor((G.wave-1)/5)%2?'batalla':'marcha'}
function musicTick(){if(!musicOn||!AC)return;playTrack(wantedTrack());if(G&&phase!==lastPhase){if(phase==='won')jingle('victoria');lastPhase=phase}}
function startMusic(){musicIcon();if(!musicOn)return;if(ac())musicTick()}
function setMusic(on){musicOn=on;try{localStorage.setItem('legMusic',on?'1':'0')}catch(_){}if(on)startMusic();else{stopAll();musicIcon()}}
setInterval(musicTick,300);
document.addEventListener('pointerdown',()=>{if(musicOn&&!AC)startMusic()},{once:false,passive:true});
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC.suspend();if(cur)cur.a.pause()}else if(musicOn){AC.resume();if(cur)cur.a.play().catch(()=>{})}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='musicBtn')setMusic(!musicOn);
  else if(b.dataset.music!==undefined){setMusic(b.dataset.music==='1');openMenu('ajustes')}
  else if(b.dataset.vol!==undefined){musicVol=+b.dataset.vol;try{localStorage.setItem('legVol',musicVol)}catch(_){}if(master)master.gain.value=musicVol;openMenu('ajustes')}});

/* ---------- efectos de sonido ---------- */
const SFXN=['hit1','hit2','hit3','swing','arrow','metal','cast','cast2','magic','holy','heal','fire','fire2','die','slime','roar','roar2','coin','coins','gem','reveal','click','tab','up','rise','evo','legend','spikes','buff'];
let sfxOn=true,sfxGain=null,sfxBufs={},sfxLast={},voices=0;
try{sfxOn=localStorage.getItem('legSfx')!=='0'}catch(_){}
function sfxInit(){if(!ac())return false;if(!sfxGain){sfxGain=AC.createGain();sfxGain.gain.value=.7;sfxGain.connect(AC.destination);SFXN.forEach(n=>preAB('sfx/'+n+'.mp3').then(b=>AC.decodeAudioData(b.slice(0))).then(b=>sfxBufs[n]=b).catch(()=>{}))}return true}
const UISFX=new Set(['magic','cast','reveal','gem','legend','click','tab','up','evo','rise']);
function sfx(n,o={}){if(!sfxOn||!AC||!sfxGain||document.hidden)return;if(!$('gacha').hidden&&(!UISFX.has(n)||o.x!=null))return;if(o.chance!=null&&Math.random()>o.chance)return;if(o.x!=null&&(o.x<-20||o.x>WW+20))return;
  const b=sfxBufs[n];if(!b)return;const now=AC.currentTime;if(sfxLast[n]&&now-sfxLast[n]<.06)return;if(voices>=10)return;sfxLast[n]=now;
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=(o.rate||1)*(.92+Math.random()*.16);g.gain.value=o.vol==null?.8:o.vol;s.connect(g);g.connect(sfxGain);voices++;s.onended=()=>voices--;s.start()}
function setSfx(on){sfxOn=on;try{localStorage.setItem('legSfx',on?'1':'0')}catch(_){}if(on)sfxInit()}
document.addEventListener('pointerdown',()=>{if(sfxOn&&!sfxGain)sfxInit()},{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.saver!==undefined){SAVER=b.dataset.saver==='1';try{localStorage.setItem('legSaver',SAVER?'1':'0')}catch(e){}try{resize()}catch(e){}openMenu('ajustes');return}
  if(b.dataset.sbm!==undefined){document.documentElement.style.setProperty('--sb',b.dataset.sbm+'px');try{localStorage.setItem('mdl_sb',b.dataset.sbm)}catch(e){}setTimeout(()=>{try{resize()}catch(e){}},50);openMenu('ajustes');return}
  if(b.dataset.sfx!==undefined){setSfx(b.dataset.sfx==='1');openMenu('ajustes');return}
  if(b.dataset.up!==undefined||b.dataset.eco||b.id==='upAll'||b.dataset.tr)sfx('up',{vol:.7});
  else if(b.dataset.claim!==undefined||b.id==='claimAll'||b.id==='mBonus'||b.id==='guide')sfx('gem',{vol:.8});
  else if(b.dataset.nav||b.dataset.mt||b.dataset.pk||b.dataset.rs||b.dataset.mult)sfx('tab',{vol:.6});
  else if(!b.dataset.s&&!b.dataset.pull)sfx('click',{vol:.5})},true);

/* ---------- cine ---------- */
function cine(sec){const a=$('app');a.classList.add('cine');clearTimeout(a._cine);a._cine=setTimeout(()=>a.classList.remove('cine'),sec*1000)}
function flash(){const f=$('flash');f.getAnimations().forEach(x=>x.cancel());f.animate([{opacity:.95},{opacity:0}],{duration:600,easing:'ease-out'})}
// Jefe derrotado (rediseño v3): el combate se oscurece y aparece UNA tarjeta de recompensa con "Continuar".
function koBanner(t){const g=Math.round((2+G.wave)*botin()*25),gm=(t.s>3||t.id==='dragon')?20:t.id==='pumpking'?10:2,nm=t.bossName||(t.wild?WILD[t.id].name:'El jefe');
  setTimeout(()=>{const b=el('div','bossrw');const c=document.createElement('canvas');try{icon(c,t.key,96)}catch(e){}b.append(c,txt('div','bn',nm.charAt(0).toUpperCase()+nm.slice(1)));const r=el('div','ritems');r.append(el('div','ri',SV.coin+'<span>+'+fmt(g)+' de oro</span>'),el('div','ri',SV.gem+'<span>+'+gm+' gemas</span>'));b.append(r);
    popOpen('¡Jefe derrotado!',b,[['Continuar','big',null]],'bosscard');const o=$('pop');clearTimeout(o._auto);o._auto=setTimeout(()=>{if(!o.hidden&&o.classList.contains('bosscard'))popClose()},6000)},1300)}
function koBannerOld(t){const k=$('ko'),g=Math.round((2+G.wave)*botin()*25),gm=(t.s>3||t.id==='dragon')?20:t.id==='pumpking'?10:2;
  const nm=t.wild?WILD[t.id].name:'el jefe';k.querySelector('b').textContent='¡JEFE DERROTADO!';k.querySelector('span').textContent=nm.charAt(0).toUpperCase()+nm.slice(1);k.querySelector('small').innerHTML=SV.coin+'+'+fmt(g)+' &nbsp; '+SV.gem+'+'+gm;
  k.hidden=false;k.getAnimations().forEach(x=>x.cancel());k.animate([{transform:'translate(-50%,-50%) scale(2.4)',opacity:0},{transform:'translate(-50%,-50%) scale(.92)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.35},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.85},{transform:'translate(-50%,-60%) scale(.9)',opacity:0}],{duration:2800,easing:'ease-out'}).onfinish=()=>{k.hidden=true}}

/* ---------- cut-in de héroe ---------- */
function cutIn(id){const h=heroOf(id),c=$('cutin');if(!h)return;const cv=c.querySelector('canvas');icon(cv,'h_'+id,120);c.querySelector('b').textContent=HSK[id][0];c.querySelector('span').textContent=h[1]+' · '+h[2];
  c.className='cutin r'+h[3];c.hidden=false;c.getAnimations().forEach(a=>a.cancel());
  c.animate([{transform:'translate(-110%,-50%)'},{transform:'translate(0,-50%)',offset:.2},{transform:'translate(4%,-50%)',offset:.8},{transform:'translate(110%,-50%)'}],{duration:1100,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>{c.hidden=true}}
