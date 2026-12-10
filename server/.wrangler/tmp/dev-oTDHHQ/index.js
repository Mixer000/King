var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/util.js
var HttpError = class extends Error {
  static {
    __name(this, "HttpError");
  }
  constructor(status, code, msg) {
    super(msg || code);
    this.status = status;
    this.code = code;
  }
};
var now = /* @__PURE__ */ __name(() => Date.now(), "now");
function b64url(bytes) {
  let s = "";
  const a = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
__name(b64url, "b64url");
function b64urlDecode(str) {
  const s = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
__name(b64urlDecode, "b64urlDecode");
function randomToken(bytes = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(bytes)));
}
__name(randomToken, "randomToken");
async function sha256(text) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return b64url(d);
}
__name(sha256, "sha256");
function cleanName(n) {
  const s = String(n || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 16);
  if (s.length < 2) throw new HttpError(400, "bad_name", "El nombre debe tener entre 2 y 16 caracteres");
  return s;
}
__name(cleanName, "cleanName");
async function readJson(req, max = 3e5) {
  const len = +(req.headers.get("content-length") || 0);
  if (len > max) throw new HttpError(413, "too_large");
  const txt = await req.text();
  if (txt.length > max) throw new HttpError(413, "too_large");
  if (!txt) return {};
  try {
    return JSON.parse(txt);
  } catch {
    throw new HttpError(400, "bad_json");
  }
}
__name(readJson, "readJson");

// src/google.js
var certCache = { at: 0, keys: [] };
async function googleKeys() {
  if (Date.now() - certCache.at < 36e5 && certCache.keys.length) return certCache.keys;
  let r;
  try {
    r = await fetch("https://www.googleapis.com/oauth2/v3/certs");
  } catch {
    throw new HttpError(502, "google_certs");
  }
  if (!r.ok) throw new HttpError(502, "google_certs");
  const j = await r.json();
  certCache = { at: Date.now(), keys: j.keys || [] };
  return certCache.keys;
}
__name(googleKeys, "googleKeys");
async function verifyGoogleIdToken(idToken, clientId) {
  if (!clientId) throw new HttpError(501, "google_not_configured", "Inicio con Google a\xFAn no configurado");
  const parts = String(idToken || "").split(".");
  if (parts.length !== 3) throw new HttpError(401, "bad_token");
  let head, body;
  try {
    head = JSON.parse(new TextDecoder().decode(b64urlDecode(parts[0])));
    body = JSON.parse(new TextDecoder().decode(b64urlDecode(parts[1])));
  } catch {
    throw new HttpError(401, "bad_token");
  }
  if (head.alg !== "RS256") throw new HttpError(401, "bad_token");
  const jwk = (await googleKeys()).find((k) => k.kid === head.kid);
  if (!jwk) throw new HttpError(401, "bad_token");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    key,
    b64urlDecode(parts[2]),
    new TextEncoder().encode(parts[0] + "." + parts[1])
  );
  if (!ok) throw new HttpError(401, "bad_token");
  const nowS = Math.floor(Date.now() / 1e3);
  if (!["accounts.google.com", "https://accounts.google.com"].includes(body.iss)) throw new HttpError(401, "bad_token");
  if (body.aud !== clientId) throw new HttpError(401, "bad_token");
  if (!(body.exp > nowS - 60)) throw new HttpError(401, "token_expired");
  return { sub: body.sub, email: body.email, name: body.given_name || body.name };
}
__name(verifyGoogleIdToken, "verifyGoogleIdToken");
function pemToDer(pem) {
  const b = pem.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const bin = atob(b);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
__name(pemToDer, "pemToDer");
var saToken = { at: 0, tok: null };
async function playAccessToken(saJson) {
  if (saToken.tok && Date.now() - saToken.at < 50 * 6e4) return saToken.tok;
  const sa = JSON.parse(saJson);
  const iat = Math.floor(Date.now() / 1e3);
  const enc = /* @__PURE__ */ __name((o) => b64url(new TextEncoder().encode(JSON.stringify(o))), "enc");
  const unsigned = enc({ alg: "RS256", typ: "JWT" }) + "." + enc({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/androidpublisher",
    aud: "https://oauth2.googleapis.com/token",
    iat,
    exp: iat + 3600
  });
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToDer(sa.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: "grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=" + unsigned + "." + b64url(sig)
  });
  if (!r.ok) throw new HttpError(502, "play_auth");
  saToken = { at: Date.now(), tok: (await r.json()).access_token };
  return saToken.tok;
}
__name(playAccessToken, "playAccessToken");
async function verifyPlayPurchase(env, productId, purchaseToken) {
  if (!env.GOOGLE_SA) throw new HttpError(501, "play_not_configured", "Compras reales a\xFAn no configuradas");
  const tok = await playAccessToken(env.GOOGLE_SA);
  const base = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/" + encodeURIComponent(env.PLAY_PACKAGE) + "/purchases/products/" + encodeURIComponent(productId) + "/tokens/" + encodeURIComponent(purchaseToken);
  const r = await fetch(base, { headers: { authorization: "Bearer " + tok } });
  if (r.status === 404 || r.status === 400) throw new HttpError(400, "purchase_invalid");
  if (!r.ok) throw new HttpError(502, "play_error");
  const p = await r.json();
  if (p.purchaseState !== 0) throw new HttpError(400, "purchase_not_paid");
  if (p.acknowledgementState === 0) {
    await fetch(base + ":acknowledge", { method: "POST", headers: { authorization: "Bearer " + tok, "content-type": "application/json" }, body: "{}" });
  }
  return { orderId: p.orderId || null };
}
__name(verifyPlayPurchase, "verifyPlayPurchase");

