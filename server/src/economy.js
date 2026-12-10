// Economía autoritativa: saldo de gemas e invocaciones decididas en el servidor.
import D from './gamedata.js';
const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
const pick = a => a[Math.floor(rnd() * a.length)];
export const SKIN_PRICE = { fuego: 300, hielo: 300, esmeralda: 500 };
export const HERO_COST = { 1: 100, 10: 900 };
const day = () => new Date().toISOString().slice(0, 10);
const weekNum = () => Math.floor((Math.floor(Date.now() / 864e5) + 3) / 7);
const slv = n => Math.min(10, 1 + Math.floor(n / 40));
function oddsFor(k, sl) {
  const b = (k === 'h' ? D.hodds : D.todds).slice(), l = slv(sl) - 1;
  b[3] += l * (k === 'h' ? .2 : .3); b[2] += l * .5; b[0] -= l * (k === 'h' ? .7 : .8); return b;
}
function rollR(odds) { let r = rnd() * 100; for (let i = odds.length - 1; i >= 0; i--) { if (r < odds[i]) return i; r -= odds[i]; } return 0; }

// Gemas ganadas jugando que el teléfono reporta: se aceptan hasta un tope por tiempo.
export function acceptEarned(c, earned, tens, nowMs) {
  const since = c.gem_t || c.saved_at || nowMs;
  const min = Math.max(0, (nowMs - since) / 60000);
  const cap = Math.round(1500 + min * 60);
  const e = Math.max(0, Math.floor(Number(earned) || 0));
  const okE = Math.min(e, cap);
  const okT = Math.min(Math.max(0, Math.floor(Number(tens) || 0)), 2);
  return { gems: okE, tens: okT, dropped: e - okE };
}

// Tirada de invocación. kind: 'h' héroes, 'f' destacado, 't' reclutas. Devuelve resultados y el nuevo estado.
export function summon(c, fac, kind, n, best) {
  const st = { pity: c.pity, sl_h: c.sl_h, sl_t: c.sl_t, fg: c.fg };
  const res = [];
  if (kind === 't') {
    st.sl_t += n;
    const ok = D.tiers.map((t, i) => i).filter(i => D.tiers[i].unlock <= Math.max(1, best));
    for (let k = 0; k < n; k++) {
      let r = rollR(oddsFor('t', st.sl_t));
      if (n === 10 && k === 9 && !res.some(x => x.r >= 1)) r = Math.max(r, 1);
      let pool = ok.filter(i => D.trar[i] === r);
      while (!pool.length && r > 0) { r--; pool = ok.filter(i => D.trar[i] === r); }
      const tier = pick(pool); res.push({ tier, id: D.fac[fac][tier], r: D.trar[tier] });
    }
  } else {
    st.sl_h += n;
    const L = D.heroesByFac[fac], feat = kind === 'f';
    const epics = L.filter(h => h[1] === 2), fh = epics[weekNum() % epics.length];
    for (let k = 0; k < n; k++) {
      st.pity++;
      let r = rollR(oddsFor('h', st.sl_h));
      if (st.pity >= D.pity) r = 3;
      if (n === 10 && k === 9 && !res.some(x => x.r >= 1)) r = Math.max(r, 1);
      if (c._tut && k === 9 && !res.some(x => x.r >= 2)) r = Math.max(r, 2);
      if (r === 3) st.pity = 0;
      let h = pick(L.filter(x => x[1] === r));
      if (feat && r === 2) { if (st.fg || rnd() < .5) { h = fh; st.fg = 0; } else { h = pick(epics.filter(x => x[0] !== fh[0])); st.fg = 1; } }
      res.push({ id: h[0], r });
    }
  }
  return { res, st };
}
export const today = day;
