// Marcha de Legiones — API del juego (Cloudflare Worker + D1)
import { HttpError, now, randomToken, sha256, cleanName, readJson } from './util.js';
import { verifyGoogleIdToken, verifyPlayPurchase } from './google.js';
import { armyPower, winChance } from './power.js';
import { acceptEarned, summon, today, SKIN_PRICE, HERO_COST } from './economy.js';

// Catálogo de compras: lo que entrega el servidor por cada producto de Google Play.
// Los IDs deben coincidir con los productos creados en Play Console.
export const PRODUCTS = {
  welcome: [{ t: 'gems', v: 1000 }, { t: 'ten', v: 1 }, { t: 'skin', v: 'oro' }],
  pass:    [{ t: 'pass', v: 1 }],
  mweek:   [{ t: 'mfr', v: 30 }, { t: 'gems', v: 300 }],
  g100:    [{ t: 'gems', v: 100 }],
  g550:    [{ t: 'gems', v: 550 }],
  g1200:   [{ t: 'gems', v: 1200 }],
  g2600:   [{ t: 'gems', v: 2600 }],
  m10:     [{ t: 'mfr', v: 10 }],
  m50:     [{ t: 'mfr', v: 50 }],
  m160:    [{ t: 'mfr', v: 160 }],
  m350:    [{ t: 'mfr', v: 350 }],
};

const FACS = ['humanos', 'monstruos'];
const DAY = 86_400_000;

// ---------- respuesta / CORS ----------
function cors(env, req) {
  const allow = (env.ALLOW_ORIGIN || '*').split(',').map(s => s.trim());
  const origin = req.headers.get('origin') || '';
  return {
    'access-control-allow-origin': allow.includes('*') ? '*' : (allow.includes(origin) ? origin : allow[0]),
    'access-control-allow-methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'access-control-allow-headers': 'authorization,content-type',
    'access-control-max-age': '86400',
  };
}
const json = (data, status = 200, h = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...h } });

// ---------- sesiones ----------
async function newSession(env, accountId) {
  const token = randomToken();
  const t = now();
  await env.DB.prepare('INSERT INTO sessions (token_hash,account_id,created_at,last_seen) VALUES (?,?,?,?)')
    .bind(await sha256(token), accountId, t, t).run();
  return token;
}

async function auth(env, req) {
  const h = req.headers.get('authorization') || '';
  const tok = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!tok) throw new HttpError(401, 'no_session');
  const th = await sha256(tok);
  const row = await env.DB.prepare(
    'SELECT a.*, s.last_seen FROM sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token_hash=?').bind(th).first();
  if (!row) throw new HttpError(401, 'no_session');
  if (row.banned) throw new HttpError(403, 'banned', 'Cuenta suspendida');
  if (now() - row.last_seen > 3600_000) await env.DB.prepare('UPDATE sessions SET last_seen=? WHERE token_hash=?').bind(now(), th).run();
  return row;
}

async function newAccountId(env) {
  for (let i = 0; i < 8; i++) {
    const id = String(100000 + Math.floor(Math.random() * 899_999_999)).slice(0, 6 + Math.min(3, i));
    const ex = await env.DB.prepare('SELECT 1 FROM accounts WHERE id=?').bind(id).first();
    if (!ex) return id;
  }
  throw new HttpError(500, 'id_gen');
}

// ---------- servidores ----------
async function serverList(env, accountId) {
  const rs = await env.DB.prepare(
    `SELECT s.id,s.name,s.opened_at,s.cap,(SELECT COUNT(*) FROM characters c WHERE c.server_id=s.id) AS n
     FROM servers s WHERE s.hidden=0 ORDER BY s.opened_at DESC`).all();
  const mine = accountId ? (await env.DB.prepare(
    'SELECT server_id,fac,best,power FROM characters WHERE account_id=?').bind(accountId).all()).results : [];
  const newest = rs.results[0]?.id;
  return rs.results.map(s => {
    const full = s.n >= s.cap, ratio = s.n / s.cap;
    const status = full ? 'Lleno' : (now() - s.opened_at < 14 * DAY ? 'Nuevo' : ratio > .6 ? 'Ocupado' : 'Fluido');
    const c = mine.find(m => m.server_id === s.id);
    return { id: s.id, name: s.name, status, recommended: s.id === newest && !full, full,
      me: c ? { fac: c.fac, best: c.best, power: c.power } : null };
  });
}

