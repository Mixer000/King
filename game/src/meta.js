/* ================= META: enganche, progreso y tienda ================= */
SV.cal='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" fill="#f3e3c3" stroke="#3a2410" stroke-width="2"/><rect x="3" y="5" width="18" height="5" fill="#d8423a" stroke="#3a2410" stroke-width="2"/><rect x="7" y="2" width="2" height="5" fill="#3a2410"/><rect x="15" y="2" width="2" height="5" fill="#3a2410"/><rect x="7" y="13" width="3" height="3" fill="#3a2410"/><rect x="14" y="13" width="3" height="3" fill="#d8423a"/></svg>';
SV.tower='<svg viewBox="0 0 24 24"><path d="M6 22V8H4V3h3v2h2V3h2v2h2V3h2v2h2V3h3v5h-2v14z" fill="#9aa4b0" stroke="#2a2a33" stroke-width="1.5"/><rect x="10" y="15" width="4" height="7" fill="#3a2410"/><rect x="9" y="9" width="2" height="3" fill="#ffd24a"/><rect x="13" y="9" width="2" height="3" fill="#ffd24a"/></svg>';
SV.shop='<svg viewBox="0 0 24 24"><path d="M3 9h18l-2 12H5z" fill="#ff9ac0" stroke="#5a0a1a" stroke-width="1.5"/><path d="M8 9V6a4 4 0 0 1 8 0v3" fill="none" stroke="#5a0a1a" stroke-width="2"/><path d="M12 12l1.5 3h3l-2.5 2 1 3-3-2-3 2 1-3-2.5-2h3z" fill="#ffd24a"/></svg>';
SV.pass='<svg viewBox="0 0 24 24"><path d="M5 3h14v18l-7-4-7 4z" fill="#7a3fb8" stroke="#1a0a2a" stroke-width="1.5"/><path d="M12 6l1.6 3.3 3.4.4-2.5 2.4.6 3.4-3.1-1.7-3.1 1.7.6-3.4L7 9.7l3.4-.4z" fill="#ffd24a"/></svg>';
/* ---------- arte propio de la interfaz (tools/make_ui.py -> ui.webp) ---------- */
const UI=(n,c)=>{const p=UIAT.p[n];return p?'<svg'+(c?' class="'+c+'"':'')+' viewBox="'+p[0]+' '+p[1]+' '+UIAT.c+' '+UIAT.c+'"><image href="ui.webp" width="'+UIAT.w+'" height="'+UIAT.h+'"/></svg>':''};
Object.entries({coin:['coin','ico'],gem:['gem','ico'],cgem:['gem'],chest:['chest'],castle:['crown'],scroll:['pass'],pass:['chestroyal'],cal:['cal'],flag:['a_marcha'],helm:['helm'],gear:['gear'],bag:['a_botin'],sword:['army'],tower:['tower'],shop:['shop'],crown:['crown'],trophy:['trophy'],medal:['medal'],ess:['ess','ico'],boss:['boss'],map:['map'],portal:['portal'],offer:['offer'],menu:['menu'],bell:['bell']}).forEach(([k,[n,c]])=>SV[k]=UI(n,c));
SV.ad='<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" fill="#2a1d14" stroke="#ffd24a" stroke-width="2"/><path d="M10 9v6l5-3z" fill="#ffd24a"/></svg>';
SV.hand='<svg viewBox="0 0 16 18" shape-rendering="crispEdges"><path d="M6 0h2v1h1v5h2v1h2v1h1v1h1v6h-1v2h-1v1H5v-1H4v-1H3v-1H2v-1H1v-2H0v-2h1V9h2v1h1V1h1V0z" fill="#1a0f08"/><path d="M6 1h2v7h1V7h2v1h1V8h1v1h1v5h-1v2h-1v1H5v-1H4v-1H3v-1H2v-2H1v-1h2v1h1v1h1V1h1z" fill="#fff3d6"/><path d="M6 1h1v7H6zM4 12h1v1H4zM13 9h1v5h-1zM5 16h7v1H5z" fill="#e8c08a"/></svg>';

const R7=[[ 'Alcanza la oleada 5',()=>G.best>=5,[{t:'gems',v:100}]],
 ['Invoca 20 veces',()=>(G.st.pulls||0)>=20,[{t:'gems',v:150},{t:'gold',v:3000}]],
 ['Alcanza la oleada 12',()=>G.best>=12,[{t:'gems',v:200}]],
 ['Fusiona tropas 3 veces',()=>(G.st.fuse||0)>=3,[{t:'gems',v:250},{t:'fichas',v:3}]],
 ['Alcanza la oleada 20',()=>G.best>=20,[{t:'ten',v:1}]],
 ['Derrota 15 jefes',()=>(G.st.bosses||0)>=15,[{t:'gems',v:300},{t:'gold',v:20000}]],
 ['Alcanza la oleada 30',()=>G.best>=30,[{t:'hero',v:3},{t:'mfr',v:10}]]];
const CAL=[[{t:'gems',v:100}],[{t:'goldx',v:300}],[{t:'gems',v:150}],[{t:'fichas',v:3}],[{t:'gems',v:200}],[{t:'ten',v:1}],[{t:'gems',v:300},{t:'goldx',v:1000}]];
const FORMS={eq:['Equilibrada','Orden clásico · +5% ataque y vida',[8,7,0,1,3,2,5,4,6],b=>{b.atk+=.05;b.hp+=.05}],
 mur:['Muralla','Tanques y espadas al frente · +12% vida',[8,7,1,0,3,4,2,5,6],b=>{b.hp+=.12}],
 asa:['Asalto','Los rápidos atacan primero · +12% ataque',[3,0,1,8,7,4,2,5,6],b=>{b.atk+=.12}],
 art:['Artillería','Arqueros y magos protegidos · +18% daño a distancia y magia',[8,7,1,0,3,6,2,5,4],b=>{['ranged','magic'].forEach(r=>{b.r[r]=b.r[r]||{atk:0,hp:0};b.r[r].atk+=.18})}]};
const SYN={humanos:[['tobias','nell','Guardia del bosque','+10% vida',b=>b.hp+=.1],['kiri','nell','Hermandad de arqueras','+15% daño a distancia',b=>{b.r.ranged=b.r.ranged||{atk:0,hp:0};b.r.ranged.atk+=.15}],['bram','lumi','Círculo arcano','+12% ataque y +20% curación',b=>{b.atk+=.12;b.heal+=.2}],['aria','aldric','Corona y espada','+15% ataque',b=>b.atk+=.15],['mara','kiri','Botín pirata','+20% oro por enemigo',b=>b.gold+=.2]],
 monstruos:[['grub','chillido','Banda de ladrones','+20% oro por enemigo',b=>b.gold+=.2],['lupa','sssira','Cazadoras salvajes','+12% ataque',b=>b.atk+=.12],['gorrak','asterion','Furia bestial','+15% ataque',b=>b.atk+=.15],['morgana','huesos','Pacto de la noche','+12% vida y +20% curación',b=>{b.hp+=.12;b.heal+=.2}],['grub','gorrak','Panzas de hierro','+10% vida',b=>b.hp+=.1]]};
const SKINS={fuego:['Fuego','#ff6a2a','300 gemas'],hielo:['Hielo','#7ad8ff','300 gemas'],esmeralda:['Esmeralda','#5aff8a','500 gemas'],oro:['Oro real','#ffd24a','Oferta de bienvenida'],sombra:['Sombra','#b06cff','Pase de batalla, nivel 30']};
const SKP={fuego:300,hielo:300,esmeralda:500};
const BPXP={kills:.3,wins:10,bosses:15,pulls:2,skills:1,ups:.5,fuse:3},BPL=30;
const ADS=[['gold2','Oro x2 durante 30 min','coin'],['gems','+30 gemas','gem'],['pull','1 invocación de héroe gratis','cgem']];
const dayNum=()=>{const d=new Date();return Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5)};
const monthKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)};

function fixMeta(s){s.arb=s.arb||{};s.st=s.st||{};s.bes=s.bes||{};s.besC=s.besC||0;if(s.tut==null)s.tut=9;s.form=s.form||'eq';s.ess=s.ess||0;s.reb=s.reb||0;s.freeTen=s.freeTen||0;s.chestW=s.chestW||0;
  s.cal=s.cal||{d:0,last:-1};s.chap=s.chap||0;s.r7=s.r7||{start:dayNum(),c:[]};s.tw=s.tw||{f:1,best:0};s.wb=s.wb||{day:-1,tries:3,best:0};s.skins=s.skins||[];s.skin=s.skin||'';s.shop=s.shop||{};s.ads=s.ads||{day:-1,n:{}};s.adGold=s.adGold||0;s.lost=s.lost||{};s.mfr=s.mfr||0;s.off=s.off||{};s.hist=s.hist||[];
  if(!s.bp||s.bp.m!==monthKey())s.bp={m:monthKey(),xp:0,prem:s.bp&&s.bp.prem&&s.bp.m===monthKey(),fc:[],pc:[]};delete s.mode;return s}
const essB=()=>G?G.ess*.02:0;// cada esencia ganada: +2% pasivo (el resto del poder sale del árbol)
const adx2=()=>G&&G.adGold>Date.now();
const effWave=()=>!G?1:G.mode==='tower'?4+G.tw.f*2:G.mode==='wb'?Math.max(10,G.best):G.wave;
function metaBonus(b){const e=essB();b.atk+=e;b.hp+=e;b.gold+=e;b.atk+=.05*al('filo');b.hp+=.05*al('coraza');['melee','ranged','fast','magic','tank'].forEach(r=>{const v=.1*al('m_'+r);if(v){b.r[r]=b.r[r]||{atk:0,hp:0};b.r[r].atk+=v;b.r[r].hp+=v}});const F=FORMS[G.form]||FORMS.eq;F[3](b);
  (SYN[G.fac]||[]).forEach(s=>{if(G.team.includes(s[0])&&G.team.includes(s[1])&&G.heroes[s[0]]&&G.heroes[s[1]])s[4](b)})}
const formOrder=()=>(FORMS[G.form]||FORMS.eq)[2];
function bpXP(k,v){if(!G||G.pro||!G.bp||!BPXP[k])return;G.bp.xp=Math.min(BPL*100,G.bp.xp+BPXP[k]*v)}
const skinCol=()=>G&&G.skin&&SKINS[G.skin]?SKINS[G.skin][1]:null;

/* ---------- recompensas ---------- */
function grant(items){items.forEach(it=>{
  if(it.t==='gems'){if(GEM_SRV)G.gems+=it.v;else gainGems(it.v)}else if(it.t==='gold')G.gold+=it.v;else if(it.t==='goldx'){it.t='gold';it.v=it.v*Math.max(1,G.best);G.gold+=it.v}
  else if(it.t==='fichas')ids().forEach(id=>G.fichas[id]+=it.v);else if(it.t==='ten'){G.freeTen+=it.v;if(!GEM_SRV)G.tq=(G.tq||0)+it.v}
  else if(it.t==='skin'){if(!G.skins.includes(it.v))G.skins.push(it.v)}
  else if(it.t==='mfr')mythGain(it.v);
  else if(it.t==='hero'){const pool=HEROES[G.fac].filter(h=>h[3]===it.v),nw=pool.filter(h=>!G.heroes[h[0]]),h=rnd(nw.length?nw:pool),st=G.heroes[h[0]];
    if(!st){G.heroes[h[0]]={stars:1,lvl:0};if(G.team.length<3)G.team.push(h[0])}else if(st.stars<5)st.stars++;else gainGems(50);it.key='h_'+h[0];it.name=h[1];buildHUD()}})}
function itemLabel(it){return it.t==='gems'?['+'+fmt(it.v)+' gemas',SV.gem]:it.t==='gold'||it.t==='goldx'?['+'+fmt(it.t==='goldx'?it.v*Math.max(1,G.best):it.v)+' de oro',SV.coin]:it.t==='fichas'?['+'+it.v+' fichas a cada tropa',UI('ticket','ico')]
  :it.t==='mfr'?['+'+it.v+' fragmentos míticos',SV.mfr]:it.t==='ten'?[it.v+' invocación x10 gratis',SV.cgem]:it.t==='skin'?['Aspecto: '+SKINS[it.v][0],'<i class="sw" style="background:'+SKINS[it.v][1]+'"></i>']:it.t==='hero'?[it.name?'Héroe: '+it.name:'Héroe '+RAR[it.v],null]:it.t==='text'?[it.v,null]:['',null]}
const POPQ=[];let popCb={};
function popOpen(title,body,btns,cls){if(!$('gacha').hidden||!$('story').hidden||!$('evo').hidden||!$('adv').hidden){setTimeout(()=>popOpen(title,body,btns,cls),400);return}const o=$('pop');if(!o.hidden&&!(cls||'').includes('force')){POPQ.push([title,body,btns,cls]);return}
  o.hidden=false;o.className='over pop '+(cls||'');$('popT').textContent=title;const B=$('popB');B.textContent='';B.append(body);const F=$('popF');F.textContent='';popCb={};
  (btns||[['¡Genial!','big',null]]).forEach(([l,c,fn],i)=>{const b=txt('button',c||'big',l);b.dataset.pop=i;popCb[i]=fn;F.append(b)})}
function popClose(){$('pop').hidden=true;if(POPQ.length){const a=POPQ.shift();setTimeout(()=>a[0]==='__rw'?rewardPop(a[1],a[2],Object.assign({},a[3],{queue:false})):popOpen(...a),120)}}
function chestSvg(open){return '<svg viewBox="0 0 32 28" shape-rendering="crispEdges" class="chestsvg">'+(open?'<rect x="3" y="2" width="26" height="6" fill="#8a4a1a"/><rect x="3" y="2" width="26" height="2" fill="#c97a2a"/><rect x="6" y="9" width="20" height="4" fill="#fff6b0"/>':'<rect x="3" y="6" width="26" height="8" fill="#a85a1a"/><rect x="3" y="6" width="26" height="2" fill="#d88a3a"/>')+
  '<rect x="3" y="13" width="26" height="13" fill="#8a4a1a"/><rect x="3" y="13" width="26" height="2" fill="#c97a2a"/><rect x="2" y="12" width="28" height="2" fill="#ffd24a"/><rect x="14" y="12" width="4" height="6" fill="#ffd24a"/><rect x="15" y="15" width="2" height="2" fill="#3a2410"/><rect x="2" y="24" width="28" height="2" fill="#4a2410"/></svg>'}
function rewardPop(title,items,opts={}){if(opts.queue&&!$('pop').hidden){POPQ.push(['__rw',title,items,opts]);return}if(!opts.nogrant)grant(items);
  const b=el('div','rwd');const ch=el('div','chest',chestSvg(false));if(!opts.nochest)b.append(ch);if(opts.sub)b.append(txt('p','rsub',opts.sub));
  const L=el('div','ritems');items.forEach((it,i)=>{const [l,ic]=itemLabel(it),r=el('div','ri');r.style.animationDelay=(opts.nochest?.1:.75)+i*.18+'s';
    if(it.key){r.append(cvIcon(it.key,40))}else if(ic)r.append(el('span','',ic));r.append(txt('span','',l));L.append(r)});b.append(L);
  popOpen(title,b,opts.btns||[['¡Recoger!','big',null]],'force');
  if(!opts.nochest){sfx('rise',{vol:.8});setTimeout(()=>{ch.innerHTML=chestSvg(true);ch.classList.add('open');sfx('reveal',{vol:.9})},650)}
  items.forEach((it,i)=>setTimeout(()=>{sfx(it.t==='gems'?'gem':it.t==='hero'?'legend':it.t==='gold'?'coins':'up',{vol:.8});if(it.t==='hero')jingle('legend')},(opts.nochest?150:800)+i*180));
  save();refreshUI()}

/* ---------- prólogo ---------- */
function story(lines,btn,fn,skip,o){o=o||{};const s=$('story');s.hidden=false;s.classList.toggle('scene',!!o.scene);const hh=$('storyH');hh.hidden=!o.title;if(o.title)hh.innerHTML='<small>'+o.title[0]+'</small>'+o.title[1];
  const t=$('storyT');t.textContent='';const b=$('storyB');b.textContent=btn;b.hidden=true;$('storyS').hidden=!skip;$('storyS').textContent=o.skipL||'Saltar prólogo';
  let k=0;const full=lines.join('\n\n');clearInterval(s._i);cancelAnimationFrame(s._raf);if(o.scene)sceneRun(o.scene);
  s._i=setInterval(()=>{k+=2;t.textContent=full.slice(0,k);if(k>=full.length){clearInterval(s._i);b.hidden=false}},30);
  const close=()=>{s.hidden=true;cancelAnimationFrame(s._raf)};
  s.onclick=e=>{if(e.target.id==='storyS'){clearInterval(s._i);close();skip&&skip();return}if(k<full.length){k=full.length;t.textContent=full;clearInterval(s._i);b.hidden=false;return}if(e.target.id==='storyB'){close();fn&&fn()}}}
function sceneRun(sc){const s=$('story'),c=$('storyCv'),t0=performance.now();
  const keys=ids().slice(0,6).map(id=>id+'_'+Math.max(2,formOf(G.lvl[id]))).concat(G.team.filter(h=>G.heroes[h]).map(h=>'h_'+h));
  function fr(now){const r=c.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(r.width*dp)){c.width=Math.round(r.width*dp);c.height=Math.round(r.height*dp)}
    const x=c.getContext('2d'),W=c.width,H=c.height,t=(now-t0)/1000;x.imageSmoothingEnabled=false;x.setTransform(1,0,0,1,0,0);
    const bgc=getBg(sc.z),sc2=Math.max(W/TW*2.2,H/700);const off=(t*14*sc2)%(TW*sc2);for(let px=-off;px<W;px+=TW*sc2)x.drawImage(bgc,0,BH/2-350,TW,700,px,0,TW*sc2,700*sc2);
    const tint=['rgba(20,10,40,.35)','rgba(60,30,0,.35)','rgba(10,0,30,.55)','rgba(20,40,80,.4)','rgba(60,0,0,.45)'][sc.z];x.fillStyle=tint;x.fillRect(0,0,W,H);
    const u=Math.min(W,H)/260;
    if(sc.v){const vx=W*.72,vy=H*.42,vs=u*3.2,im=tintSheet('h_bram','#0b0410'),fl=Math.floor(t*6)%7;
      x.globalAlpha=.35+.15*Math.sin(t*3);x.fillStyle='#6a1aa8';x.beginPath();x.ellipse(vx,vy,40*vs/3,14*vs/3,0,0,7);x.fill();x.globalAlpha=1;
      x.drawImage(im,(fl%7)*FW,2*FH,FW,FH,vx-AX*vs,vy-AY*vs,FW*vs,FH*vs);x.fillStyle='#ff2a2a';const ey=vy-AY*vs+28*vs,ex=vx-4*vs;x.fillRect(ex,ey,2*vs,1*vs);x.fillRect(ex+6*vs,ey,2*vs,1*vs);
      for(let i=0;i<14;i++){const a=(t*.5+i*.37)%1;x.globalAlpha=1-a;x.fillStyle=i%2?'#a05aff':'#2a0a3a';x.fillRect(vx+(Math.sin(i*7)*30)*u,vy-a*120*u,3*u,3*u)}x.globalAlpha=1}
    if(sc.a){keys.forEach((k,i)=>{const im=imgs[k];if(!im)return;const sz=u*(k.startsWith('h_')?1.6:1.3),px=W*(sc.v?.08:.15)+((i*37)%5)*22*u+Math.floor(i/5)*30*u+(sc.v?0:t*8*u%40),py=H*.36+((i*53)%4)*16*u,f=1+Math.floor(t*8+i)%8;
      x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(px,py,9*sz,3.5*sz,0,0,7);x.fill();x.drawImage(im,f*FW,3*FH,FW,FH,px-AX*sz,py-AY*sz,FW*sz,FH*sz)})}
    if(sc.fx==='ash'||sc.fx==='ember'||sc.fx==='snow'){for(let i=0;i<50;i++){const sx=(i*97.3)%1,sy=(i*57.7)%1;x.fillStyle=sc.fx==='snow'?'#fff':sc.fx==='ember'?(i%3?'#ff8a2a':'#ffd24a'):'#8a8a8a';const yy=sc.fx==='ember'?H-((sy*H+t*40*u)%H):((sy*H+t*30*u)%H);x.fillRect((sx*W+Math.sin(t+i)*20*u)%W,yy,2*u,2*u)}}
    const lb=H*.09;x.fillStyle='#000';x.fillRect(0,0,W,lb);x.fillRect(0,H-lb,W,lb);
    const rg=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=rg;x.fillRect(0,0,W,H);
    s._raf=requestAnimationFrame(fr)}
  s._raf=requestAnimationFrame(fr)}
function startPrologue(fac){
  const s=fresh(fac);FAC[fac].ids.forEach(id=>{s.own[id]=17;s.lvl[id]=10});Object.assign(s.up,{cuartel:10,atk:25,hp:25});s.wave=10;s.best=10;s.gold=0;s.gems=0;
  const top=HEROES[fac].slice().sort((a,b)=>b[3]-a[3]).slice(0,3);top.forEach(h=>s.heroes[h[0]]={stars:5,lvl:12});s.team=top.map(h=>h[0]);s.pro=true;s.auto=false;s.tut=0;s.name='Gran Comandante';
  const hum=fac==='humanos';
  story(hum?['Reino de Albarra, año 1042.','Durante siete años, el Dragón Rojo quemó las aldeas del sur.','Hoy la Gran Legión marcha para terminar esa guerra. Tú la comandas.']:['Tierras Sombrías, luna de sangre.','El Dragón Rojo reclama nuestras cuevas y devora a los nuestros.','La Horda entera marcha contra él. Tú la comandas.'],'¡A la batalla!',()=>{begin(s);setTimeout(()=>toast('Cuando un héroe brille, tócalo para lanzar su habilidad.',3500),1500)},()=>proFinish(fac),{title:['PRÓLOGO','La última batalla']})}
function proEnd(){const fac=G.fac;phase='pause';slowT=1.2;flash();camShake(10);sfx('roar2',{vol:1});
  setTimeout(()=>story(['El dragón cae.','Pero en el silencio de la victoria, una figura sin rostro aparece sobre la colina.','Alza una corona negra. Tus soldados se desvanecen como humo, uno tras otro.','Despiertas entre cenizas con solo seis guerreros a tu lado.','Recupera tu ejército. Descubre quién te lo arrebató.'],'Reconstruir',()=>proFinish(fac),null,{scene:{z:0,v:1,fx:'ash'},title:['PRÓLOGO','La corona negra']}),1600)}
