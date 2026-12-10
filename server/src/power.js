// Poder de combate calculado en el servidor a partir de la partida guardada (misma fórmula que el juego).
import D from './gamedata.js';
const formOf = l => l >= D.evo[1] ? 3 : l >= D.evo[0] ? 2 : 1;
const statMult = l => Math.pow(1.15, l) * Math.pow(1.3, formOf(l) - 1);
const hMult = (r, st) => D.rmult[r] * Math.pow(1.15, (st.stars || 1) - 1) * Math.pow(1.12, st.lvl || 0);
const num = (v, max) => Math.max(0, Math.min(max, Number(v) || 0));
// Veteranía: XP promedio por tropa → ★ (≥8) +10%, ★★ (≥25) +20%, ★★★ (≥60) +35%
const vetMult = (s, id) => { const n = num(s.own && s.own[id], 2000); if (!n) return 1; const a = Math.min(100, num(s.vx && s.vx[id], 200000) / n); return a >= 60 ? 1.35 : a >= 25 ? 1.2 : a >= 8 ? 1.1 : 1; };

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
    const k = 1 + .25 * (num(st(id).stars, 5) - 1 || 0);
    for (const [t, v] of h.bonus) { if (t === 'atk') atk += v * k; else if (t === 'hp') hp += v * k; }
  }
  p *= Math.sqrt((1 + atk) * (1 + hp));
  for (const id of team) {
    const h = D.heroes[id]; if (!h || !st(id)) continue;
    const T = D.hrole[D.hr[id] || 'warrior'];
    p += Math.sqrt(T.hp * T.atk) * hMult(h.r, { stars: num(st(id).stars, 5) || 1, lvl: num(st(id).lvl, 200) }) * 3;
  }
  return p * 10;
}
// Probabilidad de victoria según la proporción de poder (curva pronunciada: x2 de poder ≈ 94%).
export const winChance = (pMe, pOpp) => { const r = Math.pow(Math.max(1, pMe) / Math.max(1, pOpp), 4); return r / (r + 1); };
