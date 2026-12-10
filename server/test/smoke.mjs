// Pruebas rápidas contra el servidor local (npm run dev en otra terminal)
const API = process.env.API || 'http://127.0.0.1:8787';
let fails = 0;
const ok = (c, msg) => { console.log((c ? '✔ ' : '✘ ') + msg); if (!c) fails++; };
async function call(method, path, body, token) {
  const r = await fetch(API + path, { method, headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) },
    body: body ? JSON.stringify(body) : undefined });
  let j = null; try { j = await r.json(); } catch {}
  return { s: r.status, j };
}

const h = await call('GET', '/health'); ok(h.s === 200, 'servidor responde');
const cf = await call('GET', '/config'); ok(cf.s === 200 && 'googleClientId' in cf.j, 'config pública');
const g = await call('POST', '/auth/guest', { name: 'Daniel' }); ok(g.s === 201 && g.j.token, 'crear cuenta invitado');
const T = g.j.token;
ok((await call('POST', '/auth/guest', { name: 'x' })).s === 400, 'nombre muy corto rechazado');
ok((await call('GET', '/me')).s === 401, 'sin sesión → 401');
const me = await call('GET', '/me', null, T); ok(me.s === 200 && me.j.account.name === 'Daniel', 'ver perfil');
ok(me.j.servers.length >= 2 && me.j.servers[0].recommended, 'lista de servidores con recomendado');
const sid = me.j.servers[0].id;
ok((await call('GET', `/s/${sid}/save`, null, T)).s === 404, 'sin personaje aún');
ok((await call('POST', `/s/${sid}/character`, { fac: 'monstruos' }, T)).s === 201, 'crear personaje (monstruos)');
const again = await call('POST', `/s/${sid}/character`, { fac: 'humanos' }, T);
ok(again.s === 409 && again.j.error === 'fac_locked', 'bando permanente: no se puede cambiar');
ok((await call('DELETE', `/s/${sid}/character`, null, T)).s === 403, 'borrar personaje bloqueado (no es dev)');

const save1 = { fac: 'monstruos', wave: 3, best: 3, gems: 300, gold: 500, own: { goblin: 10, orco: 6 }, lvl: { goblin: 5, orco: 3 } };
const p1 = await call('PUT', `/s/${sid}/save`, { save: save1, ver: 0, power: 1200 }, T); ok(p1.s === 200 && p1.j.ver === 1, 'subir partida');
const p2 = await call('PUT', `/s/${sid}/save`, { save: { ...save1, best: 4 }, ver: 0 }, T); ok(p2.s === 409, 'versión vieja → conflicto');
const wrongFac = await call('PUT', `/s/${sid}/save`, { save: { ...save1, fac: 'humanos' }, ver: 1 }, T); ok(wrongFac.s === 409, 'partida con otro bando rechazada');
const cheat = await call('PUT', `/s/${sid}/save`, { save: { ...save1, gems: 999999 }, ver: 1 }, T); ok(cheat.s === 200 && cheat.j.gems === 300, 'antitrampas: 999.999 gemas ignoradas (manda el saldo del servidor)');
let V = cheat.j.ver;
const cheat2 = await call('PUT', `/s/${sid}/save`, { save: { ...save1, best: 500 }, ver: V }, T); ok(cheat2.s === 422 && cheat2.j.issues.includes('best'), 'antitrampas: 500 oleadas de golpe bloqueadas');
const cheat3 = await call('PUT', `/s/${sid}/save`, { save: { ...save1, own: { goblin: 999, orco: 999 }, lvl: { goblin: 90, orco: 90 } }, ver: V }, T); ok(cheat3.s === 422 && cheat3.j.issues.includes('power'), 'antitrampas: ejército inflado bloqueado');
const legit = await call('PUT', `/s/${sid}/save`, { save: { ...save1, best: 9, gems: 700, own: { goblin: 14, orco: 8 }, lvl: { goblin: 7, orco: 4 } }, ver: V }, T); ok(legit.s === 200, 'antitrampas: progreso normal rápido aceptado');
const tb = await call('POST', `/s/${sid}/iap/test`, { productId: 'g2600' }, T); ok(tb.s === 200, 'compra de prueba registrada');
const p3 = await call('PUT', `/s/${sid}/save`, { save: { ...save1, best: 10, gems: 3350, own: { goblin: 14, orco: 8 }, lvl: { goblin: 7, orco: 4 } }, ver: legit.j.ver, power: 2500 }, T); ok(p3.s === 200 && p3.j.gems === 2900, 'compra de prueba suma al saldo del servidor');
const dl = await call('GET', `/s/${sid}/save`, null, T); ok(dl.s === 200 && dl.j.save.best === 10, 'descargar partida');

const g2 = await call('POST', '/auth/guest', { name: 'Rival' }); await call('POST', `/s/${sid}/character`, { fac: 'humanos' }, g2.j.token);
await call('PUT', `/s/${sid}/save`, { save: { fac: 'humanos', best: 6, gems: 10, own: { soldado: 8, arquera: 4 }, lvl: { soldado: 5 }, team: [], heroes: {}, up: { atk: 3, hp: 2 } }, ver: 0, power: 2600 }, g2.j.token);
const rk = await call('GET', `/s/${sid}/rank`, null, T); ok(rk.s === 200 && rk.j.top.length >= 2 && rk.j.top.some(x => x.name === 'Rival'), 'ranking por poder');
const iap = await call('POST', `/s/${sid}/iap`, { productId: 'g100', purchaseToken: 'abc' }, T); ok(iap.s === 501, 'compras: esperan configuración de Google Play');
ok([401, 501].includes((await call('POST', '/auth/google', { idToken: 'x.y.z' })).s), 'Google: rechaza token falso');
ok((await call('PATCH', '/me', { name: 'Dani' }, T)).s === 200, 'cambiar nombre');