function proFinish(fac){const ns=fresh(fac);ns.tut=1;ns.gems=300;begin(ns);setTimeout(()=>toast('Lanza un ataque especial con los botones de abajo a la derecha.',3500),900)}

/* ---------- tutorial con mano ---------- */
function tutTarget(){if(!G)return null;if(!$('gacha').hidden||!$('pop').hidden||!$('menu').hidden||!$('story').hidden||!$('shop').hidden)return null;
  if(G.pro){const r=document.querySelector('#skillbar .hslot.ready');return r?[r,'¡Toca a tu héroe!']:null}
  if(G.tut===1){if(phase!=='battle'||cds[0]>0)return null;if(tab){return null}return[document.querySelector('[data-s="0"]'),'Lanza un ataque especial']}
  if(G.tut===2){if(tab!=='portal')return[document.querySelector('[data-nav="center"]'),'¡Regalo! 10 invocaciones gratis'];if(pk!=='h')return[document.querySelector('[data-pk="h"]'),'Portal de héroes'];return[document.querySelector('[data-pull="h"][data-n="10"]'),'Invoca x10 gratis']}
  if(G.tut>3&&G.unlHand&&!tab){const u=UNL.find(x=>x[0]===G.unlHand),e=u&&document.querySelector(u[3]);if(e&&e.offsetParent)return[e,'¡Nuevo! '+u[2]]}
  if(G.tut===3){if(tab!=='army')return[document.querySelector(tab?'[data-nav="army"]':'[data-nav="army"]'),'Mejora tus tropas'];return[document.querySelector('[data-up="0"]'),'Toca Mejorar']}
  return null}
function tutTick(){const h=$('hand');const T=tutTarget();if(!T||!T[0]){h.hidden=true;return}
  const a=$('app').getBoundingClientRect(),r=T[0].getBoundingClientRect();if(!r.width){h.hidden=true;return}h.hidden=false;
  const below=r.bottom-a.top<a.height-110;h.classList.toggle('down',!below);
  const x=r.left-a.left+r.width/2,y=below?r.bottom-a.top-4:r.top-a.top+4;h.style.left=Math.round(x)+'px';h.style.top=Math.round(y)+'px';$('handT').textContent=T[1];
  const tl=$('handT');tl.style.left=Math.max(8-x,Math.min(a.width-x-8-tl.offsetWidth,-tl.offsetWidth/2))+'px'}
function tutEvent(k){if(!G||G.pro)return;
  if(G.tut===1&&k==='skill'){G.tut=2;setTimeout(()=>toast('¡Bien! Ahora recluta héroes: tienes 10 invocaciones gratis.',3200),1200)}
  else if(G.tut===2&&k==='pull'){G.tut=3;G.gold=Math.max(G.gold,upCost(0)*4)}
  else if(G.tut===3&&k==='up'){G.tut=9;setTimeout(()=>toast('¡Listo, comandante! Gana oleadas, abre cofres y vuelve cada día por premios.',4000),400)}
  save();tutTick()}

/* ---------- combos ---------- */
let comboN=0,comboLast=0,comboTop=0;
function onKill(t){if(!G||t.side!==1)return;if(FACB&&G.fac==='monstruos'&&!G.pro){frenzy=Math.min(5,frenzy+1);frenzyT=3}if(!G.pro){G.bes[t.key]=(G.bes[t.key]||0)+1}
  const now=performance.now();if(now-comboLast>1800){comboN=0;comboTop=0}comboN++;comboLast=now;
  const c=$('combo');if(comboN>=5&&$('pop').hidden&&$('shop').hidden&&$('menu').hidden&&$('gacha').hidden){c.hidden=false;c.querySelector('b').textContent='x'+comboN;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}
  const M=[[25,'¡MASACRE!'],[50,'¡IMPARABLE!'],[100,'¡LEGENDARIO!'],[200,'¡DIVINO!']];for(const [n,l] of M)if(comboN===n&&comboTop<n){comboTop=n;c.querySelector('span').textContent=l;c.classList.add('cbig');setTimeout(()=>c.classList.remove('cbig'),1200);sfx('buff',{vol:.9});camShake(3)}}
function comboTick(){const c=$('combo');if(!$('gacha').hidden||!$('pop').hidden||!$('shop').hidden){c.hidden=true}if(performance.now()-comboLast>1800&&!c.hidden){c.hidden=true;c.querySelector('span').textContent='BAJAS';comboN=0}}

/* ---------- evolución cinemática ---------- */
function evoAnim(id,i,f0,f1){const o=$('evo'),c=o.querySelector('canvas'),n=FAC[G.fac].names[i];o.hidden=false;o.querySelector('b').textContent=n[f1-1];o.querySelector('span').textContent=n[f0-1]+' evoluciona';
  icon(c,id+'_'+f0,160);c.className='w';o.classList.remove('done');o.getAnimations({subtree:true}).forEach(a=>a.cancel());
  let k=0;clearInterval(o._i);o._i=setInterval(()=>{k++;c.classList.toggle('w',k%2===0);if(k===10){clearInterval(o._i);icon(c,id+'_'+f1,160);c.className='';flash();o.classList.add('done');sfx('reveal',{vol:1})}},90);
  clearTimeout(o._t);o._t=setTimeout(()=>o.hidden=true,2900);o.onclick=()=>{o.hidden=true}}

/* ---------- fusión ---------- */
function canFuse(i){const id=ids()[i];return i<8&&G.own[id]>=3&&G.best>=TIERS[i+1].unlock}
function fuse(i){if(!canFuse(i))return;const a=ids()[i],b=ids()[i+1];G.own[a]-=3;G.own[b]+=1;G.fichas[b]+=1;track('fuse');
  let rm=3;units=units.filter(u=>{if(rm&&u.side===0&&u.id===a&&!u.hero&&!u.dead){rm--;return false}return true});
  if(phase!=='march'){const l=G.lvl[b],u=mkUnit(b,i+1,formOf(l),0,WW*.2,WH/2,statMult(l));applyBonus(u);u.slot=[WW*.2,WH/2];units.push(u);fx('shock',u.x,u.y-10,{s:2})}
  const ka=a+'_'+formOf(G.lvl[a]),kb=b+'_'+formOf(G.lvl[b]),N=FAC[G.fac].names;
  const body=el('div','fusebox');const row=el('div','frow');[0,1,2].forEach(q=>{const c=cvIcon(ka,48);c.className='fz f'+q;row.append(c)});const res=cvIcon(kb,72);res.className='fres';row.append(res);body.append(row,txt('p','rsub','3 × '+N[i][formOf(G.lvl[a])-1]+' → 1 × '+N[i+1][formOf(G.lvl[b])-1]+' (+1 ficha)'));
  popOpen('¡Fusión!',body,[['¡Genial!','big',null]],'force');sfx('magic',{vol:.9});setTimeout(()=>{sfx('evo',{vol:1});flash()},700);save();renderSheet()}

/* ---------- inicio de sesión: calendario, sin conexión ---------- */
function metaBegin(){if(G.pro)return;const d=dayNum();if(!G.bp||G.bp.m!==monthKey())fixMeta(G);
  if(G.cal.last!==d&&G.tut>=2){setTimeout(()=>calendarPop(true),900)}}
function calendarPop(auto){const d=dayNum(),can=G.cal.last!==d,next=can?(G.cal.d%7)+1:G.cal.d;const g=el('div','calg');
  CAL.forEach((rw,i)=>{const day=i+1,c=el('div','cday'+(day<next||(!can&&day===next)?' got':'')+(day===next&&can?' today':'')+(day===7?' d7':''));c.append(txt('b','','Día '+day));const [l,ic]=itemLabel(rw[0]);c.append(el('span','ic',rw[0].t==='ten'?SV.cgem:ic||''),txt('small','',l.replace(' de oro','').replace(' invocación x10 gratis',' x10')));g.append(c)});
  const body=el('div','');body.append(txt('p','rsub',can?'¡Vuelve cada día! El día 7 trae el gran premio.':'Ya reclamaste hoy. Vuelve mañana por el día '+((G.cal.d%7)+1)+'.'),g);
  popOpen('Calendario de 7 días',body,can?[['Reclamar día '+next,'big',()=>{G.cal.d=next;G.cal.last=d;const it=CAL[next-1].map(x=>Object.assign({},x));setTimeout(()=>rewardPop('Día '+next+' reclamado',it),150)}]]:[['Cerrar','ghost',null]])}
function offlinePop(away,g){const nr=offRecruit(away),kills=Math.floor(away/60*(4+G.best*.8)),h=Math.floor(away/3600),m=Math.floor(away%3600/60);
  const items=[{t:'gold',v:Math.round(g)},{t:'text',v:'Tu ejército venció a '+fmt(kills)+' enemigos'}];if(nr)items.push({t:'text',v:'El cuartel reclutó '+nr+' tropas nuevas'});
  rewardPop('Mientras no estabas',items,{nogrant:true,sub:'Ausente '+(h?h+' h ':'')+m+' min',btns:[['Recoger','gbtn',()=>{G.gold+=g;refreshUI();save()}],['x2 con anuncio','big',()=>watchAd(()=>{G.gold+=2*g;rewardPop('¡Doble botín!',[{t:'gold',v:Math.round(2*g)}],{nogrant:true,nochest:true});save()},true)]]})}

/* ---------- metas visibles ---------- */
function onWin(w){if(G.pro||G.mode)return;const ch=checkChapter(w);if(ch)phase='pause';if(w%5===0&&w>G.chestW){G.chestW=w;const it=[{t:'gems',v:20+w*2},{t:'gold',v:Math.round(60*w*(1+w*.15))}];if(w%10===0)it.push({t:'fichas',v:1});setTimeout(()=>rewardPop('¡Cofre de la oleada '+w+'!',it,{queue:true}),1500)}
  afterBattle(false)}

/* ---------- desafíos: torre y jefe mundial ---------- */
let wbT=0,wbDmg=0,arT=0;
/* ---------- Torre: reglas especiales por piso ---------- */
// Desde el piso 3 cada piso trae una regla (rotan). Son retos tipo puzle: se resuelven cambiando formación, equipo o tropas.
// k: ajuste de fuerza enemiga para que sea un reto que se gana en 2–3 intentos.
const TWR={escudo:['Escudos de hierro','Tus tiradores y magos hacen la mitad de daño','Lleva cuerpo a cuerpo y rápidos al frente',1],
 solo:['Solo un tipo','Solo pelean tus {R}','Mejora a tus {R} o sube su formación',.55],
 enjambre:['Enjambre','El doble de enemigos, la mitad de fuertes','Los magos dañan en área',1],
 sinheroe:['Sin héroes','Tus héroes descansan este piso','Formación y combos marcan la diferencia',1],
 gigantes:['Gigantes','La mitad de enemigos, el doble de fuertes','Los magos ganan a los tanques; concentra el daño',1],
 furia:['Furia','Enemigos +50% ataque y −30% vida','Tanques al frente y sanadores atrás',1],
 regen:['Regeneración','Los enemigos se curan 3% por segundo','Daño alto y rápido: Matajefes y habilidades',.9]};
const TWRO=['escudo','solo','enjambre','sinheroe','gigantes','furia','regen'],RNOM={melee:'tropas cuerpo a cuerpo',ranged:'tiradores',fast:'rápidos',magic:'magos'};
let twForce=null;const twRule=f=>{f=f==null?(G&&G.tw?G.tw.f:0):f;if(twForce)return twForce==='none'?null:twForce;return f<3?null:TWRO[(f-3)%TWRO.length]};
const twOn=r=>G&&G.mode==='tower'&&twRule()===r;
function twSoloRole(f){const R=['melee','ranged','fast','magic'],c={};ids().forEach((id,i)=>{if(G.own[id])c[TIERS[i].role]=(c[TIERS[i].role]||0)+G.own[id]});
  const want=R[Math.floor((f-3)/TWRO.length)%R.length];return c[want]?want:R.filter(r=>c[r]).sort((a,b)=>c[b]-c[a])[0]||'melee'}
function twText(f){const r=twRule(f);if(!r)return null;const T=TWR[r],R=r==='solo'?RNOM[twSoloRole(f)]:'';return{n:T[0],d:T[1].replace('{R}',R),h:T[2].replace('{R}',R)}}
// Aplica la regla al ejército propio (al desplegar) y a los enemigos (al aparecer).
function twDeploy(){if(!G||G.mode!=='tower')return;const r=twRule();if(r==='sinheroe')units=units.filter(u=>!(u.side===0&&u.hero));
  if(r==='solo'){const ro=twSoloRole(G.tw.f);units=units.filter(u=>u.side!==0||u.hero||u.role===ro)}}
function twSpawn(){if(!G||G.mode!=='tower')return;const r=twRule();if(!r)return;const k=TWR[r][3],F=units.filter(u=>u.side===1&&!u.dead);if(pendingBoss)F.push(pendingBoss);
  const mul=(u,a,h)=>{u.atk*=a;u.hp*=h;u.max*=h};F.forEach(u=>mul(u,k,k));
  if(r==='enjambre'){const add=[];units.filter(u=>u.side===1&&!u.dead&&!u.boss).forEach(u=>{mul(u,.65,.65);const c=Object.assign({},u,{x:u.x+11,y:u.y+9,tgt:null});add.push(c)});units.push(...add)}
  if(r==='gigantes'){let i=0;units=units.filter(u=>u.side!==1||u.boss||(i++%2===0));units.filter(u=>u.side===1&&!u.boss).forEach(u=>{mul(u,2,2);u.s*=1.25;u.spd*=.8})}
  if(r==='furia')F.forEach(u=>mul(u,1.5,.7))}
function startMode(m){$('pop').hidden=true;POPQ.length=0;openTab(null);G.mode=m;units=[];projs=[];texts=[];pendingBoss=null;bossOn=false;wbDmg=0;wbT=40;arT=75;curZone=-1;startMarch();const tx=m==='tower'?twText(G.tw.f):null;banner(m==='tower'?'Torre · Piso '+G.tw.f+(tx?' · '+tx.n:''):m==='arena'?'Arena':'Jefe mundial',m==='arena'?'vs '+ARENA.opp.name:tx?tx.d:'¡A por todas!')}
function endMode(){G.mode=null;units=[];projs=[];texts=[];pendingBoss=null;bossOn=false;curZone=-1;$('pop').hidden=true;startMarch();refreshUI()}
function spawnWB(){const m=.7*Math.pow(1.11,Math.max(10,G.best)-1);const B=mkUnit('dragon',WILD.dragon,1,1,0,WH/2,m*1.2,3.7);B.key='w_dragon';B.s=3;B.ds=1.5;B.wb=true;B.max=B.hp=1e13;B.atk*=.35;pendingBoss=B;waveTotal=1;waveKills=0;bossSaid=false}
function modeCheck(live,dt){
  if(G.pro){if(!pendingBoss&&(!live(1)||!live(0)))proEnd();return}
  if(G.mode==='arena'){arT-=dt;if(!live(1)||!live(0)||arT<=0){phase='pause';arenaEnd()}return}
  if(G.mode==='wb'){wbT-=dt;if(wbT<=0||!live(0)){phase='pause';const gm=Math.min(400,Math.round(15+Math.pow(wbDmg,.3)/2)),gd=Math.round(Math.min(wbDmg*.02,5e7));G.wb.best=Math.max(G.wb.best,Math.round(wbDmg));
    rewardPop('Jefe mundial',[{t:'text',v:'Daño total: '+fmt(wbDmg)},{t:'gems',v:gm},{t:'gold',v:gd},{t:'mfr',v:Math.min(10,2+Math.floor(gm/40))}],{sub:'Récord: '+fmt(G.wb.best),btns:[['Volver a la campaña','big',endMode]]})}return}
  if(G.mode==='tower'){if(!live(1)&&!pendingBoss){phase='pause';const f=G.tw.f;G.tw.best=Math.max(G.tw.best,f);G.tw.f++;track('wins');
      rewardPop('¡Piso '+f+' superado!',[{t:'gems',v:Math.round((10+f*3)*(twRule(f)?1.5:1))},{t:'gold',v:Math.round(150*f*(1+f*.3))}].concat(f%5===0?[{t:'mfr',v:5}]:[]),{btns:[['Salir','gbtn',endMode],['Piso '+(f+1),'big',()=>startMode('tower')]]})}
    else if(!live(0)){phase='pause';popOpen('La torre te venció',txt('p','rsub','Caíste en el piso '+G.tw.f+'. '+(twText(G.tw.f)?'Regla: '+twText(G.tw.f).d+'. Pista: '+twText(G.tw.f).h+'.':'Mejora tu ejército y vuelve a intentarlo.')),[['Volver a la campaña','big',endMode]],'force')}}}
function chalBody(){const d=dayNum();if(G.wb.day!==d){G.wb.day=d;G.wb.tries=3}
  const b=el('div','chal');
  const t=el('div','mc');t.append(el('div','mi',twRule(G.tw.f)?UI('t_'+twRule(G.tw.f)):SV.tower));const tm=el('div','');tm.append(txt('div','n','Torre infinita'),txt('div','s','Piso actual '+G.tw.f+' · Récord '+G.tw.best+(twText(G.tw.f)?' · Regla: '+twText(G.tw.f).n+' ('+twText(G.tw.f).d+')':'')),el('div','rw',SV.gem+' gemas y oro por cada piso'));const tb=txt('button','ubtn cl','Entrar');tb.dataset.mode='tower';t.append(tm,tb);
  const w=el('div','mc chest');w.append(el('div','mi',SV.crown));const wm=el('div','');wm.append(txt('div','n','Jefe mundial: Dragón ancestral'),txt('div','s','40 s para hacer todo el daño posible · récord '+fmt(G.wb.best)),el('div','rw','Intentos hoy: '+G.wb.tries+'/3'));const wbb=txt('button','ubtn evo cl','Atacar');wbb.dataset.mode='wb';wbb.disabled=G.wb.tries<=0;w.append(wm,wbb);
  b.append(t,w);if(!unl('tower')){tb.disabled=true;tb.textContent='🔒 Oleada '+UNLW('tower')}if(!unl('wb')){wbb.disabled=true;wbb.textContent='🔒 Oleada '+UNLW('wb')}
  return b}
function challengesPop(){openTab('dungeon')}

/* ---------- Ruta de 7 días ---------- */
function r7Pop(){const day=dayNum()-G.r7.start+1,b=el('div','');b.append(txt('p','rsub','Una meta nueva cada día. El día 7: ¡héroe legendario!'));
  R7.forEach((r,i)=>{const lock=i+1>day,ok=r[1](),got=G.r7.c.includes(i),c=el('div','mc'+(got?' done':'')+(i===6?' chest':''));c.append(el('div','mi',lock?'🔒':txt('b','fd','D'+(i+1)).outerHTML));
    const m=el('div','');m.append(txt('div','n',r[0]));const [l]=itemLabel(r[2][0]);m.append(txt('div','rw',r[2].map(x=>itemLabel(x)[0]).join(' · ')));const bt=txt('button','ubtn cl',got?'Hecho':lock?'Día '+(i+1):ok?'Reclamar':'En curso');bt.disabled=got||lock||!ok;bt.dataset.r7=i;c.append(m,bt);b.append(c)});
  popOpen('Ruta del Comandante',b,[['Cerrar','ghost',null]])}

/* ---------- ausencia ---------- */
// Cofre de ausencia: tope 4 h (+1 h por nivel de Cofre amplio) y rinde OFFK del oro pasivo: es un complemento, no lo principal.
const OFFK=.15,offCap=()=>(4+al('cofre'))*3600,offGold=sec=>gps()*Math.min(offCap(),sec)*OFFK;
/* ---------- renacer ---------- */
const essGain=()=>G.best<40?0:Math.floor(Math.pow(G.best-30,1.25)/4);
function renderRebirth(Bd){const c=el('div','uc reb');c.append(el('div','hx',SV.star),txt('div','n','Renacer'),txt('div','v',G.ess+' esencias · +'+Math.round(essB()*100)+'% ataque, vida y oro'),
  txt('div','d','Reinicia oleada, oro, tropas y mejoras. Conservas héroes, gemas, aspectos, esencias y el Árbol. Cada esencia da +2% permanente y además es un punto para el Árbol de esencias.'),txt('div','v','Ganarías: +'+essGain()+' esencias'+(G.best<40?' (desde la oleada 40)':'')));
  const b=txt('button','ubtn evo','Renacer');b.id='rebBtn';b.disabled=essGain()<1;c.append(b);Bd.append(c);renderTree(Bd)}
/* ---------- Árbol de esencias ---------- */
const ARBR={g:['Guerra','#ff7a5a'],e:['Economía','#ffd24a'],h:['Héroes','#c88aff']};
const arbSpent=r=>Object.keys(ARB).filter(k=>!r||ARB[k][0]===r).reduce((a,k)=>{let c=0;for(let i=0;i<al(k);i++)c+=ARB[k][4]*(i+1);return a+c},0);
const arbFree=()=>Math.max(0,(G.ess||0)-arbSpent());
const arbCost=k=>ARB[k][4]*(al(k)+1);
const arbLock=k=>ARB[k][1][0]==='★'&&arbSpent(ARB[k][0])<ARBKEY;
function arbBuy(k){const A=ARB[k];if(!A||al(k)>=A[3]||arbLock(k)||arbFree()<arbCost(k))return false;G.arb=G.arb||{};G.arb[k]=al(k)+1;save();return true}
function renderTree(Bd){const w=el('div','arb');w.append(txt('h3','fd','Árbol de esencias'),txt('p','rsub','Puntos libres: '+arbFree()+' · gastados: '+arbSpent()+'. Los nodos ★ se abren al gastar '+ARBKEY+' esencias en su rama.'));
  if(!G.reb&&!G.ess){w.append(txt('p','rsub','Renace por primera vez (desde la oleada 40) para ganar esencias y abrir el Árbol.'))}
  const cols=el('div','arbcols');for(const r in ARBR){const col=el('div','arbcol');col.style.setProperty('--rc',ARBR[r][1]);col.append(txt('div','arbh',ARBR[r][0]+' · '+arbSpent(r)));
    for(const k in ARB){const A=ARB[k];if(A[0]!==r)continue;const lv=al(k),max=lv>=A[3],lock=arbLock(k),c=el('button','arbn'+(lock?' lock':'')+(max?' max':'')+(A[1][0]==='★'?' key':''));c.dataset.arb=k;
      c.append(el('span','arbi',UI(UIAT.p['a_'+k]?'a_'+k:k==='instr'?'a_m_melee':k==='energ'?'energy':k==='mando'?'crown':'a_marcha')),txt('b','',A[1]),txt('span','arbe',A[2]),txt('span','arbl',lock?'🔒 '+arbSpent(r)+'/'+ARBKEY:max?'Máximo ('+lv+')':'Nv '+lv+'/'+A[3]+' · '+arbCost(k)+' ✦'));c.disabled=lock||max||arbFree()<arbCost(k);col.append(c)}
    cols.append(col)}w.append(cols);Bd.append(w)}
