// Poder de combate calculado en el servidor a partir de la partida guardada (misma fórmula que el juego).
import D from './gamedata.js';
const formOf = l => l >= D.evo[1] ? 3 : l >= D.evo[0] ? 2 : 1;
const statMult = l => Math.pow(1.15, l) * Math.pow(1.3, formOf(l) - 1);
const hMult = (r, st, id) => D.rmult[r] * (D.hadj[id] || 1) * Math.pow(D.hstar[r], (st.stars || 1) - 1) * Math.pow(D.hlvl, st.lvl || 0);
const hWave = b => D.hw0 * Math.max(.5, Math.exp(D.hwk * ((b || 1) - 10)));
const num = (v, max) => Math.max(0, Math.min(max, Number(v) || 0));
// Veteranía: XP promedio por tropa → ★ (≥8) +10%, ★★ (≥25) +20%, ★★★ (≥60) +35%
const vetMult = (s, id) => { const n = num(s.own && s.own[id], 2000); if (!n) return 1; const a = Math.min(100, num(s.vx && s.vx[id], 200000) / n); return a >= 60 ? 1.35 : a >= 25 ? 1.2 : a >= 8 ? 1.1 : 1; };

// Combos de clase (igual que el juego): cada combo activo +4%, bono de bando con 2+ combos +6%.
const COMBOS = [[['fast', .10, 3], ['melee', .20, 6]], [['ranged', .20, 6], ['magic', .06, 2]], [['tank', .12, 4], ['healer', .08, 3]], [['fast', .10, 3], ['ranged', .16, 5]]];
function comboMult(s) {
  const ids = D.fac[s.fac], cap = Math.min(150, 50 + 10 * num(s.up && s.up.cuartel, 1000)), c = {}; let tot = 0;
  ids.forEach((id, i) => { if (s.off && s.off[id]) return; const n = num(s.own && s.own[id], 2000), r = D.tiers[i].role; c[r] = (c[r] || 0) + n; tot += n; });
  const k = tot > cap ? cap / tot : 1; for (const r in c) c[r] = Math.floor(c[r] * k);
  const n = COMBOS.filter(req => req.every(([r, pct, min]) => (c[r] || 0) >= Math.max(min, Math.ceil(cap * pct)))).length;
  return 1 + .04 * n + (n >= 2 ? .06 : 0);
}
export function armyPower(s) {
  if (!s || !D.fac[s.fac]) return 0;
  let p = 0;
  D.fac[s.fac].forEach((id, i) => {
    const T = D.tiers[i];
    p += num(s.own && s.own[id], 2000) * Math.sqrt(T.hp * T.atk) * statMult(num(s.lvl && s.lvl[id], 300)) * vetMult(s, id);
  });
  let atk = num(s.up && s.up.atk, 2000) * .02, hp = num(s.up && s.up.hp, 2000) * .02;
  const team = (Array.isArray(s.team) ? s.team : []).slice(0, 3);
  const st = id => s.heroes && s.heroes[id];
  for (const id of team) {
    const h = D.heroes[id]; if (!h || !st(id)) continue;
    const k = (1 + D.spas[h.r] * (num(st(id).stars, 5) - 1 || 0)) * (1 + .02 * num(st(id).lvl, 200)); // estrellas y entrenamiento suben el bono
    for (const [t, v] of h.bonus) { if (t === 'atk') atk += v * k; else if (t === 'hp') hp += v * k; }
  }
  p *= Math.sqrt((1 + atk) * (1 + hp)) * comboMult(s);
  for (const id of team) {
    const h = D.heroes[id]; if (!h || !st(id)) continue;
    const T = D.hrole[D.hr[id] || 'warrior'];
    p += Math.sqrt(T.hp * T.atk) * hMult(h.r, { stars: num(st(id).stars, 5) || 1, lvl: num(st(id).lvl, 200) }, id) * hWave(num(s.best, 100000)) * 3;
  }
  return p * 10;
}
// Probabilidad de victoria según la proporción de poder (curva pronunciada: x2 de poder ≈ 94%).
export const winChance = (pMe, pOpp) => { const r = Math.pow(Math.max(1, pMe) / Math.max(1, pOpp), 4); return r / (r + 1); };