async function getChar(env, accountId, serverId) {
  const c = await env.DB.prepare('SELECT * FROM characters WHERE account_id=? AND server_id=?').bind(accountId, serverId).first();
  if (!c) throw new HttpError(404, 'no_character', 'No tienes personaje en este servidor');
  return c;
}


const econState = c => ({ gems: c.gems, pity: c.pity, sl: { h: c.sl_h, t: c.sl_t }, freeTen: c.free_ten, fg: c.fg, free: { h: c.free_h === today(), t: c.free_t === today() }, tut10: !!c.tut10 });

// ---------- Arena: utilidades ----------
const ARENA_TRIES = 5;
function arenaTries(c) { const day = new Date().toISOString().slice(0, 10); return ARENA_TRIES - (c.arena_day === day ? c.arena_n : 0); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// Extrae del guardado solo lo necesario para combatir contra ese ejército.
function vxOf(s) { const o = {}; if (s.vx && typeof s.vx === 'object') for (const k of Object.keys(s.own || {})) { const v = Number(s.vx[k]) || 0; if (v > 0) o[k] = Math.min(v, ((s.own[k] | 0) || 0) * 100); } return o; }
function armyOf(saveTxt) {
  try {
    const s = JSON.parse(saveTxt); if (!s || !s.own || !s.fac) return null;
    const heroes = {}; for (const id of (s.team || []).slice(0, 3)) if (s.heroes && s.heroes[id]) heroes[id] = { stars: s.heroes[id].stars | 0, lvl: s.heroes[id].lvl | 0 };
    return { fac: s.fac, own: s.own, lvl: s.lvl || {}, team: Object.keys(heroes), heroes, up: { atk: (s.up && s.up.atk) | 0, hp: (s.up && s.up.hp) | 0, cuartel: (s.up && s.up.cuartel) | 0 }, best: s.best | 0, form: s.form || null, vx: vxOf(s) };
  } catch { return null; }
}

// ---------- antitrampas ----------
// Revisa que la partida nueva sea posible comparada con la anterior.
// Límites calibrados al ritmo real del juego: generosos para jugar normal, bloquean saltos imposibles.
function checkSave(prev, next, elapsedMs, allowGems, prevPow, newPow) {
  const issues = [];
  const s = Math.max(1, elapsedMs / 1000), min = s / 60;
  // Oleadas: las primeras duran ~3 s; margen de 8 + 1 cada 3 s
  if ((next.best || 1) > (prev.best || 1) + 8 + s / 3) issues.push('best');
  // Gemas: recompensas grandes (jefe mundial, cofres, calendario) + 60 por minuto + compras entregadas
  // Ejército: el poder no puede multiplicarse de golpe (invocaciones x10 y mejoras incluidas)
  if (prevPow > 0 && newPow > prevPow * (2.5 + min / 30) + 20000) issues.push('power');
  if (!FACS.includes(next.fac)) issues.push('fac');
  return issues;
}

// ---------- rutas ----------
async function route(req, env, url) {
  const p = url.pathname.replace(/\/+$/, '') || '/';
  const m = req.method;

  if (p === '/' || p === '/health') return json({ ok: true, game: 'marcha-de-legiones', t: now() });

  // Configuración pública para el juego (el ID de cliente de Google no es secreto)
  if (p === '/config' && m === 'GET') return json({ googleClientId: env.GOOGLE_CLIENT_ID || null });

  // Crear cuenta invitado
  if (p === '/auth/guest' && m === 'POST') {
    const b = await readJson(req);
    const name = cleanName(b.name);
    const id = await newAccountId(env);
    await env.DB.prepare('INSERT INTO accounts (id,name,created_at) VALUES (?,?,?)').bind(id, name, now()).run();
    return json({ token: await newSession(env, id), account: { id, name, google: false } }, 201);
  }

  // Iniciar sesión con Google (crea la cuenta si no existe; o vincula un invitado)
  if (p === '/auth/google' && m === 'POST') {
    const b = await readJson(req);
    const g = await verifyGoogleIdToken(b.idToken, env.GOOGLE_CLIENT_ID);
    let acc = await env.DB.prepare('SELECT * FROM accounts WHERE google_sub=?').bind(g.sub).first();
    if (!acc && req.headers.get('authorization')) {
      // vincular la cuenta invitado actual a Google
      const cur = await auth(env, req);
      if (!cur.google_sub) {
        await env.DB.prepare('UPDATE accounts SET google_sub=? WHERE id=?').bind(g.sub, cur.id).run();
        acc = { ...cur, google_sub: g.sub };
      }
    }
    if (!acc) {
      const id = await newAccountId(env);
      const name = cleanName(b.name || g.name || 'Comandante');
      await env.DB.prepare('INSERT INTO accounts (id,name,google_sub,created_at) VALUES (?,?,?,?)').bind(id, name, g.sub, now()).run();
      acc = { id, name, google_sub: g.sub };
    }
    return json({ token: await newSession(env, acc.id), account: { id: acc.id, name: acc.name, google: true } });
  }

  if (p === '/servers' && m === 'GET') {
    let accId = null;
    if (req.headers.get('authorization')) accId = (await auth(env, req)).id;
    return json({ servers: await serverList(env, accId) });
  }

  // ----- todo lo de abajo requiere sesión -----
  const acc = await auth(env, req);

  if (p === '/me' && m === 'GET') {
    return json({ account: { id: acc.id, name: acc.name, google: !!acc.google_sub, dev: !!acc.is_dev },
      servers: await serverList(env, acc.id) });
  }
  if (p === '/me' && m === 'PATCH') {
    const b = await readJson(req);
    const name = cleanName(b.name);
    await env.DB.prepare('UPDATE accounts SET name=? WHERE id=?').bind(name, acc.id).run();
    await env.DB.prepare('UPDATE characters SET name=? WHERE account_id=?').bind(name, acc.id).run();
    return json({ ok: true, name });
  }
  if (p === '/auth/logout' && m === 'POST') {
    const tok = (req.headers.get('authorization') || '').slice(7);
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(tok)).run();
    return json({ ok: true });
  }

  const sm = p.match(/^\/s\/([a-z0-9]{1,8})(\/.*)?$/);
  if (sm) {
    const sid = sm[1], sub = sm[2] || '';
    const srv = await env.DB.prepare('SELECT * FROM servers WHERE id=?').bind(sid).first();
    if (!srv) throw new HttpError(404, 'no_server');

    // Crear personaje: el bando es permanente
    if (sub === '/character' && m === 'POST') {
      const b = await readJson(req);
      if (!FACS.includes(b.fac)) throw new HttpError(400, 'bad_fac');
      const ex = await env.DB.prepare('SELECT fac FROM characters WHERE account_id=? AND server_id=?').bind(acc.id, sid).first();
      if (ex) throw new HttpError(409, 'fac_locked', 'Ya elegiste bando en este servidor: ' + ex.fac);
      const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM characters WHERE server_id=?').bind(sid).first()).n;
      if (n >= srv.cap) throw new HttpError(409, 'server_full', 'Servidor lleno');
      const t = now();
      await env.DB.prepare('INSERT INTO characters (account_id,server_id,fac,name,created_at,saved_at) VALUES (?,?,?,?,?,?)')
        .bind(acc.id, sid, b.fac, acc.name, t, t).run();
      return json({ ok: true, fac: b.fac }, 201);
    }
    // Solo cuentas de desarrollador: borrar personaje para cambiar de bando
    if (sub === '/character' && m === 'DELETE') {
      if (!acc.is_dev) throw new HttpError(403, 'not_dev', 'El bando es permanente');
      await env.DB.prepare('DELETE FROM characters WHERE account_id=? AND server_id=?').bind(acc.id, sid).run();
      return json({ ok: true });
    }

    // Descargar partida (+ recompensas pendientes)
    if (sub === '/save' && m === 'GET') {
      const c = await getChar(env, acc.id, sid);
      const g = await env.DB.prepare('SELECT id,items,reason FROM grants WHERE account_id=? AND server_id=? AND acked_at IS NULL').bind(acc.id, sid).all();
      return json({ fac: c.fac, ver: c.ver, savedAt: c.saved_at, econ: econState(c), save: c.save ? JSON.parse(c.save) : null,
        grants: g.results.map(x => ({ id: x.id, items: JSON.parse(x.items), reason: x.reason })) });
    }

    // Subir partida
    if (sub === '/save' && m === 'PUT') {
      const c = await getChar(env, acc.id, sid);
      const b = await readJson(req, 300_000);
      const data = b.save;
      if (!data || typeof data !== 'object') throw new HttpError(400, 'bad_save');
      if (data.fac !== c.fac) throw new HttpError(409, 'fac_locked', 'El bando no coincide con tu personaje');
      if (typeof b.ver === 'number' && b.ver !== c.ver && !b.force) {
        return json({ error: 'conflict', ver: c.ver, savedAt: c.saved_at }, 409);
      }
      if (c.save) data.gems = c.gems; else data.gems = Math.max(0, Math.min(3000, data.gems | 0));
      const prev = c.save ? { best: c.best, gems: c.gems } : null;
      const newPow = armyPower(data);
      const issues = prev ? checkSave(prev, data, now() - c.saved_at, c.allow_gems, c.power, newPow) : (data.gems > 8000 || data.best > 80 ? ['fresh'] : []);
      if (issues.length) {
        await env.DB.prepare('UPDATE characters SET flags=flags+1 WHERE account_id=? AND server_id=?').bind(acc.id, sid).run();
        // ANTICHEAT="block" en producción; "flag" (solo marcar) mientras la tienda es de prueba.
        if (env.ANTICHEAT === 'block' && !acc.is_dev) return json({ error: 'rejected', issues, ver: c.ver }, 422);
      }
      const txt = JSON.stringify(data);
      const t = now();
      const power = Math.round(Math.min(1e15, newPow));
      await env.DB.prepare(
        `UPDATE characters SET save=?, ver=ver+1, best=?, power=?, gems=?, allow_gems=0, saved_at=? WHERE account_id=? AND server_id=?`)
        .bind(txt, Math.max(1, data.best | 0), power, Math.max(0, data.gems | 0), t, acc.id, sid).run();
      return json({ ok: true, ver: c.ver + 1, savedAt: t, gems: data.gems });
    }

    // Confirmar que el juego aplicó las recompensas
    if (sub === '/grants/ack' && m === 'POST') {
      const b = await readJson(req);
      const ids = (b.ids || []).map(Number).filter(Number.isFinite).slice(0, 50);
      let gems = 0;
      for (const id of ids) {
        const g = await env.DB.prepare('SELECT items FROM grants WHERE id=? AND account_id=? AND server_id=? AND acked_at IS NULL').bind(id, acc.id, sid).first();
        if (!g) continue;
        for (const it of JSON.parse(g.items)) if (it.t === 'gems') gems += it.v;
        await env.DB.prepare('UPDATE grants SET acked_at=? WHERE id=?').bind(now(), id).run();
      }
      if (gems) await env.DB.prepare('UPDATE characters SET allow_gems=allow_gems+? WHERE account_id=? AND server_id=?').bind(gems, acc.id, sid).run();
      return json({ ok: true });
    }

    // Compra SIMULADA (tienda en modo prueba): se registra para que el antitrampas cuente esas gemas.
    if (sub === '/iap/test' && m === 'POST') {
      if (env.TEST_SHOP !== '1') throw new HttpError(403, 'test_shop_off', 'La tienda de prueba está desactivada');
      await getChar(env, acc.id, sid);
      const b = await readJson(req);
      const items = PRODUCTS[b.productId];
      if (!items) throw new HttpError(400, 'bad_product');
      const gems = items.filter(it => it.t === 'gems').reduce((a, it) => a + it.v, 0), tens = items.filter(it => it.t === 'ten').reduce((a, it) => a + it.v, 0);
      const t = now();
      await env.DB.batch([
        env.DB.prepare('INSERT INTO grants (account_id,server_id,items,reason,created_at,acked_at) VALUES (?,?,?,?,?,?)').bind(acc.id, sid, JSON.stringify(items), 'prueba:' + b.productId, t, t),
        env.DB.prepare('UPDATE characters SET gems=gems+?, free_ten=free_ten+? WHERE account_id=? AND server_id=?').bind(gems, tens, acc.id, sid),
      ]);
      const c2 = await getChar(env, acc.id, sid);
      return json({ ok: true, items, test: true, ...econState(c2) });
    }
    // Validar una compra de Google Play y entregar el producto
    if (sub === '/iap' && m === 'POST') {
      await getChar(env, acc.id, sid);
      const b = await readJson(req);
      const items = PRODUCTS[b.productId];
      if (!items) throw new HttpError(400, 'bad_product');
      const used = await env.DB.prepare('SELECT 1 FROM purchases WHERE token=?').bind(String(b.purchaseToken || '')).first();
      if (used) throw new HttpError(409, 'purchase_used', 'Esta compra ya fue entregada');
      const v = await verifyPlayPurchase(env, b.productId, b.purchaseToken);
      const t = now();
      await env.DB.batch([
        env.DB.prepare('INSERT INTO purchases (token,account_id,server_id,product,order_id,created_at) VALUES (?,?,?,?,?,?)')
          .bind(b.purchaseToken, acc.id, sid, b.productId, v.orderId, t),
        env.DB.prepare('INSERT INTO grants (account_id,server_id,items,reason,created_at) VALUES (?,?,?,?,?)')
          .bind(acc.id, sid, JSON.stringify(items), 'compra:' + b.productId, t),
        env.DB.prepare('UPDATE characters SET gems=gems+?, free_ten=free_ten+? WHERE account_id=? AND server_id=?')
          .bind(items.filter(it => it.t === 'gems').reduce((a, it) => a + it.v, 0), items.filter(it => it.t === 'ten').reduce((a, it) => a + it.v, 0), acc.id, sid),
      ]);
      return json({ ok: true, items });
    }

    // ---------- Economía: gemas e invocaciones (autoritativas) ----------
    async function syncEarned(c, b) {
      const a = acceptEarned(c, b.earned, b.tens, now());
      c.gems += a.gems; c.free_ten += a.tens; c.gem_t = now();
      await env.DB.prepare('UPDATE characters SET gems=?, free_ten=?, gem_t=?, flags=flags+? WHERE account_id=? AND server_id=?')
        .bind(c.gems, c.free_ten, c.gem_t, a.dropped > 0 ? 1 : 0, acc.id, sid).run();
      return a;
    }
    if (sub === '/gems/sync' && m === 'POST') {
      const c = await getChar(env, acc.id, sid);
      if (!c.save) return json({ nosave: true });   // el saldo inicial llega con el primer guardado
      const a = await syncEarned(c, await readJson(req));
      return json({ ...econState(c), accepted: a.gems, dropped: a.dropped });
    }
    if (sub === '/gems/spend' && m === 'POST') {
      const c = await getChar(env, acc.id, sid);
      if (!c.save) throw new HttpError(409, 'no_save', 'Sincronizando tu partida, intenta de nuevo');
      const b = await readJson(req);
      await syncEarned(c, b);
      const price = b.item === 'skin' ? SKIN_PRICE[b.id] : null;
      if (!price) throw new HttpError(400, 'bad_item');
      if (c.gems < price) return json({ error: 'not_enough', message: 'Te faltan gemas', ...econState(c) }, 402);
      c.gems -= price;
      await env.DB.prepare('UPDATE characters SET gems=? WHERE account_id=? AND server_id=?').bind(c.gems, acc.id, sid).run();
      return json({ ok: true, ...econState(c) });
    }
    if (sub === '/summon' && m === 'POST') {
      const c = await getChar(env, acc.id, sid);
      if (!c.save) throw new HttpError(409, 'no_save', 'Sincronizando tu partida, intenta de nuevo');
      const b = await readJson(req);
      await syncEarned(c, b);
      const kind = ['h', 'f', 't'].includes(b.kind) ? b.kind : null, n0 = Number(b.n);
      if (!kind || ![0, 1, 10].includes(n0) || (kind === 'f' && n0 === 0)) throw new HttpError(400, 'bad_summon');
      const pk = kind === 't' ? 't' : 'h';
      let n = n0, paid = 0;
      const upd = {};
      if (n0 === 0) {                                   // gratis del día
        if (c['free_' + pk] === today()) return json({ error: 'free_used', message: 'Ya usaste la invocación gratis de hoy', ...econState(c) }, 409);
        upd['free_' + pk] = today(); n = 1;
      } else if (pk === 'h' && n0 === 10 && b.tut && !c.tut10) { upd.tut10 = 1; c._tut = true; }   // x10 del tutorial
      else if (pk === 'h' && n0 === 10 && c.free_ten > 0) { upd.free_ten = c.free_ten - 1; }        // x10 regalado
      else if (pk === 'h') {
        paid = HERO_COST[n0];
        if (c.gems < paid) return json({ error: 'not_enough', message: 'Te faltan gemas', ...econState(c) }, 402);
      }                                                  // reclutas: se pagan con oro en el teléfono
      let save; try { save = JSON.parse(c.save || 'null'); } catch { save = null; }
      const { res, st } = summon(c, c.fac, kind, n, Math.max(c.best, (save && save.best) || 1));
      Object.assign(c, st, upd); c.gems -= paid;
      await env.DB.prepare(`UPDATE characters SET gems=?, pity=?, sl_h=?, sl_t=?, fg=?, free_h=?, free_t=?, free_ten=?, tut10=? WHERE account_id=? AND server_id=?`)
        .bind(c.gems, c.pity, c.sl_h, c.sl_t, c.fg, c.free_h, c.free_t, c.free_ten, c.tut10, acc.id, sid).run();
      return json({ ok: true, kind, n, results: res, ...econState(c) });
    }

    // ---------- Arena PvP asíncrona ----------
    if (sub === '/arena' && m === 'GET') {
      const c = await getChar(env, acc.id, sid);
      const tries = arenaTries(c);
      const rows = (await env.DB.prepare(
        `SELECT account_id, name, fac, power, arena, save FROM characters
         WHERE server_id=? AND account_id<>? AND save IS NOT NULL ORDER BY ABS(power-?) LIMIT 10`).bind(sid, acc.id, c.power).all()).results;
      shuffle(rows);
      let myP = 0; try { myP = armyPower(JSON.parse(c.save || 'null')); } catch {}
      const opps = rows.map(r => { const army = armyOf(r.save); let p = 0; try { p = armyPower(JSON.parse(r.save)); } catch {} return { id: r.account_id, name: r.name, fac: r.fac, power: Math.round(p), rating: r.arena, army, chance: Math.round(winChance(myP, p) * 100) }; }).filter(o => o.army).slice(0, 3);
      const bots = [['Guardián de la Arena', .85], ['Campeón de la Arena', 1], ['Señor de la Arena', 1.15]];
      for (let k = 0; opps.length < 3; k++) {
        const [name, mult] = bots[k % 3];
        opps.push({ id: 'bot' + (k % 3), bot: true, name, mult, power: Math.round(myP * mult), rating: c.arena + Math.round((mult - 1) * 200), chance: Math.round(winChance(myP, myP * mult) * 100) });
      }
      return json({ me: { rating: c.arena, w: c.arena_w, l: c.arena_l, tries, max: ARENA_TRIES }, opps });
    }
    // El servidor decide el combate: poder calculado desde las partidas guardadas en la nube.
    if (sub === '/arena/start' && m === 'POST') {
      const c = await getChar(env, acc.id, sid);
      const b = await readJson(req);
      if (arenaTries(c) <= 0) throw new HttpError(429, 'no_tries', 'Ya usaste tus combates de hoy');
      let mine; try { mine = JSON.parse(c.save || 'null'); } catch { mine = null; }
      if (!mine) throw new HttpError(409, 'no_save', 'Juega un poco antes de entrar a la Arena');
      const pMe = armyPower(mine);
      let pOpp, oppRating, opp = null, oppName;
      const bm = /^bot([0-2])$/.exec(String(b.opp || ''));
      if (bm) {
        const mult = [.85, 1, 1.15][+bm[1]];
        pOpp = pMe * mult; oppRating = c.arena + Math.round((mult - 1) * 200); oppName = 'bot';
      } else {
        opp = await env.DB.prepare('SELECT account_id, arena, save FROM characters WHERE account_id=? AND server_id=? AND account_id<>?').bind(String(b.opp || ''), sid, acc.id).first();
        if (!opp || !opp.save) throw new HttpError(404, 'no_opponent', 'Ese rival ya no está disponible');
        let os; try { os = JSON.parse(opp.save); } catch { os = null; }
        pOpp = armyPower(os); oppRating = opp.arena; oppName = opp.account_id;
      }
      const chance = winChance(pMe, pOpp);
      const win = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 < chance;
      const exp = 1 / (1 + Math.pow(10, (oppRating - c.arena) / 400));
      const delta = Math.round(32 * ((win ? 1 : 0) - exp));
      const day = new Date().toISOString().slice(0, 10);
      const used = (c.arena_day === day ? c.arena_n : 0) + 1;
      const stmts = [env.DB.prepare(`UPDATE characters SET arena=MAX(0,arena+?), arena_w=arena_w+?, arena_l=arena_l+?, arena_day=?, arena_n=? WHERE account_id=? AND server_id=?`)
        .bind(delta, win ? 1 : 0, win ? 0 : 1, day, used, acc.id, sid)];
      if (opp) stmts.push(env.DB.prepare('UPDATE characters SET arena=MAX(0,arena-?) WHERE account_id=? AND server_id=?').bind(Math.round(delta / 2), opp.account_id, sid));
      await env.DB.batch(stmts);
      return json({ ok: true, win, chance: Math.round(chance * 100), myPower: Math.round(pMe), oppPower: Math.round(pOpp), delta, rating: Math.max(0, c.arena + delta), tries: ARENA_TRIES - used });
    }
    // Versión anterior (el teléfono decidía el resultado): ya no se acepta.
    if (sub === '/arena/fight' && m === 'POST') throw new HttpError(410, 'update_required', 'Actualiza el juego para usar la Arena');

    // Ranking del servidor
    if (sub === '/rank' && m === 'GET') {
      const qb = url.searchParams.get('by'), by = qb === 'best' ? 'best' : qb === 'arena' ? 'arena' : 'power';
      const top = await env.DB.prepare(
        `SELECT account_id AS id, name, fac, best, power, arena FROM characters WHERE server_id=? ORDER BY ${by} DESC LIMIT 50`).bind(sid).all();
      const me = await env.DB.prepare(`SELECT ${by} AS v FROM characters WHERE account_id=? AND server_id=?`).bind(acc.id, sid).first();
      const pos = me ? (await env.DB.prepare(`SELECT COUNT(*)+1 AS n FROM characters WHERE server_id=? AND ${by}>?`).bind(sid, me.v).first()).n : null;
      return json({ by, top: top.results, me: pos ? { pos, v: me.v } : null });
    }
  }

  throw new HttpError(404, 'not_found');
}

export default {
  async fetch(req, env) {
    const h = cors(env, req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    try {
      const res = await route(req, env, url);
      for (const [k, v] of Object.entries(h)) res.headers.set(k, v);
      return res;
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.code, message: e.message }, e.status, h);
      console.error(e);
      return json({ error: 'server_error' }, 500, h);
    }
  },
};
