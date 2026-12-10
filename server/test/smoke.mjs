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
const cheat = await call('PUT', `/s/${sid}/save`, { save: { ...save1, gems: 999999 }, ver: 1 }, T); ok(cheat.s === 422 && cheat.j.issues.includes('gems'), 'antitrampas: 999.999 gemas bloqueadas');
const cheat2 = await call('PUT', `/s/${sid}/save`, { save: { ...save1, best: 500 }, ver: 1 }, T); ok(cheat2.s === 422 && cheat2.j.issues.includes('best'), 'antitrampas: 500 oleadas de golpe bloqueadas');
const cheat3 = await call('PUT', `/s/${sid}/save`, { save: { ...save1, own: { goblin: 999, orco: 999 }, lvl: { goblin: 90, orco: 90 } }, ver: 1 }, T); ok(cheat3.s === 422 && cheat3.j.issues.includes('power'), 'antitrampas: ejército inflado bloqueado');
const legit = await call('PUT', `/s/${sid}/save`, { save: { ...save1, best: 9, gems: 700, own: { goblin: 14, orco: 8 }, lvl: { goblin: 7, orco: 4 } }, ver: 1 }, T); ok(legit.s === 200, 'antitrampas: progreso normal rápido aceptado');
const tb = await call('POST', `/s/${sid}/iap/test`, { productId: 'g2600' }, T); ok(tb.s === 200, 'compra de prueba registrada');
const p3 = await call('PUT', `/s/${sid}/save`, { save: { ...save1, best: 10, gems: 3350, own: { goblin: 14, orco: 8 }, lvl: { goblin: 7, orco: 4 } }, ver: legit.j.ver, power: 2500 }, T); ok(p3.s === 200, 'antitrampas: gemas de compra de prueba aceptadas');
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
console.log(fails ? `\n${fails} pruebas fallaron` : '\nTodas las pruebas pasaron');
process.exit(fails ? 1 : 0);