function rebirth(){const n=essGain();if(n<1)return;const keep=G,s=fresh(keep.fac);['heroes','team','gems','ess','reb','arb','skins','skin','shop','bp','cal','r7','tw','wb','st','bes','besC','name','ads','freeTen','spd','auto','ms','free','sl','pity','daily'].forEach(k=>s[k]=keep[k]);s.ess+=n;s.reb++;s.tut=9;{const mk=3*((keep.arb&&keep.arb.marcha)||0);if(mk)FAC[s.fac].ids.forEach(id=>s.lvl[id]=Math.max(s.lvl[id]||0,mk))}
  G=s;units=[];projs=[];texts=[];pendingBoss=null;bossOn=false;curZone=-1;openTab(null);flash();camShake(8);startMarch();buildHUD();save();
  rewardPop('¡Renaciste!',[{t:'text',v:'+'+n+' esencias'},{t:'text',v:'Bonus total: +'+Math.round(essB()*100)+'% ataque, vida y oro'}],{nogrant:true})}

/* ---------- colección ---------- */
function renderCollection(B){const ef=FAC[enemyFac()],sec=[];
  sec.push(['Tus tropas',[].concat(...ids().map(id=>[1,2,3].map(k=>[id+'_'+k,G.own[id]>0&&formOf(G.lvl[id])>=k||(G.st.max&&0)])))]);
  sec.push(['Héroes',HEROES[G.fac].filter(h=>h[3]<4||G.heroes[h[0]]).map(h=>['h_'+h[0],!!G.heroes[h[0]]])]);
  sec.push(['Enemigos derrotados',[].concat(...ef.ids.map(id=>[1,2,3].map(k=>[id+'_'+k,!!G.bes[id+'_'+k]]))).concat(Object.values(WILD).map(w=>[w.key,!!G.bes[w.key]]))]);
  const all=[].concat(...sec.map(s=>s[1])),have=all.filter(x=>x[1]).length,unc=have-G.besC;
  const top=el('div','bl');top.append(txt('span','','Colección '+have+'/'+all.length),txt('span','',unc>0?'+'+unc*5+' gemas por reclamar':'Todo reclamado'));B.append(top);
  if(unc>0){const cb=txt('button','ybtn','Reclamar '+unc*5+' gemas');cb.id='besClaim';cb.dataset.n=unc;cb.style.width='100%';cb.style.marginBottom='8px';B.append(cb)}
  sec.forEach(([n,L])=>{B.append(txt('h3','fd',n+' ('+L.filter(x=>x[1]).length+'/'+L.length+')'));const g=el('div','colg');L.forEach(([k,ok])=>{const c=el('div','colc'+(ok?'':' no'));c.append(cvIcon(k,44,!ok));g.append(c)});B.append(g)})}

/* ---------- tienda (modo prueba) ---------- */
let shopTab='ofertas';
function openShop(t){shopTab=t||shopTab;const o=$('shop');o.hidden=false;document.querySelectorAll('#shTabs .pill').forEach(b=>b.classList.toggle('on',b.dataset.sh===shopTab));const B=$('shBody');B.textContent='';
  B.append(el('div','testnote','<b>Modo prueba:</b> no se cobra nada. En la app de Google Play estos botones abrirán el pago real.'));
  if(shopTab==='ofertas'){
    const w=el('div','offer');const done=G.shop.welcome;w.append(txt('div','otag','OFERTA ÚNICA'),txt('h3','fd','Pack de bienvenida'));const wl=el('div','ritems');[{t:'gems',v:1000},{t:'ten',v:1},{t:'skin',v:'oro'}].forEach(it=>{const [l,ic]=itemLabel(it),r=el('div','ri');r.style.animation='none';if(ic)r.append(el('span','',ic));r.append(txt('span','',l));wl.append(r)});w.append(wl);
    const wb=txt('button','big',done?'Comprado':'0,99 US$');wb.dataset.buy='welcome';wb.disabled=!!done;w.append(txt('div','oval','Valor x10'),wb);B.append(w);

    const wk=weekNum(),wDone=G.shop.mweek===wk,ww=el('div','offer mweek');ww.append(txt('div','otag','1 POR SEMANA'),txt('h3','fd','Pack mítico semanal'));const wl2=el('div','ritems');[{t:'mfr',v:30},{t:'gems',v:300}].forEach(it=>{const [l,ic]=itemLabel(it),r=el('div','ri');r.style.animation='none';r.append(el('span','',ic),txt('span','',l));wl2.append(r)});
    const wb2=txt('button','big',wDone?'Vuelve la próxima semana':'4,99 US$');wb2.dataset.buy='mweek';wb2.dataset.price='4,99';wb2.disabled=wDone;ww.append(wl2,wb2);B.append(ww);
    B.append(txt('h3','fd mfrh','Gemas'));
    const g=el('div','grid2');[[100,'0,99'],[550,'4,99'],[1200,'9,99'],[2600,'19,99']].forEach(([n,p],i)=>{const c=el('div','uc');c.append(el('div','hx',SV.cgem),txt('div','v',fmt(n)+' gemas'),txt('div','d',i?'+'+[0,10,20,30][i]+'% extra':'Paquete pequeño'));const b=txt('button','ubtn',p+' US$');b.dataset.buy='g'+n;b.dataset.price=p;c.append(b);g.append(c)});B.append(g);
    B.append(txt('h3','fd mfrh','Fragmentos míticos'));

    const g2=el('div','grid2');[[10,'1,99',''],[50,'7,99','+10% extra'],[160,'14,99','Despierta un mítico'],[350,'29,99','Mejor valor']].forEach(([n,p,x])=>{const c=el('div','uc');c.append(el('div','hx mfrx',SV.mfr),txt('div','v',n+' fragmentos'),txt('div','d',x||'Paquete pequeño'));const b=txt('button','ubtn',p+' US$');b.dataset.buy='m'+n;b.dataset.price=p;c.append(b);g2.append(c)});B.append(g2);
    {const ak=txt('button','gbtn shk','Ver aspectos ›');ak.dataset.sh='aspectos';B.append(ak)}
    B.append(txt('p','rsub','Los fragmentos también se ganan jugando: historia, jefe mundial, torre, pase y misiones.'));
  }else if(shopTab==='pase'){
    const lvl=Math.floor(G.bp.xp/100),p=G.bp.xp%100;const hd=el('div','bphd');hd.append(txt('b','fd','Pase de batalla · Nivel '+lvl+'/'+BPL));const br=el('div','bar'),bi=el('i');bi.style.width=(lvl>=BPL?100:p)+'%';br.append(bi);hd.append(br,txt('div','s','Ganas experiencia venciendo enemigos, oleadas, jefes e invocando. Se renueva cada mes.'));
    if(!G.bp.prem){const pb=txt('button','big','Pase premium · 4,99 US$');pb.dataset.buy='pass';hd.append(pb)}else hd.append(txt('div','chip r3','Premium activo'));B.append(hd);
    for(let l=1;l<=BPL;l++){const r=el('div','bprow'+(l<=lvl?' on':''));r.append(txt('b','bpl',l));[['f',bpFree(l)],['p',bpPrem(l)]].forEach(([k,it])=>{const got=(k==='f'?G.bp.fc:G.bp.pc).includes(l),[lab,ic]=itemLabel(it[0]);const c=el('button','bpc '+k+(got?' got':''));c.dataset.bp=k+l;c.disabled=got||l>lvl||(k==='p'&&!G.bp.prem);c.innerHTML=(ic||'')+'<span>'+lab.replace(' de oro','').replace('invocación x10 gratis','x10 gratis')+'</span>'+(k==='p'&&!G.bp.prem?'<i>🔒</i>':got?'<i>✓</i>':'');r.append(c)});B.append(r)}
  }else if(shopTab==='anuncios'){
    if(G.ads.day!==dayNum()){G.ads.day=dayNum();G.ads.n={}}
    ADS.forEach(([k,n,ic])=>{const c=el('div','mc');c.append(el('div','mi',SV.ad));const m=el('div','');m.append(txt('div','n',n),txt('div','s','Vistos hoy: '+(G.ads.n[k]||0)+'/5'+(k==='gold2'&&adx2()?' · activo '+Math.ceil((G.adGold-Date.now())/60000)+' min':'')));const b=txt('button','ubtn cl','Ver anuncio');b.dataset.ad=k;b.disabled=(G.ads.n[k]||0)>=5;c.append(m,b);B.append(c)});
  }else{
    const g=el('div','grid2');[['','Sin aspecto','#6b5a4c']].concat(Object.entries(SKINS).map(([k,v])=>[k,v[0],v[1]])).forEach(([k,n,col])=>{const own=!k||G.skins.includes(k),c=el('div','uc');const sw=el('div','skinprev');sw.style.setProperty('--c',col);sw.append(cvIcon(ids()[0]+'_'+formOf(G.lvl[ids()[0]]),56));c.append(sw,txt('div','n',n),txt('div','d',own?(G.skin===k?'Equipado':'Tuyo'):SKINS[k][2]));
      const b=txt('button','ubtn',G.skin===k?'Equipado':own?'Equipar':SKP[k]?'Comprar':'Bloqueado');b.dataset.skin=k;b.disabled=G.skin===k||(!own&&!SKP[k]);if(!own&&SKP[k]){b.innerHTML='';b.append(el('span','cost',SV.gem));b.lastChild.append(SKP[k])}c.append(b);g.append(c)});B.append(g)}}
const bpFree=l=>[l===15||l===30?{t:'mfr',v:10}:l%5===0?{t:'gems',v:50}:{t:'goldx',v:40*l}];
const bpPrem=l=>[l===30?{t:'skin',v:'sombra'}:l%10===0?{t:'ten',v:1}:(l===5||l===15||l===25)?{t:'mfr',v:10}:{t:'gems',v:30}];
let buyKey=null;
// La compra simulada se registra en el servidor para que el antitrampas cuente esas gemas; después se entrega igual que antes.
function buyTest(label,price,fn){const k=buyKey;popOpen('Compra de prueba',txt('p','rsub',label+' · '+price+' US$. Esto es una simulación: no se cobra nada. En Google Play aquí se abrirá el pago.'),[['Cancelar','ghost',null],['Simular compra','big',async()=>{
    let srv=false;if(online()&&k){const r=await api('POST','/s/'+ACC.srv+'/iap/test',{productId:k});if(r.s!==200&&r.s!==0){toast(r.j.message||'No se pudo registrar la compra',2400);return}srv=r.s===200}
    GEM_SRV=srv;try{fn()}finally{GEM_SRV=false}save();netPush()}]],'force')}
function watchAd(fn,force){const a=$('adv');a.hidden=false;let n=3;const t=$('advT');t.textContent=n;clearInterval(a._i);a._i=setInterval(()=>{n--;t.textContent=n;if(n<=0){clearInterval(a._i);a.hidden=true;fn()}},1000)}

/* ---------- UI por tick ---------- */
function metaUI(){if(!G)return;comboTick();
  const gl=$('goal');if(G.pro||G.mode){gl.hidden=true}else{gl.hidden=false;const nx=Math.ceil(G.wave/5)*5,left=nx-G.wave,done=4-left,bi=bossInfo(nx),gt=left?'Jefe en '+left:(bi.sup?'⚠ Supremo':'⚠ Jefe'),sp=gl.querySelector('span');if(sp.textContent!==gt)sp.textContent=gt;gl.classList.toggle('bw',!left);gl.querySelectorAll('i').forEach((s,i)=>s.classList.toggle('on',i<done||!left))}
  const itl=$('intel');if(itl){const tx=G.pro||G.mode||bossInfo(G.wave)||(phase==='battle'&&phaseT>4)?'':intelTxt(G.wave);itl.hidden=!tx;if(tx&&itl._t!==tx){itl._t=tx;itl.textContent='🔍 '+tx}}
  if(G.mode==='arena'&&ARENA&&ARENA.opp){$('stTitle').textContent='Arena · '+Math.max(0,Math.ceil(arT))+' s';$('stKc').textContent='vs '+ARENA.opp.name}
  if(G.mode==='wb'){$('stTitle').textContent='Jefe mundial · '+Math.max(0,Math.ceil(wbT))+' s';$('stKc').textContent='Daño: '+fmt(wbDmg)}
  else if(G.mode==='tower')$('stTitle').textContent='Torre infinita · Piso '+G.tw.f;
  else if(G.pro)$('stTitle').textContent='Prólogo · La última batalla';
  $('offerBtn').hidden=!!G.pro;if(G.pro)$('guide').hidden=true;
  const d=(k,v)=>{const e=$('sd-'+k);if(e)e.hidden=!v};const lvl=Math.floor(G.bp.xp/100);
  d('cal',G.cal.last!==dayNum()&&G.tut>=2);d('r7',R7.some((r,i)=>!G.r7.c.includes(i)&&i+1<=dayNum()-G.r7.start+1&&r[1]()));d('shop',!G.shop.welcome||Array.from({length:lvl},(_,i)=>i+1).some(l=>!G.bp.fc.includes(l)));d('chal',unl('tower')&&(G.wb.day!==dayNum()||G.wb.tries>0));
  tutTick()}
function metaSheet(H,Bd){
  if(tab==='army'){const ln=lostN();if(ln){const rb=el('div','lostbar');const bt=txt('button','ubtn evo','');bt.id='refillBtn';rb.append(txt('span','','⚔ '+ln+' bajas'),bt);Bd.prepend(rb);sheetUpd.push(()=>{const ok=phase!=='battle';bt.disabled=!ok||!lostN();bt.textContent=ok?'Reponer ('+fmt(refillCost())+' oro)':'Tras el jefe';})}
    if(armySub!=='tropas'||armySel>=0)Bd.querySelector('.lostbar')?.remove()}
  if(tab==='heroes'){Bd.append(txt('h3','fd','Vínculos de héroes'));Bd.lastChild.style.margin='10px 0 6px';(SYN[G.fac]||[]).forEach(s=>{const on=G.team.includes(s[0])&&G.team.includes(s[1]);const r=el('div','syn'+(on?' on':''));r.append(cvIcon('h_'+s[0],32,!G.heroes[s[0]]),cvIcon('h_'+s[1],32,!G.heroes[s[1]]));const m=el('div','');m.append(txt('b','',s[2]),txt('div','s',s[3]+(on?' · ACTIVA':' · equipa a ambos')));r.append(m);Bd.append(r)})}
  if(tab==='eco'){const p=H.querySelector('.pills');if(p&&!p.querySelector('[data-rs="ren"]')){const b=txt('button','pill'+(reinoSub==='ren'?' on':''),'Renacer');b.dataset.rs='ren';p.append(b)}}}
function metaClick(b){
  if(G.pro&&(b.dataset.nav||b.id==='menuBtn'||b.id==='profBtn'||b.closest('#hub')||b.id==='offerBtn'||b.id==='hubBtn')){toast('Primero termina la batalla del prólogo.',1500);return true}
  if(b.dataset.pop!==undefined){const fn=popCb[b.dataset.pop];popClose();if(fn)fn();refreshUI();return true}
  if(b.dataset.field){const id=b.dataset.field;if(G.off[id])delete G.off[id];else{const on=ids().filter(x=>!G.off[x]&&G.own[x]>0).length;if(on<=1){toast('Debe quedar al menos una tropa en el campo',1800);return true}G.off[id]=1}if(phase==='march'){units=units.filter(u=>u.side===1);deploy()}else toast(G.off[id]?'Pasará a la reserva en la próxima oleada':'Entrará al campo en la próxima oleada',1800);renderSheet();save();return true}
  if(b.dataset.chap!==undefined){$('menu').hidden=true;const i=+b.dataset.chap;if(i<0)story(['El dragón cae.','Pero en el silencio de la victoria, una figura sin rostro aparece sobre la colina.','Alza una corona negra. Tus soldados se desvanecen como humo, uno tras otro.','Despiertas entre cenizas con solo seis guerreros a tu lado.'],'Cerrar',null,null,{scene:{z:0,v:1,fx:'ash'},title:['PRÓLOGO','La corona negra']});else playChapter(i,null);return true}
  if(b.id==='gX'){skipSummon();$('gacha').hidden=true;cancelAnimationFrame(GX.raf);buildHUD();renderSheet();return true}
  if(b.dataset.msel!==undefined){mythSel=+b.dataset.msel;mythPop();return true}
  if(b.id==='mythBtn'){mythAct();return true}
  if(b.id==='mythShop'){$('pop').hidden=true;openShop('ofertas');setTimeout(()=>{const h=document.querySelector('.mfrh');if(h)h.scrollIntoView({block:'start'})},50);return true}
  if(b.dataset.pk==='m'){mythPop();return true}
  if(b.id==='histBtn'){histPop();return true}
  if(b.id==='gAgain'){if(!lastPull)return true;$('gacha').hidden=true;cancelAnimationFrame(GX.raf);pull(lastPull[0],lastPull[1]);buildHUD();return true}
  if(b.id==='sbCal'){calendarPop();return true}if(b.id==='sbR7'){r7Pop();return true}if(b.id==='sbEco'){openTab(tab==='eco'?null:'eco');return true}if(b.id==='sbMis'){openTab(tab==='missions'?null:'missions');return true}if(b.id==='sbRank'){rankPop('power');return true}if(b.id==='sbShop'){openShop();return true}if(b.id==='sbPass'){openShop('pase');return true}
  if(b.dataset.arena!==undefined){arenaFight(+b.dataset.arena);return true}
  if(b.id==='arRef'){ARENA=null;renderSheet();return true}
  if(b.id==='arRank'){rankPop('arena');return true}
  if(b.dataset.rk){rankPop(b.dataset.rk);return true}
  if(b.dataset.mode){if(b.dataset.mode==='wb'){if(G.wb.tries<=0)return true;G.wb.tries--}startMode(b.dataset.mode);return true}
  if(b.dataset.r7!==undefined){const i=+b.dataset.r7;if(G.r7.c.includes(i)||!R7[i][1]())return true;G.r7.c.push(i);rewardPop('Ruta · Día '+(i+1),R7[i][2].map(x=>Object.assign({},x)));return true}
  if(b.id==='refillBtn'){if(phase==='battle')return true;if(G.gold>=refillCost())refill(true);else refill(false);if(phase==='march'){units=units.filter(u=>u.side===1);deploy()}renderSheet();return true}
  if(b.dataset.arb){if(arbBuy(b.dataset.arb)){sfx('rise',{vol:.6});toast(ARB[b.dataset.arb][1]+' · nivel '+al(b.dataset.arb),1400);buildHUD();renderSheet()}return true}
  if(b.id==='rebBtn'){if(!b.dataset.c){b.dataset.c='1';b.textContent='¿Seguro? Toca otra vez';return true}rebirth();return true}
  if(b.id==='besClaim'){const n=+b.dataset.n||0;G.besC+=n;gainGems(n*5);sfx('gem',{vol:.8});toast('+'+n*5+' gemas de la colección',1800);openMenu('coleccion');save();return true}
  if(b.dataset.form){G.form=b.dataset.form;if(phase==='march'){units=units.filter(u=>u.side===1);deploy()}renderSheet();save();return true}
  if(b.dataset.fuse!==undefined){fuse(+b.dataset.fuse);return true}
  if(b.dataset.buyt!==undefined){const n=buyTroop(+b.dataset.buyt,+(b.dataset.n||1));if(n){sfx('coins',{vol:.6});toast('+'+n+' tropa'+(n>1?'s':''),1000)}else toast(totalOwn()>=cap()?'Cuartel lleno':'Te falta oro',1400);renderSheet();refreshUI();return true}
  if(b.dataset.sh){openShop(b.dataset.sh);return true}if(b.id==='shClose'){$('shop').hidden=true;return true}
  if(b.dataset.buy){const k=b.dataset.buy;buyKey=k;if(k==='welcome')buyTest('Pack de bienvenida','0,99',()=>{G.shop.welcome=1;$('shop').hidden=true;rewardPop('¡Pack de bienvenida!',[{t:'gems',v:1000},{t:'ten',v:1},{t:'skin',v:'oro'}])});
    else if(k==='pass')buyTest('Pase premium','4,99',()=>{G.bp.prem=true;save();openShop('pase');rewardPop('¡Pase premium activado!',[{t:'text',v:'Reclama las recompensas premium de cada nivel'}],{nogrant:true,nochest:true})});
    else if(k==='mweek')buyTest('Pack mítico semanal','4,99',()=>{G.shop.mweek=weekNum();rewardPop('¡Pack mítico!',[{t:'mfr',v:30},{t:'gems',v:300}]);openShop('ofertas')});
    else if(k[0]==='m'){const n=+k.slice(1);buyTest(n+' fragmentos míticos',b.dataset.price,()=>{rewardPop('Compra completada',[{t:'mfr',v:n}],{nochest:true})})}
    else{const n=+k.slice(1);buyTest(fmt(n)+' gemas',b.dataset.price,()=>{rewardPop('Compra completada',[{t:'gems',v:n}],{nochest:true})})}return true}
  if(b.dataset.bp){const k=b.dataset.bp[0],l=+b.dataset.bp.slice(1),L=k==='f'?G.bp.fc:G.bp.pc;if(L.includes(l))return true;L.push(l);const it=(k==='f'?bpFree:bpPrem)(l).map(x=>Object.assign({},x));rewardPop('Pase · Nivel '+l,it,{nochest:true});openShop('pase');return true}
  if(b.dataset.ad){const k=b.dataset.ad,fromPortal=!!b.closest('#sheet');if((G.ads.n[k]||0)>=5)return true;watchAd(()=>{G.ads.n[k]=(G.ads.n[k]||0)+1;if(k==='gold2'){G.adGold=Math.max(Date.now(),G.adGold)+30*60000;rewardPop('¡Oro x2!',[{t:'text',v:'Todo el oro que ganes vale doble por 30 minutos'}],{nogrant:true,nochest:true})}else if(k==='gems')rewardPop('Recompensa',[{t:'gems',v:30}],{nochest:true});else{$('shop').hidden=true;gainGems(pullCost('h',1));pull('h',1)}if(!fromPortal)openShop('anuncios');else renderSheet();save()});return true}
  if(b.dataset.skin!==undefined){const k=b.dataset.skin;if(k&&!G.skins.includes(k)){if(!SKP[k]||G.gems<SKP[k]){toast('Te faltan gemas',1500);return true}if(online()){skinBuy(k);return true}G.gems-=SKP[k];G.skins.push(k);sfx('gem',{vol:.8})}G.skin=k;save();openShop('aspectos');return true}
  return false}

