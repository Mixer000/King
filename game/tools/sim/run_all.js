// Arma el juego y corre las dos partidas simuladas (Humanos y Monstruos) en paralelo.
// Junta ambos informes en out/informe.md (para pegarle a Claude).
// Uso:  npm run sim        (o)  node run_all.js --target 40 --max-min 150
const { spawn, execSync } = require('child_process'), fs = require('fs'), path = require('path');
const extra = process.argv.slice(2), out = path.join(__dirname, 'out');
try { execSync('python3 build.py', { cwd: path.resolve(__dirname, '..', '..'), stdio: 'inherit' }); }
catch (e) { try { execSync('python build.py', { cwd: path.resolve(__dirname, '..', '..'), stdio: 'inherit' }); } catch (e2) { console.error('No pude armar el juego (python3 game/build.py).'); process.exit(1); } }
const run = fac => new Promise(r => { const p = spawn(process.execPath, [path.join(__dirname, 'sim40.js'), '--fac', String(fac), ...extra], { stdio: ['ignore', 'pipe', 'inherit'] });
  p.stdout.on('data', d => { for (const l of String(d).split('\n')) if (l.startsWith('oleada')) console.log((fac ? '[Monstruos] ' : '[Humanos]  ') + l); });
  p.on('close', r); });
(async () => {
  await Promise.all([run(0), run(1)]);
  const parts = [0, 1].map(f => path.join(out, 'informe_sim_' + f + '.md')).filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8'));
  const md = parts.join('\n---\n\n');
  fs.writeFileSync(path.join(out, 'informe.md'), md);
  console.log('\n' + md + '\nInforme guardado en game/tools/sim/out/informe.md');
})();