// src/gamedata.js
var gamedata_default = { "tiers": [{ "hp": 55, "atk": 7, "unlock": 1 }, { "hp": 85, "atk": 11, "unlock": 2 }, { "hp": 40, "atk": 9, "unlock": 3 }, { "hp": 70, "atk": 15, "unlock": 5 }, { "hp": 38, "atk": 13, "unlock": 7 }, { "hp": 55, "atk": 21, "unlock": 9 }, { "hp": 45, "atk": 4, "unlock": 12 }, { "hp": 270, "atk": 22, "unlock": 15 }, { "hp": 520, "atk": 38, "unlock": 20 }], "hodds": [50, 35, 12, 3], "todds": [60, 28, 10, 2], "trar": [0, 0, 1, 1, 2, 2, 3, 3, 3], "pity": 60, "heroesByFac": { "humanos": [["tobias", 0], ["nell", 0], ["kiri", 1], ["bram", 1], ["mara", 1], ["aria", 2], ["lumi", 2], ["aldric", 3], ["tinta", 4], ["pip", 4], ["novia", 4], ["oriel", 4]], "monstruos": [["grub", 0], ["chillido", 0], ["sssira", 1], ["lupa", 1], ["huesos", 1], ["gorrak", 2], ["morgana", 2], ["asterion", 3], ["vorthak", 4]] }, "fac": { "humanos": ["soldado", "lancero", "arquera", "barbaro", "mago", "ballestero", "clerigo", "caballero", "paladin"], "monstruos": ["goblin", "orco", "esqueleto", "lobo", "chaman", "lagarto", "vampira", "troll", "minotauro"] }, "heroes": { "tobias": { "r": 0, "bonus": [] }, "nell": { "r": 0, "bonus": [] }, "kiri": { "r": 1, "bonus": [] }, "bram": { "r": 1, "bonus": [] }, "mara": { "r": 1, "bonus": [["gold", 0.15]] }, "aria": { "r": 2, "bonus": [["atk", 0.15]] }, "lumi": { "r": 2, "bonus": [["heal", 0.3], ["hp", 0.1]] }, "aldric": { "r": 3, "bonus": [["atk", 0.2], ["hp", 0.2]] }, "tinta": { "r": 4, "bonus": [["atk", 0.25], ["hp", 0.25]] }, "pip": { "r": 4, "bonus": [["atk", 0.25], ["hp", 0.25]] }, "novia": { "r": 4, "bonus": [["atk", 0.25], ["hp", 0.25]] }, "oriel": { "r": 4, "bonus": [["atk", 0.25], ["hp", 0.25]] }, "grub": { "r": 0, "bonus": [] }, "chillido": { "r": 0, "bonus": [["gold", 0.1]] }, "sssira": { "r": 1, "bonus": [] }, "lupa": { "r": 1, "bonus": [] }, "huesos": { "r": 1, "bonus": [] }, "gorrak": { "r": 2, "bonus": [["atk", 0.15]] }, "morgana": { "r": 2, "bonus": [["heal", 0.3], ["hp", 0.1]] }, "asterion": { "r": 3, "bonus": [["atk", 0.2], ["hp", 0.2]] }, "vorthak": { "r": 4, "bonus": [["atk", 0.25], ["hp", 0.25]] } }, "hrole": { "tank": { "hp": 520, "atk": 22 }, "warrior": { "hp": 320, "atk": 42 }, "assassin": { "hp": 200, "atk": 38 }, "ranger": { "hp": 170, "atk": 40 }, "mage": { "hp": 150, "atk": 46 }, "support": { "hp": 230, "atk": 16 } }, "hr": { "tobias": "tank", "nell": "ranger", "kiri": "ranger", "bram": "mage", "mara": "assassin", "aria": "warrior", "lumi": "support", "aldric": "tank", "tinta": "mage", "pip": "tank", "novia": "tank", "oriel": "mage", "grub": "tank", "chillido": "assassin", "sssira": "warrior", "lupa": "assassin", "huesos": "mage", "gorrak": "tank", "morgana": "support", "asterion": "warrior", "vorthak": "mage" }, "rmult": [1, 1.5, 2.2, 3.2, 4.4], "evo": [4, 9] };