(function(){const s=[['sbShop','shop'],['sbPass','pass'],['sbCal','cal'],['sbR7','flag'],['sbEco','castle'],['sbMis','scroll'],['sbRank','trophy'],['hbCol','chest'],['hbProf','helm'],['hbCfg','gear']];s.forEach(([id,k])=>{const e=document.querySelector('#'+id+' .si');if(e)e.innerHTML=SV[k]});
  const rep=(sel,html)=>{const e=document.querySelector(sel);if(e)e.outerHTML=html};rep('#curGold svg',SV.coin);rep('#curGems svg',SV.gem);rep('#offerBtn .gift svg',SV.offer);rep('#hubBtn svg',SV.menu);rep('#bossI svg',SV.boss);
  const h=document.querySelector('#hand .hf');if(h)h.style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(SV.hand.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))+'")'})();

/* ---------- bajas y refuerzos ---------- */
const lostOf=id=>G&&G.lost?Math.min(G.lost[id]||0,G.own[id]||0):0;
const lostN=()=>G?ids().reduce((a,id)=>a+lostOf(id),0):0;
const refUnit=i=>Math.round(TIERS[i].cost*.6*(1+G.lvl[ids()[i]]*.2));
const refillCost=()=>ids().reduce((a,id,i)=>a+lostOf(id)*refUnit(i),0);
function refill(all){let spent=0,n=0;const order=ids().map((id,i)=>i).sort((a,b)=>refUnit(a)-refUnit(b));
  for(const i of order){const id=ids()[i];while(lostOf(id)>0){const c=refUnit(i);if(!all&&G.gold<c)break;if(all)0;else G.gold-=c;spent+=c;n++;G.lost[id]--}}
  if(all)G.gold=Math.max(0,G.gold-spent);Object.keys(G.lost).forEach(k=>{if(G.lost[k]<=0)delete G.lost[k]});save();return n}
function refillPop(lose){const box=el('div','');const g=el('div','colg');ids().forEach((id,i)=>{const n=lostOf(id);if(!n)return;const c=el('div','colc lostc');c.append(cvIcon(id+'_'+formOf(G.lvl[id]),44),txt('b','','x'+n));g.append(c)});
  const cost=refillCost(),can=G.gold>=cost;box.append(txt('p','rsub',(lose?'Tu ejército fue derrotado. ':'')+lostN()+' tropas cayeron en combate. Puedes reponerlas ahora, antes de la siguiente oleada.'),g);
  const cl=el('div','rw',SV.coin+' Costo: '+fmt(cost)+(can?'':' · tienes '+fmt(G.gold)));cl.style.justifyContent='center';box.append(cl);
  const go=()=>{if(phase==='pause'){units=units.filter(u=>u.side===0&&!u.dead);startMarch()}};
  const btns=[['Seguir así','gbtn',go]];
  if(can)btns.push(['Reponer todo','big',()=>{const n=refill(true);sfx('coins',{vol:.8});toast('Refuerzos: +'+n+' tropas',1800);go()}]);
  else{btns.push(['Reponer lo que alcance','big',()=>{const n=refill(false);toast(n?'Refuerzos: +'+n+' tropas':'No alcanza el oro',1800);go()}]);btns.push(['Gratis con anuncio','ghost',()=>watchAd(()=>{const n=lostN();G.lost={};save();toast('Refuerzos: +'+n+' tropas',1800);go()})])}
  popOpen('Bajas de la batalla',box,btns)}
function afterBattle(lose){if(G.pro||G.mode||!lostN())return;
  if(G.auto){const n=refill(G.gold>=refillCost());if(n)toast('Refuerzos automáticos: +'+n+' tropas',1800);if(!lostN()||!lose)return}
  else if(!lose&&!waveBoss&&lostN()<cap()*.2)return;
  phase='pause';setTimeout(()=>refillPop(lose),lose?1500:1200)}
function onLose(){if(G.pro||G.mode)return;const avail=ids().reduce((a,id)=>a+G.own[id]-lostOf(id),0);
  if(avail<6&&G.gold<refillCost()){const n=Math.ceil(lostN()/2);let k=n;ids().forEach(id=>{while(k>0&&lostOf(id)>0){G.lost[id]--;k--}});setTimeout(()=>toast('Algunos heridos se recuperaron: +'+n+' tropas gratis',2600),1600)}
  afterBattle(true)}

/* ---------- rasgos únicos por tropa ---------- */
const TRAITS={
 soldado:['wall','Muro de escudos','Recibe 18% menos daño'],lancero:['giant','Cazagigantes','+70% daño a jefes y criaturas grandes'],arquera:['double','Disparo doble','30% de lanzar una flecha extra'],
 barbaro:['rage','Furia','+60% ataque con menos de la mitad de vida'],mago:['area','Explosión arcana','Su magia cubre 35% más área'],ballestero:['crit','Tiro certero','+17% de golpe crítico'],
 clerigo:['bless','Bendición','Cura 30% más'],caballero:['block','Bloqueo','25% de bloquear un golpe por completo'],paladin:['aura','Aura sagrada','Cura 2% de vida por segundo a los aliados cercanos'],
 goblin:['dodge','Escurridizo','22% de esquivar ataques'],orco:['rage','Furia orca','+60% ataque con menos de la mitad de vida'],esqueleto:['undead','No-muerto','35% de levantarse al caer (una vez)'],
 lobo:['pack','Manada','+6% ataque por cada lobo cercano (máx. +36%)'],chaman:['area','Fuego brujo','Su magia cubre 35% más área'],lagarto:['poison','Veneno','Sus golpes envenenan (daño extra en 3 s)'],
 vampira:['leech','Robo de vida','Se cura 40% del daño que hace'],troll:['regen','Regeneración','Recupera 3% de vida por segundo'],minotauro:['charge','Embestida','Su primer golpe hace triple daño']};
const TCOL={wall:'#9fd0ff',giant:'#ffb04a',double:'#bfffbf',rage:'#ff5a3a',area:'#c890ff',crit:'#ffd24a',bless:'#fff6a0',block:'#9fd0ff',aura:'#ffe58a',dodge:'#ffffff',undead:'#c89aff',pack:'#d8c3a0',poison:'#7aff5a',leech:'#ff3a5a',regen:'#7ee08a',charge:'#ff8a2a'};
function applyTrait(u){const T=TRAITS[u.id];if(!T)return;u.trait=T[0];if(u.trait==='area')u.splash=(u.splash||0)*1.35;if(u.trait==='bless')u.heal*=1.3}
function traitDef(t){if(t.trait==='dodge'&&Math.random()<.22){if(Math.random()<.3)texts.push({x:t.x,y:t.y-34*t.s,txt:'¡Esquiva!',col:'#fff',t:0});return true}
  if(t.trait==='block'&&Math.random()<.25){if(Math.random()<.3){texts.push({x:t.x,y:t.y-34*t.s,txt:'¡Bloqueo!',col:'#9fd0ff',t:0});sfx('metal',{chance:.3,vol:.4,x:t.x})}return true}return false}
function traitAtk(s,t,d){const T=s.trait;
  if(T==='giant'&&(t.boss||t.s>1.25))d*=1.7;
  else if(T==='rage'&&s.hp<s.max*.5){d*=1.6;if(!s.raged){s.raged=1;texts.push({x:s.x,y:s.y-40*s.s,txt:'¡FURIA!',col:'#ff5a3a',t:0})}}
  else if(T==='pack')d*=1+Math.min(.36,(s.packN||0)*.06);
  else if(T==='charge'&&!s.charged){s.charged=1;d*=3;texts.push({x:t.x,y:t.y-44*t.s,txt:'¡Embestida!',col:'#ff8a2a',t:0});camShake(1.5)}
  else if(T==='leech'){s.hp=Math.min(s.max,s.hp+d*.4);if(Math.random()<.15)pAdd(s.x,s.y-20,0,-40,.6,'#ff3a5a',2,0,0)}
  else if(T==='poison'&&!t.boss){t.psn=3;t.psd=d*.12}
  return d}
function traitTick(u,dt){u.tt=(u.tt||0)+dt;
  if(u.psn>0){u.psn-=dt;u.hp-=u.psd*dt*2;if(Math.random()<dt*4)pAdd(u.x+(Math.random()-.5)*10,u.y-14,0,-30,.5,'#7aff5a',2,0,0);if(u.hp<=0&&!u.dead){u.hp=1;damage(u,2)}}
  if(u.tt<1)return;u.tt=0;
  if(u.trait==='regen'&&u.hp<u.max){u.hp=Math.min(u.max,u.hp+u.max*.03);if(Math.random()<.4)texts.push({x:u.x,y:u.y-30*u.s,txt:'+',col:'#7ee08a',t:0})}
  else if(u.trait==='aura'){for(const o of units)if(o.side===u.side&&!o.dead&&o.hp<o.max&&Math.abs(o.x-u.x)<60&&Math.abs(o.y-u.y)<60)o.hp=Math.min(o.max,o.hp+o.max*.02)}
  else if(u.trait==='pack'){let n=0;for(const o of units)if(o!==u&&o.side===u.side&&!o.dead&&o.id===u.id&&Math.abs(o.x-u.x)<70&&Math.abs(o.y-u.y)<70)n++;u.packN=n}}

/* ---------- portal de invocación (rediseño) ---------- */
let lastPull=null;
const weekNum=()=>Math.floor((dayNum()+3)/7);
function featHero(){const L=HEROES[G.fac].filter(h=>h[3]===2);return L[weekNum()%L.length]}
function pullCostK(k,n){return pullCost(k==='f'?'h':k,n)}
function freeTenOK(k,n){return n===10&&(k==='h'||k==='f')&&(G.tut===2||G.freeTen>0)}
function renderPortal(H,Bd){if(pk!=='f'&&pk!=='h'&&pk!=='t')pk='h';if(G.tut===2&&pk==='f')pk='h';
  H.append(txt('h2','','Invocar'));const hb=el('div','phbtns');const hs=txt('button','prob','Historial');hs.id='histBtn';const pr=txt('button','prob',showOdds?'Ocultar':'Probabilidades');pr.id='probBtn';hb.append(hs,pr);H.append(hb);
  const fh=featHero(),tabs=el('div','ptabs3');[['f','Destacado','h_'+fh[0]],['h','Héroes','h_'+HEROES[G.fac].find(h=>h[3]===3)[0]],['t','Reclutas',ids()[7]+'_'+formOf(G.lvl[ids()[7]])],['m','Mítico',null]].forEach(([k,l,ic])=>{const b=el('button','ptab3 k'+k+(pk===k?' on':''));b.dataset.pk=k;if(ic)b.append(cvIcon(ic,34));else b.append(el('span','mtab',SV.mfr));b.append(txt('span','',l));if(k==='f')b.append(txt('i','ptag','x2'));tabs.append(b)});Bd.append(tabs);
  const ban=el('div','pbanner b'+pk);const pc=document.createElement('canvas');pc.id='portalCv';ban.append(pc);
  const capE=el('div','pcap');if(pk==='f'){capE.append(txt('b','',fh[1]+' '+fh[2]),txt('span','','Héroe épico destacado · cambia cada semana'),txt('small','','50% de los épicos será '+fh[1]+'. Si no sale, el próximo épico es garantizado.'))}
  else if(pk==='h'){capE.append(txt('b','','Portal de héroes'),txt('span','','Todos los héroes de tu bando'),txt('small','','Gratis 1 vez al día'))}
  else{capE.append(txt('b','','Portal de reclutas'),txt('span','','Tropas para tu ejército · se paga con oro'),txt('small','','Cada tropa da +1 ficha de evolución · gratis 1 vez al día'))}
  ban.append(capE);Bd.append(ban);
  const pity=el('div','pity');const pl=txt('div','pl',''),pb=el('div','pbar'),pi=el('i');pb.append(pi);pity.append(pl,pb);const pl2=txt('div','pl2','');pity.append(pl2);Bd.append(pity);
  if(showOdds){const O=oddsFor(pk==='t'?'t':'h'),od=el('div','odds');const names=r=>pk==='t'?FAC[G.fac].ids.filter((x,i)=>TRAR[i]===r).map(x=>FAC[G.fac].names[FAC[G.fac].ids.indexOf(x)][0]).join(', '):HEROES[G.fac].filter(h=>h[3]===r).map(h=>h[1]+(pk==='f'&&h[0]===fh[0]?' ★':'')).join(', ');
    O.forEach((o,r)=>{od.append(txt('b','r'+r,RAR[r]+' '+o+'%'),txt('span','',names(r)))});Bd.append(od);
    if(pk!=='t'){const base=O[3]/100,cons=1/(((1-Math.pow(1-base,PITY))/base));Bd.append(txt('p','s','Probabilidad real de legendario contando la garantía: '+(cons*100).toFixed(2)+'% (uno cada '+Math.round(1/cons)+' en promedio). La garantía se mantiene entre Destacado y Héroes.'))}}
  const btns=el('div','pbtns');const fr=el('button','pb free');fr.dataset.pull=pk;fr.dataset.n=0;const b1=el('button','pb one');b1.dataset.pull=pk;b1.dataset.n=1;const b10=el('button','pb ten');b10.dataset.pull=pk;b10.dataset.n=10;const ad=el('button','pb adb');ad.dataset.ad='pull';btns.append(fr,ad,b1,b10);Bd.append(btns);
  sheetUpd.push(()=>{const k=pk==='t'?'t':'h',p=G.sl[k]||0,L=slv(k);
    if(k==='h'){const left=PITY-G.pity;pl.innerHTML='Legendario garantizado en <b>'+left+'</b> invocaciones';pi.style.width=(G.pity/PITY*100)+'%';pl2.textContent='Nivel de invocación '+L+(L<10?' · '+(p%40)+'/40 para subir (mejora las probabilidades)':' · máximo')+(pk==='f'?(G.fg?' · Próximo épico: ¡destacado garantizado!':' · 50/50 activo'):'')}
    else{pl.innerHTML='Nivel de reclutas <b>'+L+'</b>';pi.style.width=(L>=10?100:(p%40)/40*100)+'%';pl2.textContent='Tropas '+totalOwn()+'/'+cap()+' · las nuevas llegan con el nivel actual de su tipo'}
    const today=new Date().toDateString(),cur=k==='h'?SV.gem:SV.coin,have=k==='h'?G.gems:G.gold;
    {if(G.ads.day!==dayNum()){G.ads.day=dayNum();G.ads.n={}}const an=G.ads.n.pull||0;ad.hidden=k!=='h';ad.innerHTML='▶ Anuncio<small>'+(5-an)+'/5 hoy</small>';ad.disabled=an>=5}
    fr.hidden=pk==='f';fr.innerHTML='Gratis<small>'+(G.free[k]===today?'Mañana':'1 hoy')+'</small>';fr.disabled=G.free[k]===today;
    [[b1,1],[b10,10]].forEach(([b,n])=>{if(freeTenOK(pk,n)){b.disabled=false;b.innerHTML='x10<small>¡GRATIS!</small>';return}const c=pullCostK(pk,n);b.innerHTML='x'+n+(n===10?' <em>-10%</em>':'')+'<small class="cost">'+cur+fmt(c)+'</small>';b.disabled=have<c})})}
function againBtn(){const b=$('gAgain');if(!lastPull){b.hidden=true;return}const [k,n]=lastPull,kk=k==='t'?'t':'h',c=pullCostK(k,n),have=kk==='h'?G.gems:G.gold;b.hidden=false;b.disabled=have<c&&!freeTenOK(k,n);b.innerHTML='Otra vez x'+n+' <span class="cost">'+(kk==='h'?SV.gem:SV.coin)+fmt(c)+'</span>'}
function histPop(){const b=el('div','hist');const H=G.hist||[];if(!H.length)b.append(txt('p','rsub','Aún no hay invocaciones.'));H.forEach(([n,r,src])=>{const row=el('div','hrow');row.append(txt('b','r'+r,n),txt('span','',RAR[r]+' · '+src));b.append(row)});popOpen('Historial (últimas 40)',b,[['Cerrar','ghost',null]],'force')}

/* ---------- historia principal ---------- */
const CHAP=[
 ['Capítulo I','Ceniza y arena',1,{a:1,fx:'ash'},['Tras semanas de marcha, {L} cruza el Desierto de Ámbar.','En las dunas encuentran los restos de una caravana. Ninguna herida de espada: a los cuerpos les arrancaron la sombra.','Un superviviente susurra un nombre antes de morir: Vorthak, el Rey Sin Rostro.','El hechicero que te maldijo no buscaba tu derrota. Buscaba tu ejército.']],
 ['Capítulo II','Los que no descansan',2,{a:1,v:1,fx:'ash'},['En el Cementerio Olvidado, las tumbas están abiertas desde dentro.','Entre los muertos que se levantan reconoces los estandartes de {L}.','Vorthak no destruyó a tus soldados: los guarda, uno por uno, dentro de su corona de sombras.','Cada victoria tuya libera a algunos. Cada derrota le entrega más.']],
 ['Capítulo III','El juramento helado',3,{a:1,fx:'snow'},['La Tundra guarda el último santuario de los Guardianes del Sello.','Una guardiana anciana te muestra el mural: cinco coronas encadenaron a Vorthak hace mil años.','Cuatro ya fueron robadas. La quinta late bajo el volcán.','«Si él la toma, ya no necesitará ejércitos», dice. «Será uno con todos ellos.»']],
 ['Capítulo IV','Fauces de fuego',4,{a:1,v:1,fx:'ember'},['Las Fauces del Volcán arden con una luz que no da calor.','Vorthak te espera en el puente de basalto. Donde debería estar su rostro solo hay un vacío que refleja a tus caídos.','«¿Vienes a recuperar lo que perdiste? Mira bien. Ellos ya me eligieron a mí.»','{L} no retrocede. Por primera vez, el Rey Sin Rostro da un paso atrás.']],
 ['Capítulo V','La quinta corona',4,{a:1,fx:'ember'},['La quinta corona se quiebra entre tus manos y la maldición se rompe.','Miles de sombras regresan a sus cuerpos. Tus soldados perdidos marchan de nuevo a tu lado.','Vorthak se desvanece, pero su voz queda en el viento: «Las coronas siempre vuelven a buscar dueño».','La guerra terminó. La leyenda de {L} apenas empieza.']]];
function chapLines(c){const L=G.fac==='humanos'?'la legión':'la Horda';return c[4].map(x=>x.replace('{L}',L).replace(/^la /,'La '))}
function playChapter(i,after,rw){const c=CHAP[i];if(!c)return;if(rw){const a0=after;after=()=>{rewardPop(c[0]+' completado',[{t:'mfr',v:20},{t:'gems',v:200}]);a0&&a0()}}sfx('rise',{vol:.8});if(typeof jingle==='function')jingle('legend');
  story(chapLines(c),'Continuar',after,null,{scene:Object.assign({z:c[2]},c[3]),title:[c[0].toUpperCase(),c[1]]})}
function checkChapter(w){if(G.pro||G.mode||w%20!==0)return false;const n=w/20;if(n>CHAP.length||n<=(G.chap||0))return false;G.chap=n;save();
  setTimeout(()=>playChapter(n-1,()=>setTimeout(()=>{if(phase==='pause'&&$('pop').hidden){units=units.filter(u=>u.side===0&&!u.dead);startMarch()}},700),true),1600);return true}
function chaptersBox(){const b=el('div','');b.append(txt('h3','fd','Historia'));b.lastChild.style.margin='10px 0 6px';const g=el('div','chaps');
  const p=txt('button','gbtn','Prólogo');p.dataset.chap='-1';g.append(p);CHAP.forEach((c,i)=>{const ok=(G.chap||0)>i,bt=txt('button','gbtn',ok?c[0]+': '+c[1]:c[0]+' · oleada '+(i+1)*20);bt.dataset.chap=i;bt.disabled=!ok;g.append(bt)});b.append(g);return b}

/* ---------- efectos gigantes de habilidades de héroe ---------- */
let BIG=[],dimT=0;
const RSC=r=>[1,1.25,1.6,2.1,2.5][r||0];
function bigFx(type,x,y,o){BIG.push(Object.assign({type,x,y,t:0,life:1,k:1,hit:false},o||{}))}
function skyY(){return (cam.vy||cam.y)-WH/(2*cam.z)-40}
function stepBig(dt){dimT=Math.max(0,dimT-dt);for(const b of BIG){b.t+=dt;
  if(b.type==='meteor'){const p=Math.min(1,b.t/b.dur);b.cx=b.x0+(b.x-b.x0)*p*p;b.cy=b.y0+(b.y-b.y0)*p*p;if(Math.random()<.9)for(let i=0;i<3;i++)pAdd(b.cx+(Math.random()-.5)*20*b.k,b.cy+(Math.random()-.5)*20*b.k,(Math.random()-.5)*40,-30-Math.random()*40,.5+Math.random()*.4,['#ff8a2a','#ffd24a','#ff4a1a','#a05aff'][i%4],3*b.k,0,0);
    if(p>=1&&!b.hit){b.hit=true;b.t=b.life;impactBig(b.x,b.y,b.k,'#ff8a2a');b.onHit&&b.onHit()}}
  else if(b.type==='sword'){const p=Math.min(1,b.t/b.dur);b.cy=b.y0+(b.y-b.y0)*p*p*p;if(p>=1&&!b.hit){b.hit=true;impactBig(b.x,b.y,b.k*1.4,'#fff6c0');b.onHit&&b.onHit()}}
  else if(b.type==='sheet'){if(!b.hit&&b.t*b.fps>=b.hitF){b.hit=true;impactBig(b.x,b.y,b.k*.8,b.col,1);b.onHit&&b.onHit()}}
  else if(b.type==='arrows'){for(const a of b.list){if(!a.done&&b.t>=a.d+a.f){a.done=1;pAdd(a.x,a.y,0,-20,.4,'#d8c3a0',4,0,0);if(Math.random()<.3)fx('impact',a.x,a.y-6,{s:.6})}}}}
  BIG=BIG.filter(b=>b.t<b.life+(b.type==='sword'&&b.hit?.6:0))}
