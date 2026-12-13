// Utilidades compartidas por las simulaciones: servidor local, navegador y conexión con el juego.
// El juego expone una "puerta" estable (window.SIMAPI, en game/src/meta.js) cuando se abre con ?sim=1.
// Los scripts usan SOLO esa puerta, así que siguen funcionando aunque cambie el código interno.
const http = require('http'), fs = require('fs'), path = require('path');

const DIST = path.resolve(__dirname, '..', '..', 'dist');
const API_VERSION = 1;
// Lo que los scripts necesitan de la puerta. Si falta algo, se avisa con claridad.
const NEEDS = ['ready', 'newGame', 'run', 'blocked', 'closeOverlays', 'state', 'refill', 'troopCost', 'summonTroops',
  'summonHeroes', 'freePulls', 'upgradeAll', 'ecoCost', 'buyEco', 'equipBest', 'challenge', 'calibMode', 'setArmy', 'fight',
  'army', 'waveRoles', 'adv', 'comboNeeds', 'pullOdds', 'upgrade', 'fuse', 'heroes', 'trainHero', 'troopGain',
  'fightArmy', 'heroList', 'owned', 'teamPower', 'setTeam', 'giveHero', 'addGems', 'heroPullCost',
  'save', 'claimAll', 'useFreeTen', 'forms', 'setForm', 'essGain', 'rebirth', 'offline', 'unlocks', 'arb', 'arbFree', 'arbBuy', 'towerFight'];

// Lee argumentos estilo --clave valor
function args(defs) {
  const o = Object.assign({}, defs), a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (!a[i].startsWith('--')) continue;
    const k = a[i].slice(2), v = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : 'true';
    o[k] = typeof defs[k] === 'number' ? Number(v) : v;
  }
  return o;
}

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };

// Sirve game/dist en un puerto libre (sin python ni otro servidor).
function serve() {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) fail('No encuentro game/dist/index.html. Arma el juego primero:  python3 game/build.py');
  const srv = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    if (u === '/sw.js') { res.writeHead(404); return res.end(); } // sin service worker en simulación
    const f = path.join(DIST, path.normalize(u === '/' ? '/index.html' : u));
    if (!f.startsWith(DIST)) { res.writeHead(403); return res.end(); }
    fs.readFile(f, (e, d) => {
      if (e) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(d);
    });
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({ srv, url: 'http://127.0.0.1:' + srv.address().port })));
}

function fail(msg) { console.error('\n✖ ' + msg + '\n'); process.exit(1); }

// Abre el juego, revisa la puerta y empieza una partida nueva (0 = Humanos, 1 = Monstruos).
async function startGame(fac) {
  let chromium, devices;
  try { ({ chromium, devices } = require('playwright')); }
  catch (e) { fail('Falta Playwright. Instálalo con:  npm i -D playwright   y luego   npx playwright install chromium'); }
  const { srv, url } = await serve();
  const exe = process.env.CHROME_PATH; // opcional: ruta a un Chrome/Chromium propio
  const b = await chromium.launch(exe ? { executablePath: exe } : {});
  const c = await b.newContext({ ...devices['Pixel 7'], deviceScaleFactor: 1 });
  const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  // --dias N: reloj del navegador controlable (la simulación por días lo adelanta entre sesiones).
  if (/--dias \d/.test(process.argv.join(' '))) await p.addInitScript(() => { const RD = Date; let off = 0; window.__simClock = { add: ms => { off += ms; } };
    class D extends RD { constructor(...a) { if (a.length) super(...a); else super(RD.now() + off); } static now() { return RD.now() + off; } } window.Date = D; });
  // --semilla N: el azar del juego sale de una semilla fija (misma suerte en invocaciones al comparar casos).
  const seed = Number((process.argv.join(' ').match(/--semilla (\d+)/) || [])[1] || 0);
  if (seed) await p.addInitScript(sd => { let a = sd >>> 0; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, seed);
  const close = async () => { await b.close(); srv.close(); };
  await p.goto(url + '/index.html?sim=1');
  // Esperar a que cargue (hasta 60 s) y revisar el contrato
  let ok = false;
  for (let i = 0; i < 120 && !ok; i++) { ok = await p.evaluate(() => !!(window.SIMAPI && SIMAPI.ready())).catch(() => false); if (!ok) await p.waitForTimeout(500); }
  if (!ok) {
    const has = await p.evaluate(() => !!window.SIMAPI).catch(() => false);
    await close();
    fail(has ? 'El juego no terminó de cargar en 60 s.' + (errs.length ? ' Errores: ' + errs.slice(0, 3).join(' | ') : '')
      : 'Este build del juego no tiene la puerta de simulación (window.SIMAPI). Revisa que game/src/meta.js tenga el bloque "Puerta para simulaciones" y vuelve a armar con python3 game/build.py.');
  }
  const info = await p.evaluate(need => ({ v: SIMAPI.version, missing: need.filter(k => typeof SIMAPI[k] !== 'function') }), NEEDS);
  if (info.v !== API_VERSION || info.missing.length) {
    await close();
    fail('La puerta de simulación cambió (versión ' + info.v + ', se esperaba ' + API_VERSION + ').' + (info.missing.length ? ' Falta: ' + info.missing.join(', ') + '.' : '') + ' Hay que actualizar los scripts de game/tools/sim.');
  }
  const S = (expr, arg) => p.evaluate(([e, a]) => new Function('a', 'return SIMAPI.' + e)(a), [expr, arg]);
  await S('newGame(a)', fac);
  return { p, S, errs, close };
}

const mmss = s => { s = Math.round(s); return Math.floor(s / 60) + 'm' + String(s % 60).padStart(2, '0') + 's'; };
const FACN = ['Humanos', 'Monstruos'];

module.exports = { args, startGame, mmss, FACN };
