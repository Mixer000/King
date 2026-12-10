// Utilidades compartidas por las simulaciones: servidor local, navegador y entrada al juego.
// No necesita python ni otro servidor: sirve game/dist y genera una versión de depuración en memoria.
const http = require('http'), fs = require('fs'), path = require('path');

const DIST = path.resolve(__dirname, '..', '..', 'dist');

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

// Sirve game/dist. /sim.html = index.html con un gancho para ejecutar código del juego desde la simulación.
function serve() {
  const page = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
    .replace('/* ================= META', 'window.__e=(s)=>eval(s);/* ================= META');
  if (!page.includes('window.__e=')) throw new Error('No encontré el punto de enganche en dist/index.html (¿cambió el código?)');
  const srv = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    if (u === '/sim.html') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(page); }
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

// Abre el juego, crea una cuenta sin conexión y elige bando (0 = Humanos, 1 = Monstruos).
async function startGame(fac, name) {
  let chromium, devices;
  try { ({ chromium, devices } = require('playwright')); }
  catch (e) { console.error('Falta Playwright. Instálalo con:  npm i -D playwright  y luego  npx playwright install chromium'); process.exit(1); }
  const { srv, url } = await serve();
  const exe = process.env.CHROME_PATH; // opcional: ruta a un Chrome/Chromium propio
  const b = await chromium.launch(exe ? { executablePath: exe } : {});
  const c = await b.newContext({ ...devices['Pixel 7'], deviceScaleFactor: 1 });
  const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(url + '/sim.html');
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('legApi', 'http://127.0.0.1:1'); }); // sin servidor: modo local
  await p.reload(); await p.waitForTimeout(1500);
  await p.fill('#accName', name || 'Sim'); await p.click('#accCreate'); await p.waitForTimeout(500);
  await p.click('[data-srv="s1"]'); await p.click('.fac >> nth=' + fac); await p.click('#popF button >> nth=-1');
  await p.waitForTimeout(800); await p.click('#storyS'); await p.waitForTimeout(2500);
  const E = s => p.evaluate(x => __e(x), s);
  const close = async () => { await b.close(); srv.close(); };
  return { p, E, errs, close };
}

// Cierra las ventanas que aparezcan, como lo haría un jugador.
async function closeAll(p) {
  for (let i = 0; i < 6; i++) {
    const v = await p.evaluate(() => {
      const vis = id => { const e = document.getElementById(id); return e && !e.hidden };
      if (vis('gacha')) { const b = document.getElementById('gClose'); if (b && b.offsetParent) { b.click(); return 'g' } const s = document.getElementById('gSkip'); s && s.click(); return 'gs' }
      if (vis('story')) { const b = document.getElementById('storyB'); if (b && !b.hidden) { b.click(); return 's' } const k = document.querySelector('#story button:not([hidden])'); k && k.click(); return 'ss' }
      if (vis('pop')) { const bs = [...document.querySelectorAll('#popF button')].filter(b => !b.disabled); const b = bs.find(b => /Reponer todo|Reponer lo que alcance|Reclamar|Continuar|Aceptar|Genial|Cerrar|OK|Listo/i.test(b.textContent)) || bs[bs.length - 1]; b && b.click(); return 'p' }
      if (vis('evo')) { document.getElementById('evo').click(); return 'e' }
      return '';
    });
    if (!v) break; await p.waitForTimeout(250);
  }
}

const mmss = s => { s = Math.round(s); return Math.floor(s / 60) + 'm' + String(s % 60).padStart(2, '0') + 's'; };
const FACN = ['Humanos', 'Monstruos'];

module.exports = { args, startGame, closeAll, mmss, FACN };