function sheetFx(img,x,y,k,hitF,onHit,col){bigFx('sheet',x,y,{img,fps:11,n:15,life:15/11,k,hitF,onHit,col});sfx('rise',{vol:.9})}
function impactBig(x,y,k,col,nb){flash();camShake(10+k*3);sfx('fire2',{vol:1});sfx('hit3',{vol:1});
  bigFx('ring',x,y,{life:.7,R:150*k,col});bigFx('ring',x,y,{life:.5,R:90*k,col:'#ffffff'});if(!nb)fx('boom',x,y-20,{s:1.6*k,force:true});
  for(let i=0;i<70*k;i++){const a=-Math.PI*Math.random(),s=100+Math.random()*260*k;pAdd(x,y-10,Math.cos(a)*s,Math.sin(a)*s,.8+Math.random()*.6,i%3?col:'#5a4030',2+Math.random()*3*k,420,0)}}
function armyBox(){const m=units.filter(o=>o.side===0&&!o.dead);if(!m.length)return null;const cx=m.reduce((a,o)=>a+o.x,0)/m.length,cy=m.reduce((a,o)=>a+o.y,0)/m.length;const sx=Math.sqrt(m.reduce((a,o)=>a+(o.x-cx)**2,0)/m.length),sy=Math.sqrt(m.reduce((a,o)=>a+(o.y-cy)**2,0)/m.length);return{cx,cy,rx:Math.min(200,sx*1.8+45),ry:Math.min(170,sy*1.8+35)}}
const HFX={morgana:{row:0,at:'army',an:'mid',sc:2.3},kiri:{row:1,at:'hero',an:'left',sc:2.6},nell:{row:2,at:'foes',an:'bot',sc:2},huesos:{row:3,at:'foes3',an:'mid',sc:1.5},
 gorrak:{row:4,at:'hero',an:'mid',sc:2.2},lumi:{row:5,at:'army',an:'bot',sc:2.3},asterion:{row:6,at:'foes',an:'bot',sc:2.2,hit:3},
 tinta:{img:'fx_tinta',fw:300,fh:220,cols:8,row:0,at:'hero',an:'left',sc:2.2},pip:{img:'fx_pip',fw:220,fh:377,row:0,at:'foes',an:'bot',sc:1.5,hit:1},novia:{img:'fx_novia',fw:220,fh:331,row:0,at:'army',an:'bot',sc:1.6}};
function heroSpectacle(u,T,foes,onHit){const k=RSC(u.rar);dimT=1.1;
  if(T==='inkline'){// la tinta se dibuja a lo largo de la fila que golpea, del héroe al enemigo más lejano
    const ln=inkRow(u,foes),far=ln.length?Math.max(...ln.map(o=>Math.abs(o.x-u.x))):160,sp=Math.min(WW*.9,Math.max(140,far+40)),cx=u.x+(u.dir===1?-1:1)*(sp/2+10);sfx('rise',{vol:.9});
    bigFx('sheet',cx,u.y,{img:'fx_tinta',fw:300,fh:220,cols:8,row:0,n:8,fps:10,life:8/10,k,an:'span',asp:1,w:sp,flip:u.dir===1,hitF:5,onHit,col:'#ffe28a'});return}
  const H2=HFX[u.hid];if(H2){const fc2=foes.length?{x:foes.reduce((a,o)=>a+o.x,0)/foes.length,y:foes.reduce((a,o)=>a+o.y,0)/foes.length}:{x:u.x+120,y:u.y},ab=armyBox();
    const base={img:H2.img||'fx_hero2',fw:H2.fw||214,fh:H2.fh||103,cols:6,row:H2.row,n:6,fps:7,life:6/7,k,sc:H2.sc,an:H2.an};sfx('rise',{vol:.9});
    const put=(x,y,o)=>bigFx('sheet',x,y,Object.assign({},base,o||{}));
    if(H2.at==='army')put(ab?ab.cx:u.x,ab?ab.cy:u.y);
    else if(H2.at==='hero')put(u.x+(u.dir===1?-14:14),u.y-16*u.s,{flip:u.dir===1});
    else if(H2.at==='foes3'){const L=foes.slice().sort(()=>Math.random()-.5).slice(0,3);(L.length?L:[fc2]).forEach((o,i)=>setTimeout(()=>put(o.x,o.y-10),i*160))}
    else put(fc2.x,fc2.y,H2.hit!=null?{hitF:H2.hit,onHit,col:'#fff2a0'}:{});
    if(onHit&&H2.hit==null)onHit();return}
  const fc=foes.length?{x:foes.reduce((a,o)=>a+o.x,0)/foes.length,y:foes.reduce((a,o)=>a+o.y,0)/foes.length}:{x:u.x+120,y:u.y};
  if(T==='storm'){sheetFx('fx_meteor',fc.x,fc.y,k,6,onHit,'#ff8a2a')}
  else if(T==='judge'){if(u.hid==='vorthak')sheetFx('fx_crown',fc.x,fc.y,k,5,onHit,'#b07aff');else sheetFx('fx_sword',fc.x,fc.y,k,5,onHit,'#fff2a0')}
  else if(T==='shield'){const a=armyBox();if(a){const im=u.hid==='grub'?'fx_armor':'fx_shield';if(imgs[im])bigFx('sheet',a.cx,a.cy+a.ry*.55,{img:im,fps:11,n:15,life:15/11,k:1,sc:Math.max(1.3,Math.min(2.4,a.rx*2.2/190))});setTimeout(()=>bigFx('dome',a.cx,a.cy,{life:6,rx:a.rx,ry:a.ry,k}),900)}}
  else if(T==='loot'&&imgs.fx_loot){}// arte PixelLab: el tajo con monedas se dibuja sobre cada objetivo (applyHero)
  else if(T==='volley'||T==='loot'){const list=[];for(let i=0;i<Math.round(30*k);i++){const o=foes[i%Math.max(1,foes.length)]||fc;list.push({x:(o.x||fc.x)+(Math.random()-.5)*60,y:(o.y||fc.y)+(Math.random()-.5)*40,d:Math.random()*.6,f:.35})}bigFx('arrows',0,0,{list,life:1.1,k,gold:T==='loot'})}
  else if(T==='pierce'&&u.hid==='sssira'&&imgs.fx_sssira){const ln=foes.filter(o=>Math.abs(o.y-u.y)<36&&o.x>u.x),x0=u.x+14*(u.s||1),far=ln.length?Math.max(...ln.map(o=>o.x)):x0+220;
    bigFx('sheet',x0,u.y-13*(u.s||1),{img:'fx_sssira',fw:323,fh:47,cols:4,n:14,fps:20,life:14/20,k,w:Math.max(220,far-x0+40),ly:.24});sfx('cast2',{vol:1})}// arte PixelLab
  else if(T==='pierce'){bigFx('beam',u.x,u.y-16*u.s,{life:.7,k,col:u.hid==='sssira'?'#7aff5a':'#9fe8ff'})}
  else if(T==='whirl'&&u.hid==='aria'&&imgs.fx_aria){bigFx('sheet',u.x,u.y,{img:'fx_aria',fw:182,fh:100,cols:4,n:13,fps:16,life:13/16,k,sc:(u.s||1.2)*1.25,ay:.65});sfx('metal',{vol:1});camShake(5)}// arte PixelLab
  else if(T==='whirl'){bigFx('blades',u.x,u.y-12,{life:.9,k,col:u.hid==='gorrak'?'#ff6a3a':'#ff3a5a',u})}
  else if(T==='revive'){const a=armyBox();bigFx('pillar',a?a.cx:u.x,a?a.cy:u.y,{life:1.6,k,w:(a?a.rx:80),col:u.hid==='morgana'?'#c060ff':'#fff2a0'})}
  else if(T==='howl'&&u.hid==='lupa'&&imgs.fx_lupa){bigFx('sheet',u.x,u.y,{img:'fx_lupa',fw:126,fh:150,cols:4,n:12,fps:12,life:1,k,sc:(u.s||1.2)*1.1,ay:.8});const a=armyBox();if(a)bigFx('aura',a.cx,a.cy,{life:1.4,rx:a.rx,ry:a.ry,k,col:'#ff5a3a'});sfx('roar2',{vol:1})}// arte PixelLab
  else if(T==='howl'){for(let i=0;i<4;i++)setTimeout(()=>bigFx('ring',u.x,u.y,{life:.8,R:220*k,col:'#ff5a3a'}),i*160);const a=armyBox();if(a)bigFx('aura',a.cx,a.cy,{life:1.4,rx:a.rx,ry:a.ry,k,col:'#ff5a3a'})}}
function drawBig(){if(!BIG.length&&dimT<=0)return;const now=performance.now()/1000;
  if(dimT>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(5,0,15,'+(Math.min(1,dimT)*.45)+')';ctx.fillRect(0,0,cv.width,cv.height);ctx.restore()}
  for(const b of BIG){const p=b.t/b.life,k=b.k;ctx.save();
    if(b.type==='meteor'&&!b.hit&&b.cx!=null){const R=36*k;ctx.globalCompositeOperation='lighter';
      for(const [r,c,a] of [[R*2.2,'#ff5a1a',.18],[R*1.5,'#ff8a2a',.35],[R,'#ffb02a',.9],[R*.6,'#fff2a0',1]]){ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(b.cx,b.cy,r,0,7);ctx.fill()}
      ctx.globalAlpha=.5;ctx.strokeStyle='#ffd24a';ctx.lineWidth=R*.8;ctx.beginPath();ctx.moveTo(b.cx,b.cy);ctx.lineTo(b.cx-(b.x-b.x0)*.25,b.cy-(b.y-b.y0)*.25);ctx.stroke()}
    else if(b.type==='sword'){const L=170*k,W=16*k,y=b.cy,x=b.x,a=b.hit?Math.max(0,1-(b.t-b.life)/.6):1;ctx.globalAlpha=a;
      ctx.globalCompositeOperation='lighter';ctx.fillStyle=b.col;ctx.globalAlpha=a*.35;ctx.fillRect(x-W*1.6,y-L,W*3.2,L);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=a;
      ctx.fillStyle='#e8eef6';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-W/2,y-W);ctx.lineTo(x-W/2,y-L*.78);ctx.lineTo(x+W/2,y-L*.78);ctx.lineTo(x+W/2,y-W);ctx.fill();
      ctx.fillStyle='#ffffff';ctx.fillRect(x-W*.12,y-L*.76,W*.24,L*.7);ctx.fillStyle=b.col;ctx.fillRect(x-W*1.8,y-L*.8,W*3.6,W*.7);ctx.fillStyle='#6a3a1a';ctx.fillRect(x-W*.3,y-L,W*.6,L*.2);ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(x,y-L-W*.3,W*.5,0,7);ctx.fill();
      ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.strokeRect(x-W*1.8,y-L*.8,W*3.6,W*.7)}
    else if(b.type==='sheet'){const im=imgs[b.img];if(im){const f=Math.min(b.n-1,Math.floor(b.t*b.fps)),fw=b.fw||200,fh=b.fh||188,cols=b.cols||5,sc=(b.sc||(b.img==='fx_meteor'?1.45:1.05))*k,w=fw*sc,h=fh*sc;ctx.globalAlpha=f>=b.n-2?Math.max(0,1-(b.t*b.fps-(b.n-2))/2):1;
      const sx=(f%cols)*fw,sy=((b.row||0)+Math.floor(f/cols))*fh,an=b.an||'bot';
      if(b.ly!=null){const H=Math.min(90,b.w*fh/fw);if(b.flip){ctx.translate(b.x,0);ctx.scale(-1,1);ctx.drawImage(im,sx,sy,fw,fh,0,b.y-H*b.ly,b.w,H)}else ctx.drawImage(im,sx,sy,fw,fh,b.x,b.y-H*b.ly,b.w,H)}// tira estirada desde el héroe (lanza)
      else if(b.ay!=null)ctx.drawImage(im,sx,sy,fw,fh,b.x-w/2,b.y-h*b.ay,w,h);
      else if(an==='span'){const W2=b.w,H2=Math.min(b.asp?190:150,W2*fh/fw*(b.asp||.55));if(b.flip){ctx.translate(b.x,0);ctx.scale(-1,1);ctx.drawImage(im,sx,sy,fw,fh,-W2/2,b.y-H2*.62,W2,H2)}else ctx.drawImage(im,sx,sy,fw,fh,b.x-W2/2,b.y-H2*.62,W2,H2)}
      else if(an==='left'){if(b.flip){ctx.translate(b.x,0);ctx.scale(-1,1);ctx.drawImage(im,sx,sy,fw,fh,0,b.y-h/2,w,h)}else ctx.drawImage(im,sx,sy,fw,fh,b.x,b.y-h/2,w,h)}
      else ctx.drawImage(im,sx,sy,fw,fh,b.x-w/2,an==='mid'?b.y-h/2:b.y-h*.86,w,h)}}
    else if(b.type==='clock'){const im=imgs.fx_clock;if(im){ctx.setTransform(1,0,0,1,0,0);const px=cv.width/(cv.clientWidth||1),D=Math.min(150,cv.clientWidth*.36)*px,cx=cv.width/2,cy=Math.max(240*px,cv.height*.3),p2=Math.min(1,b.t/.35),out=b.t>b.life-.35?Math.max(0,(b.life-b.t)/.35):1,e=p2<1?1-Math.pow(1-p2,3)*1:1,sz=D*(.4+.6*e)*(1+(1-out)*.25);
      ctx.globalAlpha=.9*out;ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,220,140,.18)';ctx.beginPath();ctx.arc(cx,cy,sz*.68,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';
      ctx.translate(cx,cy);ctx.rotate(Math.sin(b.t*9)*.04*(b.t<.8?1:0));ctx.drawImage(im,-sz/2,-sz/2,sz,sz);ctx.rotate(0);
      ctx.strokeStyle='rgba(255,230,150,'+(.5*out)+')';ctx.lineWidth=2*px;for(let q=0;q<6;q++){const an=q*1.05+b.t*.8;ctx.beginPath();ctx.arc(Math.cos(an)*sz*.66,Math.sin(an)*sz*.66,sz*.07,0,7);ctx.stroke()}}}
    else if(b.type==='ring'){const R=b.R*Math.sqrt(p);ctx.globalAlpha=1-p;ctx.strokeStyle=b.col;ctx.lineWidth=(12*(1-p)+2);ctx.beginPath();ctx.ellipse(b.x,b.y,R,R*.42,0,0,7);ctx.stroke()}
    else if(b.type==='dome'){const fin=Math.max(0,1-Math.max(0,b.t-b.life+1)),ap=Math.min(1,b.t*3)*fin,pul=.5+.5*Math.sin(now*4);
      ctx.globalAlpha=ap*.16;ctx.fillStyle='#8ad0ff';ctx.beginPath();ctx.ellipse(b.x,b.y-10,b.rx,b.ry+20,0,0,7);ctx.fill();
      ctx.globalAlpha=ap*(.5+.3*pul);ctx.strokeStyle='#bfe8ff';ctx.lineWidth=3;ctx.stroke();ctx.lineWidth=1;ctx.globalAlpha=ap*.25;
      for(let i=-3;i<=3;i++){ctx.beginPath();ctx.ellipse(b.x,b.y-10,b.rx*Math.abs(i)/3.2,b.ry+20,0,0,7);ctx.stroke()}
      const e=Math.min(1,b.t*2.5),sz=46*k*e,sx=b.x,sy=b.y-b.ry-30-sz,ea=Math.max(0,1-Math.max(0,b.t-1.8)/.8);if(ea>0){ctx.globalAlpha=ea;ctx.globalCompositeOperation='lighter';ctx.fillStyle='#4aa8ff';ctx.globalAlpha=ea*.3;ctx.beginPath();ctx.arc(sx,sy+sz*.6,sz*1.4,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=ea;
        ctx.fillStyle='#1a2a5a';ctx.beginPath();ctx.moveTo(sx-sz*.75,sy);ctx.lineTo(sx+sz*.75,sy);ctx.lineTo(sx+sz*.75,sy+sz*.7);ctx.lineTo(sx,sy+sz*1.35);ctx.lineTo(sx-sz*.75,sy+sz*.7);ctx.fill();
        ctx.fillStyle='#4a8ad8';ctx.beginPath();ctx.moveTo(sx-sz*.6,sy+sz*.1);ctx.lineTo(sx+sz*.6,sy+sz*.1);ctx.lineTo(sx+sz*.6,sy+sz*.65);ctx.lineTo(sx,sy+sz*1.2);ctx.lineTo(sx-sz*.6,sy+sz*.65);ctx.fill();
        ctx.fillStyle='#ffd24a';ctx.fillRect(sx-sz*.08,sy+sz*.2,sz*.16,sz*.85);ctx.fillRect(sx-sz*.38,sy+sz*.42,sz*.76,sz*.16);ctx.fillStyle='#bfe8ff';ctx.fillRect(sx-sz*.55,sy+sz*.12,sz*.3,sz*.08)}}
    else if(b.type==='arrows'){for(const a of b.list){const lt=b.t-a.d;if(lt<0||lt>a.f)continue;const q=lt/a.f,L=26*k,x=a.x-90*(1-q),y=a.y-300*(1-q);ctx.strokeStyle=b.gold?'#ffd24a':'#5a3a1a';ctx.lineWidth=2.5*k;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-L*.3,y-L);ctx.stroke();ctx.fillStyle=b.gold?'#fff6b0':'#c8c8d0';ctx.fillRect(x-2*k,y-2*k,4*k,4*k);if(b.gold){ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(x,y,5*k,0,7);ctx.fill()}}}
    else if(b.type==='beam'){const a=Math.sin(p*Math.PI),W=14*k*(1+.2*Math.sin(now*40));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.35;ctx.fillStyle=b.col;ctx.fillRect(b.x,b.y-W*1.4,WW*2,W*2.8);ctx.globalAlpha=a;ctx.fillRect(b.x,b.y-W/2,WW*2,W);ctx.fillStyle='#fff';ctx.fillRect(b.x,b.y-W*.18,WW*2,W*.36);ctx.globalAlpha=a*.8;ctx.beginPath();ctx.arc(b.x,b.y,W*1.6,0,7);ctx.fill()}
    else if(b.type==='blades'){const R=80*k,ang=now*14;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-p*p;for(let i=0;i<3;i++){const a0=ang+i*2.094;ctx.strokeStyle=b.col;ctx.lineWidth=10*k;ctx.beginPath();ctx.ellipse(b.u.x,b.u.y-12,R,R*.45,0,a0,a0+1.3);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=3*k;ctx.beginPath();ctx.ellipse(b.u.x,b.u.y-12,R,R*.45,0,a0+.6,a0+1.3);ctx.stroke()}
      ctx.globalAlpha=(1-p)*.25;ctx.fillStyle=b.col;ctx.beginPath();ctx.ellipse(b.u.x,b.u.y-12,R,R*.45,0,0,7);ctx.fill()}
    else if(b.type==='pillar'){const a=Math.sin(p*Math.PI),w=b.w*1.2,top=skyY();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.3;ctx.fillStyle=b.col;ctx.fillRect(b.x-w,top,w*2,b.y-top+30);ctx.globalAlpha=a*.5;ctx.fillRect(b.x-w*.45,top,w*.9,b.y-top+30);ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.fillRect(b.x-w*.1,top,w*.2,b.y-top+30);
      for(let i=0;i<6;i++){ctx.globalAlpha=a*.7;ctx.strokeStyle=b.col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(b.x,b.y-((p*200+i*40)%220),w*.8,w*.25,0,0,7);ctx.stroke()}
      if(Math.random()<.8)pAdd(b.x+(Math.random()-.5)*w*2,b.y,0,-120-Math.random()*80,1,Math.random()<.5?'#fff':b.col,3,0,0)}
    else if(b.type==='aura'){const a=Math.sin(p*Math.PI);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.25;ctx.fillStyle=b.col;ctx.beginPath();ctx.ellipse(b.x,b.y,b.rx,b.ry,0,0,7);ctx.fill();for(let i=0;i<12;i++){ctx.globalAlpha=a*.5;ctx.fillRect(b.x-b.rx+((i*97)%(b.rx*2)),b.y-b.ry-60*a,4*k,b.ry*2+60*a)}}
    ctx.restore()}}