const ar = await call('GET', `/s/${sid}/arena`, null, T); ok(ar.s === 200 && ar.j.opps.length === 3 && ar.j.me.tries === 5, 'arena: 3 rivales y 5 intentos');
ok(ar.j.opps.some(o => o.name === 'Rival' && o.army && o.army.fac === 'humanos'), 'arena: rival real con su ejército');
ok((await call('POST', `/s/${sid}/arena/fight`, { opp: 'bot0', win: true }, T)).s === 410, 'arena: el teléfono ya no puede declarar la victoria');
const f1 = await call('POST', `/s/${sid}/arena/start`, { opp: ar.j.opps.find(o => o.name === 'Rival').id, win: false }, T);
ok(f1.s === 200 && typeof f1.j.win === 'boolean' && f1.j.tries === 4 && f1.j.myPower > 0 && f1.j.oppPower > 0, 'arena: el servidor decide con el poder guardado');
ok((await call('POST', `/s/${sid}/arena/start`, { opp: 'bot9' }, T)).s === 404, 'arena: rival inventado rechazado');
for (let i = 0; i < 4; i++) await call('POST', `/s/${sid}/arena/start`, { opp: 'bot1' }, T);
ok((await call('POST', `/s/${sid}/arena/start`, { opp: 'bot0' }, T)).s === 429, 'arena: máximo 5 combates por día');
const ra = await call('GET', `/s/${sid}/rank?by=arena`, null, T); ok(ra.s === 200 && 'arena' in ra.j.top[0], 'ranking de arena');
// ---------- economía en el servidor ----------
const eg = await call('POST', '/auth/guest', { name: 'Economia' }); const E = eg.j.token;
await call('POST', `/s/${sid}/character`, { fac: 'humanos' }, E);
await call('PUT', `/s/${sid}/save`, { save: { fac: 'humanos', best: 12, gems: 300, own: { soldado: 5 } }, ver: 0 }, E);
const e0 = await call('POST', `/s/${sid}/gems/sync`, { earned: 0 }, E); ok(e0.s === 200 && e0.j.gems === 300, 'economía: saldo inicial 300');
const hack = await call('PUT', `/s/${sid}/save`, { save: { fac: 'humanos', best: 12, gems: 99999, own: { soldado: 5 } }, ver: 1 }, E);
const e1 = await call('POST', `/s/${sid}/gems/sync`, { earned: 0 }, E); ok(hack.s === 200 && e1.j.gems === 300, 'economía: la partida no puede fijar las gemas');
const e2 = await call('POST', `/s/${sid}/gems/sync`, { earned: 1e9 }, E); ok(e2.j.gems < 5000 && e2.j.dropped > 0, 'economía: ganancias imposibles se recortan');
const bal = e2.j.gems;
const s1 = await call('POST', `/s/${sid}/summon`, { kind: 'h', n: 1 }, E); ok(s1.s === 200 && s1.j.results.length === 1 && s1.j.gems === bal - 100, 'invocación x1 cobra 100 en el servidor');
const s10 = await call('POST', `/s/${sid}/summon`, { kind: 'h', n: 10, tut: true }, E); ok(s10.s === 200 && s10.j.results.length === 10 && s10.j.gems === bal - 100 && s10.j.results.some(x => x.r >= 2), 'x10 del tutorial gratis y con épico garantizado');
const s10b = await call('POST', `/s/${sid}/summon`, { kind: 'h', n: 10, tut: true }, E); ok(s10b.s === 402 || (s10b.s === 200 && s10b.j.gems === bal - 1000), 'el x10 del tutorial no se repite');
const fr = await call('POST', `/s/${sid}/summon`, { kind: 't', n: 0 }, E); const fr2 = await call('POST', `/s/${sid}/summon`, { kind: 't', n: 0 }, E);
ok(fr.s === 200 && fr.j.results[0].id && fr2.s === 409, 'recluta gratis: una vez al día');
const poor = await call('POST', '/auth/guest', { name: 'Pobre' }); await call('POST', `/s/${sid}/character`, { fac: 'monstruos' }, poor.j.token);
await call('PUT', `/s/${sid}/save`, { save: { fac: 'monstruos', best: 3, gems: 50, own: { goblin: 3 } }, ver: 0 }, poor.j.token);
ok((await call('POST', `/s/${sid}/summon`, { kind: 'h', n: 10 }, poor.j.token)).s === 402, 'sin gemas suficientes: rechazado');
const tp = await call('POST', `/s/${sid}/iap/test`, { productId: 'welcome' }, poor.j.token); ok(tp.s === 200 && tp.j.gems === 1050 && tp.j.freeTen === 1, 'compra de prueba: gemas y x10 al saldo del servidor');
const ft = await call('POST', `/s/${sid}/summon`, { kind: 'h', n: 10 }, poor.j.token); ok(ft.s === 200 && ft.j.gems === 1050 && ft.j.freeTen === 0, 'x10 regalado se usa sin cobrar gemas');
const sk = await call('POST', `/s/${sid}/gems/spend`, { item: 'skin', id: 'esmeralda' }, poor.j.token); ok(sk.s === 200 && sk.j.gems === 550, 'aspecto cobrado en el servidor');
console.log(fails ? `\n${fails} pruebas fallaron` : '\nTodas las pruebas pasaron');
process.exit(fails ? 1 : 0);