// src/power.js
var formOf = /* @__PURE__ */ __name((l) => l >= gamedata_default.evo[1] ? 3 : l >= gamedata_default.evo[0] ? 2 : 1, "formOf");
var statMult = /* @__PURE__ */ __name((l) => Math.pow(1.15, l) * Math.pow(1.3, formOf(l) - 1), "statMult");
var hMult = /* @__PURE__ */ __name((r, st) => gamedata_default.rmult[r] * Math.pow(1.15, (st.stars || 1) - 1) * Math.pow(1.12, st.lvl || 0), "hMult");
var num = /* @__PURE__ */ __name((v, max) => Math.max(0, Math.min(max, Number(v) || 0)), "num");
function armyPower(s) {
  if (!s || !gamedata_default.fac[s.fac]) return 0;
  let p = 0;
  gamedata_default.fac[s.fac].forEach((id, i) => {
    const T = gamedata_default.tiers[i];
    p += num(s.own && s.own[id], 2e3) * Math.sqrt(T.hp * T.atk) * statMult(num(s.lvl && s.lvl[id], 300));
  });
  let atk = num(s.up && s.up.atk, 2e3) * 0.02, hp = num(s.up && s.up.hp, 2e3) * 0.02;
  const team = (Array.isArray(s.team) ? s.team : []).slice(0, 3);
  const st = /* @__PURE__ */ __name((id) => s.heroes && s.heroes[id], "st");
  for (const id of team) {
    const h = gamedata_default.heroes[id];
    if (!h || !st(id)) continue;
    const k = 1 + 0.25 * (num(st(id).stars, 5) - 1 || 0);
    for (const [t, v] of h.bonus) {
      if (t === "atk") atk += v * k;
      else if (t === "hp") hp += v * k;
    }
  }
  p *= Math.sqrt((1 + atk) * (1 + hp));
  for (const id of team) {
    const h = gamedata_default.heroes[id];
    if (!h || !st(id)) continue;
    const T = gamedata_default.hrole[gamedata_default.hr[id] || "warrior"];
    p += Math.sqrt(T.hp * T.atk) * hMult(h.r, { stars: num(st(id).stars, 5) || 1, lvl: num(st(id).lvl, 200) }) * 3;
  }
  return p * 10;
}
__name(armyPower, "armyPower");
var winChance = /* @__PURE__ */ __name((pMe, pOpp) => {
  const r = Math.pow(Math.max(1, pMe) / Math.max(1, pOpp), 4);
  return r / (r + 1);
}, "winChance");

// src/economy.js
var rnd = /* @__PURE__ */ __name(() => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296, "rnd");
var pick = /* @__PURE__ */ __name((a) => a[Math.floor(rnd() * a.length)], "pick");
var SKIN_PRICE = { fuego: 300, hielo: 300, esmeralda: 500 };
var HERO_COST = { 1: 100, 10: 900 };
var day = /* @__PURE__ */ __name(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), "day");
var weekNum = /* @__PURE__ */ __name(() => Math.floor((Math.floor(Date.now() / 864e5) + 3) / 7), "weekNum");
var slv = /* @__PURE__ */ __name((n) => Math.min(10, 1 + Math.floor(n / 40)), "slv");
function oddsFor(k, sl) {
  const b = (k === "h" ? gamedata_default.hodds : gamedata_default.todds).slice(), l = slv(sl) - 1;
  b[3] += l * (k === "h" ? 0.2 : 0.3);
  b[2] += l * 0.5;
  b[0] -= l * (k === "h" ? 0.7 : 0.8);
  return b;
}
__name(oddsFor, "oddsFor");
function rollR(odds) {
  let r = rnd() * 100;
  for (let i = odds.length - 1; i >= 0; i--) {
    if (r < odds[i]) return i;
    r -= odds[i];
  }
  return 0;
}
__name(rollR, "rollR");
function acceptEarned(c, earned, tens, nowMs) {
  const since = c.gem_t || c.saved_at || nowMs;
  const min = Math.max(0, (nowMs - since) / 6e4);
  const cap = Math.round(1500 + min * 60);
  const e = Math.max(0, Math.floor(Number(earned) || 0));
  const okE = Math.min(e, cap);
  const okT = Math.min(Math.max(0, Math.floor(Number(tens) || 0)), 2);
  return { gems: okE, tens: okT, dropped: e - okE };
}
__name(acceptEarned, "acceptEarned");
function summon(c, fac, kind, n, best) {
  const st = { pity: c.pity, sl_h: c.sl_h, sl_t: c.sl_t, fg: c.fg };
  const res = [];
  if (kind === "t") {
    st.sl_t += n;
    const ok = gamedata_default.tiers.map((t, i) => i).filter((i) => gamedata_default.tiers[i].unlock <= Math.max(1, best));
    for (let k = 0; k < n; k++) {
      let r = rollR(oddsFor("t", st.sl_t));
      if (n === 10 && k === 9 && !res.some((x) => x.r >= 1)) r = Math.max(r, 1);
      let pool = ok.filter((i) => gamedata_default.trar[i] === r);
      while (!pool.length && r > 0) {
        r--;
        pool = ok.filter((i) => gamedata_default.trar[i] === r);
      }
      const tier = pick(pool);
      res.push({ tier, id: gamedata_default.fac[fac][tier], r: gamedata_default.trar[tier] });
    }
  } else {
    st.sl_h += n;
    const L = gamedata_default.heroesByFac[fac], feat = kind === "f";
    const epics = L.filter((h) => h[1] === 2), fh = epics[weekNum() % epics.length];
    for (let k = 0; k < n; k++) {
      st.pity++;
      let r = rollR(oddsFor("h", st.sl_h));
      if (st.pity >= gamedata_default.pity) r = 3;
      if (n === 10 && k === 9 && !res.some((x) => x.r >= 1)) r = Math.max(r, 1);
      if (c._tut && k === 9 && !res.some((x) => x.r >= 2)) r = Math.max(r, 2);
      if (r === 3) st.pity = 0;
      let h = pick(L.filter((x) => x[1] === r));
      if (feat && r === 2) {
        if (st.fg || rnd() < 0.5) {
          h = fh;
          st.fg = 0;
        } else {
          h = pick(epics.filter((x) => x[0] !== fh[0]));
          st.fg = 1;
        }
      }
      res.push({ id: h[0], r });
    }
  }
  return { res, st };
}
__name(summon, "summon");
var today = day;