/* ---------- SISTEMA MÍTICO ---------- */
SV.mfr='<svg class="ico" viewBox="0 0 20 20"><defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6a6a"/><stop offset=".35" stop-color="#fff06a"/><stop offset=".65" stop-color="#6ac8ff"/><stop offset="1" stop-color="#c88aff"/></linearGradient></defs><path d="M10 1l6 5-2 12H6L4 6z" fill="url(#pg)" stroke="#2a0a3a" stroke-width="1.3"/><path d="M10 1v17M4 6h12" stroke="#fff8" stroke-width=".8"/></svg>';
SV.mfr=UI('mfrag','ico');
const MFR_NEED=150,mfrAsc=st=>50*st;
let mythSel=0;const mythList=()=>HEROES[G.fac].filter(h=>h[3]===4);const mythOf=()=>{const L=mythList();return L[Math.min(mythSel,L.length-1)]};
function mythPop(){const h=mythOf();if(!h)return;const id=h[0],st=G.heroes[id],ready=!!MYTH_READY[id],b=el('div','mythbox');
  const L=mythList();if(L.length>1){const sel=el('div','mythsel');L.forEach((x,i)=>{const bt=el('button','msel'+(i===mythSel?' on':''));bt.dataset.msel=i;if(MYTH_READY[x[0]]&&imgs['h_'+x[0]])bt.append(cvIcon('h_'+x[0],44,!G.heroes[x[0]]));else bt.textContent='?';if(G.heroes[x[0]])bt.append(txt('i','','★'+G.heroes[x[0]].stars));sel.append(bt)});b.append(sel)}
  const art=el('div','mythart');if(ready&&imgs['h_'+id+'_por']){const im=new Image();im.src=imgs['h_'+id+'_por'].src;im.className='mpor';if(!st)im.style.filter='brightness(.35) saturate(.4)';art.append(im)}else if(ready&&imgs['h_'+id]){const c=cvIcon('h_'+id,150,!st);art.append(c)}else art.append(txt('div','mq','?'));b.append(art);
  b.append(txt('div','mname',ready||st?h[1]+' '+h[2]:'Héroe mítico '+(G.fac==='humanos'?'humano':'monstruo')),txt('div','mstat',st?'★'.repeat(st.stars)+'☆'.repeat(5-st.stars)+' · Mítico':(ready?'Aún no despierta':'En forja · llega muy pronto')));
  const inf=el('div','minfo');inf.append(txt('div','',(ready||st?'Pasiva: ':'Pasiva prevista: ')+h[7]),txt('div','','Habilidad: '+HSK[id][0]+' — '+HSK[id][2]));b.append(inf);
  const need=st?mfrAsc(st.stars):MFR_NEED,max=st&&st.stars>=5;const bar=el('div','pbar');const bi=el('i');bi.style.width=(max?100:Math.min(100,(G.mfr||0)/need*100))+'%';bar.append(bi);
  b.append(el('div','mfrrow',SV.mfr+' Fragmentos míticos: <b>'+fmt(G.mfr||0)+'</b>'+(max?' · máximo':' / '+need)),bar);
  const how=el('div','mhow');how.innerHTML='<b>Cómo conseguir fragmentos</b><br>· Capítulos de la historia: +20<br>· Jefe mundial: hasta +10 por intento<br>· Torre infinita: +5 cada 5 pisos<br>· Pase de batalla: niveles 15 y 30 (gratis), 5, 15 y 25 (premium)<br>· Cofre diario de misiones: +2<br>· Ruta del Comandante, día 7: +10';
  const sb=txt('button','gbtn mshop','Conseguir más fragmentos');sb.id='mythShop';
  const bt=txt('button','big myb',!ready?'Muy pronto':st?(max?'Máximo poder':'Ascender a '+(st.stars+1)+'★'):'Despertar ('+MFR_NEED+')');bt.id='mythBtn';bt.disabled=max||!ready||(G.mfr||0)<need;b.append(bt,sb,how);
  popOpen('Santuario Mítico',b,[['Cerrar','ghost',null]],'force mythpop')}
function mythAct(){const h=mythOf();if(!h||!MYTH_READY[h[0]])return;const id=h[0],st=G.heroes[id],need=st?mfrAsc(st.stars):MFR_NEED;if((G.mfr||0)<need)return;G.mfr-=need;
  if(!st){G.heroes[id]={stars:1,lvl:0};if(G.team.length<3)G.team.push(id);else G.team[G.team.length-1]=id}else st.stars=Math.min(5,st.stars+1);
  save();$('pop').hidden=true;buildHUD();mythReveal(h,!st)}
function mythReveal(h,first){const o=$('mythrev');o.hidden=false;o.className='mythrev';const c=o.querySelector('canvas');c.width=180;c.height=180;const x=c.getContext('2d');x.clearRect(0,0,180,180);
  const por=imgs['h_'+h[0]+'_por'];if(por){c.width=180;c.height=240;x.drawImage(por,0,0,180,240)}else if(imgs['h_'+h[0]]){x.imageSmoothingEnabled=false;x.drawImage(imgs['h_'+h[0]],AX-40,2*FH+2,80,80,10,10,160,160)}
  o.querySelector('b').textContent=h[1]+' '+h[2];o.querySelector('span').textContent=first?'¡HÉROE MÍTICO!':'¡Asciende a '+G.heroes[h[0]].stars+'★!';
  sfx('rise',{vol:1});setTimeout(()=>{o.classList.add('crack');sfx('magic',{vol:1})},500);setTimeout(()=>{o.classList.add('burst');flash();sfx('legend',{vol:1});if(typeof jingle==='function')jingle('legend');camShake(8)},1300);
  o.onclick=()=>{if(o.classList.contains('burst')){o.hidden=true;refreshUI()}}}
function mythGain(n){G.mfr=(G.mfr||0)+n}

/* ---------- Oriel: Hora Cero ---------- */
let tsT=0,tsU=null;
function timeStop(u,foes,A){tsT=3;tsU={A,x:u.x};foes.forEach(o=>{o.frz=1;o.frzD=0;o.anim='walk';o.f=0});projs=projs.filter(p=>p.side===0);
  const cvs=document.getElementById('cv');cvs.style.transition='filter .25s';cvs.style.filter='sepia(.85) grayscale(.35) contrast(1.05)';
  const fc=foes.length?{x:foes.reduce((a,o)=>a+o.x,0)/foes.length,y:foes.reduce((a,o)=>a+o.y,0)/foes.length}:{x:u.x+150,y:u.y};
  bigFx('clock',0,0,{life:3.1,k:1});sfx('magic',{vol:1});camShake(4);banner('HORA CERO','El tiempo se detiene')}
function timeResume(){const cvs=document.getElementById('cv');cvs.style.filter='';const foes=units.filter(o=>o.frz&&!o.dead);
  flash();camShake(12);sfx('hit3',{vol:1});sfx('fire2',{vol:1});
  let cx=0,cy=0;foes.forEach(o=>{cx+=o.x;cy+=o.y});if(foes.length){cx/=foes.length;cy/=foes.length;impactBig(cx,cy,2,'#ffd24a',1);
    for(let i=0;i<40;i++){const a=Math.random()*7,s=120+Math.random()*260;pAdd(cx,cy-120,Math.cos(a)*s,Math.sin(a)*s,1.2,i%3?'#ffd24a':'#fff6c0',4,300,0)}}
  foes.forEach(o=>{const D=(o.frzD||0)*1.5+(tsU?tsU.A*3:0);o.frz=0;o.frzD=0;damage(o,D,true,null)});tsU=null}

/* ---------- HUD de poder (referencia: Legend of Mushroom / MapleStory Idle / AFK Journey) ---------- */
// Poder recomendado medido con simulaciones del combate real (calib.js): umbral de victoria ≈ e^(8.69+0.139·w).
// ×1.15 para que "recomendado" signifique ~65% de victoria; más suave en las primeras oleadas; extra en jefes.
// Poder recomendado. Hasta la 40: curva medida con el simulador. Después de la 40 la dificultad real crece más lento
// (medido hasta la 100 con renacimientos: ×e^0,11 por oleada), así que la curva cambia de pendiente.
function wavePow(w){const lw=Math.min(w,40),base=Math.exp(8.692+.1394*lw+(w>40?.11*(w-40):0))*1.15*(w>40?1-.2*Math.min(1,(w-40)/15):1),early=Math.min(1,.2+.08*w),boss=w%10===0?1.2:w%5===0?1.15:1;return base*early*boss}
const winP=(p,r)=>{const x=Math.pow(Math.max(1,p)/Math.max(1,r),4);return x/(x+1)};
function bossIcon(key,sz){const S=typeof SPRM!=='undefined'&&SPRM[key];if(!S||!imgs[key])return cvIcon(key,sz);const c=document.createElement('canvas');c.width=sz;c.height=sz;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const f=Math.max(S.fw,S.fh);x.drawImage(imgs[key],0,0,S.fw,S.fh,(sz-sz*S.fw/f)/2,(sz-sz*S.fh/f)/2,sz*S.fw/f,sz*S.fh/f);return c}
const recPow=()=>wavePow(typeof effWave==='function'?effWave():G.wave);
let lastPow=0,powT=0;
function powTick(){if(!G||G.pro)return;const p=power(true),r=recPow(),e=$('recP');
  {const pb=$('pwBar');if(pb){const k=p>=r?'ok':p>=r*.75?'mid':'low';if(pb._k!==k){pb.className='pw '+k;pb._k=k}$('pwFill').style.width=Math.min(100,p/Math.max(1,r)*100)+'%';pb.title='Tu poder '+fmt(p)+' · recomendado '+fmt(r)}}
  if(e){const k=p>=r?'ok':p>=r*.75?'mid':'low',h='<i>⚔</i> Recomendado <b>'+fmt(r)+'</b>';if(e._k!==k){e.className='recp '+k;e._k=k}if(e._h!==h){e.innerHTML=h;e._h=h}}
  if(lastPow&&p>lastPow*1.005){const d=p-lastPow,pp=$('pPow');if(pp){const f=el('span','powup','+'+fmt(d)+' ▲');pp.parentNode.append(f);setTimeout(()=>f.remove(),1400);pp.parentNode.classList.remove('pwpulse');void pp.offsetWidth;pp.parentNode.classList.add('pwpulse')}}
  lastPow=p}
function flyTo(id,n,kind){const t=$(id);if(!t)return;const tr=t.getBoundingClientRect(),app=$('app').getBoundingClientRect();
  for(let i=0;i<n;i++){const c=el('i','flyc '+kind);const x0=app.width/2+(Math.random()-.5)*120,y0=app.height*.45+(Math.random()-.5)*80;
    c.style.left=x0+'px';c.style.top=y0+'px';$('app').append(c);
    setTimeout(()=>{c.style.transform='translate('+(tr.left-app.left+8-x0)+'px,'+(tr.top-app.top+8-y0)+'px) scale(.6)';c.style.opacity='.9'},40+i*55);
    setTimeout(()=>{c.remove();t.parentNode.classList.remove('curpop');void t.offsetWidth;t.parentNode.classList.add('curpop')},40+i*55+650)}}

/* ---------- Desafiar jefe (modo entrenamiento) ---------- */
function chalUpd(){const b=$('chalB');if(!b)return;const on=!!(G&&G.farm&&!G.mode&&!G.pro),cr=$('bossI');b.hidden=!on;if(cr){cr.classList.toggle('chal',on);if(!on)cr.classList.remove('rdy')}if(!on)return;
  const w=G.wave+1,bi=bossInfo(w),p=power(true),r=wavePow(w),pc=Math.round(winP(p,r)*100),ready=pc>=60,ch=w+'|'+pc+'|'+fmt(p);if(cr)cr.classList.toggle('rdy',ready);if(b._c===ch)return;b._c=ch;
  b.className='chalb rev'+(ready?' ready':'');b.textContent='';if(bi){const pt=bossIcon(bi.key,44);pt.className='rvp';b.append(pt)}
  const t=el('div','rvt');t.innerHTML='<b>'+(bi?'Revancha: '+bi.name:'⚔ Avanzar a la oleada '+w)+'</b><small>Tu poder '+fmt(p)+' / recomendado '+fmt(r)+'</small><small class="rvc">Probabilidad '+pc+'%'+(ready?' · ¡Listo!':' · entrena más')+'</small>';b.append(t)}
function challenge(){if(!G||!G.farm)return;G.farm=false;G.wave++;units=units.filter(u=>u.side===0&&!u.dead);pendingBoss=null;bossOn=false;fxs=[];projs=[];startMarch();chalUpd();sfx('roar',{vol:.6});save()}
setInterval(()=>{try{chalUpd()}catch(e){}},700);

/* ---------- Mejora manteniendo apretado ---------- */
(function(){let tm=null,iv=null,sel=null,n=0;
  const stop=()=>{clearTimeout(tm);clearInterval(iv);tm=iv=null;sel=null};
  document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-up],[data-eco],[data-tr]');if(!b)return;
    sel=b.dataset.up!==undefined?'[data-up="'+b.dataset.up+'"]':b.dataset.eco?'[data-eco="'+b.dataset.eco+'"]':'[data-tr="'+b.dataset.tr+'"]';n=0;
    tm=setTimeout(()=>{iv=setInterval(()=>{const x=document.querySelector(sel);if(!x||x.disabled){stop();return}x.click();n++;if(navigator.vibrate&&n%4===0)try{navigator.vibrate(8)}catch(_){}},n>10?60:110)},380)},{passive:true});
  ['pointerup','pointercancel','pointerleave','blur'].forEach(ev=>document.addEventListener(ev,stop,{passive:true}));
  document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-up],[data-eco],[data-tr]'))e.preventDefault()});
})();

/* ---------- Desglose de poder ---------- */
function powParts(){const b=bonus();let tr=0;ids().forEach((id,i)=>{const T=TIERS[i];tr+=G.own[id]*Math.sqrt(T.hp*T.atk)*statMult(G.lvl[id])});
  const up=tr*(Math.sqrt((1+b.atk)*(1+b.hp))-1);let he=0;for(const id of G.team){const h=heroOf(id),st=G.heroes[id];if(h&&st){const T=hRole(id);he+=Math.sqrt(T.hp*T.atk)*hMult(h[3],st,id)*hWave(G.best)*3}}
  return [['Tropas y niveles',tr*10,'#6ac8ff','army'],['Mejoras y bonos',up*10,'#ffd24a','eco'],['Héroes del equipo',he*10,'#c88aff','heroes']]}
function powBox(){const P=powParts(),T=P.reduce((a,p)=>a+p[1],0)||1,box=el('div','powbox');
  box.append(el('div','pbt','<span>Poder de combate</span><b>'+fmt(power())+'</b>'));
  const bar=el('div','pbar3');P.forEach(p=>{const i=el('i');i.style.width=(p[1]/T*100)+'%';i.style.background=p[2];bar.append(i)});box.append(bar);
  P.forEach(p=>box.append(el('div','prow','<i style="background:'+p[2]+'"></i><span>'+p[0]+'</span><b>'+fmt(p[1])+'</b><small>'+Math.round(p[1]/T*100)+'%</small>')));
  const low=P.slice().sort((a,c)=>a[1]-c[1])[0];const tip=el('button','ptip','💡 Tu punto débil: <b>'+low[0]+'</b> · Ir a mejorar ▸');tip.dataset.go=low[3];box.append(tip);
  const r=wavePow(G.wave+1);box.append(el('div','prec','Poder recomendado para la oleada '+(G.wave+1)+': <b style="color:'+(power()>=r?'#8dff8a':'#ff8a7a')+'">'+fmt(r)+'</b>'));return box}

/* ---------- RED: servidor en Cloudflare ---------- */
const API_URL=(()=>{try{return localStorage.getItem('legApi')}catch(e){return null}})()||(/^kinggame\./.test(location.hostname)?location.origin+'/api':'https://marcha-api.marcha-backend.workers.dev');
const NET={srvs:null,busy:false,last:0,booted:false};
const online=()=>!!(ACC&&ACC.token);
const getVer=()=>{try{return +(localStorage.getItem('legVer_'+ACC.srv)||0)}catch(e){return 0}};
const setVer=v=>{try{localStorage.setItem('legVer_'+ACC.srv,String(v))}catch(e){}};
async function api(method,path,body){const h={'content-type':'application/json'};if(ACC&&ACC.token)h.authorization='Bearer '+ACC.token;
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),9000);
  try{const r=await fetch(API_URL+path,{method,headers:h,body:body?JSON.stringify(body):undefined,signal:ctl.signal});let j=null;try{j=await r.json()}catch(e){}
    if(r.status===401&&ACC&&ACC.token&&path!=='/auth/guest'){ACC.token=null;ACC.local=1;saveAcc()}
    return{s:r.status,j:j||{}}}catch(e){return{s:0,j:{error:'offline'}}}finally{clearTimeout(to)}}
async function netRegister(name){const r=await api('POST','/auth/guest',{name});if(r.s===201){ACC.token=r.j.token;ACC.id=r.j.account.id;delete ACC.local;saveAcc();return true}return false}
async function netServers(){if(!online())return null;const r=await api('GET','/me');if(r.s===200){NET.srvs=r.j.servers;ACC.dev=!!r.j.account.dev;ACC.google=!!r.j.account.google;saveAcc();return NET.srvs}return null}
// Al abrir: si la cuenta se creó sin conexión, registrarla y subir sus partidas locales.
async function netBoot(){if(NET.booted&&online())return netServers();NET.booted=true;
  if(!online()){if(!await netRegister(ACC.name))return null;
    for(const s of SERVERS.map(x=>x[0])){const ls=loadSave(s);if(!ls)continue;const prev=ACC.srv;ACC.srv=s;
      const r=await api('POST','/s/'+s+'/character',{fac:ls.fac});if(r.s===201||(r.s===409&&r.j.error==='fac_locked')){setVer(0);await api('PUT','/s/'+s+'/save',{save:ls,ver:0,power:0,force:true})}ACC.srv=prev}}
  return netServers()}
// Entrar: usa la partida más reciente entre el teléfono y la nube.
async function netEnter(){let ls=loadSave();if(!online())return ls||null;
  const r=await api('GET','/s/'+ACC.srv+'/save');
  if(r.s===200){setVer(r.j.ver);NET.grants=r.j.grants||[];const cs=r.j.save?fix(r.j.save):null;
    if(cs&&(!ls||(cs.t||0)>(ls.t||0))){if(ls)toast('Se cargó tu partida de la nube',2200);cs.gq=0;cs.tq=0;econApply(cs,r.j.econ);return cs}
    if(ls){econApply(ls,r.j.econ);return ls}
    // personaje nuevo sin partida aún: empezar desde el prólogo
    $('start').hidden=true;startPrologue(r.j.fac);return null}
  if(r.s===404){toast('No tienes personaje en este servidor',2200);tStep='faction';renderFlow();return null}
  if(ls){toast('Sin conexión: juegas con tu partida del teléfono',2200);return ls}
  toast('Sin conexión',1800);return null}
async function netPush(){if(!online()||!G||G.pro||NET.busy||titleOn)return;NET.busy=true;
  try{await gemSync();let r=await api('PUT','/s/'+ACC.srv+'/save',{save:G,ver:getVer(),power:Math.floor(power())});
    if(r.s===409&&r.j.error==='conflict'){const p=await api('GET','/s/'+ACC.srv+'/save');
      if(p.s===200&&p.j.save&&(p.j.save.t||0)>(G.t||0)+5000){setVer(p.j.ver);toast('Se cargó tu partida más reciente de otro dispositivo',2600);begin(fix(p.j.save));return}
      setVer(r.j.ver);r=await api('PUT','/s/'+ACC.srv+'/save',{save:G,ver:r.j.ver,power:Math.floor(power())})}
    if(r.s===200){setVer(r.j.ver);NET.last=Date.now();NET.pushed=true;if(typeof r.j.gems==='number')G.gems=r.j.gems+(G.gq||0)}}finally{NET.busy=false}}
setInterval(()=>{if(G&&!titleOn)netPush()},150000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!titleOn){save();netPush()}});
// Recompensas que entrega el servidor (compras reales, regalos)
async function netGrants(){const L=NET.grants||[];NET.grants=[];if(!L.length)return;
  for(const g of L){const items=g.items.filter(it=>{if(it.t==='pass'){G.bp.prem=true;return false}return true});GEM_SRV=true;try{if(items.length)rewardPop(g.reason.startsWith('compra')?'¡Compra entregada!':'Regalo',items,{nochest:true})}finally{GEM_SRV=false}}
  save();await api('POST','/s/'+ACC.srv+'/grants/ack',{ids:L.map(g=>g.id)});netPush()}
async function rankPop(by){by=by||'power';if(!online()){toast('Necesitas conexión para ver el ranking',2000);return}
  const r=await api('GET','/s/'+ACC.srv+'/rank?by='+by);if(r.s!==200){toast('Sin conexión',1600);return}
  const b=el('div','');const tb=el('div','pills rktabs');[['power','Poder'],['best','Oleada'],['arena','Arena']].forEach(([k,l])=>{const x=txt('button','pill'+(k===by?' on':''),l);x.dataset.rk=k;tb.append(x)});b.append(tb);
  const L=el('div','rankl');const val=x=>by==='best'?'Oleada '+x.best:by==='arena'?x.arena+' pts':fmt(x.power);
  r.j.top.forEach((x,i)=>{const row=el('div','rrow'+(x.id===ACC.id?' me':'')+(i<3?' top'+(i+1):''));row.append(txt('i','',i<3?['🥇','🥈','🥉'][i]:String(i+1)));const sp=el('span','');sp.append(document.createTextNode(x.name),txt('small','',FAC[x.fac].name+' · oleada '+x.best));row.append(sp,txt('b','',val(x)));L.append(row)});
  if(!r.j.top.length)L.append(txt('p','rsub','Aún no hay jugadores en este servidor.'));
  if(r.j.me&&r.j.me.pos>50){const row=el('div','rrow me');row.append(txt('i','',String(r.j.me.pos)),txt('span','','Tú'),txt('b','',by==='best'?'Oleada '+r.j.me.v:by==='arena'?r.j.me.v+' pts':fmt(r.j.me.v)));L.append(row)}
  b.append(L);popOpen('🏆 Clasificaciones · '+srvName(ACC.srv),b,[['Cerrar','ghost',null]],'force')}
const showRank=()=>rankPop('power');

/* ---------- Iniciar sesión con Google ---------- */
let GCFG=null;
async function gConfig(){if(GCFG)return GCFG;const r=await api('GET','/config');if(r.s===200)GCFG=r.j.googleClientId||'';return GCFG||''}
function gLoad(){return new Promise((res,rej)=>{if(/[?&]sim=1/.test(location.search))return rej(new Error('sim'));if(window.google&&google.accounts&&google.accounts.id)return res();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>res();s.onerror=rej;document.head.append(s)})}
// Dibuja el botón oficial de Google en `box`. Devuelve false si aún no está configurado.
async function gButton(box,mode){const cid=await gConfig();if(!cid||!box.isConnected)return false;try{await gLoad()}catch(e){return false}
  google.accounts.id.initialize({client_id:cid,callback:r=>gDone(r.credential),ux_mode:'popup',auto_select:false,cancel_on_tap_outside:true});
  box.textContent='';google.accounts.id.renderButton(box,{theme:'filled_black',size:'large',shape:'rectangular',text:mode==='link'?'continue_with':'signin_with',locale:'es',width:Math.min(320,Math.max(200,box.clientWidth||280))});return true}
async function gDone(idToken){const prevId=ACC&&ACC.token?ACC.id:null;
  if(prevId&&G&&!titleOn){save();await netPush()}
  const r=await api('POST','/auth/google',{idToken,name:(ACC&&ACC.name)||(G&&G.name)||'Comandante'});
  if(r.s!==200){toast(r.j.message||'No se pudo iniciar con Google',2600);return}
  const sw=!!prevId&&r.j.account.id!==prevId;
  if(sw){try{Object.keys(localStorage).filter(k=>k.startsWith('legiones_')||k.startsWith('legVer_')).forEach(k=>localStorage.removeItem(k))}catch(e){}}
  ACC=Object.assign(ACC||{},{token:r.j.token,id:r.j.account.id,name:r.j.account.name,google:true,t:(ACC&&ACC.t)||Date.now()});delete ACC.local;
  if(sw||!prevId)ACC.srv=null;saveAcc();NET.srvs=null;await netServers();
  if(sw||!prevId){toast(sw?'Entraste a tu cuenta de Google':'¡Sesión iniciada con Google!',2400);if(G){G=null;stopGame()}$('menu').hidden=true;try{openTab(null)}catch(e){}showStart('servers')}
  else{toast('Cuenta vinculada con Google ✓',2400);if(!titleOn)openMenu('ajustes')}}

/* ---------- Instalar como app (Chrome) ---------- */
let instEvt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e;instUpd()});
addEventListener('appinstalled',()=>{instEvt=null;instUpd();toast('¡App instalada! Búscala como "Legiones"',2600)});
const isApp=()=>matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
function instUpd(){document.querySelectorAll('.instb').forEach(b=>b.hidden=!instEvt||isApp())}
async function instGo(){if(!instEvt)return;instEvt.prompt();try{await instEvt.userChoice}catch(e){}instEvt=null;instUpd()}

/* ---------- Aviso de versión nueva ---------- */
let updShown=false;
async function checkUpdate(){if(updShown||!window.BUILD||location.protocol!=='https:')return;
  try{const r=await fetch('/version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();
    if(j.build&&j.build!==window.BUILD){updShown=true;const b=el('button','updb','🔄 Nueva versión · Actualizar');b.id='updBtn';$('app').append(b)}}catch(e){}}
setTimeout(checkUpdate,8000);setInterval(checkUpdate,300000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate()});
document.addEventListener('click',async e=>{if(!e.target.closest('#updBtn'))return;const b=$('updBtn');b.disabled=true;b.textContent='Actualizando…';
  try{if(G&&!G.pro){save();await netPush()}}catch(_){}
  try{const rg=await navigator.serviceWorker?.getRegistration();if(rg)await rg.update()}catch(_){}
  location.reload()});

/* ---------- ARENA (PvP asíncrono contra ejércitos reales del servidor) ---------- */
let ARENA=null;
async function arenaLoad(){const r=await api('GET','/s/'+ACC.srv+'/arena');if(r.s===200){ARENA=r.j;return true}ARENA={err:r.s===0?'Sin conexión':'No se pudo cargar la Arena'};return false}
function arenaRender(H,Bd,F){H.append(txt('h2','','Arena'));
  if(!online()){Bd.append(txt('p','rsub','Necesitas conexión a internet para la Arena.'));return}
  if(!unl('arena')){Bd.append(txt('p','rsub','La Arena se desbloquea en la oleada '+UNLW('arena')+'.'));return}
  if(!ARENA){Bd.append(txt('p','rsub','Buscando rivales…'));arenaLoad().then(()=>{if(tab==='arena')renderSheet()});return}
  if(ARENA.err){Bd.append(txt('p','rsub',ARENA.err));F.hidden=false;const rf=txt('button','gbtn','Reintentar');rf.id='arRef';F.append(rf);return}
  const me=ARENA.me;H.append(txt('span','chip','🏆 '+me.rating+' pts · '+me.w+'V '+me.l+'D'));
  const hd=el('div','arhead');hd.append(txt('b','','Combates hoy: '+me.tries+'/'+me.max),txt('span','','Vence ejércitos de otros jugadores de tu servidor para subir puntos.'));Bd.append(hd);
  ARENA.opps.forEach((o,i)=>{const c=el('div','mc arop');c.append(el('div','mi',o.bot?SV.tower:SV.sword));const mid=el('div','');
    mid.append(txt('div','n',o.name),txt('div','s',(o.bot?'Guardián de la Arena':FAC[o.fac].name)+' · ⚔ '+fmt(o.power)+' · '+o.rating+' pts'));
    const ch=o.chance!=null?o.chance:50;mid.append(txt('div','rw '+(ch>=60?'arok':ch>=40?'armid':'arhard'),'Probabilidad de victoria: '+ch+'%'));
    const b=txt('button','ubtn cl','Desafiar');b.dataset.arena=i;b.disabled=me.tries<=0;c.append(mid,b);Bd.append(c)});
  F.hidden=false;const rf=txt('button','gbtn','🔄 Otros rivales');rf.id='arRef';const rk=txt('button','ybtn','🏆 Ranking');rk.id='arRank';F.append(rf,rk)}
function arenaBot(mult){const fac=enemyFac(),a={fac,own:{},lvl:{},team:[],heroes:{},up:Object.assign({},G.up),best:G.best};
  FAC[fac].ids.forEach((id,i)=>{const mine=ids()[i];a.own[id]=G.own[mine]||0;a.lvl[id]=G.lvl[mine]||0});return a}
let arBusy=false;
async function arenaFight(i){if(arBusy||!ARENA||!ARENA.opps)return;const o=ARENA.opps[i];if(!o||ARENA.me.tries<=0)return;
  arBusy=true;save();await netPush();   // el servidor calcula tu poder con la partida guardada: súbela primero
  const r=await api('POST','/s/'+ACC.srv+'/arena/start',{opp:o.id});arBusy=false;
  if(r.s!==200){toast(r.j.message||(r.s===0?'Sin conexión':'No se pudo iniciar el combate'),2400);ARENA=null;if(tab==='arena')renderSheet();return}
  ARENA.opp=o;ARENA.fight=r.j;ARENA.army=o.bot?arenaBot(o.mult):JSON.parse(JSON.stringify(o.army));startMode('arena')}
function spawnArena(){const A=ARENA.army,o=ARENA.opp,before=units.length;
  const keep={vx:G.vx,fac:G.fac,own:G.own,lvl:G.lvl,heroes:G.heroes,team:G.team,up:G.up,best:G.best,off:G.off,lost:G.lost,fichas:G.fichas,form:G.form};
  Object.assign(G,{vx:A.vx||{},fac:A.fac,own:A.own,lvl:A.lvl,heroes:A.heroes||{},team:(A.team||[]).filter(id=>A.heroes&&A.heroes[id]),up:Object.assign({},keep.up,A.up),best:A.best||keep.best,off:{},lost:{},fichas:{},form:A.form&&FORMS[A.form]?A.form:keep.form});
  try{FAC[G.fac].ids.forEach(id=>{G.own[id]=G.own[id]|0;G.lvl[id]=G.lvl[id]|0});
    formation().forEach(p=>{const id=ids()[p.tier],l=G.lvl[id];const u=mkUnit(id,p.tier,formOf(l),1,WW-p.x+WW*.12,p.y,statMult(l));applyBonus(u);if(o.bot){u.atk*=o.mult;u.max*=o.mult;u.hp*=o.mult}units.push(u)});
    G.team.forEach((id,k)=>{if(!heroOf(id))return;const u=mkHero(id,WW*.64-30+WW*.12,WH/2+(k-1)*46);u.side=1;u.dir=1;u.en=0;units.push(u)});
  }finally{Object.assign(G,keep)}
  // Ajuste mínimo para que el ganador decidido por el servidor tenga ventaja clara (fuerza ≈ ataque total × vida total).
  const W=!!(ARENA.fight&&ARENA.fight.win),ws=W?0:1,sum=s=>{let a=0,h=0;for(const u of units)if(!u.dead&&u.side===s){a+=u.atk;h+=u.max}return a*h};
  const need=3*sum(1-ws)/Math.max(1,sum(ws));
  if(need>1){const f=Math.sqrt(need);for(const u of units)if(!u.dead&&u.side===ws){u.atk*=f;u.max*=f;u.hp*=f;if(u.heal)u.heal*=f}}
  waveTotal=Math.max(1,units.length-before);waveKills=0;pendingBoss=null;bossSaid=false}
function arenaEnd(){const o=ARENA.opp,F=ARENA.fight||{},win=!!F.win;   // resultado ya aplicado por el servidor
  const items=win?[{t:'gems',v:15},{t:'gold',v:Math.round(40*G.best*(1+G.best*.1))}]:[{t:'gems',v:3}];
  const head=(F.delta>=0?'+':'')+F.delta+' pts · ahora '+F.rating+' pts';
  const sub=(win?'Venciste a '+o.name:o.name+' resistió. Mejora tu ejército y vuelve.')+' · Probabilidad: '+F.chance+'%';
  ARENA=null;
  rewardPop(win?'¡Victoria en la Arena!':'Derrota en la Arena',[{t:'text',v:head}].concat(items),{sub,btns:[['Volver a la Arena','big',()=>{endMode();openTab('arena')}]]});
  if(win)sfx('legend',{vol:.8});save()}

// La batalla de arena termina como decidió el servidor: el ganador conserva al menos 3 unidades
// y en los últimos 20 s pega 4 veces más fuerte para cerrar la pelea.
function arenaGuard(t,d){const F=ARENA&&ARENA.fight;if(!F)return d;const ws=F.win?0:1;
  if(t.side===ws){if(t.hp-d<=0){let n=0;for(const u of units)if(u.side===ws&&!u.dead&&u.hp>0)n++;if(n<=3)return Math.max(0,t.hp-1)}return d}
  return arT<20?d*4:d}

/* ---------- ECONOMÍA EN EL SERVIDOR: gemas e invocaciones ---------- */
let GEM_SRV=false,pullBusy=false;
// Gemas ganadas jugando: se muestran al instante y se reportan al servidor, que acepta hasta un tope por tiempo.
function gainGems(v){v=Math.max(0,Math.round(v)||0);if(!v||!G)return;G.gems+=v;if(online()&&!G.pro)G.gq=(G.gq||0)+v}
function econApply(st,e){if(!st||!e)return;st.gems=e.gems+(st.gq||0);st.pity=e.pity;st.sl=Object.assign({},st.sl,{h:e.sl.h,t:e.sl.t});st.freeTen=e.freeTen;st.fg=!!e.fg;
  const today=new Date().toDateString();st.free=st.free||{};if(e.free.h)st.free.h=today;else if(st.free.h===today)st.free.h=null;if(e.free.t)st.free.t=today;else if(st.free.t===today)st.free.t=null}
async function gemSync(){if(!online()||!G||G.pro)return;const gq=G.gq||0,tq=G.tq||0;if(!gq&&!tq&&NET.econOk)return;
  const r=await api('POST','/s/'+ACC.srv+'/gems/sync',{earned:gq,tens:tq});if(r.s!==200||r.j.nosave)return;
  G.gq=Math.max(0,(G.gq||0)-gq);G.tq=Math.max(0,(G.tq||0)-tq);econApply(G,r.j);NET.econOk=true;refreshUI()}
async function skinBuy(k){const r=await api('POST','/s/'+ACC.srv+'/gems/spend',{item:'skin',id:k,earned:G.gq||0,tens:G.tq||0});
  if(r.s===200||r.s===402){G.gq=0;G.tq=0;econApply(G,r.j)}
  if(r.s!==200){toast(r.j.message||'Sin conexión',1800);refreshUI();return}
  G.skins.push(k);G.skin=k;sfx('gem',{vol:.8});save();openShop('aspectos');refreshUI()}
async function serverPull(kind,n){if(pullBusy)return;const feat=kind==='f';if(feat&&n===0)return;const pk=feat?'h':kind;
  let goldCost=0;const today=new Date().toDateString();
  if(n===0&&G.free[pk]===today)return;
  if(pk==='t'&&n>0){goldCost=pullCost('t',n);if(G.gold<goldCost){toast('Te falta oro',1500);return}}
  if(pk==='h'&&n>0&&!(n===10&&(G.tut===2||G.freeTen>0))&&G.gems<pullCost('h',n)){toast('Te faltan gemas',1500);return}
  pullBusy=true;if(!NET.pushed){save();await netPush()}
  const r=await api('POST','/s/'+ACC.srv+'/summon',{kind:feat?'f':pk,n,earned:G.gq||0,tens:G.tq||0,tut:G.tut===2});pullBusy=false;
  if(r.s===200||r.s===402||r.s===409){G.gq=0;G.tq=0;if(r.j.gems!=null)econApply(G,r.j)}
  if(r.s!==200){toast(r.j.message||'Necesitas conexión a internet para invocar',2400);refreshUI();renderSheet();return}
  if(goldCost)G.gold-=goldCost;
  lastPull=[feat?'f':pk,n||1];track('pulls',r.j.n);if(pk==='h')track('heroPull',r.j.n);
  const res=[];
  for(const x of r.j.results){
    if(pk==='t'){const i=x.tier,id=ids()[i];if(!id)continue;let extra;
      if(totalOwn()<cap()){G.own[id]++;G.fichas[id]+=1;extra='+1 tropa · +1 ficha';const l=G.lvl[id];if(phase!=='march'){const u=mkUnit(id,i,formOf(l),0,-20,WH/2+(Math.random()-.5)*160,statMult(l));applyBonus(u);u.slot=[WW*.12+Math.random()*WW*.15,u.y];units.push(u)}}
      else{G.fichas[id]+=2;extra='Ejército lleno: +2 fichas'}
      res.push({key:id+'_'+formOf(G.lvl[id]),name:FAC[G.fac].names[i][formOf(G.lvl[id])-1],r:TRAR[i],extra});G.hist=(G.hist||[]);G.hist.unshift([FAC[G.fac].names[i][formOf(G.lvl[id])-1],TRAR[i],'Reclutas'])}
    else{const h=HEROES[G.fac].find(q=>q[0]===x.id);if(!h)continue;const st=G.heroes[h[0]];let extra,nw=false;
      if(!st){G.heroes[h[0]]={stars:1,lvl:0};nw=true;extra='¡Nuevo héroe!';if(G.team.length<3)G.team.push(h[0])}
      else if(st.stars<5){st.stars++;extra='Sube a '+st.stars+'★'}
      else{gainGems(50);extra='5★ máximo: +50 gemas'}
      res.push({key:'h_'+h[0],name:h[1],r:x.r,extra,nw});G.hist=(G.hist||[]);G.hist.unshift([h[1],x.r,feat?'Destacado':'Héroes'])}}
  if(G.hist&&G.hist.length>40)G.hist.length=40;
  showResults(feat?'Héroe destacado':pk==='h'?'Portal de héroes':'Portal de reclutas',res);tutEvent('pull');buildHUD();renderSheet();save();refreshUI();netPush()}

/* ---------- JEFES: entrada con banner y explosión final ---------- */
const RINGS=[];
function drawRings(){if(!RINGS.length)return;const now=performance.now();
  for(let i=RINGS.length-1;i>=0;i--){const r=RINGS[i],p=(now-r.t0)/r.life;if(p>=1){RINGS.splice(i,1);continue}if(p<0)continue;
    const rad=r.r0+(r.r1-r.r0)*(1-Math.pow(1-p,3));ctx.globalAlpha=(1-p)*.9;ctx.strokeStyle=r.col;ctx.lineWidth=r.w*(1-p)+1;
    ctx.beginPath();ctx.ellipse(r.x,r.y,rad,rad*.42,0,0,7);ctx.stroke();ctx.globalAlpha=1}}
function bossBlast(t){const x=t.x,y=t.y-20*t.s,s=t.s;
  flash();camShake(16);hitStop=Math.max(hitStop,.12);sfx('fire2',{vol:1});sfx('roar2',{vol:.8});
  fx('boom',x,y,{s:2.6*s/2,force:true});fx('shock',x,t.y,{s:9,force:true});
  for(let k=0;k<5;k++)setTimeout(()=>{fx('boom',x+(Math.random()-.5)*70*s,y+(Math.random()-.5)*50*s,{s:1+Math.random()*.8,force:true});camShake(6)},80+k*90);
  RINGS.push({x,y:t.y,r0:10,r1:WW*.9,w:10,col:'#fff6c0',t0:performance.now(),life:700},{x,y:t.y,r0:6,r1:WW*.6,w:6,col:'#ff8a3a',t0:performance.now()+90,life:650});
  for(let q=0;q<70;q++){const a=Math.random()*Math.PI*2,sp=120+Math.random()*320;pAdd(x,y,Math.cos(a)*sp,Math.sin(a)*sp*.6-80,.9+Math.random()*.7,q%3?(q%2?'#ff8a3a':'#ffd24a'):'#3a2a1f',q%3?3.5:4.5,380,0)}
  for(let q=0;q<40;q++)setTimeout(()=>pAdd(x+(Math.random()-.5)*40,y-10,(Math.random()-.5)*260,-200-Math.random()*200,1.6,Math.random()<.8?'#ffd24a':'#fff6b0',3,420,0),q*12)}
function bossIntro(B){const o=$('bossIn');if(!o)return;
  o.querySelector('.bn').textContent=B.bossName||'Jefe';o.querySelector('.bt').textContent=B.bossTitle||'';
  const pc=o.querySelector('.bp');pc.textContent='';try{pc.append(cvIcon(B.key,96))}catch(e){}
  o.hidden=false;o.classList.remove('go');void o.offsetWidth;o.classList.add('go');clearTimeout(o._t);o._t=setTimeout(()=>{o.hidden=true;o.classList.remove('go');if(B.tip)toast(B.tip,4000)},2600);
  sfx('roar2',{vol:.7});if(navigator.vibrate)try{navigator.vibrate([60,40,120])}catch(e){}}

/* ---------- vigilante: nunca quedarse en pausa sin ventanas abiertas ---------- */
let pauseIdle=0;
setInterval(()=>{try{
  if(!G||G.pro||G.mode||phase!=='pause'){pauseIdle=0;return}
  const open=['pop','gacha','story','evo','adv','shop','menu'].some(id=>{const e=$(id);return e&&!e.hidden});
  if(open||cineBusy||(typeof POPQ!=='undefined'&&POPQ.length)){pauseIdle=0;return}
  if((pauseIdle+=500)>=1500){pauseIdle=0;units=units.filter(u=>u.side===0&&!u.dead);startMarch()}
}catch(e){}},500);

/* ---------- combos de clase: panel y HUD ---------- */
function comboCounts(){return roleCount(formation().map(p=>p.tier))}
function comboPanel(){const box=el('div','combox'),cnt=comboCounts(),S=comboEval(cnt);
  box.append(txt('h3','fd','Combos de clase'),txt('div','s','Se activan al desplegar según las tropas en campo y valen toda la oleada.'));
  const tag=(now,nx)=>now&&nx?' <i>ACTIVO</i>':now?' <i class="warn">ACTIVO · repón bajas o se pierde</i>':nx?' <i class="nx">LISTO · próxima oleada</i>':'';
  COMBOS.forEach(c=>{const on=COMBO[c.k]||S.on[c.k],r=el('div','cbrow'+(on?' on':''));
    const reqs=c.req.map(q=>{const have=cnt[q[0]]||0,need=comboNeed(q),R=RLI[q[0]];return '<span class="'+(have>=need?'ok':'no')+'">'+R[0]+' '+R[1]+' '+have+'/'+need+'</span>'}).join(' ');
    r.innerHTML='<div class="cic">'+c.ic+'</div><div><b>'+c.n+tag(!!COMBO[c.k],!!S.on[c.k])+'</b><div class="creq">'+reqs+'</div><div class="s">'+c.d+'</div></div>';box.append(r)});
  const F=FBON[G.fac];if(F){const r=el('div','cbrow fb'+(S.fac||FACB?' on':''));r.innerHTML='<div class="cic">'+F[1]+'</div><div><b>'+F[0]+tag(FACB,S.fac)+'</b><div class="s">'+F[2]+' ('+S.n+'/2)</div></div>';box.append(r)}
  return box}
function comboHud(){const e=$('combos');if(!e||!G)return;const hide=G.pro||G.mode==='wb';e.hidden=hide;if(hide)return;
  const sig=COMBOS.map(c=>COMBO[c.k]?1:0).join('')+(FACB?1:0);if(e._s===sig)return;e._s=sig;e.textContent='';
  COMBOS.forEach(c=>{const b=txt('button','cchip'+(COMBO[c.k]?' on':''),c.ic);b.dataset.combo=c.k;e.append(b)});
  const F=FBON[G.fac];if(F){const b=txt('button','cchip fb'+(FACB?' on':''),F[1]);b.dataset.combo='fac';e.append(b)}}
setInterval(()=>{try{comboHud()}catch(e){}},500);
function comboCard(k){const cnt=comboCounts(),S=comboEval(cnt);
  if(k==='fac'){const F=FBON[G.fac];toast(F[1]+' '+F[0]+(FACB?' · ACTIVO':' · inactivo')+' — '+F[2]+' (ahora '+S.n+'/2 combos)',4200);return}
  const c=COMBOS.find(x=>x.k===k);if(!c)return;
  toast(c.ic+' '+c.n+(COMBO[k]?' · ACTIVO':' · inactivo')+' — '+c.req.map(q=>RLI[q[0]][1]+' '+(cnt[q[0]]||0)+'/'+comboNeed(q)).join(', ')+'. '+c.d,4200)}

/* ---------- enfermería: los heridos vuelven solos (1 cada 15 s de juego) ---------- */
/* Enfermería: cura a todos los heridos en ~2 min (por tandas cada 2 s), no de a uno. */
let healT=0,healMax=0;function infirmary(dt){if(!G||G.pro||G.mode)return;const n=lostN();if(!n){healMax=0;return}if(n>healMax)healMax=n;healT+=dt;if(healT<2)return;healT=0;
  let k=Math.max(1,Math.ceil(healMax/HEALN));for(let pass=0;pass<9&&k>0;pass++)for(const id of ids()){if(k<=0)break;if(lostOf(id)>0){G.lost[id]--;k--;if(G.lost[id]<=0)delete G.lost[id]}}}