// src/index.js
var PRODUCTS = {
  welcome: [{ t: "gems", v: 1e3 }, { t: "ten", v: 1 }, { t: "skin", v: "oro" }],
  pass: [{ t: "pass", v: 1 }],
  mweek: [{ t: "mfr", v: 30 }, { t: "gems", v: 300 }],
  g100: [{ t: "gems", v: 100 }],
  g550: [{ t: "gems", v: 550 }],
  g1200: [{ t: "gems", v: 1200 }],
  g2600: [{ t: "gems", v: 2600 }],
  m10: [{ t: "mfr", v: 10 }],
  m50: [{ t: "mfr", v: 50 }],
  m110: [{ t: "mfr", v: 110 }],
  m250: [{ t: "mfr", v: 250 }]
};
var FACS = ["humanos", "monstruos"];
var DAY = 864e5;
function cors(env, req) {
  const allow = (env.ALLOW_ORIGIN || "*").split(",").map((s) => s.trim());
  const origin = req.headers.get("origin") || "";
  return {
    "access-control-allow-origin": allow.includes("*") ? "*" : allow.includes(origin) ? origin : allow[0],
    "access-control-allow-methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "access-control-allow-headers": "authorization,content-type",
    "access-control-max-age": "86400"
  };
}
__name(cors, "cors");
var json = /* @__PURE__ */ __name((data, status = 200, h = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", ...h } }), "json");
async function newSession(env, accountId) {
  const token = randomToken();
  const t = now();
  await env.DB.prepare("INSERT INTO sessions (token_hash,account_id,created_at,last_seen) VALUES (?,?,?,?)").bind(await sha256(token), accountId, t, t).run();
  return token;
}
__name(newSession, "newSession");
async function auth(env, req) {
  const h = req.headers.get("authorization") || "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!tok) throw new HttpError(401, "no_session");
  const th = await sha256(tok);
  const row = await env.DB.prepare(
    "SELECT a.*, s.last_seen FROM sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token_hash=?"
  ).bind(th).first();
  if (!row) throw new HttpError(401, "no_session");
  if (row.banned) throw new HttpError(403, "banned", "Cuenta suspendida");
  if (now() - row.last_seen > 36e5) await env.DB.prepare("UPDATE sessions SET last_seen=? WHERE token_hash=?").bind(now(), th).run();
  return row;
}
__name(auth, "auth");
async function newAccountId(env) {
  for (let i = 0; i < 8; i++) {
    const id = String(1e5 + Math.floor(Math.random() * 899999999)).slice(0, 6 + Math.min(3, i));
    const ex = await env.DB.prepare("SELECT 1 FROM accounts WHERE id=?").bind(id).first();
    if (!ex) return id;
  }
  throw new HttpError(500, "id_gen");
}
__name(newAccountId, "newAccountId");
async function serverList(env, accountId) {
  const rs = await env.DB.prepare(
    `SELECT s.id,s.name,s.opened_at,s.cap,(SELECT COUNT(*) FROM characters c WHERE c.server_id=s.id) AS n
     FROM servers s WHERE s.hidden=0 ORDER BY s.opened_at DESC`
  ).all();
  const mine = accountId ? (await env.DB.prepare(
    "SELECT server_id,fac,best,power FROM characters WHERE account_id=?"
  ).bind(accountId).all()).results : [];
  const newest = rs.results[0]?.id;
  return rs.results.map((s) => {
    const full = s.n >= s.cap, ratio = s.n / s.cap;
    const status = full ? "Lleno" : now() - s.opened_at < 14 * DAY ? "Nuevo" : ratio > 0.6 ? "Ocupado" : "Fluido";
    const c = mine.find((m) => m.server_id === s.id);
    return {
      id: s.id,
      name: s.name,
      status,
      recommended: s.id === newest && !full,
      full,
      me: c ? { fac: c.fac, best: c.best, power: c.power } : null
    };
  });
}
__name(serverList, "serverList");
async function getChar(env, accountId, serverId) {
  const c = await env.DB.prepare("SELECT * FROM characters WHERE account_id=? AND server_id=?").bind(accountId, serverId).first();
  if (!c) throw new HttpError(404, "no_character", "No tienes personaje en este servidor");
  return c;
}
__name(getChar, "getChar");
var econState = /* @__PURE__ */ __name((c) => ({ gems: c.gems, pity: c.pity, sl: { h: c.sl_h, t: c.sl_t }, freeTen: c.free_ten, fg: c.fg, free: { h: c.free_h === today(), t: c.free_t === today() }, tut10: !!c.tut10 }), "econState");
var ARENA_TRIES = 5;
function arenaTries(c) {
  const day2 = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  return ARENA_TRIES - (c.arena_day === day2 ? c.arena_n : 0);
}
__name(arenaTries, "arenaTries");
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
__name(shuffle, "shuffle");
function armyOf(saveTxt) {
  try {
    const s = JSON.parse(saveTxt);
    if (!s || !s.own || !s.fac) return null;
    const heroes = {};
    for (const id of (s.team || []).slice(0, 3)) if (s.heroes && s.heroes[id]) heroes[id] = { stars: s.heroes[id].stars | 0, lvl: s.heroes[id].lvl | 0 };
    return { fac: s.fac, own: s.own, lvl: s.lvl || {}, team: Object.keys(heroes), heroes, up: { atk: (s.up && s.up.atk) | 0, hp: (s.up && s.up.hp) | 0, cuartel: (s.up && s.up.cuartel) | 0 }, best: s.best | 0, form: s.form || null };
  } catch {
    return null;
  }
}
__name(armyOf, "armyOf");
function checkSave(prev, next, elapsedMs, allowGems, prevPow, newPow) {
  const issues = [];
  const s = Math.max(1, elapsedMs / 1e3), min = s / 60;
  if ((next.best || 1) > (prev.best || 1) + 8 + s / 3) issues.push("best");
  if (prevPow > 0 && newPow > prevPow * (2.5 + min / 30) + 2e4) issues.push("power");
  if (!FACS.includes(next.fac)) issues.push("fac");
  return issues;
}
__name(checkSave, "checkSave");
async function route(req, env, url) {
  const p = url.pathname.replace(/\/+$/, "") || "/";
  const m = req.method;
  if (p === "/" || p === "/health") return json({ ok: true, game: "marcha-de-legiones", t: now() });
  if (p === "/config" && m === "GET") return json({ googleClientId: env.GOOGLE_CLIENT_ID || null });
  if (p === "/auth/guest" && m === "POST") {
    const b = await readJson(req);
    const name = cleanName(b.name);
    const id = await newAccountId(env);
    await env.DB.prepare("INSERT INTO accounts (id,name,created_at) VALUES (?,?,?)").bind(id, name, now()).run();
    return json({ token: await newSession(env, id), account: { id, name, google: false } }, 201);
  }
  if (p === "/auth/google" && m === "POST") {
    const b = await readJson(req);
    const g = await verifyGoogleIdToken(b.idToken, env.GOOGLE_CLIENT_ID);
    let acc2 = await env.DB.prepare("SELECT * FROM accounts WHERE google_sub=?").bind(g.sub).first();
    if (!acc2 && req.headers.get("authorization")) {
      const cur = await auth(env, req);
      if (!cur.google_sub) {
        await env.DB.prepare("UPDATE accounts SET google_sub=? WHERE id=?").bind(g.sub, cur.id).run();
        acc2 = { ...cur, google_sub: g.sub };
      }
    }
    if (!acc2) {
      const id = await newAccountId(env);
      const name = cleanName(b.name || g.name || "Comandante");
      await env.DB.prepare("INSERT INTO accounts (id,name,google_sub,created_at) VALUES (?,?,?,?)").bind(id, name, g.sub, now()).run();
      acc2 = { id, name, google_sub: g.sub };
    }
    return json({ token: await newSession(env, acc2.id), account: { id: acc2.id, name: acc2.name, google: true } });
  }
  if (p === "/servers" && m === "GET") {
    let accId = null;
    if (req.headers.get("authorization")) accId = (await auth(env, req)).id;
    return json({ servers: await serverList(env, accId) });
  }
  const acc = await auth(env, req);
  if (p === "/me" && m === "GET") {
    return json({
      account: { id: acc.id, name: acc.name, google: !!acc.google_sub, dev: !!acc.is_dev },
      servers: await serverList(env, acc.id)
    });
  }
  if (p === "/me" && m === "PATCH") {
    const b = await readJson(req);
    const name = cleanName(b.name);
    await env.DB.prepare("UPDATE accounts SET name=? WHERE id=?").bind(name, acc.id).run();
    await env.DB.prepare("UPDATE characters SET name=? WHERE account_id=?").bind(name, acc.id).run();
    return json({ ok: true, name });
  }
  if (p === "/auth/logout" && m === "POST") {
    const tok = (req.headers.get("authorization") || "").slice(7);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha256(tok)).run();
    return json({ ok: true });
  }
  const sm = p.match(/^\/s\/([a-z0-9]{1,8})(\/.*)?$/);
  if (sm) {
    const sid = sm[1], sub = sm[2] || "";
    const srv = await env.DB.prepare("SELECT * FROM servers WHERE id=?").bind(sid).first();
    if (!srv) throw new HttpError(404, "no_server");
    if (sub === "/character" && m === "POST") {
      const b = await readJson(req);
      if (!FACS.includes(b.fac)) throw new HttpError(400, "bad_fac");
      const ex = await env.DB.prepare("SELECT fac FROM characters WHERE account_id=? AND server_id=?").bind(acc.id, sid).first();
      if (ex) throw new HttpError(409, "fac_locked", "Ya elegiste bando en este servidor: " + ex.fac);
      const n = (await env.DB.prepare("SELECT COUNT(*) AS n FROM characters WHERE server_id=?").bind(sid).first()).n;
      if (n >= srv.cap) throw new HttpError(409, "server_full", "Servidor lleno");
      const t = now();
      await env.DB.prepare("INSERT INTO characters (account_id,server_id,fac,name,created_at,saved_at) VALUES (?,?,?,?,?,?)").bind(acc.id, sid, b.fac, acc.name, t, t).run();
      return json({ ok: true, fac: b.fac }, 201);
    }
    if (sub === "/character" && m === "DELETE") {
      if (!acc.is_dev) throw new HttpError(403, "not_dev", "El bando es permanente");
      await env.DB.prepare("DELETE FROM characters WHERE account_id=? AND server_id=?").bind(acc.id, sid).run();
      return json({ ok: true });
    }
    if (sub === "/save" && m === "GET") {
      const c = await getChar(env, acc.id, sid);
      const g = await env.DB.prepare("SELECT id,items,reason FROM grants WHERE account_id=? AND server_id=? AND acked_at IS NULL").bind(acc.id, sid).all();
      return json({
        fac: c.fac,
        ver: c.ver,
        savedAt: c.saved_at,
        econ: econState(c),
        save: c.save ? JSON.parse(c.save) : null,
        grants: g.results.map((x) => ({ id: x.id, items: JSON.parse(x.items), reason: x.reason }))
      });
    }
    if (sub === "/save" && m === "PUT") {
      const c = await getChar(env, acc.id, sid);
      const b = await readJson(req, 3e5);
      const data = b.save;
      if (!data || typeof data !== "object") throw new HttpError(400, "bad_save");
      if (data.fac !== c.fac) throw new HttpError(409, "fac_locked", "El bando no coincide con tu personaje");
      if (typeof b.ver === "number" && b.ver !== c.ver && !b.force) {
        return json({ error: "conflict", ver: c.ver, savedAt: c.saved_at }, 409);
      }
      if (c.save) data.gems = c.gems;
      else data.gems = Math.max(0, Math.min(3e3, data.gems | 0));
      const prev = c.save ? { best: c.best, gems: c.gems } : null;
      const newPow = armyPower(data);
      const issues = prev ? checkSave(prev, data, now() - c.saved_at, c.allow_gems, c.power, newPow) : data.gems > 8e3 || data.best > 80 ? ["fresh"] : [];
      if (issues.length) {
        await env.DB.prepare("UPDATE characters SET flags=flags+1 WHERE account_id=? AND server_id=?").bind(acc.id, sid).run();
        if (env.ANTICHEAT === "block" && !acc.is_dev) return json({ error: "rejected", issues, ver: c.ver }, 422);
      }
      const txt = JSON.stringify(data);
      const t = now();
      const power = Math.round(Math.min(1e15, newPow));
      await env.DB.prepare(
        `UPDATE characters SET save=?, ver=ver+1, best=?, power=?, gems=?, allow_gems=0, saved_at=? WHERE account_id=? AND server_id=?`
      ).bind(txt, Math.max(1, data.best | 0), power, Math.max(0, data.gems | 0), t, acc.id, sid).run();
      return json({ ok: true, ver: c.ver + 1, savedAt: t, gems: data.gems });
    }
    if (sub === "/grants/ack" && m === "POST") {
      const b = await readJson(req);
      const ids = (b.ids || []).map(Number).filter(Number.isFinite).slice(0, 50);
      let gems = 0;
      for (const id of ids) {
        const g = await env.DB.prepare("SELECT items FROM grants WHERE id=? AND account_id=? AND server_id=? AND acked_at IS NULL").bind(id, acc.id, sid).first();
        if (!g) continue;
        for (const it of JSON.parse(g.items)) if (it.t === "gems") gems += it.v;
        await env.DB.prepare("UPDATE grants SET acked_at=? WHERE id=?").bind(now(), id).run();
      }
      if (gems) await env.DB.prepare("UPDATE characters SET allow_gems=allow_gems+? WHERE account_id=? AND server_id=?").bind(gems, acc.id, sid).run();
      return json({ ok: true });
    }
    if (sub === "/iap/test" && m === "POST") {
      if (env.TEST_SHOP !== "1") throw new HttpError(403, "test_shop_off", "La tienda de prueba est\xE1 desactivada");
      await getChar(env, acc.id, sid);
      const b = await readJson(req);
      const items = PRODUCTS[b.productId];
      if (!items) throw new HttpError(400, "bad_product");
      const gems = items.filter((it) => it.t === "gems").reduce((a, it) => a + it.v, 0), tens = items.filter((it) => it.t === "ten").reduce((a, it) => a + it.v, 0);
      const t = now();
      await env.DB.batch([
        env.DB.prepare("INSERT INTO grants (account_id,server_id,items,reason,created_at,acked_at) VALUES (?,?,?,?,?,?)").bind(acc.id, sid, JSON.stringify(items), "prueba:" + b.productId, t, t),
        env.DB.prepare("UPDATE characters SET gems=gems+?, free_ten=free_ten+? WHERE account_id=? AND server_id=?").bind(gems, tens, acc.id, sid)
      ]);
      const c2 = await getChar(env, acc.id, sid);
      return json({ ok: true, items, test: true, ...econState(c2) });
    }
    if (sub === "/iap" && m === "POST") {
      await getChar(env, acc.id, sid);
      const b = await readJson(req);
      const items = PRODUCTS[b.productId];
      if (!items) throw new HttpError(400, "bad_product");
      const used = await env.DB.prepare("SELECT 1 FROM purchases WHERE token=?").bind(String(b.purchaseToken || "")).first();
      if (used) throw new HttpError(409, "purchase_used", "Esta compra ya fue entregada");
      const v = await verifyPlayPurchase(env, b.productId, b.purchaseToken);
      const t = now();
      await env.DB.batch([
        env.DB.prepare("INSERT INTO purchases (token,account_id,server_id,product,order_id,created_at) VALUES (?,?,?,?,?,?)").bind(b.purchaseToken, acc.id, sid, b.productId, v.orderId, t),
        env.DB.prepare("INSERT INTO grants (account_id,server_id,items,reason,created_at) VALUES (?,?,?,?,?)").bind(acc.id, sid, JSON.stringify(items), "compra:" + b.productId, t),
        env.DB.prepare("UPDATE characters SET gems=gems+?, free_ten=free_ten+? WHERE account_id=? AND server_id=?").bind(items.filter((it) => it.t === "gems").reduce((a, it) => a + it.v, 0), items.filter((it) => it.t === "ten").reduce((a, it) => a + it.v, 0), acc.id, sid)
      ]);
      return json({ ok: true, items });
    }
    async function syncEarned(c, b) {
      const a = acceptEarned(c, b.earned, b.tens, now());
      c.gems += a.gems;
      c.free_ten += a.tens;
      c.gem_t = now();
      await env.DB.prepare("UPDATE characters SET gems=?, free_ten=?, gem_t=?, flags=flags+? WHERE account_id=? AND server_id=?").bind(c.gems, c.free_ten, c.gem_t, a.dropped > 0 ? 1 : 0, acc.id, sid).run();
      return a;
    }
    __name(syncEarned, "syncEarned");
    if (sub === "/gems/sync" && m === "POST") {
      const c = await getChar(env, acc.id, sid);
      if (!c.save) return json({ nosave: true });
      const a = await syncEarned(c, await readJson(req));
      return json({ ...econState(c), accepted: a.gems, dropped: a.dropped });
    }
    if (sub === "/gems/spend" && m === "POST") {
      const c = await getChar(env, acc.id, sid);
      if (!c.save) throw new HttpError(409, "no_save", "Sincronizando tu partida, intenta de nuevo");
      const b = await readJson(req);
      await syncEarned(c, b);
      const price = b.item === "skin" ? SKIN_PRICE[b.id] : null;
      if (!price) throw new HttpError(400, "bad_item");
      if (c.gems < price) return json({ error: "not_enough", message: "Te faltan gemas", ...econState(c) }, 402);
      c.gems -= price;
      await env.DB.prepare("UPDATE characters SET gems=? WHERE account_id=? AND server_id=?").bind(c.gems, acc.id, sid).run();
      return json({ ok: true, ...econState(c) });
    }
    if (sub === "/summon" && m === "POST") {
      const c = await getChar(env, acc.id, sid);
      if (!c.save) throw new HttpError(409, "no_save", "Sincronizando tu partida, intenta de nuevo");
      const b = await readJson(req);
      await syncEarned(c, b);
      const kind = ["h", "f", "t"].includes(b.kind) ? b.kind : null, n0 = Number(b.n);
      if (!kind || ![0, 1, 10].includes(n0) || kind === "f" && n0 === 0) throw new HttpError(400, "bad_summon");
      const pk = kind === "t" ? "t" : "h";
      let n = n0, paid = 0;
      const upd = {};
      if (n0 === 0) {
        if (c["free_" + pk] === today()) return json({ error: "free_used", message: "Ya usaste la invocaci\xF3n gratis de hoy", ...econState(c) }, 409);
        upd["free_" + pk] = today();
        n = 1;
      } else if (pk === "h" && n0 === 10 && b.tut && !c.tut10) {
        upd.tut10 = 1;
        c._tut = true;
      } else if (pk === "h" && n0 === 10 && c.free_ten > 0) {
        upd.free_ten = c.free_ten - 1;
      } else if (pk === "h") {
        paid = HERO_COST[n0];
        if (c.gems < paid) return json({ error: "not_enough", message: "Te faltan gemas", ...econState(c) }, 402);
      }
      let save;
      try {
        save = JSON.parse(c.save || "null");
      } catch {
        save = null;
      }
      const { res, st } = summon(c, c.fac, kind, n, Math.max(c.best, save && save.best || 1));
      Object.assign(c, st, upd);
      c.gems -= paid;
      await env.DB.prepare(`UPDATE characters SET gems=?, pity=?, sl_h=?, sl_t=?, fg=?, free_h=?, free_t=?, free_ten=?, tut10=? WHERE account_id=? AND server_id=?`).bind(c.gems, c.pity, c.sl_h, c.sl_t, c.fg, c.free_h, c.free_t, c.free_ten, c.tut10, acc.id, sid).run();
      return json({ ok: true, kind, n, results: res, ...econState(c) });
    }
    if (sub === "/arena" && m === "GET") {
      const c = await getChar(env, acc.id, sid);
      const tries = arenaTries(c);
      const rows = (await env.DB.prepare(
        `SELECT account_id, name, fac, power, arena, save FROM characters
         WHERE server_id=? AND account_id<>? AND save IS NOT NULL ORDER BY ABS(power-?) LIMIT 10`
      ).bind(sid, acc.id, c.power).all()).results;
      shuffle(rows);
      let myP = 0;
      try {
        myP = armyPower(JSON.parse(c.save || "null"));
      } catch {
      }
      const opps = rows.map((r) => {
        const army = armyOf(r.save);
        let p2 = 0;
        try {
          p2 = armyPower(JSON.parse(r.save));
        } catch {
        }
        return { id: r.account_id, name: r.name, fac: r.fac, power: Math.round(p2), rating: r.arena, army, chance: Math.round(winChance(myP, p2) * 100) };
      }).filter((o) => o.army).slice(0, 3);
      const bots = [["Guardi\xE1n de la Arena", 0.85], ["Campe\xF3n de la Arena", 1], ["Se\xF1or de la Arena", 1.15]];
      for (let k = 0; opps.length < 3; k++) {
        const [name, mult] = bots[k % 3];
        opps.push({ id: "bot" + k % 3, bot: true, name, mult, power: Math.round(myP * mult), rating: c.arena + Math.round((mult - 1) * 200), chance: Math.round(winChance(myP, myP * mult) * 100) });
      }
      return json({ me: { rating: c.arena, w: c.arena_w, l: c.arena_l, tries, max: ARENA_TRIES }, opps });
    }
    if (sub === "/arena/start" && m === "POST") {
      const c = await getChar(env, acc.id, sid);
      const b = await readJson(req);
      if (arenaTries(c) <= 0) throw new HttpError(429, "no_tries", "Ya usaste tus combates de hoy");
      let mine;
      try {
        mine = JSON.parse(c.save || "null");
      } catch {
        mine = null;
      }
      if (!mine) throw new HttpError(409, "no_save", "Juega un poco antes de entrar a la Arena");
      const pMe = armyPower(mine);
      let pOpp, oppRating, opp = null, oppName;
      const bm = /^bot([0-2])$/.exec(String(b.opp || ""));
      if (bm) {
        const mult = [0.85, 1, 1.15][+bm[1]];
        pOpp = pMe * mult;
        oppRating = c.arena + Math.round((mult - 1) * 200);
        oppName = "bot";
      } else {
        opp = await env.DB.prepare("SELECT account_id, arena, save FROM characters WHERE account_id=? AND server_id=? AND account_id<>?").bind(String(b.opp || ""), sid, acc.id).first();
        if (!opp || !opp.save) throw new HttpError(404, "no_opponent", "Ese rival ya no est\xE1 disponible");
        let os;
        try {
          os = JSON.parse(opp.save);
        } catch {
          os = null;
        }
        pOpp = armyPower(os);
        oppRating = opp.arena;
        oppName = opp.account_id;
      }
      const chance = winChance(pMe, pOpp);
      const win = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 < chance;
      const exp = 1 / (1 + Math.pow(10, (oppRating - c.arena) / 400));
      const delta = Math.round(32 * ((win ? 1 : 0) - exp));
      const day2 = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const used = (c.arena_day === day2 ? c.arena_n : 0) + 1;
      const stmts = [env.DB.prepare(`UPDATE characters SET arena=MAX(0,arena+?), arena_w=arena_w+?, arena_l=arena_l+?, arena_day=?, arena_n=? WHERE account_id=? AND server_id=?`).bind(delta, win ? 1 : 0, win ? 0 : 1, day2, used, acc.id, sid)];
      if (opp) stmts.push(env.DB.prepare("UPDATE characters SET arena=MAX(0,arena-?) WHERE account_id=? AND server_id=?").bind(Math.round(delta / 2), opp.account_id, sid));
      await env.DB.batch(stmts);
      return json({ ok: true, win, chance: Math.round(chance * 100), myPower: Math.round(pMe), oppPower: Math.round(pOpp), delta, rating: Math.max(0, c.arena + delta), tries: ARENA_TRIES - used });
    }
    if (sub === "/arena/fight" && m === "POST") throw new HttpError(410, "update_required", "Actualiza el juego para usar la Arena");
    if (sub === "/rank" && m === "GET") {
      const qb = url.searchParams.get("by"), by = qb === "best" ? "best" : qb === "arena" ? "arena" : "power";
      const top = await env.DB.prepare(
        `SELECT account_id AS id, name, fac, best, power, arena FROM characters WHERE server_id=? ORDER BY ${by} DESC LIMIT 50`
      ).bind(sid).all();
      const me = await env.DB.prepare(`SELECT ${by} AS v FROM characters WHERE account_id=? AND server_id=?`).bind(acc.id, sid).first();
      const pos = me ? (await env.DB.prepare(`SELECT COUNT(*)+1 AS n FROM characters WHERE server_id=? AND ${by}>?`).bind(sid, me.v).first()).n : null;
      return json({ by, top: top.results, me: pos ? { pos, v: me.v } : null });
    }
  }
  throw new HttpError(404, "not_found");
}
__name(route, "route");
var src_default = {
  async fetch(req, env) {
    const h = cors(env, req);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    try {
      const res = await route(req, env, url);
      for (const [k, v] of Object.entries(h)) res.headers.set(k, v);
      return res;
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.code, message: e.message }, e.status, h);
      console.error(e);
      return json({ error: "server_error" }, 500, h);
    }
  }
};

// ../../marcha-backend/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../marcha-backend/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-FiGO9B/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// ../../marcha-backend/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-FiGO9B/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  PRODUCTS,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