/* Reclutamiento automático: el Cuartel suma tropas básicas solo, gratis y sin conexión, hasta llenarse. */
const HEALN=60,REC0=4,RECK=.12,RECYC=[0,2,0,1,2];let recT=0,recI=0;
const recInt=()=>REC0/(1+RECK*G.up.cuartel);
function recTier(){const ok=RECYC.filter(i=>TIERS[i].unlock<=Math.max(1,G.best));const i=ok[recI%ok.length];recI++;return i}
function addTroop(i){G.own[ids()[i]]++} /* entran a la cancha en la próxima marcha (deploy) */
function recruitTick(dt){if(!G||G.pro||G.mode)return;if(totalOwn()>=cap()){recT=0;return}recT+=dt;const iv=recInt();
  while(recT>=iv&&totalOwn()<cap()){recT-=iv;addTroop(recTier());track('recAuto')}}
function offRecruit(away){if(!G||G.pro)return 0;let n=Math.min(Math.max(0,cap()-totalOwn()),Math.floor(away/recInt()));for(let k=0;k<n;k++){const id=ids()[recTier()];G.own[id]++}if(away>120)G.lost={};return n}
/* Compra directa: eliges el tipo. Precio según la fuerza de la tropa, algo más caro que el portal en promedio (el portal da fichas y rarezas). */
const buyCost=i=>Math.round(pullCost('t',1)*1.25*Math.sqrt(TIERS[i].hp*TIERS[i].atk+(TIERS[i].heal||0)*60)/26.5);
function buyTroop(i,n){n=n||1;let k=0;const T=TIERS[i];if(!G||G.best<T.unlock)return 0;while(k<n&&totalOwn()<cap()){const c=buyCost(i);if(G.gold<c)break;G.gold-=c;addTroop(i);k++}if(k){track('buyTroop',k);save()}return k}

/* ================= Puerta para simulaciones (game/tools/sim) =================
   Solo existe si la página se abre con ?sim=1. Es un CONTRATO ESTABLE: los scripts de simulación usan
   únicamente SIMAPI. Si cambias el combate, la economía o nombres internos, actualiza este bloque
   (no los scripts) y sube "version" solo si cambia la forma de usarlo. */
if(/[?&]sim=1/.test(location.search))window.SIMAPI=(()=>{
  let simT=0,vT=0,vQ=[],vId=0;
  // Reloj virtual: los setTimeout del juego (efectos de habilidades, golpes retrasados) corren en TIEMPO DE JUEGO,
  // no en tiempo real. Sin esto las habilidades de héroes se aplicaban tarde o nunca en las simulaciones.
  const vFlush=all=>{for(let g=0;g<50;g++){const due=vQ.filter(o=>all||o.t<=vT+1e-9);if(!due.length)return;vQ=vQ.filter(o=>!due.includes(o));due.sort((a,b)=>a.t-b.t).forEach(o=>{try{o.fn(...o.a)}catch(e){}})}};
  const vOn=()=>{window.setTimeout=(fn,ms,...a)=>{if(typeof fn!=='function')return 0;vQ.push({id:++vId,t:vT+(+ms||0)/1000,fn,a});return vId};window.clearTimeout=id=>{vQ=vQ.filter(o=>o.id!==id)}};
  const tick=dt=>{step(dt);vT+=dt;vFlush(false)};
  let casts=0;const _ah=applyHero;applyHero=function(){casts++;return _ah.apply(this,arguments)};
  const OVER=['pop','gacha','story','evo','adv'];
  const blocked=()=>phase==='pause'||OVER.some(id=>$(id)&&!$(id).hidden);
  const snap=()=>({wave:G.wave,best:G.best,t:Math.round(simT),phase,farm:!!G.farm,pow:Math.round(power()),powReal:Math.round(power(true)),rec:Math.round(wavePow(G.wave)),
    nextChance:winP(power(true),wavePow(G.wave+1)),gold:Math.round(G.gold),gems:G.gems,own:totalOwn(),cap:cap(),lost:lostN(),
    lvl:ids().map(id=>G.lvl[id]).join('/'),vet:ids().map(id=>vetRank(id)).join(''),combos:Object.keys(COMBO).join(','),
    heroes:Object.keys(G.heroes).length,team:G.team.join(','),up:[G.up.atk,G.up.hp,G.up.tesoro,G.up.cuartel].join('/'),build:window.BUILD||''});
  function closeOverlays(){let n=0;for(let i=0;i<8;i++){let did=false;
    if(!$('gacha').hidden){const b=$('gClose');if(b&&b.offsetParent)b.click();else{const s=$('gSkip');s&&s.click()}did=true}
    else if(!$('story').hidden){const b=$('storyB');if(b&&!b.hidden)b.click();else{const k=document.querySelector('#story button:not([hidden])');if(k)k.click();else $('story').click()}did=true}
    else if(!$('pop').hidden){const bs=[...document.querySelectorAll('#popF button')].filter(b=>!b.disabled);const b=bs.find(b=>/Reponer todo|Reponer lo que alcance|Reclamar|Continuar|Aceptar|Genial|Cerrar|OK|Listo|Recoger/i.test(b.textContent))||bs[bs.length-1];if(b)b.click();else $('pop').hidden=true;did=true}
    else if(!$('evo').hidden){$('evo').click();did=true}
    if(!did)break;n++}
    /* como el vigilante de pausa (que en simulación no corre porque el reloj está detenido) */
    if(!n&&phase==='pause'&&!G.mode&&!G.pro&&!cineBusy&&!(typeof POPQ!=='undefined'&&POPQ.length)&&!OVER.some(id=>$(id)&&!$(id).hidden)){units=units.filter(u=>u.side===0&&!u.dead);startMarch();n=1}
    return n}
  return{version:1,
    ready:()=>!$('load'),
    // Partida nueva sin pasar por la pantalla de inicio (sin servidor, sin tutorial, modo automático).
    newGame(fac){try{localStorage.setItem('legApi','http://127.0.0.1:1')}catch(e){}const f=(fac===1||fac==='monstruos')?'monstruos':'humanos';
      const s=fresh(f);s.tut=99;s.auto=true;begin(s);closeOverlays();window.requestAnimationFrame=()=>0;vOn();simT=0;return f},
    // Avanza el combate "sec" segundos de juego (se detiene antes si se abre una ventana o hay pausa).
    // "waves" trae una foto del estado cada vez que cambió la oleada.
    run(sec){const N=Math.round(sec*30),lost=[],waves=[];let n=0;while(n<N&&!blocked()){const w0=G.wave;tick(1/30);simT+=1/30;n++;if(G.wave<w0)lost.push(w0);if(G.wave!==w0)waves.push(snap())}
      if(blocked())vFlush(true);return{t:simT,ran:n/30,wave:G.wave,best:G.best,blocked:blocked(),lost,waves}},
    blocked,closeOverlays,state:snap,
    // Acciones de jugador
    refill:()=>refill(false),
    troopCost:n=>pullCost('t',n),troopShop:()=>ids().map((id,i)=>{const T=TIERS[i];return{i,role:T.role,unlocked:T.unlock<=G.best,cost:buyCost(i),pow:Math.sqrt(T.hp*T.atk)*statMult(G.lvl[id])*vetMult(id)}}),buyTroop:(i,n)=>buyTroop(i,n),recInt:()=>recInt(),summonTroops:n=>{const c=pullCost('t',n);if(G.gold<c)return 0;pull('t',n);return n},
    summonHeroes:n=>{if(G.gems<pullCost('h',n))return 0;pull('h',n);return n},freePulls:()=>{try{pull('h',0)}catch(e){}},
    upgradeAll(frac){const keep=G.gold*(1-(frac==null?1:frac));G.gold-=keep;upAll();G.gold+=keep},
    ecoCost:k=>ecoCost(k,G.up[k]),buyEco(k){if(G.up[k]>=ECO[k].max+(ECO[k].off||0)||(k==='cuartel'&&cap()>=CAPMAX))return false;const c=ecoCost(k,G.up[k]);if(G.gold<c)return false;G.gold-=c;G.up[k]++;return true},
    equipBest(){G.team=HEROES[G.fac].filter(h=>G.heroes[h[0]]).sort((a,c)=>(c[3]*10+G.heroes[c[0]].stars)-(a[3]*10+G.heroes[a[0]].stars)).slice(0,3).map(h=>h[0])},
    challenge:()=>{if(G.farm)challenge()},
    // Para la IA "lista": estado por tipo de tropa, composición de oleadas futuras y acciones finas.
    army:()=>ids().map((id,i)=>{const T=TIERS[i],l=G.lvl[id],e=EVO.indexOf(l+1);return{i,id,role:T.role,own:G.own[id]||0,lost:lostOf(id),off:!!(G.off&&G.off[id]),lvl:l,
      unlocked:G.best>=T.unlock,fichas:G.fichas[id]||0,evoNeed:e>=0?EVOF[e]:0,cost:upCost(i),
      unit:Math.sqrt(T.hp*T.atk)*statMult(l)*vetMult(id),next:Math.sqrt(T.hp*T.atk)*statMult(l+1)*vetMult(id),canFuse:canFuse(i)}}),
    waveRoles(w){const P=planWave(w),c={};P.tiers.forEach(t=>{const r=TIERS[t].role;c[r]=(c[r]||0)+1});const b=bossInfo(w,true);return{n:P.n,roles:c,boss:w%5?null:{sup:!!b.sup,role:b.sup?null:TIERS[b.bt].role}}},
    adv:(a,b)=>advK(a,b),
    // Mínimo por rol que exigen los combos activos (para no romperlos al fusionar).
    comboNeeds:()=>{const o={};for(const c of COMBOS)if(COMBO[c.k])c.req.forEach(q=>{o[q[0]]=Math.max(o[q[0]]||0,comboNeed(q))});return o},
    pullOdds:()=>{const ok=TIERS.map((t,i)=>i).filter(i=>TIERS[i].unlock<=G.best),o=oddsFor('t'),out={};let tot=0;
      o.forEach((p,r)=>{let rr=r,pool=ok.filter(i=>TRAR[i]===rr);while(!pool.length&&rr>0){rr--;pool=ok.filter(i=>TRAR[i]===rr)}pool.forEach(i=>{out[i]=(out[i]||0)+p/pool.length});tot+=p});
      for(const k in out)out[k]/=tot;return out},
    // Héroes del equipo: nivel, costo de entrenar y poder que suma un nivel más (mismo cálculo que power()).
    heroes:()=>G.team.filter(id=>G.heroes[id]&&(G.heroes[id].lvl||0)<heroLvlCap(heroOf(id)[3])).map(id=>{const st=G.heroes[id],p0=power();st.lvl=(st.lvl||0)+1;const g=power()-p0;st.lvl--;return{id,lvl:st.lvl||0,cost:heroTrainCost(st),gain:g}}),
    trainHero(id){const st=G.heroes[id],c=st&&heroTrainCost(st);if(!st||G.gold<c||(st.lvl||0)>=heroLvlCap(heroOf(id)[3]))return false;G.gold-=c;st.lvl=(st.lvl||0)+1;return true},
    // Poder que suma subir un nivel a cada tipo de tropa (mismo cálculo que power()).
    troopGain:i=>{const id=ids()[i],p0=power();G.lvl[id]++;const g=power()-p0;G.lvl[id]--;return g},
    // Vista previa de habilidades (para capturas): prepara una pelea con el héroe, lo hace lanzar y dibuja cuadros.
    demoHero(id,w,L){this.setArmy(w||20,L||8);G.heroes[id]={stars:3,lvl:5};const ex=HEROES[G.fac].map(h=>h[0]).filter(x=>x!==id).slice(0,2);ex.forEach(x=>G.heroes[x]={stars:2,lvl:3});G.team=[id,...ex];try{buildHUD()}catch(e){}G.farm=true;G.wave=w||20;G.mode=null;units=[];projs=[];$('pop').hidden=true;POPQ.length=0;startMarch();return true},
    castNow(id){const u=units.find(o=>o.hid===id&&!o.dead);if(!u)return 'sin héroe';u.en=100;castHero(u);return phase},
    frame(n){for(let k=0;k<(n||1);k++){tick(1/30);simT+=1/30;camUpdate(1/30)}draw();try{refreshUI()}catch(e){}return{phase,foes:units.filter(u=>u.side===1&&!u.dead).length,big:BIG.map(b=>[b.type,b.img,b.an,Math.round(b.x),Math.round(b.y),Math.round(b.w||0),b.sc,+b.k.toFixed(2)].join(' ')),cam:[WW,WH]}},
    upgrade:i=>upgradeTroop(i),fuse:i=>{if(!canFuse(i))return false;fuse(i);return true},
    // Calibración: ejército tipo de nivel L para la oleada w, y una pelea aislada (1 = victoria).
    calibMode(){vOn()},
    setBest(w){G.best=w;buildHUD();return w},
  bossState(){return units.filter(u=>u.side===1&&!u.dead).slice(0,8).map(u=>({id:u.id,boss:u.boss,bm:u.bm,hp:Math.round(u.hp),max:Math.round(u.max),x:Math.round(u.x),y:Math.round(u.y),under:u.under,air:u.air,tgt:u.tgt&&u.tgt.id})).concat([{phase,mine:units.filter(u=>u.side===0&&!u.dead).length,pending:!!pendingBoss,bossOn,WW:Math.round(WW)}])},
  setArmy(w,L){const ok=TIERS.map((t,i)=>i).filter(i=>TIERS[i].unlock<=w),W=[3,3,2,2,1.5,1.5,1,1,1];G.up.cuartel=Math.min(10,Math.floor(w/2.5));const cp=cap();
      const ws=ok.reduce((a,i)=>a+W[i],0);ids().forEach((id,i)=>{G.own[id]=ok.includes(i)?Math.max(1,Math.round(cp*W[i]/ws)):0;G.lvl[id]=Math.round(L);G.fichas[id]=0});
      G.up.atk=G.up.hp=Math.round(L*1.5);G.team=[];G.heroes={};G.lost={};G.vx={};G.off={};G.best=w;return{pow:Math.round(power(true)),rec:Math.round(wavePow(w))}},
    // Pelea aislada con un ejército a medida: own/lvl por tipo (9 valores). Devuelve 1/0, segundos y sobrevivientes por bando.
    fightArmy(w,own,lvl,team){this.setArmy(w,10);ids().forEach((id,i)=>{G.own[id]=own[i];G.lvl[id]=lvl[i]});if(team){G.heroes={};team.forEach(([id,st,l])=>G.heroes[id]={stars:st||1,lvl:l||0});G.team=team.map(t=>t[0])}G.up.atk=G.up.hp=Math.round(lvl.reduce((a,b)=>a+b,0)/lvl.length*1.5);
      G.farm=true;G.wave=w;G.mode=null;units=[];projs=[];G.lost={};$('pop').hidden=true;POPQ.length=0;cds=[0,0,0];startMarch();
      const pow0=Math.round(power());vQ=[];cineBusy=false;casts=0;let n=0,r=0;while(n<30*240){tick(1/30);n++;if(phase==='won'){r=1;break}if(phase==='lost')break;if(phase==='pause')phase='battle'}
      const al=s=>units.filter(u=>u.side===s&&!u.dead),en=al(1),ro={};en.forEach(u=>{ro[u.role]=(ro[u.role]||0)+1});
      const hpf=s=>{const a=units.filter(u=>u.side===s&&!u.hero);return a.reduce((x,u)=>x+(u.dead?0:Math.max(0,u.hp)),0)/Math.max(1,a.reduce((x,u)=>x+u.max,0))};
      return{win:r,t:Math.round(n/30),pow:pow0,mine:al(0).length,foes:en.length,foeRoles:ro,combos:Object.keys(COMBO).join(','),myHp:+hpf(0).toFixed(3),foeHp:+hpf(1).toFixed(3),casts}},
    // Héroes: lista del bando, poder con un equipo dado (sin cambiar nada) y equipar.
    heroList:()=>HEROES[G.fac].map(h=>({id:h[0],name:h[1],rar:h[3],sk:(HSK[h[0]]||[])[1]||'',bonus:h[7],cap:heroLvlCap(h[3])})),
    owned:()=>Object.keys(G.heroes).map(id=>({id,rar:heroOf(id)[3],stars:G.heroes[id].stars,lvl:G.heroes[id].lvl||0})),
    teamPower(t){const old=G.team;G.team=t.filter(id=>G.heroes[id]);const p=power();G.team=old;return Math.round(p)},
    setTeam(t){G.team=t.filter(id=>G.heroes[id]).slice(0,3);return G.team.join(',')},
    // Compras simuladas (jugador que paga): dar un héroe o gemas.
    giveHero(id,stars){if(!heroOf(id))return false;G.heroes[id]=G.heroes[id]||{stars:0,lvl:0};G.heroes[id].stars=Math.max(G.heroes[id].stars,stars||1);if(!G.team.includes(id)){G.team.unshift(id);G.team=G.team.slice(0,3)}return true},
    addGems(n){G.gems+=n;return G.gems},
    save:()=>JSON.parse(JSON.stringify(G)),power:()=>Math.round(power()),
    // Recompensas que un jugador real reclama: misiones (y cofre diario), ruta de 7 días, calendario y pase gratis. Devuelve gemas ganadas.
    claimAll(){const g0=G.gems;try{ensureMissions()}catch(e){}
      if(G.ms){G.ms.list.forEach((m,i)=>{if(!m.c&&m.p>=m.n)claim(i,true)});if(!G.ms.bonus&&G.ms.list.every(m=>m.c)){G.ms.bonus=true;gainGems(100);G.mfr=(G.mfr||0)+2}}
      if(G.r7){const day=dayNum()-G.r7.start+1;R7.forEach((r,i)=>{if(!G.r7.c.includes(i)&&i+1<=day&&r[1]()){G.r7.c.push(i);grant(r[2].map(x=>Object.assign({},x)))}})}
      if(G.cal&&G.cal.last!==dayNum()){const nx=(G.cal.d%7)+1;G.cal.d=nx;G.cal.last=dayNum();grant(CAL[nx-1].map(x=>Object.assign({},x)))}
      if(G.bp){const lv=Math.min(BPL,Math.floor((G.bp.xp||0)/100));for(let l=1;l<=lv;l++)if(!G.bp.fc.includes(l)){G.bp.fc.push(l);grant(bpFree(l).map(x=>Object.assign({},x)))}}
      return G.gems-g0},
    useFreeTen(){if(!(G.freeTen>0))return 0;try{pull('h',10)}catch(e){}return 10},
    // Formación: poder con cada una (la IA elige la mejor) y cambiarla.
    forms:()=>Object.keys(FORMS).map(k=>{const o=G.form;G.form=k;const p=Math.round(power());G.form=o;return{k,p}}),
    setForm(k){if(!FORMS[k])return false;G.form=k;return true},
    // Renacer: esencias que daría y renacer (reinicia la campaña, conserva héroes y gemas; cada esencia +4% permanente).
    // Simulación por días: el reloj del juego avanza "sec" segundos (misiones, calendario e invocaciones gratis se reinician solos)
    // y se cobra el oro de ausencia como al volver al juego (tope 8 h, x2 si mira el anuncio). Devuelve el oro ganado.
    offline(sec,ad){if(window.__simClock)window.__simClock.add(sec*1000);const g=offGold(sec)*(ad?2:1);G.gold+=g;try{ensureMissions()}catch(e){}return Math.round(g)},
    unlocks:()=>(typeof UNL!=='undefined'?UNL:[]).map(u=>({k:u[0],w:u[1],n:u[2]})),
    arb:()=>Object.keys(ARB).map(k=>({k,r:ARB[k][0],lv:al(k),max:ARB[k][3],cost:arbCost(k),lock:arbLock(k)})),arbFree:()=>arbFree(),arbBuy:k=>arbBuy(k),setArb(o){G.arb=Object.assign({},o);return true},showTree(ess){if(ess!=null)G.ess=ess;reinoSub='ren';openTab('eco');return true},
    // Torre: pelea el piso f con el ejército actual (rule: forzar una regla o 'none'). 1 = victoria.
    towerFight(f,rule){const keep={w:G.wave,f:G.tw.f,lost:JSON.stringify(G.lost),vx:JSON.stringify(G.vx)};twForce=rule||null;G.tw.f=f;G.mode='tower';units=[];projs=[];pendingBoss=null;bossOn=false;$('pop').hidden=true;POPQ.length=0;cds=[0,0,0];vQ=[];cineBusy=false;startMarch();
      let n=0,r=0;while(n<30*240){tick(1/30);n++;if(!units.some(u=>u.side===1&&!u.dead)&&!pendingBoss&&phase==='battle'){r=1;break}if(!units.some(u=>u.side===0&&!u.dead)&&phase==='battle')break;if(phase==='pause')break}
      const won=r||(phase==='pause'&&G.tw.f>f)?1:0;twForce=null;G.mode=null;G.tw.f=keep.f;G.wave=keep.w;G.lost=JSON.parse(keep.lost);G.vx=JSON.parse(keep.vx);$('pop').hidden=true;POPQ.length=0;units=[];projs=[];pendingBoss=null;startMarch();return won},
    essGain:()=>essGain(),rebirth(){const n=essGain();if(n<1)return 0;rebirth();closeOverlays();return n},
    heroPullCost:n=>pullCost('h',n),
    // Calibración de héroes: cambia los parámetros de fuerza sin volver a armar el juego (solo en simulación).
    heroParams(o){if(o){if(o.rmult)o.rmult.forEach((v,i)=>RMULT[i]=v);if(o.hstar)o.hstar.forEach((v,i)=>HSTAR[i]=v);if(o.hlvl)HLVL=o.hlvl;if(o.hwk!=null)HWK=o.hwk;if(o.hw0)HW0=o.hw0;if(o.hwk2!=null)HWK2=o.hwk2;if(o.hadj)Object.assign(HADJ,o.hadj);if(o.spas)o.spas.forEach((v,i)=>SPAS[i]=v)}return{rmult:RMULT.slice(),hstar:HSTAR.slice(),hlvl:HLVL,hwk:HWK,hw0:HW0,hadj:Object.assign({},HADJ)}},
    fight(w,L){this.setArmy(w,L);G.farm=true;G.wave=w;G.mode=null;units=[];projs=[];G.lost={};$('pop').hidden=true;POPQ.length=0;cds=[0,0,0];startMarch();
      vQ=[];cineBusy=false;let n=0;while(n<30*240){tick(1/30);n++;if(phase==='won')return 1;if(phase==='lost')return 0;if(phase==='pause')phase='battle'}return 0}};
})();
